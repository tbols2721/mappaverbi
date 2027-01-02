import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts5.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts5-anchors.json',import.meta.url)))
test('Acts 5 exact 42 unique original guides and 210 actual native anchors',()=>{
 assert.equal(Object.keys(records).length,42);assert.equal(anchors.length,42)
 const sums=new Set(),qs=new Set(),seen=new Set()
 for(const [i,x] of anchors.entries()){
  const r=records[x.id];assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x))
  assert.equal(x.id,'acts5-'+(i+1));assert.equal(x.status,'source-checked');assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!qs.has(r.reflection));sums.add(r.summary);qs.add(r.reflection)
  for(const [j,e] of meaningEditions.entries()){assert.equal(x.refs[e],'Acts.5.'+(i+1));assert.ok(a.chapters[4][i][j].trim());seen.add(e+':'+x.refs[e])}
 }
 assert.equal(seen.size,210)
})
test('Exact variants and split assent at 5:39–40',()=>{
 const verse=n=>a.chapters[4][n-1]
 assert.match(verse(2)[0],/fraud/);assert.doesNotMatch(verse(2)[4],/fraud/)
 assert.match(verse(3)[2],/tempted/);assert.match(verse(3)[4],/filled/)
 assert.match(verse(15)[0],/delivered from their infirmities/);assert.doesNotMatch(verse(15)[4],/infirmities/)
 assert.match(verse(24)[3],/high priest/);assert.doesNotMatch(verse(24)[0],/high priest(?!s)/)
 assert.match(verse(39)[0],/consented/);assert.match(verse(40)[4],/agreed/)
 assert.match(records['acts5-39'].context,/verse 40/)
 assert.match(verse(41)[3],/his name/);assert.match(verse(41)[4],/Jesus/)
})
test('Property agency, later Mishnah and historical chronology distinctions',()=>{
 assert.match(records['acts5-4'].limits,/compel transfers/)
 assert.match(records['acts5-15'].limits,/never replace medical care/)
 const s=records['acts5-34'].readings.find(x=>x.sourceId.endsWith('sotah'));assert.equal(s.relation,'context');assert.match(s.limit,/around 200 CE/)
 assert.match(records['acts5-36'].context,/44–46.*opposite order/)
 assert.match(records['acts5-37'].context,/opposite Acts/)
 assert.match(records['acts5-36'].limits,/No verified identification/)
 assert.equal(records['acts5-33'].readings.find(x=>x.sourceId.endsWith('deut13')).relation,'context')
})
