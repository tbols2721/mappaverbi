import {useState,useEffect,useRef} from 'react'
import {ChevronLeft,ChevronRight,X,Plus} from 'lucide-react'
import {Sheet,useApp,Toggle} from './ui.jsx'
import {versions,other,differences} from './scripture.js'
import {CompareCardHeader,useCompareOrder} from './CompareOrder.jsx'
import {readCompareSelection,writeCompareSelection} from './compareOrder.js'
import './compare-workspace.css'

const editions=Object.keys(versions)
function EditionSelector({edition,selected,index,change,disabled}){
 return <label className="compare-selector"><span>{'Bible '+(index+1)}</span><select aria-label={'Bible '+(index+1)} value={edition} disabled={disabled} title={versions[edition]} onChange={e=>change(edition,e.target.value)}>{editions.map(k=><option key={k} value={k} aria-label={k.toUpperCase()+' · '+versions[k]} disabled={k!==edition&&selected.includes(k)}>{k.toUpperCase()}</option>)}</select></label>
}
export function CompareWorkspace({start,edition,all=false}){
 const {db,row:current,lang:chosen,go,open}=useApp()
 const anchor=start?db.get(start):current,anchorEdition=edition||chosen
 const [preferred]=useState(()=>all?null:readCompareSelection())
 const [selected,choose]=useState(()=>all?[anchorEdition,...editions.filter(k=>k!==anchorEdition)]:preferred||[anchorEdition,other(anchorEdition)]),[offsets,setOffsets]=useState({}),[highlight,setHighlight]=useState(false),[selectionMessage,setSelectionMessage]=useState('')
 const dirty=useRef(false)
 const ordering=useCompareOrder(anchorEdition,preferred,()=>{dirty.current=true})
 const visible=ordering.order.filter(k=>selected.includes(k))
 const visibleKey=visible.join(',')
 useEffect(()=>{if(dirty.current){dirty.current=false;setSelectionMessage(writeCompareSelection(visibleKey.split(','))?'':'Bible choices could not be saved.')}},[visibleKey])
 const reading=k=>offsets[k]||(k===anchorEdition?anchor:db.parallel(anchor,anchorEdition,k))
 const base=selected.find(k=>k!=='vul'&&reading(k)?.[k])
 const baseText=base&&reading(base)?.[base]
 const canDiff=!!baseText&&selected.filter(k=>k!=='vul'&&reading(k)?.[k]).length>=2
 const available=editions.filter(k=>!selected.includes(k))
 function change(previous,next){
  if(!editions.includes(next)||selected.includes(next)||!selected.includes(previous))return
  dirty.current=true;ordering.replaceSlot(previous,next);choose(old=>old.map(k=>k===previous?next:k))
  setOffsets(old=>{const copy={...old};delete copy[previous];delete copy[next];return copy})
 }
 function add(next){if(!available.includes(next))return;dirty.current=true;ordering.appendSlot(next,selected);choose(old=>[...old,next])}
 function remove(k){if(selected.length<=2)return;dirty.current=true;choose(old=>old.filter(v=>v!==k));setOffsets(old=>{const copy={...old};delete copy[k];return copy})}
 function allEditions(){dirty.current=true;ordering.restoreSavedOrder();choose(old=>[...old,...editions.filter(k=>!old.includes(k))])}
 const selector=(k,i)=><EditionSelector key={k} edition={k} selected={selected} index={i} change={change} disabled={!!ordering.drag}/>
 return <Sheet title="Compare editions" wide><div className="compare-workspace compare-top">
   <p className="compare-anchor">{anchor.ref} · {anchorEdition.toUpperCase()} <span>Reading reference stays unchanged.</span></p>
   <div className="compare-selectors">{visible.slice(0,2).map(selector)}</div>
   <div className="compare-actions-bar">
    {available.length>0&&<label className="compare-add"><Plus size={18}/><select aria-label="Add Bible" disabled={!!ordering.drag} value="" onChange={e=>add(e.target.value)}><option value="" disabled>Add</option>{available.map(k=><option key={k} value={k}>{k.toUpperCase()} · {versions[k]}</option>)}</select></label>}
    {available.length>0&&<button className="compare-quiet" disabled={!!ordering.drag} onClick={allEditions}>All editions</button>}
    {selected.length>2&&<button className="compare-quiet" disabled={!!ordering.drag} onClick={()=>{dirty.current=true;choose(visible.slice(0,2));setOffsets(old=>Object.fromEntries(Object.entries(old).filter(([k])=>visible.slice(0,2).includes(k))))}}>Compare two</button>}
   </div>
   <p className="compare-order-hint">Drag the grip to move a card. Tap it for move controls.</p>
   <p className="compare-order-live" role="status" aria-live="polite">{ordering.announcement} {selectionMessage}</p>
   <section className={'compare-cards '+(visible.length===2?'compare-pair':'compare-many')} data-compare-group="selected">
   {visible.map((k,i)=>{
    const v=reading(k),text=v?.[k],tokens=highlight&&canDiff&&base!==k&&k!=='vul'&&text?differences(baseText,text)[1]:null
    return <article className="compare-edition-card" data-version={text?k:undefined} data-compare-edition={k} data-dragging={ordering.drag?.from===k} data-drop-target={ordering.drag?.to===k&&ordering.drag?.from!==k} data-drop-side={ordering.drag?.to===k&&ordering.drag?.from!==k?ordering.drag.side:undefined} key={k}>
      <CompareCardHeader edition={k} active={k===anchorEdition} reference={v?.ref} control={ordering.control(k,visible)} />
      <div className="compare-card-meta"><p>{versions[k]}</p>{selected.length>2&&<button aria-label={'Remove '+k.toUpperCase()} className="compare-remove" disabled={!!ordering.drag} onClick={()=>remove(k)}><X size={18}/></button>}</div>
      {text?<><p className="quote" lang={k==='vul'?'la':'en'}>{tokens?tokens.map((t,j)=>t.changed?<mark key={j}>{t.text}</mark>:t.text):text}</p>
       <div className="compare-card-actions"><button className="compare-quiet" disabled={!!ordering.drag} aria-label={'Study '+v.ref+' · '+k.toUpperCase()} onClick={()=>open('study',{verse:v.id,edition:k})}>Study</button><button className="compare-quiet" disabled={!!ordering.drag} onClick={()=>go(v,k)}>Read in {k.toUpperCase()}</button>
       <div className="compare-shift" role="group" aria-label={'Shift '+k.toUpperCase()+' parallel'}>{[-1,1].map(d=><button className="compare-quiet" key={d} aria-label={(d<0?'Earlier ':'Later ')+k.toUpperCase()+' parallel'} disabled={!!ordering.drag||!db.step(v,k,d)} onClick={()=>setOffsets(old=>({...old,[k]:db.step(v,k,d)}))}>{d<0?<ChevronLeft/>:<ChevronRight/>}</button>)}</div></div></>:<p className="alert">This edition has no separate text at this reference.</p>}
    </article>
   })}
   </section>
   {ordering.drag&&<div className="compare-lift" aria-hidden="true" style={{transform:'translate3d('+Math.max(8,Math.min(innerWidth-248,ordering.drag.x-120))+'px,'+Math.max(8,Math.min(innerHeight-112,ordering.drag.y-52))+'px,0)'}}><span>{ordering.drag.from.toUpperCase()}</span><strong>{versions[ordering.drag.from]}</strong><small>{reading(ordering.drag.from)?.ref}</small><p>{reading(ordering.drag.from)?.[ordering.drag.from]||'No separate text'}</p>{ordering.drag.to&&ordering.drag.to!==ordering.drag.from&&<b className="compare-drop-label">Place {ordering.drag.side} {ordering.drag.to.toUpperCase()}</b>}</div>}
   {visible.length>2&&visible.some(k=>!reading(k)?.[k])&&<p className="small">No separate parallel here in {visible.filter(k=>!reading(k)?.[k]).map(k=>k.toUpperCase()).join(' or ')}. Canon and verse divisions vary by edition.</p>}
   {canDiff&&<div inert={ordering.drag?true:undefined}><Toggle checked={highlight} change={setHighlight}>Highlight English differences from {base.toUpperCase()}</Toggle></div>}
   <small>References follow each edition. Offset arrows adjust that card only. <button className="link" disabled={!!ordering.drag} onClick={()=>open('canon')}>How numbering works</button></small>
 </div></Sheet>
}
