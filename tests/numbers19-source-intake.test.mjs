import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import {records,sources,nativeAnchors} from '../src/verseMeaning/numbers19.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[18]
test('Numbers 19 exact anchors and named readings distinguish ritual status from health',()=>{
 const seen=new Set()
 assert.equal(Object.keys(records).length,22)
 assert.equal(raw.filter(r=>r.some(Boolean)).length,22)
 for(let n=1;n<=22;n++){
  const id='numbers19-'+n,r=records[id]
  assert.ok(validVerseMeaningRecord(r,sources))
  assert.equal(r.locator,'Numbers 19:'+n)
  for(const [i,e] of meaningEditions.entries()){
   assert.ok(raw[n-1][i]?.trim())
   assert.equal(nativeAnchors[id][e],'Num.19.'+n)
   seen.add(e+':'+nativeAnchors[id][e])
  }
 }
 assert.equal(seen.size,110)
 assert.match(raw[2][0],/in the sight of all/)
 assert.match(raw[2][3],/before his face/)
 assert.match(raw[18][0],/unclean until the evening/)
 assert.match(raw[18][3],/clean at even/)
 assert.match(records['numbers19-3'].readings[0].body,/non-priest/)
 assert.match(records['numbers19-11'].limits,/Not an infection/)
 assert.equal(records['numbers19-17'].readings[0].relation,'context')
 assert.match(records['numbers19-21'].readings[0].body,/carrying/)
})
