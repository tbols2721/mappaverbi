import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts27.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts27-anchors.json',import.meta.url)))
test('44 original guides and 220 exact populated native anchors',()=>{
 assert.equal(Object.keys(records).length,44);assert.equal(anchors.length,44)
 const seen=new Set(),sums=new Set(),q=new Set()
 for(const[i,x]of anchors.entries()){
  assert.equal(x.id,'acts27-'+(i+1));const r=records[x.id]
  assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x));assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!q.has(r.reflection));sums.add(r.summary);q.add(r.reflection)
  for(const[j,e]of meaningEditions.entries()){assert.equal(x.refs[e],'Acts.27.'+(i+1));assert.ok(a.chapters[26][i][j].trim());seen.add(e+':'+x.refs[e])}
 }
 assert.equal(seen.size,220)
})









test('exact geographic, equipment and referent variants',()=>{
 const v=n=>a.chapters[26][n-1]
 assert.match(v(2)[0],/Adrumetum/);assert.match(v(2)[1],/Adrumetinam/);for(const i of [2,3,4])assert.match(v(2)[i],/Adramyttium/)
 assert.match(records['acts27-2'].phrases[0][1],/DRC reads Adrumetum, VUL Adrumetinam, and CPDV\/KJV\/WEB Adramyttium/)
 assert.match(v(5)[0],/Lystra/);assert.match(v(5)[4],/Myra/)
 assert.match(v(8)[0],/Thalassa/);assert.match(v(8)[4],/Lasea/)
 assert.match(v(12)[0],/Phenice/);assert.match(v(12)[4],/Phoenix/)
 assert.match(v(13)[0],/Asson/);assert.doesNotMatch(v(13)[4],/Asson/)
 assert.match(v(14)[0],/Euroaquilo/);assert.match(v(14)[4],/Euroclydon/)
 assert.match(v(16)[0],/Cauda/);assert.match(v(16)[2],/Tail/);assert.match(v(16)[4],/Clauda/)
 assert.match(v(17)[4],/Syrtis/);assert.match(v(17)[0],/quicksands/)
 assert.match(v(19)[3],/we cast out/);assert.match(v(19)[4],/they threw out/)
 assert.match(v(23)[2],/assigned to me/);assert.match(v(23)[4],/God whose I am/)
 assert.match(v(28)[2],/paces/);assert.match(v(28)[4],/fathoms/)
 assert.match(v(40)[0],/mainsail/);assert.match(v(40)[4],/foresail/)
})
