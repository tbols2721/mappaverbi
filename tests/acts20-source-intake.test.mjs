import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts20.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts20-anchors.json',import.meta.url)))
test('38 original guides and 190 exact populated native anchors',()=>{
 assert.equal(Object.keys(records).length,38);assert.equal(anchors.length,38)
 const seen=new Set(),sums=new Set(),q=new Set()
 for(const[i,x]of anchors.entries()){
  assert.equal(x.id,'acts20-'+(i+1));const r=records[x.id]
  assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x));assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!q.has(r.reflection));sums.add(r.summary);q.add(r.reflection)
  for(const[j,e]of meaningEditions.entries()){assert.equal(x.refs[e],'Acts.20.'+(i+1));assert.ok(a.chapters[19][i][j].trim());seen.add(e+':'+x.refs[e])}
 }
 assert.equal(seen.size,190)
})



test('exact native timing, appended CPDV commentary, names and textual differences',()=>{
 const v=n=>a.chapters[19][n-1]
 assert.match(v(4)[0],/son of Pyrrhus/);assert.doesNotMatch(v(4)[4],/Pyrrhus/)
 assert.match(v(7)[2],/first Sabbath/);assert.match(v(7)[2],/Easter Sunday was celebrated/);assert.match(v(7)[4],/first day of the week/)
 assert.match(v(10)[0],/soul/);assert.match(v(10)[4],/life/)
 assert.doesNotMatch(v(15)[0],/Trogyllium/);assert.match(v(15)[4],/Trogyllium/)
 assert.match(v(17)[2],/greater by birth/);assert.match(v(17)[4],/elders/)
 assert.match(v(21)[0],/Jesus Christ/);assert.doesNotMatch(v(21)[4],/Christ/)
 assert.match(v(23)[0],/Jerusalem/);assert.doesNotMatch(v(23)[4],/Jerusalem/)
 assert.doesNotMatch(v(24)[0],/joy/);assert.match(v(24)[4],/joy/)
 assert.match(v(28)[0],/bishops/);assert.match(v(28)[4],/overseers/)
 assert.match(v(28)[4],/Lord and God/);assert.match(v(28)[0],/Church of God/)
})
