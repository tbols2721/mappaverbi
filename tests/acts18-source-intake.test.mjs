import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts18.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts18-anchors.json',import.meta.url)))
test('28 original guides and 140 exact populated native anchors',()=>{
 assert.equal(Object.keys(records).length,28);assert.equal(anchors.length,28)
 const seen=new Set(),sums=new Set(),q=new Set()
 for(const[i,x]of anchors.entries()){
  assert.equal(x.id,'acts18-'+(i+1));const r=records[x.id]
  assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x));assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!q.has(r.reflection));sums.add(r.summary);q.add(r.reflection)
  for(const[j,e]of meaningEditions.entries()){assert.equal(x.refs[e],'Acts.18.'+(i+1));assert.ok(a.chapters[17][i][j].trim());seen.add(e+':'+x.refs[e])}
 }
 assert.equal(seen.size,140)
})


test('native differences in names, legal setting, vows, feast, location and instruction',()=>{
 const v=n=>a.chapters[17][n-1]
 assert.match(v(4)[0],/name of the Lord Jesus/);assert.doesNotMatch(v(4)[4],/Jesus/)
 assert.match(v(5)[0],/earnest in preaching/);assert.match(v(5)[4],/compelled by the Spirit/)
 assert.match(v(7)[0],/Titus Justus/);assert.doesNotMatch(v(7)[4],/Titus/)
 assert.match(v(12)[0],/proconsul/);assert.match(v(12)[3],/deputy/)
 assert.doesNotMatch(v(17)[0],/Greeks/);assert.match(v(17)[4],/all the Greeks/)
 assert.doesNotMatch(v(21)[0],/feast/);assert.match(v(21)[4],/feast in Jerusalem/)
 assert.match(v(22)[0],/Jerusalem/);assert.doesNotMatch(v(22)[4],/Jerusalem/)
 assert.match(v(24)[0],/named Apollo,/);assert.match(v(24)[4],/named Apollos,/)
 assert.match(v(25)[0],/of Jesus/);assert.match(v(25)[3],/of the Lord/)
 assert.match(v(26)[0],/way of the Lord/);assert.match(v(26)[4],/way of God/)
 assert.match(v(26)[3],/Aquila and Priscilla/);assert.match(v(26)[4],/Priscilla and Aquila/)
 assert.doesNotMatch(v(27)[0],/grace/);assert.match(v(27)[4],/through grace/)
})
