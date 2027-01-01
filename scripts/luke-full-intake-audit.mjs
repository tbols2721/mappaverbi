// Editorial source-only intake. No runtime registration, publication or inferred fallback.
import {db} from './coverage.mjs'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {writeFileSync} from 'node:fs'
const counts=[80,52,38,44,39,49,50,56,62,42,54,59,35,35,32,31,37,43,48,47,38,71,56,53]
const uniqueRecords=new Set(), summaries=new Set(), questions=new Set(), uniqueAnchors=new Set(), sourceBodies=new Map()
const rows=[],chapters=[],missing=[]
const sha=text=>createHash('sha256').update(text,'utf8').digest('hex')
for(let c=1;c<=24;c++){
 const {records,sources}=await import('../src/verseMeaning/luke'+c+'.js')
 assert.equal(Object.keys(records).length,counts[c-1])
 for(const [key,record] of Object.entries(sources)){
  assert.ok(!sourceBodies.has(key)||sourceBodies.get(key)===JSON.stringify(record),'conflicting reused source '+key)
  sourceBodies.set(key,JSON.stringify(record))
 }
 let found=0
 for(let n=1;n<=counts[c-1];n++){
  const id='luke'+c+'-'+n, ref='Luke.'+c+'.'+n, guide=records[id], verse=db.get(ref)
  assert.ok(guide&&verse&&validVerseMeaningRecord(guide,sources))
  assert.ok(!uniqueRecords.has(id)&&!summaries.has(guide.summary)&&!questions.has(guide.reflection))
  uniqueRecords.add(id);summaries.add(guide.summary);questions.add(guide.reflection)
  const refs={},nativeSha256={}
  for(const e of meaningEditions){
   const text=verse[e]
   if(text===null){refs[e]=null;nativeSha256[e]=null;missing.push({id,edition:e,ref});continue}
   assert.ok(typeof text==='string'&&text.trim())
   const anchor=e+':'+ref
   assert.ok(!uniqueAnchors.has(anchor))
   uniqueAnchors.add(anchor);refs[e]=ref;nativeSha256[e]=sha(text);found++
  }
  rows.push({id,book:'Luke',shard:'luke'+c,refs,nativeSha256,status:'source-checked',revision:'1',reviewed:null,publication:null})
 }
 chapters.push({chapter:c,guides:counts[c-1],available:found})
}
assert.deepEqual(missing,[{id:'luke17-36',edition:'web',ref:'Luke.17.36'}])
assert.equal(uniqueRecords.size,1151)
assert.equal(uniqueAnchors.size,5754)
assert.equal(db.rows.filter(r=>r.id.startsWith('Luke.')).length,uniqueRecords.size)
for(const r of db.rows.filter(r=>r.id.startsWith('Luke.')))assert.ok(uniqueRecords.has(r.id.toLowerCase().replace('luke.','luke').replace('.','-')))
const ledger={scope:'Luke source-only intake; no runtime registration',editions:meaningEditions,guideCount:uniqueRecords.size,availableAnchors:uniqueAnchors.size,explicitUnavailable:missing,uniqueSourceIds:sourceBodies.size,chapters,rows}
export const ledgerText=JSON.stringify(ledger,null,2)+'\n'
if(process.argv.includes('--write'))writeFileSync('docs/luke-full-native-ledger.json',ledgerText,{flag:'w'})
if(process.argv.includes('--write')||process.argv[1]?.endsWith('/luke-full-intake-audit.mjs'))console.log(JSON.stringify({guides:ledger.guideCount,available:ledger.availableAnchors,unavailable:missing,sourceIds:ledger.uniqueSourceIds,ledgerSha256:sha(ledgerText)}))
