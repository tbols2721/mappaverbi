import test from 'node:test'
import assert from 'node:assert/strict'
import {loadCorpus} from '../cli/reader.mjs'
import {validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as ten from '../src/verseMeaning/john10.js'
import * as eleven from '../src/verseMeaning/john11.js'
import * as twelve from '../src/verseMeaning/john12.js'
const db=loadCorpus(), eds=['drc','vul','cpdv','kjv','web']
test('John 10–12 exact source records and nonduplicated edition anchor coverage',()=>{
 let count=0;const seen=new Set(),sources=new Set()
 for(const [c,n,p] of [[10,42,ten],[11,57,eleven],[12,50,twelve]]){
  assert.equal(Object.keys(p.records).length,n)
  for(const id of Object.keys(p.sources)){assert.ok(!sources.has(id));sources.add(id)}
  for(let v=1;v<=n;v++){
   const key='john'+c+'-'+v, rec=p.records[key]
   assert.ok(validVerseMeaningRecord(rec,p.sources),key);assert.ok(Object.isFrozen(rec));count++
   for(const e of eds){
    const id=p.nativeAnchors?p.nativeAnchors[key][e]:'John.'+c+'.'+v
    if(id===null){assert.ok(c===11&&v===57&&['drc','vul'].includes(e));continue}
    assert.ok(db.get(id)?.[e],e+':'+id);assert.ok(!seen.has(e+':'+id));seen.add(e+':'+id)
   }
  }
  for(const e of eds){const last=c===11&&['drc','vul'].includes(e)?56:n
   for(let v=1;v<=last;v++)assert.ok(seen.has(e+':John.'+c+'.'+v))
   assert.ok(!db.get('John.'+c+'.'+(last+1))?.[e])
  }
 }
 assert.equal(count,149);assert.equal(seen.size,743);assert.equal(sources.size,13)
})
test('Actual native final-row division and adjacent split differences',()=>{
 assert.deepEqual(eleven.nativeAnchors['john11-56'],{drc:'John.11.56',vul:'John.11.56',cpdv:'John.11.56',kjv:'John.11.56',web:'John.11.56'})
 assert.deepEqual(eleven.nativeAnchors['john11-57'],{drc:null,vul:null,cpdv:'John.11.57',kjv:'John.11.57',web:'John.11.57'})
 assert.match(db.get('John.11.56').drc,/commandment/)
 assert.match(db.get('John.11.56').vul,/mandatum/)
 assert.doesNotMatch(db.get('John.11.56').cpdv,/order/)
 assert.match(db.get('John.11.57').cpdv,/order/)
 assert.match(db.get('John.11.57').kjv,/commandment/)
 assert.match(db.get('John.11.57').web,/commanded/)
 assert.equal(db.get('John.11.57').drc,null);assert.equal(db.get('John.11.57').vul,null)
 assert.match(db.get('John.10.22').drc,/winter/)
 assert.doesNotMatch(db.get('John.10.22').web,/winter/)
 assert.match(db.get('John.10.23').web,/winter/)
 assert.match(db.get('John.10.41').kjv,/all things.*John spake/)
 assert.match(db.get('John.10.42').drc,/John said/)
 assert.doesNotMatch(db.get('John.12.24').drc,/fruit/)
 assert.match(db.get('John.12.25').drc,/fruit/)
 assert.match(db.get('John.12.24').web,/fruit/)
})
test('Selected native variants, primary context and careful distinctions',()=>{
 assert.match(db.get('John.10.16').cpdv,/one sheepfold/)
 assert.match(db.get('John.10.16').web,/one flock/)
 assert.match(db.get('John.10.29').drc,/That which my Father/)
 assert.match(db.get('John.10.29').web,/My Father who/)
 for(const e of ['drc','cpdv'])assert.match(db.get('Ps.81.6')[e],/You are gods/i)
 assert.match(db.get('Ps.81.6').vul,/Dii estis/)
 assert.match(db.get('Ps.82.6').kjv,/Ye are gods/)
 assert.match(db.get('Ps.82.6').web,/You are gods/)
 assert.equal(ten.records['john10-34'].readings[0].relation,'context')
 assert.match(eleven.records['john11-49'].readings.find(x=>x.sourceId==='josephus-ant18-35-john11').limit,/not the Gospel dialogue/)
 assert.match(eleven.records['john11-25'].readings[0].body,/resurrection/)
 assert.match(db.get('John.11.5').vul,/Mariam/)
 assert.match(db.get('John.11.27').drc,/living God/)
 assert.doesNotMatch(db.get('John.11.27').web,/living God/)
 assert.match(db.get('John.12.32').drc,/all things/)
 assert.match(db.get('John.12.32').web,/all people/)
 assert.match(db.get('John.12.47').drc,/keep them not/)
 assert.match(db.get('John.12.47').web,/doesn’t believe/)
 assert.match(db.get('Ps.117.25').drc,/save me/)
 assert.match(db.get('Ps.118.25').web,/Save us now/)
 assert.ok(twelve.records['john12-13'].readings.some(x=>x.sourceId==='tanakh-ps118-john12'&&x.relation==='context'))
 assert.match(twelve.records['john12-25'].limits,/Never.*self-harm/)
})
