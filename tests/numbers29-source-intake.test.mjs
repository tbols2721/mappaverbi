import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as content from '../src/verseMeaning/numbers29.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[28]
test('Numbers 29 exact festival anchors, seven-day arithmetic and chapter boundary',()=>{
 assert.equal(Object.keys(content.records).length,39)
 for(let n=1;n<=39;n++){
  const id='numbers29-'+n;assert.ok(validVerseMeaningRecord(content.records[id],content.sources),id)
  for(const [i,e] of meaningEditions.entries()){assert.equal(content.nativeAnchors[id][e],'Num.29.'+n);assert.ok(raw[n-1][i])}
 }
 assert.deepEqual(raw[39].map(Boolean),[false,false,false,true,true])
 assert.match(raw[39][4],/Moses told/)
 const counts=[13,12,11,10,9,8,7];assert.equal(counts.reduce((a,b)=>a+b,0),70)
 assert.equal(14*7,98);assert.equal(2*7,14)
 const words=['thirteen','twelve','eleven','ten','nine','eight','seven']
 for(const [i,n] of [13,17,20,23,26,29,32].entries())assert.match(raw[n-1][4],new RegExp(words[i]+' .*bull'))
 assert.match(raw[9][0],/tenth of a tenth/);assert.match(raw[9][2],/one tenth/)
 assert.match(raw[6][4],/no kind of work/);assert.match(raw[6][0],/servile work/)
 assert.match(content.records['numbers29-35'].readings[0].body,/seventy/)
})
