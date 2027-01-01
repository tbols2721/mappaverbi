import assert from 'node:assert/strict'
import test from 'node:test'
import {loadCorpus} from '../cli/reader.mjs'
import {loadMeaningPilot} from '../src/meaningPilot.js'
const db=loadCorpus(),model=loadMeaningPilot(db)
const cases=[['Gen.33.19','verse-range','gen33-19',3],['Gen.33.20','verse-range','gen33-20',3],
 ['John.3.14','verse-range','john3-14-16',4],['John.3.16','verse-range','john3-14-16',4],
 ['Gen.33.1','chapter','gen33-chapter',3],['John.3.1','chapter','john3-chapter',3],
 ['Gen.1.1','book','gen-book',7],['John.1.1','book','john-book',7]]
for(const e of ['drc','vul','cpdv','kjv','web'])test('Exact sourced pilot + summary trace '+e,()=>{
 for(const [verse,level,scope,count] of cases){
  const result=model.index.at(verse,e,level)
  assert.equal(result.total,count);assert.ok(result.items.every(x=>x.scope.id===scope&&x.status==='source-checked'))
  for(const [title,id] of model.sections[scope]){
   const trace=model.index.trace(id,e);assert.equal(trace.scope.id,scope)
   assert.ok(title&&trace.citations.length)
   assert.equal(trace.status,'source-checked')
   for(const c of trace.citations){assert.ok(c.locator&&c.limits&&c.source.url.startsWith('https://')&&c.source.rights.includes('Link'))}
   assert.ok(trace.target.ids.includes(verse))
  }
  for(const [sentence,...ids] of model.summary[scope]){
   assert.ok(sentence&&ids.length&&ids.every(id=>model.index.trace(id,e).scope.id===scope))
  }
 }
 assert.equal(model.index.at('Gen.33.18',e,'verse-range').total,0)
 assert.equal(model.index.at('John.3.17',e,'verse-range').total,0)
 assert.equal(model.index.at('John.4.1',e,'chapter').total,0)
 assert.equal(model.index.at('2Macc.1.1',e,'book').total,0)
 const jewish=model.index.trace('john3-serpent-context',e)
 assert.equal(jewish.citations[0].role,'context')
 assert.match(jewish.claim.limits,/not commentary on John/)
 assert.equal(model.index.trace('john3-14-note',e).relationships[0].id,'john-lifting-difference')
})
test('pilot book/chapter coverage separate from selected verse coverage',()=>{
 assert.equal(model.index.scopeContext('gen-book','drc').target.ids.length,1530)
 assert.equal(model.index.scopeContext('gen-book','web').target.ids.length,1533)
 assert.equal(model.index.scopeContext('john-book','cpdv').target.ids.length,880)
 assert.deepEqual(model.index.scopeContext('gen33-chapter','drc').target.chapterIds,['Gen.33'])
 assert.deepEqual(model.index.scopeContext('john3-chapter','web').target.chapterIds,['John.3'])
 assert.equal(model.index.scopeContext('gen33-chapter','drc').target.ids.length,20)
 assert.equal(model.index.scopeContext('john3-chapter','web').target.ids.length,36)
 for(const [scope,blocks] of Object.entries(model.outlines)){
  let last=0
  for(const [start,end,title,summary,...ids] of blocks){
   assert.equal(start,last+1);assert.ok(end>=start&&title&&summary&&ids.length)
   assert.ok(ids.every(id=>model.index.trace(id,'drc').scope.id===scope))
   last=end
  }
  assert.equal(last,model.index.scopeContext(scope,'drc').target.ids.length)
 }
 assert.match(model.coverage,/2 book orientations, 2 chapter guides, 5 specific verse rows/)
})

test('pilot editorial navigation is deeply immutable and exact local reading references present',()=>{
 assert.throws(()=>{model.sections['gen-book'][0][0]='changed'},TypeError)
 assert.throws(()=>{model.summary['john-book'][0].push('fake')},TypeError)
 assert.throws(()=>{model.outlines['gen33-chapter'][0][0]=99},TypeError)
 assert.throws(()=>{model.readings['gen-joseph'][1].ids.web[0]='changed'},TypeError)
 assert.deepEqual(model.readings['gen-joseph'][1].ids.drc,['Gen.50.24','Gen.50.25'])
 assert.deepEqual(model.readings['gen-joseph'][1].ids.kjv,['Gen.50.25','Gen.50.26'])
 for(const links of Object.values(model.readings))for(const l of links)for(const e of ['drc','vul','cpdv','kjv','web'])assert.ok(l.ids[e].every(id=>db.get(id)?.[e]))
})
