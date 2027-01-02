import test from 'node:test'
import assert from 'node:assert/strict'
import {loadCorpus} from '../cli/reader.mjs'
import {validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as one from '../src/verseMeaning/genesis1.js'
import * as two from '../src/verseMeaning/genesis2.js'
import * as three from '../src/verseMeaning/genesis3.js'
import * as four from '../src/verseMeaning/genesis4.js'
const db=loadCorpus(), editions=['drc','vul','cpdv','kjv','web']
test('Genesis 1: 31 meaningful records and 155 exact bundled witnesses',()=>{
 const count=Object.keys(one.records).length
 assert.equal(count,31)
 const anchors=new Set()
 for(let v=1;v<=31;v++){
  const id='Gen.1.'+v,record=one.records['genesis1-'+v]
  assert.ok(validVerseMeaningRecord(record,one.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(record.phrases))
  assert.equal(record.locator,'Genesis 1:'+v)
  for(const e of editions){assert.ok(db.get(id)?.[e],id+'/'+e);anchors.add(e+':'+id)}
 }
 assert.equal(anchors.size,155); assert.equal(db.get('Gen.1.32'),undefined)
})
test('Genesis 1 preserves actual edition wording and distinct Jewish and Christian readings',()=>{
 assert.match(db.get('Gen.1.5').drc,/one day/);assert.match(db.get('Gen.1.5').cpdv,/one day/); assert.match(db.get('Gen.1.5').web,/first day/)
 assert.match(db.get('Gen.1.6').web,/expanse/); assert.match(db.get('Gen.1.8').web,/sky/)
 assert.match(db.get('Gen.1.26').drc,/let him/); assert.match(db.get('Gen.1.26').web,/Let them/)
 const readings=one.records['genesis1-26'].readings
 assert.ok(readings.some(x=>x.sourceId==='rashi-genesis1'))
 assert.ok(readings.some(x=>x.sourceId==='augustine-city11-genesis1'))
})

test('Genesis 2: exact 25 records and 125 bundled edition witnesses',()=>{
 const anchors=new Set()
 assert.equal(Object.keys(two.records).length,25)
 for(let v=1;v<=25;v++){
  const id='Gen.2.'+v,record=two.records['genesis2-'+v]
  assert.ok(validVerseMeaningRecord(record,two.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(record.phrases))
  for(const edition of editions){assert.ok(db.get(id)?.[edition]);anchors.add(edition+':'+id)}
 }
 assert.equal(anchors.size,125);assert.equal(db.get('Gen.2.26'),undefined)
 assert.match(db.get('Gen.2.6').drc,/spring/);assert.match(db.get('Gen.2.6').web,/mist/)
 assert.match(db.get('Gen.2.18').drc,/let us make/);assert.match(db.get('Gen.2.18').web,/I will make/)
 assert.match(db.get('Gen.2.24').drc,/two in one flesh/);assert.match(db.get('Gen.2.24').web,/be one flesh/)
})

test('Genesis 3: 24 exact guides and 120 actual edition witnesses; distinguish pronoun and source readings',()=>{
 assert.equal(Object.keys(three.records).length,24)
 for(let v=1;v<=24;v++){
  const id='Gen.3.'+v,record=three.records['genesis3-'+v]
  assert.ok(validVerseMeaningRecord(record,three.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(record.readings))
  for(const edition of editions)assert.ok(db.get(id)?.[edition])
 }
 assert.equal(db.get('Gen.3.25'),undefined)
 assert.match(db.get('Gen.3.15').drc,/she shall/);assert.match(db.get('Gen.3.15').kjv,/it shall.*his heel/);assert.match(db.get('Gen.3.15').web,/He will/)
 const readings=three.records['genesis3-15'].readings
 assert.ok(readings.some(x=>x.sourceId==='rashi-genesis3'))
 assert.ok(readings.some(x=>x.sourceId==='ccc-fall-genesis3'))
 assert.ok(readings.some(x=>x.sourceId==='calvin-genesis3'))
})

test('Genesis 4: 26 exact guides, 130 native witnesses and translation-specific identity',()=>{
 assert.equal(Object.keys(four.records).length,26)
 for(let v=1;v<=26;v++){
  const id='Gen.4.'+v,record=four.records['genesis4-'+v]
  assert.ok(validVerseMeaningRecord(record,four.sources),id)
  for(const edition of editions)assert.ok(db.get(id)?.[edition])
 }
 assert.equal(db.get('Gen.4.27'),undefined)
 assert.match(db.get('Gen.4.8').drc,/Let us go forth/);assert.match(db.get('Gen.4.8').kjv,/talked with Abel/)
 assert.match(db.get('Gen.4.24').kjv,/seventy and seven/);assert.match(db.get('Gen.4.13').cpdv,/kindness/);assert.match(db.get('Gen.4.21').web,/pipe/);assert.match(db.get('Gen.4.22').web,/bronze/)
 assert.match(four.records['genesis4-15'].limits,/not specified as skin color/)
 assert.ok(four.records['genesis4-26'].readings.some(x=>x.sourceId==='rashi-genesis4'))
})

test('Genesis 5: exact 32 semantic records, 157 native witnesses and 3 explicit unavailable slots',async()=>{
 const five=await import('../src/verseMeaning/genesis5.js')
 const seen=new Set(),summaries=new Set(),questions=new Set();let unavailable=0
 assert.equal(Object.keys(five.records).length,32)
 for(let n=1;n<=32;n++){
  const id='genesis5-'+n,record=five.records[id]
  assert.ok(validVerseMeaningRecord(record,five.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(five.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection))
  summaries.add(record.summary);questions.add(record.reflection)
  for(const [i,edition] of editions.entries()){
   const actual=five.nativeAnchors[id][edition]
   const expected=n===32&&i<3?null:'Gen.5.'+n
   assert.equal(actual,expected,id+'/'+edition)
   if(actual){assert.ok(db.get(actual)?.[edition]);assert.ok(!seen.has(edition+':'+actual));seen.add(edition+':'+actual)}else unavailable++
  }
 }
 const union=new Set(Array.from({length:32},(_,i)=>i+1).flatMap(n=>editions.filter(e=>db.get('Gen.5.'+n)?.[e]).map(e=>e+':Gen.5.'+n)))
 assert.deepEqual(seen,union);assert.equal(seen.size,157);assert.equal(unavailable,3)
 assert.match(db.get('Gen.5.26').drc,/Mathlusala/)
 assert.match(db.get('Gen.5.31').drc,/Noe.*Sem, Cham, and Japheth/)
 assert.match(db.get('Gen.5.31').cpdv,/Noah.*Shem, Ham, and Japheth/)
 assert.doesNotMatch(db.get('Gen.5.31').web,/Noah/)
 assert.match(db.get('Gen.5.32').web,/Noah.*Shem, Ham, and Japheth/)
 assert.deepEqual(five.records['genesis5-24'].readings.map(r=>r.sourceId),['rashi-genesis5','hebrews11-genesis5','augustine-city15-genesis5'])
})

test('Genesis 6: exact 22 native guides, 110 witnesses, differentiated source readings and no inferred anchors',async()=>{
 const six=await import('../src/verseMeaning/genesis6.js')
 const seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(six.records).length,22)
 for(let n=1;n<=22;n++){
  const id='genesis6-'+n,record=six.records[id]
  assert.ok(validVerseMeaningRecord(record,six.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(six.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const edition of editions){
   const actual=six.nativeAnchors[id][edition];assert.equal(actual,'Gen.6.'+n)
   assert.ok(db.get(actual)?.[edition]);assert.ok(!seen.has(edition+':'+actual));seen.add(edition+':'+actual)
  }
 }
 assert.equal(seen.size,110);assert.equal(db.get('Gen.6.23'),undefined)
 assert.match(db.get('Gen.6.3').drc,/shall not remain/);assert.match(db.get('Gen.6.3').web,/will not strive/)
 assert.match(db.get('Gen.6.4').drc,/giants/);assert.match(db.get('Gen.6.4').web,/Nephilim/)
 assert.match(db.get('Gen.6.9').cpdv,/predominate/);assert.match(db.get('Gen.6.11').web,/violence/)
 assert.match(db.get('Gen.6.14').cpdv,/smoothed wood/);assert.match(db.get('Gen.6.16').web,/roof/)
 assert.deepEqual(six.records['genesis6-2'].readings.map(r=>r.sourceId),['rashi-genesis6','augustine-city15-genesis6','nab-genesis6'])
 assert.equal(six.records['genesis6-17'].readings[0].relation,'context')
})

test('Genesis 7: 24 exact guides and 120 native rows preserve clause differences and distinct narrated intervals',async()=>{
 const seven=await import('../src/verseMeaning/genesis7.js')
 const seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(seven.records).length,24)
 for(let n=1;n<=24;n++){
  const id='genesis7-'+n,record=seven.records[id]
  assert.ok(validVerseMeaningRecord(record,seven.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(seven.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const edition of editions){
   const actual=seven.nativeAnchors[id][edition];assert.equal(actual,'Gen.7.'+n)
   assert.ok(db.get(actual)?.[edition]);assert.ok(!seen.has(edition+':'+actual));seen.add(edition+':'+actual)
  }
 }
 assert.equal(seen.size,120);assert.equal(db.get('Gen.7.25'),undefined)
 assert.doesNotMatch(db.get('Gen.7.2').drc,/unclean/);assert.match(db.get('Gen.7.3').drc,/unclean/)
 assert.match(db.get('Gen.7.2').cpdv,/unclean/);assert.doesNotMatch(db.get('Gen.7.3').cpdv,/unclean/)
 assert.match(db.get('Gen.7.9').vul,/Dominus/);assert.match(db.get('Gen.7.9').cpdv,/Lord/);assert.match(db.get('Gen.7.9').web,/God/);assert.match(db.get('Gen.7.16').drc,/outside/);assert.doesNotMatch(db.get('Gen.7.16').web,/outside/)
 assert.match(db.get('Gen.7.19').kjv,/hills/);assert.match(db.get('Gen.7.19').web,/mountains/)
 assert.match(db.get('Gen.7.22').web,/dry land/);assert.match(db.get('Gen.7.24').web,/one hundred fifty/)
 assert.deepEqual(seven.records['genesis7-7'].readings.map(r=>r.sourceId),['rashi-genesis7','hebrews11-genesis7'])
})

test('Genesis 8: 22 exact guides and 110 edition-specific native rows, date and bird differences retained',async()=>{
 const eight=await import('../src/verseMeaning/genesis8.js')
 const seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(eight.records).length,22)
 for(let n=1;n<=22;n++){
  const id='genesis8-'+n,record=eight.records[id]
  assert.ok(validVerseMeaningRecord(record,eight.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(eight.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const edition of editions){
   const actual=eight.nativeAnchors[id][edition];assert.equal(actual,'Gen.8.'+n)
   assert.ok(db.get(actual)?.[edition]);assert.ok(!seen.has(edition+':'+actual));seen.add(edition+':'+actual)
  }
 }
 assert.equal(seen.size,110);assert.equal(db.get('Gen.8.23'),undefined)
 assert.match(db.get('Gen.8.4').drc,/seven and twentieth.*Armenia/)
 assert.match(db.get('Gen.8.4').vul,/vigesimo septimo.*Armeniæ/)
 assert.match(db.get('Gen.8.4').web,/seventeenth.*Ararat/)
 assert.match(db.get('Gen.8.6').drc,/raven/);assert.doesNotMatch(db.get('Gen.8.6').web,/raven/)
 assert.match(db.get('Gen.8.7').cpdv,/did not return/);assert.match(db.get('Gen.8.7').web,/back and forth/)
 assert.match(db.get('Gen.8.11').cpdv,/branch with green leaves/);assert.match(db.get('Gen.8.11').web,/olive leaf/)
 assert.match(db.get('Gen.8.20').drc,/holocausts/);assert.match(db.get('Gen.8.20').web,/burnt offerings/)
 assert.equal(eight.records['genesis8-7'].readings.at(-1).relation,'context')
})

test('Genesis 9: 29 exact guides and 145 native witnesses, shared covenant and explicitly attributed family curse',async()=>{
 const nine=await import('../src/verseMeaning/genesis9.js')
 const seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(nine.records).length,29)
 for(let n=1;n<=29;n++){
  const id='genesis9-'+n,record=nine.records[id]
  assert.ok(validVerseMeaningRecord(record,nine.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(nine.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const edition of editions){
   const actual=nine.nativeAnchors[id][edition];assert.equal(actual,'Gen.9.'+n)
   assert.ok(db.get(actual)?.[edition]);assert.ok(!seen.has(edition+':'+actual));seen.add(edition+':'+actual)
  }
 }
 assert.equal(seen.size,145);assert.equal(db.get('Gen.9.30'),undefined)
 assert.match(db.get('Gen.9.4').web,/life.*blood/);assert.doesNotMatch(db.get('Gen.9.4').drc,/life/)
 assert.match(db.get('Gen.9.6').web,/by man/);assert.doesNotMatch(db.get('Gen.9.6').drc,/by man/)
 assert.match(db.get('Gen.9.13').cpdv,/arc/);assert.match(db.get('Gen.9.13').web,/rainbow/)
 assert.match(db.get('Gen.9.24').web,/youngest/);assert.match(db.get('Gen.9.24').drc,/younger/)
 for(const e of editions)assert.match(db.get('Gen.9.25')[e],/Canaan|Chanaan/)
 assert.match(nine.records['genesis9-25'].limits,/neither specifies skin color nor authorizes racial slavery/)
 assert.equal(nine.records['genesis9-4'].readings.at(-1).relation,'context')
})

test('Genesis 10: 32 actual guides and 160 native witnesses, same-name identity limits and different subject readings',async()=>{
 const ten=await import('../src/verseMeaning/genesis10.js')
 const seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ten.records).length,32)
 for(let n=1;n<=32;n++){
  const id='genesis10-'+n,record=ten.records[id]
  assert.ok(validVerseMeaningRecord(record,ten.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ten.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const edition of editions){
   const actual=ten.nativeAnchors[id][edition];assert.equal(actual,'Gen.10.'+n)
   assert.ok(db.get(actual)?.[edition]);assert.ok(!seen.has(edition+':'+actual));seen.add(edition+':'+actual)
  }
 }
 assert.equal(seen.size,160);assert.equal(db.get('Gen.10.33'),undefined)
 assert.match(db.get('Gen.10.4').cpdv,/Rodanim/);assert.match(db.get('Gen.10.4').web,/Dodanim/)
 assert.match(db.get('Gen.10.7').drc,/Saba.*Saba/);assert.match(db.get('Gen.10.7').web,/Seba.*Sheba/)
 assert.match(db.get('Gen.10.11').drc,/came forth Assur/);assert.match(db.get('Gen.10.11').web,/he went into Assyria/)
 assert.match(db.get('Gen.10.12').web,/great city Calah/);assert.match(db.get('Gen.10.18').cpdv,/Samarite/);assert.match(db.get('Gen.10.18').web,/Zemarites/)
 assert.match(db.get('Gen.10.21').drc,/elder brother of Japheth/);assert.match(db.get('Gen.10.21').kjv,/brother of Japheth the elder/)
 assert.equal(ten.records['genesis10-10'].readings.at(-1).relation,'context')
})

test('Genesis 11: 32 exact guides and 160 native witnesses, Babel language, Arpachshad number and Terah chronology',async()=>{
 const eleven=await import('../src/verseMeaning/genesis11.js')
 const seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(eleven.records).length,32)
 for(let n=1;n<=32;n++){
  const id='genesis11-'+n,record=eleven.records[id]
  assert.ok(validVerseMeaningRecord(record,eleven.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(eleven.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const edition of editions){
   const actual=eleven.nativeAnchors[id][edition];assert.equal(actual,'Gen.11.'+n)
   assert.ok(db.get(actual)?.[edition]);assert.ok(!seen.has(edition+':'+actual));seen.add(edition+':'+actual)
  }
 }
 assert.equal(seen.size,160);assert.equal(db.get('Gen.11.33'),undefined)
 assert.match(db.get('Gen.11.2').drc,/from the east/);assert.match(db.get('Gen.11.2').web,/traveled east/)
 assert.match(db.get('Gen.11.4').drc,/before we be scattered/);assert.match(db.get('Gen.11.4').web,/lest we be scattered/)
 assert.match(db.get('Gen.11.13').drc,/three hundred and three/);assert.match(db.get('Gen.11.13').web,/four hundred three/)
 assert.match(db.get('Gen.11.13').vul,/trecentis tribus/);assert.match(db.get('Gen.11.15').vul,/quadringentis tribus/)
 assert.match(db.get('Gen.11.28').drc,/Aran.*Ur/);assert.match(db.get('Gen.11.31').drc,/Haran/)
 assert.match(db.get('Gen.11.32').drc,/two hundred and five/);assert.match(db.get('Acts.7.4').drc,/after his father was dead/)
 assert.equal(eleven.records['genesis11-32'].readings.at(-1).relation,'context')
})

test('Genesis 12: 20 exact guides and 100 native witnesses, actual wording and source-led readings',async()=>{
 const twelve=await import('../src/verseMeaning/genesis12.js'), seen=new Set(), summaries=new Set(), questions=new Set()
 assert.equal(Object.keys(twelve.records).length,20)
 for(let n=1;n<=20;n++){
  const id='genesis12-'+n,record=twelve.records[id]
  assert.ok(validVerseMeaningRecord(record,twelve.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(twelve.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection)); summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){
   const actual=twelve.nativeAnchors[id][e];assert.equal(actual,'Gen.12.'+n)
   assert.ok(db.get(actual)?.[e]); assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)
  }
 }
 assert.equal(seen.size,100);assert.equal(db.get('Gen.12.21'),undefined)
 assert.match(db.get('Gen.12.1').kjv,/had said/)
 assert.match(db.get('Gen.12.2').drc,/shalt be blessed/);assert.match(db.get('Gen.12.2').web,/be a blessing/)
 assert.match(db.get('Gen.12.3').web,/treats you with contempt/)
 assert.match(db.get('Gen.12.6').drc,/noble vale/);assert.match(db.get('Gen.12.6').web,/oak of Moreh/)
 assert.match(db.get('Gen.12.16').drc,/they used/);assert.match(db.get('Gen.12.16').web,/He dealt/)
 assert.match(db.get('Gen.12.19').drc,/might take/);assert.match(db.get('Gen.12.19').web,/I took/)
 assert.equal(twelve.records['genesis12-3'].readings.at(-1).relation,'context')
 assert.match(twelve.records['genesis12-11'].readings[0].limit,/racial denigration/)
})

test('Genesis 13: 18 exact guides and 90 native witnesses, land, direction and distinct contextual assessment',async()=>{
 const ch=await import('../src/verseMeaning/genesis13.js'), seen=new Set(), summaries=new Set(), questions=new Set()
 assert.equal(Object.keys(ch.records).length,18)
 for(let n=1;n<=18;n++){
  const id='genesis13-'+n,record=ch.records[id]; assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection)); summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.13.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,90);assert.equal(db.get('Gen.13.19'),undefined)
 assert.doesNotMatch(db.get('Gen.13.2').drc,/cattle/);assert.match(db.get('Gen.13.2').web,/livestock/)
 assert.match(db.get('Gen.13.8').web,/relatives/);assert.match(db.get('Gen.13.8').drc,/brethren/)
 assert.match(db.get('Gen.13.11').drc,/from the east/);assert.match(db.get('Gen.13.11').web,/traveled east/)
 assert.match(db.get('Gen.13.12').drc,/dwelt in Sodom/);assert.match(db.get('Gen.13.12').kjv,/toward Sodom/)
 assert.match(db.get('Gen.13.18').drc,/vale of Mambre/);assert.match(db.get('Gen.13.18').web,/oaks of Mamre/)
 assert.equal(ch.records['genesis13-13'].readings.at(-1).relation,'context')
 assert.match(ch.records['genesis13-13'].limits,/sexual identities/)
})

test('Genesis 14: 24 exact guides and 120 native witnesses; text-specific names and distinct Melchizedek perspectives',async()=>{
 const ch=await import('../src/verseMeaning/genesis14.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,24)
 for(let n=1;n<=24;n++){
  const id='genesis14-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.14.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,120);assert.equal(db.get('Gen.14.25'),undefined)
 assert.match(db.get('Gen.14.1').drc,/king of Pontus/);assert.match(db.get('Gen.14.1').web,/king of Ellasar/)
 assert.match(db.get('Gen.14.5').drc,/Zuzim with them/);assert.match(db.get('Gen.14.5').web,/Zuzim in Ham/)
 assert.match(db.get('Gen.14.3').drc,/woodland vale/);assert.match(db.get('Gen.14.3').web,/valley of Siddim/)
 assert.match(db.get('Gen.14.19').drc,/created heaven and earth/);assert.match(db.get('Gen.14.19').web,/possessor of heaven and earth/)
 assert.match(db.get('Gen.14.20').drc,/he gave him/);assert.match(db.get('Gen.14.20').web,/Abram gave him/)
 assert.equal(ch.records['genesis14-18'].readings.length,5)
 assert.equal(ch.records['genesis14-18'].readings.find(r=>r.sourceId==='hebrews7-genesis14').relation,'context')
 assert.match(ch.records['genesis14-15'].limits,/No tactical instructions/)
})

test('Genesis 15: 21 exact guides, 105 native witnesses and distinct covenant and justification readings',async()=>{
 const ch=await import('../src/verseMeaning/genesis15.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,21)
 for(let n=1;n<=21;n++){
  const id='genesis15-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.15.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,105);assert.equal(db.get('Gen.15.22'),undefined)
 assert.match(db.get('Gen.15.1').drc,/protector/);assert.match(db.get('Gen.15.1').web,/shield/)
 assert.match(db.get('Gen.15.2').drc,/son of the steward/);assert.match(db.get('Gen.15.2').kjv,/the steward/);assert.match(db.get('Gen.15.2').web,/inherit my estate/)
 assert.match(db.get('Gen.15.6').drc,/reputed.*justice/);assert.match(db.get('Gen.15.6').web,/LORD, who credited/)
 assert.match(db.get('Gen.15.9').drc,/a turtle also/);assert.match(db.get('Gen.15.9').web,/a turtledove/)
 assert.match(db.get('Gen.15.18').drc,/will I give/);assert.match(db.get('Gen.15.18').web,/I have given/)
 assert.equal(ch.records['genesis15-6'].readings.length,5)
 assert.equal(ch.records['genesis15-6'].readings.filter(r=>r.relation==='context').length,2)
 assert.equal(ch.records['genesis15-13'].readings.length,3)
 assert.match(ch.records['genesis15-18'].limits,/modern borders/)
})

test('Genesis 16: 16 exact guides, 80 native witnesses, Hagar-centered limits and actual translation variants',async()=>{
 const ch=await import('../src/verseMeaning/genesis16.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,16)
 for(let n=1;n<=16;n++){
  const id='genesis16-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.16.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,80);assert.equal(db.get('Gen.16.17'),undefined)
 assert.match(db.get('Gen.16.3').drc,/they first dwelt/);assert.match(db.get('Gen.16.3').web,/Abram had lived/)
 assert.match(db.get('Gen.16.6').cpdv,/afflicted her/);assert.match(db.get('Gen.16.6').web,/harshly/)
 assert.match(db.get('Gen.16.9').drc,/humble thyself/);assert.match(db.get('Gen.16.9').web,/submit yourself/)
 assert.match(db.get('Gen.16.11').drc,/art with child/);assert.match(db.get('Gen.16.11').cpdv,/have conceived/)
 assert.match(db.get('Gen.16.12').drc,/wild man/);assert.match(db.get('Gen.16.12').web,/wild donkey/);assert.match(db.get('Gen.16.12').cpdv,/away from the region/)
 assert.match(db.get('Gen.16.13').drc,/hinder parts/);assert.match(db.get('Gen.16.13').web,/stayed alive/)
 assert.match(db.get('Gen.16.14').drc,/well of him that liveth/);assert.match(db.get('Gen.16.14').web,/Beer Lahai Roi/)
 assert.match(ch.records['genesis16-9'].limits,/not modern safety advice/)
 assert.match(ch.records['genesis16-12'].limits,/No inherited hostility/)
 assert.equal(ch.records['genesis16-15'].readings[0].relation,'context')
})

test('Genesis 17: 27 exact guides, 135 native witnesses, covenant scope, clause boundaries and separate blessings',async()=>{
 const ch=await import('../src/verseMeaning/genesis17.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,27)
 for(let n=1;n<=27;n++){
  const id='genesis17-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.17.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,135);assert.equal(db.get('Gen.17.28'),undefined)
 assert.match(db.get('Gen.17.1').cpdv,/become complete/);assert.match(db.get('Gen.17.1').web,/blameless/)
 assert.doesNotMatch(db.get('Gen.17.3').drc,/God said/);assert.match(db.get('Gen.17.3').web,/God talked/)
 assert.doesNotMatch(db.get('Gen.17.13').drc,/bought/);assert.match(db.get('Gen.17.13').web,/bought/)
 assert.match(db.get('Gen.17.16').drc,/whom I will bless/);assert.match(db.get('Gen.17.16').web,/I will bless her/)
 assert.match(db.get('Gen.17.20').drc,/I will bless him/);assert.match(db.get('Gen.17.20').web,/I have blessed him/)
 assert.match(ch.records['genesis17-14'].limits,/No instruction to punish/)
 assert.match(ch.records['genesis17-26'].summary,/Ishmael/)
 assert.equal(ch.records['genesis17-11'].readings[0].relation,'context')
})

test('Genesis 18: 33 exact guides and 165 native witnesses; distinct visitor reception and intercession',async()=>{
 const ch=await import('../src/verseMeaning/genesis18.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,33)
 for(let n=1;n<=33;n++){
  const id='genesis18-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.18.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,165);assert.equal(db.get('Gen.18.34'),undefined)
 assert.match(db.get('Gen.18.1').drc,/vale of Mambre/);assert.match(db.get('Gen.18.1').web,/oaks of Mamre/)
 assert.doesNotMatch(db.get('Gen.18.8').drc,/they ate/);assert.match(db.get('Gen.18.8').web,/they ate/)
 assert.match(db.get('Gen.18.9').drc,/they had eaten/);assert.doesNotMatch(db.get('Gen.18.9').web,/eaten/)
 assert.match(db.get('Gen.18.10').drc,/she laughed/);assert.doesNotMatch(db.get('Gen.18.10').web,/laughed/)
 assert.match(db.get('Gen.18.14').cpdv,/he will return/);assert.match(db.get('Gen.18.14').web,/I will return/)
 assert.match(db.get('Gen.18.23').cpdv,/as they drew near/);assert.match(db.get('Gen.18.23').web,/Abraham came near/)
 assert.equal(ch.records['genesis18-2'].readings.length,3)
 assert.match(ch.records['genesis18-20'].limits,/modern sexual orientation/)
 assert.match(ch.records['genesis18-32'].limits,/No numerical calculation/)
})

test('Genesis 19: 38 exact guides, 190 native witnesses, non-consensual violence and source distinctions',async()=>{
 const ch=await import('../src/verseMeaning/genesis19.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,38)
 for(let n=1;n<=38;n++){
  const id='genesis19-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.19.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,190);assert.equal(db.get('Gen.19.39'),undefined)
 assert.match(db.get('Gen.19.5').drc,/know them/);assert.match(db.get('Gen.19.5').web,/have sex/)
 assert.match(db.get('Gen.19.8').drc,/abuse/);assert.match(db.get('Gen.19.8').web,/do to them/)
 assert.match(db.get('Gen.19.14').drc,/were to have/);assert.match(db.get('Gen.19.14').kjv,/married/);assert.match(db.get('Gen.19.14').web,/pledged/)
 assert.match(db.get('Gen.19.17').drc,/brought him forth/);assert.match(db.get('Gen.19.16').web,/outside/)
 assert.match(db.get('Gen.19.26').drc,/statue of salt/);assert.match(db.get('Gen.19.26').web,/pillar of salt/)
 assert.match(db.get('Gen.19.38').drc,/Ammon.*son of my people/);assert.match(db.get('Gen.19.38').web,/Ben Ammi/)
 assert.match(ch.records['genesis19-8'].limits,/not consent or permission/)
 assert.match(ch.records['genesis19-33'].limits,/unable to consent/)
 assert.equal(ch.records['genesis19-13'].readings[0].relation,'context')
})

test('Genesis 20: 18 exact guides and 90 native witnesses, Sarah agency, responsibility and restitution',async()=>{
 const ch=await import('../src/verseMeaning/genesis20.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,18)
 for(let n=1;n<=18;n++){
  const id='genesis20-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.20.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,90);assert.equal(db.get('Gen.20.19'),undefined)
 assert.match(db.get('Gen.20.4').drc,/nation that is ignorant and just/);assert.match(db.get('Gen.20.4').web,/righteous nation/)
 assert.match(db.get('Gen.20.8').drc,/rising up in the night/);assert.match(db.get('Gen.20.8').web,/early in the morning/)
 assert.match(db.get('Gen.20.11').drc,/Perhaps/);assert.match(db.get('Gen.20.11').web,/Surely/)
 assert.match(db.get('Gen.20.16').cpdv,/remember that you were taken/);assert.match(db.get('Gen.20.16').kjv,/reproved/);assert.match(db.get('Gen.20.16').web,/vindicated/)
 assert.equal(ch.records['genesis20-6'].readings.length,2)
 assert.match(ch.records['genesis20-2'].limits,/No recovered consent/)
 assert.match(ch.records['genesis20-16'].limits,/money proves consent/)
})

test('Genesis 21: 34 exact guides and 170 native witnesses, distinct birth and well narratives and anchor boundaries',async()=>{
 const ch=await import('../src/verseMeaning/genesis21.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,34)
 for(let n=1;n<=34;n++){
  const id='genesis21-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.21.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,170);assert.equal(db.get('Gen.21.35'),undefined)
 assert.match(db.get('Gen.21.2').drc,/her old age/);assert.match(db.get('Gen.21.2').web,/his old age/)
 assert.match(db.get('Gen.21.9').drc,/playing with Isaac/);assert.match(db.get('Gen.21.9').web,/mocking/)
 assert.match(db.get('Gen.21.16').cpdv,/opposite her, he lifted/);assert.match(db.get('Gen.21.16').web,/lifted up her voice/)
 assert.match(db.get('Gen.21.23').drc,/not hurt me/);assert.match(db.get('Gen.21.23').web,/not deal falsely/)
 assert.doesNotMatch(db.get('Gen.21.32').drc,/Abimelech/);assert.match(db.get('Gen.21.32').web,/Abimelech/)
 assert.match(db.get('Gen.21.33').drc,/grove/);assert.match(db.get('Gen.21.33').web,/tamarisk/)
 assert.match(db.get('Gen.21.34').cpdv,/Palestinians/);assert.match(db.get('Gen.21.34').web,/Philistines/)
 assert.match(ch.records['genesis21-9'].limits,/Do not infer particular violent or sexual acts/)
 assert.equal(ch.records['genesis21-9'].readings[1].relation,'context')
 assert.match(ch.records['genesis21-17'].readings[0].limit,/not adopted/)
})

test('Genesis 22: 24 exact guides and 120 native witnesses; prohibition of harm and named theological context',async()=>{
 const ch=await import('../src/verseMeaning/genesis22.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,24)
 for(let n=1;n<=24;n++){
  const id='genesis22-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.22.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,120);assert.equal(db.get('Gen.22.25'),undefined)
 assert.match(db.get('Gen.22.1').drc,/tempted/);assert.match(db.get('Gen.22.1').web,/tested/)
 assert.match(db.get('Gen.22.2').cpdv,/land of vision/);assert.match(db.get('Gen.22.2').web,/land of Moriah/)
 assert.match(db.get('Gen.22.3').drc,/in the night/);assert.match(db.get('Gen.22.3').web,/early in the morning/)
 assert.match(db.get('Gen.22.12').drc,/neither do thou any thing to him/);assert.match(db.get('Gen.22.12').web,/or do anything to him/)
 assert.match(db.get('Gen.22.14').drc,/Lord seeth/);assert.match(db.get('Gen.22.14').web,/LORD Will Provide/)
 assert.doesNotMatch(db.get('Gen.22.22').drc,/Bathuel/);assert.match(db.get('Gen.22.22').web,/Bethuel/)
 assert.match(db.get('Gen.22.23').drc,/Bathuel.*Rebecca/);assert.match(db.get('Gen.22.23').web,/Bethuel.*Rebekah/)
 for(let n=1;n<=18;n++)assert.match(ch.records['genesis22-'+n].limits,/not permission, instruction or encouragement/)
 assert.match(ch.records['genesis22-12'].limits,/Harm to a child is never/)
 assert.equal(ch.records['genesis22-12'].readings.length,3)
})

test('Genesis 23: 20 exact guides, 100 native witnesses and public burial transaction boundaries',async()=>{
 const ch=await import('../src/verseMeaning/genesis23.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,20)
 for(let n=1;n<=20;n++){
  const id='genesis23-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.23.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,100);assert.equal(db.get('Gen.23.21'),undefined)
 assert.match(db.get('Gen.23.9').drc,/double cave/);assert.match(db.get('Gen.23.9').web,/Machpelah/)
 assert.match(db.get('Gen.23.14').cpdv,/lord.*hear/i);assert.match(db.get('Gen.23.15').web,/lord.*listen/i)
 assert.match(ch.records['genesis23-4'].limits,/current territorial entitlement/)
 assert.match(ch.records['genesis23-2'].readings[0].limit,/not a cause reported/)
 assert.equal(ch.records['genesis23-4'].readings.length,2)
})

test('Genesis 24: 67 guides and 335 native witnesses with consent, oath, adornment and retelling distinctions',async()=>{
 const ch=await import('../src/verseMeaning/genesis24.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,67)
 for(let n=1;n<=67;n++){
  const id='genesis24-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.24.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,335);assert.equal(db.get('Gen.24.68'),undefined)
 assert.match(db.get('Gen.24.11').drc,/he said:/);assert.doesNotMatch(db.get('Gen.24.11').web,/he said/i)
 assert.match(db.get('Gen.24.22').cpdv,/two shekels/);assert.match(db.get('Gen.24.22').web,/half a shekel/)
 assert.match(db.get('Gen.24.41').drc,/curse/);assert.match(db.get('Gen.24.41').web,/oath/)
 assert.match(db.get('Gen.24.47').web,/ring on her nose/)
 assert.match(ch.records['genesis24-8'].limits,/coerced marriage/)
 assert.match(ch.records['genesis24-57'].readings[0].body,/agree/)
 assert.match(ch.records['genesis24-58'].summary,/affirmatively/)
 assert.equal(ch.records['genesis24-63'].readings.length,2)
})

test('Genesis 25: 34 guides and 170 native witnesses with both distinct birth-clause boundaries',async()=>{
 const ch=await import('../src/verseMeaning/genesis25.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,34)
 for(let n=1;n<=34;n++){
  const id='genesis25-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.25.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,170);assert.equal(db.get('Gen.25.35'),undefined)
 assert.match(db.get('Gen.25.25').drc,/Jacob/);assert.doesNotMatch(db.get('Gen.25.25').web,/Jacob/)
 assert.doesNotMatch(db.get('Gen.25.26').cpdv,/Jacob/);assert.match(db.get('Gen.25.26').web,/Jacob/)
 assert.match(db.get('Gen.25.18').drc,/He died/);assert.match(db.get('Gen.25.18').web,/He lived/)
 assert.match(db.get('Gen.25.22').drc,/conceive/);assert.match(db.get('Gen.25.22').web,/why do I live/)
 assert.match(ch.records['genesis25-23'].readings[0].limit,/not adopted/)
 assert.match(ch.records['genesis25-25'].limits,/not exact equivalent clause units/)
})

test('Genesis 26: 35 guides, 175 native witnesses and distinct well names and speech boundaries',async()=>{
 const ch=await import('../src/verseMeaning/genesis26.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,35)
 for(let n=1;n<=35;n++){
  const id='genesis26-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.26.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,175);assert.equal(db.get('Gen.26.36'),undefined)
 assert.match(db.get('Gen.26.10').drc,/commanded all the people/);assert.doesNotMatch(db.get('Gen.26.10').web,/commanded all the people/)
 assert.match(db.get('Gen.26.11').web,/man or his wife/);assert.doesNotMatch(db.get('Gen.26.11').drc,/man or his wife/)
 assert.match(db.get('Gen.26.20').cpdv,/Calumny/);assert.match(db.get('Gen.26.20').web,/Esek/)
 assert.match(db.get('Gen.26.21').cpdv,/Enmity/);assert.match(db.get('Gen.26.21').web,/Sitnah/)
 assert.match(db.get('Gen.26.22').cpdv,/Latitude/);assert.match(db.get('Gen.26.22').web,/Rehoboth/)
 assert.match(db.get('Gen.26.33').cpdv,/Abundance/);assert.match(db.get('Gen.26.33').web,/Shibah/)
 assert.match(ch.records['genesis26-5'].readings[0].limit,/not be projected backward/)
 assert.match(ch.records['genesis26-35'].limits,/No character judgment/)
})

test('Genesis 27: 46 guides, 230 actual native witnesses and narrative versus interpretation of deception and distress',async()=>{
 const ch=await import('../src/verseMeaning/genesis27.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,46)
 for(let n=1;n<=46;n++){
  const id='genesis27-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.27.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,230);assert.equal(db.get('Gen.27.47'),undefined)
 assert.match(db.get('Gen.27.18').drc,/I hear/);assert.match(db.get('Gen.27.18').web,/Here I am/)
 assert.match(db.get('Gen.27.36').cpdv,/stolen my blessing/);assert.match(db.get('Gen.27.36').web,/taken away my blessing/)
 assert.match(db.get('Gen.27.40').drc,/Shall thy blessing be/);assert.doesNotMatch(db.get('Gen.27.40').web,/Shall thy blessing be/)
 assert.equal(ch.records['genesis27-19'].readings.length,2)
 assert.match(ch.records['genesis27-35'].summary,/deceitfully/)
 for(const n of [41,42,43,44,45,46])assert.match(ch.records['genesis27-'+n].limits,/not permission/)
})

test('Genesis 28: 22 guides, 110 actual native witnesses and dream, family and vow distinctions',async()=>{
 const ch=await import('../src/verseMeaning/genesis28.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,22)
 for(let n=1;n<=22;n++){
  const id='genesis28-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.28.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,110);assert.equal(db.get('Gen.28.23'),undefined)
 assert.match(db.get('Gen.28.11').cpdv,/some of the stones/);assert.match(db.get('Gen.28.11').web,/one of the stones/)
 assert.match(db.get('Gen.28.12').drc,/ladder/);assert.match(db.get('Gen.28.12').web,/stairway/)
 assert.match(db.get('Gen.28.13').drc,/leaning upon the ladder/);assert.match(db.get('Gen.28.13').web,/stood above it/)
 assert.match(db.get('Gen.28.19').cpdv,/name of the city/);assert.match(db.get('Gen.28.19').web,/name of that place/)
 assert.match(db.get('Gen.28.21').cpdv,/prosperously/);assert.match(db.get('Gen.28.21').web,/in peace/)
 assert.equal(ch.records['genesis28-12'].readings.length,2)
 assert.match(ch.records['genesis28-12'].readings[1].limit,/not adopted/)
})

test('Genesis 29: 35 guides, 175 native witnesses; marriage power, Leah and Rachel, actual clause boundaries',async()=>{
 const ch=await import('../src/verseMeaning/genesis29.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,35)
 for(let n=1;n<=35;n++){
  const id='genesis29-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.29.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,175);assert.equal(db.get('Gen.29.36'),undefined)
 assert.match(db.get('Gen.29.10').web,/watered the flock/);assert.match(db.get('Gen.29.11').drc,/watered the flock/)
 assert.match(db.get('Gen.29.24').drc,/it was Lia/);assert.match(db.get('Gen.29.25').web,/it was Leah/)
 assert.match(db.get('Gen.29.31').web,/hated/);assert.match(db.get('Gen.29.31').drc,/despised/)
 assert.match(ch.records['genesis29-18'].limits,/no assumption of freely given consent/)
 assert.match(ch.records['genesis29-31'].readings[0].body,/criticizes Jacob/)
})

test('Genesis 30: 43 guides, 215 native anchors; maternal identity, speech/causation and flock wording',async()=>{
 const ch=await import('../src/verseMeaning/genesis30.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,43)
 for(let n=1;n<=43;n++){
  const id='genesis30-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.30.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,215);assert.equal(db.get('Gen.30.44'),undefined)
 assert.match(db.get('Gen.30.11').kjv,/troop cometh/);assert.match(db.get('Gen.30.11').web,/fortunate/)
 assert.match(db.get('Gen.30.27').drc,/experience/);assert.match(db.get('Gen.30.27').web,/divined/)
 assert.match(db.get('Gen.30.35').cpdv,/white or of black/);assert.match(db.get('Gen.30.35').web,/every one that had white/)
 assert.match(db.get('Gen.30.41').cpdv,/first to arrive/);assert.match(db.get('Gen.30.41').web,/stronger/)
 assert.match(ch.records['genesis30-3'].limits,/no inference of freely given consent/)
 for(const n of [37,38,39,40,41,42])assert.match(ch.records['genesis30-'+n].limits,/not scientific evidence/)
})

test('Genesis 31: 55 guides, 275 native anchors; speech claims and Hebrew source chapter boundary',async()=>{
 const ch=await import('../src/verseMeaning/genesis31.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,55)
 for(let n=1;n<=55;n++){
  const id='genesis31-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.31.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,275);assert.equal(db.get('Gen.31.56'),undefined)
 assert.match(db.get('Gen.31.8').cpdv,/white/);assert.match(db.get('Gen.31.8').web,/streaked/)
 assert.match(db.get('Gen.31.19').drc,/idols/);assert.match(db.get('Gen.31.19').web,/teraphim/)
 assert.match(db.get('Gen.31.24').drc,/harshly/);assert.match(db.get('Gen.31.24').web,/either good or bad/)
 assert.match(db.get('Gen.31.49').web,/Mizpah/);assert.doesNotMatch(db.get('Gen.31.49').drc,/Mizpah/)
 assert.match(db.get('Gen.31.55').drc,/night/);assert.match(db.get('Gen.31.55').web,/morning/)
 assert.equal(ch.records['genesis31-55'].basis,'torah-genesis31-end')
 assert.match(ch.records['genesis31-55'].locator,/Genesis 32:1/)
 assert.match(ch.records['genesis31-19'].readings[0].limit,/not an explanation stated by the narrator/)
})

test('Genesis 32: 32 guides, 160 native anchors; explicit +1 Hebrew source numbering and renamed Jacob',async()=>{
 const ch=await import('../src/verseMeaning/genesis32.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,32)
 for(let n=1;n<=32;n++){
  const id='genesis32-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.match(record.locator,new RegExp('^Genesis 32:'+(n+1)+' \\(Hebrew numbering'))
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.32.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,160);assert.equal(db.get('Gen.32.33'),undefined)
 assert.match(db.get('Gen.32.4').drc,/thy brother Jacob/);assert.match(db.get('Gen.32.4').web,/your servant, Jacob/)
 assert.match(db.get('Gen.32.15').cpdv,/twenty bulls/);assert.match(db.get('Gen.32.15').web,/ten bulls/)
 assert.match(db.get('Gen.32.28').cpdv,/strong against God/);assert.match(db.get('Gen.32.28').web,/fought with God/)
 assert.equal(ch.records['genesis32-24'].readings.length,2)
 assert.match(ch.records['genesis32-24'].readings[0].locator,/32:25/)
 assert.match(ch.records['genesis32-24'].readings[1].locator,/32:24/)
 assert.match(ch.records['genesis32-25'].limits,/No anatomical targeting/)
})

test('Genesis 33: 20 guides, 100 native references; Salem/in peace and Shechem person versus city',async()=>{
 const ch=await import('../src/verseMeaning/genesis33.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,20)
 for(let n=1;n<=20;n++){
  const id='genesis33-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.33.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,100);assert.equal(db.get('Gen.33.21'),undefined)
 assert.match(db.get('Gen.33.4').drc,/wept/);assert.match(db.get('Gen.33.4').web,/they wept/)
 assert.match(db.get('Gen.33.18').cpdv,/Salem/);assert.match(db.get('Gen.33.18').web,/in peace/)
 assert.match(db.get('Gen.33.19').cpdv,/father of Shechem.*hundred lambs/);assert.match(db.get('Gen.33.19').web,/Shechem’s father.*hundred pieces of money/)
 assert.match(db.get('Gen.33.20').drc,/invoked/);assert.match(db.get('Gen.33.20').web,/called it El Elohe Israel/)
 assert.match(ch.records['genesis33-19'].summary,/named person, not the city/)
 assert.match(ch.records['genesis33-4'].readings[0].limit,/not applied to descendants/)
})

test('Genesis 34: 31 exact guides, 155 native references and non-blaming account of sexual violence and retaliation',async()=>{
 const ch=await import('../src/verseMeaning/genesis34.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,31)
 for(let n=1;n<=31;n++){
  const id='genesis34-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.34.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,155);assert.equal(db.get('Gen.34.32'),undefined)
 assert.match(db.get('Gen.34.2').cpdv,/by force/);assert.match(db.get('Gen.34.2').kjv,/defiled her/)
 assert.match(db.get('Gen.34.3').cpdv,/sorrowful/);assert.doesNotMatch(db.get('Gen.34.3').web,/sorrowful/)
 assert.match(db.get('Gen.34.17').cpdv,/our daughter/);assert.match(db.get('Gen.34.17').web,/our sister/)
 assert.match(db.get('Gen.34.27').cpdv,/other sons/);assert.match(db.get('Gen.34.27').web,/Jacob’s sons/)
 assert.match(ch.records['genesis34-1'].readings[0].limit,/not adopted/)
 assert.match(ch.records['genesis34-2'].limits,/Responsibility for sexual violence belongs to the perpetrator/)
 for(const n of [25,26,27,28,29,30,31])assert.match(ch.records['genesis34-'+n].limits,/No collective guilt/)
 assert.match(ch.records['genesis34-25'].limits,/No attack timing, weapons, tactics/)
})

test('Genesis 35: 29 guides and 145 native references; birth, burial, repeated name and maternal genealogy',async()=>{
 const ch=await import('../src/verseMeaning/genesis35.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,29)
 for(let n=1;n<=29;n++){
  const id='genesis35-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.35.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,145);assert.equal(db.get('Gen.35.30'),undefined)
 assert.match(db.get('Gen.35.7').cpdv,/House of God/);assert.match(db.get('Gen.35.7').web,/El Beth El/)
 assert.match(db.get('Gen.35.16').cpdv,/springtime/);assert.match(db.get('Gen.35.16').web,/some distance/)
 assert.match(db.get('Gen.35.18').cpdv,/son of the right hand/);assert.doesNotMatch(db.get('Gen.35.18').web,/right hand/)
 assert.match(ch.records['genesis35-26'].summary,/Benjamin/);assert.match(ch.records['genesis35-22'].readings[1].limit,/not adopted/)
})

test('Genesis 36: 43 guides, 215 native witnesses; genealogy, variant names and royal list boundaries',async()=>{
 const ch=await import('../src/verseMeaning/genesis36.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,43)
 for(let n=1;n<=43;n++){
  const id='genesis36-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.36.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,215);assert.equal(db.get('Gen.36.44'),undefined)
 assert.match(db.get('Gen.36.24').cpdv,/hot springs/);assert.match(db.get('Gen.36.24').kjv,/mules/)
 assert.match(db.get('Gen.36.15').cpdv,/leader/);assert.match(db.get('Gen.36.15').web,/chief/)
 assert.match(db.get('Gen.36.35').drc,/Boab/);assert.match(db.get('Gen.36.35').web,/Moab/)
 assert.match(db.get('Gen.36.43').drc,/Hiram/);assert.match(db.get('Gen.36.43').web,/Iram/)
 assert.match(ch.records['genesis36-2'].readings[0].limit,/not adopted/)
 assert.match(ch.records['genesis36-31'].limits,/not independently dated reigns/)
})

test('Genesis 37: 36 guides and 180 native witnesses; age, dream, distinct traders and Jacob’s limited knowledge',async()=>{
 const ch=await import('../src/verseMeaning/genesis37.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,36)
 for(let n=1;n<=36;n++){
  const id='genesis37-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.37.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,180);assert.equal(db.get('Gen.37.37'),undefined)
 assert.match(db.get('Gen.37.2').cpdv,/sixteen years/);assert.match(db.get('Gen.37.2').web,/seventeen years/)
 assert.match(db.get('Gen.37.35').cpdv,/underworld/);assert.match(db.get('Gen.37.35').web,/Sheol/)
 assert.match(db.get('Gen.37.36').cpdv,/eunuch/);assert.match(db.get('Gen.37.36').web,/officer/)
 assert.equal(ch.records['genesis37-28'].readings.length,2)
 assert.match(ch.records['genesis37-28'].summary,/Ishmaelites/)
 assert.match(ch.records['genesis37-33'].summary,/his belief/)
 assert.match(ch.records['genesis37-31'].limits,/No steps for fabricating evidence/)
})

test('Genesis 38: 30 guides, 150 native witnesses; Tamar, stated kinship obligation and acknowledgment',async()=>{
 const ch=await import('../src/verseMeaning/genesis38.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,30)
 for(let n=1;n<=30;n++){
  const id='genesis38-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.38.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,150);assert.equal(db.get('Gen.38.31'),undefined)
 assert.match(db.get('Gen.38.3').cpdv,/she called/);assert.match(db.get('Gen.38.3').web,/he named/)
 assert.match(db.get('Gen.38.5').drc,/ceased to bear/);assert.match(db.get('Gen.38.5').web,/Chezib/)
 assert.match(db.get('Gen.38.14').cpdv,/crossroad/);assert.match(db.get('Gen.38.14').web,/Enaim/)
 assert.match(db.get('Gen.38.25').drc,/bracelet/);assert.match(db.get('Gen.38.25').web,/cords/)
 assert.equal(ch.records['genesis38-8'].readings[0].relation,'context')
 assert.match(ch.records['genesis38-9'].summary,/deceased brother/)
 assert.equal(ch.records['genesis38-26'].readings.length,2)
 assert.match(ch.records['genesis38-25'].readings[0].limit,/not adopted/)
})

test('Genesis 39: 23 guides and 115 native references; refusal, false accusation and care with blame',async()=>{
 const ch=await import('../src/verseMeaning/genesis39.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,23)
 for(let n=1;n<=23;n++){
  const id='genesis39-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.39.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,115);assert.equal(db.get('Gen.39.24'),undefined)
 assert.match(db.get('Gen.39.1').cpdv,/eunuch/);assert.match(db.get('Gen.39.1').web,/officer/)
 assert.match(db.get('Gen.39.8').cpdv,/without consenting/);assert.match(db.get('Gen.39.8').web,/refused/)
 assert.match(db.get('Gen.39.16').cpdv,/proof.*fidelity/);assert.doesNotMatch(db.get('Gen.39.16').web,/fidelity/)
 assert.match(db.get('Gen.39.19').cpdv,/excessive trust/);assert.doesNotMatch(db.get('Gen.39.19').web,/trust/)
 assert.match(ch.records['genesis39-6'].readings[0].limit,/not adopted/)
 for(const n of [14,15,16,17,18,19])assert.match(ch.records['genesis39-'+n].limits,/no grounds to disbelieve real reports/)
})

test('Genesis 40: 23 guides and 115 native references; dream distinction, restoration, punishment and memory',async()=>{
 const ch=await import('../src/verseMeaning/genesis40.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,23)
 for(let n=1;n<=23;n++){
  const id='genesis40-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.40.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,115);assert.equal(db.get('Gen.40.24'),undefined)
 assert.match(db.get('Gen.40.1').cpdv,/eunuchs.*miller/);assert.match(db.get('Gen.40.1').web,/baker/)
 assert.match(db.get('Gen.40.5').cpdv,/similar dream/);assert.match(db.get('Gen.40.5').web,/each man his dream/)
 assert.match(db.get('Gen.40.13').cpdv,/remember your service/);assert.match(db.get('Gen.40.13').web,/lift up your head/)
 assert.match(db.get('Gen.40.16').cpdv,/baskets of meal/);assert.match(db.get('Gen.40.16').web,/baskets of white bread/)
 assert.match(ch.records['genesis40-19'].limits,/No execution methods/)
 assert.equal(ch.records['genesis40-23'].readings.length,2)
 assert.match(ch.records['genesis40-23'].limits,/No blame/)
})

test('Genesis 35–40 independent precision: named alternatives and exact native wording',async()=>{
 const a=await import('../src/verseMeaning/genesis35.js'),b=await import('../src/verseMeaning/genesis36.js'),c=await import('../src/verseMeaning/genesis37.js'),d=await import('../src/verseMeaning/genesis38.js'),e=await import('../src/verseMeaning/genesis40.js')
 assert.match(db.get('Gen.35.18').vul,/Benomi/);assert.match(a.records['genesis35-18'].readings[0].body,/old age/)
 assert.match(db.get('Gen.36.43').vul,/Idumæorum/);assert.match(b.records['genesis36-43'].summary,/Idumæorum/)
 assert.match(db.get('Gen.37.28').web,/merchants.*Joseph.*Egypt/);assert.match(c.records['genesis37-28'].summary,/WEB expressly/)
 assert.match(db.get('Gen.38.25').web,/cords/);assert.match(d.records['genesis38-26'].summary,/no further intimacy/)
 assert.match(d.records['genesis38-26'].readings[0].body,/continued or ceased/);assert.match(d.records['genesis38-26'].readings[0].limit,/implied consent/)
 assert.match(db.get('Gen.40.5').cpdv,/a similar dream/);assert.match(e.records['genesis40-5'].summary,/a similar dream/)
})

test('Genesis 41: 57 guides and 285 native witnesses; dreams, authority, food and naming',async()=>{
 const ch=await import('../src/verseMeaning/genesis41.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,57)
 for(let n=1;n<=57;n++){
  const id='genesis41-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.41.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,285);assert.equal(db.get('Gen.41.58'),undefined)
 assert.match(db.get('Gen.41.45').drc,/saviour of the world/);assert.match(db.get('Gen.41.45').web,/Zaphenath-Paneah/)
 assert.equal(ch.records['genesis41-45'].readings.length,2);assert.match(ch.records['genesis41-45'].limits,/No presumed consent/)
 assert.match(db.get('Gen.41.42').drc,/silk/);assert.match(db.get('Gen.41.42').web,/fine linen/)
 assert.match(ch.records['genesis41-56'].summary,/sells food/)
})

test('Genesis 42: 38 guides, 190 native witnesses; recognition and the reported family conflict',async()=>{
 const ch=await import('../src/verseMeaning/genesis42.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,38)
 for(let n=1;n<=38;n++){
  const id='genesis42-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.42.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,190);assert.equal(db.get('Gen.42.39'),undefined)
 assert.doesNotMatch(db.get('Gen.42.24').drc,/Simeon/);assert.match(db.get('Gen.42.24').web,/Simeon/);assert.match(db.get('Gen.42.25').drc,/Simeon/)
 assert.match(db.get('Gen.42.38').drc,/hell/);assert.match(db.get('Gen.42.38').web,/Sheol/)
 assert.match(ch.records['genesis42-21'].readings[0].limit,/not adopted/);assert.match(ch.records['genesis42-37'].limits,/No harm to children/)
})

test('Genesis 43: 34 guides, 170 native witnesses; family responsibility, grief and hospitality',async()=>{
 const ch=await import('../src/verseMeaning/genesis43.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,34)
 for(let n=1;n<=34;n++){
  const id='genesis43-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.43.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,170);assert.equal(db.get('Gen.43.35'),undefined)
 assert.match(db.get('Gen.43.11').drc,/storax.*turpentine/);assert.match(db.get('Gen.43.11').web,/spices.*nuts/)
 assert.match(db.get('Gen.43.14').drc,/desolate/);assert.match(db.get('Gen.43.14').web,/bereaved/)
 assert.match(ch.records['genesis43-16'].readings[0].body,/uncertain/);assert.match(ch.records['genesis43-32'].limits,/No collective/)
})

test('Genesis 44: 34 guides, 170 native witnesses; narrative evidence, pronoun ambiguity and Judah’s plea',async()=>{
 const ch=await import('../src/verseMeaning/genesis44.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,34)
 for(let n=1;n<=34;n++){
  const id='genesis44-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.44.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,170);assert.equal(db.get('Gen.44.35'),undefined)
 assert.match(db.get('Gen.44.17').drc,/stole the cup/);assert.match(db.get('Gen.44.17').web,/hand the cup is found/)
 assert.match(db.get('Gen.44.22').web,/his father would die/);assert.match(ch.records['genesis44-22'].readings[0].body,/Benjamin/)
 assert.match(ch.records['genesis44-12'].limits,/No practical evidence fabrication/);assert.match(ch.records['genesis44-33'].limits,/No ethical obligation/)
})

test('Genesis 45: 28 guides, 140 native witnesses; reunion, providence and accountability',async()=>{
 const ch=await import('../src/verseMeaning/genesis45.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,28)
 for(let n=1;n<=28;n++){
  const id='genesis45-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.45.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,140);assert.equal(db.get('Gen.45.29'),undefined)
 assert.match(db.get('Gen.45.7').web,/remnant/);assert.doesNotMatch(db.get('Gen.45.7').drc,/remnant/)
 assert.match(db.get('Gen.45.22').drc,/two robes/);assert.match(db.get('Gen.45.26').web,/heart fainted/)
 assert.equal(ch.records['genesis45-8'].readings.length,2);assert.match(ch.records['genesis45-8'].readings[0].body,/permission alone/);assert.match(ch.records['genesis45-8'].readings[1].body,/denies that the evil becomes good/)
})

test('Genesis 46: 34 guides, 170 native witnesses; genealogy, competing subtotals and separate textual witnesses',async()=>{
 const ch=await import('../src/verseMeaning/genesis46.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,34)
 for(let n=1;n<=34;n++){
  const id='genesis46-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.46.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,170);assert.equal(db.get('Gen.46.35'),undefined)
 assert.match(db.get('Gen.46.27').vul,/septuaginta/);assert.match(db.get('Acts.7.14').vul,/septuaginta quinque/)
 for(const e of ['drc','cpdv','web']){assert.match(db.get('Gen.46.27')[e],/seventy/);assert.match(db.get('Acts.7.14')[e],/seventy-five/)}
 assert.match(db.get('Gen.46.27').kjv,/threescore and ten/);assert.match(db.get('Acts.7.14').kjv,/threescore and fifteen/)
 assert.equal(ch.records['genesis46-15'].readings.length,2);assert.match(ch.records['genesis46-27'].readings[0].body,/seventy-five/)
 assert.match(db.get('Gen.46.26').web,/in addition to/);assert.match(db.get('Gen.46.34').cpdv,/pastors of honor/)
})

test('Genesis 47: 31 guides, 155 native witnesses; crisis ownership and distinct bed/staff witness',async()=>{
 const ch=await import('../src/verseMeaning/genesis47.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,31)
 for(let n=1;n<=31;n++){
  const id='genesis47-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.47.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,155);assert.equal(db.get('Gen.47.32'),undefined)
 assert.doesNotMatch(db.get('Gen.47.21').drc,/cities/);assert.match(db.get('Gen.47.21').web,/cities/)
 assert.match(db.get('Gen.47.31').drc,/bed’s head|bed's head/);assert.match(db.get('Heb.11.21').drc,/rod/);assert.match(db.get('Heb.11.21').web,/staff/)
 assert.match(ch.records['genesis47-20'].readings[0].limit,/hunger constrains/);assert.equal(ch.records['genesis47-31'].readings.length,2)
})

test('Genesis 41–46 independent precision: native clauses and source limits',async()=>{
 const a=await import('../src/verseMeaning/genesis41.js'),b=await import('../src/verseMeaning/genesis42.js'),c=await import('../src/verseMeaning/genesis43.js'),d=await import('../src/verseMeaning/genesis44.js'),e=await import('../src/verseMeaning/genesis46.js')
 assert.match(db.get('Gen.41.45').kjv,/Zaphnathpaaneah/);assert.match(a.records['genesis41-45'].summary,/Salvatorem mundi/)
 assert.doesNotMatch(db.get('Gen.41.12').cpdv,/young/);assert.match(a.records['genesis41-12'].summary,/CPDV does not/)
 assert.match(db.get('Gen.42.35').cpdv,/terrified together/);assert.match(b.records['genesis42-35'].summary,/KJV\/WEB explicitly name their father/)
 assert.match(db.get('Gen.43.23').cpdv,/held it as a test/);assert.match(c.records['genesis43-23'].summary,/held it as a test/)
 assert.match(db.get('Gen.44.22').cpdv,/he sends him away/);assert.match(d.records['genesis44-22'].summary,/CPDV uses send away rather than leave, still with ambiguous pronouns/)
 assert.match(e.records['genesis46-15'].readings[0].limit,/not adopted as biological evidence/)
})

test('Genesis 48: 22 guides, 110 native witnesses; distinct blessing recipients and Shechem reading',async()=>{
 const ch=await import('../src/verseMeaning/genesis48.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,22)
 for(let n=1;n<=22;n++){
  const id='genesis48-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e];assert.equal(actual,'Gen.48.'+n);assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)}
 }
 assert.equal(seen.size,110);assert.equal(db.get('Gen.48.23'),undefined)
 assert.match(db.get('Gen.48.15').drc,/sons of Joseph/);assert.match(db.get('Gen.48.15').web,/blessed Joseph/)
 assert.equal(ch.records['genesis48-22'].readings.length,2);assert.match(ch.records['genesis48-22'].limits,/No endorsement of violence/)
})

test('Genesis 49: 33 guides, 162 actual native witnesses, three explicit semantic nulls and final death shift',async()=>{
 const ch=await import('../src/verseMeaning/genesis49.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,33)
 let missing=0
 for(let n=1;n<=33;n++){
  const id='genesis49-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e],latin=['drc','vul','cpdv'].includes(e)
   if(latin&&n===32){assert.equal(actual,null);assert.equal(db.get('Gen.49.33')[e],null);missing++;continue}
   assert.equal(actual,'Gen.49.'+(latin&&n===33?32:n));assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)
  }
 }
 assert.equal(seen.size,162);assert.equal(missing,3);assert.equal(db.get('Gen.49.34'),undefined)
 assert.match(db.get('Gen.49.32').drc,/died/);assert.match(db.get('Gen.49.32').web,/purchased/);assert.match(db.get('Gen.49.33').web,/last breath/)
 assert.match(db.get('Gen.49.10').kjv,/Shiloh/);assert.match(db.get('Gen.49.21').web,/fawns/);assert.match(db.get('Gen.49.22').web,/vine/)
 assert.equal(ch.records['genesis49-10'].readings.length,2);assert.match(ch.records['genesis49-10'].readings[1].limit,/anti-Jewish/)
})

test('Genesis 50: 26 guides, 127 actual native witnesses, three explicit semantic nulls and final shifts',async()=>{
 const ch=await import('../src/verseMeaning/genesis50.js'),seen=new Set(),summaries=new Set(),questions=new Set()
 assert.equal(Object.keys(ch.records).length,26)
 let missing=0
 for(let n=1;n<=26;n++){
  const id='genesis50-'+n,record=ch.records[id];assert.ok(validVerseMeaningRecord(record,ch.sources),id)
  assert.ok(Object.isFrozen(record)&&Object.isFrozen(ch.nativeAnchors[id]))
  assert.ok(!summaries.has(record.summary)&&!questions.has(record.reflection));summaries.add(record.summary);questions.add(record.reflection)
  for(const e of editions){const actual=ch.nativeAnchors[id][e],latin=['drc','vul','cpdv'].includes(e)
   if(latin&&n===23){assert.equal(actual,null);assert.equal(db.get('Gen.50.26')[e],null);missing++;continue}
   assert.equal(actual,'Gen.50.'+(latin&&n>=24?n-1:n));assert.ok(db.get(actual)?.[e]);assert.ok(!seen.has(e+':'+actual));seen.add(e+':'+actual)
  }
 }
 assert.equal(seen.size,127);assert.equal(missing,3);assert.equal(db.get('Gen.50.27'),undefined)
 assert.match(db.get('Gen.50.22').drc,/third generation/);assert.match(db.get('Gen.50.23').web,/third generation/)
 assert.match(db.get('Gen.50.23').drc,/visit you/);assert.match(db.get('Gen.50.24').drc,/bones/);assert.match(db.get('Gen.50.25').drc,/coffin/);assert.match(db.get('Gen.50.26').web,/coffin/)
 assert.match(db.get('Gen.50.19').drc,/will of God/);assert.match(db.get('Gen.50.19').web,/place of God/);assert.equal(ch.records['genesis50-20'].readings.length,2)
})

test('Complete Genesis source-only ledger: all 50 chapters, unique native union and exact per-edition corpus digests',async()=>{
 const {readFileSync}=await import('node:fs'),{createHash}=await import('node:crypto')
 const ledger=JSON.parse(readFileSync(new URL('../docs/genesis-anchors.json',import.meta.url),'utf8'))
 const stats=JSON.parse(readFileSync(new URL('../docs/genesis-coverage.json',import.meta.url),'utf8'))
 const all=new Set(),seen=new Set(),ids=new Set(),sourceIds=new Set(),unavailable=[],rows=db.rows.filter(r=>r.id.startsWith('Gen.')),chapters=[]
 let namedReadings=0,index=0
 assert.equal(rows.length,1533);assert.equal(ledger.length,1533)
 for(const e of editions){
  const pairs=rows.filter(r=>r[e]!=null).map(r=>[r.id,r[e]])
  assert.equal(pairs.length,stats.editionCounts[e])
  assert.equal(createHash('sha256').update(JSON.stringify(pairs)).digest('hex'),stats.editionTextSha256[e])
  for(const [id] of pairs)all.add(e+':'+id)
 }
 for(let chap=1;chap<=50;chap++){
  const mod=await import('../src/verseMeaning/genesis'+chap+'.js');let populated=0,missing=0
  for(const id of Object.keys(mod.sources)){assert.ok(!sourceIds.has(id));sourceIds.add(id)}
  for(const [id,record] of Object.entries(mod.records)){
   const row=ledger[index++];assert.equal(row.id,id);assert.equal(row.book,'Genesis');assert.equal(row.shard,'genesis'+chap);assert.equal(row.status,'source-checked');assert.equal(row.publication,null)
   assert.ok(!ids.has(id));ids.add(id);assert.ok(validVerseMeaningRecord(record,mod.sources))
   if(chap<=4){assert.equal(record.locator,'Genesis '+chap+':'+id.split('-')[1]);for(const e of editions)assert.equal(row.refs[e],'Gen.'+chap+'.'+id.split('-')[1])}
   else assert.deepEqual(row.refs,mod.nativeAnchors[id])
   assert.deepEqual(Object.keys(row.refs).sort(),editions.slice().sort())
   namedReadings+=record.readings.length
   for(const e of editions){const ref=row.refs[e];if(ref===null){unavailable.push({id,edition:e});missing++;continue}const key=e+':'+ref;assert.ok(all.has(key));assert.ok(!seen.has(key));seen.add(key);populated++}
  }
  chapters.push({chapter:chap,guides:Object.keys(mod.records).length,populated,unavailable:missing})
 }
 assert.equal(index,ledger.length);assert.deepEqual(seen,all);assert.equal(all.size,7656)
 assert.equal(unavailable.length,9);assert.deepEqual(unavailable,stats.nullSlots)
 assert.deepEqual(chapters,stats.chapters);assert.equal(stats.chapterCount,50);assert.equal(stats.semanticGuides,ids.size);assert.equal(stats.distinctCorpusRows,rows.length);assert.equal(stats.populated,all.size);assert.equal(stats.unavailable,unavailable.length);assert.equal(stats.sourceRecordIds,sourceIds.size);assert.equal(stats.namedReadings,namedReadings)
})

test('Final Genesis 47–50 independent precision: actual witness wording and attributed metaphor',async()=>{
 const a=await import('../src/verseMeaning/genesis47.js'),b=await import('../src/verseMeaning/genesis48.js'),c=await import('../src/verseMeaning/genesis49.js'),d=await import('../src/verseMeaning/genesis50.js')
 assert.match(db.get('Heb.11.21').cpdv,/rod/);assert.match(db.get('Heb.11.21').vul,/virgæ/);assert.match(db.get('Heb.11.21').kjv,/staff/)
 assert.match(a.records['genesis47-31'].summary,/rod in DRC\/CPDV, virgæ in VUL and staff in KJV\/WEB/)
 assert.match(b.records['genesis48-22'].readings[0].body,/metaphorically as wisdom and prayer/)
 assert.match(db.get('Gen.49.31').web,/I buried Leah/);assert.match(db.get('Gen.49.31').drc,/Lia doth lie buried/)
 assert.match(c.records['genesis49-31'].summary,/Latin family says she lies buried/)
 assert.match(db.get('Gen.50.11').web,/Abel Mizraim.*beyond the Jordan/);assert.doesNotMatch(db.get('Gen.50.11').drc,/Abel Mizraim/)
 assert.match(d.records['genesis50-11'].summary,/KJV\/WEB retain Abel Mizraim and explicitly locate it beyond the Jordan/)
})

test('Genesis chapter-specific Calvin source titles agree with the actual reviewed reading locator chapters',async()=>{
 let affected=0,occurrences=0
 for(let chap=1;chap<=50;chap++){
  const mod=await import('../src/verseMeaning/genesis'+chap+'.js')
  const id='calvin-genesis'+chap,src=mod.sources[id]
  if(!src){assert.ok(chap<41);continue}
  const readings=Object.values(mod.records).flatMap(r=>r.readings).filter(r=>r.sourceId===id)
  assert.ok(readings.length>0,id)
  if(chap>=41){
   affected++;occurrences+=readings.length
   assert.equal(src.title,chap===50?'Commentary on Genesis, chapter 50 and related chapter 45':'Commentary on Genesis, chapter '+chap)
   assert.equal(src.url,'https://ccel.org/c/calvin/comment2/ge21-50.htm')
  }
  if(!/\bchapter\b/.test(src.title))continue // earlier chapter-independent volume I titles
  const named=new Set([...src.title.matchAll(/\bchapter (\d+)\b/g)].map(x=>Number(x[1])))
  assert.ok(named.has(chap),id)
  const actual=new Set(readings.map(r=>{
   const match=r.locator.match(/^Commentary on Genesis (\d+):\d+/)
   assert.ok(match,id+': '+r.locator)
   return Number(match[1])
  }))
  assert.deepEqual(named,actual,id+' chapter-specific source occurrence')
 }
 assert.equal(affected,10);assert.equal(occurrences,16)
})

test('Genesis all-source context fields satisfy the existing substantive context threshold with two verified following verses',async()=>{
 let count=0
 for(let n=1;n<=50;n++){
  const mod=await import('../src/verseMeaning/genesis'+n+'.js')
  for(const [id,record] of Object.entries(mod.records)){
   assert.ok(record.context.length>20,id)
   count++
  }
 }
 assert.equal(count,1533)
 const a=await import('../src/verseMeaning/genesis41.js'),b=await import('../src/verseMeaning/genesis48.js')
 for(const e of editions){
  const famine=db.get('Gen.41.54')[e],refusal=db.get('Gen.48.19')[e]
  assert.match(famine,/famine|scarcity|destitution|dearth|fames/i)
  assert.match(famine,/bread|panis/i)
  assert.match(refusal,/refus|renuens/i)
  assert.match(refusal,/younger|minor/i)
 }
 assert.match(a.records['genesis41-53'].context,/widespread scarcity with bread in Egypt/)
 assert.match(b.records['genesis48-18'].context,/refusal.*younger brother will become greater/)
})
