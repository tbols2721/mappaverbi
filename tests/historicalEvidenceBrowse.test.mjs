import assert from 'node:assert/strict'
import {test} from 'node:test'
import {spawnSync} from 'node:child_process'
import {history,renderHistory} from '../cli/history.mjs'
import {findHistoricalEvidence,historicalEvidenceById} from '../src/historicalEvidenceBrowse.js'
import {historicalEvidenceCards as cards,historicalEvidenceCategories as categories,historicalEvidenceSources as sources} from '../src/historicalEvidenceData.js'
import {ReaderError,loadCorpus} from '../cli/reader.mjs'
import {versions} from '../src/scripture.js'
import {layers} from '../src/places.js'

test('Offline literal historical evidence filtering is bounded and consistent',()=>{
  assert.deepEqual(findHistoricalEvidence(),cards)
  for(const key of Object.keys(categories))assert.deepEqual(findHistoricalEvidence(key),cards.filter(c=>c.category===key))
  assert.deepEqual(findHistoricalEvidence('constructor'),[])
  assert.deepEqual(findHistoricalEvidence('all','x'.repeat(121)),[])
  assert.deepEqual(findHistoricalEvidence('all','[('),[])
  assert.ok(findHistoricalEvidence('external-witness','josephus james').some(c=>c.id==='josephus-james'))
  assert.ok(findHistoricalEvidence('disputed-artifact','nazareth').some(c=>c.id==='nazareth-inscription'))
  assert.equal(historicalEvidenceById('josephus-james').id,'josephus-james')
  assert.equal(historicalEvidenceById('__proto__'),undefined)
  assert.equal(historicalEvidenceById('x'.repeat(81)),undefined)
  const atlas=new Set(Object.values(layers).flatMap(row=>row[1]))
  for(const card of cards)for(const place of card.atlasPlaces)assert.ok(atlas.has(place),place)
})
test('History CLI returns local list, category search and detailed evidence with unchanged source IDs',()=>{
  const all=history('list')
  assert.equal(all.kind,'history-list')
  assert.equal(all.cards.length,cards.length)
  const selected=history('list disputed-artifact','kjv')
  assert.ok(selected.cards.length>0&&selected.cards.every(c=>c.category==='disputed-artifact'))
  assert.ok(history('search Pilate').cards.some(c=>c.id==='pilate-stone'))
  const detail=history('josephus-james','kjv')
  assert.equal(detail.kind,'history-card')
  assert.equal(detail.edition,'kjv')
  assert.ok(detail.sources.some(s=>s.url===sources['josephus-20'].url))
  assert.ok(detail.references.some(r=>r.id==='Gal.1.19'&&r.available&&r.reader_reference))
  assert.ok(detail.atlas_places.includes('Jerusalem'))
  assert.match(renderHistory(detail),/Limits and uncertainty/)
  assert.match(renderHistory(detail),/Sources \(links only\)/)
  assert.match(renderHistory(all),/historical evidence catalogue/i)
  for(const input of ['list constructor','list a b','search','search '+'x'.repeat(121),'anything-invalid','a\u001b','x'.repeat(513),'__proto__'])assert.throws(()=>history(input),ReaderError)
})


test('Actual terminal entrypoint supports history list, detail and strict invalid input',()=>{
  const run=(...args)=>spawnSync(process.execPath,['cli/mappaverbi.mjs',...args],{encoding:'utf8',timeout:15000})
  const list=run('--json','history','list','disputed-artifact')
  assert.equal(list.status,0,list.stderr)
  assert.equal(JSON.parse(list.stdout).kind,'history-list')
  assert.equal(JSON.parse(list.stdout).cards.length,cards.filter(c=>c.category==='disputed-artifact').length)
  const detail=run('--json','--edition','kjv','history','josephus-james')
  assert.equal(detail.status,0,detail.stderr)
  assert.equal(JSON.parse(detail.stdout).edition,'kjv')
  assert.equal(JSON.parse(detail.stdout).id,'josephus-james')
  const invalid=run('history','constructor')
  assert.notEqual(invalid.status,0)
  assert.equal(invalid.stdout,'')
  assert.match(invalid.stderr,/Historical evidence card not found/)
})


test('All historical reference IDs retain exact verse identity in every available edition',()=>{
  const db=loadCorpus()
  for(const card of cards)for(const id of card.references){
    const row=db.get(id)
    assert.ok(row?.drc,card.id+' '+id)
    for(const edition of Object.keys(versions)){
      if(!row[edition])continue
      assert.equal(db.parallel(row,'drc',edition)?.id,id,card.id+' '+id+' '+edition)
      assert.equal(db.parallel(row,edition,'drc')?.id,id,card.id+' '+id+' '+edition)
    }
  }
})
