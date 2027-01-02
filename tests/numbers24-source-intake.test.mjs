import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as twentyFour from '../src/verseMeaning/numbers24.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[23]
test('Numbers 24 all native anchors, exact oracle variants and comparative source distinctions',()=>{
 assert.equal(Object.keys(twentyFour.records).length,25)
 const seen=new Set()
 for(let n=1;n<=25;n++){
  const id='numbers24-'+n;assert.ok(validVerseMeaningRecord(twentyFour.records[id],twentyFour.sources),id)
  for(const [i,e] of meaningEditions.entries()){
   const expected='Num.24.'+n;assert.equal(twentyFour.nativeAnchors[id][e],expected);assert.ok(raw[n-1][i]?.trim());seen.add(e+':'+expected)
  }
 }
 assert.equal(seen.size,125);assert.equal(raw.filter(r=>r.some(Boolean)).length,25)
 assert.match(raw[2][0],/eye is stopped up/);assert.match(raw[2][4],/eyes are open/)
 assert.match(raw[5][0],/tabernacles/);assert.match(raw[5][4],/aloes/)
 assert.match(raw[6][0],/removed/);assert.match(raw[6][4],/higher than Agag/)
 assert.match(raw[13][1],/quid populus tuus populo huic faciat/)
 assert.match(raw[23][2],/Greek warships from Italy/);assert.match(raw[23][4],/Kittim/)
 const star=twentyFour.records['numbers24-17']
 assert.deepEqual(star.readings.map(r=>r.sourceId),['numbers2024-r24','numbers2024-nab24','numbers2024-matt2'])
 assert.match(star.readings[0].body,/David/);assert.match(star.readings[1].body,/doubt/);assert.match(star.readings[2].body,/literary reuse/)
 assert.match(star.limits,/No modern conquest mandate/)
 assert.match(twentyFour.records['numbers24-19'].readings[0].body,/does not name Rome/)
})
