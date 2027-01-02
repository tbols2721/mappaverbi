import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {ledgerText} from '../scripts/exodus-intake-audit.mjs'
import {db} from '../scripts/coverage.mjs'
import {verseMeaningManifest,meaningEditions,verseMeaningAt,loadVerseMeaning,validMeaningStatus} from '../src/verseMeaningIndex.js'
const ledger=JSON.parse(ledgerText)
const entries=verseMeaningManifest.filter(m=>m.book==='Exod')
test('Exodus runtime registration exactly matches the independent source ledger and native witness hashes',async()=>{
 const retained=readFileSync(new URL('../docs/exodus-source-native-ledger.json',import.meta.url),'utf8')
 assert.equal(retained,ledgerText)
 assert.equal(createHash('sha256').update(retained).digest('hex'),'7dd18b7c2673452e444fcd4e93732200d68f671583f2d0508656f2e3cfc15ef0')
 assert.equal(entries.length,1213)
 assert.deepEqual(entries.map(x=>[x.id,x.shard,x.refs]),ledger.guides.map(x=>[x.id,x.shard,x.refs]))
 const counts=Object.fromEntries(meaningEditions.map(e=>[e,0])),seen=new Set(),nulls=[]
 for(const [i,x] of entries.entries()){
  assert.ok(validMeaningStatus(x));assert.equal(x.status,'independently-reviewed');assert.equal(x.publication,null)
  await loadVerseMeaning(x)
  for(const e of meaningEditions){
   const ref=x.refs[e],sha=ledger.guides[i].nativeSha256[e]
   if(ref===null){assert.equal(sha,null);nulls.push(x.id+':'+e);continue}
   assert.ok(!seen.has(e+':'+ref));seen.add(e+':'+ref);counts[e]++
   assert.equal(verseMeaningAt(db,ref,e),x)
   assert.equal(createHash('sha256').update(db.get(ref)[e]).digest('hex'),sha,ref+' '+e)
  }
 }
 const rows=db.books.find(b=>b.code==='Exod').chapters.flatMap(c=>c.rows)
 for(const e of meaningEditions)assert.deepEqual(entries.map(x=>x.refs[e]).filter(Boolean).sort(),rows.filter(r=>r[e]).map(r=>r.id).sort())
 assert.deepEqual(counts,{drc:1211,vul:1211,cpdv:1211,kjv:1213,web:1213})
 assert.equal(seen.size,6059)
 assert.deepEqual(nulls,[14,15].flatMap(n=>['drc','vul','cpdv'].map(e=>'exodus40-'+n+':'+e)))
})
test('Exodus chapter40 joined Latin clauses and 2-verse offset remain exact; no synthetic fallback',async()=>{
 for(const e of meaningEditions){
  const latin=['drc','vul','cpdv'].includes(e),id=ref=>verseMeaningAt(db,ref,e)?.id??null
  assert.equal(id('Exod.40.13'),'exodus40-13')
  assert.equal(id('Exod.40.14'),latin?'exodus40-16':'exodus40-14')
  assert.equal(id('Exod.40.15'),latin?'exodus40-17':'exodus40-15')
  assert.equal(id('Exod.40.32'),latin?'exodus40-34':'exodus40-32')
  assert.equal(id('Exod.40.36'),latin?'exodus40-38':'exodus40-36')
  assert.equal(id('Exod.40.38'),latin?null:'exodus40-38')
 }
 const record=(await loadVerseMeaning(verseMeaningAt(db,'Exod.20.15','drc'))).record
 assert.match(record.readings[0].locator,/Hebrew 20:13/)
 assert.match(record.readings[0].body,/kidnapping/)
 assert.equal(verseMeaningAt(db,'Deut.1.1','drc')?.id,'deuteronomy1-1');assert.equal(verseMeaningAt(db,'Josh.1.1','drc'),null)
})
