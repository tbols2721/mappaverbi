import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {records,sources} from '../src/verseMeaning/acts1.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const bytes=readFileSync(new URL('../public/text/12.gz',import.meta.url))
const b=JSON.parse(gunzipSync(bytes)).find(b=>b.code==='Acts')
const inv=JSON.parse(readFileSync(new URL('../docs/acts-native-inventory.json',import.meta.url)))
const anchors=JSON.parse(readFileSync(new URL('../docs/acts1-anchors.json',import.meta.url)))
test('Acts native corpus inventory exact, not a semantic crosswalk',()=>{
 assert.equal(createHash('sha256').update(bytes).digest('hex'),inv.sourceSHA256)
 assert.equal(b.chapters.length,28);assert.equal(inv.chapters.length,28)
 for(const [i,rows] of b.chapters.entries())for(const [j,e] of meaningEditions.entries()){
  const row=inv.chapters[i]
  assert.equal(row.slots,rows.length)
  assert.deepEqual(row.missing[e],rows.flatMap((r,k)=>typeof r[j]==='string'&&r[j].trim()?[]:[k+1]))
  assert.equal(row.available[e],rows.length-row.missing[e].length)
 }
})
test('Acts 1 exact 26 unique original meaning records and 130 native rows',()=>{
 assert.equal(Object.keys(records).length,26);assert.equal(anchors.length,26)
 const seen=new Set(),sum=new Set(),reflect=new Set()
 for(const [i,a] of anchors.entries()){
  const r=records[a.id]
  assert.ok(validMeaningStatus(a));assert.ok(validVerseMeaningRecord(r,sources),a.id)
  assert.equal(a.id,'acts1-'+(i+1));assert.equal(a.status,'source-checked');assert.equal(a.reviewed,null)
  assert.ok(!sum.has(r.summary)&&!reflect.has(r.reflection));sum.add(r.summary);reflect.add(r.reflection)
  for(const [j,e] of meaningEditions.entries()){
   assert.equal(a.refs[e],'Acts.1.'+(i+1))
   assert.ok(b.chapters[0][i][j].trim())
   seen.add(e+':'+a.refs[e])
  }
 }
 assert.equal(seen.size,130)
})
test('Acts 1 precise edition variants, Jewish legal context and distinct Judas accounts',()=>{
 assert.match(b.chapters[0][2][2],/elucidations/);assert.match(b.chapters[0][2][3],/infallible proofs/)
 assert.match(records['acts1-3'].phrases[1][1],/CPDV places/)
 assert.match(b.chapters[0][3][0],/eating together/);assert.match(b.chapters[0][3][4],/assembled/)
 assert.equal(records['acts1-12'].readings[0].relation,'context')
 assert.match(records['acts1-12'].readings[0].locator,/5:4/)
 assert.match(records['acts1-7'].readings[0].limit,/anti-Catholic/)
 assert.match(records['acts1-18'].context,/different account/)
 assert.match(records['acts1-20'].context,/68:26 and 108:8/)
 assert.match(records['acts1-23'].limits,/Barnabas/)
})
