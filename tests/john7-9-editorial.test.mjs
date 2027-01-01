import test from 'node:test'
import assert from 'node:assert/strict'
import {loadCorpus} from '../cli/reader.mjs'
import {validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as seven from '../src/verseMeaning/john7.js'
import * as eight from '../src/verseMeaning/john8.js'
import * as nine from '../src/verseMeaning/john9.js'
const db=loadCorpus(), eds=['drc','vul','cpdv','kjv','web']
test('John chapters 7–9 exact native coverage, without omitting received pericope',()=>{
 let count=0;const seen=new Set(),sources=new Set()
 for(const [c,n,p] of [[7,53,seven],[8,59,eight],[9,41,nine]]){
  assert.equal(Object.keys(p.records).length,n)
  for(const id of Object.keys(p.sources)){assert.ok(!sources.has(id));sources.add(id)}
  for(let v=1;v<=n;v++){
   const rec=p.records['john'+c+'-'+v], id='John.'+c+'.'+v
   assert.ok(validVerseMeaningRecord(rec,p.sources),id)
   assert.ok(Object.isFrozen(rec));assert.equal(rec.locator,'John '+c+':'+v);count++
   for(const e of eds){assert.ok(db.get(id)?.[e]);assert.ok(!seen.has(e+':'+id));seen.add(e+':'+id)}
  }
  assert.equal(db.get('John.'+c+'.'+(n+1)),undefined)
 }
 assert.equal(count,153);assert.equal(seen.size,765);assert.equal(sources.size,8)
 for(const e of eds){assert.ok(db.get('John.7.53')[e]);for(let i=1;i<=11;i++)assert.ok(db.get('John.8.'+i)[e])}
 assert.match(seven.records['john7-53'].limits,/canonical text/)
 assert.match(eight.records['john8-11'].limits,/brackets.*canonical standing/)
})
test('Actual native 7–9 edition distinctions do not rely on inferred same wording',()=>{
 assert.match(db.get('John.7.8').kjv,/not up yet/)
 assert.doesNotMatch(db.get('John.7.8').drc,/not up yet/)
 assert.match(db.get('John.7.20').drc,/Why seek you to kill/)
 assert.match(db.get('John.7.19').web,/Why do you seek to kill/)
 assert.match(db.get('John.7.39').vul,/Spiritus datus/)
 assert.match(db.get('John.8.8').web,/with his finger/)
 assert.doesNotMatch(db.get('John.8.8').kjv,/finger/)
 assert.match(db.get('John.8.9').kjv,/conscience/)
 assert.doesNotMatch(db.get('John.8.9').drc,/conscience/)
 assert.match(db.get('John.8.14').web,/you don’t know where/)
 assert.doesNotMatch(db.get('John.8.14').drc,/you know not/)
 assert.match(db.get('John.8.25').drc,/The beginning/)
 assert.match(db.get('John.8.25').web,/what I have been saying/)
 assert.match(db.get('John.8.59').web,/through the middle/)
 assert.doesNotMatch(db.get('John.8.59').cpdv,/through the midst/)
 assert.match(db.get('John.9.8').drc,/Some said: This is he/)
 assert.match(db.get('John.9.9').web,/It is he/)
 assert.match(db.get('John.9.27').drc,/you have heard/)
 assert.match(db.get('John.9.27').web,/didn’t listen/)
 for(const e of eds)assert.match(db.get('John.9.35')[e],e==='vul'?/Filium Dei/:/Son of God/)
 assert.match(nine.records['john9-35'].summary,/NABRE reads Son of Man/)
})
test('Named textual/legal contexts and polemic bounds remain attached',()=>{
 assert.equal(seven.records['john7-22'].readings[0].relation,'context')
 assert.match(seven.records['john7-38'].readings[0].body,/Jesus or the believer/)
 assert.match(seven.records['john7-39'].limits,/not.*previously exist/)
 assert.ok(eight.records['john8-44'].readings.some(x=>x.sourceId==='nostra-aetate-john8'&&x.relation==='context'))
 assert.match(eight.records['john8-44'].limits,/Never.*Jewish people/)
 assert.match(eight.records['john8-3'].limits,/Mary Magdalene/)
 assert.match(nine.records['john9-3'].limits,/blindness is punishment/)
 assert.match(nine.records['john9-6'].limits,/Do not reproduce/)
 assert.match(nine.records['john9-22'].limits,/universally enforced/)
})
