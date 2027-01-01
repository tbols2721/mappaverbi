import {test} from 'node:test'
import assert from 'node:assert/strict'
import {romanContextCards,romanContextSources,romanContextCategories,romanContextConfidenceLabels} from '../src/romanContextData.js'
import {historicalEvidenceCards} from '../src/historicalEvidenceData.js'
import {romanMapPlaces} from '../src/atlasRomanData.js'
import {places} from '../src/places.js'
import {loadCorpus} from '../cli/reader.mjs'
import {mappedID} from '../src/numbering.js'
const db=loadCorpus()
const langs=['drc','vul','cpdv','kjv','web']
const byID=new Map(romanContextCards.map(c=>[c.id,c]))
const evidence=new Set(historicalEvidenceCards.map(c=>c.id))
const atlas=new Set([...Object.keys(places),...romanMapPlaces.map(p=>p.name)])
test('Roman context cards have unique, sourced, bounded identity and evidence labels',()=>{
  assert.equal(romanContextCards.length,40)
  assert.equal(byID.size,40)
  assert.equal(Object.keys(romanContextSources).length,50)
  const used=new Set(),categories=new Set(),labels=new Set()
  for(const card of romanContextCards){
    assert.match(card.id,/^roman-context-[a-z0-9-]+$/)
    assert.ok(Object.hasOwn(romanContextCategories,card.category))
    assert.ok(Object.hasOwn(romanContextConfidenceLabels,card.confidence))
    categories.add(card.category);labels.add(card.confidence)
    for(const key of ['title','period','body','limit'])assert.ok(card[key]?.trim(),card.id+' '+key)
    assert.ok(card.body.length<1000&&card.limit.length<700,card.id)
    assert.ok(card.references.length&&card.sourceRefs.length)
    assert.equal(new Set(card.sourceRefs.map(x=>x.id)).size,card.sourceRefs.length)
    for(const cite of card.sourceRefs){
      assert.ok(Object.hasOwn(romanContextSources,cite.id),cite.id)
      assert.ok(cite.locator.trim(),card.id);used.add(cite.id)
    }
    if(card.atlasKey)assert.ok(atlas.has(card.atlasKey),card.atlasKey)
    for(const id of card.evidenceIds||[])assert.ok(evidence.has(id),id)
    for(const geometry of ['lat','lon','coordinates','geometry','route'])assert.ok(!Object.hasOwn(card,geometry))
  }
  assert.deepEqual([...used].sort(),Object.keys(romanContextSources).sort())
  assert.deepEqual([...categories].sort(),Object.keys(romanContextCategories).sort())
  assert.deepEqual([...labels].sort(),Object.keys(romanContextConfidenceLabels).sort())
})
test('Ancient text sources carry editions; all source links are inert HTTPS citations',()=>{
  const hosts=new Set(['lexundria.com','www.metmuseum.org','bible.usccb.org','searcharchives.bl.uk','www.imj.org.il','www.comune.milano.it','www.cambridge.org','beta.perseus.tufts.edu','inscriptions.packhum.org','www.ascsa.edu.gr','colosseo.it','doi.org','www.newadvent.org','whc.unesco.org'])
  for(const [id,s] of Object.entries(romanContextSources)){
    assert.match(id,/^roman-context-[a-z0-9-]+$/)
    assert.ok(s.label.trim())
    assert.equal(s.checked,'2027-01-01')
    assert.equal(s.rights,'link-only')
    assert.ok(['ancient-text','artifact','institutional','scholarship'].includes(s.kind))
    if(s.kind==='ancient-text')assert.ok(s.edition?.trim(),id)
    const url=new URL(s.url)
    assert.equal(url.protocol,'https:');assert.equal(url.username,'');assert.equal(url.password,'');assert.equal(url.port,'')
    assert.ok(hosts.has(url.hostname),s.url)
    assert.ok(!Object.hasOwn(s,'text'))
  }
})
test('All native Scripture ranges resolve exact available rows under each selected edition',()=>{
  let ranges=0,values=0
  for(const c of romanContextCards)for(const r of c.references){
    ranges++
    assert.ok(r.label.trim(),c.id)
    if(r.editionRanges)assert.deepEqual(Object.keys(r.editionRanges).sort(),[...langs].sort(),c.id)
    for(const lang of langs){
      const rr=r.editionRanges?.[lang]||r
      const a=db.get(rr.startId),b=db.get(rr.endId)
      assert.ok(a&&b&&a.ci===b.ci&&a.i<=b.i,c.id+' '+lang+' '+rr.startId)
      assert.ok(b.i-a.i<25,c.id)
      for(let i=a.i;i<=b.i;i++){
        assert.ok(db.rows[i][lang]?.trim(),c.id+' '+lang+' '+db.rows[i].id);values++
        if(!r.editionRanges)assert.equal(mappedID(db.rows[i].id,true),db.rows[i].id,'explicit mapping required: '+c.id)
      }
    }
  }
  assert.equal(ranges,89)
  assert.equal(values,1527)
})
test('Known offsets and combined verses preserve the full semantic range instead of same-number fallback',()=>{
  const tax=byID.get('roman-context-tax-distinctions').references[1]
  assert.deepEqual([tax.startId,tax.endId],['Matt.17.23','Matt.17.26'])
  assert.deepEqual([tax.editionRanges.kjv.startId,tax.editionRanges.kjv.endId],['Matt.17.24','Matt.17.27'])
  assert.match(db.get(tax.startId).drc,/didrachmas/)
  assert.match(db.get(tax.editionRanges.kjv.startId).kjv,/tribute money/)
  assert.match(db.get(tax.endId).drc,/fish/)
  assert.match(db.get(tax.editionRanges.kjv.endId).kjv,/fish/)
  const gal=byID.get('roman-context-galatia').references[2]
  assert.deepEqual([gal.startId,gal.endId],['Acts.14.19','Acts.14.23'])
  assert.deepEqual([gal.editionRanges.kjv.startId,gal.editionRanges.kjv.endId],['Acts.14.20','Acts.14.24'])
  assert.match(db.get(gal.startId).drc,/rose up/)
  assert.match(db.get(gal.editionRanges.kjv.startId).kjv,/rose up/)
  const acts=byID.get('roman-context-ephesus-civic').references[1]
  assert.deepEqual([acts.startId,acts.endId],['Acts.19.35','Acts.19.40'])
  assert.deepEqual([acts.editionRanges.kjv.startId,acts.editionRanges.kjv.endId],['Acts.19.35','Acts.19.41'])
  assert.match(db.get(acts.endId).drc,/dismissed the assembly/)
  assert.match(db.get(acts.editionRanges.kjv.endId).kjv,/dismissed the assembly/)
  assert.equal(db.get('Acts.19.41').drc,null)
})
test('Historical disputes and later examples retain their distinctions and map limits',()=>{
  assert.equal(byID.get('roman-context-quirinius-chronology').confidence,'debated')
  assert.match(byID.get('roman-context-quirinius-chronology').limit,/does not establish/)
  assert.equal(byID.get('roman-context-egyptian-enrollment').confidence,'later-context')
  assert.equal(byID.get('roman-context-egyptian-enrollment').atlasKey,undefined)
  assert.match(byID.get('roman-context-gallio').limit,/neither records Paul’s hearing/)
  assert.equal(byID.get('roman-context-temple-70').confidence,'later-context')
  assert.match(byID.get('roman-context-temple-70').limit,/decades after Jesus/)
  assert.equal(byID.get('roman-context-revelation-date').confidence,'debated')
  assert.ok(byID.get('roman-context-revelation-date').sourceRefs.some(x=>x.id==='roman-context-rev-early'))
})
