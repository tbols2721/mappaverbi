import assert from 'node:assert/strict'
import {test} from 'node:test'
import {places} from '../src/places.js'
import {loadCorpus} from '../cli/reader.mjs'

const originalFetch=globalThis.fetch
let unexpectedFetches=0
globalThis.fetch=()=>{unexpectedFetches++;throw Error('Historical evidence must remain offline')}
let data
try{data=await import('../src/historicalEvidenceData.js')}finally{globalThis.fetch=originalFetch}
const {historicalEvidenceCategories:categories,historicalEvidenceSources:sources,historicalEvidenceCards:cards,historicalEvidenceNotice:notice}=data

test('Historical evidence is a bounded, standalone link-only catalogue without a network request on import',()=>{
  assert.equal(unexpectedFetches,0)
  assert.equal(cards.length,57)
  assert.equal(Object.keys(sources).length,79)
  assert.ok(JSON.stringify(cards).length<100_000)
  assert.ok(JSON.stringify(sources).length<100_000)
  assert.match(notice,/cannot by themselves demonstrate miracles/i)
  assert.match(notice,/collective blame/)
  assert.ok(Object.isFrozen(cards)&&Object.isFrozen(sources))
})

test('All cards have stable unique IDs, date type context, evidence class, explicit limits and known source IDs',()=>{
  const ids=new Set(),used=new Set(),counts=Object.create(null)
  for(const card of cards){
    assert.deepEqual(Object.keys(card),['id','category','title','date','evidenceClass','establishes','limitations','sourceIds','references','atlasPlaces'])
    assert.match(card.id,/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    assert.ok(!ids.has(card.id),card.id)
    ids.add(card.id)
    assert.ok(Object.hasOwn(categories,card.category),card.id)
    counts[card.category]=(counts[card.category]??0)+1
    for(const key of ['title','date','evidenceClass','establishes','limitations']){
      assert.equal(typeof card[key],'string')
      assert.ok(card[key].trim().length>0&&card[key].length<600,card.id+' '+key)
      assert.doesNotMatch(card[key],/<[a-z!/]|https?:\/\/|[\p{Cc}\p{Cf}\p{Cs}]/iu)
    }
    assert.ok(card.establishes.length>40&&card.limitations.length>40,card.id)
    assert.ok(card.sourceIds.length>0&&card.sourceIds.length<=5,card.id)
    assert.equal(card.sourceIds.length,new Set(card.sourceIds).size,card.id)
    for(const id of card.sourceIds){assert.ok(Object.hasOwn(sources,id),card.id+' '+id);used.add(id)}
    for(const field of ['references','atlasPlaces']){
      assert.ok(Array.isArray(card[field])&&card[field].length<=8)
      assert.equal(card[field].length,new Set(card[field]).size)
    }
  }
  assert.deepEqual(Object.keys(counts).sort(),Object.keys(categories).sort())
  assert.deepEqual([...used].sort(),Object.keys(sources).sort())
})

test('All sources identify a publication, locator, access date and link-only rights posture',()=>{
  const kinds=new Set(['primary-text','primary-scripture','scholarly-study','institutional-record','official-teaching'])
  const hosts=new Set(['bible.usccb.org','www.cambridge.org','www.codexsinaiticus.org','penelope.uchicago.edu',
    'academic.oup.com','beta.perseus.tufts.edu','sourcebooks.web.fordham.edu','topostext.org','www.tertullian.org',
    'gedsh.bethmardutho.org','www.newadvent.org','www.sefaria.org','myweb.fsu.edu','asia.si.edu',
    'ccat.sas.upenn.edu','www.nasscal.com','byustudies.byu.edu','searcharchives.bl.uk','www.cedopal.uliege.be',
    'www.imj.org.il','www.sciencedirect.com','touroscholar.touro.edu','search.inscriptionsisraelpalestine.org',
    'duraeuropos.artgallery.yale.edu','news.yale.edu','hadashot.iaa.org.il','www.archaeologisches-museum-frankfurt.de',
    'dss.collections.imj.org.il','www.nature.com','www.vatican.va','www.oca.org','www.churchofengland.org',
    'www.ethiopianorthodox.org','journals.sagepub.com','www.library.manchester.ac.uk','www.ees.ac.uk',
    'oxyrhynchus.site.ox.ac.uk','www.getty.edu'])
  for(const [id,source] of Object.entries(sources)){
    assert.match(id,/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    assert.ok(kinds.has(source.kind),id)
    for(const key of ['label','locator','access','reuse'])assert.ok(source[key].trim(),id+' '+key)
    assert.equal(source.checked,'2027-01-01')
    assert.match(source.reuse,/^link-only; no source text or media reproduced$/)
    const url=new URL(source.url)
    assert.equal(url.protocol,'https:',id)
    assert.ok(hosts.has(url.hostname),id+' '+url.hostname)
    assert.equal(url.username,'')
    assert.equal(url.password,'')
    assert.equal(url.port,'')
  }
})

test('Every supplied Scripture and map link resolves in the existing bundled corpus and atlas without changing them',()=>{
  const db=loadCorpus()
  let verses=0,anchors=0
  for(const card of cards){
    for(const ref of card.references){assert.match(ref,/^(?:[1-3])?[A-Za-z]+\.[1-9]\d*\.[1-9]\d*$/);assert.ok(db.get(ref)?.drc,card.id+' '+ref);verses++}
    for(const place of card.atlasPlaces){assert.ok(Object.hasOwn(places,place),card.id+' '+place);anchors++}
  }
  assert.ok(verses>=60&&anchors>=15)
})

test('Critical distinctions remain explicit: Josephus, ambiguous witnesses, manuscripts, disputed artifacts and reception',()=>{
  const byId=Object.fromEntries(cards.map(c=>[c.id,c]))
  assert.equal(byId['josephus-james'].evidenceClass,'named-external-literary-witness')
  assert.equal(byId['josephus-testimonium'].evidenceClass,'disputed-textual-witness')
  assert.match(byId['josephus-testimonium'].limitations,/interpolation/)
  assert.ok(byId['josephus-testimonium'].sourceIds.includes('schmidt-tf'))
  assert.ok(byId['josephus-testimonium'].sourceIds.includes('whealey-tf'))
  for(const id of ['suetonius-claudius','mara-wise-king']) assert.equal(byId[id].evidenceClass,'ambiguous-literary-witness')
  for(const id of ['thallus-africanus','phlegon-origen'])assert.equal(byId[id].evidenceClass,'indirect-fragmentary-tradition')
  for(const id of ['james-ossuary','nazareth-inscription','turin-shroud'])assert.equal(byId[id].category,'disputed-artifact')
  assert.match(byId['nazareth-inscription'].limitations,/does not.*prove/i)
  assert.match(byId['turin-shroud'].date,/1260–1390/)
  assert.equal(byId['q-hypothesis'].evidenceClass,'hypothetical-source')
  assert.match(byId['q-hypothesis'].limitations,/No manuscript/)
  for(const id of ['modern-catholic-canon','orthodox-canon','anglican-canon','ethiopian-canon'])assert.equal(byId[id].evidenceClass,'denominational-teaching')
  assert.match(byId['nostra-aetate'].establishes,/collectively/)
  assert.match(byId['pilate-stone'].limitations,/does not name Jesus/)
})
