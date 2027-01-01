// Native edition range resolver and passage matching. No network or fallback.
import {romanContextCards,romanContextSources,romanContextCategories,romanContextConfidenceLabels} from './romanContextData.js'
import {romanMaterialCards,romanMaterialSources} from './romanMaterialContext.js'
import {legalContextCards,legalContextSources} from './legalContextData.js'
import {romanSourceContextCatalog} from './romanSourceContextData.js'
import {romanMapPlaces} from './atlasRomanData.js'
import {places,layers} from './places.js'
import {versions} from './scripture.js'

export const contextCategories=Object.freeze({...romanContextCategories,
  'daily-life':'Daily life and households',economy:'Money, work and trade',society:'Citizenship and society',
  language:'Languages and names',religion:'Jewish and Roman religious life',routes:'Transport and travel',
  torah:'Torah provisions', 'second-temple':'Second Temple and later rabbinic evidence','roman-law':'Roman legal evidence'})
export const contextConfidenceLabels=romanContextConfidenceLabels
// New documentary comparisons use existing categories and the same resolver.
export const contextEvidenceTypeLabels=Object.freeze({
  'disputed-inscription':'Disputed inscription identification',
  'artifact-and-later-literary-witness':'Artifact and later literary witness',
  'near-contemporary-literary-witness':'Near-contemporary literary witness',
  'later-documentary-transmission':'Documents transmitted by a later author',
  'contemporary-documentary-witness':'Contemporary document',
  'contemporary-documentary-analogy':'Contemporary documentary comparison',
  'later-documentary-analogy':'Later documentary comparison',
  'contemporary-material-witness':'Contemporary material evidence'
})
const isLegalSource=card=>card.category==='roman-law'||card.category==='second-temple'
function sourceSubset(cards,baseSources) {
  const additional=Object.fromEntries(cards.flatMap(card=>card.sourceRefs.map(cite=>[cite.id,romanSourceContextCatalog.sources[cite.id]])))
  return Object.freeze({...baseSources,...additional})
}
const romanAdditional=romanSourceContextCatalog.cards.filter(card=>!isLegalSource(card))
const legalAdditional=romanSourceContextCatalog.cards.filter(isLegalSource)
export const romanContextCatalog=Object.freeze({
  cards:Object.freeze([...romanContextCards,...romanMaterialCards,...romanAdditional]),
  sources:sourceSubset(romanAdditional,{...romanContextSources,...romanMaterialSources})
})
export const legalContextCatalog=Object.freeze({
  cards:Object.freeze([...legalContextCards,...legalAdditional]),
  sources:sourceSubset(legalAdditional,legalContextSources)
})
const owns=(obj,k)=>obj!=null&&Object.hasOwn(obj,k)
const hasText=(row,edition)=>typeof row?.[edition]==='string'&&Boolean(row[edition].trim())
const validEdition=edition=>typeof edition==='string'&&owns(versions,edition)
const maxRows=200
function exactRows(db,start,end,edition){
  const a=db.get(start),b=db.get(end)
  if(!a||!b||a.ci!==b.ci||a.n>b.n||b.n-a.n>=maxRows)return null
  const rows=db.chapters[a.ci]?.rows.slice(a.n-1,b.n)
  if(!rows||rows.length!==b.n-a.n+1||rows.some((r,i)=>r.n!==a.n+i||!hasText(r,edition)))return null
  if(rows[0].id!==start||rows.at(-1).id!==end)return null
  return rows
}
export function resolveContextReference(db,reference,edition){
  if(!validEdition(edition)||!reference||typeof reference!=='object')return null
  let native=reference
  if(owns(reference,'editionRanges')){
    // An explicit mapping is authoritative; an omitted/invalid edition is
    // unavailable, not an invitation to use a different edition's numbers.
    if(!owns(reference.editionRanges,edition))return null
    native=reference.editionRanges[edition]
  }
  if(!native||typeof native.startId!=='string'||typeof native.endId!=='string')return null
  const rows=exactRows(db,native.startId,native.endId,edition)
  if(!rows)return null
  // Unmapped references are traditional DRC numbers; require the exact row
  // to exist in both directions rather than trusting same-number coincidence.
  if(!owns(reference,'editionRanges')&&edition!=='drc'&&rows.some(row=>
    !hasText(row,'drc')||db.parallel(row,'drc',edition)?.id!==row.id||db.parallel(row,edition,'drc')?.id!==row.id))return null
  const a=rows[0],b=rows.at(-1),label=a.id===b.id?a.ref:db.chapters[a.ci].label+':'+a.n+'–'+b.n
  return {edition,label,startId:a.id,endId:b.id,from:a.n,to:b.n,ci:a.ci,rows}
}
export function selectedContextRange(db,verse,edition,from,to){
  if(!validEdition(edition)||typeof verse!=='string')return null
  const r=db.get(verse)
  if(!hasText(r,edition))return null
  if(from===undefined&&to===undefined)return {ci:r.ci,from:r.n,to:r.n,anchor:r.n,verse:r.id}
  if(!Number.isSafeInteger(from)||!Number.isSafeInteger(to)||from<1||to<from||
    r.n<from||r.n>to||to-from>=maxRows)return null
  const ch=db.chapters[r.ci],a=ch?.rows[from-1],b=ch?.rows[to-1]
  if(!a||!b||!exactRows(db,a.id,b.id,edition))return null
  return {ci:r.ci,from,to,anchor:r.n,verse:r.id}
}
export function safeContextCite(source){
  if(!source||typeof source.label!=='string'||!source.label.trim()||typeof source.url!=='string')return null
  try{const url=new URL(source.url);return url.protocol==='https:'&&!url.username&&!url.password&&url.port===''?source:null}catch{return null}
}
export function contextMatches(db,verse,edition,from,to,catalog=romanContextCatalog){
  const range=selectedContextRange(db,verse,edition,from,to)
  if(!range)return []
  const results=[]
  for(const [position,card] of catalog.cards.entries()){
    const resolved=card.references.map(reference=>resolveContextReference(db,reference,edition)).filter(Boolean)
    const matching=resolved.filter(ref=>ref.ci===range.ci&&ref.from<=range.to&&ref.to>=range.from)
    if(!matching.length)continue
    // Cards with citations that cannot be safely resolved must never be
    // rendered as sourced historical claims.
    const citations=card.sourceRefs.map(cite=>{
      const s=owns(catalog.sources,cite.id)?safeContextCite(catalog.sources[cite.id]):null
      return s&&typeof cite.locator==='string'&&cite.locator.trim()?{...s,id:cite.id,locator:cite.locator}:null
    })
    if(!citations.length||citations.some(c=>!c))continue
    const anchor=matching.some(ref=>ref.from<=range.anchor&&ref.to>=range.anchor)
    const specificity=Math.min(...matching.map(r=>r.to-r.from+1))
    results.push({card,references:resolved,matching,citations,anchor,specificity,position})
  }
  return results.sort((a,b)=>Number(b.anchor)-Number(a.anchor)||a.specificity-b.specificity||a.position-b.position)
}
export function contextGroups(matches){
  const groups=new Map()
  // The leading category follows the actual selected passage. Remaining
  // categories keep the order of the first matching card (no invented rank).
  for(const match of matches){
    const category=match.card.category
    if(!groups.has(category))groups.set(category,[])
    groups.get(category).push(match)
  }
  return Array.from(groups,([id,cards])=>({id,label:contextCategories[id]||'Historical context',cards}))
}
export function contextStudyTarget(reference){
  const {startId,edition,from,to}=reference
  return {verse:startId,edition,view:'setting',...(from!==to?{from,to}:{})}
}
// Existing geography is orientation only. For a later-context card don't
// present a first-century period snapshot as a map of that later event.
export function contextAtlasTarget(card,edition){
  const place=card.atlasKey
  if(!place||!validEdition(edition))return null
  const known=owns(places,place)
  if(known){
    const layer=['Rome','Athens','Corinth','Ephesus','Antioch','Damascus','Jerusalem','Alexandria','Babylon','Nineveh'].includes(place)
      ?'overview':Object.keys(layers).find(k=>layers[k][1].includes(place))
    if(layer)return {place,layer,studyEdition:edition}
  }
  if(card.confidence==='later-context')return null
  const point=romanMapPlaces.find(p=>p.name===place||p.atlasKey===place)
  // Use only a source-supported single-period place. When several periods
  // are possible, do not guess which snapshot fits the card's textual date.
  if(point?.periodIds.length===1)return {place:point.name,layer:'roman-'+point.periodIds[0],studyEdition:edition}
  return null
}
