import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts16.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts16-anchors.json',import.meta.url)))
test('40 original guides and 200 exact populated native anchors',()=>{
 assert.equal(Object.keys(records).length,40);assert.equal(anchors.length,40)
 const seen=new Set(),sums=new Set(),q=new Set()
 for(const[i,x]of anchors.entries()){
  assert.equal(x.id,'acts16-'+(i+1));const r=records[x.id]
  assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x));assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!q.has(r.reflection));sums.add(r.summary);q.add(r.reflection)
  for(const[j,e]of meaningEditions.entries()){assert.equal(x.refs[e],'Acts.16.'+(i+1));assert.ok(a.chapters[15][i][j].trim());seen.add(e+':'+x.refs[e])}
 }
 assert.equal(seen.size,200)
})
test('exact translation and clause variations in names, locations, reported speech and citizenship',()=>{
 const v=n=>a.chapters[15][n-1]
 assert.match(v(1)[0],/Gentile/);assert.match(v(1)[4],/Greek/)
 assert.match(v(7)[0],/Spirit of Jesus/);assert.doesNotMatch(v(7)[4],/Jesus/)
 assert.match(v(12)[0],/conferring together/);assert.doesNotMatch(v(12)[4],/conferring/)
 assert.match(v(16)[0],/pythonical/);assert.match(v(16)[4],/divination/)
 assert.match(v(17)[0],/unto you the way/);assert.match(v(17)[3],/unto us the way/);assert.match(v(17)[4],/to us a way/)
 assert.match(v(31)[0],/Lord Jesus:/);assert.match(v(31)[4],/Lord Jesus Christ/)
 assert.match(v(37)[0],/uncondemned/);assert.match(v(37)[4],/without a trial/)
 assert.match(v(38)[0],/let us out themselves/);assert.doesNotMatch(v(38)[4],/bring us out/)
})
test('historical and theological source distinctions, safety boundaries',()=>{
 assert.deepEqual(records['acts16-3'].readings.map(r=>r.sourceId),['acts16-acts15','acts16-gal2','acts16-nabre','acts16-nabre-gal5','acts16-chrysostom34'])
 assert.equal(records['acts16-12'].readings[0].relation,'context')
 assert.match(records['acts16-27'].limits,/No description of a self-harm method/)
 assert.match(records['acts16-28'].limits,/professional help/)
 assert.equal(records['acts16-37'].readings.find(x=>x.sourceId==='acts16-cicero').relation,'context')
 assert.match(records['acts16-37'].readings.find(x=>x.sourceId==='acts16-cicero').limit,/not the statute/)
 assert.match(records['acts16-20'].limits,/No endorsement of anti-Jewish prejudice/)
})
