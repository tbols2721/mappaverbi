import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts13.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts13-anchors.json',import.meta.url)))
test('52 original guides and 260 exact populated native anchors',()=>{
 assert.equal(Object.keys(records).length,52);assert.equal(anchors.length,52)
 const seen=new Set(),sums=new Set(),q=new Set()
 for(const[i,x]of anchors.entries()){
  assert.equal(x.id,'acts13-'+(i+1));const r=records[x.id]
  assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x));assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!q.has(r.reflection));sums.add(r.summary);q.add(r.reflection)
  for(const[j,e]of meaningEditions.entries()){assert.equal(x.refs[e],'Acts.13.'+(i+1));assert.ok(a.chapters[12][i][j].trim());seen.add(e+':'+x.refs[e])}
 }
 assert.equal(seen.size,260)
})
test('native clause ranges, direction of ordination wording and titles remain explicit',()=>{
 const v=n=>a.chapters[12][n-1]
 assert.match(v(2)[0],/Saul and Barnabas/);assert.match(v(2)[4],/Barnabas and Saul/)
 assert.match(v(7)[3],/deputy/);assert.match(v(7)[4],/proconsul/)
 assert.match(v(9)[0],/otherwise Paul/);assert.match(v(9)[4],/also called Paul/)
 assert.match(v(19)[4],/four hundred fifty years/);assert.doesNotMatch(v(19)[0],/four hundred/);assert.match(v(20)[0],/after four hundred and fifty years/);assert.match(v(20)[3],/judges about the space of four hundred and fifty years/)
 assert.match(v(23)[4],/salvation to Israel/);assert.doesNotMatch(v(23)[4],/Jesus/);assert.match(v(23)[0],/Saviour Jesus/)
 assert.match(v(30)[0],/third day/);assert.match(v(30)[1],/qui visus est/);assert.doesNotMatch(v(30)[4],/third day/)
 assert.match(v(38)[0],/law of Moses/);assert.doesNotMatch(v(38)[4],/law of Moses/);assert.match(v(39)[4],/law of Moses/)
 assert.doesNotMatch(v(42)[0],/Gentiles/);assert.match(v(42)[4],/Gentiles begged/)
 assert.match(v(48)[2],/as many as believed were preordained/);assert.match(v(48)[4],/appointed to eternal life believed/)
})
test('explicit named historical, textual and interpretive distinctions',()=>{
 assert.equal(records['acts13-7'].readings.find(x=>x.sourceId==='acts13-dio').relation,'context')
 assert.match(records['acts13-7'].limits,/No invented tenure/)
 assert.deepEqual(records['acts13-48'].readings.map(r=>r.sourceId),['acts13-calvin','acts13-wesley'])
 assert.match(records['acts13-48'].readings[0].body,/eternal divine counsel/)
 assert.match(records['acts13-48'].readings[1].body,/while the people heard/)
 assert.match(records['acts13-47'].readings[0].body,/Babylon/)
 assert.equal(records['acts13-41'].readings[1].sourceId,'acts13-lxxhab1')
 assert.match(records['acts13-45'].limits,/No collective guilt/)
 assert.deepEqual(records['acts13-2'].readings.map(r=>r.sourceId),['acts13-chrysostom27','acts13-wesley'])
 assert.match(records['acts13-2'].readings[1].body,/denies this was ordination/)
 assert.match(records['acts13-47'].readings[1].body,/casting off/)
 assert.match(sources['acts13-nabre'].url,/13\?13=/)
})
