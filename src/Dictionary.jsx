import {lazy,Suspense,useMemo,useState} from 'react'
import {BookOpen,ChevronLeft,ChevronRight,MapPin,Search} from 'lucide-react'
import {Sheet,Source,useApp} from './ui.jsx'
import {versions} from './scripture.js'
import {Chart} from './Atlas.jsx'
import {maccabeanAtlasTarget} from './atlasOtEvents.js'
import {useDictionary} from './AnnotatedVerse.jsx'
import {exactParts} from './dictionaryDisplay.js'
import {groupIdentityParts,entityPresentation,entityPassages,entitySources} from './entityPresentation.js'
import './dictionary.css'

// Explicit identities only. Do not load the dossier with the concise popup.
import {hasEntityDossier} from './entityDossierRegistry.js'
const EntityDossier=lazy(()=>import('./EntityDossier.jsx').catch(()=>({default:()=> <p role="status">Detailed profile unavailable. The concise profile and exact Scripture links remain available.</p>})))
const kinds={all:'People and places',person:'People',place:'Places'}
const reasons={
  'verified':'Verified named occurrence','contextual-verified-reference':'Verified contextual passage',
  'unavailable':'Not available in selected edition','unverified-versification':'Verse numbering not verified',
  'contextual-source':'Source context only; not linked','source-segment':'Source segment not verified',
  'surface-mismatch':'Name form not verified in selected edition','ambiguous':'Ambiguous identity or occurrence',
  'ambiguous-or-drifted':'Occurrence not verified','source-only':'Source reference only'
}
function Pagination({offset,limit,total,change,label}){
  return total>limit?<div className="dictionary-pages" role="group" aria-label={label}>
    <button className="pill" disabled={offset===0} onClick={()=>change(Math.max(0,offset-limit))}><ChevronLeft size={17}/>Previous</button>
    <span>{offset+1}–{Math.min(offset+limit,total)} of {total}</span>
    <button className="pill" disabled={offset+limit>=total} onClick={()=>change(offset+limit)}>Next<ChevronRight size={17}/></button>
  </div>:null
}
function EntryMap({entry}){
  const [show,setShow]=useState(false),geo=entry.geography
  if(entry.kind!=='place')return null
  const point=geo?.point
  const valid=geo?.status==='approximate'&&Array.isArray(point)&&point.length===2&&point.every(Number.isFinite)&&
    Math.abs(point[0])<=180&&Math.abs(point[1])<=90
  if(!valid)return <section><h4>Location</h4><p className="small">No verified map anchor. The ancient location may be uncertain or absent from the indexed geography.</p></section>
  const [lon,lat]=point,name=entry.title
  const mapPlaces={[name]:[lon,lat,geo.modernName||'Approximate modern anchor',null]}
  return <section className="dictionary-map"><h4><MapPin size={17}/>Approximate location</h4>
    <p>{geo.modernName||'Modern display anchor'} · {lat.toFixed(4)}°, {lon.toFixed(4)}°</p>
    <p className="small">Source-linked modern display anchor, not proof of an exact ancient site.</p>
    <button type="button" className="pill" aria-expanded={show} onClick={()=>setShow(!show)}>{show?'Hide map':'Show offline map'}</button>
    {show&&<Chart names={[name]} active={name} select={()=>{}} mapPlaces={mapPlaces}
      extent={[Math.max(-180,lon-2),Math.max(-90,lat-2),Math.min(180,lon+2),Math.min(90,lat+2)]} details={false}/>}
    {geo.coordinateSource?.url&&<Source href={geo.coordinateSource.url}>{geo.coordinateSource.label||'Coordinate source'}</Source>}
    {geo.url&&<Source href={geo.url}>Geographic source record</Source>}
  </section>
}
function Detail({entry,service,onList,preview,originHit,originVerse}){
  const {db,open,amend}=useApp()
  const edition=entry.edition
  const diplomaticAtlas=maccabeanAtlasTarget(entry)
  const presentation=entityPresentation(originHit,entry,{includeGeneralProfile:true})
  const suggested=entityPassages(entry,db,edition,originVerse,preview?3:12)
  const sourceLinks=entitySources(entry,40)
  return <article className="dictionary-detail">
    <span className="overline">{entry.kind==='person'?'Person':'Place'} · {entry.sourceType}{originHit&&db.get(originVerse)?' · '+db.get(originVerse).ref+' ('+edition.toUpperCase()+')':''}</span>
    <h3>{presentation.title}</h3>
    {presentation.contextPending&&<p className="small">General identity profile. This occurrence’s contextual relevance is not yet researched.</p>}
    {presentation.reviewed?<><p className="entity-identity">{presentation.description}</p>{presentation.context.map(text=><p className="entity-context" key={text}>{text}</p>)}</>:<p className="entity-unresearched"><strong>Profile not yet researched.</strong> This is a source-indexed identity. The verified references below let you read the relevant biblical passages directly.</p>}
    {presentation.why.length>0&&<div className="entity-why"><strong>Why here?</strong>{presentation.why.map(text=><p key={text}>{text}</p>)}</div>}
    {!preview&&hasEntityDossier(entry.id)&&<Suspense fallback={<p role="status">Loading detailed offline profile…</p>}><EntityDossier entryId={entry.id} edition={edition}/></Suspense>}
    {suggested.length>0&&<section className="entity-suggested"><h4>{presentation.reviewed?'Related Scripture':'Indexed passages to explore'}</h4>{suggested.map(r=><button className="dictionary-result" key={r.id} onClick={()=>open('study',{verse:r.id,edition,linked:true})}><BookOpen size={18}/><span><strong>{r.label}</strong><small>{r.detail||(entry.profile?'Profile reference':'Verified indexed occurrence')} · {edition.toUpperCase()}</small></span><ChevronRight size={17}/></button>)}</section>}
    {entry.profile?.passages?.some(r=>!r.available)&&<section><h4>Unavailable in this edition</h4>{entry.profile.passages.filter(r=>!r.available).map(r=><p key={r.id} className="small">{r.label} · {r.id} (no substitute verse inferred)</p>)}</section>}
    {!preview&&presentation.limit&&<p className="small">{presentation.limit}</p>}
    <div className="actions"><button className="pill" onClick={onList}>Browse People &amp; Places</button>{preview&&<button className="pill" onClick={()=>amend({preview:false,dictionaryRefOffset:0})}>Full entry</button>}</div>
    {entry.id==='person-step-d069d5144b4de0fe7fcb0dd1'&&<button className="pill" onClick={()=>open('atlas',{layer:'john-baptist',studyEdition:edition})}><MapPin size={17}/>John the Baptist atlas</button>}
    {diplomaticAtlas&&<button className="pill" onClick={()=>open('atlas',diplomaticAtlas)}><MapPin size={17}/>Maccabean diplomacy atlas</button>}
    {!!entry.anchor&&<p className="small">Identity anchor: {entry.anchor}</p>}
    {!!entry.aliases.length&&<p className="small">Name forms: {entry.aliases.join(', ')}</p>}
    <EntryMap key={entry.id} entry={entry}/>
    {!!entry.related.length&&<section><h4>Related identities</h4>
      {entry.related.map(r=>{
        const related=service.entry(r.id,db,edition,{limit:1})
        return related&&<button className="dictionary-result" key={r.id} onClick={()=>open('dictionary',{entityId:r.id,studyEdition:edition,preview:true})}>
          <span><strong>{related.title} · {related.kind}</strong><small>{r.relation}</small></span><ChevronRight size={17}/></button>
      })}
    </section>}
    <section className="dictionary-source-list"><h4>Sources and provenance</h4>
      {sourceLinks.map(s=><div key={s.id}><Source href={s.url}>{s.label}</Source><small>{s.license}</small></div>)}
      <p className="small">Source links open only when selected. The catalogue does not assert additional identities or biographies.</p>
    </section>
    <details className="dictionary-references" open={!hasEntityDossier(entry.id)&&(!entry.profile||!preview)}><summary>Source-index references · {entry.referenceTotal}</summary>
      <label>Reference edition<select aria-label="Dictionary reference edition" value={edition} onChange={e=>amend({studyEdition:e.target.value,dictionaryRefOffset:0})}>
        {Object.entries(versions).map(([key,label])=><option key={key} value={key}>{typeof label==='string'?label:label.label||key.toUpperCase()}</option>)}
      </select></label>
      <p className="small">These are raw source-index references, distinct from the curated profile links above. Select a verified passage to study it. Unresolved source segments, unavailable references and ambiguous matches remain source labels, not inferred links.</p>
      {entry.references.map((r,i)=><div className="dictionary-reference" key={r.sourceScheme+':'+r.sourceRef+':'+i}>
        {r.available&&r.verseId&&db.get(r.verseId)?.[edition]?<button className="dictionary-result" onClick={()=>open('study',{verse:r.verseId,edition,linked:true})}>
          <BookOpen size={18}/><span><strong>{r.label}</strong><small>{reasons[r.status]}{r.surface?' · '+r.surface:''}</small></span><ChevronRight size={17}/>
        </button>:<div><strong>{r.sourceLabel}</strong><small>{reasons[r.status]||'Not verified'}</small></div>}
        <small>Source: {r.sourceScheme} · {r.sourceLabel}{r.sourceOriginal?' · '+r.sourceOriginal:''}</small>
      </div>)}
      <Pagination offset={entry.referenceOffset} limit={entry.referenceLimit} total={entry.referenceTotal}
        label="Scripture reference pages" change={offset=>amend({dictionaryRefOffset:offset})}/>
    </details>
  </article>
}
export function Dictionary({entityId,studyEdition,preview=false,dictionaryQuery='',dictionaryKind='all',dictionaryOffset=0,dictionaryRefOffset=0,originVerse,originEdition,originStart,originEnd}){
  const {db,lang,open,amend,back,stack}=useApp()
  const {service,failed}=useDictionary()
  const query=typeof dictionaryQuery==='string'?dictionaryQuery.slice(0,120):''
  const kind=Object.hasOwn(kinds,dictionaryKind)?dictionaryKind:'all'
  const edition=Object.hasOwn(versions,studyEdition)?studyEdition:lang
  const result=useMemo(()=>service?.lookup(query,{kind,limit:30,offset:dictionaryOffset}),[service,query,kind,dictionaryOffset])
  const entry=useMemo(()=>entityId&&service?.entry(entityId,db,edition,{limit:preview?4:40,offset:dictionaryRefOffset}),[entityId,service,db,edition,preview,dictionaryRefOffset])
  const originHit=useMemo(()=>{
    if(!service||!entityId||originEdition!==edition||typeof db.get(originVerse)?.[edition]!=='string')return null
    try{return groupIdentityParts(exactParts(db.get(originVerse)[edition],service.annotationsForVerse(db,originVerse,edition)))?.find(p=>p.hit?.entityId===entityId&&p.hit.start===originStart&&p.hit.end===originEnd)?.hit||null}catch{return null}
  },[service,entityId,db,edition,originVerse,originEdition,originStart,originEnd])
  const onList=()=>stack.at(-2)?.name==='dictionary'&&!stack.at(-2).entityId?back():amend({entityId:null,preview:false,dictionaryRefOffset:0})
  return <Sheet title="People & Places" wide={!preview}>
    {!service?<p className="dictionary-loading" role="status">{failed?'Dictionary unavailable. The Bible text is unchanged.':'Loading offline dictionary…'}</p>:
      entry?<Detail entry={entry} service={service} onList={onList} preview={preview} originHit={originHit} originVerse={originHit?originVerse:null}/>:
      <div className="dictionary-directory">
        <h3><Search size={21}/>Find a biblical person or place</h3>
        <p>{service.entities.length.toLocaleString('en-US')} source-indexed identities. Includes the STEP 66-book scope and selected reviewed Catholic additions; not a complete 73-book dictionary.</p>
        {entityId&&<p role="status">This dictionary identity is not available. Search the indexed names.</p>}
        <div className="dictionary-filters">
          <label>Name or alias<input aria-label="Search people and places" type="search" maxLength={120} value={query}
            onChange={e=>amend({dictionaryQuery:e.target.value,dictionaryOffset:0,entityId:null})} placeholder="Hamor, Shechem, Jerusalem…"/></label>
          <label>Identity type<select aria-label="Dictionary identity type" value={kind}
            onChange={e=>amend({dictionaryKind:e.target.value,dictionaryOffset:0,entityId:null})}>
            {Object.entries(kinds).map(([id,label])=><option value={id} key={id}>{label}</option>)}
          </select></label>
        </div>
        <p role="status" className="small">{result.total} matching identities</p>
        {result.entries.map(item=><button key={item.id} className="dictionary-result" data-entity-id={item.id}
          onClick={()=>open('dictionary',{entityId:item.id,studyEdition:edition})}>
          <span><strong>{item.title} · {item.kind}</strong><small>{item.anchor||item.sourceType}</small></span><ChevronRight size={17}/>
        </button>)}
        {!result.total&&<p>No matching indexed name. Try another name form.</p>}
        <Pagination offset={result.offset} limit={result.limit} total={result.total} label="Dictionary pages" change={offset=>amend({dictionaryOffset:offset})}/>
      </div>}
  </Sheet>
}
