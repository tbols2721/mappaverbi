import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as twentyOne from '../src/verseMeaning/numbers21.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[20]
test('Numbers 21 native exact anchors and independent later sign interpretations',()=>{
 assert.equal(Object.keys(twentyOne.records).length,35)
 const seen=new Set()
 for(let n=1;n<=35;n++){
  const id='numbers21-'+n;assert.ok(validVerseMeaningRecord(twentyOne.records[id],twentyOne.sources),id)
  for(const [i,e] of meaningEditions.entries()){
   const expected='Num.21.'+n;assert.equal(twentyOne.nativeAnchors[id][e],expected);assert.ok(raw[n-1][i]?.trim());seen.add(e+':'+expected)
  }
 }
 assert.equal(seen.size,175);assert.equal(raw.filter(r=>r.some(Boolean)).length,35)
 assert.match(raw[7][0],/brazen serpent/);assert.doesNotMatch(raw[7][4],/bronze/)
 assert.match(raw[13][0],/Red Sea/);assert.match(raw[13][4],/Vaheb/)
 assert.match(raw[29][0],/yoke/);assert.match(raw[29][4],/laid waste/)
 const readingIds=twentyOne.records['numbers21-8'].readings.map(r=>r.sourceId)
 assert.deepEqual(readingIds,['numbers2024-mishnah','numbers2024-john3'])
 assert.match(twentyOne.records['numbers21-8'].limits,/No treatment/)
 assert.match(twentyOne.records['numbers21-35'].limits,/No endorsement of mass harm/)
})
