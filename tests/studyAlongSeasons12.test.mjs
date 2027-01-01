import {test} from 'node:test'
import assert from 'node:assert/strict'
import {sources,episodes,additionalCards} from '../src/studyAlongSeasons12.js'
import {resolveStudyAlongReference,studyAlongEpisodes,studyAlongSources,studyAlongRelationLabels} from '../src/studyAlongData.js'
import {loadCorpus} from '../cli/reader.mjs'
import {versions} from '../src/scripture.js'

const db=loadCorpus(), editions=Object.keys(versions)
const additions=Object.values(additionalCards).flat()
const season2Cards=episodes.flatMap(e=>e.cards)
const cards=[...additions,...season2Cards]

test('Season 1 enrichment and all eight Season 2 episodes preserve stable independent identities',()=>{
  assert.equal(additions.length,21)
  assert.equal(season2Cards.length,30)
  assert.deepEqual(Object.keys(additionalCards),Array.from({length:8},(_,i)=>'chosen-s1e'+(i+1)))
  const base=studyAlongEpisodes.filter(e=>e.season===1)
  const baseIds=new Set([
    ...Array.from({length:8},(_,i)=>['chosen-s1e'+(i+1)+'-related','chosen-s1e'+(i+1)+'-context']).flat(),
    'chosen-s1e2-kiddush','chosen-s1e3-shema','chosen-s1e5-catholic-marriage','chosen-s1e7-catholic-typology',
  ])
  for(const id of baseIds)assert.ok(base.some(e=>e.cards.some(c=>c.id===id)),id)
  const ids=new Set()
  for(const [id,list] of Object.entries(additionalCards)){
    assert.ok(base.some(e=>e.id===id))
    assert.ok(list.length)
    for(const c of list)assert.ok(c.id.startsWith(id+'-'))
  }
  episodes.forEach((e,i)=>{
    assert.deepEqual([e.id,e.season,e.episode],['chosen-s2e'+(i+1),2,i+1])
    assert.ok(e.tags.length&&e.summary.trim()&&e.cards.length)
    for(const c of e.cards)assert.ok(c.id.startsWith(e.id+'-'))
  })
  for(const c of cards){
    assert.ok(!baseIds.has(c.id)&&!ids.has(c.id),c.id)
    ids.add(c.id)
    assert.ok(Object.hasOwn(studyAlongRelationLabels,c.type))
    assert.equal(c.confidence,c.type==='official-related'?'official':'contextual')
    assert.ok(c.title.trim()&&c.body.trim()&&c.question.endsWith('?'))
    assert.ok(c.references.length)
    assert.equal(new Set(c.sourceIds).size,c.sourceIds.length)
    assert.ok(c.sourceIds.every(id=>sources[id]),c.id)
    assert.ok(c.sourceIds.some(id=>sources[id].kind==='scripture'),c.id)
    if(c.type==='jewish-prayer')assert.ok(c.sourceIds.some(id=>['jewish-text','historical-context'].includes(sources[id].kind)),c.id)
    if(c.type==='catholic-interpretation')assert.ok(c.sourceIds.some(id=>sources[id].kind==='catholic-teaching'),c.id)
  }
})

test('Exact Season 2 official episode metadata; two unverified Related Scripture fields remain suggested only',()=>{
  const directory='https://watch.thechosen.tv/seasons/season-2'
  const metadata=[
    ['Thunder',null,directory],
    ['I Saw You',['John.1.43','John.1.51'],'https://watch.thechosen.tv/episode/season-2-episode-2-i-saw-you'],
    ['Matthew 4:24',null,directory],
    ['The Perfect Opportunity',['John.5.2','John.5.15'],'https://watch.thechosen.tv/video/184683594356?language=ar'],
    ['Spirit',['Luke.8.26','Luke.8.29'],'https://watch.thechosen.tv/episode/season-2-episode-5-spirit'],
    ['Unlawful',['1Sam.21.1','1Sam.21.6'],'https://watch.thechosen.tv/video/184683594358'],
    ['Reckoning',['Luke.11.1','Luke.11.4'],'https://watch.thechosen.tv/video/184683594359'],
    ['Beyond Mountains',['Matt.5.2','Matt.5.11'],'https://watch.thechosen.tv/video/184683594360'],
  ]
  episodes.forEach((e,i)=>{
    const [title,range,url]=metadata[i]
    assert.equal(e.title,title)
    assert.equal(sources[e.episodeSource].url,url)
    const roundtable=sources[e.roundtableSource]
    assert.equal(roundtable.url,directory)
    assert.equal(roundtable.kind,'official-roundtable')
    assert.ok(roundtable.label.includes('S2 E'+(i+1)))
    assert.match(roundtable.label,/season directory/)
    const official=e.cards.filter(c=>c.type==='official-related')
    if(range){
      assert.equal(sources[e.episodeSource].kind,'official-episode')
      assert.equal(official.length,1)
      assert.equal(official[0].references.length,1)
      assert.deepEqual([official[0].references[0].startId,official[0].references[0].endId],range)
      assert.ok(official[0].sourceIds.includes(e.episodeSource))
    }else{
      assert.equal(sources[e.episodeSource].kind,'official-catalog')
      assert.equal(official.length,0)
      assert.match(e.summary,/unverified|not independently resolved/)
      assert.ok(e.cards.some(c=>c.type==='suggested-context'))
    }
  })
})

