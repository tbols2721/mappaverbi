import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts22.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts22-anchors.json',import.meta.url)))
test('30 original guides and 150 exact populated native anchors',()=>{
 assert.equal(Object.keys(records).length,30);assert.equal(anchors.length,30)
 const seen=new Set(),sums=new Set(),q=new Set()
 for(const[i,x]of anchors.entries()){
  assert.equal(x.id,'acts22-'+(i+1));const r=records[x.id]
  assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x));assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!q.has(r.reflection));sums.add(r.summary);q.add(r.reflection)
  for(const[j,e]of meaningEditions.entries()){assert.equal(x.refs[e],'Acts.22.'+(i+1));assert.ok(a.chapters[21][i][j].trim());seen.add(e+':'+x.refs[e])}
 }
 assert.equal(seen.size,150)
})





test('native terms, companions and legal-status wording',()=>{
 const v=n=>a.chapters[21][n-1]
 assert.match(v(3)[0],/zealous for the law/);assert.match(v(3)[4],/zealous for God/)
 assert.match(v(8)[2],/Nazarene/);assert.match(v(8)[4],/Nazareth/)
 assert.match(v(9)[0],/heard not/);assert.match(v(9)[4],/didn’t understand/)
 assert.doesNotMatch(v(9)[0],/afraid/);assert.match(v(9)[4],/afraid/)
 assert.match(v(13)[0],/look up/);assert.match(v(13)[4],/receive your sight/)
 assert.match(v(14)[0],/preordained/);assert.match(v(14)[4],/appointed/)
 assert.match(v(16)[0],/his name/);assert.match(v(16)[4],/name of the Lord/)
 assert.match(v(20)[0],/witness/);assert.match(v(20)[3],/martyr/)
 assert.match(v(21)[2],/nations/);assert.match(v(21)[4],/Gentiles/)
 assert.match(v(24)[0],/tortured/);assert.match(v(24)[4],/examined by scourging/)
 assert.match(v(25)[0],/uncondemned/);assert.match(v(25)[4],/not found guilty/)
 assert.match(v(28)[3],/free born/);assert.match(v(28)[4],/born a Roman/)
 assert.match(v(30)[0],/priests/);assert.match(v(30)[4],/chief priests/)
})
