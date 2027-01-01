import {test} from 'node:test'
import assert from 'node:assert/strict'
import fathers from '../src/fathers.js'
import {fatherStudies,fatherStudySources} from '../src/fatherStudies.js'
import {places} from '../src/places.js'
import {loadCorpus} from '../cli/reader.mjs'
import {versions} from '../src/scripture.js'

const groups=['chronology','writings','themes','places','scripture','imperial','reception']
const corpus=loadCorpus()
test('Every curated Father has a substantive structured study with stable unique IDs',()=>{
  assert.deepEqual(Object.keys(fatherStudies).sort(),fathers.map(f=>f.id).sort())
  assert.equal(fathers.length,20)
  const ids=new Set(),used=new Set()
  for(const [id,study] of Object.entries(fatherStudies)){
    assert.ok(study.summary.length>120,id)
    assert.ok(study.summarySourceIds.length,id)
    assert.deepEqual(study.summarySourceIds,[...new Set([...study.chronology,...study.writings,...study.themes].flatMap(x=>x.sourceIds))])
    assert.ok(study.chronology.length>=3,id)
    assert.ok(study.writings.length>=2,id)
    assert.ok(study.themes.length>=2,id)
    assert.ok(study.places.length>=1,id)
    assert.ok(study.scripture.length>=2,id)
    for(const key of groups){
      assert.ok(Array.isArray(study[key])&&study[key].length,id+' '+key)
      for(const entry of study[key]){
        assert.match(entry.id,/^[a-z0-9-]+$/)
        assert.ok(entry.id.startsWith(id+'-'))
        assert.ok(!ids.has(entry.id),entry.id);ids.add(entry.id)
        assert.ok(entry.sourceIds.length&&new Set(entry.sourceIds).size===entry.sourceIds.length,entry.id)
        for(const source of entry.sourceIds){assert.ok(Object.hasOwn(fatherStudySources,source),source);used.add(source)}
        assert.ok((entry.body??entry.detail)?.trim(),entry.id)
      }
    }
  }
  assert.equal(ids.size,320)
  assert.deepEqual([...used].sort(),Object.keys(fatherStudySources).sort())
})
test('Ignatius preserves seven distinct letters, not later spurious collections or assembled text',()=>{
  const writings=fatherStudies.ignatius.writings
  const recipients=['Ephesus','Magnesia','Tralles','Rome','Philadelphia','Smyrna','Polycarp']
  const pages=['0104','0105','0106','0107','0108','0109','0110']
  const names=['ephesians','magnesians','trallians','romans','philadelphians','smyrnaeans','polycarp']
  assert.equal(writings.length,7)
  writings.forEach((w,i)=>{
    assert.equal(w.id,'ignatius-work-'+names[i])
    assert.ok(w.recipient.includes(recipients[i]))
    assert.equal(fatherStudySources[w.sourceIds[0]].url,'https://www.newadvent.org/fathers/'+pages[i]+'.htm')
    assert.equal(w.documentKey,'father-ignatius-epistle-'+names[i])
    // Provisional join key, not a declaration of bundled text.
    assert.equal(Object.hasOwn(w,'documentId'),false)
    assert.equal(Object.hasOwn(w,'text'),false)
  })
  assert.match(fatherStudies.ignatius.reception[0].body,/Middle Recension/)
  assert.match(fatherStudies.ignatius.reception[0].body,/debated/)
  const named=fatherStudies.ignatius.places
  for(const name of ['Ephesus','Magnesia on the Maeander','Tralles'])assert.equal(named.find(p=>p.name===name).relation,'recipient only')
  assert.equal(named.find(p=>p.name==='Neapolis').relation,'intended destination')
  assert.match(named.find(p=>p.name==='Rome').relation,/later testimony/)
})
test('All dates, source classes and place links preserve scope and honest missing-map states',()=>{
  const kinds=new Set(['textual-witness','historical-context','later-testimony','disputed'])
  for(const [id,study] of Object.entries(fatherStudies)){
    for(const event of study.chronology){
      assert.ok(event.date.trim()&&event.title.trim())
      assert.ok(kinds.has(event.confidence),event.id)
    }
    for(const loc of study.places){
      assert.ok(loc.name.trim()&&loc.relation.trim())
      if(loc.atlasKey!==null)assert.ok(Object.hasOwn(places,loc.atlasKey),id+' '+loc.atlasKey)
      assert.equal(Object.hasOwn(loc,'geometry'),false)
    }
    for(const w of study.writings)assert.ok(w.title.trim()&&w.recipient.trim()&&w.locator.trim()&&w.question.endsWith('?'),w.id)
    for(const t of study.themes)assert.ok(t.title.trim()&&t.question.endsWith('?'),t.id)
  }
})
test('Every Scripture relation explicitly identifies an allusion or editorial comparison and resolves in each edition',()=>{
  let checked=0
  for(const study of Object.values(fatherStudies))for(const ref of study.scripture){
    assert.ok(['explicit-allusion','editorial-comparison'].includes(ref.relation),ref.id)
    assert.ok(ref.verseIds.length&&new Set(ref.verseIds).size===ref.verseIds.length)
    for(const id of ref.verseIds){
      assert.ok(corpus.get(id),id)
      for(const v of Object.keys(versions)){
        assert.ok(corpus.get(id)[v]?.trim(),id+' '+v)
        checked++
      }
    }
  }
  assert.equal(checked,350)
})
test('Sources are safe HTTPS links, dated and classified rather than copied documents',()=>{
  const hosts=['www.newadvent.org','sourcebooks.web.fordham.edu','doi.org','www.cambridge.org',
    'www.vatican.va','www.crossroadsinitiative.com','www.gutenberg.org','scholar.csl.edu',
    'digitalcommons.stmarys-ca.edu','academic.oup.com']
  const kinds=['primary-text','church-reception','scholarly-study']
  for(const [id,source] of Object.entries(fatherStudySources)){
    assert.match(id,/^[a-z0-9-]+$/)
    assert.ok(source.label.trim())
    assert.equal(source.checked,'2027-01-01')
    assert.ok(kinds.includes(source.kind))
    const parsed=new URL(source.url)
    assert.equal(parsed.protocol,'https:')
    assert.ok(hosts.includes(parsed.hostname),source.url)
    assert.equal(parsed.username,'');assert.equal(parsed.password,'');assert.equal(parsed.port,'')
    assert.equal(Object.hasOwn(source,'text'),false)
  }
  assert.equal(Object.keys(fatherStudySources).length,111)
})
