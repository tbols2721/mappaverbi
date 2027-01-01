import {useMemo,useState} from 'react'
import {BookOpen,ArrowLeftRight,Network,Info,MapPin} from 'lucide-react'
import {Chart} from './AtlasChart.jsx'
import {Row,Source,useApp} from './ui.jsx'
import {versions} from './scripture.js'
import {baptistEvents,baptistPlaces,baptistSources,baptistVerses,baptistExternalEvidence} from './johnBaptistAtlas.js'
import {baptistEditionSelection} from './baptistEditionSelection.js'
import './baptist-atlas.css'

const filters={all:'All Scripture',named:'Explicitly named',context:'Narrative and allusions',external:'Outside Scripture'}
const phases={birth:'Birth and family',context:'Earlier prophetic context',public:'Public ministry',imprisonment:'Imprisonment and death',recollections:'Gospel recollections', 'later-witness':'Later witness in Acts'}
const categoryLabels={named:'Explicitly named',narrative:'Narrative context','contextual-allusion':'Contextual allusion'}
const statusLabels={context:'Geographic setting','traditional-site':'Traditional site','scriptural-region':'Scriptural region','historical-site':'Historically attested site',unlocated:'Unlocated textual place'}
const externalKinds={'ancient-literary-testimony':'Ancient literary testimony','material-site-context':'Archaeological site context','material-and-later-tradition':'Material remains and later tradition','later-tradition':'Later tradition'}
const mapPlaces=Object.fromEntries(Object.values(baptistPlaces).filter(p=>p.point).map(p=>[p.title,[...p.point,p.description]]))
const extent=[34.4,30.8,36.5,33.5]
const matching=(r,filter)=>filter==='all'||(filter==='named'?r.category==='named':r.category!=='named')
const safeView=v=>v&&Number.isFinite(v.x)&&Number.isFinite(v.y)&&Number.isFinite(v.zoom)&&v.x>=-180&&v.x<=180&&v.y>=-75&&v.y<=75&&v.zoom>=.5&&v.zoom<=32?v:null
function SourceList({refs}){
  const seen=new Set()
  return <div className="sources">{refs.filter(r=>{const key=r.id+'|'+r.locator;if(seen.has(key))return false;seen.add(key);return true}).map(r=>{
    const s=baptistSources[r.id];return s&&<div key={r.id+'|'+r.locator}><Source href={s.url}>{s.label}</Source><small>{r.locator} · {s.kind}{s.edition?' · '+s.edition:''}</small></div>
  })}</div>
}
export default function BaptistAtlas({collections,onCollection,studyEdition,baptistFilter,baptistEvent,baptistExternal,baptistVerse,baptistNotice,baptistPlace,mapView,uncertainty:initialUncertainty=true,physicalDetail:initialDetail=true}){
  const {db,lang,open,amend,panel}=useApp()
  const [edition,setEdition]=useState(Object.hasOwn(versions,studyEdition)?studyEdition:lang)
  const [filter,setFilter]=useState(Object.hasOwn(filters,baptistFilter)?baptistFilter:'all')
  const records=useMemo(()=>baptistVerses(db,edition),[db,edition])
  const eventsFor=f=>baptistEvents.filter(e=>records.some(r=>r.eventId===e.id&&matching(r,f)))
  const [eventId,setEventId]=useState(()=>eventsFor(filter==='external'?'all':filter).find(e=>e.id===baptistEvent)?.id||eventsFor(filter==='external'?'all':filter)[0]?.id)
  const [externalId,setExternalId]=useState(()=>baptistExternalEvidence.find(e=>e.id===baptistExternal)?.id||baptistExternalEvidence[0].id)
  const item=filter==='external'?baptistExternalEvidence.find(e=>e.id===externalId):baptistEvents.find(e=>e.id===eventId)
  const rows=filter==='external'?[]:records.filter(r=>r.eventId===item?.id&&matching(r,filter))
  const [verse,setVerse]=useState(()=>baptistVerse===''?'':rows.find(r=>r.verseId===baptistVerse)?.verseId||rows[0]?.verseId||'')
  const [notice,setNotice]=useState(typeof baptistNotice==='string'?baptistNotice:'')
  const selected=rows.find(r=>r.verseId===verse)
  const places=item?.placeIds.map(id=>baptistPlaces[id])||[]
  const [placeId,setPlaceId]=useState(()=>places.find(p=>p.id===baptistPlace)?.id||places.find(p=>p.point)?.id||places[0]?.id||'')
  const active=places.find(p=>p.id===placeId)
  const [view,setView]=useState(safeView(mapView)),[uncertainty,setUncertainty]=useState(initialUncertainty),[physicalDetail,setPhysicalDetail]=useState(initialDetail)
  const names=places.filter(p=>p.point).map(p=>p.title)
  function save(values){if(panel?.name==='atlas')amend(values)}
  function chooseItem(next,kind=filter){
    if(!next)return
    const p=next.placeIds.find(id=>baptistPlaces[id].point)||next.placeIds[0]||''
    const v=kind==='external'?'':records.find(r=>r.eventId===next.id&&matching(r,kind))?.verseId||''
    if(kind==='external')setExternalId(next.id);else setEventId(next.id)
    setVerse(v);setNotice('');setPlaceId(p);setView(null)
    save({baptistEvent:kind==='external'?eventId:next.id,baptistExternal:kind==='external'?next.id:externalId,baptistVerse:v,baptistNotice:'',baptistPlace:p,mapView:null})
  }
  function changeFilter(next){
    if(!Object.hasOwn(filters,next))return
    setFilter(next);save({baptistFilter:next})
    const list=next==='external'?baptistExternalEvidence:eventsFor(next)
    const wanted=next==='external'?externalId:eventId
    chooseItem(list.find(e=>e.id===wanted)||list[0],next)
  }
  function changeEdition(next){
    if(!Object.hasOwn(versions,next))return
    const target=baptistVerses(db,next,eventId).filter(r=>matching(r,filter))
    const mapped=filter==='external'?{verseId:'',notice:''}:baptistEditionSelection(selected,edition,next,target)
    setEdition(next);setVerse(mapped.verseId);setNotice(mapped.notice);save({studyEdition:next,baptistVerse:mapped.verseId,baptistNotice:mapped.notice})
  }
  function choosePlace(id){if(!places.some(p=>p.id===id))return;setPlaceId(id);save({baptistPlace:id})}
  function chooseVerse(id){if(!rows.some(r=>r.verseId===id))return;setVerse(id);setNotice('');save({baptistVerse:id,baptistNotice:''})}
  function remember(next){setView(next);save({mapView:next})}
  const chapter=selected&&db.get(selected.verseId)
  return <div className="atlas-desk baptist-atlas">
    <div className="atlas-toolbar baptist-toolbar">
      <label className="atlas-layer"><span>Map collection</span><select aria-label="Map collection" value="john-baptist" onChange={e=>onCollection(e.target.value)}>{collections.map(([k,label])=><option key={k} value={k}>{label}</option>)}</select></label>
      <label className="atlas-toggle"><input type="checkbox" checked={uncertainty} onChange={e=>{setUncertainty(e.target.checked);save({uncertainty:e.target.checked})}}/> Regional marker halos</label>
      <label className="atlas-toggle"><input type="checkbox" checked={physicalDetail} onChange={e=>{setPhysicalDetail(e.target.checked);save({physicalDetail:e.target.checked})}}/> Terrain &amp; rivers</label>
      <label className="baptist-edition">Edition <select aria-label="John atlas edition" value={edition} onChange={e=>changeEdition(e.target.value)}>{Object.keys(versions).map(k=><option key={k} value={k}>{k.toUpperCase()}</option>)}</select></label>
    </div>
    <div className="atlas-period-controls baptist-controls">
      <label>Evidence<select aria-label="John atlas evidence" value={filter} onChange={e=>changeFilter(e.target.value)}>{Object.entries(filters).map(([k,label])=><option key={k} value={k}>{label}</option>)}</select></label>
      {filter==='external'?<label>Evidence record<select aria-label="John atlas event" value={externalId} onChange={e=>chooseItem(baptistExternalEvidence.find(x=>x.id===e.target.value))}>{baptistExternalEvidence.map(x=><option key={x.id} value={x.id}>{x.title}</option>)}</select></label>:<label>Passage group<select aria-label="John atlas event" value={eventId||''} onChange={e=>chooseItem(baptistEvents.find(x=>x.id===e.target.value))}>{Object.entries(phases).map(([phase,label])=>{const events=eventsFor(filter).filter(e=>e.phase===phase);return events.length>0&&<optgroup key={phase} label={label}>{events.map(x=><option key={x.id} value={x.id}>{x.title}</option>)}</optgroup>})}</select></label>}
      <small>Reading outline · not a reconstructed itinerary</small>
    </div>
    <div className="atlas-spread">
      <nav className="atlas-rail baptist-rail" aria-label="John the Baptist reading outline">
        <h3>John the Baptist</h3><p className="small">{filter==='external'?'External evidence':records.length+' selected verses · '+edition.toUpperCase()}</p>
        {(filter==='external'?baptistExternalEvidence:eventsFor(filter)).map(e=><button className="baptist-event" key={e.id} aria-pressed={item?.id===e.id} onClick={()=>chooseItem(e)}><span>{e.title}</span><small>{filter==='external'?externalKinds[e.kind]||'External evidence':phases[e.phase]}</small></button>)}
        <p className="small">Selected contextual material is not exhaustive. No event chronology or route is harmonized across the texts.</p>
      </nav>
      <main className="atlas-map" data-baptist-marker-count={names.length}>
        <div className="atlas-map-title"><h3>John the Baptist</h3><span>Source-linked places · no reconstructed route</span></div>
        <Chart key={item?.id||'empty'} names={names} active={active?.point?active.title:null} select={n=>choosePlace(places.find(p=>p.title===n)?.id)} places={mapPlaces} details={physicalDetail} desk uncertainty={uncertainty} kinds={names.map(n=>{const status=places.find(p=>p.title===n)?.status;return status==='historical-site'?'Site':status==='traditional-site'?'Tradition':'Context'})} extent={extent} initialView={view} onViewChange={remember}/>
        <div className="atlas-map-notes"><div className="atlas-legend"><h4>Legend</h4><span><i className="atlas-pin"/> Historical site (circle)</span><span>□ Regional/context setting</span><span>△ Traditional site</span><span><i className="atlas-halo"/> Uncertainty halo (not a radius)</span><span><i className="atlas-water"/> Modern water</span>{physicalDetail&&<span><i className="atlas-relief"/> Modern terrain &amp; rivers</span>}</div><div><p>{names.length?'Markers may be traditional, regional or separately attested; they do not establish event coordinates.':'No verified mapped location for this passage group. General geography only.'}</p><small>Drag or use arrow keys to pan. Pinch or use + / − to zoom.</small></div></div>
      </main>
      <aside className="atlas-context baptist-context">
        <span className="atlas-context-kicker">{filter==='external'?externalKinds[item?.kind]||'External evidence':'Scripture · '+edition.toUpperCase()}</span>
        <h3>{item?.title||'No reviewed evidence in this filter'}</h3>
        {item&&<><p className="small">{item.period}</p><p>{item.summary}</p><p className="atlas-caution"><Info size={20}/><span>{item.limit}</span></p></>}
        <h4>Location evidence</h4>
        {places.length?<div className="baptist-place-list">{places.map(p=><button key={p.id} aria-pressed={active?.id===p.id} onClick={()=>choosePlace(p.id)}><MapPin size={16}/><span>{p.title}<small>{statusLabels[p.status]}{!p.point?' · no map marker':''}</small></span></button>)}</div>:<p className="small">No verified mapped location for this passage group.</p>}
        {active&&<div className="baptist-location"><strong>{active.title}</strong><p className="small">{active.description}</p><p className="small">{active.limit}</p>{active.point&&<small>{active.point[1].toFixed(3)}° N · {active.point[0].toFixed(3)}° E · Display anchor only</small>}</div>}
        {filter!=='external'&&<section aria-label="John atlas verses"><h4>Verses in this selection · {rows.length}</h4>{notice&&<p className="small" role="status">{notice}</p>}<div className="baptist-verse-list" role="group" aria-label="Select verse">{rows.map(r=><button className="pill" key={r.verseId} aria-pressed={selected?.verseId===r.verseId} onClick={()=>chooseVerse(r.verseId)}>{r.label}<small>{categoryLabels[r.category]}</small></button>)}</div>
        {chapter&&<div className="baptist-reading"><span className="overline">{categoryLabels[selected.category]} · {edition.toUpperCase()}</span><p lang={edition==='vul'?'la':'en'}>{chapter[edition]}</p><div className="atlas-context-actions"><Row icon={BookOpen} title="Study selected verse" onClick={()=>open('study',{verse:chapter.id,edition,linked:true})}/><Row icon={BookOpen} title="Read in context" onClick={()=>open('chapter',{start:chapter.id,edition})}/><Row icon={ArrowLeftRight} title="Compare editions" onClick={()=>open('compare',{start:chapter.id,edition})}/><Row icon={Network} title="Connections" onClick={()=>open('study',{verse:chapter.id,edition,view:'links',linked:true})}/></div></div>}</section>}
        {filter==='external'&&item?.id==='josephus-john'&&<button className="pill" onClick={()=>open('historicalArchive',{archiveId:'antiquities-18',archivePart:5})}><BookOpen size={16}/>Read Josephus · Antiquities XVIII.5 (Whiston)</button>}
        {filter==='external'&&item?.eventIds&&<section><h4>Related Scripture groups</h4><div className="baptist-place-list">{item.eventIds.map(id=>{const e=baptistEvents.find(x=>x.id===id);return e&&<button key={id} onClick={()=>{setFilter('all');save({baptistFilter:'all'});chooseItem(e,'all')}}><BookOpen size={16}/>{e.title}</button>})}</div></section>}
        <details className="atlas-source-details"><summary>Sources and map credits</summary><SourceList refs={[...(item?.sourceRefs||[]),...(active?.sourceRefs||[])]}/><Source href="https://www.naturalearthdata.com/">Natural Earth · Modern physical geography</Source><Source href="https://doi.org/10.5067/MEaSUREs/SRTM/SRTMGL1.003">NASA SRTM GL1 · Modern relief</Source><p className="small">Scripture wording is from the bundled selected edition. External sources open only on selection.</p></details>
      </aside>
    </div>
  </div>
}
