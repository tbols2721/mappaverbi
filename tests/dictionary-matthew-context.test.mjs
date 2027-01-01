import {test} from 'node:test'
import assert from 'node:assert/strict'
import {loadCorpus} from '../cli/reader.mjs'
import {loadDictionary} from '../src/dictionary.js'
const db=loadCorpus(),d=await loadDictionary(),editions=['drc','vul','cpdv','kjv','web']
const patriarch='person-step-cd45282aad98e6aca49779b9',magadan='place-step-c5254f9600d10bde638c7d0a',mary='person-step-1feb8c22ec8d839a29d18d5a'
const hits=(id,e)=>d.annotationsForVerse(db,id,e)
test('Explicit Matthew context exclusions remove only proven erroneous personal/place identities',()=>{
 const cases=[
 [patriarch,['Matt.2.6','Matt.2.20','Matt.2.21','Matt.8.10','Matt.9.33','Matt.10.6','Matt.10.23','Matt.15.24','Matt.15.31','Matt.19.28','Matt.27.9','Matt.27.42']],
 ['person-step-15d39b1fe4539b2876cfe3a8',['Matt.4.13','Matt.4.15']],['person-step-ef67593c8330dda091a886f4',['Matt.4.13','Matt.4.15']],
 ['person-step-81f5b66049fd3d3ef234031b',['Matt.23.35']],['person-step-baae3855f849301d7f294a01',['Matt.23.35']],
 ['place-step-f17ff0d0771d5dd93cf96812',['Matt.27.57']],[magadan,['Matt.27.56','Matt.27.61','Matt.28.1']]
 ]
 let checked=0
 for(const [id,refs] of cases)for(const ref of refs)for(const e of editions){assert.ok(db.get(ref)?.[e]);assert.ok(!hits(ref,e).some(h=>h.entityId===id),[ref,e,id].join(' '));checked++}
 assert.equal(checked,110)
 // Preserve correctly resolved names at their separate textual occurrences.
 assert.ok(hits('Matt.8.11','drc').some(h=>h.entityId===patriarch&&h.surface==='Jacob'))
 assert.ok(hits('Matt.22.32','drc').some(h=>h.entityId===patriarch&&h.surface==='Jacob'))
 assert.ok(hits('Matt.15.39','cpdv').some(h=>h.entityId===magadan&&h.kind==='place'))
})
test('Mary Magdalene is exactly the named person, not the Magadan place, in 15 audited native spans',()=>{
 for(const e of editions)for(const id of ['Matt.27.56','Matt.27.61','Matt.28.1']){
  const row=db.get(id), m=hits(id,e).filter(h=>h.entityId===mary)
  assert.equal(m.length,1,[id,e].join(' '))
  const h=m[0];assert.equal(row[e].slice(h.start,h.end),h.surface)
  assert.match(h.surface,/Mary Magdalen|Maria Magdalene/)
  assert.equal(h.mapping,'reviewed-exact-occurrence')
  assert.equal(h.kind,'person');assert.match(h.description,/followed Jesus from Galilee.*crucifixion/)
  assert.match(h.profile.why,/death, burial and empty-tomb/)
  assert.ok(!hits(id,e).some(h=>h.entityId===magadan))
  const entry=d.entry(mary,db,e),profile=entry.profile
  const sourceRef=id.replace('Matt.','Mat.')+'a'
  assert.deepEqual(h.sourceRefs,[sourceRef])
  const indexed=entry.references.find(r=>r.sourceRef===sourceRef)
  assert.ok(indexed,[id,e,sourceRef].join(' '))
  assert.equal(indexed.status,'verified')
  assert.equal(indexed.available,true)
  assert.equal(indexed.verseId,id)
  assert.equal(indexed.surface,h.surface)
  assert.ok(profile.passages.every(r=>r.available))
  assert.match(profile.limit,/not identify her with any unnamed sinful woman/)
 }
})
test('Reviewed contextual popovers do not generalize Why here to unrelated verse occurrences',()=>{
 const jesus='person-step-c3bf99855080c4f3ec093537'
 const h=hits('Matt.2.1','drc').find(h=>h.entityId===jesus)
 assert.ok(h)
 assert.equal(h.profile,undefined)
 assert.match(h.description,/STEP Bible source index/)
 assert.match(d.entry(jesus,db,'drc').profile.description,/Messiah/)
})
