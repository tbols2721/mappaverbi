import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import {records,sources,nativeAnchors,censusNumbers} from '../src/verseMeaning/numbers1.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[0]
test('Numbers 1 exact anchors, named representatives and scoped census',()=>{
 const seen=new Set(),summaries=new Set()
 assert.equal(Object.keys(records).length,54)
 assert.equal(raw.filter(r=>r.some(Boolean)).length,54)
 for(let n=1;n<=54;n++){
  const id='numbers1-'+n,r=records[id]
  assert.ok(validVerseMeaningRecord(r,sources))
  assert.ok(!summaries.has(r.summary))
  summaries.add(r.summary)
  assert.equal(r.locator,'Numbers 1:'+n)
  for(const [i,e] of meaningEditions.entries()){
   assert.ok(raw[n-1][i]?.trim())
   assert.equal(nativeAnchors[id][e],'Num.1.'+n)
   seen.add(e+':'+nativeAnchors[id][e])
  }
 }
 assert.equal(seen.size,270)
 assert.deepEqual(censusNumbers,[46500,59300,45650,74600,54400,57400,40500,32200,35400,62700,41500,53400])
 assert.equal(censusNumbers.reduce((a,b)=>a+b,0),603550)
 assert.match(raw[13][0],/Duel/)
 assert.match(raw[13][2],/Reuel/)
 assert.match(raw[13][3],/Deuel/)
 assert.match(raw[47][3],/For the Lord had spoken/)
 assert.match(records['numbers1-48'].limits,/precise separate date/)
 assert.match(records['numbers1-46'].limits,/no independent confirmation/)
 assert.match(records['numbers1-51'].limits,/no modern threat/)
})
