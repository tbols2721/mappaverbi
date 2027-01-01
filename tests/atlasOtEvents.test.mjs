import assert from 'node:assert/strict'
import {test} from 'node:test'
import {loadCorpus} from '../cli/reader.mjs'
import {places} from '../src/places.js'
import {exodusPlaces} from '../src/atlasStudy.js'
import {versions} from '../src/scripture.js'
import {otEventPlaces,otEventGroups,otEvents,otEventEvidenceLabels,referenceForOtEvent,maccabeanAtlasTarget} from '../src/atlasOtEvents.js'

const db=loadCorpus()
const existing={...places,...exodusPlaces}
const allPlaces={...existing,...otEventPlaces}
const groupIds=otEventGroups.map(g=>g.id)
const sourceKinds=new Set(['scripture','geography','archaeology','external-record','historical-study','material-context'])

test('small chronological event catalog has stable identifiers and explicit source labels',()=>{
  assert.equal(otEvents.length,17)
  assert.equal(new Set(otEvents.map(e=>e.id)).size,otEvents.length)
  assert.equal(new Set(groupIds).size,groupIds.length)
  assert.deepEqual([...new Set(otEvents.map(e=>e.group))],groupIds)
  for(const event of otEvents){
    assert.match(event.id,/^[a-z0-9-]+$/)
    assert.ok(event.period&&event.title&&event.summary&&event.uncertainty)
    assert.ok(Object.hasOwn(otEventEvidenceLabels,event.evidence))
    assert.ok(event.sources.some(s=>s.kind==='scripture'))
    if(event.evidence==='external-record')assert.ok(event.sources.some(s=>s.kind==='external-record'))
    if(event.evidence==='material-context')assert.ok(event.sources.some(s=>s.kind==='archaeology'))
    for(const source of event.sources){
      const url=new URL(source.url)
      assert.equal(url.protocol,'https:')
      assert.equal(url.username,'')
      assert.equal(url.password,'')
      assert.equal(url.port,'')
      assert.ok(source.label&&sourceKinds.has(source.kind))
      assert.match(source.checked,/^\d{4}-\d{2}-\d{2}$/)
    }
  }
})

test('new archaeological display anchors never replace existing places; every event has a geographic role',()=>{
  for(const [place,[lng,lat,note,verse]] of Object.entries(otEventPlaces)){
    assert.ok(!Object.hasOwn(existing,place),'Existing place collision: '+place)
    assert.ok(Number.isFinite(lng)&&lng>=30&&lng<=45)
    assert.ok(Number.isFinite(lat)&&lat>=26&&lat<=37)
    assert.ok(note&&db.get(verse))
  }
  for(const event of otEvents){
    assert.ok(event.anchors.length>=1&&event.anchors.length<=2)
    assert.equal(new Set(event.anchors.map(a=>a.place)).size,event.anchors.length)
    for(const anchor of event.anchors){
      assert.ok(Object.hasOwn(allPlaces,anchor.place),anchor.place)
      assert.ok(['site','region','context'].includes(anchor.kind))
      assert.ok(anchor.note)
      assert.deepEqual(Object.keys(anchor).sort(),['kind','note','place'])
    }
    // No encoded trajectories, tactical marker coordinates, or accidental routes.
    assert.ok(!Object.hasOwn(event,'route')&&!Object.hasOwn(event,'coordinates'))
  }
  const crossing=otEvents.find(e=>e.id==='sea-crossing')
  assert.ok(crossing.anchors.every(a=>a.kind==='context'))
  assert.match(crossing.uncertainty,/no crossing pin or route/i)
  assert.equal(otEvents.find(e=>e.id==='sinai-covenant').anchors[0].kind,'region')
  for(const uncertain of ['jericho','deborah-barak','david-goliath','jamnia-conflict'])
    assert.ok(otEvents.find(e=>e.id===uncertain).anchors.every(a=>a.kind==='context'))
})

test('every selected verse exists in exact editions, omitted Maccabees rows cannot silently substitute',()=>{
  let omitted=0
  for(const event of otEvents){
    assert.ok(db.get(event.verse))
    assert.deepEqual(Object.keys(event.editions),Object.keys(versions))
    for(const edition of Object.keys(versions)){
      const id=referenceForOtEvent(event,edition)
      if(id===null){
        assert.ok(event.verse.startsWith('1Macc.')&&['kjv','web'].includes(edition))
        assert.ok(!db.get(event.verse)[edition])
        omitted++
      }else{
        assert.equal(id,event.verse)
        assert.ok(db.get(id)[edition]?.trim(),event.id+' '+edition)
      }
    }
    assert.equal(referenceForOtEvent(event,'unknown'),null)
  }
  assert.equal(omitted,6)
})

test('Maccabean diplomacy is a Republican-era narrative, exact Catholic references only, contextual city anchors and explicit dictionary route',()=>{
  const event=otEvents.find(e=>e.id==='maccabean-diplomacy')
  assert.equal(event.evidence,'biblical-narrative')
  assert.match(event.period,/Roman Republic/)
  assert.deepEqual(event.anchors.map(a=>[a.place,a.kind]),[['Rome','context'],['Jerusalem','context']])
  assert.ok(!Object.hasOwn(otEventPlaces,'Rome')&&!Object.hasOwn(otEventPlaces,'Jerusalem'))
  assert.match(event.uncertainty,/not mapped/)
  assert.match(event.uncertainty,/travel route/)
  for(const edition of ['drc','vul','cpdv']){
    const target=maccabeanAtlasTarget({id:'person-dc-jason-eleazar-envoy',edition})
    assert.deepEqual(target,{layer:'ot-events',otEvent:event.id,studyEdition:edition,place:'Rome'})
    assert.equal(referenceForOtEvent(event,edition),'1Macc.8.17')
    assert.equal(maccabeanAtlasTarget({id:'place-step-dd9d8721dd5f0fafd19c3ef6',edition}).place,'Jerusalem')
  }
  for(const edition of ['kjv','web','unknown'])assert.equal(maccabeanAtlasTarget({id:'person-dc-jason-eleazar-envoy',edition}),null)
  for(const id of ['person-dc-jason-cyrene','person-dc-jason-high-priest','__proto__','toString'])assert.equal(maccabeanAtlasTarget({id,edition:'drc'}),null)
  assert.equal(maccabeanAtlasTarget(null),null)
})
