import { compressedAsset } from './mobile.js'
import { mappedID } from './numbering.js'
export const versions = {
  drc:'Douay–Rheims · Challoner', vul:'Clementine Vulgate', cpdv:'Catholic Public Domain Version',
  kjv:'King James Version', web:'World English Bible'
}
export const catholic = lang => ['drc','vul','cpdv'].includes(lang)
// A reference may be split into more verses in a different edition.
export function editionFor(row, preferred) {
  return row[preferred] ? preferred : Object.keys(versions).find(k => row[k])
}
export const initialId = 'Ps.22.2'
export const parts = 19
export const other = lang => lang === 'drc' ? 'vul' : 'drc'
const simple = value => value.toLowerCase().replace(/[^a-z0-9]/g, '')
export const words = text => text.normalize('NFKD').toLowerCase().replace(/æ/g,'ae').replace(/œ/g,'oe').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g, '').match(/[a-z0-9]+/g) || []
const normalize = text => words(text).join(' ')

export function buildIndex(data) {
  const books = [], chapters = [], rows = [], byId = new Map(), aliases = new Map()
  for (const [b, book] of data.entries()) {
    const name = book.code === 'Ps' ? 'Psalm' : book.name
    books.push({name:book.name, code:book.code, chapters:[]})
    for (const alias of [name, book.name, book.code]) aliases.set(simple(alias), b)
    for (const [c0, lines] of book.chapters.entries()) {
      const c = c0 + 1, ci = chapters.length, label = name + ' ' + c
      const chapter = { b, c, ci, label, rows:[] }
      chapters.push(chapter)
      books[b].chapters.push(chapter)
      for (const [n0, [drc, vul, cpdv, kjv, web]] of lines.entries()) {
        const n = n0 + 1, id = [book.code,c,n].join('.')
        const row = { id, b, c, n, ci, ref:label + ':' + n, i:rows.length, drc, vul, cpdv, kjv, web }
        // Correct known errors in the DRC export. Textual witnesses are in NOTICES.txt.
        if(id==='Josh.19.7')row.drc=drc?.replace(/^And Remmon/,'Ain and Remmon')
        if(id==='Sir.4.3')row.drc=drc?.replace('defer not to gibe','defer not to give')
        if(id==='Sir.20.3')row.drc=drc?.replace('executeth of the unwise','executeth unjust judgment')
        if(id==='1Kgs.17.11')row.drc='And when she was going to fetch it, he called after her, saying: Bring me also, I beseech thee, a morsel of bread in thy hand.'
        if(id==='Esth.13.12')row.drc=drc?.replace('pride and or any','pride and contempt, or any')
        if(id==='Prov.30.19')row.drc='The way of an eagle in the air, the way of a serpent upon a rock, the way of a ship in the midst of the sea, and the way of a man in youth.'
        if(id==='Bar.6.7')row.drc='For their tongue that is polished by the craftsman, and themselves laid over with gold and silver, are false things, and they cannot speak.'
        if(id==='Wis.11.23')row.drc=drc?.replace('upon tho earth','upon the earth')
        if(id==='Wis.18.21')row.drc=drc?.replace('haste to pry','haste to pray')
        if(id==='Dan.3.47')row.drc=drc?.replace('nine and forth cubits','nine and forty cubits')
        if(id==='Dan.13.6')row.drc=drc?.replace('all that hand any','all that had any')
        if(id==='Sir.15.20')row.drc=drc?.replace('knoweth al the','knoweth all the')
        if(id==='Ezek.45.19')row.drc=drc?.replace('oil the posts','on the posts')
        if(id==='Ezek.48.4')row.drc=drc?.replace('side of the one','side of the sea, one')
        if(id==='2Macc.3.38')row.drc=drc?.replace('king dom','kingdom')
        if(id==='2Macc.4.4')row.drc=drc?.replace('Celesyia','Celesyria')
        if(id==='2Macc.6.30')row.drc=drc?.replace('when be was','when he was')
        if(id==='Acts.2.21')row.drc=drc?.replace('it shalt come','it shall come')
        if(id==='Acts.2.29')row.drc=drc?.replace('present say','present day')
        rows.push(row)
        chapter.rows.push(row)
        byId.set(id,row)
      }
    }
  }
  for (const [alias,code] of Object.entries({
    tobias:'tob', ecclesiasticus:'sir', canticleofcanticles:'song', canticlesofcanticles:'song',
    apocalypse:'rev', '1machabees':'1macc', '2machabees':'2macc', '1mac':'1macc', '2mac':'2macc',
    '1corinthians':'1cor', '1esdras':'ezra', '2esdras':'neh', isaias:'isa', ezechiel:'ezek',
    psa:'ps', jn:'john', jhn:'john', mt:'matt', mk:'mark', lk:'luke', pr:'prov',
    songofsongs:'song', canticles:'song', revelationofjohn:'rev', jas:'jas',
    '1jn':'1john', '2jn':'2john', '3jn':'3john'
  })) aliases.set(alias,aliases.get(code))

  function lookup(input) {
    const match = input.trim().match(/^([1-3]?\s*[a-z][a-z\s.]*?)\s*\.?(\d+)(?:\s*[:.]\s*(\d+))?$/i)
    if (!match) return
    const key = simple(match[1])
    let b = aliases.get(key)
    if (b === undefined && key.length >= 2) {
      const possible = books.filter(book => simple(book.name).startsWith(key))
      if (possible.length === 1) b = books.indexOf(possible[0])
    }
    return books[b]?.chapters[+match[2]-1]?.rows[+(match[3] ?? 1)-1]
  }
  function parallel(row, from, to) {
    // The Vulgate separates the shield and spear in Sirach and combines
    // both final refrains of Psalm 135. Neither is a heading at the start.
    if(from!==to&&catholic(from)&&catholic(to)){
      if(row.id.startsWith('Sir.29.')){
        if(from==='vul'&&row.n>=17)return byId.get('Sir.29.'+(row.n-1))
        if(to==='vul'&&row.n>=17)return byId.get('Sir.29.'+(row.n+1))
      }
      if(row.id==='Ps.135.27'&&to==='vul')return byId.get('Ps.135.26')
    }
    if (row.id.startsWith('Ps.') && catholic(from) !== catholic(to)) {
      const [c,n] = psalmNumber(row.c, row.n, catholic(from))
      const a = chapters[row.ci].rows.filter(v => v[from])
      const target = books[row.b].chapters[c-1].rows.filter(v => v[to])
      // Headings sometimes occupy a numbered verse. Treat as a reading aid.
      const offset = [9,113,114,115,135,146,147].includes(catholic(from) ? row.c : c)
        ? 0 : target.length - a.length
      return target[Math.min(target.length-1, Math.max(0, n-1+offset))]
    }
    if(catholic(from)!==catholic(to)){
      const alias=mappedID(row.id,catholic(from))
      if(alias!==row.id)return byId.get(alias)?.[to]?byId.get(alias):undefined
    }
    if (row[to]) return row
    if (row.id.startsWith('Rom.16.') && row.n >= 25) return byId.get('Rom.14.' + (row.n-1))
    if (row.id.startsWith('Rom.14.') && row.n >= 24) return byId.get('Rom.16.' + (row.n+1))
  }
  function step(row, lang, direction) {
    if (direction !== 1 && direction !== -1) throw new Error('Expected one step')
    let i = row.i + direction
    while (rows[i] && !rows[i][lang]) i += direction
    return rows[i]
  }
  // Construct at most one search index per translation, only on first use.
  const corpus = {}
  function search(query, lang, filter = 'all', exactWord = false) {
    const phrase = normalize(query)
    if (!phrase) return []
    const index = corpus[lang] ??= rows.map(row => row[lang] ? ' ' + normalize(row[lang]) + ' ' : '')
    const needle = exactWord ? ' ' + phrase + ' ' : phrase
    return rows.filter(row => (filter === 'all' ||
        (filter === 'ot' && row.b < 46) || (filter === 'nt' && row.b >= 46) ||
        filter === books[row.b].code) && index[row.i].includes(needle))
  }
  return { books, chapters, rows, get:id => byId.get(id), lookup, step, parallel, search }
}

