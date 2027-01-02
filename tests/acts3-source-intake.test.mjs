import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts3.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts3-anchors.json',import.meta.url)))
test('Acts 3 exact 26 unique original guides and 130 native anchors',()=>{
 assert.equal(Object.keys(records).length,26);assert.equal(anchors.length,26)
 const sums=new Set(),qs=new Set(),seen=new Set()
 for(const [i,x] of anchors.entries()){
  const r=records[x.id];assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x))
  assert.equal(x.id,'acts3-'+(i+1));assert.equal(x.status,'source-checked');assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!qs.has(r.reflection));sums.add(r.summary);qs.add(r.reflection)
  for(const [j,e] of meaningEditions.entries()){assert.equal(x.refs[e],'Acts.3.'+(i+1));assert.ok(a.chapters[2][i][j].trim());seen.add(e+':'+x.refs[e])}
 }
 assert.equal(seen.size,130)
})
test('Native title, agency, refreshment placement and sending distinctions',()=>{
 const verse=n=>a.chapters[2][n-1]
 assert.match(verse(13)[0],/Son Jesus/);assert.match(verse(13)[4],/Servant Jesus/)
 assert.match(verse(16)[2],/has confirmed his name/);assert.match(verse(16)[0],/hath his name strengthened/)
 assert.match(records['acts3-16'].context,/DRC inverted construction is ambiguous/)
 for(const row of [verse(19)[3],verse(19)[4]])assert.match(row,/refreshing/)
 assert.match(verse(20)[0],/refreshment/);assert.match(verse(20)[1],/refrigerii/);assert.match(verse(20)[2],/consolation/)
 assert.match(verse(26)[2],/raised up his Son and sent/);assert.match(verse(26)[4],/raised up his servant Jesus, sent/)
 assert.match(records['acts3-26'].context,/does not force one sense/)
})
test('Named source contextual boundaries in Temple, Roman and prophetic material',()=>{
 for(const id of ['acts3-2','acts3-11'])assert.equal(records[id].readings[0].relation,'context')
 assert.match(records['acts3-2'].readings[0].limit,/not identification/)
 assert.match(records['acts3-13'].readings[1].limit,/not corroboration/)
 assert.match(records['acts3-18'].context,/does not specify/)
 assert.equal(records['acts3-18'].readings.find(r=>r.sourceId.endsWith('rashi')).relation,'context')
 assert.match(records['acts3-25'].context,/families.*nations/)
 assert.match(records['acts3-23'].limits,/No warrant/)
})
