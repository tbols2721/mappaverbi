import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as five from '../src/verseMeaning/numbers5.js'
import * as six from '../src/verseMeaning/numbers6.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters
for(const [c,count,module] of [[5,31,five],[6,27,six]])test('Numbers '+c+' exact native rows and valid reviewed structure',()=>{
 const seen=new Set();assert.equal(Object.keys(module.records).length,count)
 assert.equal(raw[c-1].filter(r=>r.some(Boolean)).length,count)
 for(let n=1;n<=count;n++){
  const id='numbers'+c+'-'+n;assert.ok(validVerseMeaningRecord(module.records[id],module.sources))
  for(const [i,e] of meaningEditions.entries()){
   assert.ok(raw[c-1][n-1][i]?.trim());assert.equal(module.nativeAnchors[id][e],`Num.${c}.${n}`);seen.add(e+':'+module.nativeAnchors[id][e])
  }
 }
 assert.equal(seen.size,count*5)
})
test('Numbers 5 suspicion, ritual status, and actual native translation boundaries',()=>{
 const r=raw[4];assert.match(r[1][0],/issue of seed/);assert.match(r[1][2],/flow of seed/);assert.match(r[1][4],/discharge/)
 assert.match(r[5][0],/negligence/);assert.doesNotMatch(r[5][4],/negligence/)
 assert.match(r[15][0],/offer it/);assert.match(r[15][4],/bring her near/)
 assert.match(r[17][0],/uncover her head/);assert.match(r[17][4],/hair.*go loose/)
 assert.match(five.records['numbers5-14'].summary,/innocent/)
 for(let n=12;n<=31;n++)assert.match(five.records['numbers5-'+n].limits,/No reenactment/)
 assert.equal(five.records['numbers5-31'].readings[0].sourceId,'numbers456-sotah')
})
test('Numbers 6 vow and blessing distinct, actual clause and source context',()=>{
 const r=raw[5];assert.match(r[3][0],/raisin/);assert.match(r[3][4],/seeds.*skins/)
 assert.match(r[8][0],/again on the seventh/);assert.match(r[8][4],/On the seventh/)
 assert.match(r[11][2],/for sin/);assert.match(r[11][4],/trespass/)
 assert.match(r[24][0],/shew his face/);assert.match(r[24][4],/face to shine/)
 assert.match(r[25][0],/turn his countenance/);assert.match(r[25][4],/lift up his face/)
 assert.match(six.records['numbers6-24'].readings.find(x=>x.sourceId==='numbers456-amulets').body,/sixth century BCE/)
 assert.match(six.records['numbers6-26'].limits,/not a promise/)
})
