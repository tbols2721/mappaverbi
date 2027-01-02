import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import {records,sources,nativeAnchors,campNumbers} from '../src/verseMeaning/numbers2.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[1]
test('Numbers 2 exact native anchors and four arithmetic subtotals',()=>{
 const seen=new Set()
 assert.equal(Object.keys(records).length,34)
 assert.equal(raw.filter(r=>r.some(Boolean)).length,34)
 for(let n=1;n<=34;n++){
  const id='numbers2-'+n,r=records[id]
  assert.ok(validVerseMeaningRecord(r,sources))
  assert.equal(r.locator,'Numbers 2:'+n)
  for(const [i,e] of meaningEditions.entries()){
   assert.ok(raw[n-1][i]?.trim())
   assert.equal(nativeAnchors[id][e],'Num.2.'+n)
   seen.add(e+':'+nativeAnchors[id][e])
  }
 }
 assert.equal(seen.size,170)
 assert.deepEqual(campNumbers.map(g=>g.total),[186400,151450,108100,157600])
 for(const g of campNumbers)assert.equal(g.components.reduce((x,y)=>x+y,0),g.total)
 assert.equal(campNumbers.reduce((x,g)=>x+g.total,0),603550)
 assert.match(raw[13][3],/Reuel/)
 assert.match(raw[16][3],/midst/)
 assert.match(records['numbers2-2'].readings[0].body,/later interpretations/)
 assert.match(records['numbers2-32'].limits,/not proof/)
})
