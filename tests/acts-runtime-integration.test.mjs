import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {gunzipSync} from 'node:zlib'
import {db} from '../scripts/coverage.mjs'
import {verseMeaningManifest,meaningEditions,verseMeaningAt,loadVerseMeaning,validMeaningStatus} from '../src/verseMeaningIndex.js'
const witness=JSON.parse(readFileSync(new URL('../docs/acts-runtime-witness.json',import.meta.url),'utf8'))
const raw=Array.from({length:28},(_,i)=>JSON.parse(readFileSync(new URL('../docs/acts'+(i+1)+'-anchors.json',import.meta.url),'utf8'))).flat()
const entries=verseMeaningManifest.filter(m=>m.book==='Acts')
const rawBook=JSON.parse(gunzipSync(readFileSync(new URL('../public/text/12.gz',import.meta.url)))).find(b=>b.code==='Acts')
test('Acts runtime matches the exact independent intake crosswalk and native text hashes',async()=>{
 assert.equal(entries.length,1008)
 assert.equal(witness.source,'c7da8bfd8cbe8ba4c3784b53feae306eaee21fed')
 assert.deepEqual(entries.map(x=>[x.id,x.shard,x.refs]),raw.map(x=>[x.id,x.shard,x.refs]))
 assert.deepEqual(entries.map(x=>[x.id,x.refs]),witness.rows.map(x=>[x.id,x.refs]))
 const counts=Object.fromEntries(meaningEditions.map(e=>[e,0])),seen=new Set(),nulls=[]
 for(const [i,x] of entries.entries()){
  assert.ok(validMeaningStatus(x))
  assert.equal(x.status,'independently-reviewed');assert.equal(x.publication,null)
  assert.equal(x.checked,raw[i].checked)
  await loadVerseMeaning(x)
  for(const e of meaningEditions){
   const ref=x.refs[e],expected=witness.rows[i].witnessSHA256[e]
   if(ref===null){assert.equal(expected,null);nulls.push(x.id+':'+e);continue}
   assert.ok(!seen.has(e+':'+ref));seen.add(e+':'+ref);counts[e]++
   assert.equal(verseMeaningAt(db,ref,e),x)
   const [,c,v]=ref.split('.')
   const original=rawBook.chapters[Number(c)-1][Number(v)-1][meaningEditions.indexOf(e)]
   assert.equal(createHash('sha256').update(original).digest('hex'),expected)
   // Existing scripture.js has precisely two DRC typographical corrections.
   // Keep raw intake hashes and verify the actual displayed text separately.
   const displayed=e==='drc'&&ref==='Acts.2.21'?original.replace('it shalt come','it shall come'):
    e==='drc'&&ref==='Acts.2.29'?original.replace('present say','present day'):original
   assert.equal(db.get(ref)[e],displayed,ref+' '+e)
  }
 }
 const rows=db.books.find(b=>b.code==='Acts').chapters.flatMap(c=>c.rows)
 for(const e of meaningEditions)assert.deepEqual(entries.map(x=>x.refs[e]).filter(Boolean).sort(),rows.filter(r=>r[e]).map(r=>r.id).sort())
 assert.deepEqual(counts,{drc:1004,vul:1004,cpdv:1004,kjv:1007,web:1004})
 assert.equal(seen.size,5023);assert.equal(nulls.length,17)
})
test('Acts exact split/merged guides and unavailable verses cannot become adjacent or other-edition evidence',async()=>{
 const id=(ref,e)=>verseMeaningAt(db,ref,e)?.id??null
 for(const e of meaningEditions){
  const latin=['drc','vul','cpdv'].includes(e),healing=['drc','cpdv'].includes(e)
  assert.equal(id('Acts.7.56',e),latin?'acts7-57':'acts7-56')
  assert.equal(id('Acts.8.8',e),healing?'acts8-7-heal':'acts8-8')
  assert.equal(id('Acts.14.7',e),latin?'acts14-8':'acts14-7')
  assert.equal(id('Acts.19.41',e),latin?null:'acts19-41')
  for(const ref of ['Acts.8.37','Acts.15.34','Acts.24.7'])assert.equal(id(ref,e),e==='web'?null:ref.toLowerCase().replace('.','').replace('.','-'))
 }
 assert.match((await loadVerseMeaning(verseMeaningAt(db,'Acts.8.8','drc'))).record.limits,/not clinical evidence/)
 assert.match((await loadVerseMeaning(verseMeaningAt(db,'Acts.8.8','kjv'))).record.summary,/joy/)
 assert.equal(id('Rom.1.1','drc'),null);assert.equal(id('Acts.8.8','unknown'),null)
})
