import {useMemo,useState} from 'react'
import {Chart} from './AtlasChart.jsx'
import {Source,useApp} from './ui.jsx'
import {PlaceReferences} from './PlaceReferences.jsx'
import {versions} from './scripture.js'
import {roadBounds,roadData,chronologyLabels,historicalRoads,roadCounts,allRoadPlaces,formatRoadDate,formatRoadUncertainty,referencePlaceForRoadPlace} from './roadAtlas.js'
import './road-atlas.css'

const modes=['Modern','Historical','Blend']
const firstChoice='ancient-687928'
const labelsFor=p=>p.name+(p.kind==='modern'?' · modern':' · ancient')
export default function RoadAtlas({collections,onCollection,studyEdition,mapView,roadMode,roadFilter,roadBlend,roadModern,roadHistorical,roadPlace,roadSegment}){
 const {amend,open,db,lang}=useApp()
 const edition=Object.hasOwn(versions,studyEdition)?studyEdition:lang
 const [mode,setMode]=useState(modes.includes(roadMode)?roadMode:'Blend')
 const [filter,setFilter]=useState(['focus','first','all'].includes(roadFilter)?roadFilter:'focus')
 const [blend,setBlend]=useState(Number.isInteger(roadBlend)&&roadBlend>=0&&roadBlend<=100?roadBlend:50)
 const [modern,setModern]=useState(roadModern!==false),[historical,setHistorical]=useState(roadHistorical!==false)
 const [query,setQuery]=useState(''),[selected,setSelected]=useState(allRoadPlaces.some(p=>p.id===roadPlace)?roadPlace:firstChoice)
 const [segment,setSegment]=useState(Number.isSafeInteger(roadSegment)?roadSegment:null)
 const [view,setView]=useState(mapView&&Number.isFinite(mapView.x)&&Number.isFinite(mapView.y)&&Number.isFinite(mapView.zoom)?mapView:null)
 const modernAlpha=modern&&mode!=='Historical'?(mode==='Blend'?1-blend/100:1):0
 const ancientAlpha=historical&&mode!=='Modern'?(mode==='Blend'?blend/100:1):0
 const shown=useMemo(()=>historicalRoads(filter),[filter])
 const selectedRoad=ancientAlpha>0?shown.find(r=>r.id===segment):null
 const places=useMemo(()=>allRoadPlaces.filter(p=>p.kind==='modern'?mode==='Modern'||mode==='Blend'&&blend<100:mode==='Historical'||mode==='Blend'&&blend>0),[mode,blend])
 const current=places.find(p=>p.id===selected)
 const referencePlace=referencePlaceForRoadPlace(current)
 const points=Object.fromEntries(places.map(p=>[p.id,p.point]))
 const placeLabels=Object.fromEntries(places.map(p=>[p.id,mode==='Blend'&&p.kind==='modern'&&(view?.zoom??1)<1.75&&p.id!==current?.id&&!['Jerusalem','Nazareth','Gaza','Damascus','Tel Aviv-Yafo','Haifa','Amman'].includes(p.name)?'':mode==='Blend'&&places.some(q=>q.id!==p.id&&q.name===p.name)?p.name+' · '+p.kind:p.name]))
 const markerColors=Object.fromEntries(places.map(p=>[p.id,p.kind==='modern'?'#17617b':'#9b4b29']))
 const matches=places.filter(p=>labelsFor(p).toLowerCase().includes(query.trim().toLowerCase())||p.sourceName?.toLowerCase().includes(query.trim().toLowerCase()))
 const roadLayers=useMemo(()=>[
   ...(modernAlpha>0?[{kind:'modern',opacity:modernAlpha,rows:roadData.modern}]:[]),
   ...(ancientAlpha>0?[{kind:'historical',opacity:ancientAlpha,rows:shown}]:[])
 ],[modernAlpha,ancientAlpha,shown])
 function update(patch,set,value){set(value);amend(patch)}
 function choosePlace(id){if(!places.some(p=>p.id===id))return;setSelected(id);amend({roadPlace:id})}
 function chooseRoad(r){const id=typeof r==='number'?r:null;setSegment(id);if(id!=null)amend({roadSegment:id});else amend({roadSegment:null})}
 function changeMode(value){update({roadMode:value},setMode,value)}
 const count=shown.length
 return <div className="atlas-desk road-atlas">
  <div className="road-atlas-top"><label>Map collection<select aria-label="Map collection" value="road-comparison" onChange={e=>onCollection(e.target.value)}>{collections.map(([id,name])=><option key={id} value={id}>{name}</option>)}</select></label><div><span className="overline">Levant · regional pilot</span><h3>Roads across time</h3><p className="small road-intro">Compare the same geography across time.</p></div></div>
  <div className="road-layer-controls">
   <div role="group" aria-label="Map presentation" className="road-tabs">{modes.map(k=><button className="pill" key={k} aria-pressed={mode===k} onClick={()=>changeMode(k)}>{k}</button>)}</div>
   {mode==='Blend'&&<label className="road-blend">Historical layer · {blend}%<input type="range" aria-label="Historical road opacity percentage" min="0" max="100" step="5" value={blend} onChange={e=>update({roadBlend:Number(e.target.value)},setBlend,Number(e.target.value))}/></label>}
   <details className="road-advanced"><summary>Layers &amp; historical dates</summary><div>
    <label className="road-toggle"><input type="checkbox" checked={modern} onChange={e=>update({roadModern:e.target.checked},setModern,e.target.checked)}/>Modern roads</label>
    <label className="road-toggle"><input type="checkbox" checked={historical} onChange={e=>update({roadHistorical:e.target.checked},setHistorical,e.target.checked)}/>Roman-period roads</label>
    <label className="road-filter">Historical date scope<select value={filter} onChange={e=>{setSegment(null);amend({roadFilter:e.target.value,roadSegment:null});setFilter(e.target.value)}}><option value="focus">1–100 CE dated + undated context</option><option value="first">Only source dates overlapping 1–100 CE</option><option value="all">All included Roman-period records</option></select></label>
   </div></details>
  </div>
  <div className="road-workspace">
   <section className="road-map-area" aria-label="Aligned road map">
    <div className="road-map-heading"><strong>{mode==='Modern'?'Modern · Natural Earth v5.0.0':mode==='Historical'?'Historical · modern geography':'Aligned modern + historical evidence'}</strong><span className="small">{modernAlpha>0?roadData.modern.length:0} modern · {ancientAlpha>0?count:0} historical records</span>{ancientAlpha>0&&<p className="road-scope-note small">{filter==='focus'?roadCounts['first-dated']+' dated overlap 1–100 CE · '+roadCounts.undated+' undated':filter==='first'?'Only source dates overlapping 1–100 CE':'All Roman-period records · not a first-century snapshot'}</p>}</div>
    <Chart names={places.map(p=>p.id)} places={points} active={current?.id} select={choosePlace} extent={roadBounds} desk details={true} uncertainty={false} initialView={view} onViewChange={v=>{setView(v);amend({mapView:v})}} displayLabels={placeLabels} markerColors={markerColors} kinds={places.map(p=>p.kind==='modern'?'Context':'Site')} roadLayers={roadLayers} selectedRoadId={selectedRoad?.id} onRoadSelect={chooseRoad} roadCoverage={roadBounds}/>
    <div className="road-legend" aria-label="Map legend">
     {modernAlpha>0&&<span><i className="road-ne-line"/>Modern road (generalized)</span>}{ancientAlpha>0&&<><span><i className="road-hist-line"/>Historical geometry · certain</span><span><i className="road-hist-dash"/>Conjectured</span><span><i className="road-hist-dot"/>Hypothetical</span>{filter==='all'&&<span><i className="road-other-line"/>Other dated</span>}{filter!=='first'&&<span><i className="road-unknown-line"/>Undated · faded</span>}</>}{places.some(p=>p.kind==='modern')&&<span><i className="road-pin modern"/>Modern place</span>}{places.some(p=>p.kind==='ancient')&&<span><i className="road-pin ancient"/>Ancient place</span>}<span><i className="road-coverage"/>Extract limits, not borders</span>
    </div>
    <p className="small road-caution">Source geometry certainty is not chronology. {roadCounts['first-dated']} records have dates/formalization overlapping 1–100 CE; {roadCounts.undated} lack a usable first-century date; {roadCounts['other-dated']} have other dated evidence. A later formalization does not disprove an older track. Modern roads are not live navigation data. No reconstructed biblical journey or political boundary. Zoom, pan, pinch, or select a place.</p>
   </section>
   <aside className="road-evidence">
    <h3>Explore evidence</h3>
    <label>Search places<input type="search" aria-label="Search road atlas places" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Ancient or modern name"/></label>
    <label>Place<select aria-label="Road atlas place" value={current?.id||''} onChange={e=>choosePlace(e.target.value)}><option value="">Choose a place</option>{!matches.some(p=>p.id===current?.id)&&current&&<option value={current.id}>{labelsFor(current)} (selected)</option>}{matches.map(p=><option key={p.id} value={p.id}>{labelsFor(p)}</option>)}</select></label>
    {query&&!matches.length&&<p role="status">No matching places in this display.</p>}
    {current&&<section className="road-evidence-card"><span className="overline">{current.kind==='ancient'?'Ancient gazetteer':'Modern reference'}</span><h4>{current.name}</h4>{current.sourceName&&<p className="small">Source name: {current.sourceName}</p>}<p>{current.detail}</p><p className="small">Approximate point: {current.point[1].toFixed(3)}° N, {current.point[0].toFixed(3)}° E. {current.kind==='ancient'?current.date?'Gazetteer date range '+current.date.map(formatRoadDate).join(' – ')+'.':'Gazetteer dates not established in this record.':''}</p>
      {current.kind==='ancient'?<><Source href={'https://pleiades.stoa.org/places/'+current.sourceId}>Pleiades place {current.sourceId} · CC BY 3.0</Source>{current.creators?.length>0&&<p className="small">Credit: {current.creators.join('; ')}.</p>}{current.archiveUrl&&<Source href={current.archiveUrl}>Pinned location record · {current.locationId}</Source>}</>:<Source href="https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-populated-places/">Natural Earth place {current.sourceId} · public domain</Source>}
      {referencePlace?<PlaceReferences key={current.id+':'+edition} db={db} place={referencePlace} edition={edition} open={open}/>:!!current.verseIds?.length&&<div className="road-featured"><h4>Featured Scripture · {edition.toUpperCase()}</h4><p className="small">Selected context passages, not a complete mention index.</p>{current.verseIds.filter(id=>db.get(id)?.[edition]).map(id=><button key={id} className="pill" onClick={()=>open('study',{verse:id,edition})}>{db.get(id).ref}</button>)}{!current.verseIds.some(id=>db.get(id)?.[edition])&&<p className="small">No featured passage in this edition.</p>}</div>}
    </section>}
    <label>Historical road segment<select aria-label="Historical road segment" value={selectedRoad?.id||''} disabled={!ancientAlpha} onChange={e=>chooseRoad(e.target.value?Number(e.target.value):null)}><option value="">Select a record, or tap a road</option>{shown.map(r=><option key={r.id} value={r.id}>{r.name} · {r.id}</option>)}</select></label>
    {selectedRoad&&<section className="road-evidence-card"><span className="overline">{selectedRoad.type} · {selectedRoad.certainty}</span><h4>{selectedRoad.name}</h4><p><strong>{chronologyLabels[selectedRoad.chronology]}</strong></p><p className="small">Start: {formatRoadDate(selectedRoad.dates[0])} · end: {formatRoadDate(selectedRoad.dates[2])}. Possible earlier span: {formatRoadUncertainty(selectedRoad.dates[1])}. Possible later span: {formatRoadUncertainty(selectedRoad.dates[3])}. {selectedRoad.period?'Formalization: '+selectedRoad.period+'.':''}</p><p className="small">Digitized by {selectedRoad.author}. Source references: {selectedRoad.bibliography}.</p>
      <Source href={'https://itiner-e.org/route-segment/'+selectedRoad.id}>Itiner-e record {selectedRoad.id} · CC BY 4.0</Source><p className="small">A mapped road segment is not a verified biblical itinerary.</p></section>}
    <details className="road-credits"><summary>Sources, dates and coverage</summary><p className="small">Pilot rectangle 34.2–36.8° E, 30.8–33.7° N; clipped source geometry only. Generalized present-day land/water and relief are reused in both views, not a reconstruction of the ancient landscape.</p><Source href="https://itiner-e.org/about">Brughmans, de Soto, Pažout &amp; Bjerregaard Vahlstrup · Itiner-e © 2024, live export snapshot Jan 1, 2027 · CC BY 4.0 (cropped)</Source><Source href="https://creativecommons.org/licenses/by/4.0/">Itiner-e license</Source><Source href="https://doi.org/10.1038/s41597-025-06140-z">de Soto et al. 2025 · data paper and chronology limits</Source><Source href="https://www.naturalearthdata.com/downloads/10m-cultural-vectors/roads/">Natural Earth · road vectors v5.0.0</Source><Source href="https://www.naturalearthdata.com/about/terms-of-use/">Natural Earth · public-domain data</Source><Source href="https://pleiades.stoa.org/help/using-pleiades-data">Pleiades · gazetteer attribution</Source><Source href="https://creativecommons.org/licenses/by/3.0/">Pleiades license CC BY 3.0</Source><Source href="https://doi.org/10.5067/MEaSUREs/SRTM/SRTMGL1.003">NASA SRTM · modern relief</Source></details>
   </aside>
  </div>
 </div>
}
