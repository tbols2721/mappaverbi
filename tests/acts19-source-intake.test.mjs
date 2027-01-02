import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts19.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts19-anchors.json',import.meta.url)))
test('41 guides, 202 populated anchors and three explicit unavailable anchors',()=>{
 assert.equal(Object.keys(records).length,41);assert.equal(anchors.length,41)
 const seen=new Set(),sums=new Set(),q=new Set()
 for(const[i,x]of anchors.entries()){
  assert.equal(x.id,'acts19-'+(i+1));const r=records[x.id]
  assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x));assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!q.has(r.reflection));sums.add(r.summary);q.add(r.reflection)
  for(const[j,e]of meaningEditions.entries()){
   const v=a.chapters[18][i][j]
   if(i===40&&j<3){assert.equal(x.refs[e],null);assert.equal(v,null)}
   else{assert.equal(x.refs[e],'Acts.19.'+(i+1));assert.ok(v.trim());seen.add(e+':'+x.refs[e])}
  }
 }
 assert.equal(seen.size,202)
})
test('exact native differences and terminal verse partitions',()=>{
 const v=n=>a.chapters[18][n-1]
 assert.match(v(4)[0],/penance/);assert.match(v(4)[2],/repentance/)
 assert.match(v(6)[0],/tongues/);assert.match(v(6)[4],/other languages/)
 assert.match(v(13)[0],/I conjure/);assert.match(v(13)[4],/We adjure/)
 assert.match(v(14)[2],/leaders among the priests/)
 assert.match(v(16)[0],/both/);assert.doesNotMatch(v(16)[4],/both/)
 assert.match(v(19)[2],/odd sects/);assert.match(v(19)[4],/magical arts/)
 assert.match(v(24)[0],/Diana/);assert.match(v(24)[4],/Artemis/)
 assert.match(v(31)[4],/Asiarchs/)
 assert.match(v(35)[0],/Jupiter's offspring/);assert.match(v(35)[4],/image which fell down from Zeus/)
 for(const j of [0,1,2])assert.ok(v(40)[j])
 assert.match(v(40)[0],/dismissed the assembly/);assert.doesNotMatch(v(40)[4],/dismissed/)
 assert.match(v(41)[4],/dismissed the assembly/);assert.match(v(41)[3],/dismissed the assembly/)
})
