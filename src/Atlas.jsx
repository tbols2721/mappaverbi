import { Dropdown } from './Dropdown.jsx'
import { useRef, useState, useLayoutEffect } from 'react'
import { Plus, Minus, LocateFixed, ChevronLeft, ChevronRight } from 'lucide-react'
import { Sheet, useApp, Choice, Row, Refs, Source } from './ui.jsx'
import { places, layers } from './places.js'
import { events, saints } from './tradition.js'
import coast from './coast.json'
import links from './links.json'
import { people } from './people/index.js'

function mapFrame(names, w, h) {
  const xs=names.map(n=>places[n][0]), ys=names.map(n=>places[n][1])
  const left=Math.min(...xs),right=Math.max(...xs),top=Math.max(...ys),bottom=Math.min(...ys)
  const mid=(top+bottom)/2, ratio=Math.cos(mid*Math.PI/180)
  return {x:(left+right)/2,y:mid,ratio,unit:Math.max(1,Math.min((w-88)/(Math.max(.025,right-left)*ratio),(h-112)/Math.max(.02,top-bottom)))}
}

export function Chart({names,active,select,route,kinds}) {
  const ref=useRef(), drag=useRef(null)
  const [size,resize]=useState([600,400]),[zoom,scale]=useState(1),[move,pan]=useState([0,0])
  const [w,h]=size, {x,y,unit,ratio}=mapFrame(names,w,h)
  const sx=unit*zoom*ratio,sy=unit*zoom
  const project=([lng,lat])=>[w/2+(lng-x-move[0])*sx,h/2+(y+move[1]-lat)*sy]
  const points=names.map(n=>project(places[n]))
  function bound(delta) {
    const cap=(v,max)=>Math.min(max,Math.max(-max,v))
    return [cap(delta[0],w/unit/ratio*.57),cap(delta[1],h/unit*.57)]
  }
  function center(z) {
    scale(z)
    pan(z===1?[0,0]:bound([places[active][0]-x,places[active][1]-y]))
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
    ctx.fillStyle='#b9d7d4';ctx.fillRect(0,0,w,h)
    const colors=['#f4e6c9','#b9d7d4']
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
  },[size,active,zoom,move,names,kinds])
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
export function Atlas({place,layer}) {
  const {open}=useApp()
  const [key,group]=useState(layer||Object.keys(layers).find(k=>layers[k][1].includes(place))||'leo')
  const [,names,caption]=layers[key]
  const [active,select]=useState(place||names[0])
  const [lng,lat,info,ref]=places[active]
  const index=names.indexOf(active)
  return <Sheet title="Historical atlas" wide>
    <Choice label="Maps" options={Object.fromEntries(Object.entries(layers).map(([k,[title]])=>[k,title]))} value={key}
      change={k=>{group(k);select(layers[k][1][0])}}/>
    <div className="atlas">
      <div><Chart key={key} names={names} active={active} select={select} route={key==='voyage'}/>
      <p className="small">{caption} Drag to pan. Zoom centers on the selected place.</p></div>
      <section>
        <div className="mapselect">
          <button className="icon" aria-label="Previous place" disabled={index===0} onClick={()=>select(names[index-1])}><ChevronLeft/></button>
          <Dropdown label="Place" value={active} change={select} items={names.map(n=>({value:n,label:n}))}/>
          <button className="icon" aria-label="Next place" disabled={index===names.length-1} onClick={()=>select(names[index+1])}><ChevronRight/></button>
        </div>
        <div aria-live="polite"><span className="overline">{lat.toFixed(2)}° N · {lng.toFixed(2)}° E</span>
          <h3>{active}</h3><p>{info}</p></div>
        {ref&&<Refs ids={[ref]}/>}
        {people.some(p=>p.places.some(([name])=>name===active))&&<details>
          <summary>Apostles and witnesses here</summary>
          {people.map(p=>{
            const pin=p.places.find(([name])=>name===active)
            return pin&&<Row key={p.id} title={p.name} sub={pin[1]} onClick={()=>open('apostles',{person:p.id,view:'map',place:active})}/>
          })}
        </details>}
        {saints.filter(x=>x.place===active).map(x=><Row title={x.name} key={x.key} onClick={()=>open('saint',{person:x.key})}/>)}
        {events.map((x,i)=>x.place===active&&<Row key={i} title={x.title} sub={x.date} onClick={()=>open('event',{index:i})}/>)}
      </section>
    </div>
    <small>Approximate city or island locations on modern coastlines. Political borders and exact ancient roads are omitted. For nearby sites, use the place list and zoom in.</small>
    <div className="sources">
      {key==='voyage'&&<><Source href={links.paulsea}>Acts 27</Source><Source href={links.voyage}>Acts 28</Source></>}
      <Source href="https://www.openbible.info/geo/">Biblical geography</Source><Source href={links.atlas}>Pleiades · Ancient places</Source><Source href="https://www.naturalearthdata.com/">Natural Earth · Land and lakes</Source>
      <Source href={links.empire}>Roman history maps</Source>
    </div>
  </Sheet>
}
