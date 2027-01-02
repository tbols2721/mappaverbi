import {compressedAsset} from './mobile.js'
import {tanakhBook,tanakhBooks,tanakhGroups,validTanakhId} from './tanakhRoutes.js'
const repeatIds=new Set(['Mal.3.24','Lam.5.22','Eccl.12.14'])
const MAX=8*1024*1024
const exactKeys=(o,keys)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===keys.length&&keys.every(k=>Object.hasOwn(o,k))
function insist(ok,message='JPS 1917 data does not match the reviewed edition.'){if(!ok)throw new Error(message)}
const plain=s=>typeof s==='string'&&s.trim()&&s.length<=4096&&!/[<>\u0000-\u0009\u000b-\u001f\u007f]/u.test(s)
const normalize=s=>s.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim()
export function indexTanakh(raw){
 insist(exactKeys(raw,['schema','edition','versionTitle','nativeReferenceSystem','rights','sourceLock','groups','books'])&&raw.schema===1&&raw.edition==='jps1917'&&raw.versionTitle==='The Holy Scriptures: A New Translation (JPS 1917)'&&raw.rights==='Public Domain'&&raw.nativeReferenceSystem==='JPS 1917 as transcribed by Open Siddur / Sefaria'&&raw.sourceLock==='docs/tanakh-import/source-lock.json')
 insist(JSON.stringify(raw.groups)===JSON.stringify(tanakhGroups.map(g=>({books:g.books.map(b=>({components:b.components,name:b.name})),name:g.name}))))
 insist(Array.isArray(raw.books)&&raw.books.length===tanakhBooks.length)
 const rows=[],byId=new Map(),books=[]
 for(let b=0;b<tanakhBooks.length;b++){
  const code=tanakhBooks[b],book=raw.books[b],expected=tanakhBook(code)
  insist(exactKeys(book,['code','name','chapters'])&&book.code===code&&book.name===expected.name&&Array.isArray(book.chapters)&&book.chapters.length===expected.chapters.length)
  const chapters=[]
  for(let c=0;c<book.chapters.length;c++){
   const entries=book.chapters[c];insist(Array.isArray(entries)&&entries.length===expected.chapters[c]);const chapter=[]
   for(let n=0;n<entries.length;n++){
    const entry=entries[n],id=`${code}.${c+1}.${n+1}`,repeat=repeatIds.has(id)
    insist(exactKeys(entry,repeat?['id','text','closingRepetition']:['id','text'])&&entry.id===id&&plain(entry.text)&&(!repeat||(plain(entry.closingRepetition)&&/^\[\S[\s\S]*\]$/u.test(entry.closingRepetition))))
    const row=Object.freeze({...entry,code,book:book.name,c:c+1,n:n+1,i:rows.length,ref:book.name+' '+(c+1)+':'+(n+1)})
    rows.push(row);chapter.push(row);byId.set(id,row)
   }
   chapters.push(Object.freeze(chapter))
  }
  books.push(Object.freeze({code,name:book.name,chapters:Object.freeze(chapters)}))
 }
 insist(rows.length===23206)
 let searchIndex=null
 return Object.freeze({books:Object.freeze(books),rows:Object.freeze(rows),get:id=>byId.get(id)||null,
  chapter:(code,c)=>books.find(b=>b.code===code)?.chapters[c-1]||null,
  step:(id,direction)=>{const row=byId.get(id);return row&&(direction===1||direction===-1)?rows[row.i+direction]||null:null},
  adjacentChapter:(id,direction)=>{const row=byId.get(id),book=books.find(b=>b.code===row?.code);if(!book||![-1,1].includes(direction))return null;const index=books.indexOf(book);return book.chapters[row.c-1+direction]?.[0]||(direction===1?books[index+1]?.chapters[0]?.[0]:books[index-1]?.chapters.at(-1)?.[0])||null},
  search(query,code='all',offset=0){
   if(typeof query!=='string'||query.length>120||!Number.isSafeInteger(offset)||offset<0||code!=='all'&&!tanakhBook(code))return {total:0,rows:[]}
   const needle=normalize(query);if(!needle)return {total:0,rows:[]}
   searchIndex??=rows.map(r=>normalize(r.text))
   const found=[];let total=0
   for(const row of rows)if((code==='all'||row.code===code)&&searchIndex[row.i].includes(needle)){if(total>=offset&&found.length<50)found.push(row);total++}
   return {total,rows:found}
  }})
}
async function bounded(stream,limit=MAX){
 insist(stream,'JPS 1917 data unavailable.');const reader=stream.getReader(),pieces=[];let size=0
 try{for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;insist(size<=limit,'JPS 1917 data exceeds the reviewed size limit.');pieces.push(value)}}catch(error){await reader.cancel().catch(()=>{});throw error}finally{reader.releaseLock()}
 const raw=new Uint8Array(size);let i=0;for(const piece of pieces){raw.set(piece,i);i+=piece.byteLength}return raw
}
let loaded
export function loadTanakh(){
 if(!loaded)loaded=(async()=>{
  const response=await fetch(compressedAsset('./text/jps1917'),{redirect:'error'});insist(response.ok,'JPS 1917 is unavailable offline. Reopen after the app completes its update.')
  let bytes=await bounded(response.body)
  if(bytes[0]===31&&bytes[1]===139)bytes=await bounded(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')))
  return indexTanakh(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)))
 })().catch(error=>{loaded=null;throw error})
 return loaded
}
// Explicitly reviewed witnesses only. A missing edge is not a suggested
// parallel; the five original editions keep their separate legacy coordinate map.
const kjvEdges=Object.freeze({'Gen.1.1':'Gen.1.1','Gen.32.1':'Gen.31.55','Exod.3.14':'Exod.3.14','Exod.12.1':'Exod.12.1','Exod.21.37':'Exod.22.1','Joel.3.1':'Joel.2.28','Mal.3.24':'Mal.4.6'})
export function tanakhParallel(id,edition,legacyDb){
 if(edition!=='kjv'||!validTanakhId(id)||!Object.hasOwn(kjvEdges,id))return null
 const row=legacyDb?.get(kjvEdges[id]);return row?.kjv?Object.freeze({edition:'kjv',id:row.id,label:row.ref,relation:'reviewed-reference',source:'JPS 1917 and bundled KJV verse witnesses'}):null
}
