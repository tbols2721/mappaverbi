import {useLayoutEffect,useMemo,useRef,useState} from 'react'
import {BookOpen,ChevronLeft,ChevronRight,SlidersHorizontal} from 'lucide-react'
import {Sheet,Source,useApp} from './ui.jsx'
import {versions} from './scripture.js'
import bookNotes from './bookNotes.js'
import {bookAvailable,bookLeaves,bookLeafBudget,bookPositionKey,exactBookVerse,leafIndex} from './bookReading.js'
import './book-reader.css'
import {chapterSwipeDirection} from './chapterNavigation.js'

export default function BookReader({bookCode,bookEdition,bookAnchor='cover'}){
  const {db,s,lang,open,amend,rememberBookVerse,returnFromBook}=useApp()
  const book=db.books.find(b=>b.code===bookCode)
  const edition=Object.hasOwn(versions,bookEdition)?bookEdition:lang
  const measure=()=>bookLeafBudget(window.innerWidth,window.innerHeight,Number.parseFloat(getComputedStyle(document.documentElement).fontSize)*(window.innerWidth<=480?1.23:1.32)*s.size)
  const [budget,setBudget]=useState(measure)
  useLayoutEffect(()=>{
    const resize=()=>{const next=measure();setBudget(old=>old.maxWords===next.maxWords&&old.maxVerses===next.maxVerses?old:next)}
    resize()
    window.addEventListener('resize',resize)
    // Actual system/browser text-size changes may not resize the viewport.
    const observer=new MutationObserver(resize)
    observer.observe(document.documentElement,{attributes:true,attributeFilter:['style','class']})
    return ()=>{window.removeEventListener('resize',resize);observer.disconnect()}
  },[s.size])
  const leaves=useMemo(()=>bookLeaves(book,edition,budget),[book,edition,budget])
  const index=leafIndex(leaves,bookAnchor),leaf=leaves[index]
  const cover=bookAnchor==='cover'||(!leaf&&bookAnchor!=='intro')
  const intro=!cover&&!leaf
  const note=bookNotes[bookCode]
  const current=leaf&&exactBookVerse(db,bookCode,edition,bookAnchor)
  const resume=book&&exactBookVerse(db,bookCode,edition,s.bookPositions?.[bookPositionKey(bookCode,edition)])
  useLayoutEffect(()=>{if(current&&(s.id!==current.id||s.lang!==edition||s.bookPositions?.[bookPositionKey(bookCode,edition)]!==current.id))rememberBookVerse(current,edition)},[current,edition,bookCode,s.id,s.lang,s.bookPositions,rememberBookVerse])
  const pageRef=useRef(null),touch=useRef(null),lastSwipe=useRef(0),menuScroll=useRef(null)
  const [controls,setControls]=useState(false)
  const pendingTurn=useRef(null),activeTurn=useRef(null)
  useLayoutEffect(()=>{
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    const cancel=()=>{if(motion.matches){activeTurn.current?.cancel();activeTurn.current=null}}
    motion.addEventListener('change',cancel)
    return ()=>{motion.removeEventListener('change',cancel);activeTurn.current?.cancel()}
  },[])
  useLayoutEffect(()=>{
    activeTurn.current?.cancel()
    activeTurn.current=null
  },[s.bookAnimation])
  const pageIdentity=edition+':'+(leaf?.anchor||(intro?'intro':'cover'))
  // Reset scroll only on an explicit new leaf, not when moving the verse
  // anchor within a leaf or returning from a nested Study panel.
  const lastPage=useRef(null)
  useLayoutEffect(()=>{
    if(lastPage.current===pageIdentity)return
    const initial=lastPage.current===null
    lastPage.current=pageIdentity
    menuScroll.current=null
    if(leaf)setControls(false)
    const page=pageRef.current,sc=page?.closest('.scroll')
    if(!sc)return
    sc.scrollTo({top:0,behavior:'instant'})
    // Direct entry into a middle verse retains its exact position, rather
    // than silently jumping the visible reading to the beginning of the leaf.
    if(current&&leaf?.rows[0]?.id!==current.id){
      const selected=Array.from(page.querySelectorAll('[data-verse]')).find(el=>el.dataset.verse===current.id)
      if(selected)sc.scrollTop+=selected.getBoundingClientRect().top-sc.getBoundingClientRect().top-12
    }
    if(!initial)page.focus({preventScroll:true})
    // Animate only an explicit adjacent turn. Resizing, changing edition,
    // selecting an existing verse and opening/returning from a panel do not
    // animate or create a second copy of the Scripture.
    const turn=pendingTurn.current
    pendingTurn.current=null
    activeTurn.current?.cancel()
    activeTurn.current=null
    if(!initial&&turn&&turn.from!==pageIdentity&&turn.to===pageIdentity&&
      !matchMedia('(prefers-reduced-motion: reduce)').matches&&
      (s.bookAnimation==='slide'||s.bookAnimation==='turn')&&typeof page.animate==='function'){
      const sign=turn.direction
      const flip=s.bookAnimation==='turn'&&matchMedia('(forced-colors: none)').matches
      const start=flip?{transform:`perspective(1000px) rotateY(${sign*8}deg)`,opacity:.84,transformOrigin:sign===1?'left center':'right center'}:{transform:`translateX(${sign*13}px)`,opacity:.72}
      activeTurn.current=page.animate([start,{transform:'none',opacity:1}],{duration:flip?240:170,easing:'cubic-bezier(.18,.65,.32,1)'})
    }
  },[pageIdentity])
  useLayoutEffect(()=>{
    if(!current)return
    const page=pageRef.current,sc=page?.closest('.scroll')
    const selected=Array.from(page?.querySelectorAll('[data-verse]')||[]).find(el=>el.dataset.verse===current.id)
    if(!sc||!selected)return
    const viewport=sc.getBoundingClientRect(),rect=selected.getBoundingClientRect()
    if(rect.top<viewport.top||rect.top>=viewport.bottom)sc.scrollTop+=rect.top-viewport.top-12
  },[budget])
  useLayoutEffect(()=>{
    if(menuScroll.current===null)return
    const sc=pageRef.current?.closest('.scroll')
    if(!sc)return
    if(controls)sc.scrollTo({top:0,behavior:'instant'})
    else{sc.scrollTo({top:menuScroll.current,behavior:'instant'});menuScroll.current=null}
  },[controls])
  function toggleControls(){
    if(!leaf)return
    if(!controls)menuScroll.current=pageRef.current?.closest('.scroll')?.scrollTop??0
    setControls(value=>!value)
  }
  function anchor(row){
    if(!row?.[edition]||!exactBookVerse(db,bookCode,edition,row.id))return
    rememberBookVerse(row,edition)
    amend({bookAnchor:row.id})
  }
  function move(direction){
    const target=direction===1?leaves[leaf?index+1:0]:index>0?leaves[index-1]:null
    const to=target?.anchor||(direction===-1&&(index===0||intro)?'cover':null)
    if(!to)return
    pendingTurn.current={from:pageIdentity,to:edition+':'+to,direction}
    if(target)anchor(target.rows[0])
    else amend({bookAnchor:'cover'})
  }
  function keydown(e){
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target!==pageRef.current)return
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}
  }
  function cancelTouch(){touch.current=null;lastSwipe.current=Date.now()}
  // A second finger may land outside the article (e.g. over the header).
  // Capture document touchstart only while this Book panel is mounted.
  useLayoutEffect(()=>{
    const cancelMulti=e=>{if(e.touches.length!==1)cancelTouch()}
    document.addEventListener('touchstart',cancelMulti,{capture:true,passive:true})
    return ()=>document.removeEventListener('touchstart',cancelMulti,true)
  },[])
  function start(e){
    if(e.touches.length!==1||e.target.closest('button,a,input,select,textarea,[contenteditable],[role=button]')||window.getSelection()?.toString()){
      touch.current=null;return
    }
    const t=e.touches[0]
    touch.current={id:t.identifier,x:t.clientX,y:t.clientY,maxY:0}
  }
  function track(e){
    const a=touch.current,t=e.touches[0]
    if(!a)return
    if(e.touches.length!==1||t.identifier!==a.id){cancelTouch();return}
    a.maxY=Math.max(a.maxY,Math.abs(t.clientY-a.y))
  }
  function finish(e){
    const a=touch.current,b=e.changedTouches[0]
    touch.current=null
    if(!a||!b||e.touches.length||e.changedTouches.length!==1||b.identifier!==a.id||window.getSelection()?.toString())return
    const dx=a.x-b.clientX,dy=a.y-b.clientY
    if(Math.max(Math.abs(dx),Math.abs(dy),a.maxY)>30)lastSwipe.current=Date.now()
    const direction=chapterSwipeDirection(dx,dy,a.maxY)
    if(direction)move(direction)
  }
  function pageTap(e){
    if(!leaf||Date.now()-lastSwipe.current<350||e.defaultPrevented||e.target.closest('button,a,input,textarea,select')||window.getSelection()?.toString())return
    const rect=pageRef.current.getBoundingClientRect(),edge=Math.min(28,rect.width*.1)
    const x=e.clientX-rect.left
    if(x<edge)move(-1)
    else if(x>rect.width-edge)move(1)
    else if(e.target===pageRef.current||e.target.closest('.book-chapter-title,.book-scripture'))toggleControls()
  }
  const title=book?.name||'Book'
  const pageLabel=leaf?leaf.rows[0].ref+(leaf.rows.length>1?'–'+leaf.rows.at(-1).n:''):null
  const toolbarVisible=!leaf||controls
  const turns=<nav className="book-turns" aria-label="Turn book pages">
    <button className="pill" aria-label="Previous page" disabled={cover} onClick={()=>move(-1)}><ChevronLeft/><span>Previous</span></button>
    <div className="book-page-status" role="status">{cover?'Cover':intro?'Introduction':<><span>{current?.ref} · {edition.toUpperCase()}</span><small>Page {index+1} of {leaves.length}</small></>}</div>
    <button className="pill" aria-label="Next page" disabled={!leaves.length||index===leaves.length-1} onClick={()=>move(1)}><span>Next</span><ChevronRight/></button>
  </nav>
  return <Sheet title="Book reading" wide headerControl={leaf?<button className="icon book-controls-toggle" type="button" aria-label="Reading controls" aria-expanded={controls} aria-controls="book-controls" onClick={toggleControls}><SlidersHorizontal/></button>:null} footer={turns}>
    <section className="book-reader" aria-label={title+' book reading'}>
      <div className="book-controls-panel" id="book-controls" hidden={!toolbarVisible}><header className="book-reader-toolbar">
        <button className="pill" onClick={()=>open('picker',{pickBook:bookCode,pickEdition:edition,pickVerse:null,pickChapter:leaf?.chapter??1})}>Choose book or passage</button>
        <label>Bible edition<select value={edition} onChange={e=>amend({bookEdition:e.target.value,bookAnchor:'cover'})}>{Object.entries(versions).map(([id,label])=><option key={id} value={id}>{id.toUpperCase()} · {label}{!bookAvailable(book,id)?' (unavailable)':''}</option>)}</select></label>
        <button className="pill" onClick={()=>open('appearance')}>Reading appearance</button>
      </header>
      {leaf&&controls&&<div className="book-reader-context"><p className="small"><strong>Selected:</strong> {current?.ref} · {edition.toUpperCase()}</p><div className="actions"><button className="pill" onClick={()=>returnFromBook(current,edition,'verse')}>Read selected verse</button><button className="pill" onClick={()=>returnFromBook(current,edition,'chapter')}>Read selected chapter</button><button className="pill" onClick={()=>open('study',{verse:current.id,edition})}>Study selected verse</button></div><p className="small book-controls-help">Pages keep complete verses. Use arrows, swipe or tap the edges. Scroll if a long verse needs more space.</p></div>}
      </div>
      <article className={'book-leaf '+(cover?'book-cover':intro?'book-intro':'book-text-leaf')} ref={pageRef} tabIndex={0} onKeyDown={keydown} onTouchStart={start} onTouchMove={track} onTouchEnd={finish} onClick={pageTap} onTouchCancel={cancelTouch} aria-label={cover?title+' cover':intro?title+' introduction':pageLabel}>
        {cover?<><div className="book-cover-border"><span className="book-cover-kicker">Mappa Verbi · Scripture</span><BookOpen className="book-cover-emblem" aria-hidden="true"/><h3>{title}</h3><div className="book-cover-divider" aria-hidden="true"/><p>{versions[edition]}</p><span>{leaves.length?book.chapters.filter(c=>c.rows.some(r=>r[edition])).length+' chapters · '+leaves.length+' reading pages':'Not present in this edition'}</span></div>
            <div className="book-cover-actions">
              {leaves.length?<><button className="primary" onClick={()=>anchor(leaves[0].rows[0])}>Begin reading <ChevronRight/></button>{resume&&<button className="pill" onClick={()=>anchor(resume)}>Resume at {resume.ref}</button>}</>:<p role="status">This book is unavailable in {edition.toUpperCase()}. Choose another edition.</p>}
              {note&&<button className="pill" onClick={()=>amend({bookAnchor:'intro'})}>Optional introduction</button>}
              {!note&&<p className="small">No sourced introduction is available for this book yet.</p>}
            </div></>:intro?<><span className="overline">Optional pre-reading</span><h3>Before reading {title}</h3>{note?<><h4>Setting and literary context</h4><p>{note[0]}</p><h4>Catholic reading · one tradition</h4><p>{note[1]}</p><p className="small">Original editorial summaries, not Scripture. The Catholic perspective is identified, not presented as the only interpretation.</p><Source href={note[2]}>USCCB · book context</Source></>:<p>No sourced introduction is available for this book yet.</p>}{leaves.length>0&&<div className="actions"><button className="primary" onClick={()=>anchor(leaves[0].rows[0])}>Begin reading</button>{resume&&<button className="pill" onClick={()=>anchor(resume)}>Resume at {resume.ref}</button>}</div>}</>:<>
          <header className="book-chapter-title"><span className="overline">{edition.toUpperCase()} · Scripture</span><h3>{leaf.label}</h3></header>
          <div className="book-scripture" lang={edition==='vul'?'la':'en'}>
            {leaf.rows.map(r=><p className="book-verse" key={r.id} data-verse={r.id}><button className="book-verse-number" aria-label={'Select '+r.ref} aria-current={r.id===current?.id?'true':undefined} onClick={()=>anchor(r)}>{r.n}</button><span>{r[edition]}</span></p>)}
          </div>
        </>}
      </article>
      {leaf&&index===leaves.length-1&&<p className="book-page-guide small">End of book.</p>}
    </section>
  </Sheet>
}
