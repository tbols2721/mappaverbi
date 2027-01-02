import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as content from '../src/verseMeaning/numbers32.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[31]
test('Numbers 32 exact tribal settlement native anchors and distinct source readings',()=>{
 const seen=new Set();assert.equal(Object.keys(content.records).length,42)
 for(let n=1;n<=42;n++){
  const id='numbers32-'+n,r=content.records[id];assert.ok(validVerseMeaningRecord(r,content.sources),id)
  for(const [i,e] of meaningEditions.entries()){const anchor=content.nativeAnchors[id][e];assert.equal(anchor,'Num.32.'+n);assert.ok(raw[n-1][i]);seen.add(e+':'+anchor)}
 }
 assert.equal(seen.size,210);assert.match(raw[8][0],/valley of the cluster/);assert.match(raw[8][4],/valley of Eshcol/)
 assert.doesNotMatch(raw[21][0],/return/);assert.match(raw[21][4],/return/)
 assert.match(raw[34][0],/Etroth, and Sophan/);assert.match(raw[34][4],/Atroth-shophan/)
 assert.match(raw[38][2],/putting to death/);assert.match(raw[38][4],/dispossessed/)
 assert.match(content.records['numbers32-33'].readings[0].body,/editorial hypothesis/)
})