export async function loadBible() {
  const chunks = await Promise.all(Array.from({length:parts}, async (_,i) => {
    const response = await fetch(compressedAsset('./text/' + i))
    if (!response.ok) throw new Error('Scripture unavailable')
    const bytes = new Uint8Array(await response.arrayBuffer())
    // Some servers automatically decode .gz resources.
    if (bytes[0] !== 31 || bytes[1] !== 139) return JSON.parse(new TextDecoder().decode(bytes))
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
    return new Response(stream).json()
  }))
  return buildIndex(chunks.flat())
}

// Align repeated words in reading order with a longest common subsequence.
export function differences(left, right) {
  const tokenize = text => text.split(/([a-z0-9]+(?:['’][a-z]+)?)/i)
    .map(text => ({text, key:normalize(text), changed:!!normalize(text)}))
  const a = tokenize(left), b = tokenize(right)
  const x = a.filter(t => t.key), y = b.filter(t => t.key)
  const lengths = Array.from({length:x.length+1}, () => new Uint16Array(y.length+1))
  for (let i=1; i<=x.length; i++) {
    for (let j=1; j<=y.length; j++) {
      lengths[i][j] = x[i-1].key === y[j-1].key
        ? lengths[i-1][j-1]+1 : Math.max(lengths[i-1][j],lengths[i][j-1])
    }
  }
  let i=x.length, j=y.length
  while (i && j) {
    if (x[i-1].key === y[j-1].key) {
      x[--i].changed = y[--j].changed = false
    } else if (lengths[i-1][j] >= lengths[i][j-1]) i--
    else j--
  }
  return [a,b]
}

// Handle the joined and split psalms in each direction.
export function psalmNumber(c, n, latin) {
  if (latin) {
    if (c === 9) return n <= 21 ? [9,Math.max(1,n-1)] : [10,n-21]
    if (c === 113) return n <= 8 ? [114,n] : [115,n-8]
    if (c === 114 || c === 115) return [116,n+(c === 115 ? 9 : 0)]
    if (c === 146 || c === 147) return [147,n+(c === 147 ? 11 : 0)]
    if (c >= 10 && c <= 145) return [c+1,n]
  } else {
    if (c === 9 || c === 10) return [9,n+(c === 10 ? 21 : 1)]
    if (c === 114 || c === 115) return [113,n+(c === 115 ? 8 : 0)]
    if (c === 116) return n <= 9 ? [114,n] : [115,n-9]
    if (c === 147) return n <= 11 ? [146,n] : [147,n-11]
    if (c >= 11 && c <= 146) return [c-1,n]
  }
  return [c,n]
}
