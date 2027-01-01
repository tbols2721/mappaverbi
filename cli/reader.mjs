// Offline terminal adapter. The web/mobile corpus and numbering logic remain authoritative.
import { constants, openSync, fstatSync, readSync, closeSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { buildIndex, parts, versions, initialId, words } from '../src/scripture.js'
import { coordinates, notesAt, parseSpan } from '../src/verseStudy.js'
import { parallels } from '../src/exegesis.js'
import haydockIndex from '../src/haydockIndex.json' with {type:'json'}
import languageIndex from '../src/languageIndex.json' with {type:'json'}

const MAX_INPUT = 512
const MAX_ASSET = 8 * 1024 * 1024
const MAX_LIMIT = 100
const CHALLONER = 'https://www.gutenberg.org/ebooks/8300'
const HAYDOCK = 'https://github.com/cmahte/ENG-B-Haydock1883-pd-PSFM/tree/0332c84aedf35638a0d87b0185cc01eb14a65492'
const LANGUAGE = 'https://www.unfoldingword.org/utn'
const LANGUAGE_LICENSE = 'https://creativecommons.org/licenses/by-sa/4.0/'
const CROSS_SOURCE = 'OpenBible cross-reference data · CC BY 4.0; see public/NOTICES.txt.'
const own = (object, key) => Object.hasOwn(object, key)

export class ReaderError extends Error {}

export function safeText(value) {
  // Preserve ordinary printed text and paragraph breaks. No control/format
  // bytes from corpus or input may act as terminal instructions.
  return String(value).replace(/[\r\t]/g, ' ').replace(/[\p{Cc}\p{Cf}\p{Cs}]/gu, ch => ch === '\n' ? '\n' : '')
}
export function safeRecord(value) {
  if (typeof value === 'string') return safeText(value)
  if (Array.isArray(value)) return value.map(safeRecord)
  if (value && typeof value === 'object') return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [key, safeRecord(item)]))
  return value
}
function input(value, optional = false) {
  if (typeof value !== 'string' || value.length > MAX_INPUT || /[\p{Cc}\p{Cf}\p{Cs}]/u.test(value)
      || (!optional && !value.trim())) throw new ReaderError('Enter a valid reference or query (maximum 512 characters).')
  return value.trim()
}
export function editionCode(value) {
  const code = input(value).toLowerCase()
  if (!own(versions, code)) throw new ReaderError('Unknown edition. Use editions to list supported codes.')
  return code
}
export function searchLimit(value = '20') {
  if (!/^[1-9][0-9]{0,2}$/.test(value) || Number(value) > MAX_LIMIT)
    throw new ReaderError('Search limit must be 1–100.')
  return Number(value)
}
function file(path) {
  if (!/^(?:public\/NOTICES\.txt|src\/cross\.bin|public\/text\/(?:0|[1-9][0-9]?)\.gz|public\/study\/(?:challoner-0|haydock-[0-9]+|language-[0-9]+)\.gz)$/.test(path))
    throw new ReaderError('Unexpected bundled asset path.')
  return readBoundedAsset(new URL('../' + path, import.meta.url))
}
export function readBoundedAsset(path) {
  const fd = openSync(path,constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0) | (constants.O_NONBLOCK ?? 0))
  try {
    const info = fstatSync(fd)
    if (!info.isFile() || info.size > MAX_ASSET) throw new ReaderError('Bundled asset exceeds size limit.')
    const bytes=Buffer.alloc(info.size+1)
    let used=0
    while(used<bytes.length){
      const count=readSync(fd,bytes,used,bytes.length-used,null)
      if (!count) break
      used+=count
    }
    if (used!==info.size) throw new ReaderError('Bundled asset size changed.')
    return bytes.subarray(0,used)
  } finally {closeSync(fd)}
}
function packed(path) {
  return JSON.parse(gunzipSync(file('public/' + path + '.gz'), {maxOutputLength:MAX_ASSET}))
}

