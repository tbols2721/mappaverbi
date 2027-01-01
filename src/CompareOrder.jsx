import {useRef,useState,useEffect,useLayoutEffect} from 'react'
import {GripVertical,ChevronUp,ChevronDown} from 'lucide-react'
import {moveVisibleEdition,mergeVisibleOrder,readCompareOrder,writeCompareOrder} from './compareOrder.js'
import './compare-order.css'

export function useCompareOrder(active,initialVisible,onReorder){
 const [initialOrder]=useState(()=>readCompareOrder(active))
 const [order,setOrder]=useState(()=>initialVisible?mergeVisibleOrder(initialOrder,initialVisible):initialOrder),[announcement,setAnnouncement]=useState(''),[drag,setDrag]=useState(null),[menu,setMenu]=useState(null)
 const current=useRef(null),frame=useRef(0),skipClick=useRef(null),focusAfter=useRef(null),orderRef=useRef(order),persistedOrder=useRef(initialOrder)
 orderRef.current=order
 const cancel=(restore=false)=>{const d=current.current;if(restore&&d?.scroller)d.scroller.scrollTop=d.initialScroll;if(frame.current)cancelAnimationFrame(frame.current);frame.current=0;current.current=null;setDrag(null);if(d)try{if(d.handle.hasPointerCapture(d.pointer))d.handle.releasePointerCapture(d.pointer)}catch{}}
 useEffect(()=>()=>{if(frame.current)cancelAnimationFrame(frame.current)},[])
 useEffect(()=>{const onCancel=()=>{if(current.current)cancel(true);setMenu(null)}
 const escape=e=>{if(e.key==='Escape'&&current.current?.moved){skipClick.current=current.current.edition;cancel(true);setAnnouncement('Edition order unchanged.');e.preventDefault();e.stopImmediatePropagation()}}
 window.addEventListener('blur',onCancel);window.addEventListener('keydown',escape,true)
 return()=>{window.removeEventListener('blur',onCancel);window.removeEventListener('keydown',escape,true)}
 },[])
 useLayoutEffect(()=>{if(focusAfter.current){const {handle,scroller,scroll,keyboard}=focusAfter.current;focusAfter.current=null;if(scroller)scroller.scrollTop=scroll;if(handle.isConnected){handle.focus({preventScroll:true});if(keyboard)handle.scrollIntoView({block:'nearest',inline:'nearest'})}}},[order])
 function move(moving,target,visible,handle,keyboard=false){
  const next=moveVisibleEdition(orderRef.current,visible,moving,target);if(next===orderRef.current)return
  const scroller=handle.closest('.scroll');focusAfter.current={handle,scroller,scroll:scroller?.scrollTop||0,keyboard};orderRef.current=next;setOrder(next);const ordered=next.filter(k=>visible.includes(k));const savedOrder=mergeVisibleOrder(persistedOrder.current,ordered);persistedOrder.current=savedOrder;const saved=writeCompareOrder(savedOrder);onReorder?.();setAnnouncement(`${moving.toUpperCase()} moved to position ${ordered.indexOf(moving)+1} of ${ordered.length}. Reading edition unchanged.${saved?'':' Order could not be saved.'}`)
 }
 function locate(e,d){
  const card=document.elementFromPoint(e.x,e.y)?.closest('[data-compare-edition]')
  return card&&d.group.contains(card)&&d.visible.includes(card.dataset.compareEdition)?card.dataset.compareEdition:null
 }
 function animate(){
  const d=current.current;if(!d?.moved){frame.current=0;return}
  const rect=d.scroller?.getBoundingClientRect(),client=d.last
  if(rect&&client.x>=rect.left&&client.x<=rect.right){const edge=44,delta=client.y<rect.top+edge?-Math.min(12,Math.ceil((rect.top+edge-client.y)/4)):client.y>rect.bottom-edge?Math.min(12,Math.ceil((client.y-(rect.bottom-edge))/4)):0;if(delta&&client.y>=rect.top-8&&client.y<=rect.bottom+8)d.scroller.scrollTop+=delta}
  const to=locate(client,d);d.target=to;const next={from:d.edition,to,x:client.x,y:client.y,side:to&&d.visible.indexOf(d.edition)<d.visible.indexOf(to)?'after':'before'};if(!d.preview||Object.keys(next).some(k=>next[k]!==d.preview[k])){d.preview=next;setDrag(next)}
  frame.current=requestAnimationFrame(animate)
 }
 function begin(e,edition,visible){
  if(!e.isPrimary||e.button!==0||current.current)return
  const handle=e.currentTarget,group=handle.closest('[data-compare-group]');if(!group)return
  skipClick.current=null
  current.current={pointer:e.pointerId,edition,visible,handle,group,scroller:group.closest('.scroll'),initialScroll:group.closest('.scroll')?.scrollTop||0,start:{x:e.clientX,y:e.clientY},last:{x:e.clientX,y:e.clientY},target:edition,moved:false}
  try{handle.setPointerCapture(e.pointerId)}catch{current.current=null}
 }
 function motion(e){const d=current.current;if(!d||d.pointer!==e.pointerId)return;d.last={x:e.clientX,y:e.clientY};if(!d.moved&&Math.hypot(e.clientX-d.start.x,e.clientY-d.start.y)>=8){d.moved=true;setMenu(null);setDrag({from:d.edition,to:d.edition,x:e.clientX,y:e.clientY,side:'before'});frame.current=requestAnimationFrame(animate)}if(d.moved)e.preventDefault()}
 function finish(e,commit){const d=current.current;if(!d||d.pointer!==e.pointerId)return;const target=locate({x:e.clientX,y:e.clientY},d);if(d.moved){skipClick.current=d.edition;if(commit&&target&&target!==d.edition){move(d.edition,target,d.visible,d.handle);cancel()}else{setAnnouncement('Edition order unchanged.');cancel(true)}}else{if(commit&&e.pointerType==='touch'){skipClick.current=d.edition;setMenu(v=>v===d.edition?null:d.edition)}cancel(!commit)}try{if(d.handle.hasPointerCapture(e.pointerId))d.handle.releasePointerCapture(e.pointerId)}catch{}}
 function control(edition,visible){
  const index=visible.indexOf(edition),earlier=visible[index-1],later=visible[index+1]
  return {edition,earlier,later,expanded:menu===edition,drag,announce:announcement,
   handlers:{onPointerDown:e=>begin(e,edition,visible),onPointerMove:motion,onPointerUp:e=>finish(e,true),onPointerCancel:e=>finish(e,false),onLostPointerCapture:e=>{if(current.current?.pointer===e.pointerId)finish(e,false)},onClick:e=>{if(skipClick.current===edition&&e.detail>0){skipClick.current=null;return}setMenu(v=>v===edition?null:edition)},onKeyDown:e=>{if(e.key==='Escape'){if(current.current){skipClick.current=edition;cancel(true)}setMenu(null);e.preventDefault();e.stopPropagation()}else if(['ArrowUp','ArrowLeft','ArrowDown','ArrowRight'].includes(e.key)){e.preventDefault();e.stopPropagation();if(current.current?.moved)return;const target=['ArrowUp','ArrowLeft'].includes(e.key)?earlier:later;if(target)move(edition,target,visible,e.currentTarget,true)}}},
   closeMenu:()=>setMenu(v=>v===edition?null:v),step:(target,handle)=>{if(target)move(edition,target,visible,handle,true);setMenu(null)}}
 }
 function replaceSlot(previous,next){
  if(previous===next||!orderRef.current.includes(previous)||!orderRef.current.includes(next))return
  const changed=orderRef.current.map(k=>k===previous?next:k===next?previous:k)
  orderRef.current=changed;setOrder(changed);setMenu(null);setAnnouncement('')
 }
 function appendSlot(edition,visible){
  const last=orderRef.current.filter(k=>visible.includes(k)).at(-1)
  if(!last)return
  if(orderRef.current.indexOf(edition)<orderRef.current.indexOf(last)){
   const changed=moveVisibleEdition(orderRef.current,[...visible,edition],edition,last)
   orderRef.current=changed;setOrder(changed)
  }
  setMenu(null);setAnnouncement('')
 }
 function restoreSavedOrder(){orderRef.current=persistedOrder.current;setOrder(persistedOrder.current);setMenu(null);setAnnouncement('')}
 return {order,control,announcement,drag,replaceSlot,appendSlot,restoreSavedOrder}
}
export function CompareCardHeader({edition,active,reference,control}){
 const ref=useRef(null)
 return <header className="compare-card-header"><div><span className="overline">{edition.toUpperCase()}</span>{reference&&<h3 className="compare-reference">{reference}</h3>}{active&&<span className="compare-active">Reading edition</span>}</div>
  <div className="compare-order-control" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))control.closeMenu()}} onKeyDown={e=>{if(e.key==='Escape'&&control.expanded){e.preventDefault();e.stopPropagation();control.closeMenu();ref.current?.focus({preventScroll:true})}}}><button ref={ref} type="button" className="compare-grip" aria-label={'Reorder '+edition.toUpperCase()} title="Drag to reorder; use arrow keys or open move controls" aria-expanded={control.expanded} {...control.handlers}><GripVertical size={20}/></button>
   {control.expanded&&<div role="group" aria-label={'Move '+edition.toUpperCase()} className="compare-move-menu"><button type="button" disabled={!control.earlier} onClick={()=>control.step(control.earlier,ref.current)}><ChevronUp size={16}/> Earlier</button><button type="button" disabled={!control.later} onClick={()=>control.step(control.later,ref.current)}><ChevronDown size={16}/> Later</button></div>}
  </div>
 </header>
}
