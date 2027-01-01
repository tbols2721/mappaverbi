import {test} from 'node:test'
import assert from 'node:assert/strict'
import {loadCorpus} from '../cli/reader.mjs'
import {versions} from '../src/scripture.js'
import {resolveStudyAlongReference,referenceForEdition} from '../src/studyAlongCatalog.js'
import {legalContextCards,legalContextSources} from '../src/legalContextData.js'
const db=loadCorpus()
const editions=Object.keys(versions)
const card=id=>legalContextCards.find(c=>c.id==='legal-context-'+id)
test('Legal context is bounded, sourced, and does not merge jurisdictions or dates',()=>{
  assert.equal(legalContextCards.length,12)
  assert.equal(new Set(legalContextCards.map(c=>c.id)).size,12)
  assert.deepEqual(new Set(legalContextCards.map(c=>c.category)),new Set(['torah','second-temple','roman-law']))
  const used=new Set()
  for(const c of legalContextCards){
    assert.match(c.id,/^legal-context-[a-z0-9-]+$/)
    assert.ok(['textual-context','attested-context','later-context'].includes(c.confidence))
    for(const field of ['title','period','body','limit'])assert.ok(c[field].trim()&&!/[<>\p{Cc}\p{Cf}]/u.test(c[field]))
    assert.ok(c.references.length&&c.sourceRefs.length)
    assert.equal(new Set(c.sourceRefs.map(r=>r.id)).size,c.sourceRefs.length)
    for(const r of c.sourceRefs){assert.ok(Object.hasOwn(legalContextSources,r.id),r.id);assert.ok(r.locator.trim());used.add(r.id)}
    if(c.period.includes('200 CE'))assert.ok(c.sourceRefs.some(r=>r.id==='legal-context-mishnah-chronology'))
  }
  assert.equal(used.size,22)
  assert.deepEqual([...used].sort(),Object.keys(legalContextSources).sort())
  for(const s of Object.values(legalContextSources)){
    const u=new URL(s.url)
    assert.equal(u.protocol,'https:')
    assert.equal(u.username,'');assert.equal(u.password,'');assert.equal(u.port,'')
    assert.equal(s.rights,'link-only')
    assert.ok(['ancient-text','artifact','institutional','scholarship'].includes(s.kind))
    assert.ok(s.label.trim()&&s.edition.trim())
    assert.equal(s.checked,'2027-01-01')
  }
  assert.match(card('roman-law-sources').period,/160–162 CE.*533 CE/)
  assert.match(card('roman-legal-status').limit,/must not be projected/)
  assert.equal(card('babatha-archive').confidence,'later-context')
  assert.match(card('babatha-archive').limit,/different province/)
  assert.match(card('ritual-purity').limit,/not proof/)
  assert.match(card('temple-contribution').limit,/Roman imperial tribute/)
})
test('Every range resolves explicitly in each bundled edition without fallback',()=>{
  let refs=0,values=0
  for(const c of legalContextCards)for(const r of c.references){
    refs++
    if(r.editionRanges)assert.deepEqual(Object.keys(r.editionRanges).sort(),editions.slice().sort())
    for(const edition of editions){
      const selected=referenceForEdition(r,edition)
      assert.ok(selected,c.id+' '+edition)
      const result=resolveStudyAlongReference(db,r,edition)
      assert.ok(result.available,c.id+' '+edition+' '+selected.label)
      assert.equal(result.rows[0].id,selected.startId)
      assert.equal(result.rows.at(-1).id,selected.endId)
      for(const row of result.rows){assert.ok(row[edition]?.trim());values++}
    }
  }
  assert.equal(refs,28);assert.equal(values,545)
})
test('Numbering changes preserve the intended Temple passage and oath',()=>{
  const temple=card('temple-contribution').references[1]
  const oath=card('vows-oaths').references[0]
  for(const edition of editions){
    const traditional=['kjv','web'].includes(edition)
    assert.equal(referenceForEdition(temple,edition).startId,traditional?'Matt.17.24':'Matt.17.23')
    assert.equal(referenceForEdition(oath,edition).startId,traditional?'Num.30.2':'Num.30.3')
    const t=resolveStudyAlongReference(db,temple,edition).rows[0][edition]
    const o=resolveStudyAlongReference(db,oath,edition).rows[0][edition]
    assert.match(t,/didrachm|drachm|tribute|tax|half shekel/i)
    assert.match(o,/vow|votum|voto/i)
  }
})
