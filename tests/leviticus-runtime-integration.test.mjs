import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {db} from '../scripts/coverage.mjs'
import {verseMeaningManifest,meaningEditions,verseMeaningAt,loadVerseMeaning,validMeaningStatus} from '../src/verseMeaningIndex.js'
const inv=JSON.parse(readFileSync(new URL('../docs/leviticus-native-inventory.json',import.meta.url)))
const entries=verseMeaningManifest.filter(m=>m.book==='Lev')
test('Leviticus runtime registration matches every reviewed native row fingerprint, not guessed parallel text',async()=>{
 assert.equal(entries.length,859)
 const expected=inv.chapters.flatMap(c=>c.rows.map((r,i)=>({id:'leviticus'+c.chapter+'-'+(i+1),shard:'leviticus'+c.chapter,refs:Object.fromEntries(meaningEditions.map(e=>[e,r.witnesses[e]?.id??null])),witnesses:r.witnesses})))
 assert.deepEqual(entries.map(x=>[x.id,x.shard,x.refs]),expected.map(x=>[x.id,x.shard,x.refs]))
 const counts=Object.fromEntries(meaningEditions.map(e=>[e,0])),seen=new Set(),nulls=[]
 for(const [i,x] of entries.entries()){
  assert.ok(validMeaningStatus(x));assert.equal(x.status,'independently-reviewed');assert.equal(x.publication,null)
  await loadVerseMeaning(x)
  for(const e of meaningEditions){
   const ref=x.refs[e],w=expected[i].witnesses[e]
   if(ref===null){assert.equal(w,null);nulls.push(x.id+':'+e);continue}
   assert.ok(!seen.has(e+':'+ref));seen.add(e+':'+ref);counts[e]++
   assert.equal(verseMeaningAt(db,ref,e),x)
   assert.equal(createHash('sha256').update(db.get(ref)[e]).digest('hex'),w.sha256,ref+' '+e)
  }
 }
 const rows=db.books.find(b=>b.code==='Lev').chapters.flatMap(c=>c.rows)
 for(const e of meaningEditions)assert.deepEqual(entries.map(x=>x.refs[e]).filter(Boolean).sort(),rows.filter(r=>r[e]).map(r=>r.id).sort())
 assert.deepEqual(counts,{drc:858,vul:858,cpdv:858,kjv:859,web:859})
 assert.equal(seen.size,4292);assert.deepEqual(nulls,['leviticus26-46:drc','leviticus26-46:vul','leviticus26-46:cpdv'])
})
test('Leviticus external chapter locator offsets, raw native colophon and different named legal interpretations',async()=>{
 for(const e of meaningEditions){
  const a=verseMeaningAt(db,'Lev.6.1',e);assert.equal(a.id,'leviticus6-1')
  assert.equal((await loadVerseMeaning(a)).record.locator,'Leviticus 5:20 (NABRE; bundled 6:1)')
  const b=verseMeaningAt(db,'Lev.6.8',e);assert.equal((await loadVerseMeaning(b)).record.locator,'Leviticus 6:1 (NABRE; bundled 6:8)')
  const end=verseMeaningAt(db,'Lev.26.46',e)
  assert.equal(end?.id??null,['drc','vul','cpdv'].includes(e)?null:'leviticus26-46')
  assert.equal(verseMeaningAt(db,'Lev.26.45',e)?.id,'leviticus26-45')
 }
 const {record}=await loadVerseMeaning(verseMeaningAt(db,'Lev.24.20','drc'))
 assert.match(record.readings[0].body,/payment rather than actual bodily injury/)
 assert.match(record.limits,/No permission for personal retaliation/)
 assert.equal(verseMeaningAt(db,'Num.1.1','drc')?.id,'numbers1-1');assert.equal(verseMeaningAt(db,'Deut.1.1','drc')?.id,'deuteronomy1-1');assert.equal(verseMeaningAt(db,'Josh.1.1','drc'),null)
})
