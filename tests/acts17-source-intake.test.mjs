import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts17.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts17-anchors.json',import.meta.url)))
test('34 original guides and 170 exact populated native anchors',()=>{
 assert.equal(Object.keys(records).length,34);assert.equal(anchors.length,34)
 const seen=new Set(),sums=new Set(),q=new Set()
 for(const[i,x]of anchors.entries()){
  assert.equal(x.id,'acts17-'+(i+1));const r=records[x.id]
  assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x));assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!q.has(r.reflection));sums.add(r.summary);q.add(r.reflection)
  for(const[j,e]of meaningEditions.entries()){assert.equal(x.refs[e],'Acts.17.'+(i+1));assert.ok(a.chapters[16][i][j].trim());seen.add(e+':'+x.refs[e])}
 }
 assert.equal(seen.size,170)
})

test('native speech, accusation, and textual differences preserved',()=>{
 const v=n=>a.chapters[16][n-1]
 assert.match(v(4)[0],/Gentiles/);assert.match(v(4)[4],/devout Greeks/)
 assert.match(v(5)[3],/believed not/);assert.match(v(5)[4],/unpersuaded/)
 assert.match(v(6)[0],/city in an uproar/);assert.match(v(6)[4],/world upside down/)
 assert.match(v(9)[2],/explanation/);assert.match(v(9)[4],/security/)
 assert.match(v(14)[2],/travel by sea/);assert.match(v(14)[3],/as it were/)
 assert.match(v(18)[0],/word sower/);assert.match(v(18)[4],/babbler/)
 assert.match(v(22)[0],/superstitious/);assert.match(v(22)[4],/very religious/)
 assert.match(v(23)[0],/the Unknown God/);assert.match(v(23)[4],/AN UNKNOWN GOD/)
 assert.doesNotMatch(v(26)[0],/blood/);assert.match(v(26)[4],/one blood/)
 assert.match(v(30)[0],/penance/);assert.match(v(30)[4],/repent/)
 assert.match(v(31)[0],/faith/);assert.match(v(31)[4],/assurance/)
})
