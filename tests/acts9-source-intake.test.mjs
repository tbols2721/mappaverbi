import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts9.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts9-anchors.json',import.meta.url)))
test('43 original records and 215 independently identifiable local native rows',()=>{
 assert.equal(Object.keys(records).length,43);assert.equal(anchors.length,43)
 const seen=new Set(),sums=new Set(),q=new Set()
 for(const[i,x]of anchors.entries()){
  assert.equal(x.id,'acts9-'+(i+1));const r=records[x.id]
  assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x));assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!q.has(r.reflection));sums.add(r.summary);q.add(r.reflection)
  for(const[j,e]of meaningEditions.entries()){assert.equal(x.refs[e],'Acts.9.'+(i+1));assert.ok(a.chapters[8][i][j].trim());seen.add(e+':'+x.refs[e])}
 }
 assert.equal(seen.size,215)
})
test('exact native clause partitions and shorter reading; preserve exact names and number',()=>{
 const v=n=>a.chapters[8][n-1]
 assert.match(v(5)[0],/goad/);assert.match(v(5)[3],/pricks/);assert.doesNotMatch(v(5)[4],/goad/)
 assert.match(v(6)[3],/what wilt thou have me to do.*go into the city/);assert.match(v(6)[4],/enter into the city/);assert.doesNotMatch(v(6)[4],/what will/)
 assert.match(v(7)[0],/Arise and go into the city/);assert.match(v(7)[4],/hearing the sound/)
 assert.match(v(12)[2],/Paul/);assert.match(v(20)[0],/Jesus/);assert.match(v(20)[4],/Christ/)
 assert.match(v(28)[0],/confidently/);assert.match(v(29)[4],/boldly/);assert.match(v(29)[0],/Gentiles/);assert.doesNotMatch(v(29)[4],/Gentiles/)
 assert.match(v(31)[0],/church had peace/);assert.match(v(31)[4],/assemblies.*multiplied/)
})
test('first-person literary accounts and symbolic reading boundaries',()=>{
 assert.equal(records['acts9-7'].readings.filter(x=>x.relation==='context').length,2)
 assert.match(records['acts9-24'].context,/governor under King Aretas/)
 assert.match(records['acts9-26'].limits,/victims/)
 assert.match(records['acts9-8'].readings.find(x=>x.sourceId==='acts9-nabre').limit,/no inference/)
 assert.match(records['acts9-40'].limits,/emergency medical care/)
})
