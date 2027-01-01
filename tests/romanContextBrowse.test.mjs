import {test} from 'node:test'
import assert from 'node:assert/strict'
import {loadCorpus} from '../cli/reader.mjs'
import {romanContextCatalog,legalContextCatalog,resolveContextReference,selectedContextRange,
  contextMatches,contextGroups,contextStudyTarget,contextAtlasTarget,safeContextCite} from '../src/romanContextBrowse.js'
const db=loadCorpus()
const ids=results=>results.map(x=>x.card.id)
test('Roman context locates all audited native references in all five selected editions',()=>{
  assert.equal(romanContextCatalog.cards.length,62)
  let resolved=0
  for(const c of romanContextCatalog.cards)for(const ref of c.references)for(const edition of ['drc','vul','cpdv','kjv','web']){
    const r=resolveContextReference(db,ref,edition)
    assert.ok(r,c.id+' '+ref.startId+' '+edition)
    assert.ok(r.rows.every(row=>row[edition]?.trim()))
    assert.equal(r.edition,edition);resolved++
  }
  assert.equal(resolved,645)
})
test('Exact passage matching is edition-aware and preserves explicit selection',()=>{
  assert.ok(ids(contextMatches(db,'Luke.2.1','drc')).includes('roman-context-quirinius-chronology'))
  assert.ok(ids(contextMatches(db,'Matt.17.23','drc')).includes('roman-context-tax-distinctions'))
  // Protestant 17:23 is about the Passion, not the Temple charge.
  assert.ok(!ids(contextMatches(db,'Matt.17.23','kjv')).includes('roman-context-tax-distinctions'))
  assert.ok(ids(contextMatches(db,'Matt.17.27','kjv')).includes('roman-context-tax-distinctions'))
  assert.ok(ids(contextMatches(db,'Acts.19.41','web')).includes('roman-context-ephesus-civic'))
  assert.deepEqual(contextMatches(db,'Acts.19.41','drc'),[])
  assert.deepEqual(contextMatches(db,'Gen.1.1','drc'),[])
  assert.deepEqual(contextMatches(db,'Luke.2.1','__proto__'),[])
  const span=contextMatches(db,'Luke.2.6','drc',1,6)
  assert.ok(ids(span).includes('roman-context-quirinius-chronology'))
  assert.ok(span.every(x=>!x.anchor))
  assert.deepEqual(contextMatches(db,'Luke.2.6','drc'),[])
  assert.deepEqual(contextMatches(db,'Luke.2.6','drc',7,9),[])
  assert.deepEqual(contextMatches(db,'Luke.2.6','drc',1,Infinity),[])
  assert.deepEqual(contextMatches(db,'Luke.2.6','drc',-1,8),[])
  assert.deepEqual(contextMatches(db,'Luke.2.6','drc',1),[])
  assert.equal(selectedContextRange(db,'Luke.2.1','drc').anchor,1)
})
test('Explicit maps fail closed if missing, malformed, reversed or cross-chapter; no fallback',()=>{
  const base={startId:'Matt.17.23',endId:'Matt.17.26'}
  assert.equal(resolveContextReference(db,base,'kjv'),null)
  const mapped={...base,editionRanges:{
    drc:base,kjv:{startId:'Matt.17.24',endId:'Matt.17.27'}
  }}
  assert.equal(resolveContextReference(db,mapped,'web'),null)
  assert.deepEqual(contextStudyTarget(resolveContextReference(db,mapped,'kjv')),
    {verse:'Matt.17.24',edition:'kjv',view:'setting',from:24,to:27})
  assert.equal(resolveContextReference(db,{startId:'Luke.2.2',endId:'Luke.1.5'},'drc'),null)
  assert.equal(resolveContextReference(db,{startId:'Luke.2.4',endId:'Luke.2.1'},'drc'),null)
  assert.equal(resolveContextReference(db,{startId:'Acts.19.41',endId:'Acts.19.41'},'drc'),null)
})
test('Groups are stable, citations safe, and every result traces to a real reading',()=>{
  const matches=contextMatches(db,'Acts.18.12','drc')
  assert.ok(matches.some(m=>m.card.id==='roman-context-gallio'))
  assert.equal(new Set(ids(matches)).size,matches.length)
  const groups=contextGroups(matches)
  assert.equal(groups.flatMap(g=>g.cards).length,matches.length)
  assert.ok(groups.every(g=>g.label.trim()))
  for(const match of matches){
    assert.ok(match.matching.length&&match.citations.length)
    assert.ok(match.citations.every(c=>c.locator.trim()&&c.url.startsWith('https://')))
  }
  for(const url of ['javascript:alert(1)','https://user:pass@example.com','https://example.com:8443','data:text/html,yes','not a url'])assert.equal(safeContextCite({label:'Test',url}),null)
  const bad={cards:[{...matches[0].card,sourceRefs:[{id:'__proto__',locator:'x'}]}],sources:{}}
  assert.equal(contextMatches(db,'Acts.18.12','drc',undefined,undefined,bad).length,0)
})
test('Atlas links use existing place names, do not choose a speculative period, and retain active edition',()=>{
  const card=id=>romanContextCatalog.cards.find(c=>c.id===id)
  assert.deepEqual(contextAtlasTarget(card('roman-context-cyprus-proconsul'),'vul'),{place:'New Paphos',layer:'roman-pauline',studyEdition:'vul'})
  assert.deepEqual(contextAtlasTarget(card('roman-context-thessalonica-officials'),'web'),{place:'Thessalonica',layer:'roman-pauline',studyEdition:'web'})
  assert.deepEqual(contextAtlasTarget(card('roman-context-temple-70'),'drc'),{place:'Jerusalem',layer:'overview',studyEdition:'drc'})
  assert.equal(contextAtlasTarget({atlasKey:'not a known place',confidence:'attested-context'},'drc'),null)
  assert.equal(contextAtlasTarget({atlasKey:'New Paphos',confidence:'later-context'},'drc'),null)
  assert.equal(contextAtlasTarget(card('roman-context-egyptian-enrollment'),'drc'),null)
})

