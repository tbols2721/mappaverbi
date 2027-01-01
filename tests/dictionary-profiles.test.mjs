import assert from 'node:assert/strict'
import {test} from 'node:test'
import {loadCorpus} from '../cli/reader.mjs'
import {loadDictionary} from '../src/dictionary.js'
import {dictionaryProfiles} from '../src/dictionaryProfiles.js'
import data from '../src/dictionaryData.json' with {type:'json'}
const db=loadCorpus(),d=await loadDictionary(),editions=['drc','vul','cpdv','kjv','web']
const IDs={david:'person-step-9a228b4f1e01022d029b8489',jesus:'person-step-c3bf99855080c4f3ec093537',abraham:'person-step-b0aa2d7a3f65aa38e4251fd1',jacob:'person-step-c1b463b85200304677849ae3',israel:'person-step-cd45282aad98e6aca49779b9'}
test('Every named Matthew 1 source identity has a distinct source-backed profile; unnamed placeholders are not invented',()=>{
 const expected=data.entries.filter(e=>!e.name.startsWith('Unnamed person')&&e.readings.some(r=>r.refs.some(ref=>ref.startsWith('Mat.1.')))).map(e=>e.id).sort()
 assert.equal(expected.length,48)
 assert.deepEqual(Object.keys(dictionaryProfiles).sort(),expected)
 assert.equal(d.entities.length,4116)
 assert.equal(d.coverage.editorialProfiles.identities,48)
 assert.equal(Object.values(dictionaryProfiles).length,48)
 for(const id of expected){
  const p=dictionaryProfiles[id]
  assert.ok(Object.isFrozen(p)&&Object.isFrozen(p.passages)&&Object.isFrozen(p.passages[0].source))
  assert.ok(p.description.length>50&&!p.description.includes('source index'))
  assert.ok(p.why.length>30&&p.limit.length>40)
 }
 assert.ok(!d.entry('person-step-026e621e6f62ac1c17452e51')?.profile)
 assert.ok(!d.entry('person-hamor-gen33-19')?.profile)
})
test('Every editorial study link reaches its exact selected-edition row without fallback; source IDs and immutable metadata remain distinct',()=>{
 let total=0
 for(const [id,p] of Object.entries(dictionaryProfiles))for(const edition of editions){
  const entry=d.entry(id,db,edition,{limit:1})
  assert.equal(entry.description,p.description)
  assert.ok(Object.isFrozen(entry.profile)&&Object.isFrozen(entry.profile.passages)&&Object.isFrozen(entry.profile.sources))
  assert.equal(entry.profile.passages.length,p.passages.length)
  for(const r of entry.profile.passages){
   assert.ok(r.available&&r.verseId===r.id&&r.reference===db.get(r.id).ref)
   assert.ok(db.get(r.id)[edition].trim())
   assert.ok(entry.profile.sources.some(s=>s.id===r.source.id&&s.url===r.source.url))
   assert.equal(new URL(r.source.url).protocol,'https:')
   assert.equal(r.source.license,'link-only')
   total++
  }
 }
 const missing=d.entry(IDs.david,{get:()=>undefined,parallel:()=>undefined},'drc')
 assert.ok(missing.profile.passages.every(r=>!r.available&&!r.verseId&&!r.reference))
 assert.equal(total,Object.values(dictionaryProfiles).reduce((n,p)=>n+p.passages.length,0)*5)
 assert.ok(total>500)
})
test('Matthew 1:1 gives useful distinct David, Jesus, Christ and Abraham explanations, with exact original spans and no new identities',()=>{
 const hits=d.annotationsForVerse(db,'Matt.1.1','drc')
 assert.deepEqual(hits.map(h=>h.surface),['Jesus','Christ','David','Abraham'])
 assert.deepEqual(hits.map(h=>h.entityId),[IDs.jesus,IDs.jesus,IDs.david,IDs.abraham])
 const [jesus,christ,david,abraham]=hits
 assert.match(jesus.description,/Messiah.*David and Abraham/)
 assert.match(christ.title,/title of Jesus/)
 assert.match(christ.description,/anointed one.*Messiah.*not Jesus’s surname/)
 assert.match(david.description,/son of Jesse.*king of Israel and Judah.*Solomon’s father/)
 assert.match(david.profile.why,/son of David.*royal descent.*promise/)
 assert.match(abraham.description,/patriarch.*covenant promises.*Isaac/)
 assert.match(abraham.profile.why,/ancestral covenant/)
 for(const h of hits)assert.equal(db.get('Matt.1.1').drc.slice(h.start,h.end),h.surface)
 const profile=d.entry(IDs.david,db,'drc').profile
 assert.ok(profile.passages.some(p=>p.verseId==='2Sam.7.16'))
 assert.ok(profile.passages.some(p=>p.verseId==='1Chr.3.5'))
 assert.ok(profile.sources.some(s=>s.id==='profile-tel-dan'))
 assert.match(profile.limit,/House of David.*not a verification/)
 const emmanuel=d.annotationsForVerse(db,'Matt.1.23','drc').find(h=>h.entityId===IDs.jesus)
 assert.match(emmanuel.title,/Emmanuel/)
 assert.match(emmanuel.description,/God with us/)
})
test('Sparse late genealogy biographies and homonyms remain scoped, not invented identity joins',()=>{
 const jacob=d.entry(IDs.jacob,db,'drc'),israel=d.entry(IDs.israel,db,'drc')
 assert.match(jacob.description,/son of Matthan.*father of Joseph.*not the patriarch/)
 assert.match(israel.description,/son of Isaac.*not the later Jacob/)
 assert.equal(d.lookup('Jacob').entries.filter(e=>e.id===IDs.jacob).length,1)
 const zadok=dictionaryProfiles['person-step-c75ecb2e329e1b0762c72432']
 assert.match(zadok.description,/does not identify him as the earlier priest/)
 assert.match(zadok.limit,/no additional biography/)
 const salathiel=dictionaryProfiles['person-step-c13fd11d1a0b50df643d2a7e']
 assert.match(salathiel.limit,/no harmonized biological pedigree/)
 const other=d.annotationsForVerse(db,'Matt.2.1','drc').find(h=>h.entityId===IDs.jesus)
 if(other)assert.equal(other.profile.why,null)
})
