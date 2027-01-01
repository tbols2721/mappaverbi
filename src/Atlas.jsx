import { Dropdown } from './Dropdown.jsx'
import { useState, useMemo, lazy, Suspense } from 'react'
import {versions} from './scripture.js'
import { ChevronLeft, ChevronRight, BookOpen, ArrowLeftRight, Network, Search, Info, MapPin, Layers } from 'lucide-react'
import { Sheet, useApp, Row, Source } from './ui.jsx'
import { places as originalPlaces, layers as originalLayers } from './places.js'
import { exodusPlaces, exodusLayer, exodusChapters } from './atlasStudy.js'
import {otEventPlaces,otEventGroups,otEvents,otEventEvidenceLabels,referenceForOtEvent} from './atlasOtEvents.js'
import {romanMapPeriods,romanMapPlaces,romanMapRegions,romanMapWaypoints,romanMapSources,romanMapConfidenceLabels} from './atlasRomanData.js'
import {connectionsForPlace} from './studyConnections.js'
import {ConnectionsList} from './RelatedStudy.jsx'
import {PlaceReferences} from './PlaceReferences.jsx'
import './atlas-desk.css'
const places={...originalPlaces,...exodusPlaces,...otEventPlaces}
const romanPlaces=Object.fromEntries(romanMapPlaces.map(p=>[p.name,[p.lon,p.lat,p.detail,p.verseIds[0]]]))
const overview=['Geographic overview',['Rome','Athens','Corinth','Ephesus','Antioch','Damascus','Jerusalem','Alexandria','Babylon','Nineveh'].filter(n=>places[n]),'General geographic orientation. These places span different periods and are not a map of the selected passage.']
const layers={exodus:exodusLayer,...originalLayers,overview,
  'ot-events':['Old Testament events',Object.keys(otEventPlaces),'Choose a dated or narrative event. Map anchors show geographical context, not event positions.'],
  ...Object.fromEntries(romanMapPeriods.map(p=>['roman-'+p.id,[p.label,romanMapPlaces.filter(q=>q.periodIds.includes(p.id)).map(q=>q.name),p.summary]]))
}
import { events, saints } from './tradition.js'
import links from './links.json'
import { people } from './people/index.js'

// Keep existing import contract for the smaller Bible/apostle/church/path maps.
import {Chart as PhysicalChart} from './AtlasChart.jsx'
export function Chart(props){return <PhysicalChart {...props} places={props.mapPlaces||places}/>}

