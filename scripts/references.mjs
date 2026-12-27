// Pack ranked reference starts and separate textual parallels. No source Bible text is copied.
// Usage: node scripts/references.mjs /path/to/cross_references.txt
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {buildIndex,parts,words} from '../src/scripture.js'
const db=buildIndex(Array.from({length:parts},(_,i)=>JSON.parse(gunzipSync(readFileSync('public/text/'+i+'.gz')))).flat())
const input=readFileSync(process.argv[2],'utf8')
function rank(tsv){
  const grouped={}
  for(const line of tsv.split(/\r?\n/)){
    const [from,to,score]=line.split('\t')
    if(Number(score)>0)(grouped[from]??=[]).push([to.split('-')[0],Number(score)])
  }
  return Object.fromEntries(Object.entries(grouped).map(([from,items])=>[
    from,[...new Set(items.sort((a,b)=>b[1]-a[1]).map(x=>x[0]))].slice(0,7)
  ]))
}
const refs=input.trimStart().startsWith('{')?JSON.parse(input):rank(input)
if(!refs['Gen.1.1']||!refs['Rev.22.21'])throw Error('Incomplete table')
const {rows}=db
if(rows.length>=65535)throw Error('Book index exceeds table width')
const terms=rows.map(r=>new Set(words(r.drc||r.kjv||'').filter(w=>w.length>=4)))
const idx=new Map()
terms.forEach((set,i)=>set.forEach(w=>{
  if(!idx.has(w))idx.set(w,[])
  idx.get(w).push(i)
}))
// Store up to seven source links, plus up to three lexical matches when coverage is sparse.
// Each row has eleven little-endian 16-bit words. 0 means no match.
const out=Buffer.alloc(rows.length*22)
let imported=0,lexical=0
for(const row of rows){
  const links=[...new Set((refs[row.id]||[]).map(id=>db.get(id)).filter(r=>r&&r.kjv&&row.kjv&&r!==row).map(r=>r.i))]
  const offset=row.i*22
  out.writeUInt16LE(links.length,offset)
  imported+=links.length
  if(links.length<3||!row.drc||row.id.startsWith('Ps.')||!row.kjv){
    const scores=new Map()
    for(const token of terms[row.i]){
      const occurrences=idx.get(token)
      if(occurrences.length>1100)continue
      const weight=Math.log(rows.length/occurrences.length)
      for(const i of occurrences){
        if(!rows[i].drc||rows[i].ci===row.ci||links.includes(i))continue
        const item=scores.get(i)||[0,0]
        item[0]+=weight*weight
        item[1]++
        scores.set(i,item)
      }
    }
    const matches=[...scores].filter(([,v])=>v[1]>=2)
      .sort(([a,x],[b,y])=>y[0]/Math.sqrt(terms[b].size+5)-x[0]/Math.sqrt(terms[a].size+5))
      .slice(0,3).map(x=>x[0])
    lexical+=matches.length
    links.push(...matches)
  }
  links.forEach((r,j)=>out.writeUInt16LE(r+1,offset+2+2*j))
}
console.log({imported,lexical})
writeFileSync('src/cross.bin',out)
