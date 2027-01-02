import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as content from '../src/verseMeaning/numbers33.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[32]
test('Numbers 33 exact itinerary anchors, numbering boundaries and sensitive source distinctions',()=>{
 const seen=new Set();assert.equal(Object.keys(content.records).length,56)
 for(let n=1;n<=56;n++){
  const id='numbers33-'+n,r=content.records[id];assert.ok(validVerseMeaningRecord(r,content.sources),id)
  for(const [i,e] of meaningEditions.entries()){const anchor=content.nativeAnchors[id][e];assert.equal(anchor,'Num.33.'+n);assert.ok(raw[n-1][i]);seen.add(e+':'+anchor)}
 }
 assert.equal(seen.size,280)
 assert.match(raw[9][0],/departing from the Red Sea/);assert.doesNotMatch(raw[9][4],/departed from the Red Sea|traveled from the Red Sea/)
 assert.match(raw[10][4],/traveled from the Red Sea/);assert.match(raw[15][0],/graves of lust/);assert.match(raw[15][4],/Kibroth Hattaavah/)
 assert.match(raw[35][0],/desert of Sin/);assert.match(raw[35][4],/wilderness of Zin/)
 assert.match(raw[51][0],/Destroy all the inhabitants/);assert.match(raw[51][4],/drive out all the inhabitants/)
 assert.match(raw[54][0],/not kill/);assert.match(raw[54][4],/do not drive out/)
 assert.match(content.records['numbers33-1'].readings[0].body,/possible literary pattern/)
 assert.match(content.records['numbers33-30'].readings[0].body,/possible variant tradition/)
 assert.match(content.records['numbers33-52'].limits,/not an authorization/)
})
