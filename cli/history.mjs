// Read-only historical catalogue adapter, with no source fetch or personal state.
import {ReaderError, loadCorpus, editionCode} from './reader.mjs'
import {historicalEvidenceCategories as categories, historicalEvidenceNotice as notice,
  historicalEvidenceSources as sources} from '../src/historicalEvidenceData.js'
import {findHistoricalEvidence, historicalEvidenceById, evidenceClassLabel} from '../src/historicalEvidenceBrowse.js'

const overview=card=>({id:card.id,title:card.title,category:card.category,category_label:categories[card.category],
  date:card.date,evidence_class:card.evidenceClass})
const help='Use history list [category], history search <words>, or history <card-id>.'
export function history(input='',edition='drc'){
  if(typeof input!=='string'||input.length>512||/[\p{Cc}\p{Cf}\p{Cs}]/u.test(input))throw new ReaderError('Invalid historical evidence input.')
  const value=input.trim().toLowerCase()
  const [verb,...rest]=value.split(/\s+/)
  edition=editionCode(edition)
  if(value===''||verb==='list'||verb==='search'){
    const category=verb==='list'?(rest[0]??'all'):'all'
    const query=verb==='search'?rest.join(' '):''
    if((verb==='list'&&rest.length>1)||(verb==='search'&&(!query||query.length>120))||
      (category!=='all'&&!Object.hasOwn(categories,category)))throw new ReaderError(help)
    return {kind:'history-list',category,query,category_labels:categories,cards:findHistoricalEvidence(category,query).map(overview),notice}
  }
  if(rest.length||!/^[-a-z0-9]{1,80}$/.test(verb))throw new ReaderError(help)
  const card=historicalEvidenceById(verb)
  if(!card)throw new ReaderError('Historical evidence card not found. Use history list.')
  const db=loadCorpus()
  return {kind:'history-card',...overview(card),establishes:card.establishes,limitations:card.limitations,edition,
    references:card.references.map(id=>({id,reader_reference:db.get(id)?.[edition]?db.get(id).ref:null,available:Boolean(db.get(id)?.[edition])})),
    atlas_places:card.atlasPlaces,sources:card.sourceIds.map(id=>({id,...sources[id]})),notice}
}
export function renderHistory(result){
  if(result.kind==='history-list')return ['Historical evidence catalogue','',
    ...Object.entries(result.category_labels).map(([key,label])=>key+' — '+label),
    '',result.cards.length+' matching cards',...result.cards.map(card=>card.id+' — '+card.title+' ('+card.date+')'),
    '',help,'',result.notice].join('\n')
  if(result.kind==='history-card')return [result.title,result.category_label+' · '+evidenceClassLabel(result.evidence_class),result.date,'',
    'What the source establishes',result.establishes,'','Limits and uncertainty',result.limitations,'',
    'Related Scripture ('+result.edition+') — contextual reading:',
    ...result.references.map(ref=>ref.available?'read '+ref.reader_reference:ref.id+' — unavailable in this edition'),
    '', 'Atlas context: '+(result.atlas_places.join(', ')||'Not mapped'),'', 'Sources (links only):',
    ...result.sources.flatMap(source=>[source.label+' — '+source.url,source.locator+' · checked '+source.checked+' UTC',source.access]),
    '',result.notice].join('\n')
  throw new ReaderError('Unexpected historical evidence result.')
}
