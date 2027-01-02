import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts12.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts12-anchors.json',import.meta.url)))
test('25 original guides and 125 exact populated native anchors',()=>{
 assert.equal(Object.keys(records).length,25);assert.equal(anchors.length,25)
 const seen=new Set(),sums=new Set(),q=new Set()
 for(const[i,x]of anchors.entries()){
  assert.equal(x.id,'acts12-'+(i+1));const r=records[x.id]
  assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x));assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!q.has(r.reflection));sums.add(r.summary);q.add(r.reflection)
  for(const[j,e]of meaningEditions.entries()){assert.equal(x.refs[e],'Acts.12.'+(i+1));assert.ok(a.chapters[11][i][j].trim());seen.add(e+':'+x.refs[e])}
 }
 assert.equal(seen.size,125)
})
test('actual native variants in names, festival, custody order and return direction remain precise',()=>{
 const v=n=>a.chapters[11][n-1]
 assert.match(v(3)[0],/Azymes/);assert.match(v(3)[1],/Azymorum/);assert.match(v(3)[4],/unleavened bread/)
 assert.match(v(4)[0],/pasch/);assert.match(v(4)[3],/Easter/);assert.match(v(4)[4],/Passover/)
 assert.match(v(8)[2],/boots/);assert.match(v(8)[4],/sandals/)
 assert.match(v(13)[0],/Rhode/);assert.match(v(13)[4],/Rhoda/)
 assert.match(v(19)[1],/jussit eos duci/);assert.match(v(19)[2],/led away/);assert.match(v(19)[4],/put to death/)
 assert.match(v(25)[0],/from Jerusalem/);assert.match(v(25)[1],/ab Jerosolymis/);assert.match(v(25)[2],/from Jerusalem/);assert.match(v(25)[3],/from Jerusalem/);assert.match(v(25)[4],/to Jerusalem/)
 assert.match(records['acts12-25'].summary,/from Jerusalem; WEB says to Jerusalem/)
})
test('source boundaries distinguish two James, two ancient accounts and unresolved directions',()=>{
 assert.match(records['acts12-17'].limits,/No claim that Peter goes to Rome/)
 assert.equal(records['acts12-23'].readings.find(x=>x.sourceId==='acts12-josephus').relation,'context')
 assert.match(records['acts12-23'].limits,/Do not diagnose/)
 assert.match(records['acts12-3'].readings.find(x=>x.sourceId==='acts12-chrysostom26').limits??records['acts12-3'].readings.find(x=>x.sourceId==='acts12-chrysostom26').limit,/anti-Jewish/)
 assert.match(records['acts12-25'].readings.find(x=>x.sourceId==='acts12-nabre').body,/manuscripts read from Jerusalem/)
})
