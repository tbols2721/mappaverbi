import { useEffect, useRef, useState } from 'react'
import { Maximize2,Minimize2,Minus,Plus,RotateCcw } from 'lucide-react'
import { useApp } from './ui.jsx'
import { beadName, stones } from './rosaryModel.js'
import { BeadMap } from './RosaryGuide.jsx'

// The texture, engraving and stars are decorative. Beads and hit testing stay in 3D.
function Engraving(){
  return <svg className="engraving" aria-hidden="true" viewBox="0 0 240 240" fill="none" stroke="currentColor">
    <defs>
      <g id="petal">
        <path d="M120 104Q96 75 120 31Q144 75 120 104M120 89V13" strokeWidth=".65"/>
        <path d="M120 29l-2-8 2-9 2 9z" fill="currentColor" stroke="none"/>
        <circle cx="120" cy="6" r="1.1"/>
      </g>
    </defs>
    {Array.from({length:24},(_,i)=><use key={i} href="#petal" transform={'rotate('+i*15+' 120 120)'}/>)}
    <circle cx="120" cy="120" r="70" strokeWidth=".5"/>
    <circle cx="120" cy="120" r="74" strokeWidth="1" strokeDasharray="1 4"/>
    <path fill="currentColor" d="m120 64 6 46 18-15-14 19 32 6-32 6 14 19-18-15-6 46-6-46-18 15 14-19-32-6 32-6-14-19 18 15z"/>
  </svg>
}
export default function RosaryView({current,select,expanded,expand}){
  const {s,update}=useApp()
  const canvas=useRef(null),scene=useRef(null)
  const [mode,modeTo]=useState('loading')
  const finish=s.rosaryStone||'lapis'
  const state=useRef()
  state.current={current,finish,select}
  useEffect(()=>{
    let live=true
    function fallback(){
      if(!live)return
      scene.current?.destroy()
      scene.current=null
      modeTo('diagram')
    }
    const el=canvas.current
    const context=el.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})
    if(!context){fallback();return}
    import('./rosaryScene.js').then(({mountRosary})=>{
      if(!live)return
      let failed=false
      scene.current=mountRosary(el,context,n=>state.current.select(n),()=>{failed=true;fallback()})
      scene.current.change(state.current.current,state.current.finish)
      if(failed)fallback()
      else modeTo('ready')
    }).catch(fallback)
    return ()=>{live=false;scene.current?.destroy();scene.current=null}
  },[])
  useEffect(()=>{scene.current?.change(current,finish)},[current,finish])
  const caption=beadName(current)
  return <section className="jewel" aria-label="Rosary model" data-mode={mode}>
    <div className="jewel-top">
      <span className="stone-name">{caption}</span>
      {mode==='ready'&&<div className="finishes" role="group" aria-label="Bead finish">
        {Object.entries(stones).map(([key,[name,colour]])=><button key={key} aria-pressed={finish===key} aria-label={name} title={name}
          onClick={()=>update({rosaryStone:key})}><span style={{'--colour':colour}}/></button>)}
      </div>}
    </div>
    <div className="model-stage">
      <Engraving/>
      {mode!=='diagram'&&<canvas ref={canvas} role="img" tabIndex={0} aria-label={'3D Rosary · '+caption+'. Arrow keys rotate. Plus and minus zoom. Home resets the view.'}/>}
      {mode!=='ready'&&<BeadMap current={current}/>}
    </div>
    <div className="jewel-base">
      {mode==='ready'?<>
        <span>Drag to turn · Tap a bead</span>
        <div className="camera-tools">
          <button aria-label="Zoom out" title="Zoom out" onClick={()=>scene.current?.zoom(1/1.55)}><Minus/></button>
          <button aria-label="Zoom in" title="Zoom in" onClick={()=>scene.current?.zoom(1.55)}><Plus/></button>
          <button aria-label="Reset view" title="Reset view" onClick={()=>scene.current?.reset()}><RotateCcw/></button>
        </div></>:<span role="status">{mode==='loading'?'Preparing the Rosary…':'Bead guide · 3D unavailable on this device'}</span>}
      <button aria-label={expanded?'Return to prayers':'Enlarge Rosary'} title={expanded?'Return to prayers':'Enlarge Rosary'} onClick={()=>expand(!expanded)}>{expanded?<Minimize2/>:<Maximize2/>}</button>
    </div>
  </section>
}
