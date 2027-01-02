import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import {records,sources,nativeAnchors} from '../src/verseMeaning/numbers17.js'
const num=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num')
test('Numbers 17 exact native refs and Hebrew verse offsets',()=>{
 const chapter=num.chapters[16],seen=new Set()
 assert.equal(Object.keys(records).length,13)
 assert.equal(chapter.filter(r=>r.some(Boolean)).length,13)
 for(let n=1;n<=13;n++){
  const id='numbers17-'+n,r=records[id]
  assert.ok(validVerseMeaningRecord(r,sources))
  assert.equal(r.locator,'Numbers 17:'+(n+15))
  for(const [i,e] of meaningEditions.entries()){
   assert.ok(chapter[n-1][i]?.trim())
   assert.equal(nativeAnchors[id][e],'Num.17.'+n)
   seen.add(e+':'+nativeAnchors[id][e])
  }
 }
 assert.equal(seen.size,65)
 assert.match(chapter[5][0],/besides the rod/)
 assert.match(chapter[5][1],/absque/)
 assert.match(chapter[5][2],/aside from/)
 assert.match(chapter[5][3],/among/)
 assert.match(chapter[5][4],/among/)
 assert.match(records['numbers17-6'].summary,/include Aaron among/)
 assert.match(records['numbers17-10'].readings[1].locator,/Hebrews 9:4/)
 assert.match(records['numbers17-10'].readings[1].body,/differs/)
 assert.match(records['numbers17-13'].limits,/reported fear/)
})
