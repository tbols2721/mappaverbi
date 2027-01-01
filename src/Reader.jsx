import MeaningEntry,{pilotVerse} from './MeaningEntry.jsx'
import { useRef, useLayoutEffect,useState } from 'react'
import { Church, BookMarked, UsersRound, BookOpen, Cross, Sunset, Landmark, Map as MapIcon, Notebook, Search, Settings, ChevronDown, Volume2, Bookmark, Pencil, Columns2, Share, ChevronLeft, ChevronRight, Square, Check } from 'lucide-react'
import { RelatedPaths } from './Paths.jsx'
import { RelatedStudy } from './RelatedStudy.jsx'
import {AnnotatedVerse} from './AnnotatedVerse.jsx'
import {ReaderText,useReaderAnnotations} from './ReaderAnnotations.jsx'
import { useApp,ModeSwitch } from './ui.jsx'
import { guides } from './verseGuides.js'
import { BookOpenCheck, Compass, Link2 } from 'lucide-react'

const navigation=[
  ['Bible',BookOpen,'bible'],['Rosary',Cross,'rosary'],['Apostles',UsersRound,'apostles'],['Saints',Sunset,'saints'],
  ['Church',Church,'church'],['History',Landmark,'history'],['Atlas',MapIcon,'atlas'],['Journal',Notebook,'journal']
]
export function ReaderHeader({namesEnabled=false,onNamesToggle}) {
  const {open,stack,interfaceMode,mode,db,row,lang,panel,go}=useApp()
  const classic=interfaceMode==='classic'
  const current=db.get(panel?.verse)||row
  const version=panel?.edition||lang
  const read=()=>go(current,version)
  const study=()=>open('study',{verse:current.id,edition:version})
  return <header className="reader-header">
    <div className="masthead">
      <button className="brand" onClick={()=>open('today')} title="Today, reading plans and sources">
        {classic?<img src="./sunrise.png" alt=""/>:<MapIcon aria-hidden="true"/>}Mappa Verbi</button>
      {!classic&&<span className="interface-caption">{interfaceMode==='emerald'?'Emerald terminal':'Crimson signal'}</span>}
      <ModeSwitch/>
      <div className="utilities">
        <button className="header-search" aria-label="Search Scripture" title="Search Scripture (/)" onClick={()=>open('search')}><Search/>{!classic&&<span>Search Scripture <kbd>/</kbd></span>}</button>
        <button className="type" aria-label="Reading appearance" onClick={()=>open('appearance')}>Aa</button>
        <button aria-label="Settings" onClick={()=>open('settings')}><Settings/></button>
      </div>
    </div>
    <nav aria-label="Main" className="mode-navigation">
      <button onClick={()=>open('bible')}><BookOpen/>Bible</button>
      <button onClick={()=>open('paths')}><Compass/>Learn</button>
      <button onClick={()=>open('atlas')}><MapIcon/>Atlas</button>
      <button onClick={()=>open('journal')}><Notebook/>Journal</button>
      {navigation.filter(([, ,name])=>!['bible','atlas','journal'].includes(name)).map(([label,Icon,name])=><button className="mode-nav-secondary" key={name} onClick={()=>open(name)}><Icon/>{label}</button>)}
      {onNamesToggle&&<button className="mode-nav-secondary" aria-pressed={namesEnabled} onClick={onNamesToggle}><BookOpen/>Names &amp; places</button>}
      <details className="reader-more"><summary>More</summary><div className="reader-more-menu">{onNamesToggle&&<button aria-pressed={namesEnabled} onClick={event=>{event.currentTarget.closest('details').open=false;onNamesToggle()}}><BookOpen/>Names &amp; places</button>}{navigation.filter(([, ,name])=>!['bible','atlas','journal'].includes(name)).map(([label,Icon,name])=><button key={name} onClick={event=>{event.currentTarget.closest('details').open=false;open(name)}}><Icon/>{label}</button>)}</div></details>
    </nav>
  </header>
}
function ReaderCompanion(){
  const {db,row,lang,open,s}=useApp()
  const traditional=db.parallel(row,lang,'drc')
  const entry=guides[traditional?.id]
  const other=entry&&db.get(entry[1])
  return <aside className="reader-companion" aria-label="Study context">
    <span className="overline">Study context</span>
    {pilotVerse(row.id)?<MeaningEntry db={db} verse={row.id} edition={lang} scale={s.size} compact onPassage={args=>open('study',args)}/>:entry?<><h2>What this verse means</h2><p>{entry[0]}</p>
      {other?.drc&&<><hr/><span className="overline">Why these verses belong together</span>
        <h3>{other.ref}</h3><p className="quote">{other.drc}</p><p>{entry[2]}</p>
        <button className="pill" onClick={()=>open('study',{verse:other.id,edition:'drc'})}><Link2/>Study {other.ref}</button></>}</>:
      <><h2>{row.ref}</h2><p>Read the surrounding passage and explore the available annotations and cross-references.</p></>}
    <button className="primary" onClick={()=>open('study',{verse:row.id,edition:lang})}><BookOpen/>Bible study</button>
  </aside>
}
function Actions() {
  const {s,open,row,lang,listen,speaking,update,tell,setReadingMode}=useApp()
  const saved=s.saved.some(x=>x.id===row.id)
  const hasNote=!!s.notes[row.id]
  function save() {
    update({saved:saved?s.saved.filter(v=>v.id!==row.id):[{id:row.id,lang},...s.saved]})
    tell(saved?'Removed from saved verses':'Saved in Journal')
  }
  const items=[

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
  const {s,db,row,lang,go,open,interfaceMode,mode}=useApp()
  const start=useRef(null), verse=useRef(null)
  const [namesEnabled,setNamesEnabled]=useState(()=>{try{return localStorage.getItem('mappaverbi:read-notes:1')!=='off'}catch{return true}})
  const toggleNames=()=>{const next=!namesEnabled;setNamesEnabled(next);try{localStorage.setItem('mappaverbi:read-notes:1',next?'on':'off')}catch{}}
  const [readerView,setReaderView]=useState('verse')
  const chapterRef=useRef(null)
  const chapterMode=mode==='read'&&readerView==='chapter'
  const annotations=useReaderAnnotations(mode==='read'&&namesEnabled,lang)
  const chapterRows=db.chapters[row.ci].rows.filter(v=>v[lang])
  useLayoutEffect(()=>{if(chapterMode){const el=chapterRef.current,selected=el?.querySelector('[data-selected=true]');if(selected)el.scrollTop+=selected.getBoundingClientRect().top-el.getBoundingClientRect().top}},[chapterMode,row.id,lang])
  useLayoutEffect(()=>{annotations.close()},[row.id,readerView,mode])
  const prev=db.step(row,lang,-1), next=db.step(row,lang,1)
  useLayoutEffect(()=>{
    const el=verse.current
    if(!el)return
    el.scrollTop=0
    function resize(){
      if(!el.isConnected)return
      el.style.removeProperty('--fit')
      let size=parseFloat(getComputedStyle(el).fontSize)
      const min=Math.min(size,(innerWidth<650?21:25)*s.size)
      while(el.scrollHeight>el.clientHeight+2 && size>min){
        size=Math.max(min,size-1)
        el.style.setProperty('--fit',size+'px')
      }
      el.tabIndex=0
      el.scrollTop=Math.min(el.scrollTop,Math.max(0,el.scrollHeight-el.clientHeight))
    }
    resize()
    document.fonts.ready.then(resize)
    window.addEventListener('resize',resize)
    return ()=>window.removeEventListener('resize',resize)
  },[row,lang,s.size,s.face,interfaceMode,chapterMode,annotations.service])
  function end(e){
    const first=start.current, last=e.changedTouches[0]
    start.current=null
    if(!first||chapterMode||annotations.active||window.getSelection()?.toString())return
    const x=first.clientX-last.clientX,y=first.clientY-last.clientY
    if (Math.max(Math.abs(x),Math.abs(y))<55) return
    if (Math.abs(y)>Math.abs(x) && verse.current.scrollHeight>verse.current.clientHeight+2) return
    go((Math.abs(x)>Math.abs(y)?x:y)>0?next:prev)
  }
  return <div className="reader" inert={annotations.active?.pinned?true:undefined} style={{'--scale':s.size}}
    onTouchStart={e=>{start.current=e.touches.length===1?e.touches[0]:null}} onTouchEnd={end}>
    <ReaderHeader namesEnabled={namesEnabled} onNamesToggle={mode==='read'?undefined:toggleNames}/>
    <main className="reading">
      <div className="location">
        <button className="reader-passage-picker" aria-label={row.ref} aria-describedby="reader-picker-hint" onClick={()=>open('picker')}><span><span>{row.ref}</span><small id="reader-picker-hint">Book · Chapter · Verse</small></span><ChevronDown/></button>
        <span/>
        <button onClick={()=>open('version')}>{lang.toUpperCase()}<ChevronDown/></button>
      </div>
      {mode==='read'&&<div className="read-view-switch"><div className="read-view-segments" role="group" aria-label="Reading view">{['verse','chapter'].map(view=><button key={view} aria-pressed={readerView===view} onClick={()=>setReaderView(view)}>{view==='verse'?'Verse':'Chapter'}</button>)}</div><button className="read-annotation-toggle" aria-label="Names & places" aria-pressed={namesEnabled} onClick={toggleNames}>✳ Notes</button></div>}
      {chapterMode?<div className="read-chapter-flow" ref={chapterRef} role="region" aria-label={db.chapters[row.ci].label+' · '+lang.toUpperCase()} tabIndex={0} lang={lang==='vul'?'la':'en'}>{chapterRows.map(v=><div key={v.id} data-selected={v.id===row.id} className={'read-chapter-row'+(v.id===row.id?' selected':'')}><button aria-label={'Select '+v.ref} aria-current={v.id===row.id?'true':undefined} onClick={()=>go(v,lang)}>{v.n}</button><span><ReaderText row={v} edition={lang} {...annotations}/></span></div>)}</div>:<h1 ref={verse} className="verse" title="Open verse guide" onClick={()=>{if(!window.getSelection()?.toString())open('study',{verse:row.id,edition:lang})}}
        onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open('study',{verse:row.id,edition:lang})}}} lang={lang==='vul'?'la':'en'} aria-live="polite">{mode==='read'?<ReaderText row={row} edition={lang} {...annotations}/>:<AnnotatedVerse verseId={row.id} edition={lang} text={row[lang]} enabled={namesEnabled||['study','deep'].includes(mode)}/>}</h1>}
      <Actions/>
    </main>
    {annotations.popover}
    {['study','deep'].includes(mode)&&<ReaderCompanion/>}
    <div className="reader-flow-links"><RelatedStudy verse={row.id} edition={lang} compact/><RelatedPaths compact verse={db.parallel(row,lang,'drc')}/></div>
    <footer className="pager">
      <button disabled={!prev} aria-label="Previous verse" onClick={()=>go(prev)}><ChevronLeft/></button>
      <button onClick={()=>open('chapter',{namesEnabled})}>{s.completed.includes(row.ci)?<Check/>:<BookOpen/>} Read chapter</button>
      <button disabled={!next} aria-label="Next verse" onClick={()=>go(next)}><ChevronRight/></button>
    </footer>
  </div>
}
