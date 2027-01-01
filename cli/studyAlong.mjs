// Read-only adapter over the shared Season 1 study dataset. No corpus copy,
// network access, media, saved progress, or selection changes.
import { ReaderError, loadCorpus, editionCode } from './reader.mjs'

const NOTICE = 'Season 1 study companion. Official episode-related passages are not verified scene-by-scene dialogue or prayer transcripts. Suggested context and interpretation are separate study aids. Source links are printed only; never opened.'
const confidenceLabels = Object.freeze({
  official: 'Official episode-related source',
  contextual: 'Contextual study aid, not official episode verification'
})

export async function studyAlong(input='',edition='drc') {
  if(typeof input!=='string'||input.length>512||/[\p{Cc}\p{Cf}\p{Cs}]/u.test(input))
    throw new ReaderError('Invalid Study Along input.')
  const selection=input.trim().toLowerCase()
  const match=selection.match(/^(?:chosen-)?s1e([1-8])$|^([1-8])$/)
  if(selection!==''&&selection!=='list'&&!match)
    throw new ReaderError('Use study-along list or study-along S1E1 through S1E8. Only Season 1 is available.')
  edition=editionCode(edition)
  const {studyAlongEpisodes,studyAlongSources,studyAlongRelationLabels,resolveStudyAlongReference}=await import('../src/studyAlongData.js')
  const source=id=>{
    if(!Object.hasOwn(studyAlongSources,id))throw new ReaderError('Study Along source not found in bundled data.')
    const {label,url,kind,checked}=studyAlongSources[id]
    return {id,label,url,kind,checked}
  }
  const overview=episode=>({
    id:episode.id,season:episode.season,episode:episode.episode,title:episode.title,
    episode_source:source(episode.episodeSource),roundtable_source:source(episode.roundtableSource)
  })
  if(!match)return {kind:'study-along-list',season:1,episodes:studyAlongEpisodes.map(overview),notice:NOTICE}

  const episode=studyAlongEpisodes.find(item=>item.id==='chosen-s1e'+(match[1]??match[2]))
  if(!episode)throw new ReaderError('Episode not found in the bundled Season 1 study data.')
  const db=loadCorpus()
  const reference=ref=>{
    const {available,rows,missingIds}=resolveStudyAlongReference(db,ref,edition)
    // Use precisely the corpus row labels for the current edition. Do not map
    // a modern chapter/verse to a different passage or substitute a translation.
    const first=rows[0],last=rows.at(-1)
    return {...ref,available,missing_ids:missingIds,reader_reference:
      available&&first&&last?(first.id===last.id?first.ref:first.ref+'–'+last.n):null}
  }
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
export function renderStudyAlong(result) {
  if(result.kind==='study-along-list')return [
    'Study Along — The Chosen, Season 1','',
    ...result.episodes.map(ep=>'S1E'+ep.episode+'  '+ep.title),
    '', 'Inspect an episode: study-along S1E1 (or study-along 1)', '',result.notice
  ].join('\n')
  if(result.kind==='study-along-episode')return [
    'Study Along — The Chosen, S1E'+result.episode+' — '+result.title,'',
    result.summary,'Selected reader edition: '+result.edition,'','Episode source: '+sourceLine(result.episode_source),
    'Roundtable source: '+sourceLine(result.roundtable_source),'',
    ...result.cards.flatMap(card=>[
      card.relation+' · '+card.title,card.confidence_label,card.body,
      ...card.references.map(ref=>ref.available
        ?'Passage: '+ref.label+' | Reader: read '+ref.reader_reference
        :'Passage: '+ref.label+' | Not fully available in '+result.edition+' (no substitute)'),
      'Study question: '+card.question,
      ...card.sources.map(item=>'Source: '+sourceLine(item)),''
    ]),result.notice
  ].join('\n')
  throw new ReaderError('Unexpected Study Along result.')
}
