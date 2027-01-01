// Offline, source-led reverse connections for the existing study catalogues.
// Exact means a catalogue reference explicitly includes this verse/edition,
// not proof of an event, an interpretation, or a show's scene. No text search,
// inferred places, network requests, or storage. DRC-only catalogue references
// are not silently remapped across a split or numbering offset.
import {versions} from './scripture.js'
import {studyAlongEpisodes,studyAlongSources,studyAlongRelationLabels,prayerGlossary,
  prayerGlossaryEvidenceLabels,referenceForEdition,resolveStudyAlongReference,episodeToken} from './studyAlongCatalog.js'
import {historicalEvidenceCards,historicalEvidenceSources,historicalEvidenceCategories} from './historicalEvidenceData.js'
import {courses,pathsFor} from './guidedStudies.js'
import {bookMaps} from './bibleMaps.js'
import {places as originalPlaces,layers as originalLayers} from './places.js'
import {exodusPlaces,exodusLayer,exodusChapters} from './atlasStudy.js'

const places={...originalPlaces,...exodusPlaces}
const layers={exodus:exodusLayer,...originalLayers}
const groups=['episodes','prayers','history','guided','atlas','scripture','suggestedGuided']
const MAX_LIMIT=64
export const connectionLimit=12
const cache=new WeakMap()
const compare=(a,b)=>a<b?-1:a>b?1:0
const own=(object,key)=>typeof key==='string'&&Object.hasOwn(object,key)
const validEdition=edition=>own(versions,edition)
const verseKey=id=>typeof id==='string'&&id.length<=40&&/^(?:[1-3])?[A-Za-z]+\.[1-9]\d*\.[1-9]\d*$/.test(id)
const knownPlace=place=>typeof place==='string'&&place.length<=100&&own(places,place)
const validDb=db=>db!==null&&typeof db==='object'&&typeof db.get==='function'&&typeof db.parallel==='function'&&Array.isArray(db.chapters)
const hasText=(row,edition)=>typeof row?.[edition]==='string'&&!!row[edition].trim()
const sourceSet=(ids,catalog)=>Object.freeze([...new Set(ids)].map(id=>{
  if(!own(catalog,id))throw new Error('Study connection has an unknown source: '+id)
  return Object.freeze({id,...catalog[id]})
}))
const singleSource=(id,[label,url],kind='guided-study-source')=>Object.freeze([Object.freeze({id,label,url,kind})])
const mapSources=Object.freeze([
  Object.freeze({id:'atlas-openbible',label:'OpenBible · Biblical geography (map credit)',url:'https://www.openbible.info/geo/',kind:'atlas-map-credit'}),
  Object.freeze({id:'atlas-pleiades',label:'Pleiades · Ancient places (map credit)',url:'https://pleiades.stoa.org/',kind:'atlas-map-credit'})
])
const regionLimit='Approximate geographic context; a map marker does not verify a precise ancient location or event.'
const sourcesFor=(row,sources)=>({...row,sourceIds:Object.freeze(sources.map(s=>s.id)),sources})
const target=(name,args)=>Object.freeze({name,...args})
function emptyBuckets(){return Object.fromEntries(groups.map(kind=>[kind,new Map()]))}
function put(index,key,group,item,refs=[]){
  if(!index.has(key))index.set(key,emptyBuckets())
  const bucket=index.get(key)[group]
  let entry=bucket.get(item.id)
  if(!entry){entry={item,refs:new Map()};bucket.set(item.id,entry)}
  for(const ref of refs)entry.refs.set([ref.edition,ref.startId,ref.endId,ref.label].join('|'),ref)
}
function refRecord({label,startId,endId},edition,sourceLabel=label){
  return Object.freeze({label,startId,endId,edition,sourceLabel,available:true})
}
function addRows(index,group,item,rows,ref){
  for(const row of rows)put(index,row.id,group,item,[ref])
}
// The existing historical, guided and map-pin IDs use DRC numbering. Offer
// another edition only when the source range resolves at the very same row
// IDs in both directions. A round trip with different IDs is not enough here:
// Psalm headings and split verses can be ambiguous. Study Along instead has
// its own explicit, audited editionRanges and handles those offsets below.
function identicalRow(db,row,edition){
  return hasText(row,'drc')&&hasText(row,edition)&&(
    edition==='drc'||(db.parallel(row,'drc',edition)?.id===row.id&&db.parallel(row,edition,'drc')?.id===row.id))
}
function drcRange(db,verseId,from,to,edition){
  const anchor=db.get(verseId)
  if(!anchor||!Number.isInteger(from)||!Number.isInteger(to)||from<1||to<from||anchor.n<from||anchor.n>to)return null
  const chapter=db.chapters[anchor.ci]
  const rows=chapter?.rows.slice(from-1,to)
  if(!rows||rows.length!==to-from+1||rows.some((r,i)=>r.n!==from+i||!identicalRow(db,r,edition)))return null
  const first=rows[0],last=rows.at(-1)
  const label=first.id===last.id?first.ref:chapter.label+':'+from+'–'+to
  return {rows,ref:refRecord({label,startId:first.id,endId:last.id},edition)}
}
function drcPoint(db,id,edition){
  const row=db.get(id)
  return row?drcRange(db,id,row.n,row.n,edition):null
}
function alongRanges(db,card,edition){
  const result=[]
  for(const reference of card.references){
    const resolved=resolveStudyAlongReference(db,reference,edition)
    if(!resolved.available)continue
    const range=referenceForEdition(reference,edition)
    result.push({rows:resolved.rows,ref:refRecord(range,edition,reference.label)})
  }
  return result
}
const layerFor=place=>Object.keys(layers).find(id=>layers[id][1].includes(place))
function pinTarget(place,chapter){
  const layer=chapter?'exodus':layerFor(place)
  return typeof layer==='string'?target('atlas',{place,layer,...(chapter?{chapter}:{})}):null
}
function guidedItem(course,step,index){
  return sourcesFor({kind:'guided',id:course.id+':'+index,title:step.title,
    subtitle:course.title+' · Reading '+(index+1),relation:'Guided study · Exact reading range',
    place:step.place,limits:step.context,target:target('paths',{course:course.id,step:index,preview:true})},
    singleSource('guided:'+course.id+':'+index,step.source))
}
function buildIndex(db,edition){
  const verses=new Map(),byPlace=new Map()
  for(const episode of studyAlongEpisodes)for(const card of episode.cards){
    const item=sourcesFor({kind:'episode',id:card.id,title:card.title,
      subtitle:episodeToken(episode)+' · '+episode.title,relation:studyAlongRelationLabels[card.type],
      evidence:card.confidence,limits:card.sourceLimit,episodeId:episode.id,
      target:target('studyAlong',{season:episode.season,episode:episode.episode,cardId:card.id,studyEdition:edition})},
      sourceSet(card.sourceIds,studyAlongSources))
    for(const {rows,ref} of alongRanges(db,card,edition))addRows(verses,'episodes',item,rows,ref)
  }
  for(const card of prayerGlossary){
    const item=sourcesFor({kind:'prayer',id:card.id,title:card.title,subtitle:card.family,
      relation:'Prayer context · '+(prayerGlossaryEvidenceLabels[card.evidence]||card.evidence),
      evidence:card.evidence,witnessDate:card.witnessDate,limits:card.sourceLimit,
      target:target('studyAlong',{section:'prayers',prayerId:card.id,studyEdition:edition})},
      sourceSet(card.sourceIds,studyAlongSources))
    for(const {rows,ref} of alongRanges(db,card,edition))addRows(verses,'prayers',item,rows,ref)
  }
  for(const card of historicalEvidenceCards){
    const item=sourcesFor({kind:'history',id:card.id,title:card.title,
      subtitle:historicalEvidenceCategories[card.category],relation:'Historical evidence · Contextual Scripture',
      evidence:card.evidenceClass,date:card.date,limits:card.limitations,
      target:target('historicalEvidence',{cardId:card.id,studyEdition:edition})},
      sourceSet(card.sourceIds,historicalEvidenceSources))
    const refs=[]
    for(const id of card.references){
      const range=drcPoint(db,id,edition)
      if(range){
        addRows(verses,'history',item,range.rows,range.ref)
        refs.push(range.ref)
      }
    }
    for(const place of card.atlasPlaces)if(knownPlace(place)){
      put(byPlace,place,'history',{...item,place,relation:'Historical evidence · Explicit regional context'},refs)
    }
  }
  for(const course of courses)for(const [index,step] of course.steps.entries()){
    const item=guidedItem(course,step,index)
    const range=drcRange(db,step.verse,step.from,step.to,edition)
    if(range)addRows(verses,'guided',item,range.rows,range.ref)
    if(knownPlace(step.place))put(byPlace,step.place,'guided',{...item,relation:'Guided study · Explicit place context'},range?[range.ref]:[])
  }
  // Only actual map-pin references. Never use the broad mapFor() chapter/book
  // fallback as evidence that a passage occurred at a particular place.
  const pins=[]
  for(const [,title,entries] of bookMaps)for(const [place,id,note] of entries)pins.push({place,id,note,title})
  for(const [place,entry] of Object.entries(places))if(entry[3]&&!exodusChapters.some(c=>c.place===place&&c.verse===entry[3]))
    pins.push({place,id:entry[3],note:entry[2],title:'Atlas display anchor'})
  for(const chapter of exodusChapters)pins.push({place:chapter.place,id:chapter.verse,note:chapter.uncertainty,title:chapter.title,chapter:chapter.chapter,source:chapter.source})
  for(const pin of pins){
    const {place,id,note,title,chapter,source}=pin
    if(!knownPlace(place)&&!(chapter&&place===null))continue
    const range=drcPoint(db,id,edition),to=pinTarget(place,chapter)
    if(!range||!to)continue
    const sources=source?singleSource('atlas-exodus:'+chapter,['USCCB · Exodus '+chapter,source],'scripture'):mapSources
    const identifier=chapter?'exodus:chapter-'+chapter:to.layer+':'+place
    const item=sourcesFor({kind:'atlas',id:identifier,title:place||title,subtitle:title,
      relation:place?'Atlas · Explicit reference pin':'Atlas · Chapter context (no event pin)',
      place,limits:note||regionLimit,target:to},sources)
    addRows(verses,'atlas',item,range.rows,range.ref)
    if(knownPlace(place)){
      const row=range.rows[0]
      const reading=sourcesFor({kind:'scripture',id:row.id,title:row.ref,
        subtitle:title,place,relation:'Atlas · Explicit Scripture reference',limits:note||regionLimit,
        target:target('study',{verse:row.id,edition})},sources)
      put(byPlace,place,'scripture',reading,[range.ref])
    }
  }
  return {verses,byPlace}
}
function indexFor(db,edition){
  let editions=cache.get(db)
  if(!editions){editions=new Map();cache.set(db,editions)}
  if(!editions.has(edition))editions.set(edition,buildIndex(db,edition))
  return editions.get(edition)
}
function sortItems(a,b){
  const x=a.item,y=b.item
  if(x.kind==='episode'&&y.kind==='episode'){
    const priority=Number(y.evidence==='official')-Number(x.evidence==='official')
    if(priority)return priority
    const season=(x.target.season||7)-(y.target.season||7)
    if(season)return season
    const episode=x.target.episode-y.target.episode
    if(episode)return episode
  }
  return compare(x.id,y.id)
}
function limitOf(options){
  const n=options?.limit
  return Number.isInteger(n)&&n>0?Math.min(n,MAX_LIMIT):connectionLimit
}
function output(buckets,options){
  const limit=limitOf(options),totals={},result={}
  for(const group of groups){
    const entries=[...(buckets?.[group]?.values()||[])].sort(sortItems)
    totals[group]=entries.length
    result[group]=Object.freeze(entries.slice(0,limit).map(({item,refs})=>Object.freeze({
      ...item,references:Object.freeze([...refs.values()].sort((a,b)=>compare(a.startId,b.startId)||compare(a.endId,b.endId)||compare(a.label,b.label)))
    })))
  }
  return Object.freeze({...result,totals:Object.freeze(totals)})
}
// A known reading may invite a broader guided-study topic. Preserve the
// existing explicit pathsFor() rule, but distinguish it from exact ranges.
function withSuggestions(db,row,edition,buckets){
  if(!identicalRow(db,row,edition))return buckets
  const exact=new Set([...(buckets?.guided?.values()||[])].map(x=>x.item.target.course))
  const candidates=pathsFor(row).filter(course=>course&&!exact.has(course.id))
  if(!candidates.length)return buckets
  const suggestions=new Map(),index=new Map([[row.id,{...buckets,suggestedGuided:suggestions}]])
  for(const course of candidates){
    const item=sourcesFor({kind:'suggestedGuided',id:course.id,title:course.title,
      subtitle:course.topic,relation:'Suggested guided topic · Not an exact reading',
      target:target('paths',{course:course.id})},singleSource('guided:'+course.id,course.source))
    put(index,row.id,'suggestedGuided',item)
  }
  return index.get(row.id)
}
export function connectionsForVerse(db,verseId,edition,options){
  if(!validDb(db)||!validEdition(edition)||!verseKey(verseId))return output(null,options)
  const row=db.get(verseId)
  if(!hasText(row,edition))return output(null,options)
  const buckets=indexFor(db,edition).verses.get(verseId)
  return output(withSuggestions(db,row,edition,buckets),options)
}
export function connectionsForPlace(db,place,edition='drc',options){
  if(!validDb(db)||!validEdition(edition)||!knownPlace(place))return output(null,options)
  // Exact catalogue place membership only; do not infer episodes or prayers
  // from a city's representative Scripture verse.
  return output(indexFor(db,edition).byPlace.get(place),options)
}
