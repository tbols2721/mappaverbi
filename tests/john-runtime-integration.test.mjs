import test from 'node:test'
import assert from 'node:assert/strict'
import {loadCorpus} from '../cli/reader.mjs'
import {verseMeaningManifest,meaningEditions,verseMeaningAt,loadVerseMeaning} from '../src/verseMeaningIndex.js'
const db=loadCorpus()
test('John runtime manifest matches independently reviewed explicit source anchors and exact full native union',async()=>{
 const entries=verseMeaningManifest.filter(x=>x.book==='John'),byId=new Map(entries.map(e=>[e.id,e]))
 const expected=new Set(),actual=new Set(),nulls=[]
 for(let c=1;c<=21;c++){
  const {records,sources,nativeAnchors}=await import('../src/verseMeaning/john'+c+'.js')
  for(const [id,record] of Object.entries(records)){
   const entry=byId.get(id)
   assert.ok(entry,id);assert.equal(entry.status,'independently-reviewed')
   assert.equal(entry.reviewed.artifact,'d9f8ca61ec984cc65ea59d660fbd8aef32e2db9b')
   assert.equal(entry.publication,null);assert.equal(entry.shard,'john'+c)
   const refs=nativeAnchors?nativeAnchors[id]:Object.fromEntries(meaningEditions.map(e=>[e,'John.'+c+'.'+id.split('-')[1]]))
   assert.deepEqual(entry.refs,refs)
   const loaded=await loadVerseMeaning(entry)
   assert.equal(loaded.record,record);assert.equal(loaded.sources,sources)
   for(const e of meaningEditions){
    const ref=refs[e]
    if(ref===null){nulls.push(id+':'+e);continue}
    assert.equal(verseMeaningAt(db,ref,e),entry)
    assert.ok(!expected.has(e+':'+ref));expected.add(e+':'+ref)
   }
  }
 }
 for(const row of db.rows)if(row.id.startsWith('John.'))for(const e of meaningEditions)if(row[e])actual.add(e+':'+row.id)
 assert.equal(entries.length,880);assert.equal(expected.size,4396);assert.deepEqual(expected,actual)
 assert.deepEqual(nulls,['john6-52:kjv','john6-52:web','john11-57:drc','john11-57:vul'])
 for(const e of meaningEditions){
  const latin=['drc','vul','cpdv'].includes(e)
  assert.equal(verseMeaningAt(db,'John.6.51',e)?.id,'john6-51')
  assert.equal(verseMeaningAt(db,'John.6.52',e)?.id,latin?'john6-52':'john6-53')
  assert.equal(verseMeaningAt(db,'John.6.72',e)?.id??null,latin?'john6-72':null)
  assert.equal(verseMeaningAt(db,'John.11.56',e)?.id,'john11-56')
  assert.equal(verseMeaningAt(db,'John.11.57',e)?.id??null,['drc','vul'].includes(e)?null:'john11-57')
 }
})
