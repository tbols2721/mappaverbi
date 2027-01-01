import {test} from 'node:test'
import assert from 'node:assert/strict'
import {loadCorpus} from '../cli/reader.mjs'
import {versions} from '../src/scripture.js'
import {places as oldPlaces} from '../src/places.js'
import {romanMapPeriods,romanMapPlaces,romanMapRegions,romanMapWaypoints,
  romanMapSources,romanMapConfidenceLabels} from '../src/atlasRomanData.js'

const periods = new Set(romanMapPeriods.map(p=>p.id))
const places = new Map(romanMapPlaces.map(p=>[p.id,p]))
const corpus = loadCorpus()
const all = [...romanMapPeriods,...romanMapPlaces,...romanMapRegions,...romanMapWaypoints]

test('Roman contexts use three bounded periods, unique stable IDs and explicit latitude/longitude',()=>{
  assert.deepEqual([...periods],['herodian','tiberian','pauline'])
  assert.equal(romanMapPlaces.length,30)
  assert.equal(romanMapRegions.length,15)
  assert.equal(new Set(all.map(p=>p.id)).size,all.length)
  assert.equal(new Set(romanMapPlaces.map(p=>p.pleiadesId)).size,30)
  for(const p of all)assert.match(p.id,/^[a-z][a-z0-9-]+$/)
  for(const p of [...romanMapPlaces,...romanMapRegions]){
    assert.ok(Number.isFinite(p.lat)&&p.lat>=25&&p.lat<=58)
    assert.ok(Number.isFinite(p.lon)&&p.lon>=-12&&p.lon<=50)
    assert.ok(p.periodIds.length&&p.periodIds.every(id=>periods.has(id)))
    assert.ok(p.detail.trim())
  }
  for(const p of romanMapPlaces){
    if(p.atlasKey!==null)assert.ok(Object.hasOwn(oldPlaces,p.atlasKey),p.id)
    assert.match(p.pleiadesId,/^\d+$/)
    assert.ok(Object.hasOwn(romanMapConfidenceLabels,p.confidence))
    assert.ok(['precise','rough'].includes(p.gazetteerPrecision))
    assert.ok(p.verseIds.length)
    // The legacy Atlas point is not mutated by adding this distinct view.
    if(p.id==='lystra')assert.notEqual(p.lon,oldPlaces.Lystra[0])
  }
})
test('Location evidence is precise about source metadata, including undated and rough records',()=>{
  for(const p of romanMapPlaces){
    const pinned=romanMapSources['roman-pleiades-'+p.pleiadesId]
    assert.ok(p.sourceIds.includes('roman-pleiades-'+p.pleiadesId))
    assert.equal(pinned.kind,'gazetteer')
    if(p.coordinateKind==='location-point'){
      assert.ok(typeof p.locationId==='string'&&p.locationId.length)
      assert.equal(p.associationCertainty,'certain')
      assert.ok(p.locationPeriod.every(Number.isInteger))
      assert.ok(p.sourceAccuracyRadiusMeters>=0)
      if(p.id==='fair-havens'){
        assert.equal(p.confidence,'modern-reference')
        assert.deepEqual(p.locationPeriod,[1700,2100])
      }else{
        assert.equal(p.confidence,'dated-representative')
        assert.ok(p.locationPeriod[0]<70&&p.locationPeriod[1]>0)
      }
    }else{
      assert.equal(p.coordinateKind,'representative-point')
      assert.equal(p.locationId,null)
      assert.equal(p.locationPeriod,null)
      assert.equal(p.associationCertainty,null)
      assert.equal(p.sourceAccuracyRadiusMeters,null)
      assert.ok(['gazetteer-representative','regional-representative'].includes(p.confidence))
    }
  }
  // Exact immutable pinned geographic records and distinct place identities.
  assert.deepEqual([places.get('jerusalem').lon,places.get('jerusalem').lat],[35.234156,31.776679])
  assert.deepEqual([places.get('lystra').lon,places.get('lystra').lat],[32.344448,37.589178])
  assert.deepEqual([places.get('caesarea-maritima').pleiadesId,places.get('caesarea-philippi').pleiadesId],['678401','678324'])
  assert.deepEqual([places.get('antioch-syria').pleiadesId,places.get('antioch-pisidia').pleiadesId],['658381','609307'])
  assert.match(places.get('malta').detail,/not the location of a shipwreck/)
  assert.match(places.get('myra').detail,/Douay–Rheims reads Lystra/)
})
test('All references resolve in each of five bundled editions; no fallback or coordinate claims for a verse',()=>{
  let checked=0
  for(const p of [...romanMapPlaces,...romanMapWaypoints]){
    assert.equal(new Set(p.verseIds).size,p.verseIds.length)
    for(const id of p.verseIds){
      const row=corpus.get(id)
      assert.ok(row,id)
      for(const code of Object.keys(versions)){assert.ok(typeof row[code]==='string'&&row[code].trim(),id+' '+code);checked++}
    }
  }
  assert.equal(checked,320)
})
test('Every source is cited, has an HTTPS link and preserves separately licensed gazetteer metadata',()=>{
  const used=new Set()
  for(const entry of all){
    assert.ok(entry.sourceIds.length)
    assert.equal(entry.sourceIds.length,new Set(entry.sourceIds).size)
    for(const id of entry.sourceIds){assert.ok(Object.hasOwn(romanMapSources,id),id);used.add(id)}
  }
  assert.equal(Object.keys(romanMapSources).length,59)
  assert.deepEqual([...used].sort(),Object.keys(romanMapSources).sort())
  for(const [id,src] of Object.entries(romanMapSources)){
    assert.match(id,/^roman-[a-z0-9-]+$/)
    assert.ok(src.label.trim())
    const url=new URL(src.url)
    assert.equal(url.protocol,'https:')
    assert.equal(url.username,'');assert.equal(url.password,'');assert.equal(url.port,'')
    if(src.kind==='gazetteer'){
      assert.equal(url.hostname,'pleiades.stoa.org')
      assert.equal(src.license,'CC BY 3.0')
      assert.equal(src.licenseUrl,'https://creativecommons.org/licenses/by/3.0/')
      assert.ok(src.creators.length&&src.creators.every(name=>typeof name==='string'&&name.trim()))
      assert.match(src.archiveUrl,/^https:\/\/github\.com\/isawnyu\/pleiades\.datasets\/blob\/b6a6790f71c45e4a4ef60fce296c506f28f458bf\/data\/json\//)
      assert.match(src.archiveSha256,/^[0-9a-f]{64}$/)
    }else{
      assert.ok(['bible.usccb.org','penelope.uchicago.edu','whc.unesco.org'].includes(url.hostname))
      assert.equal(src.license,'link-only')
    }
  }
})
test('Journeys are selected textually named waypoint lists, not lines or reconstructed tracks',()=>{
  assert.equal(romanMapWaypoints.length,3)
  for(const j of romanMapWaypoints){
    assert.ok(periods.has(j.periodId))
    assert.equal(j.stops.length,new Set(j.stops).size)
    assert.ok(j.stops.every(id=>places.get(id)?.periodIds.includes(j.periodId)))
    assert.match(j.detail,/No |not proof/)
    assert.equal(Object.hasOwn(j,'geometry'),false)
    assert.equal(Object.hasOwn(j,'path'),false)
  }
  assert.deepEqual(romanMapWaypoints.find(j=>j.id==='rome-voyage-selection').stops,
    ['caesarea-maritima','sidon','myra','fair-havens','malta','syracuse','rhegium','puteoli','rome'])
  for(const region of romanMapRegions){assert.equal(Object.hasOwn(region,'geometry'),false);assert.match(region.detail,/not|No |neither|rather than|schematic|orientation/i)}
})
