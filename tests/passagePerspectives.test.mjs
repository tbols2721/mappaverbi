import assert from 'node:assert/strict'
import test from 'node:test'
import {loadCorpus} from '../cli/reader.mjs'
import {versions} from '../src/scripture.js'
import {passagePerspectiveCards,perspectiveSources,perspectiveCoverage,perspectiveCard,perspectivesForVerse,resolvePerspectiveReference} from '../src/passagePerspectives.js'

const db=loadCorpus(),editions=Object.keys(versions)
const sourceIds=new Set(Object.keys(perspectiveSources)),used=new Set()
const keys=(obj,expected)=>assert.deepEqual(Object.keys(obj).sort(),expected.slice().sort())
const knownSources=ids=>{
  assert.ok(Array.isArray(ids))
  for(const id of ids){assert.ok(sourceIds.has(id),'missing source '+id);used.add(id)}
}
test('source-first five-layer pilot provides unique exact provenance and explicit independent-review gap',()=>{
  assert.equal(perspectiveCoverage.schema,1)
  assert.equal(perspectiveCoverage.status,'source-checked-pilot')
  assert.equal(perspectiveCoverage.independentEditorialReview,false)
  assert.deepEqual(perspectiveCoverage.layers,['text','context','connections','perspectives','law'])
  assert.equal(passagePerspectiveCards.length,11)
  assert.equal(new Set(passagePerspectiveCards.map(c=>c.id)).size,11)
  assert.equal(sourceIds.size,48)
  for(const [id,s] of Object.entries(perspectiveSources)){
    keys(s,['label','author','tradition','date','genre','authority','locator','url','checked','rights'])
    assert.equal(s.checked,'2027-01-01')
    assert.match(s.rights,/Link and original paraphrase only/)
    const url=new URL(s.url)
    assert.equal(url.protocol,'https:')
    assert.equal(url.username,'')
    assert.equal(url.password,'')
    for(const field of ['label','author','tradition','date','genre','authority','locator'])assert.ok(s[field].length>3,id+' '+field)
  }
  for(const c of passagePerspectiveCards){
    assert.equal(c.status,perspectiveCoverage.status)
    assert.equal(c.independentEditorialReview,false)
    assert.equal(perspectiveCard(c.id),c)
    assert.ok(c.gaps.length)
    const refs=new Set(c.references.map(r=>r.id)),ids=new Set()
    assert.equal(refs.size,c.references.length)
    assert.ok(c.focus.length&&c.focus.every(r=>refs.has(r)))
    for(const layer of perspectiveCoverage.layers)assert.ok(Array.isArray(c[layer])&&c[layer].length)
    for(const item of [...c.text,...c.context,...c.perspectives,...c.law]){
      assert.ok(item.summary.trim().length>25)
      assert.ok(item.refs.length&&item.refs.every(ref=>refs.has(ref)))
      if(item.id){assert.ok(!ids.has(item.id));ids.add(item.id)}
      if(item.sourceId)knownSources([item.sourceId])
      if(item.sourceIds)knownSources(item.sourceIds)
      if('sourceId' in item||'sourceIds' in item)assert.ok(item.limits?.length>25)
    }
    for(const p of c.perspectives){
      assert.ok(p.scope.length>10)
      assert.ok(!('verdict' in p))
    }
    for(const link of c.connections){
      assert.ok(refs.has(link.from)&&refs.has(link.to)&&link.from!==link.to)
      assert.ok(['explicit-scriptural-reference','parallel-gospel','shared-scriptural-concept','christian-canonical-connection'].includes(link.relation))
    }
    for(const cmp of c.comparisons){knownSources(cmp.sourceIds);assert.ok(cmp.sourceIds.length>=2)}
  }
  assert.deepEqual(used,sourceIds)
  assert.ok(Object.isFrozen(passagePerspectiveCards[0].perspectives[0]))
})
test('every exact source passage and focus resolves in all bundled editions; related references do not autoattach',()=>{
  for(const card of passagePerspectiveCards)for(const r of card.references)for(const edition of editions){
    const selected=resolvePerspectiveReference(db,r,edition)
    assert.ok(selected,card.id+' '+r.id+' '+edition)
    assert.equal(selected.startId,r.startId)
    assert.equal(selected.endId,r.endId)
    assert.ok(selected.verseIds.length<=32)
    for(const id of selected.verseIds){
      const result=perspectivesForVerse(db,id,edition)
      const attached=result.cards.find(x=>x.card.id===card.id)
      assert.equal(!!attached,card.focus.includes(r.id),card.id+' '+id+' '+edition)
      assert.ok(db.get(id)?.[edition])
    }
  }
  for(const edition of editions){
    assert.equal(perspectivesForVerse(db,'John.3.16',edition).status,'not-reviewed')
    assert.deepEqual(perspectivesForVerse(db,'Acts.22.25',edition).cards,[])
    assert.deepEqual(perspectivesForVerse(db,'Gen.33.19',edition).cards,[])
  }
})
test('invalid, unavailable, and offset or drifted range mappings never produce inferred links',()=>{
  for(const bad of ['../foo','Gen.1.026','Gen.1.0','Unknown.1.1',7,null])assert.equal(perspectivesForVerse(db,bad,'drc').status,'unavailable')
  assert.equal(perspectivesForVerse(db,'Gen.1.26','__proto__').status,'unavailable')
  assert.equal(perspectivesForVerse(db,'1Macc.1.1','kjv').status,'unavailable')
  assert.equal(perspectiveCard('__proto__'),undefined)
  const wrong={...db,parallel(row,from,to){if(row.id==='Gen.1.27'&&to==='kjv')return db.get('Gen.1.28');return db.parallel(row,from,to)}}
  const r=perspectiveCard('image-of-god').references[0]
  assert.equal(resolvePerspectiveReference(wrong,r,'kjv'),null)
  assert.equal(perspectivesForVerse(wrong,'Gen.1.26','kjv').status,'unverified-edition-mapping')
  assert.deepEqual(perspectivesForVerse(wrong,'Gen.1.26','kjv').cards,[])
  assert.equal(resolvePerspectiveReference(db,{...r,endId:'Gen.2.1'},'drc'),null)
  assert.equal(resolvePerspectiveReference(db,{...r,sourceEdition:'vul'},'drc'),null)
})
test('later sources remain labelled, neither Judaism nor Protestantism is generalized, no Jewish NT exegesis is implied',()=>{
  const sabbath=perspectiveCard('sabbath-grainfields')
  const serpent=perspectiveCard('bronze-serpent-and-john')
  const passover=perspectiveCard('passover-memory-and-christian-pascha')
  assert.ok(sabbath.law.some(l=>l.id==='sabbath-life'&&l.kind==='later-rabbinic-law'&&/not established/.test(l.limits)))
  assert.match(perspectiveSources['m-shabbat-7-2'].date,/200 CE/)
  assert.match(perspectiveSources['b-yoma-85b'].date,/Late antique/)
  assert.notEqual(perspectiveSources['augsburg-28'].tradition,perspectiveSources['westminster-21'].tradition)
  for(const [card,ids] of [[sabbath,['mark','matthew']],[serpent,['john']],[passover,['corinthians','supper']]]){
    for(const item of card.perspectives.filter(p=>/Jewish/.test(perspectiveSources[p.sourceId].tradition)))assert.ok(item.refs.every(id=>!ids.includes(id)))
  }
  assert.ok(serpent.perspectives.some(p=>p.sourceId==='chrysostom-john-27'&&/shared patristic/.test(perspectiveSources[p.sourceId].tradition)))
  const calvin=serpent.perspectives.find(p=>p.sourceId==='calvin-john-3')
  assert.match(calvin.summary,/publicly proclaimed through the Gospel/)
  assert.match(calvin.summary,/rejects the direct-cross reading/)
  assert.match(calvin.limits,/not a denial of Christ’s death/)
  assert.ok(serpent.comparisons.some(c=>c.sourceIds.includes('calvin-john-3')&&c.sourceIds.includes('chrysostom-john-27')&&/differ/.test(c.summary)))
  assert.match(perspectiveCoverage.legalScope,/Roman law belongs in a separate/)
})

