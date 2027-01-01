// Read-only adapter over the shared Study Along catalog. No corpus copy,
// network access, media, saved progress, or selection changes.
import { ReaderError, loadCorpus, editionCode } from './reader.mjs'

const NOTICE = 'Independent Study Along companion. Official episode-related passages are not verified scene-by-scene dialogue or prayer transcripts. Suggested context and interpretation are separate study aids. Source links are printed only; never opened.'
const confidenceLabels = Object.freeze({
  official: 'Official episode-related source',
  contextual: 'Contextual study aid, not official episode verification'
})

export async function studyAlong(input='',edition='drc') {
  if(typeof input!=='string'||input.length>512||/[\p{Cc}\p{Cf}\p{Cs}]/u.test(input))
    throw new ReaderError('Invalid Study Along input.')
  const selection=input.trim().toLowerCase()
  edition=editionCode(edition)
  const {studyAlongSources,studyAlongRelationLabels,resolveStudyAlongReference,
    referenceForEdition,studyAlongSeasons,episodeToken,findStudyAlongEpisode,
    prayerGlossary,prayerGlossaryEvidenceLabels}=await import('../src/studyAlongCatalog.js')
  const source=id=>{
    if(!Object.hasOwn(studyAlongSources,id))throw new ReaderError('Study Along source not found in bundled data.')
    const {label,url,kind,checked}=studyAlongSources[id]
    return {id,label,url,kind,checked}
  }
  const overview=episode=>({
    id:episode.id,token:episodeToken(episode),season:episode.season,episode:episode.episode,title:episode.title,
    episode_source:source(episode.episodeSource),roundtable_source:episode.roundtableSource?source(episode.roundtableSource):null
  })
  const list=selection.match(/^list(?: +(s[1-6]|specials))?$/)
  if(selection===''||list){
    const filter=list?.[1]
    const groups=studyAlongSeasons.filter(g=>!filter||g.season===(filter==='specials'?0:Number(filter.slice(1))))
      .map(g=>({season:g.season,label:g.label,episodes:g.episodes.map(overview)}))
    return {kind:'study-along-list',season:filter?groups[0]?.season:null,
      groups,episodes:groups.flatMap(g=>g.episodes),notice:NOTICE}
  }
  const prayerOverview=entry=>({id:entry.id,title:entry.title,family:entry.family,evidence:entry.evidence,
    evidence_label:prayerGlossaryEvidenceLabels[entry.evidence]})
  if(selection==='prayers')return {kind:'study-along-prayers',prayers:prayerGlossary.map(prayerOverview),notice:NOTICE}
  const prayerMatch=selection.match(/^prayer +(prayer-[a-z0-9]+(?:-[a-z0-9]+)*)$/)
  const prayer=prayerMatch&&prayerGlossary.find(entry=>entry.id===prayerMatch[1])
  const episode=findStudyAlongEpisode(selection)
  if(!prayer&&!episode)throw new ReaderError('Use study-along list, list S3, list SPECIALS, S3E2, SPECIAL-2, prayers, or prayer <id>.')
  const db=loadCorpus()
  const reference=ref=>{
    const {available,rows,missingIds}=resolveStudyAlongReference(db,ref,edition)
    const mapped=referenceForEdition(ref,edition)
    // Keep the canonical reference and distinguish the exact selected-edition
    // range. Never substitute another translation or chapter.
    const first=rows[0],last=rows.at(-1)
    return {...ref,selected_range:mapped?{label:mapped.label,startId:mapped.startId,endId:mapped.endId}:null,
      available,missing_ids:missingIds,reader_reference:
      available&&first&&last?(first.id===last.id?first.ref:first.ref+'–'+last.n):null}
  }
  if(prayer)return {kind:'study-along-prayer',...prayerOverview(prayer),edition,witness_date:prayer.witnessDate,
    body:prayer.body,source_limit:prayer.sourceLimit,question:prayer.question,scene_evidence:prayer.sceneEvidence,
    references:prayer.references.map(reference),sources:prayer.sourceIds.map(source),notice:NOTICE}
  return {kind:'study-along-episode',...overview(episode),edition,summary:episode.summary,tags:episode.tags,
    cards:episode.cards.map(card=>({
      id:card.id,title:card.title,type:card.type,relation:studyAlongRelationLabels[card.type],
      confidence:card.confidence,confidence_label:confidenceLabels[card.confidence],
      body:card.body,question:card.question,
      references:card.references.map(reference),
      sources:card.sourceIds.map(source)
    })),notice:NOTICE}
}

const sourceLine=source=>source.label+' — '+source.url+(source.checked?' (checked '+source.checked+')':'')
const referenceLine=(ref,edition)=>{
  const label=ref.selected_range?.label??ref.label
  return 'Passage: '+label+(ref.available?' | Reader: read '+ref.reader_reference:
    ' | Not fully available in '+edition+' (no substitute)')
}
export function renderStudyAlong(result) {
  if(result.kind==='study-along-list')return [
    'Study Along — The Chosen','',
    ...result.groups.flatMap(group=>[group.label,...group.episodes.map(ep=>ep.token+'  '+ep.title),'']),
    'Inspect an episode: study-along S3E2 (or study-along 1 for S1E1)', '',result.notice
  ].join('\n')
  if(result.kind==='study-along-prayers')return [
    'Study Along — Prayer glossary','',
    ...result.prayers.map(item=>item.id+'  '+item.title+' | '+item.evidence_label),'',
    'Inspect an entry: study-along prayer prayer-shema','',result.notice
  ].join('\n')
  if(result.kind==='study-along-prayer')return [
    'Study Along — '+result.title,'',result.family,result.evidence_label,
    'Witness: '+result.witness_date,result.body,'Source limits: '+result.source_limit,
    'Scene evidence: '+result.scene_evidence,'Selected reader edition: '+result.edition,'',
    ...result.references.map(ref=>referenceLine(ref,result.edition)),
    'Study question: '+result.question,
    ...result.sources.map(item=>'Source: '+sourceLine(item)),'',result.notice
  ].join('\n')
  if(result.kind==='study-along-episode')return [
    'Study Along — The Chosen, '+result.token+' — '+result.title,'',
    result.summary,'Selected reader edition: '+result.edition,'','Episode source: '+sourceLine(result.episode_source),
    ...(result.roundtable_source?['Discussion source: '+sourceLine(result.roundtable_source)]:['No separately verified discussion source.']),'',
    ...result.cards.flatMap(card=>[
      card.relation+' · '+card.title,card.confidence_label,card.body,
      ...card.references.map(ref=>referenceLine(ref,result.edition)),
      'Study question: '+card.question,
      ...card.sources.map(item=>'Source: '+sourceLine(item)),''
    ]),result.notice
  ].join('\n')
  throw new ReaderError('Unexpected Study Along result.')
}