test('Every source is dated HTTPS metadata with a scoped unique identifier and verified domain',()=>{
  const domains={
    'official-catalog':['watch.thechosen.tv'],'official-episode':['watch.thechosen.tv'],
    'official-roundtable':['watch.thechosen.tv'],'distributor':['www.primevideo.com'],
    'scripture':['bible.usccb.org'],'jewish-text':['www.sefaria.org','sugya.org','he.wikisource.org'],
    'historical-text':['lexundria.com','www.newadvent.org'],
    'historical-context':['artsandculture.google.com','www.nli.org.il','www.chabad.org','opensiddur.org'],
    'catholic-teaching':['www.vatican.va'],
  }
  const used=new Set(['s12-season2-catalog'])
  for(const e of episodes){used.add(e.episodeSource);used.add(e.roundtableSource)}
  for(const c of cards)for(const id of c.sourceIds)used.add(id)
  assert.equal(Object.keys(sources).length,103)
  for(const [id,source] of Object.entries(sources)){
    assert.match(id,/^s12-[a-z0-9-]+$/)
    // Before aggregation the source is absent; after integration it must be identical.
    if(Object.hasOwn(studyAlongSources,id)) assert.deepEqual(studyAlongSources[id],source)
    assert.ok(used.has(id),id)
    assert.equal(source.checked,'2026-12-31')
    assert.ok(source.label.trim())
    const u=new URL(source.url)
    assert.equal(u.protocol,'https:')
    assert.equal(u.username,'')
    assert.equal(u.password,'')
    assert.equal(u.port,'')
    assert.ok(domains[source.kind]?.includes(u.hostname),id)
  }
})

test('All 84 ranges address complete exact rows in five editions; no fallback or implicit numbering guess',()=>{
  let references=0,mapped=0
  const expected=new Map([
    ['Ps.90.1|Ps.90.4','Ps.91.1|Ps.91.4'],
    ['Ps.103.14|Ps.103.15','Ps.104.14|Ps.104.15'],
    ['Ps.132.1|Ps.132.3','Ps.133.1|Ps.133.3'],
    ['Ps.43.2|Ps.43.5','Ps.44.1|Ps.44.4'],
    ['Ps.62.2|Ps.62.3','Ps.63.1|Ps.63.2'],
    ['Ps.103.33|Ps.103.34','Ps.104.33|Ps.104.34'],
    ['Ps.2.12|Ps.2.13','Ps.2.12|Ps.2.12'],
    ['Ps.101.2|Ps.101.3','Ps.102.1|Ps.102.2'],
    ['Ps.138.7|Ps.138.8','Ps.139.7|Ps.139.8'],
    ['Ps.68.10|Ps.68.10','Ps.69.9|Ps.69.9'],
    ['Ps.106.19|Ps.106.22','Ps.107.19|Ps.107.22'],
    ['Ps.7.2|Ps.7.3','Ps.7.1|Ps.7.2'],
    ['Ps.19.8|Ps.19.8','Ps.20.7|Ps.20.7'],
    ['Ps.138.15|Ps.138.16','Ps.139.15|Ps.139.16'],
  ])
  const seen=new Set()
  for(const c of cards)for(const r of c.references){
    references++
    if(r.startId.startsWith('Ps.')){
      mapped++
      assert.deepEqual(Object.keys(r.editionRanges),editions)
      const key=r.startId+'|'+r.endId
      seen.add(key)
      assert.ok(expected.has(key),r.label)
      for(const ed of ['drc','vul','cpdv']) {
        assert.deepEqual(r.editionRanges[ed],{label:r.label,startId:r.startId,endId:r.endId})
      }
      for(const ed of ['kjv','web']){
        const range=r.editionRanges[ed]
        assert.equal(range.startId+'|'+range.endId,expected.get(key))
      }
    }else assert.equal(r.editionRanges,undefined)
    for(const ed of editions){
      const selected=r.editionRanges?.[ed]||r
      const result=resolveStudyAlongReference(db,selected,ed)
      assert.equal(result.available,true,c.id+' '+selected.label+' '+ed)
      assert.deepEqual(result.missingIds,[])
      assert.equal(result.rows[0].id,selected.startId)
      assert.equal(result.rows.at(-1).id,selected.endId)
      for(const row of result.rows){
        assert.ok(row[ed].trim())
        if(!r.editionRanges){
          assert.equal(db.parallel(row,'drc',ed)?.id,row.id)
          assert.equal(db.parallel(row,ed,'drc')?.id,row.id)
        }
      }
    }
  }
  assert.equal(references,84)
  assert.equal(mapped,18)
  assert.deepEqual(seen,new Set(expected.keys()))
  // A split traditional Psalm verse has no identical row in both canons.
  const split=additionalCards['chosen-s1e7'].find(c=>c.id==='chosen-s1e7-royal-psalm').references[0]
  assert.equal(resolveStudyAlongReference(db,split.editionRanges.drc,'drc').rows.length,2)
  assert.equal(resolveStudyAlongReference(db,split.editionRanges.kjv,'kjv').rows.length,1)
  const {editionRanges,...traditionalOnly}=split
  assert.equal(resolveStudyAlongReference(db,traditionalOnly,'kjv').available,false,
    'the traditional range must not be used for modern-numbered selection')
})
