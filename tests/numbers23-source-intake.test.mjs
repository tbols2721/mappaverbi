import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as twentyThree from '../src/verseMeaning/numbers23.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[22]
test('Numbers 23 all native slots, exact speaker and meaning differences',()=>{
 assert.equal(Object.keys(twentyThree.records).length,30)
 const seen=new Set()
 for(let n=1;n<=30;n++){
  const id='numbers23-'+n;assert.ok(validVerseMeaningRecord(twentyThree.records[id],twentyThree.sources),id)
  for(const [i,e] of meaningEditions.entries()){
   const expected='Num.23.'+n;assert.equal(twentyThree.nativeAnchors[id][e],expected);assert.ok(raw[n-1][i]?.trim());seen.add(e+':'+expected)
  }
 }
 assert.equal(seen.size,150);assert.equal(raw.filter(r=>r.some(Boolean)).length,30)
 assert.doesNotMatch(raw[2][0],/height/);assert.match(raw[2][4],/bare height/)
 assert.match(raw[3][0],/Balaam speaking/);assert.match(twentyThree.records['numbers23-4'].summary,/NABRE explicitly names Balak/)
 assert.match(raw[9][0],/stock/);assert.match(raw[9][4],/fourth part/)
 assert.match(raw[20][0],/idol/);assert.match(raw[20][4],/iniquity/)
 assert.match(twentyThree.records['numbers23-21'].summary,/NABRE.*misfortune/)
 assert.match(raw[21][0],/rhinoceros/);assert.match(raw[21][3],/unicorn/);assert.match(raw[21][4],/wild ox/)
 assert.match(raw[22][3],/against Jacob/);assert.match(raw[22][4],/with Jacob/)
 assert.match(twentyThree.records['numbers23-9'].limits,/No claim of ethnic superiority/)
})
