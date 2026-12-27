import { useRef, useLayoutEffect } from 'react'
import { Church, BookMarked, UsersRound, BookOpen, Cross, Sunset, Landmark, Map as MapIcon, Notebook, Search, Settings, ChevronDown, Volume2, Bookmark, Pencil, Columns2, Share, ChevronLeft, ChevronRight, Square, Check } from 'lucide-react'
import { RelatedPaths } from './Paths.jsx'
import { useApp } from './ui.jsx'

const navigation=[
  ['Bible',BookOpen,'bible'],['Rosary',Cross,'rosary'],['Apostles',UsersRound,'apostles'],['Saints',Sunset,'saints'],
  ['Church',Church,'church'],['History',Landmark,'history'],['Atlas',MapIcon,'atlas'],['Journal',Notebook,'journal']
]
function Header() {
  const {open,stack}=useApp()
  return <header>
    <button className="brand" onClick={()=>open('today')} title="Today, reading plans and sources">
      <img src="./sunrise.png" alt=""/>Versevale</button>
    <nav aria-label="Main">{navigation.map(([label,Icon,name])=>
      <button key={name} onClick={()=>open(name)} aria-current={(stack[0]?.name||'bible')===name?'page':undefined}>
        <Icon/>{label}
      </button>)}</nav>
    <div className="utilities">
      <button aria-label="Search Scripture" title="Search Scripture (/)" onClick={()=>open('search')}><Search/></button>
      <button className="type" aria-label="Reading appearance" onClick={()=>open('appearance')}>Aa</button>
      <button aria-label="Settings" onClick={()=>open('settings')}><Settings/></button>
    </div>
  </header>
}
function Actions() {
  const {s,open,row,lang,listen,speaking,update,tell}=useApp()
  const saved=s.saved.some(x=>x.id===row.id)
  const hasNote=!!s.notes[row.id]
  function save() {
    update({saved:saved?s.saved.filter(v=>v.id!==row.id):[{id:row.id,lang},...s.saved]})
    tell(saved?'Removed from saved verses':'Saved in Journal')
  }
  const items=[
    ['Study',BookMarked,()=>open('study',{verse:row.id,edition:lang})],
    [speaking?'Stop':'Listen',speaking?Square:Volume2,()=>listen(),speaking],
    [saved?'Saved':'Save',Bookmark,save,saved],
    [hasNote?'Edit note':'Note',Pencil,()=>open('note'),hasNote],
    ['Compare',Columns2,()=>open('compare')],
    ['Share',Share,()=>open('share')]
  ]
  return <div className="tools">{items.map(([label,Icon,action,active])=>
    <button key={label} onClick={action} aria-pressed={active}><Icon fill={active?'currentColor':'none'}/>{label}</button>)}</div>
}
export function Reader() {
  const {s,db,row,lang,go,open}=useApp()
  const start=useRef(null), verse=useRef(null)
  const prev=db.step(row,lang,-1), next=db.step(row,lang,1)
  useLayoutEffect(()=>{
    const el=verse.current
    function resize(){
      el.style.removeProperty('--fit')
      let size=parseFloat(getComputedStyle(el).fontSize)
      const min=Math.min(size,(innerWidth<650?21:25)*s.size)
      while(el.scrollHeight>el.clientHeight+2 && size>min){
        size=Math.max(min,size-1)
        el.style.setProperty('--fit',size+'px')
      }
      el.tabIndex=0
      el.scrollTop=0
    }
    resize()
    document.fonts.ready.then(resize)
    window.addEventListener('resize',resize)
    return ()=>window.removeEventListener('resize',resize)
  },[row,lang,s.size,s.face])
  function end(e){
    const first=start.current, last=e.changedTouches[0]
    start.current=null
    if(!first||window.getSelection()?.toString())return
    const x=first.clientX-last.clientX,y=first.clientY-last.clientY
    if (Math.max(Math.abs(x),Math.abs(y))<55) return
    if (Math.abs(y)>Math.abs(x) && verse.current.scrollHeight>verse.current.clientHeight+2) return
    go((Math.abs(x)>Math.abs(y)?x:y)>0?next:prev)
  }
  return <div className="reader" style={{'--scale':s.size}}
    onTouchStart={e=>{start.current=e.touches.length===1?e.touches[0]:null}} onTouchEnd={end}>
    <Header/>
    <main className="reading">
      <div className="location">
        <button onClick={()=>open('picker')}>{row.ref}<ChevronDown/></button>
        <span/>
        <button onClick={()=>open('version')}>{lang.toUpperCase()}<ChevronDown/></button>
      </div>
      <h1 ref={verse} className="verse" title="Open verse guide" onClick={()=>{if(!window.getSelection()?.toString())open('study',{verse:row.id,edition:lang})}}
        onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open('study',{verse:row.id,edition:lang})}}} lang={lang==='vul'?'la':'en'} aria-live="polite">{row[lang]}</h1>
      <Actions/>
    </main>
    <RelatedPaths compact verse={db.parallel(row,lang,'drc')}/>
    <footer className="pager">
      <button disabled={!prev} aria-label="Previous verse" onClick={()=>go(prev)}><ChevronLeft/></button>
      <button onClick={()=>open('chapter')}>{s.completed.includes(row.ci)?<Check/>:<BookOpen/>} Read chapter</button>
      <button disabled={!next} aria-label="Next verse" onClick={()=>go(next)}><ChevronRight/></button>
    </footer>
  </div>
}
