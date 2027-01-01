import {test} from 'node:test'
import assert from 'node:assert/strict'
import {studyAlongEpisodes56 as episodes,studyAlongSources56 as sources} from '../src/studyAlongSeasons56.js'
import {studyAlongRelationLabels,resolveStudyAlongReference} from '../src/studyAlongData.js'
import {versions} from '../src/scripture.js'
import {loadCorpus} from '../cli/reader.mjs'

const titles5=['Entry','House of Cards','Woes','The Same Coin','Because of Me','Reunions','The Upper Room Part I','The Upper Room Part II']
const titles6=['Dawning','2:30am - 4:00am','4:00am - 5:00am','5:00am - 6:00am','6:00am - 7:00am','7:00am - 8:30am']
const verified=[
  ['John.16.16','John.16.32'],['John.15.18','John.15.25'],
  ['John.14.1','John.14.29'],['John.13.21','John.13.36'],
  ['Luke.22.21','Luke.22.30'],['Mark.14.22','Mark.14.25'],
  ['John.13.1','John.13.17'],
]
test('Seasons 5–6 list all 14 verified catalog entries; official readings are not inferred',()=>{
  assert.equal(episodes.length,14)
  episodes.forEach((episode,i)=>{
    const s=i<8?5:6,n=i<8?i+1:i-7
    assert.deepEqual([episode.id,episode.season,episode.episode,episode.title],['chosen-s'+s+'e'+n,s,n,(s===5?titles5:titles6)[n-1]])
    const official=episode.cards.filter(card=>card.type==='official-related')
    assert.equal(official.length,i<7?1:0)
    if(i<7){
      assert.deepEqual(official[0].references.map(({startId,endId})=>[startId,endId]),[verified[i]])
      assert.ok(official[0].sourceIds.includes(episode.episodeSource))
    }
    assert.ok(sources[episode.episodeSource])
    const discussion=sources[episode.roundtableSource]
    assert.ok(discussion)
    if(s===6){
      assert.match(discussion.label,/Aftershow.*Bible Roundtable not verified/)
      assert.equal(discussion.kind,'official-catalog')
      assert.match(sources[episode.episodeSource].label,/Apple TV.*episode catalog/)
      assert.equal(sources[episode.episodeSource].kind,'distributor')
    }else assert.equal(discussion.kind,'official-roundtable')
  })
})
test('All cards preserve unique IDs, source types, original questions and distinctions',()=>{
  const seen=new Set(),used=new Set(),counts={}
  for(const ep of episodes){
    assert.ok(ep.summary.trim()&&ep.tags.length)
    used.add(ep.episodeSource);used.add(ep.roundtableSource)
    for(const card of ep.cards){
      assert.ok(card.id.startsWith('s56-s'+ep.season+'e'+ep.episode+'-'))
      assert.ok(!seen.has(card.id))
      seen.add(card.id)
      counts[card.type]=(counts[card.type]||0)+1
      assert.ok(Object.hasOwn(studyAlongRelationLabels,card.type))
      assert.ok(card.title.trim()&&card.body.trim()&&card.question.endsWith('?'))
      assert.equal(card.confidence,card.type==='official-related'?'official':'contextual')
      assert.ok(card.references.length&&card.sourceIds.length)
      assert.equal(new Set(card.sourceIds).size,card.sourceIds.length)
      const provenance=card.sourceIds.map(id=>{used.add(id);return sources[id]})
      assert.ok(provenance.every(Boolean))
      assert.ok(provenance.some(src=>src.kind==='scripture'))
      if(card.type==='jewish-prayer') assert.ok(provenance.some(src=>['jewish-text','historical-study'].includes(src.kind)))
      if(card.type==='catholic-interpretation') assert.ok(provenance.some(src=>src.kind==='catholic-teaching'))
      if(card.type!=='official-related') assert.ok(provenance.every(src=>src.kind!=='official-episode'))
    }
  }
  assert.deepEqual(counts,{'official-related':7,'jewish-prayer':10,'suggested-context':29,'catholic-interpretation':13})
  assert.deepEqual([...used].sort(),Object.keys(sources).sort())
})
test('Every source has explicit HTTPS provenance, no credentials, and known source kind',()=>{
  const hosts={
    'official-catalog':['watch.thechosen.tv','www.thechosen.tv'],
    'distributor':['www.primevideo.com','tv.apple.com'],
    'official-episode':['watch.thechosen.tv'],
    'official-roundtable':['watch.thechosen.tv'],
    'scripture':['bible.usccb.org'],
    'jewish-text':['www.sefaria.org','sugya.org'],
    'historical-study':['www.jtsa.edu','www.cambridge.org','searcharchives.bl.uk','schechter.edu','www.deadseascrolls.org.il','brill.com'],
    'catholic-teaching':['www.vatican.va'],
  }
  for(const [id,source] of Object.entries(sources)){
    assert.match(id,/^s56-[a-z0-9-]+$/)
    assert.equal(source.checked,'2026-12-31')
    assert.ok(source.label.trim())
    const url=new URL(source.url)
    assert.equal(url.protocol,'https:')
    assert.equal(url.username,'')
    assert.equal(url.password,'')
    assert.equal(url.port,'')
    assert.ok(hosts[source.kind].includes(url.hostname),id)
  }
})
test('Every exact reference resolves for all five editions including explicit Psalm numbering',()=>{
  const db=loadCorpus(),editionCodes=Object.keys(versions)
  let count=0
  for(const episode of episodes)for(const card of episode.cards)for(const reference of card.references){
    if(reference.editionRanges)assert.deepEqual(Object.keys(reference.editionRanges).sort(),editionCodes.sort())
    for(const edition of editionCodes){
      const ref=reference.editionRanges?.[edition]??reference
      const start=db.get(ref.startId),end=db.get(ref.endId)
      assert.ok(start&&end,ref.label+' '+edition)
      const result=resolveStudyAlongReference(db,ref,edition)
      assert.equal(result.available,true,ref.label+' '+edition)
      assert.deepEqual(result.missingIds,[])
      assert.equal(result.rows.length,end.n-start.n+1)
      result.rows.forEach((row,i)=>{
        assert.equal(row.id,start.id.slice(0,start.id.lastIndexOf('.')+1)+(start.n+i))
        assert.equal(row,db.get(row.id))
        assert.ok(row[edition].trim())
      })
      count++
    }
  }
  assert.equal(count,485)
})
test('Representative Psalm numbering differences are explicit instead of using the same numeric IDs',()=>{
  const ref=(id)=>episodes.flatMap(e=>e.cards).find(c=>c.id===id).references[0]
  const mappings=[
    ['s56-s5e1-hallel','Ps.117.19','Ps.117.23','Ps.118.19','Ps.118.23'],
    ['s56-s5e3-morning-psalm','Ps.5.2','Ps.5.13','Ps.5.1','Ps.5.12'],
    ['s56-s6e2-hashkiveinu','Ps.4.9','Ps.4.10','Ps.4.8','Ps.4.8'],
    ['s56-s6e5-lament-and-praise','Ps.21.2','Ps.21.9','Ps.22.1','Ps.22.8'],
  ]
  for(const [id,ts,te,ms,me] of mappings){
    const r=ref(id)
    for(const code of ['drc','vul','cpdv'])assert.deepEqual([r.editionRanges[code].startId,r.editionRanges[code].endId],[ts,te])
    for(const code of ['kjv','web'])assert.deepEqual([r.editionRanges[code].startId,r.editionRanges[code].endId],[ms,me])
  }
})
