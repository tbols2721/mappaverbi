import assert from 'node:assert/strict'
import {test} from 'node:test'
import {loadCorpus} from '../cli/reader.mjs'
import {versions} from '../src/scripture.js'
import {studyAlongEpisodes,studyAlongSeasons,studyAlongSources,studyAlongRelationLabels,episodeToken,findStudyAlongEpisode,
  resolveStudyAlongReference,referenceForEdition,prayerGlossary,prayerGlossaryEvidenceLabels} from '../src/studyAlongCatalog.js'
import {inPage,addressFor} from '../src/routes.js'
import {readStudyAlongProgress,writeStudyAlongProgress,studyAlongProgressKey} from '../src/studyAlongProgress.js'

const db=loadCorpus()
const editions=Object.keys(versions)
test('Released numbered episodes and narrative specials are complete, stable and distinct',()=>{
  assert.deepEqual(studyAlongSeasons.map(({season,episodes})=>[season,episodes.length]),[[1,8],[2,8],[3,8],[4,8],[5,8],[6,6],[0,4]])
  assert.equal(studyAlongEpisodes.length,50)
  assert.equal(new Set(studyAlongEpisodes.map(e=>e.id)).size,50)
  for(const season of studyAlongSeasons)for(const [i,e] of season.episodes.entries()){
    assert.equal(e.season,season.season)
    assert.equal(e.episode,i+1)
    assert.equal(findStudyAlongEpisode(episodeToken(e)),e)
    assert.equal(findStudyAlongEpisode(e.id),e)
    assert.ok(e.title&&e.summary&&e.tags.length&&e.cards.length)
    assert.ok(Object.hasOwn(studyAlongSources,e.episodeSource))
    if(e.roundtableSource)assert.ok(Object.hasOwn(studyAlongSources,e.roundtableSource))
    if(e.season===1)assert.equal(findStudyAlongEpisode(String(e.episode)),e)
  }
  assert.equal(findStudyAlongEpisode('S6E7'),null)
  assert.equal(findStudyAlongEpisode('constructor'),null)
  assert.equal(findStudyAlongEpisode('S7E1'),null)
})
test('Combined edition resolution never substitutes unavailable or unverified numbering',()=>{
  const ids=new Set()
  for(const episode of studyAlongEpisodes)for(const c of episode.cards){
    assert.ok(c.id.startsWith(episode.id+'-')&&!ids.has(c.id),c.id)
    ids.add(c.id)
    assert.ok(Object.hasOwn(studyAlongRelationLabels,c.type),c.id)
    assert.equal(c.confidence,c.type==='official-related'?'official':'contextual')
    assert.ok(c.title&&c.body&&c.question&&c.references.length&&c.sourceIds.length,c.id)
    for(const key of c.sourceIds)assert.ok(Object.hasOwn(studyAlongSources,key),key)
    if(c.type==='official-related')assert.ok(c.sourceIds.some(key=>studyAlongSources[key].kind==='official-episode'),c.id)
    for(const ref of c.references)for(const edition of editions){
      const selected=referenceForEdition(ref,edition),got=resolveStudyAlongReference(db,ref,edition)
      if(selected===null){assert.equal(got.available,false);assert.deepEqual(got.rows,[]);continue}
      const start=db.get(selected.startId),end=db.get(selected.endId)
      assert.ok(start&&end&&start.ci===end.ci,c.id+' '+edition+' '+selected.label)
      if(got.available){
        assert.equal(got.rows[0].id,start.id)
        assert.equal(got.rows.at(-1).id,end.id)
        assert.equal(got.rows.length,end.n-start.n+1)
        assert.ok(got.rows.every(row=>row[edition]?.trim()))
      }else{
        assert.deepEqual(got.rows,[])
        assert.ok(got.missingIds.length)
        assert.ok(got.missingIds.every(id=>!db.get(id)[edition]?.trim()))
      }
    }
  }
  assert.ok(ids.size>=200)
  const sample={label:'Test',startId:'John.3.16',endId:'John.3.16',editionRanges:{drc:null}}
  assert.deepEqual(resolveStudyAlongReference(db,sample,'drc'),{available:false,rows:[],missingIds:[]})
  assert.throws(()=>resolveStudyAlongReference(db,sample,'kjv'),RangeError)
})
test('Prayer glossary and source catalogue carry separate evidence, dates and safe links',()=>{
  const ids=new Set()
  for(const g of prayerGlossary){
    assert.ok(!ids.has(g.id),g.id);ids.add(g.id)
    assert.ok(Object.hasOwn(prayerGlossaryEvidenceLabels,g.evidence))
    assert.equal(g.sceneEvidence,'unverified')
    assert.ok(g.witnessDate&&g.sourceLimit&&g.body&&g.sourceIds.length)
    for(const key of g.sourceIds)assert.ok(Object.hasOwn(studyAlongSources,key),key)
    for(const ref of g.references)for(const edition of editions)resolveStudyAlongReference(db,ref,edition)
  }
  for(const [id,s] of Object.entries(studyAlongSources)){
    const url=new URL(s.url)
    assert.ok(s.label&&s.kind,id)
    assert.match(s.checked,/^202[67]-\d{2}-\d{2}$/)
    assert.equal(url.protocol,'https:')
    assert.equal(url.username,'')
    assert.equal(url.password,'')
    assert.equal(url.port,'')
    assert.ok(!/[\p{Cc}\p{Cf}]/u.test(s.label),id)
  }
})
test('Across seasons, paths round-trip and progress retains old completion and unrelated backup',()=>{
  for(const e of studyAlongEpisodes){
    const p={name:'studyAlong',...(e.season===1?{}:{season:e.season}),episode:e.episode}
    assert.deepEqual(inPage(db,addressFor([p],'John.3.16','drc')),p)
  }
  const p={name:'studyAlong',section:'prayers',prayerId:prayerGlossary[0].id}
  assert.deepEqual(inPage(db,addressFor([p],'John.3.16','drc')),p)
  const backup='{"schema":1}',values=new Map([['versevale:1',backup],[studyAlongProgressKey,'["chosen-s1e1"]']])
  const storage={getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v)}
  assert.deepEqual(readStudyAlongProgress(storage),['chosen-s1e1'])
  const next=['chosen-s1e1','chosen-s6e6',studyAlongSeasons.at(-1).episodes[0].id,'chosen-s6e7']
  assert.equal(writeStudyAlongProgress(next,storage),true)
  assert.deepEqual(readStudyAlongProgress(storage),next.slice(0,3))
  assert.equal(values.get('versevale:1'),backup)
})
