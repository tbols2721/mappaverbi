import assert from 'node:assert/strict'
import {test} from 'node:test'
import {history,renderHistory} from '../cli/history.mjs'
import {findHistoricalEvidence,historicalEvidenceById} from '../src/historicalEvidenceBrowse.js'
import {historicalEvidenceCards as cards,historicalEvidenceCategories as categories,historicalEvidenceSources as sources} from '../src/historicalEvidenceData.js'
import {ReaderError} from '../cli/reader.mjs'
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
