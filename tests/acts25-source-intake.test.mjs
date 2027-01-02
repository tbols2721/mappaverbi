import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts25.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts25-anchors.json',import.meta.url)))
test('27 original guides and 135 exact populated native anchors',()=>{
 assert.equal(Object.keys(records).length,27);assert.equal(anchors.length,27)
 const seen=new Set(),sums=new Set(),q=new Set()
 for(const[i,x]of anchors.entries()){
  assert.equal(x.id,'acts25-'+(i+1));const r=records[x.id]
  assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x));assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!q.has(r.reflection));sums.add(r.summary);q.add(r.reflection)
  for(const[j,e]of meaningEditions.entries()){assert.equal(x.refs[e],'Acts.25.'+(i+1));assert.ok(a.chapters[24][i][j].trim());seen.add(e+':'+x.refs[e])}
 }
 assert.equal(seen.size,135)
})







test('exact native duration and hearing terminology',()=>{
 const v=n=>a.chapters[24][n-1]
 assert.match(v(2)[0],/chief priests/);assert.match(v(2)[4],/high priest/)
 assert.match(v(5)[0],/able/);assert.match(v(5)[4],/in power/)
 assert.ok(records['acts25-11'].readings.some(r=>r.locator==='Note on Acts 25:9–12 (on 25:11)'))
 assert.match(v(6)[0],/no more than eight or ten/);assert.match(v(6)[4],/more than ten/)
 assert.match(v(16)[0],/condemn/);assert.match(v(16)[4],/destruction/)
 assert.match(v(19)[0],/superstition/);assert.match(v(19)[4],/religion/)
 assert.match(v(21)[0],/Augustus/);assert.match(v(21)[4],/emperor/)
 assert.doesNotMatch(v(24)[0],/also here/);assert.match(v(24)[4],/Jerusalem and here/)
 assert.match(v(25)[0],/Augustus/);assert.match(v(25)[4],/emperor/)
 assert.match(v(26)[2],/emperor/);assert.match(v(26)[4],/my lord/)
})
