import {Fragment,useEffect,useId,useMemo,useState} from 'react'
import {createPortal} from 'react-dom'
import {loadDictionary} from './dictionary.js'
import {exactParts} from './dictionaryDisplay.js'
import {groupIdentityParts,entityPresentation} from './entityPresentation.js'
import {useApp} from './ui.jsx'
import './dictionary.css'

let loaded=null
// Share the resolved service between panels. Return synchronously on Back so
// panelView can restore the previously focused name and scroll position.
export function useDictionary(enabled=true){
  const [state,setState]=useState(()=>enabled&&loaded?{service:loaded}:{})
  useEffect(()=>{
    if(!enabled)return
    let active=true
    loadDictionary().then(service=>{
      loaded=service
      if(active)setState({service})
    },()=>{if(active)setState({failed:true})})
    return ()=>{active=false}
  },[enabled])
  return enabled?(loaded?{service:loaded}:state):{}
}

function NamedOccurrence({hit,edition,verseId}){
  const {open}=useApp(),id=useId()
  const [position,setPosition]=useState(null)
  const presentation=entityPresentation(hit,null)
  function show(event){
    // Mouse hover and keyboard focus are independent of the touch action.
    if(event.type==='pointerenter'&&event.pointerType==='touch')return
    const el=event.currentTarget
    const box=el.getBoundingClientRect(),root=el.closest('dialog[open]')||el.closest('.app')||document.body
    const width=Math.min(320,window.innerWidth-24)
    setPosition({root,left:Math.max(12,Math.min(box.left,window.innerWidth-width-12)),top:Math.max(12,box.top-8),width,below:box.top<180,bottom:box.bottom+8})
  }
  function hide(){setPosition(null)}
  useEffect(()=>{
    if(!position)return
    const dismiss=()=>setPosition(null)
    window.addEventListener('scroll',dismiss,true)
    window.addEventListener('resize',dismiss)
    return ()=>{window.removeEventListener('scroll',dismiss,true);window.removeEventListener('resize',dismiss)}
  },[position])
  return <>
    <button type="button" className="dictionary-name" data-entity-id={hit.entityId}
      aria-label={hit.surface+', '+hit.kind+' — open dictionary'} aria-describedby={position?id:undefined}
      onPointerEnter={show} onPointerLeave={hide} onFocus={show} onBlur={hide}
      onKeyDown={event=>{
        if(event.key==='Escape'&&position){event.preventDefault();event.stopPropagation();hide()}
        if(event.key==='Enter'||event.key===' ')event.stopPropagation()
      }}
      onClick={event=>{
        event.stopPropagation();hide()
        if(window.getSelection()?.toString())return
        open('dictionary',{entityId:hit.entityId,studyEdition:edition,preview:true,originVerse:verseId,originEdition:edition,originStart:hit.start,originEnd:hit.end})
      }}>{hit.surface}</button>
    {position&&createPortal(<div role="tooltip" id={id} className="dictionary-tooltip"
      style={{left:position.left,top:position.below?position.bottom:position.top,width:position.width,
        transform:position.below?'none':'translateY(-100%)'}}>
      <strong>{presentation.title} <span>· {hit.kind}</span></strong><div>{presentation.reviewed?presentation.description:'Profile not yet researched. This name is indexed in the selected verse.'}</div>{presentation.context.slice(0,1).map(t=><div key={t}>{t}</div>)}{presentation.why.length>0&&<div>{presentation.why[0]}</div>}
      <small>Open for references and sources.</small>
    </div>,position.root)}
  </>
}
export function AnnotatedVerse({verseId,edition,text,enabled=false}){
  const {db}=useApp(),{service}=useDictionary(enabled)
  const parts=useMemo(()=>{
    if(!enabled||!service||db.get(verseId)?.[edition]!==text)return null
    try{return groupIdentityParts(exactParts(text,service.annotationsForVerse(db,verseId,edition)))}
    catch{return null}
  },[enabled,service,db,verseId,edition,text])
  if(!parts)return text
  return parts.map((part,index)=>part.hit
    ?<NamedOccurrence key={verseId+':'+edition+':'+part.hit.start} hit={part.hit} edition={edition} verseId={verseId}/>
    :<Fragment key={index}>{part.text}</Fragment>)
}
