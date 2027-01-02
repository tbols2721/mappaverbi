import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {db} from '../scripts/coverage.mjs'
import {verseMeaningManifest,meaningEditions,verseMeaningAt,loadVerseMeaning,validMeaningStatus} from '../src/verseMeaningIndex.js'
const raw=readFileSync(new URL('../docs/deuteronomy-native-inventory.json',import.meta.url))
const ledger=JSON.parse(raw),rows=ledger.chapters.flatMap(c=>c.rows)
const entries=verseMeaningManifest.filter(m=>m.book==='Deut')
test('Deuteronomy runtime registration preserves all native witness hashes and exact independent inventory rows',async()=>{
 assert.equal(createHash('sha256').update(raw).digest('hex'),'8e82e4a04d1722d2d0846170e0354c75c3712552e7cd04f030132ced573daceb')
 assert.equal(entries.length,959);assert.equal(rows.length,959)
 const counts=Object.fromEntries(meaningEditions.map(e=>[e,0])),seen=new Set()
 for(const [i,x] of entries.entries()){
  const ref=rows[i].native,[,chapter,verse]=ref.split('.')
  assert.equal(x.id,'deuteronomy'+chapter+'-'+verse);assert.equal(x.shard,'deuteronomy'+chapter)
  assert.ok(validMeaningStatus(x));assert.equal(x.status,'independently-reviewed');assert.equal(x.publication,null)
  await loadVerseMeaning(x)
  for(const e of meaningEditions){
   const witness=rows[i].witnesses[e]
   assert.equal(x.refs[e],witness.ref);assert.equal(witness.ref,ref)
   assert.ok(!seen.has(e+':'+ref));seen.add(e+':'+ref);counts[e]++
   assert.equal(verseMeaningAt(db,ref,e),x)
   assert.equal(createHash('sha256').update(db.get(ref)[e]).digest('hex'),witness.sha256,ref+' '+e)
  }
 }
 const native=db.books.find(b=>b.code==='Deut').chapters.flatMap(c=>c.rows)
 for(const e of meaningEditions)assert.deepEqual(entries.map(x=>x.refs[e]).sort(),native.filter(r=>r[e]).map(r=>r.id).sort())
 assert.deepEqual(counts,{drc:959,vul:959,cpdv:959,kjv:959,web:959});assert.equal(seen.size,4795)
})
test('External source grouping and chapter offsets are not app mappings',async()=>{
 for(const e of meaningEditions){
  for(const [c,n] of [[5,17],[5,18],[5,19],[5,20],[12,32],[13,1],[22,30],[23,1],[28,68],[29,1],[29,2],[29,3],[34,12]]){
   const entry=verseMeaningAt(db,'Deut.'+c+'.'+n,e);assert.equal(entry?.id,'deuteronomy'+c+'-'+n)
   assert.equal((await loadVerseMeaning(entry)).record.locator,'Deuteronomy '+c+':'+n)
  }
  assert.equal(verseMeaningAt(db,'Deut.28.69',e),null)
 }
 const rec=async ref=>(await loadVerseMeaning(verseMeaningAt(db,ref,'drc'))).record
 assert.match((await rec('Deut.5.17')).summary,/DRC\/KJV.*CPDV\/WEB/)
 assert.match((await rec('Deut.12.32')).summary,/13:1 in the Hebrew numbering/)
 assert.match((await rec('Deut.22.30')).summary,/Hebrew\/Rashi and NABRE23:1/)
 assert.match((await rec('Deut.29.1')).summary,/28:69/)
 assert.match((await rec('Deut.29.2')).phrases[0][1],/Hebrew\/NABRE29:1/)
 assert.equal(verseMeaningAt(db,'Josh.1.1','drc'),null)
})
