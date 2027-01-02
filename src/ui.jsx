import { createContext, useContext, useLayoutEffect, useRef } from 'react'
import { interfaces } from './interface.js'
import {readingModes} from './readingMode.js'
import { X, ArrowLeft, ChevronRight, ExternalLink, BookOpen } from 'lucide-react'

export const AppContext = createContext(null)
export const useApp = () => useContext(AppContext)

export function ModeSwitch(){
  const {mode,setReadingMode,researchAvailable,panel}=useApp()
  const presented=panel?.name==='chapter'?'read':mode==='read'&&panel?.name==='study'?'study':mode
  return <div className="mode-switch" role="group" aria-label="Reading mode">{Object.entries(readingModes).filter(([key])=>key!=='research'||researchAvailable).map(([key,label])=><button key={key} aria-label={key==='deep'?'Deep study':label} title={key==='deep'?'Deep study · perspectives, history and source evidence':undefined} aria-pressed={presented===key} onClick={()=>setReadingMode(key)}>{label}</button>)}</div>
}
export function Sheet({title, children, wide=false, workspace=false, interfaceControl=false, headerControl=null, footer=null}) {
  const {stack, back, dismiss, interfaceMode, setInterfaceMode,open,panel} = useApp()
  const dialog = useRef(null)
  useLayoutEffect(()=>{
    const el = dialog.current
    if (workspace) return
    el.showModal()
    const input = el.querySelector('[data-focus]')
    if (input && matchMedia('(pointer: fine)').matches) input.focus()
    return () => el.close()
  },[workspace])
  const content=<div className="sheet">
      <div className="sheet-head">
        {stack.length>1 && <button className="icon" aria-label="Back" onClick={back}><ArrowLeft/></button>}
        <h2 id="title">{title}</h2>
        {headerControl}
        <button className="icon" aria-label="Close" onClick={dismiss}><X/></button>
      </div>
      {interfaceControl&&!workspace&&<div className="sheet-interface">{['study','chapter'].includes(panel?.name)&&<ModeSwitch/>}<button className="pill" onClick={()=>open('appearance')}>Reading appearance</button></div>}
      <div className="scroll">{children}</div>
      {footer}
    </div>
  if(workspace)return <section ref={dialog} className="workspace-sheet" role="region" aria-labelledby="title">{content}</section>
  return <dialog ref={dialog} className={wide?'wide':''} aria-labelledby="title"
    onCancel={e=>{e.preventDefault();back()}}
    onClick={e=>{ if (e.target===dialog.current) dismiss() }}>{content}</dialog>
}
export function Row({icon:Icon, title, sub, onClick, end, active=false}) {
  return <button className={'row'+(active?' current':'')} onClick={onClick}>
    {Icon && <Icon className="row-icon"/>}
    <span><strong>{title}</strong>{sub && <small>{sub}</small>}</span>
    {end ?? <ChevronRight size={18}/>}
  </button>
}
export function Source({href,children}) {
  return <a className="source" href={href} rel="noopener noreferrer" target="_blank">{children}<ExternalLink size={14}/></a>
}
export function Refs({ids}) {
  const {db,open}=useApp()
  return <div className="actions">{ids.map(id=><button key={id} className="pill" onClick={()=>open('passage',{id})}><BookOpen size={16}/>{db.get(id).ref}</button>)}</div>
}
export function Choice({value,options,change,label}) {
  return <div role="group" aria-label={label} className="choices">{Object.entries(options).sort(([a],[b])=>Number(a)-Number(b)).map(([k,v])=>
    <button key={k} aria-pressed={String(value)===k} onClick={()=>change(k)}>{v}</button>)}</div>
}
export function Toggle({checked,change,children}) {
  return <label className="toggle"><input type="checkbox" checked={checked} onChange={e=>change(e.target.checked)}/>{children}</label>
}
