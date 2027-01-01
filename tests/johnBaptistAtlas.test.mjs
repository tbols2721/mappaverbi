import assert from 'node:assert/strict'
import {test} from 'node:test'
import {loadCorpus} from '../cli/reader.mjs'
import {baptistPlaces,baptistSources,baptistEvents,baptistExternalEvidence,baptistNamedRefs,baptistExcludedNameRefs,baptistCoverage,baptistVerses,baptistDictionaryIdentity} from '../src/johnBaptistAtlas.js'
import data from '../src/dictionaryData.json' with {type:'json'}
const db=loadCorpus(), editions=['drc','vul','cpdv','kjv','web']
const named=edition=>new Set(baptistVerses(db,edition).filter(r=>r.category==='named').map(r=>r.verseId))
const byId=Object.fromEntries(baptistEvents.map(e=>[e.id,e]))

test('Every selected-edition verse is present and every reviewed lexical name classified',()=>{
  const coverage=baptistCoverage(db)
  for(const e of editions){
    const c=coverage[e],rows=baptistVerses(db,e),isCatholic=['drc','vul','cpdv'].includes(e)
    assert.equal(c.nameCandidates,isCatholic?148:130)
    assert.equal(c.named,isCatholic?90:89)
    assert.equal(c.other,isCatholic?58:41)
    assert.deepEqual(c.unresolved,[])
    assert.deepEqual(c.missingNamed,[])
    assert.equal(c.uniquePassageVerses,339)
    assert.equal(rows.length,339)
    assert.equal(named(e).size,c.named)
    assert.ok(rows.every(r=>db.get(r.verseId)?.[e]&&byId[r.eventId]&&['named','narrative','contextual-allusion'].includes(r.category)))
    assert.ok(baptistExcludedNameRefs.every(r=>!named(e).has(r)))
    assert.equal(new Set(baptistNamedRefs[e]).size,baptistNamedRefs[e].length)
    for(const ev of baptistEvents)for(const p of ev.passages){
      const {startId,endId}=p.editionRanges?.[e]||p,a=db.get(startId),b=db.get(endId)
      assert.ok(a&&b&&a.ci===b.ci&&a.i<=b.i)
      assert.ok(db.rows.slice(a.i,b.i+1).every(r=>r[e]))
      const actual=baptistVerses(db,e,ev.id)
      assert.ok(db.rows.slice(a.i,b.i+1).every(r=>actual.some(x=>x.verseId===r.id)))
    }
  }
  assert.deepEqual(baptistVerses(db,'invalid'),[])
  assert.deepEqual(baptistVerses(db,'drc','unknown'),[])
  assert.equal(baptistCoverage(null),null)
})
test('Actual name and verse division differences, no wrong John identity',()=>{
  for(const e of ['drc','vul','cpdv']){
    assert.ok(named(e).has('Luke.9.8'));assert.ok(!named(e).has('Luke.9.7'))
    assert.ok(named(e).has('John.10.42'))
    assert.deepEqual(baptistVerses(db,e,'elijah-allusion').filter(r=>r.verseId.startsWith('Mark')).map(r=>r.verseId),['Mark.9.10','Mark.9.11','Mark.9.12'])
  }
  for(const e of ['kjv','web']){
    assert.ok(named(e).has('Luke.9.7'));assert.ok(!named(e).has('Luke.9.8'))
    assert.ok(!named(e).has('John.10.42'))
    assert.deepEqual(baptistVerses(db,e,'elijah-allusion').filter(r=>r.verseId.startsWith('Mark')).map(r=>r.verseId),['Mark.9.11','Mark.9.12','Mark.9.13'])
  }
  assert.ok(named('web').has('Mark.6.27')&&!named('kjv').has('Mark.6.27'))
  assert.ok(named('kjv').has('John.1.29')&&!named('web').has('John.1.29'))
  assert.equal(data.entries.find(e=>e.id===baptistDictionaryIdentity).sourceKey,'John@Mat.3.1-Act')
  for(const e of editions)for(const wrong of ['Matt.4.21','John.21.15','Acts.12.12','Rev.1.9'])assert.ok(!named(e).has(wrong))
})
test('Coordinate and evidence boundaries remain explicit; every external citation is fixed HTTPS',()=>{
  assert.equal(baptistEvents.length,19);assert.equal(new Set(baptistEvents.map(e=>e.id)).size,19)
  assert.equal(baptistExternalEvidence.length,4)
  assert.equal(byId['wilderness-ministry'].period,'Luke’s fifteenth year of Tiberius; AD 27–29 depending on reckoning')
  assert.ok(byId['wilderness-ministry'].sourceRefs.some(ref=>ref.id==='luke3'))
  for(const id of ['wilderness','aenon','bethany-text','galilee'])assert.equal(baptistPlaces[id].point,null)
  assert.equal(baptistPlaces['al-maghtas'].status,'traditional-site')
  assert.equal(baptistPlaces['machaerus'].status,'historical-site')
  assert.deepEqual(baptistPlaces['machaerus'].point,[35.624,31.567])
  assert.match(baptistPlaces['machaerus'].limit,/Gospels do not name/)
  assert.match(baptistPlaces['hill-country'].limit,/do not identify/)
  for(const s of Object.values(baptistSources)){
    const u=new URL(s.url);assert.equal(u.protocol,'https:');assert.equal(u.username,'');assert.equal(u.password,'');assert.ok(s.rights&&s.checked)
  }
  for(const item of [...Object.values(baptistPlaces),...baptistEvents,...baptistExternalEvidence]){
    assert.ok(item.limit)
    for(const ref of item.sourceRefs)assert.ok(baptistSources[ref.id]&&ref.locator)
    for(const id of item.placeIds||[])assert.ok(baptistPlaces[id])
    for(const id of item.eventIds||[])assert.ok(byId[id])
    assert.equal(Object.hasOwn(item,'route'),false)
  }
  assert.match(baptistExternalEvidence[0].limit,/different|differ/)
  assert.match(baptistSources.josephus.label,/18\.5\.2/)
})
