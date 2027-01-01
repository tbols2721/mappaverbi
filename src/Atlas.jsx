import { Dropdown } from './Dropdown.jsx'
import { useRef, useState, useLayoutEffect } from 'react'
import { Plus, Minus, LocateFixed, ChevronLeft, ChevronRight, BookOpen, ArrowLeftRight, Network, Search, Info, MapPin, Layers } from 'lucide-react'
import { Sheet, useApp, Row, Refs, Source } from './ui.jsx'
import { places as originalPlaces, layers as originalLayers } from './places.js'
import { exodusPlaces, exodusLayer, exodusChapters } from './atlasStudy.js'
import './atlas-desk.css'
const places={...originalPlaces,...exodusPlaces}
const layers={exodus:exodusLayer,...originalLayers}
import { events, saints } from './tradition.js'
import coast from './coast.json'
import links from './links.json'
import { people } from './people/index.js'

function mapFrame(names, w, h, regional=false) {
  const xs=names.map(n=>places[n][0]), ys=names.map(n=>places[n][1])
  const left=regional?30:Math.min(...xs),right=regional?36.4:Math.max(...xs),top=regional?33.25:Math.max(...ys),bottom=regional?26.9:Math.min(...ys)
  const mid=(top+bottom)/2, ratio=Math.cos(mid*Math.PI/180)
  return {x:(left+right)/2,y:mid,ratio,unit:Math.max(1,Math.min((w-88)/(Math.max(.025,right-left)*ratio),(h-112)/Math.max(.02,top-bottom)))}
}

