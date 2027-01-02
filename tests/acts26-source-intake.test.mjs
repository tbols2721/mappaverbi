import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts26.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts26-anchors.json',import.meta.url)))
test('32 original guides and 160 exact populated native anchors',()=>{
 assert.equal(Object.keys(records).length,32);assert.equal(anchors.length,32)
 const seen=new Set(),sums=new Set(),q=new Set()
 for(const[i,x]of anchors.entries()){
  assert.equal(x.id,'acts26-'+(i+1));const r=records[x.id]
  assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x));assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!q.has(r.reflection));sums.add(r.summary);q.add(r.reflection)
  for(const[j,e]of meaningEditions.entries()){assert.equal(x.refs[e],'Acts.26.'+(i+1));assert.ok(a.chapters[25][i][j].trim());seen.add(e+':'+x.refs[e])}
 }
 assert.equal(seen.size,160)
})








test('exact variant forms and reported dialogue',()=>{
 const v=n=>a.chapters[25][n-1]
 assert.match(v(5)[0],/most sure sect/);assert.match(v(5)[4],/strictest sect/)
 assert.match(v(10)[0],/brought the sentence/);assert.match(v(10)[4],/gave my vote/)
 assert.match(v(11)[0],/compelled/);assert.match(v(11)[4],/tried to make/)
 assert.match(v(12)[0],/chief priest,/);assert.match(v(12)[4],/chief priests,/)
 assert.match(v(14)[0],/against the good/);assert.match(v(14)[4],/against the goads/)
 assert.match(v(19)[0],/incredulous/);assert.match(v(19)[4],/disobedient/)
 assert.match(v(23)[0],/first that should rise/);assert.match(v(23)[4],/first to proclaim light/)
 assert.match(v(28)[3],/Almost/);assert.match(v(28)[4],/are you trying/)
})
