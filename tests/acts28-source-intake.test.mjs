import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts28.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts28-anchors.json',import.meta.url)))
test('31 original guides and 155 exact populated native anchors',()=>{
 assert.equal(Object.keys(records).length,31);assert.equal(anchors.length,31)
 const seen=new Set(),sums=new Set(),q=new Set()
 for(const[i,x]of anchors.entries()){
  assert.equal(x.id,'acts28-'+(i+1));const r=records[x.id]
  assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x));assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!q.has(r.reflection));sums.add(r.summary);q.add(r.reflection)
  for(const[j,e]of meaningEditions.entries()){assert.equal(x.refs[e],'Acts.28.'+(i+1));assert.ok(a.chapters[27][i][j].trim());seen.add(e+':'+x.refs[e])}
 }
 assert.equal(seen.size,155)
})










test('native island, verse division, textual witness and closing wording',()=>{
 const v=n=>a.chapters[27][n-1]
 assert.match(v(1)[0],/Melita/);assert.match(v(1)[4],/Malta/)
 assert.match(v(1)[0],/courtesy/);assert.doesNotMatch(v(1)[4],/kindness/);assert.match(v(2)[4],/kindness/)
 assert.match(v(2)[1],/imbrem qui imminebat/);assert.match(v(2)[2],/rain was imminent/);for(const i of [0,3,4])assert.match(v(2)[i],/present rain/)
 assert.match(records['acts28-2'].context,/VUL and CPDV describe impending rain/)
 assert.match(v(4)[0],/vengeance/);assert.match(v(4)[4],/Justice/)
 assert.match(v(8)[0],/bloody flux/);assert.match(v(8)[4],/dysentery/)
 assert.match(v(11)[0],/Castors/);assert.match(v(11)[4],/Twin Brothers/)
 assert.doesNotMatch(v(16)[0],/centurion delivered/);assert.match(v(16)[4],/centurion delivered/)
 assert.match(v(19)[4],/accuse my nation/)
 assert.match(v(24)[4],/Some believed/);assert.match(v(24)[4],/some disbelieved/)
 assert.match(v(25)[4],/our fathers/)
 for(const row of v(29))assert.ok(row.trim())
 assert.match(v(31)[2],/faithfulness/);assert.match(v(31)[4],/boldness/)
})
