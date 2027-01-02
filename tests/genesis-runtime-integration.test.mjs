import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {db} from '../scripts/coverage.mjs'
import {verseMeaningManifest,meaningEditions,verseMeaningAt,loadVerseMeaning,validMeaningStatus} from '../src/verseMeaningIndex.js'
const anchorsRaw=readFileSync(new URL('../docs/genesis-anchors.json',import.meta.url))
const coverageRaw=readFileSync(new URL('../docs/genesis-coverage.json',import.meta.url))
const anchors=JSON.parse(anchorsRaw),coverage=JSON.parse(coverageRaw)
const entries=verseMeaningManifest.filter(m=>m.book==='Gen'),sha=b=>createHash('sha256').update(b).digest('hex')
test('Genesis runtime registration exactly matches independent anchor ledger and native edition text fingerprints',async()=>{
 assert.equal(sha(anchorsRaw),'f7c630f3f8736c434e49ead10ae7b7bab74c4a7ee069f9d4f1319951c4478779')
 assert.equal(sha(coverageRaw),'cbbd1e513b40f19632f3c8013897490226264bb5494806047477a50e0a1a50eb')
 assert.equal(entries.length,1533)
 assert.deepEqual(entries.map(x=>[x.id,x.shard,x.refs]),anchors.map(x=>[x.id,x.shard,x.refs]))
 const counts=Object.fromEntries(meaningEditions.map(e=>[e,0])),seen=new Set(),nulls=[]
 for(const x of entries){
  assert.ok(validMeaningStatus(x));assert.equal(x.status,'independently-reviewed');assert.equal(x.publication,null)
  await loadVerseMeaning(x)
  for(const e of meaningEditions){
   const ref=x.refs[e]
   if(ref===null){nulls.push({id:x.id,edition:e});continue}
   assert.ok(!seen.has(e+':'+ref));seen.add(e+':'+ref);counts[e]++
   assert.equal(verseMeaningAt(db,ref,e),x);assert.ok(db.get(ref)[e])
  }
 }
 const rows=db.books.find(b=>b.code==='Gen').chapters.flatMap(c=>c.rows)
 for(const e of meaningEditions){
  const native=rows.filter(r=>r[e])
  assert.deepEqual(entries.map(x=>x.refs[e]).filter(Boolean).sort(),native.map(r=>r.id).sort())
  assert.equal(sha(JSON.stringify(native.map(r=>[r.id,r[e]]))),coverage.editionTextSha256[e])
 }
 assert.deepEqual(counts,{drc:1530,vul:1530,cpdv:1530,kjv:1533,web:1533})
 assert.equal(seen.size,7656);assert.deepEqual(nulls,coverage.nullSlots)
})
test('Genesis combined and repeated clauses, chapter offsets and source readings retain actual native identities',async()=>{
 for(const e of meaningEditions){
  const latin=['drc','vul','cpdv'].includes(e),id=ref=>verseMeaningAt(db,ref,e)?.id??null
  assert.equal(id('Gen.5.31'),'genesis5-31');assert.equal(id('Gen.5.32'),latin?null:'genesis5-32')
  assert.equal(id('Gen.49.32'),latin?'genesis49-33':'genesis49-32')
  assert.equal(id('Gen.49.33'),latin?null:'genesis49-33')
  assert.equal(id('Gen.50.22'),'genesis50-22')
  assert.equal(id('Gen.50.23'),latin?'genesis50-24':'genesis50-23')
  assert.equal(id('Gen.50.24'),latin?'genesis50-25':'genesis50-24')
  assert.equal(id('Gen.50.25'),latin?'genesis50-26':'genesis50-25')
  assert.equal(id('Gen.50.26'),latin?null:'genesis50-26')
 }
 const {record,sources}=await loadVerseMeaning(verseMeaningAt(db,'Gen.3.15','drc'))
 assert.match(record.summary,/final pronouns differ significantly/)
 assert.ok(record.readings.some(x=>x.sourceId==='rashi-genesis3'))
 assert.ok(record.readings.some(x=>x.sourceId==='ccc-fall-genesis3'))
 assert.ok(record.readings.some(x=>x.sourceId==='calvin-genesis3'))
 for(const reading of record.readings)assert.ok(sources[reading.sourceId]?.url)
 assert.equal(verseMeaningAt(db,'Josh.1.1','drc'),null)
})
