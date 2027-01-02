import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts23.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts23-anchors.json',import.meta.url)))
test('35 original guides and 175 exact populated native anchors',()=>{
 assert.equal(Object.keys(records).length,35);assert.equal(anchors.length,35)
 const seen=new Set(),sums=new Set(),q=new Set()
 for(const[i,x]of anchors.entries()){
  assert.equal(x.id,'acts23-'+(i+1));const r=records[x.id]
  assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x));assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!q.has(r.reflection));sums.add(r.summary);q.add(r.reflection)
  for(const[j,e]of meaningEditions.entries()){assert.equal(x.refs[e],'Acts.23.'+(i+1));assert.ok(a.chapters[22][i][j].trim());seen.add(e+':'+x.refs[e])}
 }
 assert.equal(seen.size,175)
})






test('native terms and contrasting account and letter wording',()=>{
 const v=n=>a.chapters[22][n-1]
 assert.match(v(1)[2],/spoken/);assert.match(v(1)[4],/lived/)
 assert.match(v(6)[3],/son of a Pharisee/);assert.match(v(6)[4],/son of Pharisees/)
 assert.match(v(8)[0],/both/);assert.match(v(8)[4],/all of these/)
 assert.doesNotMatch(v(9)[0],/fight against God/);assert.match(v(9)[4],/fight against God/)
 assert.match(v(11)[0],/constant/);assert.match(v(11)[4],/Cheer up/)
 assert.match(v(12)[0],/curse/);assert.match(v(12)[2],/oath/)
 assert.match(v(25)[0],/take money/);assert.doesNotMatch(v(25)[4],/money/)
 assert.match(v(25)[0],/wrote a letter/);assert.doesNotMatch(v(25)[1],/epistolam/);assert.match(v(26)[1],/Scribens epistolam/)
 assert.match(v(25)[2],/wrote a letter/);assert.match(v(25)[3],/wrote a letter/);assert.match(v(25)[4],/wrote a letter/)
 assert.match(records['acts23-25'].phrases[0][1],/VUL places the letter-writing introduction in verse 26/)
 assert.match(v(27)[4],/learned that he was a Roman/)
 assert.match(v(35)[2],/praetorium/);assert.match(v(35)[4],/palace/)
})
