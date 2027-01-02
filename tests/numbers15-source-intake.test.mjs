import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import {records,sources,nativeAnchors} from '../src/verseMeaning/numbers15.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[14]
test('Numbers 15 exact native anchors with clause range locators',()=>{
 const seen=new Set()
 assert.equal(Object.keys(records).length,41)
 assert.equal(raw.filter(r=>r.some(Boolean)).length,41)
 for(let n=1;n<=41;n++){
  const id='numbers15-'+n,r=records[id]
  assert.ok(validVerseMeaningRecord(r,sources))
  for(const [i,e] of meaningEditions.entries()){
   assert.ok(raw[n-1][i]?.trim())
   assert.equal(nativeAnchors[id][e],'Num.15.'+n)
   seen.add(e+':'+nativeAnchors[id][e])
  }
 }
 assert.equal(seen.size,205)
 assert.match(raw[11][0],/every ox/)
 assert.match(raw[11][3],/number/)
 assert.match(raw[15][0],/Lord spoke/)
 assert.match(raw[15][3],/One law/)
 assert.equal(records['numbers15-16'].locator,'Numbers 15:16–17')
 assert.equal(records['numbers15-20'].locator,'Numbers 15:20–21')
 assert.match(records['numbers15-35'].limits,/No modern death penalty/)
 assert.match(records['numbers15-39'].readings[0].body,/later interpretive mnemonic/)
})
