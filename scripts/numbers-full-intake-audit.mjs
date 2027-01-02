// Editorial source intake only. No runtime registration or native fallback.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readdirSync,readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const counts=[54,34,51,49,31,27,89,26,23,36,35,15,34,45,41,50,13,32,22,30,35,41,30,25,18,65,24,31,39,17,54,42,56,29,34,13]
const book=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num')
assert.equal(book.chapters.length,36)
const native=new Map(),sourcesById=new Map(),uniqueIds=new Set(),uniqueAnchors=new Set(),rows=[],chapters=[],unavailable=[]
const sha=x=>createHash('sha256').update(x,'utf8').digest('hex')
for(const [ci,chapter] of book.chapters.entries())for(const [vi,verse] of chapter.entries())for(const [i,e] of meaningEditions.entries()){
 if(verse[i]?.trim())native.set(e+':Num.'+(ci+1)+'.'+(vi+1),verse[i])
}
const chapterOffsets=Object.freeze({
 'numbers13-1:kjv':'Num.12.16','numbers13-1:web':'Num.12.16',
 'numbers30-1:kjv':'Num.29.40','numbers30-1:web':'Num.29.40'
})
const foundOffsets={}
const combined=[
 ...meaningEditions.slice(0,3).map(edition=>({id:'numbers11-35',edition,combinedIn:'Num.11.34'})),
 ...meaningEditions.slice(3).map(edition=>({id:'numbers20-29',edition,combinedIn:'Num.20.28'})),
 ...meaningEditions.slice(0,3).map(edition=>({id:'numbers27-4',edition,combinedIn:'Num.27.3'})),
 ...meaningEditions.slice(3).map(edition=>({id:'numbers27-8a',edition,combinedIn:'Num.27.8'}))
]
for(let c=1;c<=36;c++){
 const {records,sources,nativeAnchors}=await import('../src/verseMeaning/numbers'+c+'.js')
 assert.equal(Object.keys(records).length,counts[c-1])
 assert.deepEqual(Object.keys(records),Object.keys(nativeAnchors))
 for(const [id,source] of Object.entries(sources)){
  const serialized=JSON.stringify(source)
  assert.ok(!sourcesById.has(id)||sourcesById.get(id)===serialized,'conflicting source '+id)
  sourcesById.set(id,serialized)
 }
 let found=0
 for(const [id,record] of Object.entries(records)){
  assert.ok(!uniqueIds.has(id)&&validVerseMeaningRecord(record,sources),id)
  assert.match(id,new RegExp('^numbers'+c+'-\\d+[a-z]?$'))
  uniqueIds.add(id)
  const refs=nativeAnchors[id],nativeSha256={}
  assert.deepEqual(Object.keys(refs).sort(),[...meaningEditions].sort())
  for(const edition of meaningEditions){
   const ref=refs[edition],key=edition+':'+ref
   if(ref===null){
    const explanation=combined.find(x=>x.id===id&&x.edition===edition)
    assert.ok(explanation&&native.has(edition+':'+explanation.combinedIn),id+':'+edition)
    unavailable.push({...explanation,reason:'semantic material combined in a different native verse; no duplicate anchor'})
    nativeSha256[edition]=null
    continue
   }
   if(!ref.startsWith('Num.'+c+'.')){
    assert.equal(ref,chapterOffsets[id+':'+edition]);foundOffsets[id+':'+edition]=ref
   }else assert.match(ref,new RegExp('^Num\\.'+c+'\\.\\d+$'))
   assert.ok(native.has(key)&&!uniqueAnchors.has(key),key)
   nativeSha256[edition]=sha(native.get(key));uniqueAnchors.add(key);found++
  }
  rows.push({id,book:'Num',shard:'numbers'+c,refs,nativeSha256,status:'source-checked',revision:'1',reviewed:null,publication:null})
 }
 chapters.push({chapter:c,guides:counts[c-1],available:found})
}
assert.deepEqual(foundOffsets,chapterOffsets)
assert.deepEqual(uniqueAnchors,new Set(native.keys()))
assert.deepEqual(unavailable.map(({reason,...entry})=>entry),combined)
assert.equal(uniqueIds.size,1290)
assert.equal(uniqueAnchors.size,6440)
assert.equal(sourcesById.size,75)
const ledger={scope:'Numbers source-only intake; no runtime registration',editions:meaningEditions,guideCount:uniqueIds.size,availableAnchors:uniqueAnchors.size,explicitUnavailable:unavailable,crossChapterOffsets:chapterOffsets,uniqueSourceIds:sourcesById.size,chapters,rows}
export const ledgerText=JSON.stringify(ledger,null,2)+'\n'
if(process.argv.includes('--write'))writeFileSync('docs/numbers-full-native-ledger.json',ledgerText,{flag:'w'})
if(process.argv.includes('--write')||process.argv[1]?.endsWith('/numbers-full-intake-audit.mjs'))console.log(JSON.stringify({guides:ledger.guideCount,available:ledger.availableAnchors,unavailable:unavailable.length,sourceIds:ledger.uniqueSourceIds,ledgerSha256:sha(ledgerText)}))
