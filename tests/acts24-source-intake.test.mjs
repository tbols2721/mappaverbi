import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts24.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts24-anchors.json',import.meta.url)))
test('27 guides, 134 populated exact anchors and one explicit unavailable WEB verse',()=>{
 assert.equal(Object.keys(records).length,27);assert.equal(anchors.length,27)
 const seen=new Set(),sums=new Set(),q=new Set()
 for(const[i,x]of anchors.entries()){
  assert.equal(x.id,'acts24-'+(i+1));const r=records[x.id]
  assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x));assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!q.has(r.reflection));sums.add(r.summary);q.add(r.reflection)
  for(const[j,e]of meaningEditions.entries()){
   const v=a.chapters[23][i][j]
   if(i===6&&j===4){assert.equal(x.refs[e],null);assert.equal(v,null)}
   else{assert.equal(x.refs[e],'Acts.24.'+(i+1));assert.ok(v.trim());seen.add(e+':'+x.refs[e])}
  }
 }
 assert.equal(seen.size,134);assert.equal(records['acts24-7'].basis,'acts24-drc')
})
test('longer reading and exact native defense and custody wording',()=>{
 const v=n=>a.chapters[23][n-1]
 assert.match(v(6)[0],/judged according to our law/);assert.doesNotMatch(v(6)[4],/judged/)
 assert.match(v(7)[0],/Lysias/);assert.equal(v(7)[4],null)
 assert.match(v(8)[2],/From them/);assert.match(v(8)[4],/examining him/)
 assert.match(v(14)[0],/heresy/);assert.match(v(14)[4],/sect/)
 assert.match(v(17)[0],/vows/);assert.doesNotMatch(v(17)[4],/vows/)
 assert.doesNotMatch(v(18)[0],/Asia/);assert.match(v(18)[4],/Asia/)
 assert.match(v(19)[0],/Asia/);assert.doesNotMatch(v(19)[4],/Asia/)
 assert.match(v(25)[0],/chastity/);assert.match(v(25)[4],/self-control/)
 assert.match(v(25)[2],/remain under guard/);assert.doesNotMatch(v(25)[4],/guard/)
 assert.doesNotMatch(v(26)[0],/release/);assert.match(v(26)[4],/release/)
})
