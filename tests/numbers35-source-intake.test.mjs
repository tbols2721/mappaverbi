import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as content from '../src/verseMeaning/numbers35.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[34]
test('Numbers 35 exact native refuge and legal distinctions',()=>{
 const seen=new Set();assert.equal(Object.keys(content.records).length,34)
 for(let n=1;n<=34;n++){
  const id='numbers35-'+n,r=content.records[id];assert.ok(validVerseMeaningRecord(r,content.sources),id)
  for(const [i,e] of meaningEditions.entries()){const anchor=content.nativeAnchors[id][e];assert.equal(anchor,'Num.35.'+n);assert.ok(raw[n-1][i]);seen.add(e+':'+anchor)}
 }
 assert.equal(seen.size,170)
 assert.match(raw[3][0],/thousand paces/);assert.match(raw[3][4],/thousand cubits/)
 assert.doesNotMatch(raw[1][0],/Cities|cities/);assert.match(raw[1][4],/cities/)
 assert.match(raw[24][0],/innocent/);assert.match(raw[24][4],/man slayer/)
 assert.match(raw[25][0],/murderer/);assert.match(raw[25][4],/man slayer/)
 assert.doesNotMatch(raw[31][0],/ransom/);assert.match(raw[31][4],/ransom/)
 assert.match(content.records['numbers35-4'].readings[0].body,/traditional reconciliation/)
 assert.match(content.records['numbers35-27'].limits,/not an endorsement/)
})
