import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts2.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const read=name=>JSON.parse(gunzipSync(readFileSync(new URL('../public/text/'+name,import.meta.url))))
const a=read('12.gz').find(b=>b.code==='Acts')
const book=code=>readdirSync(new URL('../public/text/',import.meta.url)).filter(f=>f.endsWith('.gz')).map(read).flat().find(b=>b.code===code)
const anchors=JSON.parse(readFileSync(new URL('../docs/acts2-anchors.json',import.meta.url)))
test('Acts 2 47 unique original guides and 235 exact actual native anchors',()=>{
 assert.equal(Object.keys(records).length,47);assert.equal(anchors.length,47)
 const sums=new Set(),qs=new Set(),seen=new Set()
 for(const [i,x] of anchors.entries()){
  const r=records[x.id];assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x))
  assert.equal(x.id,'acts2-'+(i+1));assert.equal(x.status,'source-checked');assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!qs.has(r.reflection));sums.add(r.summary);qs.add(r.reflection)
  for(const [j,e] of meaningEditions.entries()){assert.equal(x.refs[e],'Acts.2.'+(i+1));assert.ok(a.chapters[1][i][j].trim());seen.add(e+':'+x.refs[e])}
 }
 assert.equal(seen.size,235)
})
test('Exact poetry numbering, diaspora placement and native text variation',()=>{
 const ps=book('Ps'),joel=book('Joel')
 for(const row of joel.chapters[1].slice(27,32))assert.ok(row.every(v=>typeof v==='string'&&v.trim()))
 assert.match(ps.chapters[14][9][1],/vias vitæ/);assert.equal(ps.chapters[14][10][1],null)
 assert.match(ps.chapters[15][8][3],/glory/);assert.match(ps.chapters[15][8][4],/tongue.*safety/)
 assert.match(records['acts2-28'].context,/VUL 15:10/)
 assert.match(a.chapters[1][9][3],/proselytes/);assert.match(a.chapters[1][10][0],/proselytes/)
 assert.match(a.chapters[1][21][2],/Nazarene/);assert.match(a.chapters[1][23][0],/hell/);assert.match(a.chapters[1][23][4],/death/)
 assert.match(records['acts2-23'].limits,/collective blame/)
 assert.equal(records['acts2-9'].readings[0].relation,'context')
})
test('Baptism interpretive sources distinguished, geographic historical account bounded',()=>{
 const readings=records['acts2-38'].readings
 assert.equal(readings.find(x=>x.sourceId.endsWith('catechism')).relation,'context')
 assert.equal(readings.find(x=>x.sourceId.endsWith('bfm')).relation,'context')
 assert.equal(readings.find(x=>x.sourceId.endsWith('oca')).relation,'direct-commentary')
 assert.match(records['acts2-9'].readings[0].limit,/not confirmation/)
})
