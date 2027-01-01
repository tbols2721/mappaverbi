import {hasEntityDossier} from './entityDossierRegistry.js'
import {Fragment,useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react'
import {createPortal} from 'react-dom'
import {useApp,Source} from './ui.jsx'
import {useDictionary} from './AnnotatedVerse.jsx'
import {exactParts} from './dictionaryDisplay.js'
import {groupIdentityParts,entityPresentation,entityPassages,entitySources} from './entityPresentation.js'
import './reader-annotations.css'

// Keep Scripture text as text. The adjacent control has only a CSS marker,
// so selecting/copying the passage does not insert an editorial character.
export function ReaderText({row,edition,service,onMarker,active}){
 const {db}=useApp()
 const parts=useMemo(()=>{
  if(!service||typeof row[edition]!=='string')return null
  try{return groupIdentityParts(exactParts(row[edition],service.annotationsForVerse(db,row.id,edition)))}catch{return null}
 },[service,db,row,edition])
 if(!parts)return row[edition]
 return parts.map((part,i)=>part.hit?<span className={'read-occurrence'+(part.text.length>24?' long':'')} key={part.hit.start}><button type="button" className="read-marker" data-entity-id={part.hit.entityId} aria-label={'Annotation: '+part.hit.surface+' · '+part.hit.kind} aria-expanded={active?.trigger?.dataset.marker===row.id+':'+part.hit.start} data-marker={row.id+':'+part.hit.start}
  onPointerEnter={e=>{if(e.pointerType==='mouse')onMarker(e.currentTarget,part.hit,row,false)}} onPointerLeave={e=>onMarker(e.currentTarget,null,row,false)}
  onFocus={e=>{if(e.currentTarget.matches(':focus-visible'))onMarker(e.currentTarget,part.hit,row,false)}} onBlur={e=>onMarker(e.currentTarget,null,row,false)}
  onPointerDown={e=>e.stopPropagation()} onKeyDown={e=>{if(['Enter',' '].includes(e.key))e.stopPropagation()}}
  onClick={e=>{e.stopPropagation();if(!window.getSelection()?.toString())onMarker(e.currentTarget,part.hit,row,true)}}>{part.text}</button></span>:<Fragment key={i}>{part.text}</Fragment>)
}
export function useReaderAnnotations(enabled,edition){
 const {db,open,readerDismiss,panel}=useApp(),{service}=useDictionary(enabled)
 const [active,setActive]=useState(null),state=useRef(null),ignoreFocus=useRef(null),restoreTrigger=useRef(null)
 const set=value=>{state.current=value;setActive(value)}
 function close(restore=false){const prior=state.current;if(!prior)return false;if(restore)restoreTrigger.current=prior.trigger;set(null);return true}
 useLayoutEffect(()=>{if(active||panel||!restoreTrigger.current)return;const trigger=restoreTrigger.current;restoreTrigger.current=null;if(trigger.isConnected){ignoreFocus.current=trigger;trigger.focus({preventScroll:true});ignoreFocus.current=null}},[active,panel])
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
 return {service,active,onMarker,close,popover:active&&root?createPortal(<AnnotationPopover active={active} edition={edition} service={service} close={close} onFull={()=>{const id=active.hit.entityId;close(true);open('dictionary',{entityId:id,studyEdition:edition,preview:!hasEntityDossier(id),originVerse:active.row.id,originEdition:edition,originStart:active.hit.start,originEnd:active.hit.end})}} onPassage={id=>{close(true);open('study',{verse:id,edition,linked:true})}}/>,root):null}
}
function AnnotationPopover({active,edition,service,close,onFull,onPassage}){
 const {db}=useApp(),box=useRef(null),dismiss=useRef(close)
 const [position,setPosition]=useState({})
 dismiss.current=close
 const entry=useMemo(()=>{try{return service?.entry(active.hit.entityId,db,edition,{limit:12})}catch{return null}},[service,active.hit.entityId,db,edition])
 useLayoutEffect(()=>{
  function place(){const rect=active.trigger.getBoundingClientRect(),w=window.innerWidth,h=window.innerHeight,width=Math.min(340,w-24)
   const bottom=w<600||h<500
   // Anchor to available viewport space, not the previous content height.
   // Font reflow may change card height after opening; CSS caps the scroll
   // area immediately, so there is no intermediate out-of-viewport box.
   const below=Math.max(0,h-12-Math.max(12,rect.bottom+10)),above=Math.max(0,Math.min(h-12,rect.top-10)-12)
   const left=Math.max(12,Math.min(rect.left-20,w-width-12))
   const desktop=below>=180&&below>=above?{left,top:Math.max(12,rect.bottom+10),width,maxHeight:below}:above>=180?{left,bottom:h-Math.min(h-12,rect.top-10),width,maxHeight:above}:{left,top:12,width,maxHeight:h-24}
   const next=bottom?{left:12,right:12,bottom:'max(12px, env(safe-area-inset-bottom))',maxHeight:'min(72dvh, 540px)'}:desktop
   setPosition(old=>JSON.stringify(old)===JSON.stringify(next)?old:next)
  }
  place();window.addEventListener('resize',place);return()=>window.removeEventListener('resize',place)
 },[active])
 useEffect(()=>{if(!active.pinned)return;box.current?.querySelector('button')?.focus({preventScroll:true})},[active.pinned])
 useEffect(()=>{
  const controls=()=>Array.from(box.current?.querySelectorAll('button:not(:disabled),a[href]')||[]).filter(el=>el.getClientRects().length)
  const key=e=>{
   if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();dismiss.current(true);return}
   if(active.pinned&&(e.key==='/'||(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){e.preventDefault();e.stopImmediatePropagation();return}
   if(!active.pinned||e.key!=='Tab')return
   const items=controls(),first=items[0],last=items.at(-1)
   if(!first)return
   if(e.shiftKey&&(document.activeElement===first||!box.current?.contains(document.activeElement))){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&(document.activeElement===last||!box.current?.contains(document.activeElement))){e.preventDefault();first.focus()}
  }
  const focus=e=>{if(active.pinned&&box.current&&!box.current.contains(e.target))controls()[0]?.focus({preventScroll:true})}
  window.addEventListener('keydown',key,true);document.addEventListener('focusin',focus);return()=>{window.removeEventListener('keydown',key,true);document.removeEventListener('focusin',focus)}
 },[active.pinned])
 const presentation=entityPresentation(active.hit,entry)
 const contextualEntry=presentation.contextPending?{...entry,profile:null,sources:(entry.sources||[]).filter(s=>!entry.profile.sources?.some(p=>p.id===s.id))}:entry
 const passages=entityPassages(contextualEntry,db,edition,active.row.id,2)
 const sources=entitySources(contextualEntry,2)
 const content=<><div className="read-popover-head"><small>{active.row.ref} · {edition.toUpperCase()} · {active.hit.kind}</small>{active.pinned&&<button type="button" aria-label="Close annotation" onClick={()=>close(true)}>×</button>}</div>
 <h2>{presentation.title}</h2>
 {presentation.reviewed?<><p className="entity-identity">{presentation.description}</p>{presentation.context.map(text=><p className="entity-context" key={text}>{text}</p>)}</>:<p className="entity-unresearched"><strong>{presentation.contextPending?'Occurrence context not yet researched.':'Profile not yet researched.'}</strong> This exact name is indexed in the selected verse. {passages.length?'Explore related Scripture below.':'Open the dictionary for available source references.'}</p>}
 {presentation.why.length>0&&<div className="entity-why"><strong>Why here?</strong>{presentation.why.map(text=><p key={text}>{text}</p>)}</div>}
 {active.pinned&&<>{passages.length>0&&<section className="entity-passages"><h3>{presentation.reviewed?'Related Scripture':'Indexed passages to explore'}</h3>{passages.map(r=><button className="entity-passage" key={r.id} onClick={()=>onPassage(r.id)}><strong>{r.label}</strong>{r.detail&&<small>{r.detail}</small>}</button>)}</section>}
 <div className="read-popover-sources">{sources.map(s=><Source key={s.id} href={s.url}>{s.label}</Source>)}</div></>}
 <small className="read-popover-provenance">Exact named occurrence · {active.row.ref} ({edition.toUpperCase()})</small>
 {active.pinned&&<div className="read-popover-footer"><button className="pill" onClick={onFull}>Full dictionary entry</button></div>}</>
 return <>{active.pinned&&<div className="read-note-scrim" onClick={()=>close(true)} aria-hidden="true"/>}<section ref={box} role={active.pinned?'dialog':'tooltip'} aria-modal={active.pinned?true:undefined} aria-label={'Annotation: '+active.hit.title} className={'read-note-popover'+(active.pinned?' pinned':' hover')} style={position}>{content}</section></>
}
