import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts11.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts11-anchors.json',import.meta.url)))
test('30 original guides and 150 exact populated native anchors',()=>{
 assert.equal(Object.keys(records).length,30);assert.equal(anchors.length,30)
 const seen=new Set(),sums=new Set(),q=new Set()
 for(const[i,x]of anchors.entries()){
  assert.equal(x.id,'acts11-'+(i+1));const r=records[x.id]
  assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x));assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!q.has(r.reflection));sums.add(r.summary);q.add(r.reflection)
  for(const[j,e]of meaningEditions.entries()){assert.equal(x.refs[e],'Acts.11.'+(i+1));assert.ok(a.chapters[10][i][j].trim());seen.add(e+':'+x.refs[e])}
 }
 assert.equal(seen.size,150)
})
test('actual 3,8–9,12,17,20,25–26 variants preserve clause placements',()=>{
 const v=n=>a.chapters[10][n-1]
 assert.match(v(3)[0],/Why/);assert.doesNotMatch(v(3)[4],/Why/)
 assert.match(v(8)[0],/common/);assert.match(v(8)[4],/unholy/);assert.match(v(9)[4],/unclean/)
 assert.match(v(12)[2],/doubting nothing/);assert.match(v(12)[4],/without discriminating/)
 assert.match(v(17)[0],/same grace/);assert.match(v(17)[4],/same gift/)
 assert.match(v(20)[0],/Greeks/);assert.match(v(20)[3],/Grecians/);assert.match(v(20)[4],/Hellenists/)
 assert.match(v(25)[0],/brought to Antioch/);assert.doesNotMatch(v(25)[4],/brought/);assert.match(v(26)[4],/brought him to Antioch/)
})
test('source claims and bounds for famine and inclusion',()=>{
 const r=records['acts11-28']
 assert.equal(r.readings.find(x=>x.sourceId==='acts11-josephus').relation,'context')
 assert.equal(r.readings.find(x=>x.sourceId==='acts11-suetonius').relation,'context')
 assert.match(r.context,/not independent proof of a single synchronized worldwide famine/)
 assert.match(records['acts11-20'].limits,/No ethnicity/)
 assert.match(records['acts11-26'].limits,/No independently verified first utterance/)
})