let corpus
export function loadCorpus() {
  // Numeric chunk order is essential: the cross-reference table indexes rows.
  corpus ??= buildIndex(Array.from({length:parts},(_,i)=>packed('text/'+i)).flat())
  return corpus
}
const studyCache = new Map()
function volume(key) {
  if (!studyCache.has(key)) studyCache.set(key, packed('study/'+key))
  return studyCache.get(key)
}
function loadStudyVolume(code) {
  const index = map => {
    const value = own(map,code) ? map[code] : null
    if (value != null && (!Number.isInteger(value) || value < 0 || value > 32))
      throw new ReaderError('Unexpected bundled study index.')
    return value
  }
  const hay = index(haydockIndex), language = index(languageIndex)
  return { code, heads:volume('challoner-0')[code],
    hist:hay == null ? undefined : volume('haydock-'+hay)[code],
    ling:language == null ? undefined : volume('language-'+language)[code] }
}
let crossTable
function loadCrossTable(db) {
  if (!crossTable) {
    const bytes = file('src/cross.bin')
    if (bytes.length !== db.rows.length * 22) throw new ReaderError('Bundled reference index does not match Scripture.')
    crossTable = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  }
  return crossTable
}
const line = (row, edition) => ({id:row.id, reference:row.ref, text:row[edition] ?? null})
function requireVerse(row, edition) {
  if (!row?.[edition]) throw new ReaderError('That verse is not available in the selected edition; choose another reference or edition.')
  return row
}
function resolve(db, text) {
  const row = db.lookup(input(text))
  if (!row) throw new ReaderError('Reference not found. Try John 3:16 or 2 Maccabees 12:46.')
  return row
}
function isVerse(text) {
  return /\d\s*[:.]\s*\d+$/.test(text)
}
function initialRow(db, edition) {
  const row = db.get(initialId)
  return requireVerse(edition === 'drc' ? row : db.parallel(row,'drc',edition), edition)
}
const heading = edition => ({edition, edition_name:versions[edition]})
function excerpt(text, cap=3000) {
  const clean = safeText(text)
  return clean.length > cap ? clean.slice(0,cap) + '… [excerpt truncated]' : clean
}
function note(kind, anchor, text, source, url, extra={}) {
  return {kind, anchor, text:excerpt(text), source, url, ...extra}
}

