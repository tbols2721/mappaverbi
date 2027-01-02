import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts4.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts4-anchors.json',import.meta.url)))
test('Acts 4 exact 37 unique original guides and 185 native anchors',()=>{
 assert.equal(Object.keys(records).length,37);assert.equal(anchors.length,37)
 const sums=new Set(),qs=new Set(),seen=new Set()
 for(const [i,x] of anchors.entries()){
  const r=records[x.id];assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x))
  assert.equal(x.id,'acts4-'+(i+1));assert.equal(x.status,'source-checked');assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!qs.has(r.reflection));sums.add(r.summary);qs.add(r.reflection)
  for(const [j,e] of meaningEditions.entries()){assert.equal(x.refs[e],'Acts.4.'+(i+1));assert.ok(a.chapters[3][i][j].trim());seen.add(e+':'+x.refs[e])}
 }
 assert.equal(seen.size,185)
})
test('Acts 4 exact native variants and named historical context',()=>{
 const verse=n=>a.chapters[3][n-1]
 assert.match(verse(4)[4],/about five thousand/);assert.doesNotMatch(verse(4)[0],/about/)
 assert.match(verse(25)[0],/Holy Ghost/);assert.doesNotMatch(verse(25)[3],/Holy Ghost/)
 assert.match(verse(27)[0],/in this city/);assert.doesNotMatch(verse(27)[4],/in this city/)
 assert.match(verse(36)[0],/Joseph/);assert.match(verse(36)[4],/Joses.*Encouragement/)
 assert.match(records['acts4-11'].context,/117:22.*118:22/)
 assert.match(records['acts4-6'].readings[0].locator,/18.33–35/)
 assert.match(records['acts4-2'].readings[0].locator,/18.16–17/)
})
test('Contextual doctrinal, Jewish, property and historical sources distinct',()=>{
 for(const [id,tail] of [['acts4-11','rashi'],['acts4-12','lumen'],['acts4-27','nostra'],['acts4-34','deut15']])assert.equal(records[id].readings.find(r=>r.sourceId.endsWith(tail)).relation,'context')
 assert.match(records['acts4-27'].limits,/collective blame/)
 assert.match(records['acts4-32'].limits,/coercive redistribution/)
 assert.match(records['acts4-37'].readings[0].limit,/anti-Anabaptist/)
})
