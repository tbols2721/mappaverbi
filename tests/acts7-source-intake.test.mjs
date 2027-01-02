import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts7.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts7-anchors.json',import.meta.url)))
test('Acts7 exact 60 semantics, 297 distinct native anchors, three explicit nulls',()=>{
 assert.equal(Object.keys(records).length,60);assert.equal(anchors.length,60)
 const unique=new Set(),seen=new Set(),q=new Set();let absent=0
 for(const [i,x] of anchors.entries()){
  const r=records[x.id];assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x),x.id)
  assert.equal(x.id,'acts7-'+(i+1));assert.equal(x.status,'source-checked');assert.equal(x.reviewed,null)
  assert.ok(!unique.has(r.summary)&&!q.has(r.reflection));unique.add(r.summary);q.add(r.reflection)
  for(const [j,e] of meaningEditions.entries()){
    const n=i+1,joint=j<3
    if(joint&&n===56){assert.equal(x.refs[e],null);absent++;continue}
    const v=joint&&n>56?n-1:n;assert.equal(x.refs[e],'Acts.7.'+v)
    assert.ok(a.chapters[6][v-1][j].trim());assert.ok(!seen.has(e+':'+x.refs[e]));seen.add(e+':'+x.refs[e])
  }
 }
 assert.equal(absent,3);assert.equal(seen.size,297)
})
test('native combined declaration and shifted death, Saul consent, Joshua and prophet variation',()=>{
 const v=n=>a.chapters[6][n-1]
 assert.match(v(55)[0],/And he said/);assert.match(v(55)[1],/Et ait/);assert.match(v(55)[2],/And he said/);assert.match(v(56)[4],/Son of Man/)
 assert.match(v(59)[0],/Saul was consenting/);assert.match(v(59)[1],/Saulus autem erat consentiens/);assert.match(v(59)[2],/Saul was consenting/);assert.match(a.chapters[7][0][4],/Saul was consenting/)
 assert.equal(v(60)[0],null);assert.match(v(45)[0],/Jesus/);assert.match(v(45)[1],/Jesu/);assert.match(v(45)[2],/Joshua/)
 assert.match(v(37)[0],/Him shall you hear/);assert.match(v(37)[1],/ipsum audietis/);assert.match(v(37)[2],/listen to him/);assert.match(v(37)[3],/him shall ye hear/);assert.doesNotMatch(v(37)[4],/hear/)
})
test('distinct textual counts, burial records, quoted prophet destination and bounded reception',()=>{
 assert.match(records['acts7-14'].context,/seventy-five/)
 assert.equal(records['acts7-16'].readings.length,4);assert.match(records['acts7-16'].limits,/Do not merge/)
 assert.match(records['acts7-43'].context,/Damascus/);assert.match(records['acts7-51'].limits,/collective/)
 assert.match(records['acts7-56'].context,/no separate same-number anchor/);assert.match(records['acts7-60'].context,/8:1/)
})