export function Chart({names,active,select,route,kinds,desk=false,regional=false,uncertainty=true}) {
  const ref=useRef(), drag=useRef(null)
  const [size,resize]=useState([600,400]),[zoom,scale]=useState(1),[move,pan]=useState([0,0])
  const [w,h]=size, {x,y,unit,ratio}=mapFrame(names,w,h,regional)
  const sx=unit*zoom*ratio,sy=unit*zoom
  const project=([lng,lat])=>[w/2+(lng-x-move[0])*sx,h/2+(y+move[1]-lat)*sy]
  const points=names.map(n=>project(places[n]))
  function bound(delta) {
    const cap=(v,max)=>Math.min(max,Math.max(-max,v))
    return [cap(delta[0],w/unit/ratio*.57),cap(delta[1],h/unit*.57)]
  }
  function center(z) {
    scale(z)
    pan(z===1||!places[active]?[0,0]:bound([places[active][0]-x,places[active][1]-y]))
  }
  useLayoutEffect(()=>{
    const observer=new ResizeObserver(([entry])=>resize([entry.contentRect.width,entry.contentRect.height]))
    observer.observe(ref.current)
    return ()=>observer.disconnect()
  },[])
  useLayoutEffect(()=>{
    if(zoom>1) center(zoom)
  },[active])
  useLayoutEffect(()=>{
    const el=ref.current, r=Math.min(2,window.devicePixelRatio)
    el.width=w*r
    el.height=h*r
    const ctx=el.getContext('2d')
    ctx.scale(r,r)
    ctx.fillStyle=desk?'#94bcc5':'#b9d7d4';ctx.fillRect(0,0,w,h)
    const colors=desk?['#e8d8ae','#94bcc5']:['#f4e6c9','#b9d7d4']
    coast.forEach((polys,j)=>{
      ctx.beginPath()
      for(const ring of polys) {
        ctx.moveTo(...project(ring[0]))
        for(let i=1;i<ring.length;i++)ctx.lineTo(...project(ring[i]))
        ctx.closePath()
      }
      ctx.fillStyle=colors[j];ctx.fill('evenodd')
      ctx.strokeStyle='#869e8a';ctx.lineWidth=.85;ctx.stroke()
    })
    if (desk && regional) {
      // Labels annotate modern waters only, using the same geographic projection
      // as the Natural Earth coastal geometry, not an ancient itinerary.
      const waters=[['Mediterranean Sea',[32.1,32.45]],['Gulf of Suez',[33.05,28.65]],['Gulf of Aqaba',[34.62,28.9]],['Red Sea',[34.35,27.75]]]
      ctx.font='italic 600 13px Georgia, serif';ctx.fillStyle='#143e56'
      ctx.textAlign='center'
      for (const [label,location] of waters) {
        const [u,v]=project(location),half=ctx.measureText(label).width/2
        if(u>half+5&&u<w-half-5&&v>16&&v<h-45&&points.every(([px,py])=>Math.hypot(px-u,py-v)>65))ctx.fillText(label,u,v)
      }
      ctx.textAlign='start'
    }
    // Approximate distances at the center latitude of this local projection.
    const maxKm=(Math.min(w*.25,95)*111.2)/sy
    const power=10**Math.floor(Math.log10(maxKm))
    const km=[5,2,1].find(m=>m*power<=maxKm)*power
    const bar=km*sy/111.2
    ctx.fillStyle='#fff9eadb'
    ctx.fillRect(7,h-39,Math.max(bar+13,63),32)
    ctx.fillStyle='#143e36'
    ctx.font='600 11px system-ui'
    ctx.fillText(km>=1?Math.round(km)+' km':Math.round(km*1000)+' m',13,h-23)
    ctx.fillRect(13,h-17,bar,2)
    ctx.fillRect(13,h-21,2,6)
    ctx.fillRect(11+bar,h-21,2,6)
    if(route){
      ctx.beginPath()
      points.forEach(([u,v],i)=>i?ctx.lineTo(u,v):ctx.moveTo(u,v))
      ctx.lineWidth=2;ctx.setLineDash([6,5]);ctx.strokeStyle='#79442c';ctx.stroke();ctx.setLineDash([])
    }
    if (desk && regional && uncertainty) {
      for (const [u,v] of points) {
        // Constant screen-space halo identifies a regional marker, not an error radius.
        ctx.beginPath();ctx.arc(u,v,15,0,Math.PI*2)
        ctx.setLineDash([3,4]);ctx.lineWidth=1.5;ctx.strokeStyle='#7b412b';ctx.stroke();ctx.setLineDash([])
      }
    }
    const occupied=points.map(([u,v])=>[u-8,v-8,u+8,v+8])
    occupied.push([0,h-42,112,h],[w-136,h-56,w,h])
    const order=names.map((_,i)=>i).sort((a,b)=>Number(names[b]===active)-Number(names[a]===active))
    for (const i of order) {
      const name=names[i], [u,v]=points[i], chosen=name===active
      ctx.font=(chosen?'bold 14':'600 12')+'px system-ui'
      const labelWidth=ctx.measureText(name).width+9
      for(const [dx,dy] of [[-labelWidth/2,-33],[-labelWidth/2,11],[12,-10],[-labelWidth-12,-10]]){
        const a=Math.max(4,Math.min(w-labelWidth-4,u+dx)), b=v+dy
        if (u<0||u>w||b<0||b+20>h||occupied.some(([l,t,r,d])=>a<r&&a+labelWidth>l&&b<d&&b+20>t))continue
        occupied.push([a,b,a+labelWidth,b+20])
        ctx.fillStyle=chosen?'#193f35':'#fff9eaed';ctx.beginPath();ctx.roundRect(a,b,labelWidth,20,5);ctx.fill()
        ctx.fillStyle=chosen?'#fff9ea':'#1a3732';ctx.fillText(name,a+4.5,b+14)
        break
      }
    }
    order.reverse().forEach(i=>{
      const chosen=names[i]===active
      const [u,v]=points[i], kind=kinds?.[i],radius=chosen?8:6
      ctx.beginPath()
      if(kind==='Context')ctx.rect(u-radius,v-radius,2*radius,2*radius)
      else if(kind==='Tradition'){
        ctx.moveTo(u,v-radius-2);ctx.lineTo(u+radius+2,v)
        ctx.lineTo(u,v+radius+2);ctx.lineTo(u-radius-2,v);ctx.closePath()
      }else ctx.arc(u,v,radius,0,Math.PI*2)
      ctx.fillStyle=chosen?'#a3441f':'#204f45';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#fffaf0';ctx.stroke()
    })
  },[size,active,zoom,move,names,kinds,route,desk,regional,uncertainty])
  function down(e) {
    const canvas=ref.current
    canvas.setPointerCapture(e.pointerId)
    drag.current={x:e.clientX,y:e.clientY,origin:move}
  }
  function pointer(e,last) {
    const start=drag.current
    if (!start)return
    const dx=e.clientX-start.x,dy=e.clientY-start.y
    if (last)drag.current=null
    if (Math.hypot(dx,dy)>5) {
      pan(bound([start.origin[0]-dx/sx,start.origin[1]+dy/sy]))
    } else if(last) {
      const rect=ref.current.getBoundingClientRect()
      const distances=points.map(([u,v])=>Math.hypot(e.clientX-rect.left-u,e.clientY-rect.top-v))
      const d=Math.min(...distances)
      if (d<25)select(names[distances.indexOf(d)])
    }
  }
  return <div className="chart">
    <canvas ref={ref} aria-label="Map of selected places. Choose any place using the list." role="img"
      onPointerDown={down} onPointerMove={e=>pointer(e,false)} onPointerUp={e=>pointer(e,true)} onPointerCancel={()=>drag.current=null}/>
    <div className="map-controls">
      <button className="icon" aria-label="Zoom in" disabled={zoom>=32} onClick={()=>center(zoom*2)}><Plus/></button>
      <button className="icon" aria-label="Zoom out" disabled={zoom<=1} onClick={()=>center(zoom/2)}><Minus/></button>
      <button className="icon" aria-label="Reset map" onClick={()=>center(1)}><LocateFixed/></button>
    </div>
  </div>
}
export function AtlasDesk({place,layer,chapter:initialChapter, uncertainty:initialUncertainty=true}) {
  const {open,db,lang,amend,panel}=useApp()
  const [key,group]=useState(()=>layers[layer]?layer:Object.keys(layers).find(k=>layers[k][1].includes(place))||'exodus')
  const [chapter,setChapter]=useState(()=>initialChapter??(place?'':19)),[query,setQuery]=useState(''),[uncertainty,setUncertainty]=useState(initialUncertainty)
  const [title,names,caption]=layers[key]
  const [active,select]=useState(()=>names.includes(place)?place:key==='exodus'?(initialChapter===14?null:'Sinai Peninsula'):names[0])
  const study=key==='exodus'?exodusChapters.find(c=>c.chapter===chapter):null
  const detail=places[active], ref=study?.verse||detail?.[3]
  const index=names.indexOf(active)
  // Persist only navigational atlas arguments in the in-memory panel stack, so
  // Back from an edition comparison restores the selected map and chapter.
  function save(patch){if(panel?.name==='atlas')amend(patch)}
  function changeLayer(k){
    const c=k==='exodus'?19:'', n=k==='exodus'?'Sinai Peninsula':layers[k][1][0]
    group(k);setQuery('');setChapter(c);select(n);save({layer:k,chapter:c,place:n})
  }
  function choosePlace(name,k=key){setChapter('');select(name);setQuery('');save({layer:k,chapter:'',place:name})}
  function chooseChapter(c){setChapter(c.chapter);select(c.place||null);setQuery('');save({layer:key,chapter:c.chapter,place:c.place})}
  const matches=query.trim()?Object.keys(places).filter(n=>n.toLowerCase().includes(query.trim().toLowerCase())):[]
  function jumpPlace(n){
    const next=names.includes(n)?key:Object.keys(layers).find(k=>layers[k][1].includes(n))
    if(next){group(next);choosePlace(n,next)}
  }
  const reading=db.get(ref), edition=reading?.[lang]?lang:'drc'
  const related=study?.related|| (ref?[[ref,'Read the source passage']]:[])
  return <div className="atlas-desk">
    <div className="atlas-toolbar">
      <label className="atlas-layer"><span>Map collection</span><select aria-label="Map collection" value={key} onChange={e=>changeLayer(e.target.value)}>
        {Object.entries(layers).map(([k,[name]])=><option key={k} value={k}>{k==='exodus'?'Pentateuch / Exodus':name}</option>)}
      </select></label>
      <label className="atlas-toggle"><input type="checkbox" checked={uncertainty} onChange={e=>{setUncertainty(e.target.checked);save({uncertainty:e.target.checked})}}/> Regional marker halos</label>
      <small>Modern coastlines · Offline map</small>
      <div className="atlas-search"><Search size={19}/><input aria-label="Search places" type="search" placeholder="Search places" value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&matches.length){e.preventDefault();jumpPlace(matches[0])}if(e.key==='Escape'&&query){e.preventDefault();e.stopPropagation();setQuery('')}}}/>
        {query.trim()&&<div className="atlas-results" aria-label="Place search results">{matches.length?matches.map(n=><button key={n} onClick={()=>jumpPlace(n)}>{n}</button>):<p role="status">No places found.</p>}</div>}
      </div>
    </div>
    <div className="atlas-spread">
      <nav className="atlas-rail" aria-label="Map chapters and collections">
        <h3>{title} · Map atlas</h3>
        {key==='exodus'&&<div className="atlas-chapters">{exodusChapters.map(c=><button key={c.chapter} aria-pressed={chapter===c.chapter} onClick={()=>chooseChapter(c)}><span className="atlas-dot"/>Exodus {c.chapter} · {c.label}</button>)}</div>}
        <h4>Places</h4>
        <div className="atlas-places">{names.map(n=><button key={n} aria-pressed={!study&&active===n} onClick={()=>choosePlace(n)}><MapPin size={15}/>{n}</button>)}</div>
        <h4>Other maps</h4>
        <div className="atlas-collections">{Object.entries(layers).filter(([k])=>k!==key).map(([k,[label]])=><button key={k} onClick={()=>changeLayer(k)}>{label}</button>)}</div>
      </nav>
      <main className="atlas-map">
        <div className="atlas-map-title"><h3>{title}</h3><span>{key==='exodus'?'Regional view · no reconstructed route':'Selected places · modern geography'}</span></div>
        <Chart key={key} names={names} active={active} select={choosePlace} route={key==='voyage'} desk regional={key==='exodus'} uncertainty={uncertainty}/>
        <div className="atlas-map-notes">
          <div className="atlas-legend"><h4>Legend</h4><span><i className="atlas-pin"/> {key==='exodus'?'Modern regional marker':'Selected place'}</span>
            {key==='exodus'&&<span><i className="atlas-halo"/> Regional halo (not a distance)</span>}
            {key==='voyage'&&<span><i className="atlas-dash"/> Narrative stops · schematic</span>}
            <span><i className="atlas-water"/> Modern water</span>
          </div>
          <div><p>{caption}</p><small>Drag to pan. Zoom centers on the selected place. Distances are approximate.</small></div>
        </div>
      </main>
      <aside className="atlas-context">
        <div className="mapselect">
          <button className="icon" aria-label="Previous place" disabled={index<=0} onClick={()=>choosePlace(names[index-1])}><ChevronLeft/></button>
          <Dropdown label="Place" value={active||''} change={choosePlace} items={names.map(n=>({value:n,label:n}))}/>
          <button className="icon" aria-label="Next place" disabled={index>=names.length-1} onClick={()=>choosePlace(names[index+1])}><ChevronRight/></button>
        </div>
        <div aria-live="polite">
          <span className="atlas-context-kicker">{study?'Scripture · Exodus '+study.chapter:'Geographic context'}</span>
          <h3>{study?study.title:active}</h3>
          <p>{study?study.note:detail?.[2]}</p>
          {!study&&detail&&<small>{detail[1].toFixed(2)}° N · {detail[0].toFixed(2)}° E · Approximate display anchor</small>}
        </div>
        {reading&&<div className="atlas-context-actions">
          <Row icon={BookOpen} title="Read in context" onClick={()=>open('chapter',{start:ref,edition})}/>
          <Row icon={ArrowLeftRight} title="Compare editions" onClick={()=>open('compare',{start:ref,edition})}/>
          <Row icon={Network} title="Connections" onClick={()=>open('study',{verse:ref,edition,view:'links'})}/>
          <Refs ids={[ref]}/>
        </div>}
        <p className="atlas-caution"><Info size={20}/><span>{study?.uncertainty||'Approximate positions on modern geography. These markers do not establish exact ancient boundaries or journeys.'}</span></p>
        {active&&people.some(p=>p.places.some(([name])=>name===active))&&<details><summary>Apostles and witnesses here</summary>
          {people.map(p=>{const pin=p.places.find(([name])=>name===active);return pin&&<Row key={p.id} title={p.name} sub={pin[1]} onClick={()=>open('apostles',{person:p.id,view:'map',place:active})}/>})}
        </details>}
        {saints.filter(x=>x.place===active).map(x=><Row title={x.name} key={x.key} onClick={()=>open('saint',{person:x.key})}/>)}
        {events.map((x,i)=>x.place===active&&<Row key={i} title={x.title} sub={x.date} onClick={()=>open('event',{index:i})}/>)}
        <details className="atlas-source-details"><summary>Sources and map credits</summary><div className="sources">
          {study&&<Source href={study.source}>USCCB · Exodus {study.chapter}</Source>}
          {key==='voyage'&&<><Source href={links.paulsea}>Acts 27</Source><Source href={links.voyage}>Acts 28</Source></>}
          <Source href="https://www.openbible.info/geo/">Biblical geography</Source><Source href={links.atlas}>Pleiades · Ancient places</Source><Source href="https://www.naturalearthdata.com/">Natural Earth · Land and lakes</Source><Source href={links.empire}>Roman history maps</Source>
        </div></details>
      </aside>
    </div>
    <section className="atlas-next" aria-label="What to study next"><h3><Layers size={22}/> What to study next</h3>
      {related.filter(([id])=>db.get(id)).map(([id,label])=><button key={id} onClick={()=>open('passage',{id})}><BookOpen size={23}/><span><strong>{db.get(id).ref}</strong><small>{label}</small></span><ChevronRight size={18}/></button>)}
      {!related.length&&<small>Choose a place with a Scripture reference.</small>}
    </section>
  </div>
}
export function Atlas(props) {
  return <Sheet title="Historical atlas" wide><AtlasDesk {...props}/></Sheet>
}
