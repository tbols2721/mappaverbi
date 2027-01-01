import assert from 'node:assert/strict'
import {test} from 'node:test'
import {loadCorpus} from '../cli/reader.mjs'
import {versions} from '../src/scripture.js'
import {connectionsForVerse,connectionsForPlace,connectionLimit} from '../src/studyConnections.js'
import {studyAlongEpisodes,prayerGlossary,studyAlongSources,referenceForEdition,resolveStudyAlongReference} from '../src/studyAlongCatalog.js'
import {historicalEvidenceCards,historicalEvidenceSources} from '../src/historicalEvidenceData.js'
import {courses} from '../src/guidedStudies.js'
import {bookMaps} from '../src/bibleMaps.js'
import {places,layers} from '../src/places.js'
import {exodusPlaces,exodusLayer,exodusChapters} from '../src/atlasStudy.js'

const db=loadCorpus()
const editions=Object.keys(versions)
const ids=items=>items.map(x=>x.id).sort()
const allGroups=['episodes','prayers','history','guided','atlas','scripture','suggestedGuided']
const every=result=>allGroups.flatMap(group=>result[group])
const query=(id,edition='drc')=>connectionsForVerse(db,id,edition,{limit:64})
const byPlace=(name,edition='drc')=>connectionsForPlace(db,name,edition,{limit:64})
const identity=(row,edition)=>Boolean(row?.drc&&row?.[edition]&&(edition==='drc'||(
  db.parallel(row,'drc',edition)?.id===row.id&&db.parallel(row,edition,'drc')?.id===row.id)))

test('Exact entrypoints connect current Scripture to the intended episode, prayer and evidence IDs',()=>{
  for(const edition of editions){
    const note=query('John.3.16',edition).episodes.find(x=>x.id==='chosen-s1e7-context')
    assert.deepEqual(note.target,{name:'studyAlong',season:1,episode:7,cardId:note.id,studyEdition:edition})
    assert.ok(note.references.some(r=>r.edition===edition&&r.startId==='John.3.1'))
    assert.ok(note.sources.every(s=>studyAlongSources[s.id].url===s.url))
    const lord=query('Matt.6.9',edition)
    assert.ok(lord.episodes.some(x=>x.id==='chosen-s1e3-lords-prayer'))
    assert.ok(lord.prayers.some(x=>x.target.prayerId==='prayer-lords-prayer'&&x.target.studyEdition===edition))
    assert.ok(lord.history.some(x=>x.id==='didache-practice'))
    const mary=query('Luke.1.28',edition)
    assert.ok(mary.episodes.some(x=>x.id==='s34-chosen-s4e1-catholic-mary'))
    assert.ok(mary.episodes.some(x=>x.id==='chosen-special-messengers-mary'&&x.target.season===0))
    const james=query('Gal.1.19',edition).history.find(x=>x.id==='josephus-james')
    assert.equal(james.target.cardId,'josephus-james')
    assert.equal(james.target.studyEdition,edition)
    assert.ok(james.sources.some(s=>s.id==='josephus-20'&&s.url===historicalEvidenceSources[s.id].url))
    assert.match(james.relation,/Contextual Scripture/)
    assert.match(james.limits,/not|cannot|does not/i)
  }
})

test('Explicit offset mappings never silently attach to the wrong Psalm or an absent translation',()=>{
  assert.ok(query('Ps.90.1','drc').episodes.some(x=>x.id==='chosen-s1e1-refuge'))
  assert.ok(query('Ps.91.1','kjv').episodes.some(x=>x.id==='chosen-s1e1-refuge'&&x.references.some(r=>r.label==='Psalm 91:1–4')))
  assert.ok(!query('Ps.90.1','kjv').episodes.some(x=>x.id==='chosen-s1e1-refuge'))
  assert.ok(!query('Ps.91.1','drc').episodes.some(x=>x.id==='chosen-s1e1-refuge'))
  assert.ok(query('1Macc.4.52','drc').prayers.some(x=>x.id==='prayer-hanukkah'))
  assert.ok(!query('1Macc.4.52','kjv').prayers.some(x=>x.id==='prayer-hanukkah'))
  assert.ok(!query('1Macc.4.52','web').prayers.some(x=>x.id==='prayer-hanukkah'))
})

