import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as content from '../src/verseMeaning/numbers31.js'
import * as correction from '../src/verseMeaning/numbers29.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[30]
test('Numbers 31 complete exact native anchors, sensitive limits and named sources',()=>{
 const seen=new Set();assert.equal(Object.keys(content.records).length,54)
 for(let n=1;n<=54;n++){
  const id='numbers31-'+n,r=content.records[id];assert.ok(validVerseMeaningRecord(r,content.sources),id)
  assert.ok(Object.isFrozen(r));assert.ok(Object.isFrozen(r.phrases))
  for(const [i,e] of meaningEditions.entries()){const anchor=content.nativeAnchors[id][e];assert.equal(anchor,'Num.31.'+n);assert.ok(raw[n-1][i]);seen.add(e+':'+anchor)}
 }
 assert.equal(seen.size,270)
 assert.match(raw[18][3],/captives/);assert.doesNotMatch(raw[18][0],/captives/)
 assert.match(raw[28][0],/firstfruits/);assert.match(raw[28][4],/wave offering/)
 assert.match(raw[49][0],/pray/);assert.match(raw[49][4],/atonement/)
 for(const n of [9,11,17,18,35,40,46,47])assert.match(content.records['numbers31-'+n].limits,/coercion|captives/)
 assert.match(correction.records['numbers29-35'].readings[0].body,/overnight stay in Jerusalem/)
})
