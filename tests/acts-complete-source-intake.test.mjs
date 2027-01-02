import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const corpus=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
test('whole Acts actual five-edition corpus inventory matches exactly one guide per available native verse',async()=>{
 const seen=new Set(),ids=new Set(),sourceIds=new Set()
 let count=0,nil=0
 for(let chapter=1;chapter<=28;chapter++){
  const {records,sources}=await import('../src/verseMeaning/acts'+chapter+'.js')
  const anchors=JSON.parse(readFileSync(new URL('../docs/acts'+chapter+'-anchors.json',import.meta.url)))
  assert.equal(Object.keys(records).length,anchors.length)
  for(const id of Object.keys(sources)){assert.ok(!sourceIds.has(id),id);sourceIds.add(id)}
  for(const x of anchors){
   assert.ok(!ids.has(x.id),x.id);ids.add(x.id)
   assert.ok(validMeaningStatus(x));assert.ok(validVerseMeaningRecord(records[x.id],sources),x.id)
   assert.deepEqual(Object.keys(x.refs).sort(),[...meaningEditions].sort())
   for(const[j,e]of meaningEditions.entries()){
    const ref=x.refs[e]
    if(ref===null){nil++;continue}
    const m=/^Acts\.(\d+)\.(\d+)$/.exec(ref);assert.ok(m,ref)
    assert.ok(corpus.chapters[Number(m[1])-1]?.[Number(m[2])-1]?.[j]?.trim(),e+':'+ref)
    const key=e+':'+ref
    assert.ok(!seen.has(key),key);seen.add(key);count++
   }
  }
 }
 const actual=new Set()
 for(const[ch,rows]of corpus.chapters.entries())for(const[v,row]of rows.entries())for(const[j,e]of meaningEditions.entries()){
  if(row[j]?.trim())actual.add(e+':Acts.'+(ch+1)+'.'+(v+1))
 }
 assert.deepEqual([...seen].sort(),[...actual].sort())
 assert.equal(ids.size,1008);assert.equal(count,5023);assert.equal(nil,17)
})
