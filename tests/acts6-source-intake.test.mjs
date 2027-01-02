import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts6.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts6-anchors.json',import.meta.url)))
test('Acts 6 exact 15 unique original guides and 75 native anchors',()=>{
 assert.equal(Object.keys(records).length,15);assert.equal(anchors.length,15)
 const sums=new Set(),qs=new Set(),seen=new Set()
 for(const [i,x] of anchors.entries()){
  const r=records[x.id];assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x))
  assert.equal(x.id,'acts6-'+(i+1));assert.equal(x.status,'source-checked');assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!qs.has(r.reflection));sums.add(r.summary);qs.add(r.reflection)
  for(const [j,e] of meaningEditions.entries()){assert.equal(x.refs[e],'Acts.6.'+(i+1));assert.ok(a.chapters[5][i][j].trim());seen.add(e+':'+x.refs[e])}
 }
 assert.equal(seen.size,75)
})
test('Native variants in neglect, Nicolas, Stephen and false testimony',()=>{
 const verse=n=>a.chapters[5][n-1]
 assert.match(verse(1)[2],/disdain/);assert.match(verse(1)[4],/Hellenists/)
 assert.match(verse(5)[1],/advenam/);assert.match(verse(5)[2],/new arrival/);assert.match(verse(5)[4],/proselyte/)
 assert.match(verse(8)[0],/grace and fortitude/);assert.match(verse(8)[4],/faith and power/)
 assert.doesNotMatch(verse(13)[0],/blasphemous/);assert.match(verse(13)[4],/blasphemous/)
 assert.match(records['acts6-14'].context,/false/)
})
test('Specific appointment and historical artifact boundaries',()=>{
 const rec=records['acts6-6']
 assert.match(rec.context,/not explicitly bishops, priests or deacons/)
 assert.match(rec.readings.find(r=>r.sourceId.endsWith('chrysostom14')).body,/neither deacons nor presbyters/)
 assert.match(rec.readings.find(r=>r.sourceId.endsWith('oca')).body,/Church tradition/)
 const artifact=records['acts6-9'].readings.find(r=>r.sourceId.endsWith('theodotus'))
 assert.equal(artifact.relation,'context');assert.match(artifact.limit,/no demonstrated link/)
 assert.match(sources[artifact.sourceId].edition,/protected photograph not reproduced/)
 assert.match(records['acts6-5'].limits,/confuse this Philip/)
 assert.match(records['acts6-15'].context,/does not explicitly cite/)
})
