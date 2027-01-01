import {test} from 'node:test'
import assert from 'node:assert/strict'
import {loadCorpus} from '../cli/reader.mjs'
import {places} from '../src/places.js'
import {historicalEvidenceCards} from '../src/historicalEvidenceData.js'
const fetch0=globalThis.fetch
let requests=0,data
globalThis.fetch=()=>{requests++;throw Error('Offline Roman material catalogue made a request')}
try{data=await import('../src/romanMaterialContext.js')}finally{globalThis.fetch=fetch0}
const {romanMaterialCards:cards,romanMaterialSources:sources}=data
test('Roman material catalogue is bounded, unique, frozen, offline and rights-safe',()=>{
  assert.equal(requests,0)
  assert.equal(cards.length,16)
  assert.equal(Object.keys(sources).length,22)
  assert.ok(Object.isFrozen(cards)&&Object.isFrozen(sources))
  assert.ok(JSON.stringify(cards).length<40000)
  assert.ok(JSON.stringify(sources).length<20000)
  const ids=new Set(),used=new Set(),categories=new Set()
  const knownEvidence=new Set(historicalEvidenceCards.map(c=>c.id))
  for(const c of cards){
    assert.match(c.id,/^roman-material-[a-z0-9-]+$/)
    assert.ok(!ids.has(c.id));ids.add(c.id)
    assert.ok(Object.isFrozen(c))
    assert.ok(['daily-life','economy','society','language','religion','routes'].includes(c.category))
    categories.add(c.category)
    assert.ok(['attested-context','textual-context','debated','later-context'].includes(c.confidence))
    for(const key of ['title','period','body','limit']){
      assert.ok(c[key].trim().length>0&&c[key].length<700)
      assert.doesNotMatch(c[key],/<[a-z!/]|https?:\/\/|[\p{Cc}\p{Cf}\p{Cs}]/iu)
    }
    assert.ok(c.sourceRefs.length>=1)
    for(const r of c.sourceRefs){
      assert.ok(Object.hasOwn(sources,r.id),c.id)
      assert.ok(r.locator.trim().length>10,c.id)
      used.add(r.id)
    }
    if(c.atlasKey)assert.ok(Object.hasOwn(places,c.atlasKey),c.id)
    for(const id of c.evidenceIds||[])assert.ok(knownEvidence.has(id),id)
  }
  assert.equal(categories.size,6)
  assert.deepEqual([...used].sort(),Object.keys(sources).sort())
  const allowed=new Set(['pompeiisites.org','artsandculture.google.com','www.britishmuseum.org','www.metmuseum.org','www.imj.org.il','image-database.nes.lsa.umich.edu','www.posenlibrary.com','resources.metmuseum.org','www.deadseascrolls.org.il','museum.imj.org.il','aphrodisias.classics.ox.ac.uk','collections.museumsvictoria.com.au','slll.cass.anu.edu.au','whc.unesco.org','ostiaantica.cultura.gov.it'])
  for(const [id,s] of Object.entries(sources)){
    assert.match(id,/^roman-material-[a-z0-9-]+$/)
    assert.equal(s.rights,'link-only');assert.equal(s.checked,'2027-01-01')
    assert.ok(['ancient-text','artifact','institutional','scholarship'].includes(s.kind))
    assert.ok(s.label.trim())
    const u=new URL(s.url)
    assert.equal(u.protocol,'https:');assert.equal(u.username,'');assert.equal(u.password,'');assert.equal(u.port,'')
    assert.ok(allowed.has(u.hostname),u.hostname)
  }
})
test('every reference is an exact same-chapter range in all five bundled editions',async()=>{
  const db=await loadCorpus()
  let refs=0,verses=0
  for(const c of cards)for(const r of c.references){
    refs++
    const a=db.get(r.startId),b=db.get(r.endId)
    assert.ok(a&&b,c.id+' '+r.label)
    assert.equal(a.ci,b.ci,c.id)
    assert.ok(a.n<=b.n,c.id)
    for(const row of db.chapters[a.ci].rows.slice(a.n-1,b.n)){
      for(const edition of ['drc','vul','cpdv','kjv','web'])assert.ok(row[edition],c.id+' '+row.id+' '+edition)
      verses++
    }
  }
  assert.equal(refs,29)
  assert.ok(verses>90)
})
test('dating, evidence types and interpretation limits do not collapse material context into biblical proof',()=>{
  const find=id=>cards.find(c=>c.id==='roman-material-'+id)
  assert.match(find('papirius-citizenship').period,/8 September 79 CE/)
  assert.match(find('papirius-citizenship').limit,/does not explain how Paul/)
  assert.match(find('magdala-stone').limit,/do not establish/)
  assert.equal(find('theodotus-synagogue').confidence,'debated')
  assert.match(find('theodotus-synagogue').period,/debated/)
  assert.match(find('community-rule').period,/1QS.*4Q259/)
  assert.match(find('community-rule').limit,/not a representative description of all Judaism/)
  assert.match(find('tiberius-money').limit,/precise coin.*not preserved or identified/)
  assert.match(find('portus-harbours').limit,/hexagonal basin is later/)
  assert.equal(find('portus-harbours').atlasKey,undefined)
  assert.equal(find('ostia-commercial-mosaics').confidence,'later-context')
  assert.match(find('ostia-commercial-mosaics').limit,/not direct first-century evidence/)
  assert.match(find('jewish-burial-names').limit,/does not establish identity/)
  assert.match(find('diogenes-household').limit,/does not establish that its relationships were voluntary/)
})
