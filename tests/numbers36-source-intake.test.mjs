import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as content from '../src/verseMeaning/numbers36.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[35]
test('Numbers 36 exact native inheritance and marriage distinction',()=>{
 const seen=new Set();assert.equal(Object.keys(content.records).length,13)
 for(let n=1;n<=13;n++){
  const id='numbers36-'+n,r=content.records[id];assert.ok(validVerseMeaningRecord(r,content.sources),id)
  for(const [i,e] of meaningEditions.entries()){const anchor=content.nativeAnchors[id][e];assert.equal(anchor,'Num.36.'+n);assert.ok(raw[n-1][i]);seen.add(e+':'+anchor)}
 }
 assert.equal(seen.size,65)
 assert.doesNotMatch(raw[0][0],/Eleazar/);assert.doesNotMatch(raw[0][4],/Eleazar/)
 assert.match(raw[3][0],/fiftieth year/);assert.doesNotMatch(raw[3][4],/fiftieth/)
 assert.match(raw[6][0],/all men shall marry/);assert.doesNotMatch(raw[6][4],/marry/)
 assert.match(raw[7][0],/all women/);assert.match(raw[7][4],/Every daughter who possesses an inheritance/)
 assert.match(raw[9][0],/separated by the Lord/);assert.doesNotMatch(raw[9][4],/separated/)
 assert.match(content.records['numbers36-4'].readings[0].body,/inheritance from a sale/)
 assert.match(content.records['numbers36-4'].readings[1].body,/circumstances before the Jubilee/)
 assert.match(content.records['numbers36-8'].limits,/forced marriage/)
})
