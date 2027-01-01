import {useLayoutEffect,useMemo,useRef} from 'react'
import {BookOpen,ChevronLeft,ChevronRight} from 'lucide-react'
import {Sheet,Source,useApp} from './ui.jsx'
import {versions} from './scripture.js'
import bookNotes from './bookNotes.js'
import {bookAvailable,bookLeaves,bookPositionKey,exactBookVerse,leafIndex} from './bookReading.js'
import './book-reader.css'

export default function BookReader({bookCode,bookEdition,bookAnchor='cover'}){
  const {db,s,lang,open,go,amend,rememberBookVerse}=useApp()
  const book=db.books.find(b=>b.code===bookCode)
  const edition=Object.hasOwn(versions,bookEdition)?bookEdition:lang
  const leaves=useMemo(()=>bookLeaves(book,edition),[book,edition])
  const index=leafIndex(leaves,bookAnchor),leaf=leaves[index]
  const cover=bookAnchor==='cover'||(!leaf&&bookAnchor!=='intro')
  const intro=!cover&&!leaf
  const note=bookNotes[bookCode]
  const current=leaf&&exactBookVerse(db,bookCode,edition,bookAnchor)
  const resume=book&&exactBookVerse(db,bookCode,edition,s.bookPositions?.[bookPositionKey(bookCode,edition)])
  useLayoutEffect(()=>{if(current&&(s.id!==current.id||s.lang!==edition||s.bookPositions?.[bookPositionKey(bookCode,edition)]!==current.id))rememberBookVerse(current,edition)},[current,edition,bookCode,s.id,s.lang,s.bookPositions,rememberBookVerse])
  const pageRef=useRef(null),touch=useRef(null)
  const pageIdentity=leaf?.anchor||(intro?'intro':'cover')
  // Reset scroll only on an explicit new leaf, not when moving the verse
  // anchor within a leaf or returning from a nested Study panel.
  const lastPage=useRef(pageIdentity)
  useLayoutEffect(()=>{if(lastPage.current!==pageIdentity){lastPage.current=pageIdentity;pageRef.current?.closest('.scroll')?.scrollTo({top:0,behavior:'instant'});pageRef.current?.focus({preventScroll:true})}},[pageIdentity])
  function anchor(row){
    if(!row?.[edition]||!exactBookVerse(db,bookCode,edition,row.id))return
    rememberBookVerse(row,edition)
    amend({bookAnchor:row.id})
  }
  function move(direction){
    if(direction===1){if(!leaf){if(leaves[0])anchor(leaves[0].rows[0])}else if(leaves[index+1])anchor(leaves[index+1].rows[0])}
    else if(index>0)anchor(leaves[index-1].rows[0])
    else if(index===0||intro)amend({bookAnchor:'cover'})
  }
  function keydown(e){
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target!==pageRef.current)return
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}
  }
  function start(e){
    touch.current=e.touches.length===1&&!e.target.closest('button,a,input,select,textarea,[contenteditable]')?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null
  }
  function finish(e){
    const a=touch.current,b=e.changedTouches[0];touch.current=null
    if(!a||!b||window.getSelection()?.toString())return
    const dx=a.x-b.clientX,dy=a.y-b.clientY
    if(Math.abs(dx)>80&&Math.abs(dx)>Math.abs(dy)*1.7)move(dx>0?1:-1)
  }
  const title=book?.name||'Book'
  const pageLabel=leaf?leaf.rows[0].ref+(leaf.rows.length>1?'–'+leaf.rows.at(-1).n:''):null
  return <Sheet title="Book reading" wide>
    <section className="book-reader" aria-label={title+' book reading'}>
      <header className="book-reader-toolbar">
        <button className="pill" onClick={()=>open('picker',{pickBook:bookCode,pickEdition:edition,pickVerse:null,pickChapter:leaf?.chapter??1})}>Choose book or passage</button>
        <label>Bible edition<select value={edition} onChange={e=>amend({bookEdition:e.target.value,bookAnchor:'cover'})}>{Object.entries(versions).map(([id,label])=><option key={id} value={id}>{id.toUpperCase()} · {label}{!bookAvailable(book,id)?' (unavailable)':''}</option>)}</select></label>
        <button className="pill" onClick={()=>open('appearance')}>Reading appearance</button>
      </header>
      <article className={'book-leaf '+(cover?'book-cover':intro?'book-intro':'book-text-leaf')} ref={pageRef} tabIndex={0} onKeyDown={keydown} onTouchStart={start} onTouchEnd={finish} onTouchCancel={()=>{touch.current=null}} aria-label={cover?title+' cover':intro?title+' introduction':pageLabel}>
        {cover?<><div className="book-cover-border"><span className="book-cover-kicker">Mappa Verbi · Scripture</span><BookOpen className="book-cover-emblem" aria-hidden="true"/><h3>{title}</h3><div className="book-cover-divider" aria-hidden="true"/><p>{versions[edition]}</p><span>{leaves.length?book.chapters.filter(c=>c.rows.some(r=>r[edition])).length+' chapters · '+leaves.length+' reading pages':'Not present in this edition'}</span></div>
            <div className="book-cover-actions">
              {leaves.length?<><button className="primary" onClick={()=>anchor(leaves[0].rows[0])}>Begin reading <ChevronRight/></button>{resume&&<button className="pill" onClick={()=>anchor(resume)}>Resume at {resume.ref}</button>}</>:<p role="status">This book is unavailable in {edition.toUpperCase()}. Choose another edition.</p>}
              {note&&<button className="pill" onClick={()=>amend({bookAnchor:'intro'})}>Optional introduction</button>}
              {!note&&<p className="small">No sourced introduction is available for this book yet.</p>}
            </div></>:intro?<><span className="overline">Optional pre-reading</span><h3>Before reading {title}</h3>{note?<><h4>Setting and literary context</h4><p>{note[0]}</p><h4>Catholic reading · one tradition</h4><p>{note[1]}</p><p className="small">Original editorial summaries, not Scripture. The Catholic perspective is identified, not presented as the only interpretation.</p><Source href={note[2]}>USCCB · book context</Source></>:<p>No sourced introduction is available for this book yet.</p>}{leaves.length>0&&<div className="actions"><button className="primary" onClick={()=>anchor(leaves[0].rows[0])}>Begin reading</button>{resume&&<button className="pill" onClick={()=>anchor(resume)}>Resume at {resume.ref}</button>}</div>}</>:<>
          <header className="book-chapter-title"><span className="overline">{edition.toUpperCase()} · {title}</span><h3>{leaf.label}</h3><p className="small">Page {index+1} of {leaves.length} · Verses {leaf.rows[0].n}–{leaf.rows.at(-1).n}</p></header>
          <div className="book-scripture" lang={edition==='vul'?'la':'en'}>
            {leaf.rows.map(r=><p className="book-verse" key={r.id} data-verse={r.id}><button className="book-verse-number" aria-label={'Select '+r.ref} aria-current={r.id===current?.id?'true':undefined} onClick={()=>anchor(r)}>{r.n}</button><span>{r[edition]}</span></p>)}
          </div>
        </>}
      </article>
      {leaf&&<div className="book-reader-context"><p className="small"><strong>Selected:</strong> {current?.ref} · {edition.toUpperCase()}</p><div className="actions"><button className="pill" onClick={()=>go(current,edition)}>Read selected verse</button><button className="pill" onClick={()=>open('study',{verse:current.id,edition})}>Study selected verse</button></div></div>}
      <nav className="book-turns" aria-label="Turn book pages">
        <button className="pill" disabled={cover} onClick={()=>move(-1)}><ChevronLeft/>Previous page</button>
        <div className="book-page-status" role="status">{cover?'Cover':intro?'Introduction':'Page '+(index+1)+' of '+leaves.length}</div>
        <button className="pill" disabled={!leaves.length||index===leaves.length-1} onClick={()=>move(1)}>Next page<ChevronRight/></button>
      </nav>
      {leaf&&<p className="book-page-guide small">{pageLabel} · Logical reading leaves keep complete verses. Scroll for all text, swipe horizontally or use the page buttons. Focus the leaf for Left/Right arrows. {index===leaves.length-1?'End of book.':''}</p>}
    </section>
  </Sheet>
}
