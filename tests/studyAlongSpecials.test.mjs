import {test} from 'node:test'
import assert from 'node:assert/strict'
import {studyAlongSpecialsEpisodes as episodes,studyAlongSpecialsSources as sources,studyAlongUpcomingFilms as upcoming,prayerGlossary,prayerGlossaryEvidenceLabels} from '../src/studyAlongSpecials.js'
import {studyAlongSources,studyAlongRelationLabels,resolveStudyAlongReference} from '../src/studyAlongData.js'
import {loadCorpus} from '../cli/reader.mjs'
import {versions} from '../src/scripture.js'
const db=loadCorpus(),editions=Object.keys(versions)
const cards=episodes.flatMap(episode=>episode.cards)

test('four released Christmas listings, a separately verified official field, and upcoming films excluded from episode count',()=>{
 assert.deepEqual(episodes.map(e=>[e.id,e.season,e.episode]),[['chosen-special-shepherd',0,1],['chosen-special-messengers',0,2],['chosen-special-holy-night',0,3],['chosen-special-three-kings',0,4]])
 assert.equal(cards.length,13)
 for(const e of episodes){
  assert.equal(e.releaseStatus,'published');assert.equal(e.roundtableSource,null)
  assert.ok(sources[e.episodeSource]);assert.ok(sources[e.releaseSource]);assert.ok(e.tags.length&&e.summary.trim())
  const official=e.cards.filter(c=>c.type==='official-related')
  if(e.id==='chosen-special-shepherd'){
   assert.equal(e.officialReferenceStatus,'verified');assert.equal(official.length,1)
   assert.deepEqual(official[0].references,[{label:'Matthew 2:1–12',startId:'Matt.2.1',endId:'Matt.2.12'}])
   assert.equal(sources[e.episodeSource].url,'https://watch.thechosen.tv/video/184683594365?language=es')
   assert.ok(e.cards.some(c=>c.type==='suggested-context'&&c.references.some(r=>r.startId==='Luke.2.8')))
  }else{assert.equal(e.officialReferenceStatus,'unverified');assert.equal(official.length,0)}
 }
 assert.deepEqual(episodes[2].compositeOf,[episodes[0].id,episodes[1].id])
 assert.ok(sources[episodes[3].releaseNoticeSource])
 assert.equal(upcoming.length,2)
 for(const film of upcoming){assert.equal(film.releaseStatus,'announced');assert.ok(sources[film.sourceId]);assert.ok(!episodes.some(e=>e.id===film.id));assert.ok(!Object.hasOwn(film,'cards'))}
})

test('glossary and cards have unique IDs, historical source/date limitations and no verified scene assertions',()=>{
 assert.equal(prayerGlossary.length,59)
 const ids=new Set()
 for(const item of [...cards,...prayerGlossary]){
  assert.ok(!ids.has(item.id),item.id);ids.add(item.id)
  assert.ok(item.body.trim()&&item.question.trim().endsWith('?')&&item.title.trim())
  assert.equal(item.sceneEvidence,'unverified')
  assert.ok(Object.hasOwn(studyAlongRelationLabels,item.type))
  assert.equal(item.confidence,item.type==='official-related'?'official':'contextual')
  assert.ok(item.sourceIds.length&&item.references.length)
  assert.equal(new Set(item.sourceIds).size,item.sourceIds.length)
  assert.ok(item.sourceIds.every(id=>sources[id]),item.id)
  assert.ok(item.sourceIds.some(id=>sources[id].kind==='scripture'))
  assert.ok(!Object.hasOwn(item,'episodeIds')&&!Object.hasOwn(item,'scene')&&!Object.hasOwn(item,'words'))
 }
 for(const entry of prayerGlossary){
  assert.ok(Object.hasOwn(prayerGlossaryEvidenceLabels,entry.evidence));assert.ok(entry.witnessDate.trim()&&entry.sourceLimit.trim()&&entry.family.trim())
  assert.equal(entry.confidence,'contextual');assert.ok(entry.id.startsWith('prayer-'))
 }
})

test('all local reference ranges resolve with explicit edition mapping or an explicitly unavailable canonical book',()=>{
 let resolved=0,unavailable=0
 for(const entry of [...cards,...prayerGlossary])for(const ref of entry.references){
  if(ref.editionRanges){assert.deepEqual(Object.keys(ref.editionRanges).sort(),[...editions].sort());assert.deepEqual(ref.editionRanges.drc,{label:ref.label,startId:ref.startId,endId:ref.endId})}
  for(const edition of editions){
   const selected=ref.editionRanges?ref.editionRanges[edition]:ref
   if(selected===null){assert.equal(entry.id,'prayer-hanukkah');assert.ok(['kjv','web'].includes(edition));assert.equal(ref.startId,'1Macc.4.52');unavailable++;continue}
   const range=resolveStudyAlongReference(db,selected,edition)
   assert.ok(range.available,`${entry.id} ${edition} ${selected.label}`)
   assert.equal(range.rows[0].id,selected.startId);assert.equal(range.rows.at(-1).id,selected.endId);resolved++
  }
 }
 assert.equal(resolved,533);assert.equal(unavailable,2)
 const thirst=prayerGlossary.find(x=>x.id==='prayer-psalm-thirst').references[0]
 assert.equal(thirst.editionRanges.kjv.startId,'Ps.63.1')
 assert.equal(thirst.editionRanges.drc.startId,'Ps.62.2')
 assert.match(db.get(thirst.editionRanges.kjv.startId).kjv,/thirsteth/)
 assert.match(db.get(thirst.editionRanges.drc.startId).drc,/thirsted/)
 const hallel=prayerGlossary.find(x=>x.id==='prayer-hallel').references
 assert.equal(hallel[2].editionRanges.drc.startId,'Ps.113.9');assert.equal(hallel[2].editionRanges.kjv.startId,'Ps.115.1')
 assert.equal(hallel[4].editionRanges.drc.startId,'Ps.115.1');assert.equal(hallel[4].editionRanges.kjv.startId,'Ps.116.10')
})

test('source IDs are independent of existing pilot and HTTPS only',()=>{
 const kinds=new Set(['official-catalog','official-episode','scripture','jewish-text','historical-study','catholic-teaching'])
 for(const [id,source] of Object.entries(sources)){
  assert.ok(!Object.hasOwn(studyAlongSources,id),id);assert.equal(new URL(source.url).protocol,'https:')
  assert.ok(kinds.has(source.kind));assert.match(source.checked,/^\d{4}-\d{2}-\d{2}$/);assert.ok(source.label.trim())
  const url=new URL(source.url)
  assert.ok(new Set(['watch.thechosen.tv','support.thechosen.tv','thechosen.tv','cdn.thechosen.tv','bible.usccb.org','www.sefaria.org','sugya.org','www.chabad.org','www.jtsa.edu','www.myjewishlearning.com','cja.huji.ac.il','www.cam.ac.uk','artsandculture.google.com','www.vatican.va','press.vatican.va']).has(url.hostname),id)
  assert.equal(url.username,'');assert.equal(url.password,'')
 }
})
