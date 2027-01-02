import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as content from '../src/verseMeaning/numbers30.js'
import * as previous from '../src/verseMeaning/numbers29.js'
const chapters=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters
test('Numbers 29–30 complete exact cross-chapter native union and vow limits',()=>{
 const seen=new Set()
 assert.equal(Object.keys(content.records).length,17)
 for(let n=1;n<=17;n++){
  const id='numbers30-'+n;assert.ok(validVerseMeaningRecord(content.records[id],content.sources),id)
  for(const [i,e] of meaningEditions.entries()){
   const expected=i<3?'Num.30.'+n:n===1?'Num.29.40':'Num.30.'+(n-1)
   assert.equal(content.nativeAnchors[id][e],expected)
   const [_,ch,v]=expected.split('.');assert.ok(chapters[Number(ch)-1][Number(v)-1][i])
   seen.add(e+':'+expected)
  }
 }
 assert.equal(seen.size,85)
 for(const refs of Object.values(previous.nativeAnchors))for(const [e,v] of Object.entries(refs)){assert.ok(!seen.has(e+':'+v));seen.add(e+':'+v)}
 assert.equal(seen.size,280)
 const union=new Set([29,30].flatMap(c=>chapters[c-1].flatMap((row,n)=>meaningEditions.flatMap((e,i)=>row[i]?[e+':Num.'+c+'.'+(n+1)]:[]))))
 assert.deepEqual(seen,union)
 const raw=chapters[29]
 assert.match(raw[0][0],/Moses told/);assert.match(chapters[28][39][4],/Moses told/)
 assert.match(raw[5][4],/If she has a husband/);assert.match(raw[4][4],/LORD will forgive/)
 assert.doesNotMatch(raw[5][0],/forgive/)
 assert.match(raw[13][2],/fasting/);assert.match(raw[12][4],/afflict the soul/)
 assert.match(raw[15][2],/his iniquity/);assert.match(raw[14][4],/her iniquity/)
 assert.match(content.records['numbers30-14'].limits,/No fasting/)
})