export function createReader(edition = 'drc', limit = 20) {
  edition = editionCode(edition)
  limit = searchLimit(String(limit))
  const db = loadCorpus()
  let current = initialRow(db, edition)

  function reading(rows, label, focus) {
    current = focus
    return {kind:'reading', ...heading(edition), reference:label,
      current:current.id, rows:rows.map(row=>line(row,edition)),
      notice:'Numbering follows the selected edition. Missing text is not filled from another edition.'}
  }
  function openChapter(row=current) {
    const chapter = db.chapters[row.ci]
    const present = chapter.rows.filter(r=>r[edition])
    if (!present.length) throw new ReaderError('That chapter is not available in the selected edition.')
    const focus = row[edition] ? row : present[0]
    return reading(present,chapter.label,focus)
  }
  function read(text) {
    if (!text) return reading([current],current.ref,current)
    text = input(text)
    const range = parseSpan(db,text,edition)
    if (range) {
      if (range.edition !== edition) throw new ReaderError('That range is not available in the selected edition.')
      const rows = db.chapters[range.first.ci].rows.slice(range.first.n-1, range.last.n)
      return reading(rows,range.label,range.first)
    }
    const row = resolve(db,text)
    if (!isVerse(text)) return openChapter(row)
    requireVerse(row,edition)
    return reading([row],row.ref,row)
  }
  function chosenVerse(text) {
    return text ? requireVerse(resolve(db,text),edition) : current
  }
  async function guide(text) {
    const row = chosenVerse(text)
    const point = coordinates(db,row,edition)
    const detail = notesAt(loadStudyVolume(db.books[row.b].code),point)
    const [{guides},{chapterGuide}] = await Promise.all([
      import('../src/verseGuides.js'), import('../src/chapterStudy.js')
    ])
    const items = []
    const traditional = point.traditional
    const modern = point.modern
    const entry = traditional && own(guides,traditional.id) ? guides[traditional.id] : undefined
    if (entry) items.push(note('Editorial verse guide',traditional.ref,entry[0],entry[3],entry[4],
      {related_reference:db.get(entry[1])?.ref ?? entry[1],related_reason:excerpt(entry[2])}))
    const chapter = traditional && chapterGuide(traditional)
    if (chapter) items.push(note('Chapter or passage context (not an individual verse explanation)',
      db.chapters[traditional.ci].label,chapter.text,chapter.label||'Bundled passage guide',chapter.url||null,
      chapter.ref ? {related_reference:db.get(chapter.ref)?.ref||chapter.ref} : {}))
    if (detail.summary) items.push(note('Chapter summary (not an individual verse explanation)',
      db.chapters[(traditional||modern||row).ci].label,detail.summary,detail.origin,
      detail.origin?.startsWith('Douay') ? CHALLONER : null))
    for (const text of detail.challoner.slice(0,3))
      items.push(note('Historical commentary',traditional.ref,text,'Challoner revision',CHALLONER))
    for (const text of detail.haydock.slice(0,3))
      items.push(note('Historical commentary',traditional.ref,text,'Haydock · 1883 edition',HAYDOCK))
    for (const [phrase,explanation,,kind] of detail.phrases.slice(0,3))
      items.push(note('Translation note (not Catholic teaching)',modern.ref,explanation,
        'Adapted unfoldingWord · CC BY-SA 4.0',LANGUAGE,
        {phrase,rendering:kind==='gloss'?'Possible rendering':'Explanation',license:LANGUAGE_LICENSE}))
    current = row
    return {kind:'guide', ...heading(edition), reference:row.ref, current:row.id,
      mappings:{traditional:traditional?.ref??null,modern:modern?.ref??null}, items,
      notice:'Historical commentary and translation notes are distinct from Scripture. Numbering may vary. Up to three notes per type; long notes may be truncated. External links are printed only, never opened.'}
  }
  function references(text) {
    const row = chosenVerse(text)
    const result = parallels(loadCrossTable(db),db,row,edition)
    current=row
    return {kind:'references', ...heading(edition), reference:row.ref,current:row.id,
      ranked:result.sources.map(r=>line(r,edition)), words:result.words.map(r=>line(r,'drc')),
      source:CROSS_SOURCE,notice:'Ranked references use approximate parallel numbering. Lexical matches are Douay–Rheims word matches, not doctrinal links.'}
  }
  async function execute(action, arg='') {
    arg=input(arg,true)
    switch(action) {
      case 'read': return read(arg)
      case 'chapter': return openChapter(arg?resolve(db,arg):current)
      case 'next': case 'prev': {
        if (arg) throw new ReaderError('Navigation takes no argument.')
        const target = db.step(current,edition,action==='next'?1:-1)
        if (!target) throw new ReaderError('Reached the boundary of this edition.')
        return reading([target],target.ref,target)
      }
      case 'next-chapter': case 'prev-chapter': {
        if (arg) throw new ReaderError('Navigation takes no argument.')
        const direction=action==='next-chapter'?1:-1
        let index=current.ci+direction
        while(db.chapters[index]) {
          const row=db.chapters[index].rows.find(r=>r[edition])
          if(row) return openChapter(row)
          index+=direction
        }
        throw new ReaderError('Reached the chapter boundary of this edition.')
      }
      case 'edition': {
        if (!arg) return {kind:'edition',...heading(edition),current:current.id,reference:current.ref}
        const target=editionCode(arg)
        if(target===edition) return reading([current],current.ref,current)
        const mapped=requireVerse(db.parallel(current,edition,target),target)
        edition=target
        return reading([mapped],mapped.ref,mapped)
      }
      case 'editions':
        if(arg)throw new ReaderError('editions takes no argument.')
        return {kind:'editions',editions:Object.entries(versions).map(([code,name])=>({code,name}))}
      case 'search': {
        if (!arg || !words(arg).length) throw new ReaderError('Enter words to search.')
        const found=db.search(arg,edition,'all',true)
        return {kind:'search',...heading(edition),total:found.length,limit,
          rows:found.slice(0,limit).map(r=>line(r,edition))}
      }
      case 'refs': return references(arg)
      case 'guide': return guide(arg)
      case 'sources':
        if(arg)throw new ReaderError('sources takes no argument.')
        return {kind:'sources',text:file('public/NOTICES.txt').toString('utf8')}
      default: throw new ReaderError('Unknown command. Use help.')
    }
  }
  return {execute}
}
