import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, Link2, MapPin, Map as MapIcon, LibraryBig } from 'lucide-react'
import { Sheet, useApp, Choice, Source, Refs, Row } from './ui.jsx'
import { groups, people, profiles, views, contextFor, profilePath } from './people/index.js'
import { Chart } from './Atlas.jsx'
import { places, layers } from './places.js'
import links from './links.json'
import './people.css'

const categories={
  Church:'Catholic teaching and commentary',
  Document:'Historical documents',
  Book:'Books',
  Paper:'Research papers and chapters'
}
const evidence={
  Scripture:'A biblical scene or a place named in a passage.',
  Tradition:'A later account, shrine or local tradition.',
  Context:'A place that helps explain the setting. A visit is not implied.'
}
function PeopleMap({entry,place,compact=false}){
  const {amend,open}=useApp()
  const names=entry.places.map(x=>x[0]), kinds=entry.places.map(x=>x[1])
  const i=Math.max(0,names.indexOf(place))
  const [name,kind,event,ref]=entry.places[i]
  const select=place=>amend({place})
  const atlasLayer=Object.keys(layers).find(k=>layers[k][1].includes(name))
  return <div className={compact?'mini-map':'people-map'}>
    <div>
      <Chart key={entry.id} names={names} active={name} select={select} kinds={kinds}/>
      {!compact&&<>
        <div className="legend">{Object.keys(evidence).filter(k=>kinds.includes(k)).map(k=>
          <span key={k} title={evidence[k]}><i className={k}/>{k}</span>)}</div>
        <small>Drag to pan. Zoom centers on the selected place. Pins are approximate and do not trace a route.</small>
      </>}
    </div>
    <div className="place-detail">
      <div className="mapselect">
        <button className="icon" aria-label="Previous place" disabled={i===0} onClick={()=>select(names[i-1])}><ChevronLeft/></button>
        <select aria-label="Profile place" value={name} onChange={e=>select(e.target.value)}>
          {names.map(n=><option key={n}>{n}</option>)}
        </select>
        <button className="icon" aria-label="Next place" disabled={i===names.length-1} onClick={()=>select(names[i+1])}><ChevronRight/></button>
      </div>
      <div aria-live="polite">
        <span className="overline">{kind} · {i+1} of {names.length}</span>
        <p>{event}</p>
        {!compact&&<><small>{evidence[kind]}</small><p className="small">{places[name][2]}</p></>}
      </div>
      {ref&&<Refs ids={[ref]}/>}
      {compact?<button className="link" onClick={()=>amend({view:'map'})}><MapIcon size={16}/>Explore the map</button>:
        <button className="pill" onClick={()=>open('atlas',{place:name,layer:atlasLayer})}><MapPin/>Open in atlas</button>}
    </div>
  </div>
}

function History({entry}){
  return <div className="people-columns">
    <section>
      <h3>Historical setting</h3>
      <p>{entry.context}</p>
      <h3>Tradition and evidence</h3>
      <p>{entry.tradition}</p>
      <div className="sources">{entry.sources.filter(([kind])=>kind==='Document'||kind==='Church').map(([kind,title,url])=>
        <Source key={title} href={url}>{title}</Source>)}</div>
    </section>
    <aside className="records">
      <h3>In the Roman world</h3>
      <small>These records give historical context. Some were written after the events and do not name {entry.name}.</small>
      {contextFor(entry.id).map(record=><section key={record.id}>
        <span className="overline">{record.date}</span>
        <h4>{record.title}</h4><p>{record.body}</p><Refs ids={[record.ref]}/>
        <Source href={record.url}>{record.label}</Source>
      </section>)}
    </aside>
  </div>
}

function Scripture({entry}){
  const {db,open}=useApp()
  return <>
    <p className="small">Douay–Rheims · Select a verse to read the Latin, open the chapter or make a note. Some readings give context for the person or group.</p>
    <div className="passages">{entry.refs.map(id=>{
      const verse=db.get(id)
      return <button key={id} className="passage" onClick={()=>open('passage',{id})}>
        <span className="overline"><BookOpen size={16}/>{verse.ref}</span>
        <span>{verse.drc}</span>
      </button>
    })}</div>
  </>
}

