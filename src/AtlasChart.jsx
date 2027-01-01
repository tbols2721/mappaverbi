import {useEffect,useLayoutEffect,useRef,useState} from 'react'
import {Plus,Minus,LocateFixed,MapPin} from 'lucide-react'
import coast from './coast.json'
import {boundedJson,boundedAssetBytes,validatePhysicalMap,geographicByteLimits,localTerrainBounds,reliefLimits,validateReliefHeader} from './atlasAssets.js'
import {MAP_BOUNDS,clamp,mapFrame,projection,zoomAt,panBy,intersects,distanceScale,zoomLimits} from './atlasMap.js'

const requests=new Map(),images=new Map()
function localImage(path){
  if(!Object.hasOwn(reliefLimits,path))return Promise.reject(new Error('Invalid terrain asset'))
  if(!images.has(path)){
    const pending=fetch('./maps/'+path).then(response=>boundedAssetBytes(response,reliefLimits[path][0])).then(bytes=>validateReliefHeader(bytes,path)).then(bytes=>new Promise((resolve,reject)=>{
      const img=new Image(),url=URL.createObjectURL(new Blob([bytes],{type:'image/webp'}))
      img.onload=()=>{URL.revokeObjectURL(url);if(img.naturalWidth===reliefLimits[path][1]&&img.naturalHeight===reliefLimits[path][2])resolve(img);else reject(new Error('Invalid terrain dimensions'))}
      img.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('Invalid terrain image'))}
      img.src=url
    })).catch(error=>{images.delete(path);throw error})
    images.set(path,pending)
  }
  return images.get(path)
}
function bundledMap(level){
  if(!requests.has(level)){
    const pending=Promise.all([fetch('./maps/physical-'+level+'.json').then(response=>boundedJson(response,geographicByteLimits[level])).then(data=>validatePhysicalMap(data,level)),localImage('relief.webp')]).catch(error=>{requests.delete(level);throw error})
    requests.set(level,pending)
  }
  return requests.get(level)
}
const geometryCache=new WeakMap()
function mapGeometry(data){
  if(geometryCache.has(data))return geometryCache.get(data)
  function path(rings,close){
    const out=new Path2D()
    for(const ring of rings){
      if(!ring.length)continue
      out.moveTo(...ring[0]);for(let i=1;i<ring.length;i++)out.lineTo(...ring[i])
      if(close)out.closePath()
    }
    return out
  }
  const shape={land:data.land.map(([box,rings])=>[box,path(rings,true)]),lakes:data.lakes.map(([box,rings])=>[box,path(rings,true)]),rivers:data.rivers.map(([box,name,rank,line])=>[box,name,rank,path([line],false)])}
  geometryCache.set(data,shape);return shape
}
// Approximate placement of labels for modern water bodies; not historical sites.
const waters=[
 ['Mediterranean Sea',[24,33],0],['Black Sea',[34,43],0],['Red Sea',[36.1,23.8],0],
 ['Aegean Sea',[25.4,37.2],1],['Adriatic Sea',[16,42.6],1],['Gulf of Suez',[33.05,28.65],2],
 ['Gulf of Aqaba',[34.62,28.9],2],['Sea of Galilee',[35.59,32.83],4],['Dead Sea',[35.48,31.49],4],
]
export function Chart({names,active,select,route,kinds,desk=false,regional=false,uncertainty=true,places,extent,details=true,contextLabels=[],initialView=null,onViewChange,displayLabels,markerColors,roadLayers,selectedRoadId,onRoadSelect,roadCoverage}) {
  const previousActive=useRef(active),ref=useRef(null),gesture=useRef(null),pointers=useRef(new Map()),raf=useRef(0),pending=useRef(null)
  const [size,resize]=useState([600,400]),[viewport,setViewport]=useState(initialView),[data,setData]=useState(null),[failed,setFailed]=useState(false),[localTerrain,setLocalTerrain]=useState([]),[localFailed,setLocalFailed]=useState(false)
  const [w,h]=size
  const coords=names.map(n=>places[n]).filter(Boolean)
  const baseFrame=mapFrame(coords.length?coords:[[32,31]],w,h,regional,extent)
  const frame=roadCoverage?{...baseFrame,unit:Math.max(1,Math.min((w-28)/((roadCoverage[2]-roadCoverage[0])*baseFrame.ratio),(h-38)/(roadCoverage[3]-roadCoverage[1])))}:baseFrame
  const view=viewport||{zoom:1,x:frame.x,y:frame.y}
  const {project,visible,sy,sx}=projection(frame,view,w,h)
  const level=sy>105?10:50
  const localNeeded=details&&sy>220?localTerrainBounds.filter(item=>intersects(item.bounds,visible)):[]
  const localKey=localNeeded.map(item=>item.file).join('|')
  const points=names.map(n=>project(places[n]))
  function update(next){
    pending.current=next
    if(!raf.current)raf.current=requestAnimationFrame(()=>{raf.current=0;setViewport(pending.current);onViewChange?.(pending.current);pending.current=null})
  }
  const current=()=>pending.current||view
  function zoomBy(factor,point=[w/2,h/2]){update(zoomAt(frame,current(),w,h,point,factor))}
  function reset(){update({zoom:1,x:frame.x,y:frame.y})}
  function locate(){if(places[active])update({...current(),x:places[active][0],y:places[active][1]})}
  useLayoutEffect(()=>{
    const observer=new ResizeObserver(([entry])=>resize([entry.contentRect.width,entry.contentRect.height]))
    observer.observe(ref.current)
    return ()=>{observer.disconnect();if(raf.current)cancelAnimationFrame(raf.current)}
  },[])
  useEffect(()=>{
    if(!data)setFailed(false)
    let cancelled=false
    bundledMap(level).then(asset=>{if(!cancelled){setData(asset);setFailed(false)}}).catch(()=>{if(!cancelled)setFailed(true)})
    return ()=>{cancelled=true}
  },[level])
  useEffect(()=>{
    let cancelled=false
    setLocalFailed(false);setLocalTerrain([])
    if(localNeeded.length)Promise.all(localNeeded.map(async item=>({...item,image:await localImage(item.file)}))).then(result=>{if(!cancelled)setLocalTerrain(result)}).catch(()=>{if(!cancelled)setLocalFailed(true)})
    return ()=>{cancelled=true}
  },[localKey])
  // Preserve panning/zoom when selecting a nearby map marker; explicitly
  // recenter only if the new selection is off-screen.
  useEffect(()=>{
    if(previousActive.current===active)return
    previousActive.current=active
    if(!places[active]||!viewport)return
    const [x,y]=project(places[active])
    if(x<20||x>w-20||y<20||y>h-20)locate()
  },[active])
  useLayoutEffect(()=>{
    const el=ref.current,r=Math.min(2,window.devicePixelRatio)
    const pw=Math.max(1,Math.round(w*r)),ph=Math.max(1,Math.round(h*r))
    if(el.width!==pw)el.width=pw;if(el.height!==ph)el.height=ph
    const ctx=el.getContext('2d');ctx.setTransform(r,0,0,r,0,0)
    const pixels=()=>ctx.setTransform(r,0,0,r,0,0)
    const geography=()=>ctx.setTransform(r*sx,0,0,-r*sy,r*(w/2-view.x*sx),r*(h/2+view.y*sy))
    const sea=desk?'#a4c8cc':'#b3d1d1',land=desk?'#e5d4ad':'#f0e2c1'
    ctx.fillStyle=sea;ctx.fillRect(0,0,w,h)
    function path(rings){ctx.beginPath();for(const ring of rings){if(!ring.length)continue;ctx.moveTo(...project(ring[0]));for(let i=1;i<ring.length;i++)ctx.lineTo(...project(ring[i]));ctx.closePath()}}
    function fill(rings,color,stroke=true){path(rings);ctx.fillStyle=color;ctx.fill('evenodd');if(stroke){ctx.lineWidth=.65;ctx.strokeStyle='#789492';ctx.stroke()}}
    if(!data||visible[0]<MAP_BOUNDS[0]||visible[1]<MAP_BOUNDS[1]||visible[2]>MAP_BOUNDS[2]||visible[3]>MAP_BOUNDS[3])coast.forEach((rings,i)=>fill(rings,i?sea:land))
    const [left,bottom,right,top]=MAP_BOUNDS
    const [x1,y1]=project([left,top]),[x2,y2]=project([right,bottom])
    if(data&&intersects(visible,MAP_BOUNDS)){
      const [geo,relief]=data,geometry=mapGeometry(geo)
      ctx.save();ctx.beginPath();ctx.rect(x1,y1,x2-x1,y2-y1);ctx.clip()
      ctx.fillStyle=sea;ctx.fillRect(x1,y1,x2-x1,y2-y1)
      // Land clip keeps relief out of current water bodies.
      const visibleLand=geometry.land.filter(([box])=>intersects(box,visible))
      geography();ctx.fillStyle=land
      for(const [,path] of visibleLand)ctx.fill(path,'evenodd')
      pixels()
      if(details){
        ctx.save()
        const clip=new Path2D()
        for(const [,path] of visibleLand)clip.addPath(path)
        geography();ctx.clip(clip,'evenodd');pixels()
        function terrain(img,bounds,opacity){
          const [west,south,east,north]=bounds
          const part=[Math.max(west,visible[0]),Math.max(south,visible[1]),Math.min(east,visible[2]),Math.min(north,visible[3])]
          if(part[0]>=part[2]||part[1]>=part[3])return
          const [a,b]=project([part[0],part[3]]),[c,d]=project([part[2],part[1]])
          ctx.globalAlpha=opacity
          ctx.drawImage(img,(part[0]-west)/(east-west)*img.width,(north-part[3])/(north-south)*img.height,(part[2]-part[0])/(east-west)*img.width,(part[3]-part[1])/(north-south)*img.height,a,b,c-a,d-b)
        }
        terrain(relief,MAP_BOUNDS,.68)
        if(sy>220)for(const item of localTerrain)if(localNeeded.some(needed=>needed.file===item.file))terrain(item.image,item.bounds,.85)
        ctx.restore()
      }
      geography();ctx.strokeStyle='#779691';ctx.lineWidth=.85/sy
      for(const [,path] of visibleLand)ctx.stroke(path)
      ctx.fillStyle=sea;ctx.strokeStyle='#789492';ctx.lineWidth=.65/sy
      for(const [box,path] of geometry.lakes)if(intersects(box,visible)){ctx.fill(path,'evenodd');ctx.stroke(path)}
      if(details)for(const [box,,rank,path] of geometry.rivers){
        if(!intersects(box,visible)||rank> (sy>190?9:sy>36?7:4))continue
        ctx.strokeStyle='#639ca8';ctx.lineWidth=Math.min(2.5,rank<=3?1.65:1.15)/sy;ctx.stroke(path)
      }
      pixels()
      ctx.restore()
    }
    // Optional evidence overlay: exact source vectors in the same projection
    // as terrain and places. All clipping and certainty are dataset metadata.
    if(roadLayers){
      ctx.save()
      for(const layer of roadLayers)for(const row of layer.rows){
        if(!intersects(row.box,visible))continue
        const historical=layer.kind==='historical',chosen=historical&&row.id===selectedRoadId
        ctx.globalAlpha=layer.opacity*(historical&&row.chronology==='undated'&&!chosen ? .65 : 1)
        ctx.lineWidth=chosen?3.8:historical?1.9:row.rank<=3?2.1:1.2
        ctx.strokeStyle=chosen?'#612613':historical?(row.chronology==='other-dated'?'#65528d':'#a04623'):'#17617b'
        ctx.setLineDash(historical&&row.certainty==='Conjectured'?[7,4]:historical&&row.certainty==='Hypothetical'?[2,5]:[])
        ctx.beginPath()
        for(const line of row.lines){ctx.moveTo(...project(line[0]));for(let n=1;n<line.length;n++)ctx.lineTo(...project(line[n]))}
        ctx.stroke()
      }
      if(roadCoverage){ctx.globalAlpha=.85;ctx.lineWidth=1.4;ctx.strokeStyle='#3e4d50';ctx.setLineDash([6,6]);const [a,b]=project([roadCoverage[0],roadCoverage[3]]),[c,d]=project([roadCoverage[2],roadCoverage[1]]);ctx.strokeRect(a,b,c-a,d-b)}
      ctx.restore()
    }
    const occupied=points.map(([u,v])=>[u-9,v-9,u+9,v+9])
    occupied.push([0,h-52,118,h],[w-175,h-58,w,h],[w-48,0,w,56])
    function label(text,u,v,{chosen=false,kind='place',leader=false}={}){
      ctx.font=kind==='place'?(chosen?'bold 13':'600 12')+'px system-ui':(kind==='water'?'italic 600 12px Georgia,serif':'600 11px system-ui')
      const width=ctx.measureText(text).width+10, height=20
      for(const [dx,dy] of (kind==='place'?[[-width/2,-31],[-width/2,12],[13,-10],[-width-13,-10],[-width/2,-54],[-width/2,34]]:[[-width/2,-10],[-width/2,-30],[-width/2,11]])){
        const a=Math.max(4,Math.min(w-width-4,u+dx)),b=v+dy
        if(u<0||u>w||v<0||v>h||b<0||b+height>h||a+width>w||occupied.some(([l,t,r,d])=>a<r&&a+width>l&&b<d&&b+height>t))continue
        occupied.push([a,b,a+width,b+height])
        if(leader&&Math.hypot(a+width/2-u,b+height/2-v)>28){ctx.beginPath();ctx.moveTo(u,v);ctx.lineTo(a+width/2,b+height/2);ctx.strokeStyle='#7d7969';ctx.lineWidth=.8;ctx.stroke()}
        if(kind==='place'){ctx.fillStyle=chosen?'#193f35':'#fff9eaec';ctx.beginPath();ctx.roundRect(a,b,width,height,4);ctx.fill();ctx.fillStyle=chosen?'#fff9ea':'#203833'}
        else {ctx.fillStyle=kind==='water'?'#214d62':'#795831';ctx.strokeStyle='#fff9e6';ctx.lineWidth=3;ctx.strokeText(text,a+5,b+14)}
        ctx.fillText(text,a+5,b+14);return true
      }
      return false
    }
    if(uncertainty&&(regional||kinds))for(const [i,[u,v]] of points.entries()){
      if(!regional&&kinds?.[i]!=='Context'&&kinds?.[i]!=='Tradition')continue
      ctx.beginPath();ctx.arc(u,v,15,0,Math.PI*2);ctx.setLineDash([3,4]);ctx.strokeStyle='#9a6545';ctx.lineWidth=1.2;ctx.stroke();ctx.setLineDash([])
    }
    const order=names.map((_,i)=>i).sort((a,b)=>Number(names[b]===active)-Number(names[a]===active))
    // Selected location and high-priority place names always go first.
    for(const i of order){const name=displayLabels&&Object.hasOwn(displayLabels,names[i])?displayLabels[names[i]]:names[i];if(name)label(name,...points[i],{chosen:names[i]===active,leader:true})}
    if(details){
      const labeledWater=new Set()
      if(data)for(const [name,rank,locations] of data[0].waterLabels||[]){
        if(labeledWater.has(name)||sy<[0,10,25,55,80][rank])continue
        const candidates=locations.map(project).filter(([u,v])=>u>25&&u<w-25&&v>18&&v<h-38).sort((a,b)=>Math.hypot(a[0]-w/2,a[1]-h/2)-Math.hypot(b[0]-w/2,b[1]-h/2))
        for(const location of candidates)if(label(name,...location,{kind:'water'})){labeledWater.add(name);break}
      }
      for(const [name,location,rank] of waters)if(!labeledWater.has(name)&&sy>[0,10,25,55,80][rank])label(name,...project(location),{kind:'water'})
      const named=new Set()
      if(data)for(const [box,name,rank,line] of data[0].rivers){
        if(name==='Al Furat'||!name||rank>(sy>180?7:sy>45?5:3)||named.has(name)||!intersects(box,visible))continue
        const shown=line.filter(p=>p[0]>=visible[0]&&p[0]<=visible[2]&&p[1]>=visible[1]&&p[1]<=visible[3])
        if(shown.length&&label(name,...project(shown[Math.floor(shown.length/2)]),{kind:'water'}))named.add(name)
      }
    }
    for(const item of contextLabels)label(item.label,...project([item.lon,item.lat]),{kind:'region'})
    order.reverse().forEach(i=>{
      const chosen=names[i]===active,[u,v]=points[i],kind=kinds?.[i],radius=route?10:chosen?8:5.5
      ctx.beginPath()
      if(kind==='Context')ctx.rect(u-radius,v-radius,2*radius,2*radius)
      else if(kind==='Tradition'){ctx.moveTo(u,v-radius-2);ctx.lineTo(u+radius+2,v);ctx.lineTo(u,v+radius+2);ctx.lineTo(u-radius-2,v);ctx.closePath()}
      else ctx.arc(u,v,radius,0,Math.PI*2)
      ctx.fillStyle=markerColors?.[names[i]]||(chosen?'#b25230':'#285748');ctx.fill();ctx.strokeStyle='#fffaf0';ctx.lineWidth=2;ctx.stroke()
      if(route){ctx.font='bold 10px system-ui';ctx.fillStyle='#fffaf0';ctx.textAlign='center';ctx.fillText(String(i+1),u,v+3.5);ctx.textAlign='start'}
    })
    const {km,pixels:bar}=distanceScale(w,sy)
    ctx.fillStyle='#fff9eaeb';ctx.fillRect(7,h-39,Math.max(bar+13,63),32)
    ctx.fillStyle='#143e36';ctx.font='600 11px system-ui';ctx.fillText(km>=1?Math.round(km)+' km':Math.round(km*1000)+' m',13,h-23)
    ctx.fillRect(13,h-17,bar,2);ctx.fillRect(13,h-21,2,6);ctx.fillRect(11+bar,h-21,2,6)
    // Local projection is north-up; directional decoration is not a compass sensor.
    ctx.fillStyle='#234e43';ctx.textAlign='center';ctx.font='bold 12px system-ui';ctx.fillText('N',w-22,14)
    ctx.beginPath();ctx.moveTo(w-22,19);ctx.lineTo(w-29,36);ctx.lineTo(w-22,32);ctx.lineTo(w-15,36);ctx.closePath();ctx.fill();ctx.textAlign='start'
  },[size,viewport,active,names,kinds,route,desk,regional,uncertainty,data,details,contextLabels,extent,localTerrain,localKey,roadLayers,selectedRoadId,roadCoverage,displayLabels,markerColors])
  function local(e){const rect=ref.current.getBoundingClientRect();return [e.clientX-rect.left,e.clientY-rect.top]}
  function info(){
    const values=[...pointers.current.values()]
    if(values.length===1)return {mid:values[0],span:0}
    const [a,b]=values;return {mid:[(a[0]+b[0])/2,(a[1]+b[1])/2],span:Math.hypot(a[0]-b[0],a[1]-b[1])}
  }
  function down(e){
    if(e.pointerType==='mouse'&&e.button!==0)return
    ref.current.setPointerCapture(e.pointerId);pointers.current.set(e.pointerId,local(e))
    const d=info();gesture.current={...d,start:current(),moved:pointers.current.size>1}
  }
  function move(e){
    if(!pointers.current.has(e.pointerId))return
    pointers.current.set(e.pointerId,local(e));const next=info(),g=gesture.current
    if(!g)return
    const dx=next.mid[0]-g.mid[0],dy=next.mid[1]-g.mid[1]
    if(g.span>0&&next.span>0){g.moved=true;update(panBy(frame,zoomAt(frame,g.start,w,h,g.mid,next.span/g.span),dx,dy))}
    else if(g.moved||Math.hypot(dx,dy)>5){g.moved=true;update(panBy(frame,g.start,dx,dy))}
  }
  function up(e,cancel=false){
    if(!pointers.current.has(e.pointerId))return
    const g=gesture.current;const [x,y]=local(e)
    pointers.current.delete(e.pointerId)
    if(pointers.current.size){gesture.current={...info(),start:current(),moved:true};return}
    if(!cancel&&g&&!g.moved){
      const distances=points.map(([u,v])=>Math.hypot(x-u,y-v)),d=Math.min(...distances)
      if(d<23)select(names[distances.indexOf(d)])
      else if(onRoadSelect&&roadLayers){
        let best=10,selected=null
        for(const layer of roadLayers)if(layer.kind==='historical')for(const row of layer.rows){
          if(!intersects(row.box,visible))continue
          for(const line of row.lines)for(let i=1;i<line.length;i++){
            const [ax,ay]=project(line[i-1]),[bx,by]=project(line[i]),dx=bx-ax,dy=by-ay
            const f=clamp(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1),0,1),dist=Math.hypot(x-ax-f*dx,y-ay-f*dy)
            if(dist<best){best=dist;selected=row.id}
          }
        }
        if(selected!==null)onRoadSelect(selected)
      }
    }
    gesture.current=null
  }
  useEffect(()=>{
    const el=ref.current
    function wheel(e){e.preventDefault();zoomBy(Math.exp(-clamp(e.deltaY,-150,150)*.005),local(e))}
    el.addEventListener('wheel',wheel,{passive:false});return()=>el.removeEventListener('wheel',wheel)
  },[view,w,h])
  function keyboard(e){
    const arrows={ArrowLeft:[45,0],ArrowRight:[-45,0],ArrowUp:[0,45],ArrowDown:[0,-45]}
    if(arrows[e.key]){e.preventDefault();update(panBy(frame,current(),...arrows[e.key]))}
    else if(['+','=','-','Home'].includes(e.key)){e.preventDefault();if(e.key==='Home')reset();else zoomBy(e.key==='-'?.5:2)}
  }
  return <div className="chart" data-map-detail={data?.[0].scale===level?'ready':failed?'coarse':'loading'} data-map-level={data?.[0].scale} data-local-relief-count={localTerrain.length} data-local-detail={localNeeded.length?(localFailed?'unavailable':localTerrain.length===localNeeded.length?'ready':'loading'):'not-needed'} data-map-zoom={view.zoom.toFixed(3)} data-map-center={view.x.toFixed(4)+','+view.y.toFixed(4)} data-road-modern={roadLayers?.find(l=>l.kind==='modern')?.rows.length??undefined} data-road-historical={roadLayers?.find(l=>l.kind==='historical')?.rows.length??undefined}>
    <canvas ref={ref} aria-label="Map of selected places. Choose any place using the list." role="img" tabIndex={0} aria-description="Arrow keys pan; plus and minus zoom; Home fits the map."
      onKeyDown={keyboard} onPointerDown={down} onPointerMove={move} onPointerUp={e=>up(e)} onPointerCancel={e=>up(e,true)}/>
    {(failed||localFailed)&&<small className="map-fallback" role="status">{failed?'Detailed map unavailable; showing coarse geography.':'Local terrain unavailable; showing regional geography.'}</small>}
    <div className="map-controls">
      <button className="icon" aria-label="Zoom in" disabled={view.zoom>=zoomLimits.max} onClick={()=>zoomBy(2)}><Plus/></button>
      <button className="icon" aria-label="Zoom out" disabled={view.zoom<=zoomLimits.min} onClick={()=>zoomBy(.5)}><Minus/></button>
      {active&&<button className="icon" aria-label="Center selected place" onClick={locate}><MapPin/></button>}
      <button className="icon" aria-label="Reset map" onClick={reset}><LocateFixed/></button>
    </div>
  </div>
}
