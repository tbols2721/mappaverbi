import {test} from 'node:test'
import assert from 'node:assert/strict'
import {studyAlongEpisodes,studyAlongSources,studyAlongRelationLabels,resolveStudyAlongReference} from '../src/studyAlongData.js'
import {versions} from '../src/scripture.js'
import {loadCorpus} from '../cli/reader.mjs'

const db = loadCorpus()
const editionCodes = Object.keys(versions)
const episodeMetadata = [
  ['I Have Called You By Name','Isaiah 43:1','Isa.43.1','Isa.43.1','https://watch.thechosen.tv/video/184683594334?language=en'],
  ['Shabbat','Exodus 20:8–11','Exod.20.8','Exod.20.11','https://watch.thechosen.tv/episode/season-1-episode-2-shabbat'],
  ['Jesus Loves The Little Children','Mark 10:13–16','Mark.10.13','Mark.10.16','https://watch.thechosen.tv/episode/season-1-episode-3-jesus-loves-the-little-children'],
  ['The Rock On Which It Is Built','John 1:40–41','John.1.40','John.1.41','https://watch.thechosen.tv/episode/season-1-episode-4-the-rock-on-which-it-is-built'],
  ['The Wedding Gift','Luke 2:41–49','Luke.2.41','Luke.2.49','https://watch.thechosen.tv/episode/season-1-episode-5-the-wedding-gift'],
  ['Indescribable Compassion','Mark 1:40–44','Mark.1.40','Mark.1.44','https://watch.thechosen.tv/episode/season-1-episode-6-indescribable-compassion'],
  ['Invitations','Numbers 21:4–9','Num.21.4','Num.21.9','https://watch.thechosen.tv/video/184683594340'],
  ['I Am He','Matthew 9:10–13','Matt.9.10','Matt.9.13','https://watch.thechosen.tv/video/184683594341'],
]

test('Season 1 publishes exactly eight ordered, stable episode IDs and official reference ranges',()=>{
  assert.equal(studyAlongEpisodes.length,8)
  studyAlongEpisodes.forEach((episode,i)=>{
    const [title,label,startId,endId,url] = episodeMetadata[i]
    assert.deepEqual([episode.id,episode.season,episode.episode,episode.title],['chosen-s1e'+(i+1),1,i+1,title])
    assert.equal(studyAlongSources[episode.episodeSource].url,url)
    assert.equal(studyAlongSources[episode.episodeSource].kind,'official-episode')
    const official=episode.cards.filter(card=>card.type==='official-related')
    assert.equal(official.length,1)
    assert.equal(official[0].confidence,'official')
    assert.deepEqual(official[0].references,[{label,startId,endId}])
    assert.ok(official[0].sourceIds.includes(episode.episodeSource))
    const roundtable=studyAlongSources[episode.roundtableSource]
    assert.equal(roundtable.kind,'official-roundtable')
    assert.ok(roundtable.label.includes('S1 E'+(i+1)))
    if(i) assert.match(roundtable.label,/season directory/)
  })
})

test('Twenty cards have distinct IDs, explicit evidence classes, original question and sources',()=>{
  const counts = {}, ids = new Set()
  for(const episode of studyAlongEpisodes){
    assert.ok(episode.summary.trim())
    assert.ok(episode.tags.length)
    for(const card of episode.cards){
      assert.ok(card.id.startsWith(episode.id+'-'))
      assert.ok(!ids.has(card.id),'duplicate card ID '+card.id)
      ids.add(card.id)
      counts[card.type]=(counts[card.type]||0)+1
      assert.ok(Object.hasOwn(studyAlongRelationLabels,card.type))
      assert.ok(card.title.trim()&&card.body.trim()&&card.question.trim())
      assert.ok(card.question.endsWith('?'))
      assert.equal(card.confidence,card.type==='official-related'?'official':'contextual')
      assert.ok(card.references.length)
      assert.ok(card.sourceIds.length>=1)
      assert.equal(new Set(card.sourceIds).size,card.sourceIds.length)
      const sources=card.sourceIds.map(id=>studyAlongSources[id])
      assert.ok(sources.every(Boolean))
      assert.ok(sources.some(source=>source.kind==='scripture'))
      if(card.type==='jewish-prayer') assert.ok(sources.some(source=>source.kind==='jewish-text'))
      if(card.type==='catholic-interpretation') assert.ok(sources.some(source=>source.kind==='catholic-teaching'))
      if(card.type!=='official-related') assert.ok(sources.every(source=>source.kind!=='official-episode'))
    }
  }
  assert.deepEqual(counts,{'official-related':8,'suggested-context':8,'jewish-prayer':2,'catholic-interpretation':2})
})