function Sources({entry}){
  return <>
    <p className="small">Links open in a new tab. Some publishers provide an abstract or a catalog entry and require library access for the full text. Later stories may record a community’s beliefs without verifying an event.</p>
    <div className="reading-list">{Object.entries(categories).map(([type,label])=>
      <section key={type}><h3>{label}</h3>
        {entry.sources.filter(([kind])=>kind===type).map(([,title,url,description])=>
          <div key={title}><Source href={url}>{title}</Source><p>{description}</p></div>)}
      </section>)}</div>
    <h3>Sources for the Roman setting</h3>
    {contextFor(entry.id).map(record=><div key={record.id}><Source href={record.url}>{record.label}</Source></div>)}
    <div className="sources">
      <Source href="https://bible.usccb.org/bible/matthew/10">Matthew 10 · The Twelve</Source>
      <Source href="https://bible.usccb.org/bible/acts/1">Acts 1 · Matthias</Source>
      <Source href="https://www.vatican.va/content/benedict-xvi/en/audiences/2007/documents/hf_ben-xvi_aud_20070214.html">Benedict XVI · Women at the service of the Gospel</Source>
    </div>
  </>
}

export function Apostles({person='peter',view='life',place}){
  const {amend}=useApp()
  const entry=profiles.get(person)||people[0]
  const group=groups.find(([,items])=>items.includes(entry))[0]
  const index=people.indexOf(entry), top=useRef(null)
  const [copy,status]=useState('')
  function choose(person){amend({person,place:null})}
  useLayoutEffect(()=>{
    top.current.parentElement.scrollTop=0
    status('')
  },[person,view])
  async function share(){
    const url=new URL(profilePath({person,view}),location.href).href
    try {await navigator.clipboard.writeText(url);status('Copied')}
    catch {status(url)}
  }
  return <Sheet title="Apostles and witnesses" wide>
    <div className="person" ref={top}>
      <div className="person-tools">
        <div className="who">
          <button className="icon" aria-label="Previous person" disabled={index===0} onClick={()=>choose(people[index-1].id)}><ChevronLeft/></button>
          <select aria-label="Choose a person" value={entry.id} onChange={e=>choose(e.target.value)}>
            {groups.map(([label,items])=><optgroup key={label} label={label}>
              {items.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}
            </optgroup>)}
          </select>
          <button className="icon" aria-label="Next person" disabled={index===people.length-1} onClick={()=>choose(people[index+1].id)}><ChevronRight/></button>
        </div>
        <button className="pill copy-profile" aria-label="Copy profile link" onClick={share}><Link2/><span>{copy==='Copied'?'Copied':'Copy link'}</span></button>
      </div>
      {copy&&copy!=='Copied'&&<input aria-label="Profile link" readOnly value={copy} onFocus={e=>e.target.select()}/>}
      <Choice label="Profile section" options={views} value={view} change={view=>amend({view})}/>
      {view==='life'?<div className="people-columns">
        <section>
          <span className="overline">{group}</span>
          <h3 className="person-name">{entry.name}</h3>
          <p className="subtitle">{entry.title}</p>
          {entry.aliases&&<p className="small">{entry.aliases}</p>}
          <p>{entry.bio}</p>
          <Refs ids={entry.refs.slice(0,3)}/>
          <Row icon={BookOpen} title="Historical setting and tradition" onClick={()=>amend({view:'history'})}/>
          <Row icon={LibraryBig} title="Books, papers and documents" sub={entry.sources.length+' selected sources'} onClick={()=>amend({view:'sources'})}/>
        </section>
        <PeopleMap entry={entry} place={place} compact/>
      </div>:<>
        <div className="person-title"><span className="overline">{group}</span><h3>{entry.name}</h3></div>
        {view==='history'&&<History entry={entry}/>}
        {view==='scripture'&&<Scripture entry={entry}/>}
        {view==='sources'&&<Sources entry={entry}/>}
        {view==='map'&&<>
          <PeopleMap entry={entry} place={place}/>
          <div className="sources"><Source href={links.atlas}>Pleiades · Ancient places</Source>
            <Source href="https://www.openbible.info/geo/">Biblical geography</Source>
            <Source href="https://www.naturalearthdata.com/">Natural Earth · Modern coastlines</Source></div>
        </>}
      </>}
      <div className="people-foot"><small>{index+1} of {people.length}</small>
        {index<people.length-1&&<button className="link" onClick={()=>choose(people[index+1].id)}>Next · {people[index+1].name}<ArrowRight size={15}/></button>}</div>
    </div>
  </Sheet>
}
