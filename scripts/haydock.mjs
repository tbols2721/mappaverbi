// Generate the in-app Catholic commentary from the expanded 1883 Haydock transcription.
// Usage: node scripts/haydock.mjs [directory with the pinned .sfm files, or 1.sfm ... 74.sfm]
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs'
import {gzipSync,gunzipSync} from 'node:zlib'
import {buildIndex,parts,words} from '../src/scripture.js'
import slugs from '../src/haydock.json' with {type:'json'}

const base='https://raw.githubusercontent.com/cmahte/ENG-B-Haydock1883-pd-PSFM/0332c84aedf35638a0d87b0185cc01eb14a65492/'
const codes='GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH TOB JDT EST JOB PSA PRO ECC SNG WIS SIR ISA JER LAM BAR EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL 1MA 2MA MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAM 1PE 2PE 1JN 2JN 3JN JUD REV'.split(' ')
const db=buildIndex(Array.from({length:parts},(_,i)=>JSON.parse(gunzipSync(readFileSync('public/text/'+i+'.gz')))).flat())
const names=new Map(slugs.map((slug,i)=>[slug.replaceAll('-',' '),db.books[i].code]))
for(const [name,k] of Object.entries({'canticle of canticles':'Song','canticles':'Song','judges':'Judg','acts':'Acts','josue':'Josh','gen':'Gen','geneis':'Gen','eccli':'Sir','psalms':'Ps','exdus':'Exod','expdus':'Exod','lev':'Lev','matt':'Matt','rom':'Rom','2 cor':'2Cor','nehemias':'Neh'}))names.set(name,k)
const targets=new RegExp('(?:^|[^a-z0-9])('+[...names.keys()].sort((a,b)=>b.length-a.length).join('|')+')\\.? *([0-9]+):([0-9]+)','gi')
function refs(source){
  return [...source.matchAll(targets)].map(([,name,c,n])=>db.get(names.get(name.toLowerCase())+'.'+Number(c)+'.'+Number(n))).filter(x=>x?.drc)
}
const units=new Map()
let ignored=0,kept=0,mismatch=0,missing=0
for(const [b,book] of db.books.entries()){
  const idx=b+(b<46?1:2),local=process.argv[2],code=codes[b]
  const path=String(idx+(idx>=62?2:idx>=48?1:0)).padStart(2,'0')+'-'+code+'-ENG[B]DRC1750[pd].p.sfm'
  const source=local?readFileSync(local+'/'+(existsSync(local+'/'+path)?path:idx+'.sfm'),'utf8'):await (async()=>{
    const r=await fetch(base+encodeURIComponent(path));if(!r.ok)throw new Error(path+' '+r.status);return r.text()
  })()
  if(!source.includes('\\id '+(code==='JAM'?'JAS':code)))throw Error('Check book '+code+' '+source.slice(0,32))
  let c=0,n=0
  const lines=new Map(),entries=[]
  for(const line of source.split(/\r?\n/)){
    const ch=line.match(/^\\c (\d+)/)
    if(ch){c=Number(ch[1]);n=0;continue}
    const v=line.match(/^\\v (\d+)(?:\\f\*va \((\d+)\)\\va\*)? (.+)/)
    if(v){n=Number(v[2]||v[1]);lines.set(c+'.'+n,v[3]);continue}
    if(n&&line.startsWith('\\p '))lines.set(c+'.'+n,lines.get(c+'.'+n)+' '+line.slice(3))
    const note=line.match(/^\\f \+ \\fr (\d+):(\d+)(?:-(\d+))?\s*(?:\\fk (.*?))?\\ft (.*?)\\f\*/)
    const cross=line.match(/^\\x \+ \\xo (\d+):(\d+)\s*\\xt (.*?)\\x\*/)
    if(note||cross)entries.push({chapter:c,note,cross})
  }
  for(const {chapter,note,cross} of entries){
    const [,raw,num,range]=note||cross
    const c=Number(raw),begin=Number(num),end=note&&range?Number(range):begin
    if(chapter!==c||begin>end||end-begin>20){ignored++;continue}
    let body=note?((note[4]?note[4]+' ':'')+note[5]).trim().replaceAll('\\but','but'):''
    if(note&&(!body||/^(?:about (?:the )?year|year of the world|year before Christ|A\.M\. \d|about A\.M\.)/i.test(body)||body.includes('\\'))){ignored++;continue}
    const direct=refs(cross?cross[3]:body)
    for(let n=begin;n<=end;n++){
      const row=book.chapters[c-1]?.rows[n-1]
      const actual=lines.get(c+'.'+n)
      if(!row?.drc||!actual){missing++;continue}
      // Avoid attaching an explanation to a different verse at a numbering shift.
      const sourceWords=new Set(words(actual)),appWords=new Set(words(row.drc))
      const matches=[...appWords].filter(x=>sourceWords.has(x)).length
      if(matches<Math.min(sourceWords.size,appWords.size)*.58){mismatch++;continue}
      const unit=units.get(row.i)||{notes:[],links:[]}
      if(note){
        if(range)body=body.replace(/^Verses [0-9]+–[0-9]+ · /,'')
        unit.notes.push((range?'Verses '+begin+'–'+end+' · ':'')+body);kept++
      }
      for(const target of direct)if(target!==row&&!unit.links.includes(target.id))unit.links.push(target.id)
      if(unit.notes.length||unit.links.length)units.set(row.i,unit)
    }
  }
}
mkdirSync('public/study',{recursive:true})
const data=Object.fromEntries(db.books.map(b=>[b.code,{}]))
let notes=0,links=0,total=0
for(const [i,unit] of units){
  const row=db.rows[i]
  data[db.books[row.b].code][row.c+'.'+row.n]=[unit.notes,unit.links]
  if(unit.notes.length)notes++
  if(unit.links.length)links++
  total+=unit.links.length
}
const buckets=[],index={}
let bucket={},size=0
for(const [code,book] of Object.entries(data)){
  const next=Buffer.byteLength(JSON.stringify(book))
  if(size+next>1520000){buckets.push(bucket);bucket={};size=0}
  bucket[code]=book
  index[code]=buckets.length
  size+=next
}
buckets.push(bucket)
const sizes=buckets.map((part,i)=>{
  const compressed=gzipSync(JSON.stringify(part),{level:9})
  writeFileSync('public/study/haydock-'+i+'.gz',compressed)
  return compressed.byteLength
})
writeFileSync('src/haydockIndex.json',JSON.stringify(index)+'\n')
console.log({kept,notes,links,total,ignored,mismatch,missing,sizes})
