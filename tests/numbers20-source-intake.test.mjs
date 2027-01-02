import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as twenty from '../src/verseMeaning/numbers20.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[19]
test('Numbers 20 exact native union, explicit combined clauses and mourning offset',()=>{
 assert.equal(Object.keys(twenty.records).length,30);const seen=new Set()
 for(let n=1;n<=30;n++){
  const id='numbers20-'+n; assert.ok(validVerseMeaningRecord(twenty.records[id],twenty.sources),id)
  for(const [i,e] of meaningEditions.entries()){
   const expected=n===29&&i>=3?null:'Num.20.'+(n===30&&i>=3?29:n)
   assert.equal(twenty.nativeAnchors[id][e],expected)
   if(expected){assert.ok(raw[Number(expected.split('.')[2])-1][i]?.trim());seen.add(e+':'+expected)}
  }
 }
 const expected=new Set();for(const [v,r] of raw.entries())for(const [i,e] of meaningEditions.entries())if(r[i])expected.add(e+':Num.20.'+(v+1))
 assert.equal(seen.size,148);assert.deepEqual(seen,expected)
 assert.match(raw[5][0],/fountain of living water/);assert.doesNotMatch(raw[5][4],/fountain/)
 assert.match(raw[23][0],/he was incredulous/);assert.match(raw[23][3],/ye rebelled/)
 assert.match(raw[28][0],/Aaron being dead/);assert.match(raw[28][4],/thirty days/)
 assert.match(raw[29][0],/thirty days/);assert.equal(raw[29][4],null)
 assert.match(twenty.records['numbers20-29'].locator,/combined/);assert.match(twenty.records['numbers20-30'].locator,/29.*30/)
})
