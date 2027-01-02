import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as content from '../src/verseMeaning/numbers25.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[24]
test('Numbers 25 exact all native anchors, contextual violence limits and distinct source interpretation',()=>{
 assert.equal(Object.keys(content.records).length,18)
 const seen=new Set()
 for(let n=1;n<=18;n++){
  const id='numbers25-'+n
  assert.ok(validVerseMeaningRecord(content.records[id],content.sources),id)
  for(const [i,e] of meaningEditions.entries()){
   const expected='Num.25.'+n;assert.equal(content.nativeAnchors[id][e],expected);assert.ok(raw[n-1][i]?.trim());seen.add(e+':'+expected)
  }
 }
 assert.equal(seen.size,90);assert.equal(raw.filter(r=>r.some(Boolean)).length,18)
 assert.match(raw[5][0],/harlot/);assert.match(raw[5][4],/Midianite woman/)
 assert.match(raw[8][0],/slain/);assert.match(raw[8][4],/plague/)
 assert.deepEqual(content.records['numbers25-4'].readings.map(r=>r.sourceId),['numbers2530-r25','numbers2530-nab25'])
 assert.match(content.records['numbers25-8'].limits,/No medical cause or cure/)
 assert.match(content.records['numbers25-17'].limits,/No endorsement of violence/)
})
