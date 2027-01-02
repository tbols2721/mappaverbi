import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as content from '../src/verseMeaning/numbers28.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[27]
test('Numbers 28 calendar and exact all edition anchors with adjacent clause distinctions',()=>{
 assert.equal(Object.keys(content.records).length,31);let count=0
 for(let n=1;n<=31;n++){
  const id='numbers28-'+n;assert.ok(validVerseMeaningRecord(content.records[id],content.sources),id)
  for(const [i,e] of meaningEditions.entries()){assert.equal(content.nativeAnchors[id][e],'Num.28.'+n);assert.ok(raw[n-1][i]);count++}
 }
 assert.equal(count,155)
 assert.match(raw[12][0],/tenth of a tenth/);assert.match(raw[12][2],/one tenth/)
 assert.match(raw[6][4],/strong drink/);assert.doesNotMatch(raw[6][0],/strong/)
 assert.match(raw[9][4],/in addition to/);assert.doesNotMatch(raw[9][0],/addition/)
 assert.match(raw[28][0],/goat/);assert.doesNotMatch(raw[28][4],/goat/)
 assert.match(raw[29][4],/goat/);assert.match(raw[30][4],/continual burnt offering/)
 assert.match(content.records['numbers28-26'].readings[0].body,/wheat/)
})
