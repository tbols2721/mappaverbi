import test from 'node:test'
import assert from 'node:assert/strict'
import {loadCorpus} from '../cli/reader.mjs'
import {validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as thirteen from '../src/verseMeaning/john13.js'
import * as fourteen from '../src/verseMeaning/john14.js'
import * as fifteen from '../src/verseMeaning/john15.js'
import * as sixteen from '../src/verseMeaning/john16.js'
const db=loadCorpus(),eds=['drc','vul','cpdv','kjv','web']
test('John 13–16 complete actual edition coverage and immutable validated source records',()=>{
 const seen=new Set(), sources=new Set();let guides=0
 for(const [c,n,m] of [[13,38,thirteen],[14,31,fourteen],[15,27,fifteen],[16,33,sixteen]]){
  assert.equal(Object.keys(m.records).length,n)
  for(const id of Object.keys(m.sources)){assert.ok(!sources.has(id),id);sources.add(id)}
  for(let v=1;v<=n;v++){const key='john'+c+'-'+v, r=m.records[key];assert.ok(validVerseMeaningRecord(r,m.sources),key);assert.ok(Object.isFrozen(r));assert.ok(Object.isFrozen(r.phrases));guides++
   for(const e of eds){const id='John.'+c+'.'+v;assert.ok(db.get(id)?.[e],e+':'+id);assert.ok(!seen.has(e+':'+id));seen.add(e+':'+id)}
  }
  for(const e of eds)assert.ok(!db.get('John.'+c+'.'+(n+1))?.[e])
 }
 assert.equal(guides,129);assert.equal(seen.size,645);assert.equal(sources.size,21)
})
test('Exact split and edition differences, no implied missing row or silently shifted chapter',()=>{
 const row=(c,v)=>db.get('John.'+c+'.'+v)
 assert.match(row(13,2).drc,/supper was done/);assert.match(row(13,2).web,/During supper/)
 assert.match(row(14,11).drc,/Believe you not/);assert.doesNotMatch(row(14,11).drc,/works/);assert.match(row(14,11).web,/works/)
 assert.match(row(14,12).drc,/Otherwise believe/);assert.match(row(14,13).drc,/Because I go to the Father/);assert.match(row(14,12).vul,/quia ego ad Patrem vado/)
 assert.match(row(14,14).drc,/ask me/);assert.doesNotMatch(row(14,14).web,/ask me/)
 assert.match(row(14,17).vul,/cognoscetis.*manebit.*erit/);assert.match(row(14,17).web,/know him.*lives with you.*will be in you/)
 assert.match(row(14,24).cpdv,/does not keep not/)
 assert.match(row(14,18).kjv,/comfortless/);assert.match(row(14,18).drc,/orphans/)
 assert.match(row(16,4).web,/from the beginning/);assert.doesNotMatch(row(16,4).drc,/beginning/);assert.match(row(16,5).drc,/from the beginning/)
 assert.match(row(16,16).kjv,/because I go to the Father/);assert.doesNotMatch(row(16,16).web,/Father/);assert.match(row(16,17).web,/go to the Father/)
 assert.match(row(16,23).web,/questions/)
})
test('Jewish context anchors and named doctrinal distinctions remain source-bound',()=>{
 assert.match(db.get('Ps.40.10').drc,/ate my bread/);assert.match(db.get('Ps.41.9').web,/ate bread with me/)
 assert.match(db.get('Ps.34.19').drc,/without cause/);assert.match(db.get('Ps.35.19').web,/without a cause/)
 assert.match(db.get('Ps.68.5').drc,/without cause/);assert.match(db.get('Ps.69.4').web,/without a cause/)
 assert.equal(thirteen.records['john13-34'].readings[0].relation,'context')
 const contrasting=fifteen.records['john15-26'].readings
 assert.equal(contrasting.length,3);assert.match(contrasting[0].body,/mission/);assert.match(contrasting[1].body,/one principle/);assert.match(contrasting[2].body,/eternal origin in the Father/)
 assert.match(sixteen.records['john16-13'].readings[1].limit,/polemic is not adopted/)
 assert.match(sixteen.records['john16-2'].limits,/collective accusation/)
})
