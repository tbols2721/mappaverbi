import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as content from '../src/verseMeaning/numbers27.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[26]
test('Numbers 27 exact semantic divisions, 115 native anchors and five explicit nulls',()=>{
 const seen=new Set(),allKeys=Object.keys(content.records);let unavailable=0
 assert.equal(allKeys.length,24)
 for(const id of allKeys){
  const n=id.split('-')[1]
  assert.ok(validVerseMeaningRecord(content.records[id],content.sources),id)
  for(const [i,e] of meaningEditions.entries()){
   const expected=n==='8a'?(i<3?'Num.27.7':null):n==='4'&&i<3?null:'Num.27.'+(i<3&&['5','6','7'].includes(n)?Number(n)-1:n)
   assert.equal(content.nativeAnchors[id][e],expected,id+':'+e)
   if(expected){assert.ok(raw[Number(expected.split('.')[2])-1][i]?.trim());assert.ok(!seen.has(e+':'+expected));seen.add(e+':'+expected)}else unavailable++
  }
 }
 assert.equal(seen.size,115);assert.equal(unavailable,5)
 const union=new Set(raw.flatMap((row,n)=>meaningEditions.flatMap((e,i)=>row[i]?[e+':Num.27.'+(n+1)]:[])))
 assert.deepEqual(seen,union)
 assert.match(raw[2][0],/Give us a possession/);assert.match(raw[3][4],/Give to us a possession/)
 assert.match(raw[3][0],/referred their cause/);assert.match(raw[4][4],/brought their cause/)
 assert.match(raw[5][0],/demand a just thing/);assert.match(raw[6][4],/speak right/)
 assert.match(raw[6][0],/thou shalt speak these things/);assert.match(raw[7][4],/speak to the children of Israel/)
 assert.match(raw[20][4],/Urim/);assert.doesNotMatch(raw[20][0],/Urim/)
 assert.deepEqual(content.records['numbers27-17'].readings.map(r=>r.sourceId),['numbers2530-r27','numbers2530-mark6'])
})
