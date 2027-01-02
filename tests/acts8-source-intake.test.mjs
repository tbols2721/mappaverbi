import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts8.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts8-anchors.json',import.meta.url)))
test('41 source-checked guides cover all 199 unique native rows, 6 explicit nulls',()=>{
 assert.equal(Object.keys(records).length,41);assert.equal(anchors.length,41)
 const ids=new Set(),seen=new Set(),sums=new Set(),q=new Set();let absent=0
 for(const x of anchors){
  const r=records[x.id];assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x),x.id)
  assert.equal(x.status,'source-checked');assert.equal(x.reviewed,null)
  assert.ok(!ids.has(x.id)&&!sums.has(r.summary)&&!q.has(r.reflection));ids.add(x.id);sums.add(r.summary);q.add(r.reflection)
  for(const [j,e] of meaningEditions.entries()){
   const ref=x.refs[e];if(ref===null){absent++;continue}
   const v=Number(ref.split('.').at(-1));assert.ok(a.chapters[7][v-1][j].trim())
   assert.ok(!seen.has(e+':'+ref));seen.add(e+':'+ref)
  }
 }
 assert.equal(seen.size,199);assert.equal(absent,6)
 for(let v=1;v<=40;v++)for(const[j,e]of meaningEditions.entries()){const key=e+':Acts.8.'+v;assert.equal(seen.has(key),!!a.chapters[7][v-1][j])}
})
test('explicit divergent 7–9 grouping and 37 textual gap; Saul cross-chapter',()=>{
 const v=n=>a.chapters[7][n-1],row=id=>anchors.find(x=>x.id==='acts8-'+id)
 assert.match(v(7)[1],/paralytici/);assert.match(v(7)[3],/palsies/);assert.match(v(7)[4],/paralyzed/)
 assert.match(v(8)[0],/palsy/);assert.match(v(8)[2],/paralytics/);assert.match(v(8)[1],/gaudium/);assert.match(v(8)[4],/joy/)
 assert.match(v(9)[0],/great joy/);assert.match(v(9)[2],/great gladness/)
 assert.deepEqual(row('7-heal').refs,{drc:'Acts.8.8',vul:null,cpdv:'Acts.8.8',kjv:null,web:null})
 assert.equal(row('8').refs.drc,null);assert.equal(row('8').refs.cpdv,null)
 assert.equal(v(37)[4],null);assert.equal(row('37').refs.web,null);assert.match(v(37)[3],/Son of God/)
 assert.doesNotMatch(v(1)[0],/Saul/);assert.match(a.chapters[6][58][0],/Saul was consenting/);assert.match(v(1)[4],/Saul was consenting/)
})
test('historical and theological source separation',()=>{
 assert.equal(records['acts8-27'].readings.find(x=>x.sourceId==='acts8-strabo').relation,'context')
 assert.match(records['acts8-27'].limits,/exact queen/)
 assert.match(records['acts8-34'].limits,/not present the Jewish and Christian readings as identical/)
 assert.match(records['acts8-37'].context,/early reception/)
 assert.match(records['acts8-33'].phrases[0][1],/CPDV/)
})