function StandardAtlasDesk({onJohn,onRoad,studyEdition,place,layer,chapter:initialChapter, uncertainty:initialUncertainty=true,physicalDetail:initialDetail=true,otEvent:initialOtEvent,romanJourney:initialJourney,mapView:initialView}) {
  const {open,db,lang:readerEdition,amend,panel}=useApp()
  const lang=Object.hasOwn(versions,studyEdition)?studyEdition:readerEdition
  const [key,group]=useState(()=>layers[layer]?layer:Object.keys(layers).find(k=>layers[k][1].includes(place))||'exodus')
  const [chapter,setChapter]=useState(()=>initialChapter??(place?'':19)),[query,setQuery]=useState(''),[uncertainty,setUncertainty]=useState(initialUncertainty),[physicalDetail,setPhysicalDetail]=useState(initialDetail)
  const [otEvent,setOtEvent]=useState(()=>otEvents.find(e=>e.id===initialOtEvent)||(key==='ot-events'&&place?otEvents.find(e=>e.anchors.some(a=>a.place===place)):null)||otEvents[0])
  const [romanJourney,setRomanJourney]=useState(()=>romanMapWaypoints.find(e=>e.id===initialJourney)?.id||'')
  const [view,setView]=useState(initialView&&Number.isFinite(initialView.x)&&Number.isFinite(initialView.y)&&Number.isFinite(initialView.zoom)?initialView:null)
  const romanPeriod=romanMapPeriods.find(p=>'roman-'+p.id===key)
  const otStudy=key==='ot-events'?otEvent:null
  const journey=romanPeriod&&romanMapWaypoints.find(j=>j.periodId===romanPeriod.id&&j.id===romanJourney)
  const [title,baseNames,caption]=layers[key]
  const names=otStudy?otStudy.anchors.map(a=>a.place):journey?journey.stops.map(id=>romanMapPlaces.find(p=>p.id===id).name):baseNames
  const mapPlaces=romanPeriod?romanPlaces:places
  const [active,select]=useState(()=>names.includes(place)?place:romanPeriod&&names.includes(romanMapPlaces.find(p=>p.atlasKey===place)?.name)?romanMapPlaces.find(p=>p.atlasKey===place).name:key==='exodus'?(initialChapter===14?null:'Sinai Peninsula'):names[0])
  const study=key==='exodus'?exodusChapters.find(c=>c.chapter===chapter):null
  const romanPlace=romanPeriod&&romanMapPlaces.find(p=>p.name===active)
  const detail=mapPlaces[active], ref=otStudy?referenceForOtEvent(otStudy,lang):study?.verse||detail?.[3]
  const relatedPlace=romanPlace?.atlasKey||active
  const [showPlaceConnections,setShowPlaceConnections]=useState(false)
  const placeConnections=useMemo(()=>showPlaceConnections&&relatedPlace?connectionsForPlace(db,relatedPlace,lang):null,[db,relatedPlace,lang,showPlaceConnections])
  const contextLabels=romanPeriod?romanMapRegions.filter(r=>r.periodIds.includes(romanPeriod.id)):[]
  const pinKinds=otStudy?otStudy.anchors.map(a=>a.kind==='site'?'Site':'Context'):romanPeriod?names.map(n=>romanMapPlaces.find(p=>p.name===n)?.confidence==='dated-representative'?'Site':'Context'):undefined
  const extent=otStudy?null:romanPeriod&&romanPeriod.id!=='pauline'?[34.4,30.9,36.6,33.7]:null
  const sourceRecords=otStudy?.sources||[...new Set([...(romanPeriod?.sourceIds||[]),...(romanPlace?.sourceIds||[]),...(journey?.sourceIds||[]),...contextLabels.flatMap(item=>item.sourceIds)])].map(id=>romanMapSources[id]).filter(Boolean)
  const index=names.indexOf(active)
  // Persist only navigational atlas arguments in the in-memory panel stack, so
  // Back from an edition comparison restores the selected map and chapter.
  function save(patch){if(panel?.name==='atlas')amend(patch)}
  function resetView(){setView(null)}
  function rememberView(next){setView(next);save({mapView:next})}
  function changeLayer(k){
    if(k==='john-baptist'){onJohn();return}
    if(k==='road-comparison'){onRoad();return}
    const c=k==='exodus'?19:'',n=k==='exodus'?'Sinai Peninsula':k==='ot-events'?otEvent.anchors[0].place:layers[k][1][0]
    group(k);setQuery('');setChapter(c);select(n);setRomanJourney('');resetView();save({layer:k,chapter:c,place:n,mapView:null,romanJourney:'',otEvent:otEvent.id})
  }
  function choosePlace(name,k=key){setChapter('');select(name);setQuery('');save({layer:k,chapter:'',place:name})}
  function chooseChapter(c){setChapter(c.chapter);select(c.place||null);setQuery('');save({layer:key,chapter:c.chapter,place:c.place})}
  function chooseOt(event){setOtEvent(event);select(event.anchors[0].place);resetView();save({layer:key,otEvent:event.id,place:event.anchors[0].place,mapView:null})}
  function chooseJourney(id){
    const next=romanMapWaypoints.find(j=>j.id===id)
    const name=next?romanMapPlaces.find(p=>p.id===next.stops[0]).name:baseNames[0]
    setRomanJourney(id);select(name);resetView();save({romanJourney:id,place:name,mapView:null})
  }
  const pool=romanPeriod?Object.keys(romanPlaces):Object.keys(places)
  const matches=query.trim()?pool.filter(n=>n.toLowerCase().includes(query.trim().toLowerCase())):[]
  function jumpPlace(n){
    const next=names.includes(n)?key:romanPeriod?'roman-'+romanMapPlaces.find(p=>p.name===n)?.periodIds[0]:Object.keys(layers).find(k=>layers[k][1].includes(n))
    if(next&&layers[next]){
      group(next);setRomanJourney('');resetView();save({romanJourney:'',mapView:null})
      if(next==='ot-events'&&!otStudy?.anchors.some(a=>a.place===n)){const event=otEvents.find(e=>e.anchors.some(a=>a.place===n));if(event){setOtEvent(event);save({otEvent:event.id})}}
      choosePlace(n,next)
    }
  }
  const reading=ref?db.get(ref):null, edition=reading?.[lang]?lang:'drc'
  const related=study?.related|| (romanPlace?romanPlace.verseIds.map(id=>[id,'Related Scripture, which may span periods']):ref?[[ref,'Read the source passage']]:[])
  const canRead=reading&&(!(romanPeriod||otStudy||Object.hasOwn(versions,studyEdition))||reading[lang])
  return <div className="atlas-desk">
    <div className="atlas-toolbar">
      <label className="atlas-layer"><span>Map collection</span><select aria-label="Map collection" value={key} onChange={e=>changeLayer(e.target.value)}>
        <optgroup label="Scripture and periods">{['exodus','ot-events',...romanMapPeriods.map(p=>'roman-'+p.id),'voyage','fathers','councils','leo'].map(k=><option key={k} value={k}>{k==='exodus'?'Pentateuch / Exodus':k.startsWith('roman-')?'Roman world · '+layers[k][0]:layers[k][0]}</option>)}<option value="john-baptist">John the Baptist</option><option value="road-comparison">Modern &amp; historical roads</option></optgroup>
        <optgroup label="Places and regions">{Object.entries(layers).filter(([k])=>!['exodus','ot-events','voyage','fathers','councils','leo',...romanMapPeriods.map(p=>'roman-'+p.id)].includes(k)).map(([k,[name]])=><option key={k} value={k}>{name}</option>)}</optgroup>
      </select></label>
      <label className="atlas-toggle"><input type="checkbox" checked={uncertainty} onChange={e=>{setUncertainty(e.target.checked);save({uncertainty:e.target.checked})}}/> Regional marker halos</label>
      <label className="atlas-toggle"><input type="checkbox" checked={physicalDetail} onChange={e=>{setPhysicalDetail(e.target.checked);save({physicalDetail:e.target.checked})}}/> Terrain &amp; rivers</label>
      <div className="atlas-search"><Search size={19}/><input aria-label="Search places" type="search" placeholder="Search places" value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&matches.length){e.preventDefault();jumpPlace(matches[0])}if(e.key==='Escape'&&query){e.preventDefault();e.stopPropagation();setQuery('')}}}/>
        {query.trim()&&<div className="atlas-results" aria-label="Place search results">{matches.length?matches.map(n=><button key={n} onClick={()=>jumpPlace(n)}>{n}</button>):<p role="status">No places found.</p>}</div>}
      </div>
    </div>
    {key==='exodus'&&<div className="atlas-period-controls atlas-mobile-chapter"><label>Passage<select aria-label="Exodus passage" value={chapter||''} onChange={e=>{const next=exodusChapters.find(c=>c.chapter===Number(e.target.value));if(next)chooseChapter(next)}}><option value="">Choose a passage</option>{exodusChapters.map(c=><option key={c.chapter} value={c.chapter}>Exodus {c.chapter} · {c.label}</option>)}</select></label></div>}
    {otStudy&&<div className="atlas-period-controls">
      <label>Period<select aria-label="Old Testament period" value={otStudy.group} onChange={e=>chooseOt(otEvents.find(item=>item.group===e.target.value))}>{otEventGroups.map(g=><option value={g.id} key={g.id}>{g.label}</option>)}</select></label>
      <label>Event<select aria-label="Old Testament event" value={otStudy.id} onChange={e=>chooseOt(otEvents.find(item=>item.id===e.target.value))}>{otEvents.filter(e=>e.group===otStudy.group).map(item=><option value={item.id} key={item.id}>{item.title}</option>)}</select></label>
      <small>{otStudy.period}</small>
    </div>}
    {romanPeriod&&<div className="atlas-period-controls"><span><strong>{romanPeriod.label}</strong> · {romanPeriod.years}</span>
      {romanPeriod.id==='pauline'&&<label>Selected journey<select aria-label="Selected journey" value={romanJourney} onChange={e=>chooseJourney(e.target.value)}><option value="">All period places</option>{romanMapWaypoints.filter(j=>j.periodId===romanPeriod.id).map(j=><option key={j.id} value={j.id}>{j.label}</option>)}</select></label>}
    </div>}
    <div className="atlas-spread">
      <nav className="atlas-rail" aria-label="Map chapters and collections">
        <h3>{title} · Map atlas</h3>
        {key==='exodus'&&<div className="atlas-chapters">{exodusChapters.map(c=><button key={c.chapter} aria-pressed={chapter===c.chapter} onClick={()=>chooseChapter(c)}><span className="atlas-dot"/>Exodus {c.chapter} · {c.label}</button>)}</div>}
        <h4>Places</h4>
        <div className="atlas-places">{names.map(n=><button key={n} aria-pressed={!study&&active===n} onClick={()=>choosePlace(n)}><MapPin size={15}/>{n}</button>)}</div>
        {journey&&<p className="small">Numbered selected stops; no mapped route.</p>}
        <h4>Other maps</h4>
        <div className="atlas-collections">{Object.entries(layers).filter(([k])=>k!==key).map(([k,[label]])=><button key={k} onClick={()=>changeLayer(k)}>{label}</button>)}</div>
      </nav>
      <main className="atlas-map">
        <div className="atlas-map-title"><h3>{title}</h3><span>{key==='exodus'||otStudy?'Regional view · no reconstructed route':romanPeriod?'Dated context · no historical boundaries':'Selected places · modern geography'}</span></div>
        <Chart key={key+(otStudy?.id||'')+(journey?.id||'')} mapPlaces={mapPlaces} names={names} active={active} select={choosePlace} details={physicalDetail} route={key==='voyage'||Boolean(journey)} desk regional={key==='exodus'} uncertainty={uncertainty} kinds={pinKinds} extent={extent} contextLabels={contextLabels} initialView={view} onViewChange={rememberView}/>
        <div className="atlas-map-notes">
          <div className="atlas-legend"><h4>Legend</h4><span><i className="atlas-pin"/> {key==='exodus'||otStudy?'Contextual marker':'Selected place'}</span>
            {(key==='exodus'||otStudy||romanPeriod)&&<span><i className="atlas-halo"/> Context or uncertain marker (not a radius)</span>}
            {(key==='voyage'||journey)&&<span><i className="atlas-number">1</i> Narrative stops · not a route</span>}
            <span><i className="atlas-water"/> Modern water</span>
            {physicalDetail&&<span><i className="atlas-relief"/> Modern terrain &amp; rivers</span>}
          </div>
          <div><p>{journey?journey.detail:otStudy?otStudy.summary:key==='voyage'?'Acts 27–28 · Numbered selected narrative stops. No route or precise wreck site is reconstructed.':caption}</p><small>Drag or use arrow keys to pan. Pinch, scroll or use + / − to zoom. Distances are approximate.</small></div>
        </div>
      </main>
      <aside className="atlas-context">
        <div className="mapselect">
          <button className="icon" aria-label="Previous place" disabled={index<=0} onClick={()=>choosePlace(names[index-1])}><ChevronLeft/></button>
          <Dropdown label="Place" value={active||''} change={choosePlace} items={names.map(n=>({value:n,label:n}))}/>
          <button className="icon" aria-label="Next place" disabled={index>=names.length-1} onClick={()=>choosePlace(names[index+1])}><ChevronRight/></button>
        </div>
        <div aria-live="polite">
          <span className="atlas-context-kicker">{otStudy?otEventEvidenceLabels[otStudy.evidence]:study?'Scripture · Exodus '+study.chapter:romanPeriod?romanPeriod.years:'Geographic context'}</span>
          <h3>{otStudy?otStudy.title:study?study.title:active}</h3>
          <p>{otStudy?otStudy.summary:study?study.note:detail?.[2]}</p>
          {otStudy&&active&&<p className="small"><strong>{active}</strong> · {otStudy.anchors.find(a=>a.place===active)?.note}</p>}
          {romanPlace&&<p className="small">{romanMapConfidenceLabels[romanPlace.confidence]} {romanPlace.pleiadesId&&' · Pleiades '+romanPlace.pleiadesId}</p>}
          {!study&&detail&&<small>{detail[1].toFixed(2)}° N · {detail[0].toFixed(2)}° E · Approximate display anchor</small>}
        </div>
        {canRead&&<div className="atlas-context-actions">
          <small className="atlas-context-kicker">Featured source reference · {versions[edition]}</small>
          <Row icon={BookOpen} title="Read in context" onClick={()=>open('chapter',{start:ref,edition})}/>
          <Row icon={ArrowLeftRight} title="Compare editions" onClick={()=>open('compare',{start:ref,edition})}/>
          <Row icon={Network} title="Connections" onClick={()=>open('study',{verse:ref,edition,view:'links'})}/>
          <button className="pill" onClick={()=>open('study',{verse:ref,edition})}><BookOpen size={16}/>{reading.ref}</button>
        </div>}
        {otStudy&&!ref&&<p className="small" role="status">The cited reading is not available in the selected edition. Change Scripture edition in the reader.</p>}
        {(romanPlace||Object.hasOwn(versions,studyEdition))&&reading&&!reading[lang]&&<p className="small" role="status">The cited reading is not available in the selected edition.</p>}
        <p className="atlas-caution"><Info size={20}/><span>{otStudy?.uncertainty||study?.uncertainty||'Approximate positions on modern geography. These markers do not establish exact ancient boundaries or journeys.'}</span></p>
        {relatedPlace&&<PlaceReferences key={relatedPlace+':'+lang} db={db} place={relatedPlace} edition={lang} open={open}/>}
        {relatedPlace&&<details className="atlas-source-details" onToggle={e=>setShowPlaceConnections(e.currentTarget.open)}>
          <summary>Related study at this place</summary>
          {placeConnections&&Object.values(placeConnections.totals).some(Boolean)?<ConnectionsList data={placeConnections}/>:<p className="small">No additional study items are indexed for this exact place.</p>}
        </details>}
        {relatedPlace&&people.some(p=>p.places.some(([name])=>name===relatedPlace))&&<details><summary>Apostles and witnesses here</summary>
          {people.map(p=>{const pin=p.places.find(([name])=>name===relatedPlace);return pin&&<Row key={p.id} title={p.name} sub={pin[1]} onClick={()=>open('apostles',{person:p.id,view:'map',place:relatedPlace})}/>})}
        </details>}
        {saints.filter(x=>x.place===relatedPlace).map(x=><Row title={x.name} key={x.key} onClick={()=>open('saint',{person:x.key})}/>)}
        {events.map((x,i)=>x.place===relatedPlace&&<Row key={i} title={x.title} sub={x.date} onClick={()=>open('event',{index:i})}/>)}
        <details className="atlas-source-details"><summary>Sources and map credits</summary><div className="sources">
          {sourceRecords.map((source,i)=><div key={source.url+i}><Source href={source.url}>{source.label}</Source>{source.creators&&<small>{source.creators.join('; ')} · CC BY 3.0</small>}</div>)}
          {romanPeriod&&<Source href="https://creativecommons.org/licenses/by/3.0/">Pleiades coordinate attribution · CC BY 3.0</Source>}
          <Source href="https://doi.org/10.5067/MEaSUREs/SRTM/SRTMGL1.003">NASA SRTM GL1 · Local modern relief, via OpenTopography</Source>
          {study&&<Source href={study.source}>USCCB · Exodus {study.chapter}</Source>}
          {key==='voyage'&&<><Source href={links.paulsea}>Acts 27</Source><Source href={links.voyage}>Acts 28</Source></>}
          <Source href="https://www.openbible.info/geo/">Biblical geography</Source><Source href={links.atlas}>Pleiades · Ancient places</Source><Source href="https://www.naturalearthdata.com/">Natural Earth · Modern physical map and shaded relief</Source><Source href={links.empire}>Roman history maps</Source>
        </div></details>
      </aside>
    </div>
    <section className="atlas-next" aria-label="What to study next"><h3><Layers size={22}/> What to study next</h3>
      {related.filter(([id])=>db.get(id)?.[lang]).map(([id,label])=><button key={id} onClick={()=>open('study',{verse:id,edition:lang})}><BookOpen size={23}/><span><strong>{db.get(id).ref}</strong><small>{label}</small></span><ChevronRight size={18}/></button>)}
      {!related.length&&<small>Choose a place with a Scripture reference.</small>}
    </section>
  </div>
}
const JohnAtlas=lazy(()=>import('./BaptistAtlas.jsx').catch(()=>({default:({onCollection})=><div className="atlas-desk"><p role="status">Local John the Baptist atlas could not load. Other maps remain available.</p><button className="pill" onClick={()=>onCollection('overview')}>Return to geographic overview</button></div>})))
const RoadAtlas=lazy(()=>import('./RoadAtlas.jsx').catch(()=>({default:({onCollection})=><div className="atlas-desk"><p role="status">Local road evidence unavailable. Other maps remain available.</p><button className="pill" onClick={()=>onCollection('overview')}>Return to geographic overview</button></div>})))
const collectionOptions=[['road-comparison','Modern & historical roads'],['john-baptist','John the Baptist'],...Object.entries(layers).map(([id,[title]])=>[id,title])]
export function AtlasDesk(props){
  const {amend,panel}=useApp()
  const [special,setSpecial]=useState(['john-baptist','road-comparison'].includes(props.layer)?props.layer:null)
  const [returnLayer,setReturnLayer]=useState(null)
  function switchLayer(layer){
    if(!collectionOptions.some(([id])=>id===layer))return
    const isSpecial=['john-baptist','road-comparison'].includes(layer)
    setSpecial(isSpecial?layer:null);setReturnLayer(isSpecial?null:layer)
    if(panel?.name==='atlas')amend({layer,place:null,chapter:null,mapView:null,baptistEvent:null,baptistPlace:null,baptistVerse:null,baptistNotice:null})
  }
  if(special==='road-comparison')return <Suspense fallback={<div className="atlas-desk"><p role="status">Opening local road atlas…</p></div>}><RoadAtlas {...props} collections={collectionOptions} onCollection={switchLayer}/></Suspense>
  if(special==='john-baptist')return <Suspense fallback={<div className="atlas-desk"><p role="status">Opening local John the Baptist atlas…</p></div>}><JohnAtlas {...props} collections={collectionOptions} onCollection={switchLayer}/></Suspense>
  return <StandardAtlasDesk {...props} {...(returnLayer?{layer:returnLayer,place:null,chapter:undefined,mapView:null}:{})} onJohn={()=>switchLayer('john-baptist')} onRoad={()=>switchLayer('road-comparison')}/>
}
export function Atlas(props) {
  return <Sheet title="Historical atlas" wide><AtlasDesk {...props}/></Sheet>
}
