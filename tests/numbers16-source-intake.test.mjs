import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import {records,sources,nativeAnchors} from '../src/verseMeaning/numbers16.js'
const books=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f))))
const num=books.find(b=>b.code==='Num')
const v=n=>num.chapters[15][n-1]
test('Numbers 16 records contain unique explanations and exact five-edition corpus anchors',()=>{
 assert.equal(Object.keys(records).length,50)
 assert.equal(num.chapters[15].filter(r=>r.some(Boolean)).length,50)
 const seen=new Set(),s=new Set(),q=new Set()
 for(let n=1;n<=50;n++){
  const id='numbers16-'+n,r=records[id]
  assert.ok(validVerseMeaningRecord(r,sources))
  assert.ok(Object.isFrozen(r.phrases[0]))
  assert.ok(!s.has(r.summary)&&!q.has(r.reflection))
  s.add(r.summary);q.add(r.reflection)
  for(const [i,e] of meaningEditions.entries()){
   assert.equal(nativeAnchors[id][e],'Num.16.'+n);assert.ok(v(n)[i]?.trim())
   seen.add(e+':'+nativeAnchors[id][e])
  }
  assert.equal(r.locator,n<=35?'Numbers 16:'+n:'Numbers 17:'+(n-35))
 }
 assert.equal(seen.size,250)
})
test('Numbers 16 variants and limits are independently inspectable',()=>{
 assert.match(v(14)[0],/Thou hast brought us indeed/)
 assert.match(v(14)[3],/not brought/)
 assert.match(v(30)[4],/Sheol/)
 assert.match(v(32)[0],/tents/)
 assert.match(v(32)[3],/men that appertained unto Korah/)
 assert.match(v(42)[4],/cloud/)
 assert.match(v(43)[0],/cloud/)
 assert.match(v(48)[0],/prayed/)
 assert.doesNotMatch(v(48)[4],/prayed/)
 assert.match(records['numbers16-14'].summary,/may be ironic/)
 assert.match(records['numbers16-32'].readings[0].locator,/16:32/)
 assert.match(records['numbers16-22'].limits,/collective guilt/)
 assert.match(records['numbers16-46'].limits,/Not medical/)
 assert.equal(records['numbers16-36'].basis,'numbers1519-j17')
})