test('Legal evidence is a separate catalog with native offsets, not a duplicate Roman history card',()=>{
  assert.equal(legalContextCatalog.cards.length,15)
  let resolved=0
  for(const c of legalContextCatalog.cards)for(const ref of c.references)for(const edition of ['drc','vul','cpdv','kjv','web']){
    const r=resolveContextReference(db,ref,edition)
    assert.ok(r,c.id+' '+ref.startId+' '+edition);resolved++
  }
  assert.equal(resolved,175)
  assert.deepEqual(contextMatches(db,'Num.30.3','drc'),[])
  const legal=contextMatches(db,'Num.30.3','drc',undefined,undefined,legalContextCatalog)
  assert.ok(ids(legal).includes('legal-context-vows-oaths'))
  assert.ok(ids(contextMatches(db,'Num.30.2','kjv',undefined,undefined,legalContextCatalog)).includes('legal-context-vows-oaths'))
  assert.ok(!ids(contextMatches(db,'Num.30.3','kjv',undefined,undefined,legalContextCatalog)).includes('legal-context-vows-oaths'))
  assert.ok(contextGroups(legal).some(group=>group.label==='Torah provisions'))
})

test('Documentary supplement is routed once to the existing catalog with native scope and shared source identity',()=>{
  const roman=romanContextCatalog.cards.filter(c=>c.id.startsWith('roman-source-'))
  const legal=legalContextCatalog.cards.filter(c=>c.id.startsWith('roman-source-'))
  assert.equal(roman.length,6)
  assert.equal(legal.length,3)
  assert.equal(new Set([...roman,...legal].map(c=>c.id)).size,9)
  assert.ok(legal.every(c=>['roman-law','second-temple'].includes(c.category)))
  assert.ok(roman.every(c=>!['roman-law','second-temple'].includes(c.category)))
  for(const [catalog,cards] of [[romanContextCatalog,roman],[legalContextCatalog,legal]])for(const c of cards){
    for(const cite of c.sourceRefs){
      assert.ok(Object.hasOwn(catalog.sources,cite.id))
      assert.ok(catalog.sources[cite.id].sourceDate)
    }
  }
  assert.equal(romanContextCatalog.sources['roman-context-claudius-letter'],legalContextCatalog.sources['roman-context-claudius-letter'])
  const ephesus=contextMatches(db,'Acts.19.41','web').find(m=>m.card.id==='roman-source-ephesus-salutaris')
  assert.ok(ephesus)
  assert.equal(ephesus.card.evidenceType,'later-documentary-analogy')
  assert.equal(ephesus.citations[0].sourceDate,'AD 104')
  assert.equal(contextMatches(db,'Acts.19.41','drc').length,0)
  assert.ok(ids(contextMatches(db,'Acts.18.24','web',undefined,undefined,legalContextCatalog)).includes('roman-source-claudius-alexandrian-letter'))
  assert.ok(!ids(contextMatches(db,'Acts.18.24','web')).includes('roman-source-claudius-alexandrian-letter'))
})
