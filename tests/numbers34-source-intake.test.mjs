import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as content from '../src/verseMeaning/numbers34.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[33]
test('Numbers 34 boundaries and named representatives exact native anchors',()=>{
 const seen=new Set();assert.equal(Object.keys(content.records).length,29)
 for(let n=1;n<=29;n++){
  const id='numbers34-'+n,r=content.records[id];assert.ok(validVerseMeaningRecord(r,content.sources),id)
  for(const [i,e] of meaningEditions.entries()){const anchor=content.nativeAnchors[id][e];assert.equal(anchor,'Num.34.'+n);assert.ok(raw[n-1][i]);seen.add(e+':'+anchor)}
 }
 assert.equal(seen.size,145)
 assert.match(raw[3][0],/ascent of the Scorpion/);assert.match(raw[3][4],/ascent of Akrabbim/)
 assert.match(raw[6][0],/most high mountain/);assert.match(raw[6][4],/Mount Hor/)
 assert.match(raw[10][0],/fountain of Daphnis/);assert.match(raw[10][4],/east side of Ain/)
 assert.match(raw[19][0],/Samuel/);assert.match(raw[19][4],/Shemuel/)
 assert.match(content.records['numbers34-7'].readings[0].body,/distinguishes/)
 assert.match(content.records['numbers34-2'].limits,/contemporary territorial claim/)
})
