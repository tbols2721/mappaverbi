import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts14.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts14-anchors.json',import.meta.url)))
test('28 guides, 137 exact populated native anchors, three explicit lack of separate Latin anchors',()=>{
 assert.equal(Object.keys(records).length,28);assert.equal(anchors.length,28)
 const seen=new Set(),sums=new Set(),q=new Set();let absent=0
 for(const[i,x] of anchors.entries()){
  assert.equal(x.id,'acts14-'+(i+1));const r=records[x.id]
  assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x));assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!q.has(r.reflection));sums.add(r.summary);q.add(r.reflection)
  for(const[j,e]of meaningEditions.entries()){
   const ref=x.refs[e]
   if(ref===null){absent++;assert.equal(i,6);assert.ok(j<3);continue}
   assert.equal(ref,'Acts.14.'+(i>=7&&j<3?i:i+1))
   const v=Number(ref.split('.').at(-1));assert.ok(a.chapters[13][v-1][j].trim())
   assert.ok(!seen.has(e+':'+ref));seen.add(e+':'+ref)
  }
 }
 assert.equal(seen.size,137);assert.equal(absent,3)
 for(let v=1;v<=28;v++)for(const[j,e]of meaningEditions.entries())assert.equal(seen.has(e+':Acts.14.'+v),!!a.chapters[13][v-1][j])
})
test('preaching clause and all later Latin shift are exact with no reused or fabricated verse',()=>{
 const v=n=>a.chapters[13][n-1]
 assert.match(v(6)[0],/preaching the gospel/);assert.match(v(6)[1],/evangelizantes/);assert.match(v(6)[2],/evangelizing/);assert.doesNotMatch(v(6)[4],/Good News/)
 assert.match(v(7)[4],/preached the Good News/);assert.match(v(7)[0],/never had walked/)
 assert.match(v(11)[0],/Jupiter/);assert.match(v(12)[4],/Jupiter/)
 assert.match(v(22)[0],/priests/);assert.match(v(22)[1],/presbyteros/);assert.match(v(23)[4],/elders/)
 assert.equal(v(28)[0],null);assert.equal(v(28)[1],null);assert.equal(v(28)[2],null)
 assert.deepEqual(anchors[6].refs,{drc:null,vul:null,cpdv:null,kjv:'Acts.14.7',web:'Acts.14.7'})
 assert.deepEqual(anchors[27].refs,{drc:'Acts.14.27',vul:'Acts.14.27',cpdv:'Acts.14.27',kjv:'Acts.14.28',web:'Acts.14.28'})
})
test('literary parallel, disability and commissioning limits remain explicit',()=>{
 assert.equal(records['acts14-11'].readings.find(x=>x.sourceId==='acts14-ovid').relation,'context')
 assert.match(records['acts14-11'].limits,/No claim that this story caused/)
 assert.match(records['acts14-9'].limits,/No inference that a person remains disabled/)
 assert.match(records['acts14-19'].readings.find(x=>x.sourceId==='acts14-chrysostom31').limit,/anti-Jewish/)
 assert.match(records['acts14-23'].limits,/No automatic conclusion/)
})
