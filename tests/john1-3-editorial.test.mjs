import test from 'node:test'
import assert from 'node:assert/strict'
import {loadCorpus} from '../cli/reader.mjs'
import {validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as one from '../src/verseMeaning/john1.js'
import * as two from '../src/verseMeaning/john2.js'
import * as three from '../src/verseMeaning/john3.js'
const db=loadCorpus(), editions=['drc','vul','cpdv','kjv','web']
test('John 1–3 draft modules have exact native row coverage and valid frozen records',()=>{
 const sourceIds=new Set(),anchors=new Set();let count=0
 for(const [chapter,last,pack] of [[1,51,one],[2,25,two],[3,36,three]]){
  assert.equal(Object.keys(pack.records).length,last)
  for(const id of Object.keys(pack.sources)){assert.ok(!sourceIds.has(id));sourceIds.add(id)}
  for(let v=1;v<=last;v++){
   const id=`John.${chapter}.${v}`, record=pack.records[`john${chapter}-${v}`];assert.ok(validVerseMeaningRecord(record,pack.sources),id);assert.ok(Object.isFrozen(record));assert.ok(Object.isFrozen(record.phrases));assert.ok(record.reflection.endsWith('?'));assert.equal(record.locator,`John ${chapter}:${v}`);count++
   for(const e of editions){assert.ok(db.get(id)?.[e],`${id}/${e}`);const key=e+':'+id;assert.ok(!anchors.has(key));anchors.add(key)}
  }
  assert.equal(db.get(`John.${chapter}.${last+1}`),undefined)
 }
 assert.equal(count,112);assert.equal(anchors.size,560);assert.equal(sourceIds.size,24)
})
test('Reviewable source cards preserve explicit distinct readings and actual edition differences',()=>{
 assert.match(db.get('John.1.5').drc,/comprehend/);assert.match(db.get('John.1.5').web,/overcome/)
 assert.match(db.get('John.1.28').kjv,/Bethabara/);assert.match(db.get('John.1.28').web,/Bethany/)
 assert.match(db.get('John.1.42').kjv,/son of Jona.*A stone/);assert.match(db.get('John.1.42').web,/son of Jonah/)
 assert.match(db.get('Ps.68.10').drc,/zeal of thy house/);assert.match(db.get('Ps.69.9').kjv,/zeal of thine house/)
 assert.match(db.get('John.3.8').drc,/Spirit breatheth/);assert.match(db.get('John.3.8').web,/wind blows/)
 for(const e of editions)assert.ok(db.get('John.3.13')[e]);assert.match(three.records['john3-13'].summary,/NABRE omits/)
 assert.ok(three.records['john3-5'].readings.some(x=>x.sourceId==='calvin-john3-1-6'&&/rejects direct/.test(x.body)))
 assert.ok(three.records['john3-14'].readings.some(x=>x.sourceId==='calvin-john3-13-18'&&/rejects a direct-cross/.test(x.body)))
 assert.ok(three.records['john3-14'].readings.some(x=>x.sourceId==='chrysostom-homily27-john3'&&/crucifixion/.test(x.body)))
 const jewish=three.records['john3-14'].readings.find(x=>x.sourceId==='mishnah-rosh3-8-john3');assert.equal(jewish.relation,'context');assert.match(jewish.limit,/later Jewish reading of Numbers/)
 assert.match(one.records['john1-28'].limits,/exact site remains uncertain/);assert.match(three.records['john3-23'].limits,/precise site remains uncertain/)
})