test('All five editions: exact inverse of every available audited Study Along or prayer range, without extra links',()=>{
  // A separately constructed expectation from the published reference resolver:
  // no connection may appear for a verse outside its own card's named edition.
  for(const edition of editions){
    const expected=new Map()
    for(const [group,cards] of [['episodes',studyAlongEpisodes.flatMap(e=>e.cards)],['prayers',prayerGlossary]]){
      for(const card of cards)for(const reference of card.references){
        const mapping=referenceForEdition(reference,edition)
        const resolved=resolveStudyAlongReference(db,reference,edition)
        if(!mapping||!resolved.available)continue
        for(const row of resolved.rows){
          if(!expected.has(row.id))expected.set(row.id,{episodes:new Set(),prayers:new Set()})
          expected.get(row.id)[group].add(card.id)
        }
      }
    }
    for(const row of db.rows){
      const got=query(row.id,edition),want=expected.get(row.id)
      for(const group of ['episodes','prayers']){
        assert.deepEqual(ids(got[group]),[...(want?.[group]||[])].sort(),edition+' '+row.id+' '+group)
        assert.equal(got[group].length,new Set(got[group].map(x=>x.id)).size)
        for(const link of got[group]){
          assert.ok(link.references.every(ref=>{
            const a=db.get(ref.startId),b=db.get(ref.endId)
            return ref.edition===edition&&ref.available&&a.ci===row.ci&&b.ci===row.ci&&a.n<=row.n&&row.n<=b.n
          }))
          assert.ok(link.sourceIds.length&&link.sourceIds.every(id=>Object.hasOwn(studyAlongSources,id)))
        }
      }
    }
  }
})

test('Historical references preserve exact IDs and context; no unsupported cross-edition substitution',()=>{
  for(const edition of editions){
    const expected=new Map()
    for(const card of historicalEvidenceCards)for(const id of card.references){
      if(!identity(db.get(id),edition))continue
      if(!expected.has(id))expected.set(id,new Set())
      expected.get(id).add(card.id)
    }
    for(const row of db.rows){
      const got=query(row.id,edition).history
      assert.deepEqual(ids(got),[...(expected.get(row.id)||[])].sort(),edition+' '+row.id)
      for(const link of got){
        assert.ok(link.references.every(r=>r.edition===edition&&r.startId===row.id&&r.endId===row.id))
        assert.ok(link.sources.every(s=>historicalEvidenceSources[s.id].url===s.url))
        assert.ok(link.evidence&&link.limits)
      }
    }
  }
})

test('Exact guided steps have a stable course/step route; broader topic suggestions are separate',()=>{
  const found=query('Deut.14.12').guided.find(x=>x.target.course==='food')
  assert.deepEqual(found.target,{name:'paths',course:'food',step:0,preview:true})
  assert.equal(found.id,'food:0')
  assert.deepEqual(found.references.map(r=>[r.startId,r.endId]),[['Deut.14.11','Deut.14.20']])
  assert.equal(found.sources[0].url,courses.find(c=>c.id==='food').steps[0].source[1])
  assert.ok(!query('Deut.14.12').suggestedGuided.some(x=>x.id==='food'))
  const broader=query('Lev.11.13')
  assert.equal(broader.guided.length,0)
  assert.ok(broader.suggestedGuided.some(x=>x.id==='food'&&x.relation.includes('Not an exact reading')))
  // Validate every DRC-only guided span across all five selected editions.
  // If any row is not unambiguously the same identity, omit the exact range.
  for(const edition of editions)for(const course of courses)for(const [stepIndex,step] of course.steps.entries()){
    const start=db.get(step.verse),rows=db.chapters[start.ci].rows.slice(step.from-1,step.to)
    const eligible=rows.length===step.to-step.from+1&&rows.every(row=>identity(row,edition))
    for(const row of rows){
      const item=query(row.id,edition).guided.find(x=>x.id===course.id+':'+stepIndex)
      assert.equal(Boolean(item),eligible,edition+' '+course.id+' '+stepIndex+' '+row.id)
      if(item)assert.ok(item.references.every(r=>r.startId===rows[0].id&&r.endId===rows.at(-1).id))
    }
  }
})

