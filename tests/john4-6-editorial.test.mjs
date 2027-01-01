import test from 'node:test'
import assert from 'node:assert/strict'
import {loadCorpus} from '../cli/reader.mjs'
import {validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as one from '../src/verseMeaning/john1.js'
import * as two from '../src/verseMeaning/john2.js'
import * as three from '../src/verseMeaning/john3.js'
import * as four from '../src/verseMeaning/john4.js'
import * as five from '../src/verseMeaning/john5.js'
import * as six from '../src/verseMeaning/john6.js'
const db=loadCorpus(), eds=['drc','vul','cpdv','kjv','web']
test('Every John 1–6 guide has exact native row coverage without duplicate anchors',()=>{
 const sources=new Set(),seen=new Set()
 let count=0
 for(const [ch,n,p] of [[1,51,one],[2,25,two],[3,36,three],[4,54,four],[5,47,five],[6,72,six]]){
  assert.equal(Object.keys(p.records).length,n)
  for(const id of Object.keys(p.sources)){assert.ok(!sources.has(id),id);sources.add(id)}
  for(let v=1;v<=n;v++){
   const key='john'+ch+'-'+v
   const rec=p.records[key]
   assert.ok(validVerseMeaningRecord(rec,p.sources),key);assert.ok(Object.isFrozen(rec));count++
   for(const e of eds){
    const aid=p.nativeAnchors?p.nativeAnchors[key][e]:'John.'+ch+'.'+v
    if(aid===null){assert.ok(ch===6&&v===52&&['kjv','web'].includes(e));continue}
    assert.ok(db.get(aid)?.[e],e+':'+aid)
    assert.ok(!seen.has(e+':'+aid),e+':'+aid);seen.add(e+':'+aid)
   }
  }
  for(const e of eds){
   const last=ch===6&&['kjv','web'].includes(e)?71:n
   for(let v=1;v<=last;v++)assert.ok(seen.has(e+':John.'+ch+'.'+v))
   assert.ok(!db.get('John.'+ch+'.'+(last+1))?.[e])
  }
 }
 assert.equal(count,285);assert.equal(seen.size,1423);assert.equal(sources.size,36)
})
test('John 6 semantic join/split and following labels are exact and nonduplicated',()=>{
 const a=six.nativeAnchors
 assert.deepEqual(a['john6-51'],{drc:'John.6.51',vul:'John.6.51',cpdv:'John.6.51',kjv:'John.6.51',web:'John.6.51'})
 assert.deepEqual(a['john6-52'],{drc:'John.6.52',vul:'John.6.52',cpdv:'John.6.52',kjv:null,web:null})
 assert.match(db.get('John.6.51').web,/living bread.*my flesh/)
 assert.doesNotMatch(db.get('John.6.51').drc,/flesh/)
 assert.match(db.get('John.6.52').drc,/my flesh/)
 for(let v=53;v<=72;v++)for(const e of ['kjv','web'])assert.equal(a['john6-'+v][e],'John.6.'+(v-1))
 for(const [v,pattern] of [[54,/except.*eat/i],[55,/everlasting life/i],[60,/synagogue/i],[64,/spirit.*life/i],[69,/words of eternal life/i],[72,/Judas Iscariot/i]]){
  assert.match(db.get(a['john6-'+v].drc).drc,pattern)
  // Modern witnesses use the same semantic passage at one lower verse number.
  const id=a['john6-'+v].kjv
  if(v===54)assert.match(db.get(id).kjv,/Except.*eat/)
  else if(v===55)assert.match(db.get(id).kjv,/eternal life/)
  else assert.match(db.get(id).kjv,pattern)
 }
 assert.ok(!db.get('John.6.72').web)
 assert.ok(Object.isFrozen(a['john6-52']))
})
test('Selected high-risk edition and source distinctions remain explicit',()=>{
 assert.match(db.get('John.4.13').drc,/not thirst for ever/)
 assert.doesNotMatch(db.get('John.4.13').web,/never thirst/)
 assert.match(db.get('John.4.14').web,/never thirst/)
 assert.match(db.get('John.4.47').drc,/sent to him/)
 assert.match(db.get('John.4.47').web,/went to him/)
 for(const v of [20,25])assert.equal(four.records['john4-'+v].readings.find(x=>x.sourceId==='israelite-samaritan-faith-john4').relation,'context')
 assert.match(four.records['john4-18'].limits,/Do not presume promiscuity/)
 for(const e of eds)assert.ok(db.get('John.5.4')[e])
 assert.match(five.records['john5-4'].summary,/NABRE omits/)
 assert.match(db.get('John.5.2').drc,/Bethsaida/)
 assert.match(db.get('John.5.2').web,/Bethesda/)
 assert.match(db.get('John.5.29').kjv,/damnation/)
 assert.match(db.get('John.5.29').web,/judgment/)
 assert.equal(five.records['john5-10'].readings[0].relation,'context')
 assert.match(six.records['john6-54'].readings[0].locator,/1384/)
 assert.match(six.records['john6-54'].readings.find(x=>x.sourceId==='calvin-john6').body,/by faith.*actually given/)
 for(const e of ['drc','vul','cpdv'])assert.match(db.get('Ps.77.24')[e],/manna/i)
 for(const e of ['kjv','web'])assert.match(db.get('Ps.78.24')[e],/manna/i)
})
