import {test} from 'node:test'
import assert from 'node:assert/strict'
import {romanSourceContextCards as cards,romanSourceContextSources as sources,romanSourceContextCatalog as catalog} from '../src/romanSourceContextData.js'
import {romanContextCatalog,legalContextCatalog,contextCategories,contextConfidenceLabels,contextMatches,resolveContextReference,safeContextCite} from '../src/romanContextBrowse.js'
import {romanContextCards,romanContextSources} from '../src/romanContextData.js'
import {romanMaterialCards,romanMaterialSources} from '../src/romanMaterialContext.js'
import {legalContextCards,legalContextSources} from '../src/legalContextData.js'
import {loadCorpus} from '../cli/reader.mjs'
const db=loadCorpus()
const editions=['drc','vul','cpdv','kjv','web']
const byID=new Map(cards.map(c=>[c.id,c]))
const get=id=>byID.get('roman-source-'+id)
const prior=[...romanContextCards,...romanMaterialCards,...legalContextCards]
const oldIDs=new Set(prior.map(c=>c.id))
const oldTitles=new Set(prior.map(c=>c.title))
const knownRoles=new Set(['disputed-inscription','artifact-and-later-literary-witness','near-contemporary-literary-witness','later-documentary-transmission','contemporary-documentary-witness','contemporary-documentary-analogy','later-documentary-analogy','contemporary-material-witness'])
test('Nine distinct documentary comparisons have precise evidence classes and bounded original prose',()=>{
  assert.equal(cards.length,9)
  assert.equal(byID.size,cards.length)
  assert.equal(Object.keys(sources).length,14)
  assert.equal(Object.keys(catalog.sources).length,15)
  const used=new Set()
  for(const c of cards){
    assert.match(c.id,/^roman-source-[a-z0-9-]+$/)
    assert.ok(!oldIDs.has(c.id)&&!oldTitles.has(c.title))
    assert.ok(Object.hasOwn(contextCategories,c.category))
    assert.ok(Object.hasOwn(contextConfidenceLabels,c.confidence))
    assert.ok(knownRoles.has(c.evidenceType))
    for(const k of ['title','period','body','limit'])assert.ok(c[k]?.trim(),c.id+' '+k)
    assert.ok(c.body.length<1000&&c.limit.length<700)
    assert.ok(c.references.length>0&&c.sourceRefs.length>0)
    assert.equal(new Set(c.sourceRefs.map(s=>s.id)).size,c.sourceRefs.length)
    for(const cite of c.sourceRefs){
      assert.ok(Object.hasOwn(catalog.sources,cite.id))
      assert.ok(cite.locator.trim().length>6)
      used.add(cite.id)
    }
    for(const field of ['atlasKey','geometry','coordinates','route','lat','lon','text'])assert.ok(!Object.hasOwn(c,field))
  }
  assert.deepEqual([...used].sort(),Object.keys(catalog.sources).sort())
  assert.equal(catalog.sources['roman-context-claudius-letter'],romanContextSources['roman-context-claudius-letter'])
})
test('All new sources are inert link-only citations, no copied images/text or automatic external fetch',()=>{
  const oldSources={...romanContextSources,...romanMaterialSources,...legalContextSources}
  const oldUrls=new Set(Object.values(oldSources).map(s=>s.url))
  const urls=new Set()
  const hosts=new Set(['epigraphy.packhum.org','artsandculture.google.com','lexundria.com','www.earlychristianwritings.com','papyri.info','www.attalus.org','www.ascsa.edu.gr','doi.org','www.sbl-site.org','archaeologie.uni-muenster.de','www.metmuseum.org'])
  for(const [id,s] of Object.entries(sources)){
    assert.ok(!Object.hasOwn(oldSources,id))
    assert.ok(!oldUrls.has(s.url),'Reuse prior source identity instead of duplicating '+s.url)
    assert.ok(!urls.has(s.url));urls.add(s.url)
    assert.match(id,/^roman-source-[a-z0-9-]+$/)
    assert.equal(s.checked,'2027-01-01')
    assert.equal(s.rights,'link-only')
    assert.ok(s.label&&s.edition&&s.sourceDate)
    assert.ok(['ancient-text','artifact','institutional','scholarship'].includes(s.kind))
    assert.ok(safeContextCite(s))
    assert.ok(hosts.has(new URL(s.url).hostname))
    for(const field of ['text','translation','html','image','coordinates'])assert.ok(!Object.hasOwn(s,field))
  }
})
test('All eighteen native ranges resolve in each of five editions without fallback',()=>{
  let count=0,ranges=0
  for(const c of cards)for(const ref of c.references){
    ++ranges
    assert.deepEqual(Object.keys(ref.editionRanges).sort(),[...editions].sort())
    for(const edition of editions){
      const native=ref.editionRanges[edition]
      const r=resolveContextReference(db,ref,edition)
      assert.ok(r,c.id+' '+edition+' '+native.startId)
      assert.deepEqual([r.startId,r.endId],[native.startId,native.endId])
      assert.ok(r.rows.every(row=>row[edition]?.trim()))
      count+=r.rows.length
      if(c.id!=='roman-source-ephesus-salutaris'||ref.startId!=='Acts.19.35'){
        assert.ok(r.rows.every(row=>db.parallel(row,edition,'drc')?.id===row.id),
          'Same-ID map must be bidirectionally supported: '+c.id+' '+edition)
      }
      assert.ok(contextMatches(db,r.startId,edition,undefined,undefined,catalog).some(m=>m.card.id===c.id&&m.citations.length===c.sourceRefs.length))
    }
  }
  assert.equal(ranges,18)
  assert.equal(count,247)
  assert.equal(resolveContextReference(db,{...cards[0].references[0],editionRanges:{}},'drc'),null)
})
test('Combined Ephesian closing verse has explicit non-identical edition endpoints',()=>{
  const ref=get('ephesus-salutaris').references[1]
  for(const e of ['drc','vul','cpdv'])assert.equal(resolveContextReference(db,ref,e).endId,'Acts.19.40')
  for(const e of ['kjv','web'])assert.equal(resolveContextReference(db,ref,e).endId,'Acts.19.41')
  assert.equal(db.get('Acts.19.41').drc,null)
  assert.match(db.get('Acts.19.40').drc,/dismissed the assembly/)
  assert.match(db.get('Acts.19.41').kjv,/dismissed the assembly/)
})
test('Chronology and identification limits remain explicit rather than implying confirmation',()=>{
  assert.equal(get('abila-lysanias').confidence,'debated')
  assert.match(get('abila-lysanias').limit,/does not prove/)
  assert.equal(get('corinth-erastus').confidence,'debated')
  assert.match(get('corinth-erastus').limit,/do not establish/)
  assert.equal(get('ephesus-salutaris').confidence,'later-context')
  assert.match(get('ephesus-salutaris').period,/AD 104/)
  assert.match(get('temple-boundary').limit,/cannot establish that Paul crossed/)
  assert.match(get('claudius-alexandrian-letter').limit,/not the order/)
  assert.match(get('diaspora-decrees').limit,/not evidence of universal religious freedom/)
  assert.match(get('recommendation-letter').limit,/does not identify/)
  assert.match(get('aretas-shaqilat-coin').limit,/neither the jurisdiction/)
})
