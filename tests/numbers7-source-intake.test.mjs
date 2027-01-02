import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import {records,sources,nativeAnchors,dedicationLeaders} from '../src/verseMeaning/numbers7.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[6]
test('Numbers 7 exact 89 source records and 445 unique actual native slots',()=>{
 const seen=new Set();assert.equal(Object.keys(records).length,89);assert.equal(raw.filter(r=>r.some(Boolean)).length,89)
 for(let n=1;n<=89;n++){
  const id='numbers7-'+n;assert.ok(validVerseMeaningRecord(records[id],sources));for(const [i,e] of meaningEditions.entries()){
   assert.ok(raw[n-1][i]?.trim());assert.equal(nativeAnchors[id][e],`Num.7.${n}`);seen.add(e+':'+nativeAnchors[id][e])
  }
 }
 assert.equal(seen.size,445)
})
test('All 12 repeated day lists, named representatives and textual totals',()=>{
 assert.equal(dedicationLeaders.length,12)
 for(const [i,[tribe,leader,drc,father]] of dedicationLeaders.entries()){
  const n=12+i*6;assert.ok(raw[n-1][4].includes(tribe));assert.ok(raw[n-1][4].includes(leader));assert.ok(raw[n-1][0].includes(drc));assert.ok(raw[n-1][4].includes(father));
  for(let j=0;j<5;j++){
   assert.match(raw[n][j],j===1?/centum triginta.*septuaginta/i:/(?:hundred|hundred and)\s*(?:and )?thirty.*seventy/i)
   assert.match(raw[n+1][j],j===1?/decem.*incenso/i:/ten.*incense/i)
   assert.match(raw[n+2][j],j===1?/holocaust/i:/holocaust|burnt offering/i)
   assert.match(raw[n+3][j],j===1?/peccato/i:/sin/i)
   assert.match(raw[n+4][j],j===1?/pacificorum/i:/peace offering/i)
  }
  for(let v=n;v<n+6;v++) assert.ok(records['numbers7-'+v].context.includes(tribe))
 }
 assert.match(raw[41][0],/Duel/);assert.match(raw[41][2],/Reuel/);assert.match(raw[41][4],/Deuel/)
 assert.equal(12*(130+70),2400);assert.equal(12*10,120)
 assert.match(raw[84][4],/two thousand four hundred/);assert.match(raw[85][4],/one hundred twenty/)
 assert.match(records['numbers7-42'].summary,/Reuel/)
 assert.match(records['numbers7-89'].limits,/No independently/)
})
