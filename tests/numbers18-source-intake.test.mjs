import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import {records,sources,nativeAnchors} from '../src/verseMeaning/numbers18.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[17]
test('Numbers 18 all native anchors and distinct guide texts',()=>{
 const seen=new Set()
 assert.equal(Object.keys(records).length,32)
 assert.equal(raw.filter(r=>r.some(Boolean)).length,32)
 for(let n=1;n<=32;n++){
  const id='numbers18-'+n,r=records[id]
  assert.ok(validVerseMeaningRecord(r,sources))
  assert.equal(r.locator,'Numbers 18:'+n)
  for(const [i,e] of meaningEditions.entries()){
   assert.ok(raw[n-1][i]?.trim())
   assert.equal(nativeAnchors[id][e],'Num.18.'+n)
   seen.add(e+':'+nativeAnchors[id][e])
  }
 }
 assert.equal(seen.size,160)
 assert.match(raw[9][0],/males only/)
 assert.match(raw[10][0],/daughters/)
 assert.match(raw[15][0],/obols/)
 assert.match(raw[15][3],/gerahs/)
 assert.match(raw[22][0],/sins of the people/)
 assert.match(raw[22][3],/their iniquity/)
 assert.match(records['numbers18-19'].readings[0].body,/interpretive proposal/)
 assert.match(records['numbers18-20'].limits,/assigned cities/)
 assert.match(records['numbers18-4'].limits,/No broad exclusion/)
})
