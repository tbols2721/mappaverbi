import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import {records,sources,nativeAnchors,serviceCounts} from '../src/verseMeaning/numbers4.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[3]
test('Numbers 4 exact native service census and terminology',()=>{
 const seen=new Set()
 assert.equal(Object.keys(records).length,49)
 assert.equal(raw.filter(r=>r.some(Boolean)).length,49)
 for(let n=1;n<=49;n++){
  const id='numbers4-'+n,r=records[id]
  assert.ok(validVerseMeaningRecord(r,sources))
  for(const [i,e] of meaningEditions.entries()){
   assert.ok(raw[n-1][i]?.trim())
   assert.equal(nativeAnchors[id][e],'Num.4.'+n)
   seen.add(e+':'+nativeAnchors[id][e])
  }
 }
 assert.equal(seen.size,245)
 assert.deepEqual(serviceCounts,[2750,2630,3200])
 assert.equal(serviceCounts.reduce((a,b)=>a+b,0),8580)
 assert.match(raw[5][0],/violet/)
 assert.match(raw[5][2],/hyacinth/)
 assert.match(raw[5][3],/badgers/)
 assert.match(raw[5][4],/sealskin/)
 assert.match(records['numbers4-6'].summary,/hyacinth/)
 assert.match(records['numbers4-6'].phrases[0][1],/definite animal species/)
 assert.match(records['numbers4-19'].limits,/No modern spiritual threat/)
 assert.equal(records['numbers4-4'].locator,'Numbers 4:4–5')
})
