import historical from '../documents/historical/manifest.json' with {type:'json'}
import jewish from '../documents/jewish-historical/manifest.json' with {type:'json'}
import {archiveSectionCounts,validArchiveId} from './historicalArchiveRoutes.js'

const hash=value=>typeof value==='string'&&/^[a-f0-9]{64}$/.test(value)
const maxBytes=200_000
const allowedPath=(path,kind)=>typeof path==='string'&&(
  kind==='historical'?/^(josephus|philo|tacitus|suetonius|pliny)\/[a-z0-9-]+\.txt$/:/^mishnah-[a-z0-9-]+\.txt$/).test(path)
export function safeArchiveSource(value){
  try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&!u.port?u.href:null}catch{return null}
}
function metadata(doc,kind){
  if(!validArchiveId(doc.id)||!allowedPath(doc.path,kind)||!Number.isSafeInteger(doc.bytes)||doc.bytes<1||doc.bytes>maxBytes||
    !hash(doc.sha256)||!hash(doc.sourceSha256)||!safeArchiveSource(doc.sourceUrl)||
    !Number.isSafeInteger(doc.year)||doc.year<1700||doc.year>1931||typeof doc.rights!=='string'||!doc.rights||
    typeof doc.edition!=='string'||!doc.edition||typeof doc.notes!=='string'||!doc.notes||!Array.isArray(doc.sections)||
    doc.sections.length!==archiveSectionCounts[doc.id]||doc.sections.some(s=>typeof s.locator!=='string'||!s.locator||!hash(s.sha256)))
    throw new Error('Historical archive catalogue is invalid')
  return Object.freeze({...doc,kind,language:doc.language||'en',sections:Object.freeze(doc.sections.map(Object.freeze))})
}
export const archiveCatalogue=Object.freeze([...historical.documents.map(d=>metadata(d,'historical')),...jewish.documents.map(d=>metadata(d,'jewish'))])
const byId=new Map(archiveCatalogue.map(d=>[d.id,d]))
if(byId.size!==Object.keys(archiveSectionCounts).length)throw new Error('Historical archive directory mismatch')
export const archiveById=id=>validArchiveId(id)?byId.get(id):undefined
export function findArchive(query='',category='all'){
  if(typeof query!=='string'||query.length>120||!['all','historical','jewish','he'].includes(category))return []
  const words=query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  return archiveCatalogue.filter(d=>(category==='all'||category===d.kind||category==='he'&&d.language==='he')&&
    words.every(w=>[d.title,d.author,d.edition,d.locator,d.notes,d.language].join(' ').toLowerCase().includes(w)))
}
const decode=bytes=>new TextDecoder('utf-8',{fatal:true}).decode(bytes)
const utf8=text=>new TextEncoder().encode(text)
async function digest(bytes,cryptoImpl){
  if(!cryptoImpl?.subtle)throw new Error('Historical archive needs SHA-256 support')
  return Array.from(new Uint8Array(await cryptoImpl.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('')
}
// Verify all content before displaying any. This is an integrity check
// against the reviewed static manifest, not a signature or historical verdict.
export async function verifyArchiveBytes(doc,bytes,cryptoImpl=globalThis.crypto){
  if(!doc||!(bytes instanceof Uint8Array)||bytes.length!==doc.bytes||bytes.length>maxBytes||
    await digest(bytes,cryptoImpl)!==doc.sha256)throw new Error('Archive document checksum mismatch')
  let parts,license='',header='',notice=''
  if(doc.kind==='historical'){
    const {bodyByteStart:a,bodyByteEnd:b}=doc
    if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||a<1||b<=a||b>bytes.length||
      await digest(bytes.subarray(a,b),cryptoImpl)!==doc.bodySha256)throw new Error('Archive body checksum mismatch')
    let cursor=a
    parts=[]
    for(const section of doc.sections){
      const {byteStart:start,byteEnd:end}=section
      if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<cursor||end<=start||end>b)throw new Error('Archive section bounds invalid')
      if(start!==cursor){if(parts.length)throw new Error('Archive section gap');header=decode(bytes.subarray(cursor,start))}
      const data=bytes.subarray(start,end)
      if(await digest(data,cryptoImpl)!==section.sha256)throw new Error('Archive section checksum mismatch')
      parts.push({locator:section.locator,text:decode(data)})
      cursor=end
    }
    if(cursor!==b)throw new Error('Archive body incomplete')
    if(doc.gutenberg){
      const intro=decode(bytes.subarray(0,a)),separator=intro.indexOf('Full terms follow the historical text.')
      if(separator<1)throw new Error('Archive reuse notice missing')
      notice=intro.slice(0,separator).trim()
      license=decode(bytes.subarray(b))
      if(!license.includes('DIGITAL TRANSCRIPTION LICENSE')||!license.includes('Project Gutenberg'))throw new Error('Archive reuse terms missing')
    }
  }else if(doc.kind==='jewish'){
    const rows=decode(bytes).trimEnd().split('\n\n')
    if(rows.length!==doc.sections.length)throw new Error('Archive section count mismatch')
    parts=[]
    for(const [i,row] of rows.entries()){
      const [locator,text,...extra]=row.split('\n'),expected=doc.sections[i]
      if(extra.length||locator!==expected.locator||typeof text!=='string'||!text||utf8(text).length!==expected.bytes||
        await digest(utf8(text),cryptoImpl)!==expected.sha256)throw new Error('Archive section checksum mismatch')
      parts.push({locator,text})
    }
  }else throw new Error('Unknown historical archive category')
  return Object.freeze({parts:Object.freeze(parts.map(Object.freeze)),header,notice,license})
}