test('Source metadata uses dated HTTPS provenance with no remote code or unverified roundtable URLs',()=>{
  const permitted={
    'official-catalog':'watch.thechosen.tv','official-episode':'watch.thechosen.tv',
    'official-roundtable':'watch.thechosen.tv','scripture':'bible.usccb.org',
    'jewish-text':'www.sefaria.org','catholic-teaching':'www.vatican.va',
  }
  for(const [id,source] of Object.entries(studyAlongSources)){
    assert.match(id,/^[a-z0-9-]+$/)
    assert.ok(source.label.trim())
    assert.equal(source.checked,'2026-12-31')
    const url=new URL(source.url)
    assert.equal(url.protocol,'https:')
    assert.equal(url.hostname,permitted[source.kind])
    assert.equal(url.username,'')
    assert.equal(url.password,'')
    assert.equal(url.port,'')
    if(source.kind==='official-roundtable'&&id!=='chosen-s1e1-roundtable')
      assert.equal(url.href,'https://watch.thechosen.tv/season/season-1')
  }
})

test('All references resolve each exact verse in every edition without substituting numbering or version',()=>{
  let count=0
  for(const episode of studyAlongEpisodes) for(const card of episode.cards) for(const reference of card.references){
    const start=db.get(reference.startId), end=db.get(reference.endId)
    for(const edition of editionCodes){
      const resolved=resolveStudyAlongReference(db,reference,edition)
      assert.equal(resolved.available,true,reference.label+' '+edition)
      assert.deepEqual(resolved.missingIds,[])
      assert.equal(resolved.rows.length,end.n-start.n+1)
      for(const [i,row] of resolved.rows.entries()){
        assert.equal(row.id,start.id.slice(0,start.id.lastIndexOf('.')+1)+(start.n+i))
        assert.equal(row,db.get(row.id))
        assert.ok(row[edition].trim())
        assert.equal(db.parallel(row,'drc',edition)?.id,row.id,reference.label+' '+edition)
        assert.equal(db.parallel(row,edition,'drc')?.id,row.id,reference.label+' '+edition)
      }
      count++
    }
  }
  assert.ok(count>=20*editionCodes.length)
})

test('Missing edition coverage fails closed, including a single missing verse inside a present range',()=>{
  const catholic={label:'2 Maccabees 12:44–46',startId:'2Macc.12.44',endId:'2Macc.12.46'}
  for(const edition of ['drc','vul','cpdv']) assert.equal(resolveStudyAlongReference(db,catholic,edition).available,true)
  for(const edition of ['kjv','web']) assert.deepEqual(resolveStudyAlongReference(db,catholic,edition),
    {available:false,rows:[],missingIds:['2Macc.12.44','2Macc.12.45','2Macc.12.46']})
  const gap={label:'Acts 8:36–38',startId:'Acts.8.36',endId:'Acts.8.38'}
  assert.equal(resolveStudyAlongReference(db,gap,'drc').available,true)
  assert.deepEqual(resolveStudyAlongReference(db,gap,'web'),{available:false,rows:[],missingIds:['Acts.8.37']})
})

test('Malformed references, unsupported editions, reversed or cross-chapter ranges reject',()=>{
  for(const bad of [null,{}, {startId:'John.3.0',endId:'John.3.1'},
    {startId:'John.3.99',endId:'John.3.99'}, {startId:'John.3.2',endId:'John.3.1'},
    {startId:'John.3.1',endId:'John.4.1'}, {startId:'John.3.1\n',endId:'John.3.1'}]){
    assert.throws(()=>resolveStudyAlongReference(db,bad,'drc'),RangeError)
  }
  for(const bad of ['constructor','toString','NIV','',null,{}]){
    assert.throws(()=>resolveStudyAlongReference(db,{startId:'John.3.1',endId:'John.3.1'},bad),RangeError)
  }
})
