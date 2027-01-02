import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {ledgerText} from '../scripts/numbers-full-intake-audit.mjs'
import {db} from '../scripts/coverage.mjs'
import {verseMeaningManifest,meaningEditions,verseMeaningAt,loadVerseMeaning,validMeaningStatus} from '../src/verseMeaningIndex.js'
const ledger=JSON.parse(ledgerText)
const entries=verseMeaningManifest.filter(m=>m.book==='Num')
test('Numbers runtime registration exactly matches the independent ledger and every native fingerprint',async()=>{
 const retained=readFileSync(new URL('../docs/numbers-full-native-ledger.json',import.meta.url),'utf8')
 assert.equal(retained,ledgerText)
 assert.equal(createHash('sha256').update(retained).digest('hex'),'fe322322ccd7ac38a7cf928e4693abc331456d83884508fc749743a2732bc3dd')
 assert.equal(entries.length,1290)
 assert.deepEqual(entries.map(x=>[x.id,x.shard,x.refs]),ledger.rows.map(x=>[x.id,x.shard,x.refs]))
 const counts=Object.fromEntries(meaningEditions.map(e=>[e,0])),seen=new Set(),nulls=[]
 for(const [i,x] of entries.entries()){
  assert.ok(validMeaningStatus(x));assert.equal(x.status,'independently-reviewed');assert.equal(x.publication,null)
  await loadVerseMeaning(x)
  for(const e of meaningEditions){
   const ref=x.refs[e],sha=ledger.rows[i].nativeSha256[e]
   if(ref===null){assert.equal(sha,null);nulls.push(x.id+':'+e);continue}
   assert.ok(!seen.has(e+':'+ref));seen.add(e+':'+ref);counts[e]++
   assert.equal(verseMeaningAt(db,ref,e),x)
   assert.equal(createHash('sha256').update(db.get(ref)[e]).digest('hex'),sha,ref+' '+e)
  }
 }
 const rows=db.books.find(b=>b.code==='Num').chapters.flatMap(c=>c.rows)
 for(const e of meaningEditions)assert.deepEqual(entries.map(x=>x.refs[e]).filter(Boolean).sort(),rows.filter(r=>r[e]).map(r=>r.id).sort())
 assert.deepEqual(counts,{drc:1288,vul:1288,cpdv:1288,kjv:1288,web:1288})
 assert.equal(seen.size,6440);assert.deepEqual(nulls,ledger.explicitUnavailable.map(x=>x.id+':'+x.edition))
})
test('Numbers merged verses, cross-chapter offsets and distinct guide IDs are native, not fallback',async()=>{
 const id=(ref,e)=>verseMeaningAt(db,ref,e)?.id??null
 for(const e of meaningEditions){
  const latin=['drc','vul','cpdv'].includes(e)
  assert.equal(id('Num.11.35',e),latin?null:'numbers11-35')
  assert.equal(id('Num.13.1',e),latin?'numbers13-1':'numbers13-2')
  assert.equal(id('Num.12.16',e),latin?null:'numbers13-1')
  assert.equal(id('Num.20.29',e),latin?'numbers20-29':'numbers20-30')
  assert.equal(id('Num.20.30',e),latin?'numbers20-30':null)
  assert.equal(id('Num.27.4',e),latin?'numbers27-5':'numbers27-4')
  assert.equal(id('Num.27.7',e),latin?'numbers27-8a':'numbers27-7')
  assert.equal(id('Num.30.1',e),latin?'numbers30-1':'numbers30-2')
  assert.equal(id('Num.29.40',e),latin?null:'numbers30-1')
 }
 assert.equal(id('Num.27.8a','drc'),null)
 assert.match((await loadVerseMeaning(verseMeaningAt(db,'Num.27.7','drc'))).record.summary,/following instruction/)
 assert.match((await loadVerseMeaning(verseMeaningAt(db,'Num.10.29','kjv'))).record.readings[1].body,/cannot be resolved with certainty/)
 assert.equal(id('Deut.1.1','drc'),'deuteronomy1-1');assert.equal(id('Josh.1.1','drc'),null)
})