test('six additional clusters use distinct focus ranges, exact edition maps and source-specific authority',()=>{
  const ids=['abraham-trust-justification','abraham-covenant-and-gentile-inclusion','sinai-and-new-covenant','atonement-and-reconciliation','prophet-like-moses','noah-covenant-and-baptism']
  const counts=[225,150,175,140,80,85]
  const total=ids.map((id,i)=>{
    const c=perspectiveCard(id)
    assert.ok(c)
    let occurrences=0
    for(const ref of c.references)for(const edition of editions){
      const selected=resolvePerspectiveReference(db,ref,edition)
      assert.ok(selected,id+' '+ref.id+' '+edition)
      occurrences+=selected.verseIds.length
    }
    assert.equal(occurrences,counts[i])
    // A Jewish source may interpret its own Hebrew Bible, never the NT.
    const nt=/^(?:Matt|Mark|Luke|John|Acts|Rom|Heb|Jas|Gal|1Pet)\./
    const byRef=new Map(c.references.map(r=>[r.id,r]))
    for(const p of c.perspectives.filter(p=>/Jewish/.test(perspectiveSources[p.sourceId].tradition)))
      assert.ok(p.refs.every(r=>!nt.test(byRef.get(r).startId)),id+' '+p.id)
    return c.focus.length
  })
  assert.deepEqual(total,[3,3,3,3,2,2])
  const covenant=perspectiveCard('sinai-and-new-covenant')
  assert.match(covenant.context[0].limits,/Septuagint locator/)
  assert.match(covenant.perspectives.find(p=>p.sourceId==='nostra-aetate-4').summary,/rejects collective guilt/)
  assert.match(covenant.perspectives.find(p=>p.sourceId==='maimonides-torah-permanence').limits,/not a direct commentary/)
  const atonement=perspectiveCard('atonement-and-reconciliation')
  const homily=atonement.perspectives.find(p=>p.sourceId==='chrysostom-hebrews-15')
  assert.deepEqual(homily.refs,['hebrews'])
  assert.match(perspectiveSources[homily.sourceId].locator,/cross-reference to 9:24/)
  assert.match(homily.limits,/not direct exposition of 9:25–28/)
  const noah=perspectiveCard('noah-covenant-and-baptism')
  assert.match(noah.perspectives.find(p=>p.sourceId==='sbc-bfm-7').summary,/immersion of a believer/)
  assert.match(noah.perspectives.find(p=>p.sourceId==='westminster-28').summary,/children of believers/)
  const abraham=perspectiveCard('abraham-trust-justification')
  assert.match(abraham.perspectives.find(p=>p.sourceId==='joint-justification').limits,/not a resolution/)
  for(const edition of editions){
    assert.equal(perspectivesForVerse(db,'John.6.53',edition).status,'not-reviewed')
    assert.ok(perspectivesForVerse(db,'Jer.31.31',edition).cards.some(x=>x.card.id===covenant.id))
    assert.ok(perspectivesForVerse(db,'1Pet.3.21',edition).cards.some(x=>x.card.id===noah.id))
    assert.ok(!perspectivesForVerse(db,'Rom.11.29',edition).cards.some(x=>x.card.id===covenant.id))
  }
})
