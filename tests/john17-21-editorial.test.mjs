import test from 'node:test'
import assert from 'node:assert/strict'
import {loadCorpus} from '../cli/reader.mjs'
import {validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
const db=loadCorpus(),eds=['drc','vul','cpdv','kjv','web']
const modules=await Promise.all(Array.from({length:21},(_,i)=>import('../src/verseMeaning/john'+(i+1)+'.js')))
const counts=[51,25,36,54,47,72,53,59,41,42,57,50,38,31,27,33,26,40,42,31,25]
const row=(c,v)=>db.get('John.'+c+'.'+v)
test('Entire John guide ledger equals actual bundled per-edition corpus union exactly once',()=>{
 const seen=new Set(), ids=new Set(), sources=new Set(), absences=[], perEdition={}
 for(const [i,m] of modules.entries()){
  const chapter=i+1;assert.equal(Object.keys(m.records).length,counts[i])
  for(const id of Object.keys(m.sources)){assert.ok(!sources.has(id),id);sources.add(id)}
  for(const [key,r] of Object.entries(m.records)){
   assert.ok(!ids.has(key),key);ids.add(key)
   assert.ok(validVerseMeaningRecord(r,m.sources),key)
   assert.ok(Object.isFrozen(r)&&Object.isFrozen(r.readings)&&Object.isFrozen(r.phrases),key)
   for(const e of eds){
    const v=key.split('-')[1]
    const id=m.nativeAnchors?m.nativeAnchors[key][e]:'John.'+chapter+'.'+v
    if(id===null){absences.push(key+':'+e);continue}
    assert.ok(db.get(id)?.[e],e+':'+id)
    assert.ok(id.startsWith('John.'+chapter+'.'),id)
    assert.ok(!seen.has(e+':'+id),e+':'+id);seen.add(e+':'+id)
    perEdition[e]=(perEdition[e]??0)+1
   }
  }
 }
 const actual=new Set()
 for(const r of db.rows)if(r.id.startsWith('John.'))for(const e of eds)if(r[e])actual.add(e+':'+r.id)
 assert.equal(ids.size,880);assert.equal(sources.size,98)
 assert.equal(seen.size,4396);assert.deepEqual(seen,actual)
 assert.deepEqual(perEdition,{drc:879,vul:879,cpdv:880,kjv:879,web:879})
 assert.deepEqual(absences,['john6-52:kjv','john6-52:web','john11-57:drc','john11-57:vul'])
})
test('John 17–21 exact native wording and neighboring references',()=>{
 assert.doesNotMatch(row(17,1).drc,/Father/);assert.match(row(17,1).vul,/Pater/)
 assert.match(row(17,11).drc,/whom thou hast given me/);assert.match(row(17,11).web,/name which you have given me/)
 assert.match(row(17,15).vul,/a malo/);assert.match(row(17,15).web,/evil one/)
 assert.match(row(18,24).kjv,/had sent/);assert.doesNotMatch(row(18,24).web,/had sent/)
 assert.match(row(19,13).drc,/sat down/);assert.match(row(19,17).cpdv,/Place of the Skull/)
 assert.match(row(19,20).drc,/Hebrew, in Greek, and in Latin/);assert.match(row(19,20).web,/Hebrew, in Latin, and in Greek/)
 assert.match(row(19,34).drc,/opened/);assert.match(row(19,34).web,/pierced/)
 assert.match(row(19,39).cpdv,/seventy pounds/);assert.match(row(19,39).web,/hundred Roman pounds/)
 assert.match(row(20,1).cpdv,/first Sabbath/);assert.match(row(20,17).drc,/Do not touch/);assert.match(row(20,17).web,/Don’t hold/)
 assert.match(row(20,24).cpdv,/Twin/);assert.match(row(21,15).drc,/son of John/);assert.match(row(21,15).web,/son of Jonah/)
 assert.match(row(21,16).cpdv,/Feed my lambs/);assert.match(row(21,16).web,/Tend my sheep/)
 assert.match(row(21,23).web,/didn’t say to him that he wouldn’t die/);assert.match(row(21,25).kjv,/Amen/);assert.doesNotMatch(row(21,25).web,/Amen/)
 assert.match(db.get('Ps.21.19').drc,/cast lots/);assert.match(db.get('Ps.22.18').web,/cast lots/)
 assert.match(db.get('Ps.68.22').drc,/vinegar/);assert.match(db.get('Ps.69.21').web,/vinegar/)
})
test('Passion and resurrection source distinctions, identity and interpretation safeguards',()=>{
 const [s17,s18,s19,s20,s21]=modules.slice(16)
 assert.match(s17.records['john17-9'].limits,/praying for outsiders/)
 assert.equal(s18.records['john18-13'].readings[0].relation,'context')
 assert.match(s18.records['john18-31'].limits,/not establish every rule/)
 assert.match(s19.records['john19-16'].limits,/Reject collective blame/)
 assert.match(s19.records['john19-34'].limits,/medical reconstruction/)
 assert.match(s20.records['john20-8'].readings[1].locator,/Tractate 120 §9/)
 assert.match(s20.records['john20-27'].context,/does not explicitly report/)
 assert.match(s21.records['john21-17'].readings[0].body,/Vatican I/)
 assert.match(s21.records['john21-17'].readings[1].body,/bishops of Rome/)
 assert.match(s21.records['john21-17'].readings[2].body,/disputes/)
 assert.match(s21.records['john21-24'].limits,/No personal name/)
})