test('Atlas links use known explicit places or pins, not book-level guesses, with reverse Scripture/guide/evidence links',()=>{
  const jerusalem=byPlace('Jerusalem')
  assert.ok(jerusalem.history.some(x=>x.id==='josephus-james'&&x.place==='Jerusalem'))
  assert.deepEqual(ids(jerusalem.history),historicalEvidenceCards.filter(c=>c.atlasPlaces.includes('Jerusalem')).map(c=>c.id).sort())
  assert.ok(jerusalem.guided.length&&jerusalem.guided.every(x=>courses.find(c=>c.id===x.target.course).steps[x.target.step].place==='Jerusalem'))
  assert.ok(jerusalem.scripture.some(x=>x.target.verse==='Acts.2.5'))
  assert.equal(jerusalem.episodes.length+jerusalem.prayers.length,0)
  assert.ok(query('Acts.2.5').atlas.some(x=>x.place==='Jerusalem'&&x.target.layer))
  // John 3 is within a broadly offered ministry map but not an exact pin.
  assert.equal(query('John.3.16').atlas.length,0)
  const crossing=query('Exod.14.21').atlas.find(x=>x.target.chapter===14)
  assert.deepEqual(crossing.target,{name:'atlas',place:null,layer:'exodus',chapter:14})
  assert.match(crossing.relation,/no event pin/)
  assert.ok(query('Exod.12.46').atlas.filter(x=>x.place==='Nile Delta').length===1)
  const allPlaces={...places,...exodusPlaces},allLayers={exodus:exodusLayer,...layers}
  for(const edition of editions)for(const place of Object.keys(allPlaces)){
    const got=byPlace(place,edition)
    assert.ok(got.history.every(x=>historicalEvidenceCards.find(c=>c.id===x.id).atlasPlaces.includes(place)))
    assert.ok(got.guided.every(x=>courses.find(c=>c.id===x.target.course).steps[x.target.step].place===place))
    const explicit=new Set([
      ...bookMaps.flatMap(([, ,pins])=>pins.filter(([name])=>name===place).map(([,id])=>id)),
      allPlaces[place][3],...exodusChapters.filter(c=>c.place===place).map(c=>c.verse)
    ].filter(id=>id&&identity(db.get(id),edition)))
    assert.deepEqual(ids(got.scripture),[...explicit].sort(),edition+' '+place)
    for(const id of explicit)assert.ok(query(id,edition).atlas.some(x=>x.place===place&&allLayers[x.target.layer][1].includes(place)))
  }
})

test('Stable, bounded and immutable results; invalid inputs and unknown places fail closed',()=>{
  const full=query('Matt.6.9','drc'),small=connectionsForVerse(db,'Matt.6.9','drc',{limit:2})
  assert.ok(full.episodes.length>2&&connectionLimit===12)
  assert.deepEqual(small.episodes,full.episodes.slice(0,2))
  assert.equal(small.totals.episodes,full.episodes.length)
  assert.deepEqual(query('Matt.6.9','drc'),full)
  assert.ok(Object.isFrozen(full)&&Object.isFrozen(full.episodes)&&Object.isFrozen(full.episodes[0].target))
  assert.throws(()=>full.episodes.push({}),TypeError)
  for(const item of every(full)){
    assert.ok(typeof item.id==='string'&&item.target.name&&item.relation&&item.title)
    assert.ok(item.sources.length&&item.sources.every(s=>s.url.startsWith('https://')))
  }
  for(const invalid of [
    connectionsForVerse(db,'constructor','drc'),connectionsForVerse(db,'John.3.16','__proto__'),
    connectionsForVerse(db,'John.999.999','drc'),connectionsForVerse(db,'x'.repeat(200),'drc'),
    connectionsForVerse(null,'Matt.6.9','drc'),connectionsForPlace(db,'constructor'),
    connectionsForPlace(db,'jerusalem'),connectionsForPlace(db,'Jerusalem','wrong')
  ])assert.equal(every(invalid).length,0)
})
