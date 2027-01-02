import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts21.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts21-anchors.json',import.meta.url)))
test('40 original guides and 200 exact populated native anchors',()=>{
 assert.equal(Object.keys(records).length,40);assert.equal(anchors.length,40)
 const seen=new Set(),sums=new Set(),q=new Set()
 for(const[i,x]of anchors.entries()){
  assert.equal(x.id,'acts21-'+(i+1));const r=records[x.id]
  assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x));assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!q.has(r.reflection));sums.add(r.summary);q.add(r.reflection)
  for(const[j,e]of meaningEditions.entries()){assert.equal(x.refs[e],'Acts.21.'+(i+1));assert.ok(a.chapters[20][i][j].trim());seen.add(e+':'+x.refs[e])}
 }
 assert.equal(seen.size,200)
})




test('native travel, warning, vow, temple allegation and identity wording',()=>{
 const v=n=>a.chapters[20][n-1]
 for(let j=0;j<5;j++) assert.match(v(4)[j],/Spirit/)
 assert.match(v(8)[3],/Paul's company/);assert.doesNotMatch(v(8)[0],/Paul's company/)
 assert.match(v(10)[3],/many days/);assert.match(v(10)[4],/some days/)
 assert.match(v(15)[3],/carriages/);assert.match(v(15)[4],/baggage/)
 assert.match(v(16)[0],/old disciple/);assert.match(v(16)[4],/early disciple/)
 assert.match(v(24)[2],/require them/);assert.match(v(24)[4],/pay their expenses/)
 assert.match(v(28)[0],/Gentiles/);assert.match(v(28)[4],/Greeks/)
 assert.match(v(29)[4],/supposed/)
 assert.match(v(34)[0],/castle/);assert.match(v(34)[4],/barracks/)
 assert.match(v(38)[1],/sicariorum/);assert.match(v(38)[4],/Assassins/)
 assert.match(v(40)[4],/Hebrew language/)
})
