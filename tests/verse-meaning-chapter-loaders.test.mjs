import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {db} from '../scripts/coverage.mjs'
import {verseMeaningManifest,meaningEditions,verseMeaningAt,loadVerseMeaning} from '../src/verseMeaningIndex.js'
const groups=[['acts','Acts',28],['leviticus','Lev',27],['numbers','Num',36],['exodus','Exod',40],['deuteronomy','Deut',34],['genesis','Gen',50]]
test('All 215 independent explicit lazy import targets preserve shard/key order and exact runtime source identity',async()=>{
 const source=readFileSync(new URL('../src/verseMeaningIndex.js',import.meta.url),'utf8')
 const matches=[...source.matchAll(/\.\.\.chapterLoaders\('([a-z]+)',\[([\s\S]*?)\n \]\)/g)]
 assert.deepEqual(matches.map(m=>m[1]),groups.map(g=>g[0]))
 let distinct=0
 for(const [prefix,book,length] of groups){
  const block=matches.find(m=>m[1]===prefix)[2]
  const targets=[...block.matchAll(/\(\)=>import\('\.\/verseMeaning\/([a-z]+[0-9]+)\.js'\)/g)].map(m=>m[1])
  const expected=Array.from({length},(_,i)=>prefix+(i+1))
  assert.deepEqual(targets,expected,'exact '+prefix+' lazy target order')
  assert.equal(block.replace(/\(\)=>import\('\.\/verseMeaning\/[a-z]+[0-9]+\.js'\)/g,'').replace(/[\s,]/g,''),'','only lazy import functions')
  for(const shard of expected){
   distinct++
   const independent=await import(new URL('../src/verseMeaning/'+shard+'.js',import.meta.url))
   const entries=verseMeaningManifest.filter(m=>m.book===book&&m.shard===shard)
   assert.deepEqual(entries.map(m=>m.id).sort(),Object.keys(independent.records).sort())
   assert.ok(entries.length>0)
   for(const entry of entries){
    const loaded=await loadVerseMeaning(entry)
    assert.equal(loaded.record,independent.records[entry.id],entry.id)
    assert.equal(loaded.sources,independent.sources,entry.id)
    for(const e of meaningEditions)if(entry.refs[e]!==null){
     assert.ok(db.get(entry.refs[e])[e])
     assert.equal(verseMeaningAt(db,entry.refs[e],e),entry)
    }
   }
  }
 }
 assert.equal(distinct,215)
})
