import { useId, useRef, useState, useLayoutEffect } from 'react'
import { Check, ChevronDown } from 'lucide-react'

function normalize(text){
  return String(text).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
}
// Render the list inside the sheet, including on touch devices and embedded browsers.
export function Dropdown({label,items,value,change,style}){
  const id=useId(), trigger=useRef(), root=useRef(), list=useRef(), filter=useRef()
  const [expanded,expand]=useState(false), [q,query]=useState('')
  const selected=items.find(x=>x.value===value)
  const visible=items.filter(x=>normalize([x.label,x.group,x.keywords,x.value].join(' ')).includes(normalize(q)))
  const search=items.length>=7
  function close(){
    expand(false);query('')
    trigger.current?.focus({preventScroll:true})
  }
  useLayoutEffect(()=>{
    if(!expanded)return
    const active=list.current.querySelector('[aria-selected=true]')||list.current.querySelector('[role=option]')
    const el=filter.current&&matchMedia('(pointer:fine)').matches?filter.current:active
    el?.focus({preventScroll:true})
    if(active)list.current.scrollTop=active.offsetTop-28
    root.current.scrollIntoView({block:'nearest'})
    function outside(e){
      if(!root.current?.contains(e.target)){expand(false);query('')}
    }
    document.addEventListener('click',outside)
    document.addEventListener('focusin',outside)
    return ()=>{document.removeEventListener('click',outside);document.removeEventListener('focusin',outside)}
  },[expanded])
  function keys(e){
    if(e.key==='Escape'&&expanded){e.preventDefault();e.stopPropagation();close();return}
    if(e.key==='Enter'&&e.target===filter.current){e.preventDefault();list.current.querySelector('[role=option]')?.click();return}
    if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return
    if(e.target===filter.current&&['Home','End'].includes(e.key))return
    e.preventDefault()
    if(!expanded){expand(true);return}
    const opts=[...list.current.querySelectorAll('[role=option]')]
    const i=opts.indexOf(e.target)
    const next=e.key==='Home'?0:e.key==='End'?opts.length-1:e.key==='ArrowDown'?i+1:i-1
    opts[Math.max(0,Math.min(opts.length-1,next))]?.focus()
  }
  return <div className="dropdown" style={style} ref={root} onKeyDown={keys}>
    <button className="drop-trigger" ref={trigger} data-value={value} aria-label={label} aria-haspopup="listbox"
      aria-describedby={id+'-current'} aria-expanded={expanded} aria-controls={expanded?id:undefined}
      onClick={()=>expanded?close():expand(true)}>
      <span id={id+'-current'}>{selected?.label||label}</span><ChevronDown size={18}/>
    </button>
    {expanded&&<div className="drop-panel">
      {search&&<input type="search" ref={filter} aria-label={'Filter '+label} placeholder="Type to filter…" value={q}
        onChange={e=>{query(e.target.value);list.current.scrollTop=0}}/>}
      <div id={id} className="drop-list" ref={list} role="listbox" aria-label={label}>
        {visible.map((item,i)=><div key={item.value} role="presentation">
          {item.group&&visible[i-1]?.group!==item.group&&<div className="drop-group">{item.group}</div>}
          <button role="option" data-id={item.value} aria-selected={value===item.value} tabIndex={value===item.value?0:-1}
            onClick={()=>{close();change(item.value)}}><span>{item.label}</span>{value===item.value&&<Check size={17}/>}</button>
        </div>)}
        {!visible.length&&<small role="status">No matches. Try a shorter name.</small>}
      </div>
    </div>}
  </div>
}
