import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts15.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts15-anchors.json',import.meta.url)))
test('41 guides and 204 exact unique native anchors with WEB15:34 explicit null',()=>{
 assert.equal(Object.keys(records).length,41);assert.equal(anchors.length,41)
 const seen=new Set(),sums=new Set(),q=new Set();let absent=0
 for(const[i,x]of anchors.entries()){
  assert.equal(x.id,'acts15-'+(i+1));const r=records[x.id];assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x));assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!q.has(r.reflection));sums.add(r.summary);q.add(r.reflection)
  for(const[j,e]of meaningEditions.entries()){
   const ref=x.refs[e];if(ref===null){absent++;assert.equal(e,'web');assert.equal(i,33);continue}
   assert.equal(ref,'Acts.15.'+(i+1));assert.ok(a.chapters[14][i][j].trim());assert.ok(!seen.has(e+':'+ref));seen.add(e+':'+ref)
  }
 }
 assert.equal(seen.size,204);assert.equal(absent,1)
 for(let i=0;i<41;i++)for(const[j,e]of meaningEditions.entries())assert.equal(seen.has(e+':Acts.15.'+(i+1)),!!a.chapters[14][i][j])
})
test('native title, longer readings and explicit unavailable verse remain precise',()=>{
 const v=n=>a.chapters[14][n-1]
 assert.match(v(2)[0],/other side/);assert.match(v(2)[2],/opposing side/);assert.match(v(2)[4],/some others/)
 assert.match(v(7)[2],/recent days/);assert.match(v(7)[4],/among you/);assert.match(v(7)[0],/among us/)
 assert.match(v(14)[1],/Simon/);assert.match(v(14)[4],/Simeon/)
 assert.match(v(18)[0],/his own work/);assert.match(v(18)[4],/All of God’s works/)
 assert.match(v(20)[0],/fornication/);assert.match(v(20)[4],/sexual immorality/)
 assert.doesNotMatch(v(24)[0],/circumcised/);assert.match(v(24)[4],/must be circumcised and keep the law/)
 assert.match(v(34)[0],/Judas alone/);assert.doesNotMatch(v(34)[3],/Judas/);assert.equal(v(34)[4],null)
 assert.equal(anchors[33].refs.web,null);assert.match(v(41)[0],/precepts/);assert.doesNotMatch(v(41)[4],/precepts/)
})
test('Amos forms, earlier Jewish legal parallels, later rabbinic and named reception distinctions',()=>{
 assert.deepEqual(records['acts15-17'].readings.map(x=>x.sourceId),['acts15-amos9','acts15-lxxamos9','acts15-rashiamos9'])
 assert.match(records['acts15-17'].context,/possess or inherit the remnant of Edom/)
 assert.match(records['acts15-20'].context,/not a direct quotation or identical list/)
 assert.deepEqual(records['acts15-20'].readings.map(x=>x.sourceId),['acts15-lev17','acts15-lev18','acts15-gen9','acts15-nabre'])
 assert.equal(records['acts15-10'].readings[0].relation,'context')
 assert.match(records['acts15-10'].readings[0].limit,/compiled after Acts/)
 assert.match(records['acts15-29'].readings.find(x=>x.sourceId==='acts15-sanhedrin').limit,/not an identical list/)
 assert.match(records['acts15-24'].limits,/every Jewish practice/)
})
