import MeaningEntry,{pilotVerse} from './MeaningEntry.jsx'
import { useRef, useLayoutEffect,useState } from 'react'
import { Church, BookMarked, UsersRound, BookOpen, Cross, Sunset, Landmark, Map as MapIcon, Notebook, Search, Settings, ChevronDown, Volume2, Bookmark, Pencil, Columns2, Share, ChevronLeft, ChevronRight, Square, Check } from 'lucide-react'
import { RelatedPaths } from './Paths.jsx'
import { RelatedStudy } from './RelatedStudy.jsx'
import {AnnotatedVerse} from './AnnotatedVerse.jsx'
import {ReaderText,useReaderAnnotations} from './ReaderAnnotations.jsx'
import './chapter-reader.css'
import {adjacentChapterVerse,chapterSwipeDirection} from './chapterNavigation.js'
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
function Actions({chapter=false}) {
  const {s,open,row,lang,listen,speaking,speechTarget,update,tell,setReadingMode}=useApp()
  const saved=s.saved.some(x=>x.id===row.id)
  const hasNote=!!s.notes[row.id]
  function save() {
    update({saved:saved?s.saved.filter(v=>v.id!==row.id):[{id:row.id,lang},...s.saved]})
    tell(saved?'Removed from saved verses':'Saved in Journal')
  }
  const activeSpeech=chapter?speechTarget?.scope==='verse'&&speechTarget.id===row.id&&speechTarget.edition===lang:speaking
  const items=[
    [activeSpeech?'Stop':'Listen',activeSpeech?Square:Volume2,()=>chapter?listen(row,{scope:'verse'}):listen(),activeSpeech],
    [saved?'Saved':'Save',Bookmark,save,saved],
    [hasNote?'Edit note':'Note',Pencil,()=>open('note'),hasNote],
    ['Compare',Columns2,()=>open('compare')],
    ...(chapter?[['Study',BookOpenCheck,()=>open('study',{verse:row.id,edition:lang})]]:[]),
    ['Share',Share,()=>open('share')]
  ]
  return <div className="tools" role={chapter?'group':undefined} aria-label={chapter?'Actions for '+row.ref:undefined}>{items.map(([label,Icon,action,active])=>
    <button key={label} onClick={action} aria-pressed={active}><Icon fill={active?'currentColor':'none'}/>{label}</button>)}</div>
}
export function Reader() {
  const {s,db,row,lang,go,open,interfaceMode,mode,update,tell,listen,speechTarget,stopListening,readerView,setReaderView}=useApp()
  const start=useRef(null), verse=useRef(null)
  const [namesEnabled,setNamesEnabled]=useState(()=>{try{return localStorage.getItem('mappaverbi:read-notes:1')!=='off'}catch{return true}})
  const toggleNames=()=>{const next=!namesEnabled;setNamesEnabled(next);try{localStorage.setItem('mappaverbi:read-notes:1',next?'on':'off')}catch{}}
  const chapterRef=useRef(null), chapterPosition=useRef(null), inPlaceSelection=useRef(null), chapterTouch=useRef(null), chapterSwipeTime=useRef(0)
  const chapterMode=mode==='read'&&readerView==='chapter'
  const longRead=mode==='read'&&!chapterMode&&(row[lang].length>180||s.size>1.1)
  const annotations=useReaderAnnotations(mode==='read'&&namesEnabled,lang)
  const chapterRows=db.chapters[row.ci].rows.filter(v=>v[lang])
  const chapterSpeaking=speechTarget?.scope==='chapter'&&speechTarget.ci===row.ci&&speechTarget.edition===lang
  const verseSpeaking=v=>speechTarget?.scope==='verse'&&speechTarget.id===v.id&&speechTarget.edition===lang
  const chapterKey=row.ci+':'+lang
  function rememberChapter(el){
    chapterPosition.current={key:chapterKey,id:row.id,top:el.scrollTop}
  }
  function selectChapterVerse(v,control){
    if(window.getSelection()?.toString())return
    if(v.id!==row.id)inPlaceSelection.current={id:v.id,key:chapterKey}
    if(chapterRef.current)rememberChapter(chapterRef.current)
    control?.focus({preventScroll:true})
    if(v.id!==row.id)go(v,lang)
  }
  useLayoutEffect(()=>{
    if(!chapterMode)return
    const el=chapterRef.current, selected=el?.querySelector('[data-selected=true]')
    if(!el||!selected)return
    const prior=chapterPosition.current, same=prior?.key===chapterKey
    const inPlace=inPlaceSelection.current?.id===row.id&&inPlaceSelection.current?.key===chapterKey
    inPlaceSelection.current=null
    if(same&&(inPlace||prior.id===row.id)){
      el.scrollTop=prior.top
    }else{
      const view=el.getBoundingClientRect(),item=selected.getBoundingClientRect()
      if(!same||item.height>view.height||item.top<view.top+6)el.scrollTop+=item.top-view.top-6
      else if(item.bottom>view.bottom-6)el.scrollTop+=item.bottom-view.bottom+6
    }
    rememberChapter(el)
  },[chapterMode,row.id,chapterKey])
  useLayoutEffect(()=>{annotations.close()},[row.id,readerView,mode])
  const prev=db.step(row,lang,-1), next=db.step(row,lang,1)
  const prevChapter=chapterMode?adjacentChapterVerse(db,row,lang,-1):null,nextChapter=chapterMode?adjacentChapterVerse(db,row,lang,1):null
  useLayoutEffect(()=>{
    if(!chapterMode)return
    const cancelMulti=e=>{if(e.touches.length!==1){chapterTouch.current=null;chapterSwipeTime.current=Date.now()}}
    document.addEventListener('touchstart',cancelMulti,{capture:true,passive:true})
    return ()=>document.removeEventListener('touchstart',cancelMulti,true)
  },[chapterMode])
  function startChapter(e){
    if(e.touches.length!==1||annotations.active||window.getSelection()?.toString()||e.target.closest('button,a,input,select,textarea,[contenteditable],[role=button]')){
      chapterTouch.current=null;return
    }
    const t=e.touches[0]
    chapterTouch.current={id:t.identifier,x:t.clientX,y:t.clientY,maxY:0}
  }
  function moveChapter(e){
    const first=chapterTouch.current,t=e.touches[0]
    if(!first||e.touches.length!==1||t.identifier!==first.id){chapterTouch.current=null;return}
    first.maxY=Math.max(first.maxY,Math.abs(t.clientY-first.y))
  }
  function endChapter(e){
    const first=chapterTouch.current
    chapterTouch.current=null
    if(!first||e.touches.length||e.changedTouches.length!==1||annotations.active||window.getSelection()?.toString())return
    const t=e.changedTouches[0]
    if(t.identifier!==first.id)return
    const dx=first.x-t.clientX,dy=first.y-t.clientY
    if(Math.max(Math.abs(dx),Math.abs(dy),first.maxY)>30)chapterSwipeTime.current=Date.now()
    const direction=chapterSwipeDirection(dx,dy,first.maxY)
    if(direction){
      chapterSwipeTime.current=Date.now()
      const target=direction>0?nextChapter:prevChapter
      if(target)go(target,lang)
    }
  }
  useLayoutEffect(()=>{
    const el=verse.current
    if(!el)return
    el.scrollTop=0
    function resize(){
      if(!el.isConnected)return
      el.style.removeProperty('--fit')
      if(longRead){el.tabIndex=0;return}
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
  },[row,lang,s.size,s.face,interfaceMode,chapterMode,longRead,annotations.service])
  function end(e){
    const first=start.current, last=e.changedTouches[0]
    start.current=null
    if(!first||chapterMode||annotations.active||window.getSelection()?.toString())return
    const x=first.clientX-last.clientX,y=first.clientY-last.clientY
    if (Math.max(Math.abs(x),Math.abs(y))<55) return
    if (Math.abs(y)>Math.abs(x) && (longRead||e.currentTarget.scrollHeight>e.currentTarget.clientHeight+2||verse.current?.scrollHeight>verse.current?.clientHeight+2)) return
    go((Math.abs(x)>Math.abs(y)?x:y)>0?next:prev)
  }
  return <div className={'reader'+(chapterMode?' reader--chapter':longRead?' reader--long-verse':'')} inert={annotations.active?.pinned?true:undefined} style={{'--scale':s.size}}
    onTouchStart={e=>{start.current=e.touches.length===1?e.touches[0]:null}} onTouchEnd={end}>
    <ReaderHeader namesEnabled={namesEnabled} onNamesToggle={mode==='read'?undefined:toggleNames}/>
    <main className="reading">
      <div className="location">
        <button className="reader-passage-picker" aria-label={row.ref} aria-describedby="reader-picker-hint" onClick={()=>open('picker')}><span><span>{row.ref}</span><small id="reader-picker-hint">Book · Chapter · Verse</small></span><ChevronDown/></button>
        <span/>
        <button onClick={()=>open('version')}>{lang.toUpperCase()}<ChevronDown/></button>
      </div>
      {mode==='read'&&<div className="read-view-switch"><div className="read-view-segments" role="group" aria-label="Reading view">{['verse','chapter','book'].map(view=><button key={view} aria-pressed={readerView===view} onClick={()=>{if(view==='book'){open('bookReader',{bookCode:db.books[row.b].code,bookEdition:lang,bookAnchor:row.id});return}if(view!==readerView){stopListening();setReaderView(view)}}}>{view==='verse'?'Verse':view==='chapter'?'Chapter':'Book'}</button>)}</div><button className="read-annotation-toggle" aria-label="Names & places" aria-pressed={namesEnabled} onClick={toggleNames}>✳ Notes</button></div>}
      {chapterMode?<div className="chapter-caption"><span>{db.chapters[row.ci].label}</span><button aria-pressed={chapterSpeaking} onClick={()=>listen(row,{scope:'chapter'})}>{chapterSpeaking?<Square/>:<Volume2/>}{chapterSpeaking?'Stop chapter':'Listen chapter'}</button></div>:null}
      {chapterMode?<div className="read-chapter-flow" ref={chapterRef} role="region" aria-label={db.chapters[row.ci].label+' · '+lang.toUpperCase()} tabIndex={0} aria-description="Scroll vertically to read; swipe horizontally or use the chapter navigation buttons to turn chapters." onScroll={e=>rememberChapter(e.currentTarget)} onTouchStart={startChapter} onTouchMove={moveChapter} onTouchEnd={endChapter} onTouchCancel={()=>{chapterTouch.current=null;chapterSwipeTime.current=Date.now()}} lang={lang==='vul'?'la':'en'}>{chapterRows.map(v=><div key={v.id} data-verse-id={v.id} data-selected={v.id===row.id} className={'read-chapter-row'+(v.id===row.id?' selected':'')} onClick={e=>{if(Date.now()-chapterSwipeTime.current>=350&&!e.target.closest('button,a,input,textarea')&&!e.defaultPrevented)selectChapterVerse(v,e.currentTarget.querySelector('[data-verse-select]'))}}><div className="chapter-gutter"><button type="button" data-verse-select aria-label={'Select '+v.ref} aria-describedby={'chapter-text-'+v.id} aria-current={v.id===row.id?'true':undefined} onClick={e=>{e.stopPropagation();selectChapterVerse(v,e.currentTarget)}}>{v.n}</button><button type="button" data-verse-speech aria-label={(verseSpeaking(v)?'Stop listening to ':'Listen to ')+v.ref} aria-pressed={verseSpeaking(v)} onClick={e=>{e.stopPropagation();listen(v,{scope:'verse'})}}>{verseSpeaking(v)?<Square/>:<Volume2/>}</button></div><span id={'chapter-text-'+v.id}><ReaderText row={v} edition={lang} {...annotations}/></span></div>)}</div>:<h1 ref={verse} className="verse" title="Open verse guide" onClick={()=>{if(!window.getSelection()?.toString())open('study',{verse:row.id,edition:lang})}}
        onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open('study',{verse:row.id,edition:lang})}}} lang={lang==='vul'?'la':'en'} aria-live="polite">{mode==='read'?<ReaderText row={row} edition={lang} {...annotations}/>:<AnnotatedVerse verseId={row.id} edition={lang} text={row[lang]} enabled={namesEnabled||['study','deep'].includes(mode)}/>}</h1>}
      {chapterMode?<div className="chapter-dock">
        <Actions chapter/>
        <div className="chapter-pager" role="group" aria-label="Chapter navigation and reading progress">
          <button disabled={!prevChapter} aria-label="Previous chapter" title="Previous chapter" onClick={()=>go(prevChapter,lang)}><ChevronLeft/></button>
          <button className="chapter-progress" aria-pressed={s.completed.includes(row.ci)} onClick={()=>{const done=s.completed.includes(row.ci);update({completed:done?s.completed.filter(i=>i!==row.ci):[...s.completed,row.ci]});tell(done?'Chapter marked unread':'Chapter marked read')}}>{s.completed.includes(row.ci)?<Check/>:<BookOpen/>}{s.completed.includes(row.ci)?'Chapter read · Undo':'Mark chapter read'}</button>
          <button disabled={!nextChapter} aria-label="Next chapter" title="Next chapter" onClick={()=>go(nextChapter,lang)}><ChevronRight/></button>
        </div>
      </div>:<Actions/>}
    </main>
    {annotations.popover}
    {['study','deep'].includes(mode)&&<ReaderCompanion/>}
    <div className="reader-flow-links"><RelatedStudy verse={row.id} edition={lang} compact/><RelatedPaths compact verse={db.parallel(row,lang,'drc')}/></div>
    {!chapterMode&&<footer className="pager">
      <button disabled={!prev} aria-label="Previous verse" onClick={()=>go(prev)}><ChevronLeft/></button>
      <button onClick={()=>open('chapter',{namesEnabled})}>{s.completed.includes(row.ci)?<Check/>:<BookOpen/>} Read chapter</button>
      <button disabled={!next} aria-label="Next verse" onClick={()=>go(next)}><ChevronRight/></button>
    </footer>}
  </div>
}
