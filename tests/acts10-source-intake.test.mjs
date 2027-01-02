import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {records,sources} from '../src/verseMeaning/acts10.js'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const a=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
const anchors=JSON.parse(readFileSync(new URL('../docs/acts10-anchors.json',import.meta.url)))
test('48 original records and 240 exact available native anchors',()=>{
 assert.equal(Object.keys(records).length,48);assert.equal(anchors.length,48)
 const seen=new Set(),sums=new Set(),q=new Set()
 for(const[i,x]of anchors.entries()){
  assert.equal(x.id,'acts10-'+(i+1));const r=records[x.id]
  assert.ok(validVerseMeaningRecord(r,sources),x.id);assert.ok(validMeaningStatus(x));assert.equal(x.reviewed,null)
  assert.ok(!sums.has(r.summary)&&!q.has(r.reflection));sums.add(r.summary);q.add(r.reflection)
  for(const[j,e]of meaningEditions.entries()){assert.equal(x.refs[e],'Acts.10.'+(i+1));assert.ok(a.chapters[9][i][j].trim());seen.add(e+':'+x.refs[e])}
 }
 assert.equal(seen.size,240)
})
test('actual edition distinctions 6,12,15,25,28–33,46–48',()=>{
 const v=n=>a.chapters[9][n-1]
 assert.match(v(6)[0],/tell thee/);assert.doesNotMatch(v(6)[4],/tell/)
 assert.match(v(12)[3],/wild beasts/);assert.doesNotMatch(v(12)[0],/wild beasts/)
 assert.match(v(15)[2],/common/);assert.match(v(15)[4],/unclean/)
 assert.match(v(25)[2],/reverenced/);assert.match(v(28)[2],/abominable/);assert.match(v(28)[4],/unlawful/)
 assert.match(v(29)[0],/no doubt/);assert.match(v(29)[3],/gainsaying/);assert.match(v(29)[4],/complaint/)
 assert.match(v(30)[3],/fasting/);assert.doesNotMatch(v(30)[0],/fasting/)
 assert.match(v(32)[4],/speak to you/);assert.doesNotMatch(v(32)[0],/speak to you/)
 assert.match(v(33)[0],/thy sight/);assert.match(v(33)[4],/sight of God/)
 assert.doesNotMatch(v(46)[0],/Peter/);assert.match(v(46)[4],/Peter answered/)
 assert.match(v(48)[0],/Lord Jesus Christ/);assert.match(v(48)[3],/name of the Lord\./);assert.match(v(48)[4],/name of Jesus Christ/)
})
test('Torah and later rabbinic context distinguished, no individual proof or group blame',()=>{
 assert.match(records['acts10-1'].limits,/independent identification/)
 assert.equal(records['acts10-1'].readings[0].relation,'context')
 const later=records['acts10-28'].readings.find(x=>x.sourceId==='acts10-mishnah')
 assert.equal(later.relation,'context');assert.match(later.limit,/later than the Acts events/)
 assert.match(records['acts10-15'].context,/28/)
 assert.match(records['acts10-34'].limits,/novel rejection of Judaism/)
 assert.equal(records['acts10-34'].readings.find(x=>x.sourceId==='acts10-deuteronomy10').relation,'context')
 assert.match(records['acts10-39'].limits,/hereditary guilt/)
})
