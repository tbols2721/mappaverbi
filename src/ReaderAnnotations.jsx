import {Fragment,useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react'
import {createPortal} from 'react-dom'
import {useApp,Source} from './ui.jsx'
import {useDictionary} from './AnnotatedVerse.jsx'
import {exactParts} from './dictionaryDisplay.js'
import './reader-annotations.css'

// Keep Scripture text as text. The adjacent control has only a CSS marker,
// so selecting/copying the passage does not insert an editorial character.
export function ReaderText({row,edition,service,onMarker,active}){
 const {db}=useApp()
 const parts=useMemo(()=>{
  if(!service||typeof row[edition]!=='string')return null
  try{return exactParts(row[edition],service.annotationsForVerse(db,row.id,edition))}catch{return null}
 },[service,db,row,edition])
 if(!parts)return row[edition]
 return parts.map((part,i)=>part.hit?<span className={'read-occurrence'+(part.text.length>24?' long':'')} key={part.hit.start}>{part.text}<button type="button" className="read-marker" data-entity-id={part.hit.entityId} aria-label={'Annotation: '+part.hit.surface+' · '+part.hit.kind} aria-expanded={active?.trigger?.dataset.marker===row.id+':'+part.hit.start} data-marker={row.id+':'+part.hit.start}
  onPointerEnter={e=>{if(e.pointerType==='mouse')onMarker(e.currentTarget,part.hit,row,false)}} onPointerLeave={e=>onMarker(e.currentTarget,null,row,false)}
  onFocus={e=>{if(e.currentTarget.matches(':focus-visible'))onMarker(e.currentTarget,part.hit,row,false)}} onBlur={e=>onMarker(e.currentTarget,null,row,false)}
  onPointerDown={e=>e.stopPropagation()} onKeyDown={e=>{if(['Enter',' '].includes(e.key))e.stopPropagation()}}
  onClick={e=>{e.stopPropagation();if(!window.getSelection()?.toString())onMarker(e.currentTarget,part.hit,row,true)}}/></span>:<Fragment key={i}>{part.text}</Fragment>)
}
export function useReaderAnnotations(enabled,edition){
 const {db,open,readerDismiss,panel}=useApp(),{service}=useDictionary(enabled)
 const [active,setActive]=useState(null),state=useRef(null),ignoreFocus=useRef(null)
 const set=value=>{state.current=value;setActive(value)}
 function close(restore=false){const prior=state.current;if(!prior)return false;set(null);if(restore&&prior.trigger.isConnected){ignoreFocus.current=prior.trigger;prior.trigger.focus({preventScroll:true});ignoreFocus.current=null}return true}
 useLayoutEffect(()=>{if(!active)return;readerDismiss.current=()=>close(true);return()=>{readerDismiss.current=null}},[active,readerDismiss])
 useEffect(()=>{close()},[edition,enabled,panel])
 function onMarker(trigger,hit,row,pinned){
  if(!hit){if(state.current?.trigger===trigger&&!state.current.pinned)close();return}
  if(ignoreFocus.current===trigger)return
  if(state.current?.pinned&&!pinned)return
  if(pinned&&state.current?.pinned&&state.current.trigger===trigger){close(true);return}
  if(window.getSelection()?.toString())return
  set({trigger,hit,row,pinned})
 }
 const root=active?.trigger.closest('.app')
 return {service,active,onMarker,close,popover:active&&root?createPortal(<AnnotationPopover active={active} edition={edition} service={service} close={close} onFull={()=>{const id=active.hit.entityId;close(true);open('dictionary',{entityId:id,studyEdition:edition,preview:true})}}/>,root):null}
}
function AnnotationPopover({active,edition,service,close,onFull}){
 const {db}=useApp(),box=useRef(null),dismiss=useRef(close)
 const [position,setPosition]=useState({})
 dismiss.current=close
 const entry=useMemo(()=>{try{return service?.entry(active.hit.entityId,db,edition,{limit:1})}catch{return null}},[service,active.hit.entityId,db,edition])
 useLayoutEffect(()=>{
  function place(){const rect=active.trigger.getBoundingClientRect(),w=window.innerWidth,h=window.innerHeight,width=Math.min(340,w-24),height=box.current?.offsetHeight||180
   const bottom=w<600||h<500||height>h-40
   setPosition(bottom?{left:12,right:12,bottom:'max(12px, env(safe-area-inset-bottom))',maxHeight:'min(65dvh, 440px)'}:{left:Math.max(12,Math.min(rect.left-20,w-width-12)),top:Math.max(12,Math.min(rect.bottom+10,h-height-12)),width,maxHeight:'calc(100dvh - 24px)'})
  }
  place();window.addEventListener('resize',place);return()=>window.removeEventListener('resize',place)
 },[active])
 useEffect(()=>{if(!active.pinned)return;box.current?.querySelector('button')?.focus({preventScroll:true})},[active.pinned])
 useEffect(()=>{const escape=e=>{if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();dismiss.current(true)}};window.addEventListener('keydown',escape,true);return()=>window.removeEventListener('keydown',escape,true)},[])
 const content=<><div className="read-popover-head"><small>{active.row.ref} · {edition.toUpperCase()} · {active.hit.kind}</small>{active.pinned&&<button type="button" aria-label="Close annotation" onClick={()=>close(true)}>×</button>}</div><h2>{active.hit.title}</h2><p>{active.hit.description}</p><small className="read-popover-provenance">Exact named occurrence · {active.hit.sourceRefs.join(', ')}</small>{active.pinned&&<><div className="read-popover-sources">{entry?.sources?.slice(0,3).map(s=><Source key={s.id} href={s.url}>{s.label}</Source>)}</div><button className="pill" onClick={onFull}>Full dictionary entry</button></>}</>
 return <>{active.pinned&&<div className="read-note-scrim" onClick={()=>close(true)} aria-hidden="true"/>}<section ref={box} role={active.pinned?'dialog':'tooltip'} aria-label={'Annotation: '+active.hit.title} className={'read-note-popover'+(active.pinned?' pinned':' hover')} style={position}>{content}</section></>
}
