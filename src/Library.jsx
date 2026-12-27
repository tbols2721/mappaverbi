import { parallelsFor } from './parallel.js'
import { parseSpan } from './verseStudy.js'
import { Dropdown } from './Dropdown.jsx'
import { useDeferredValue, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { BookOpen, CalendarDays, Search, ScrollText, ChevronLeft, ChevronRight, LibraryBig, Bookmark, Check, ArrowLeft, Languages, Cross, BookMarked } from 'lucide-react'
import { Sheet, useApp, Source, Row, Refs, Choice, Toggle } from './ui.jsx'
import { versions, catholic, other, differences, editionFor } from './scripture.js'

const canon='https://www.vatican.va/content/catechism/en/part_one/section_one/chapter_two/article_3/iv_the_canon_of_scripture.html'
const readings='https://bible.usccb.org/daily-bible-reading'
const intro='https://bible.usccb.org/bible/psalms/0'
export const mass='https://bible.usccb.org/'
function Bible() {
  const {open,row,lang,db}=useApp()
  return <Sheet title="Sacred Scripture">
    <Row icon={BookMarked} title="Study this verse" sub={row.ref+' · History, Catholic interpretation and cross-references'} onClick={()=>open('study',{verse:row.id,edition:lang})}/>
    <Row icon={BookMarked} title="Guided studies" sub="Follow a question through Scripture, maps and Church history" onClick={()=>open('paths')}/>
    <Row icon={BookOpen} title={row.ref} sub={'Open '+db.chapters[row.ci].label+' · '+lang.toUpperCase()} onClick={()=>open('chapter')}/>
    <Row icon={LibraryBig} title="Choose a passage" sub="Browse books, chapters and verses" onClick={()=>open('picker')}/>
    <Row icon={Languages} title="Bible editions" sub={versions[lang]} onClick={()=>open('version')}/>
    <Row icon={Search} title="Search Scripture" sub="Look up a reference, word or phrase" onClick={()=>open('search')}/>
    <Row icon={CalendarDays} title="Today & reading plans" sub="Daily readings, guided study and progress" onClick={()=>open('today')}/>
    <Row icon={BookMarked} title="Catholic study paths" sub="Eucharist, Mary, the papacy and more" onClick={()=>open('topics')}/>
    <Row icon={ScrollText} title="The Catholic canon" sub="The 73 books and their numbering" onClick={()=>open('canon')}/>
  </Sheet>
}
function Canon() {
  const {open}=useApp()
  return <Sheet title="The Catholic canon">
    <p>The Church receives 46 books of the Old Testament and 27 of the New. The Catholic editions here follow the Vulgate tradition. The KJV and WEB editions here contain 66 books.</p>
    <h3>The deuterocanonical books</h3>
    <p>These seven books belong to the Catholic Old Testament. Read them in Douay–Rheims, the Clementine Vulgate or the CPDV.</p>
    <Refs ids={['Tob.1.1','Jdt.1.1','Wis.1.1','Sir.1.1','Bar.1.1','1Macc.1.1','2Macc.1.1']}/>
    <h3>Esther and Daniel</h3>
    <p>These Catholic editions also preserve the Greek additions, including Esther’s prayer, the song in the furnace, Susanna, and Bel and the dragon.</p>
    <Refs ids={['Esth.14.1','Dan.3.52','Dan.13.1','Dan.14.1']}/>
    <h3>Which Psalm?</h3>
    <p>Look for the shepherd in Psalm 22 here and Psalm 23 in many modern editions. The Greek and Latin tradition joins some psalms and divides others. Titles can also occupy a numbered verse. Compare suggests a nearby parallel and lets you adjust it.</p>
    <p>The book picker uses familiar English names. Tobias is Tobit, Ecclesiasticus is Sirach, and the Apocalypse is Revelation. The older four books of Kings correspond to 1–2 Samuel and 1–2 Kings.</p>
    <button className="primary" onClick={()=>open('picker')}>Browse Scripture</button>
    <div className="sources"><Source href={canon}>Catechism §§120–130</Source><Source href={intro}>USCCB · Psalms</Source><Source href="https://www.usccb.org/offices/new-american-bible/do-translations-matter">Translations and canon</Source></div>
  </Sheet>
}
function PassageHit({span}){
  const {open}=useApp()
  return <Row icon={BookMarked} title={'Study '+span.label+' · '+span.edition.toUpperCase()}
      sub={span.first[span.edition]} onClick={()=>openSpan(open,span)}/>
}
function openSpan(open,span){
  open('study',{verse:span.first.id,edition:span.edition,from:span.first.n,to:span.last.n})
}
function Picker() {
  const {db,row,go,lang,open}=useApp()
  const [book,pick]=useState(null), [chapter,setChapter]=useState(null), [q,query]=useState('')
  const hit=db.lookup(q),span=parseSpan(db,q,lang)
  const edition=v=>editionFor(v,lang)
  return <Sheet title={chapter?'Choose a verse':book?'Choose a chapter':'Choose a passage'}>
    {!book?<><input type="search" data-focus value={q} aria-label="Book or reference" placeholder="Book or reference, e.g. John 1:14" onChange={e=>query(e.target.value)}
      onKeyDown={e=>{if(e.key==='Enter'&&span)openSpan(open,span);else if(e.key==='Enter'&&hit)go(hit,edition(hit))}}/>
      {span?<PassageHit span={span}/>:hit?<Row icon={BookOpen} title={hit.ref+' · '+edition(hit).toUpperCase()} sub={hit[edition(hit)]} onClick={()=>go(hit,edition(hit))}/>:
      <>
        <div className="bar"><button className="link" onClick={()=>{pick(db.books[row.b]);setChapter(db.chapters[row.ci])}}>Jump within {db.chapters[row.ci].label}</button><button className="link" onClick={()=>open('version')}>{lang.toUpperCase()}</button></div>
        {!catholic(lang)&&<small>Books outside this edition open in Douay–Rheims.</small>}
        {['Old Testament','New Testament'].map((heading,i)=>{
          const list=db.books.filter((b,n)=>i===(n<46?0:1)&&[b.name,b.code].some(x=>x.toLowerCase().includes(q.trim().toLowerCase())))
          return list.length?<section key={i}><h3>{heading}</h3><div className="booklist">{list.map(b=>
            <Row key={b.code} title={b.name} sub={!b.chapters[0].rows[0][lang]?'DRC':null} onClick={()=>pick(b)}/>)}</div></section>:null
        })}
        {q && <button className="link" onClick={()=>open('search',{initial:q})}>Search all verses for “{q}”</button>}
      </>}
    </>:<>
      <div className="bar">
        <button className="link" onClick={()=>chapter?setChapter(null):pick(null)}><ArrowLeft size={18}/>{chapter?book.name:'All books'}</button>
        <strong>{chapter?.label || book.name}</strong>
      </div>
      <div className="mosaic">{chapter?chapter.rows.filter(v=>v[lang]||(!chapter.rows.some(x=>x[lang])&&v.drc)).map(v=>
        <button key={v.n} className={'number '+(v===row?'current':'')} onClick={()=>go(v,edition(v))}>{v.n}</button>):
        book.chapters.map(ch=><button key={ch.c} className={'number '+(ch.ci===row.ci?'current':'')} onClick={()=>setChapter(ch)}>{ch.c}</button>)}</div>
      {!(chapter||book.chapters[0]).rows.some(v=>v[lang])&&<p className="small">This passage opens in Douay–Rheims.</p>}
    </>}
  </Sheet>
}

function SearchPanel({initial='',exact=false}) {
  const {db,lang,go,open}=useApp()
  const [q,query]=useState(initial),[filter,scope]=useState('all'),[n,more]=useState(35)
  const [whole,setWhole]=useState(exact),[version,choose]=useState(lang)
  const phrase=useDeferredValue(q.trim())
  const ref=db.lookup(phrase),span=parseSpan(db,phrase,version)
  const found=useMemo(()=>ref?[ref]:parseSpan(db,phrase,version)?[]:db.search(phrase,version,filter,whole),[db,ref,phrase,version,filter,whole])
  return <Sheet title="Search Scripture">
    <input type="search" data-focus placeholder="John 3:16, John 3:14–21 or a phrase" aria-label="Search text or reference" value={q} onChange={e=>{query(e.target.value);more(35)}}
      onKeyDown={e=>{if(e.key==='Enter'&&phrase===q.trim()){if(span)openSpan(open,span);else if(ref)go(ref,editionFor(ref,version))}}}/>
    <div className="actions">
      <Dropdown label="Search edition" value={version} style={{flex:1}} change={v=>{choose(v);scope('all');more(35)}} items={Object.keys(versions).map(k=>({value:k,label:k.toUpperCase()}))}/>
      <Dropdown label="Limit search" value={filter} style={{flex:2}} change={v=>{scope(v);more(35)}} items={[
        {value:'all',label:'All books'},{value:'ot',label:'Old Testament'},{value:'nt',label:'New Testament'},
        ...db.books.filter(b=>b.chapters[0].rows[0][version]).map(b=>({value:b.code,label:b.name}))]}/>
    </div>
    <Toggle checked={whole} change={setWhole}>Match whole words</Toggle>
    {span?<PassageHit span={span}/>:phrase?<><small role="status">{found.length.toLocaleString()} {ref?'reference':found.length===1?'result':'results'}</small>
      {!found.length&&<p className="small">Try a shorter phrase or a different edition. Check the book and verse numbers.</p>}
      {ref&&!ref[version]&&<p className="small">No separate verse at this number in {version.toUpperCase()}. Showing {versions[editionFor(ref,version)]}. Verse divisions can differ.</p>}
      {found.slice(0,n).map(v=>{
        const target=editionFor(v,version)
        return <div className="search-study" key={v.id}><Row title={v.ref+' · '+target.toUpperCase()} sub={v[target]} onClick={()=>go(v,target)}/>
          <button className="link" aria-label={'Study '+v.ref} onClick={()=>open('study',{verse:v.id,edition:target})}><BookMarked size={16}/>Study</button></div>
      })}
      {found.length>n&&<button className="link" onClick={()=>more(n+35)}>Show more</button>}</>:
    <><h3>Try a passage</h3><Refs ids={['John.1.14','Luke.1.28','Matt.16.18','2Macc.12.46']}/><p className="small">Search is local. For Latin, “caelum” also finds “cælum”.</p></>}
  </Sheet>
}
function Version() {
  const {lang,db,row,go,open}=useApp()
  return <Sheet title="Bible editions">
    {[true,false].map(c=><section key={String(c)}>
      <h3>{c?'Catholic canon · 73 books':'Other editions · 66 books'}</h3>
      {Object.entries(versions).filter(([k])=>catholic(k)===c).map(([k,name])=>{
        const target=db.parallel(row,lang,k)
        return <Row key={k} title={name} active={k===lang} sub={k.toUpperCase()+' · '+(k==='vul'?'Latin':'English')+' · '+(target?.ref || 'Opens at Genesis 1:1 — passage unavailable')}
          end={k===lang?<Check/>:null} onClick={()=>go(target||db.rows[0],k)}/>
      })}</section>)}
    <p className="small">Book and verse divisions vary. Read the full chapter when comparing. These texts are for personal study. The CPDV is a private translation. No Church approval is claimed for this app.</p>
    <div className="actions"><button className="pill" onClick={()=>open('canon')}>Canon & numbering</button><Source href="https://bible.usccb.org/bible">NABRE online</Source></div>
    <div className="sources"><Source href="https://www.usccb.org/offices/new-american-bible/approved-translations-bible">USCCB editions</Source><Source href="./NOTICES.txt">Text credits</Source></div>
  </Sheet>
}
function AllReadings({row,lang,diff,highlight}){
  const {db,open,go}=useApp()
  const readings=parallelsFor(db,row,lang,diff)
  const base=readings.find(r=>r.base)
  const missing=readings.filter(r=>!r.verse?.[r.lang])
  return <section className="all-readings">
    {base?.verse&&<Toggle checked={diff} change={highlight}>Highlight English differences from {base.lang.toUpperCase()}</Toggle>}
    {readings.filter(r=>r.verse?.[r.lang]).map(({lang:k,verse:v,tokens})=>
      <article key={k} data-version={k}>
        <div><span className="overline">{k.toUpperCase()} · {v.ref}</span>
          <h4>{versions[k]}</h4>
          <p className="quote" lang={k==='vul'?'la':'en'}>{tokens?tokens.map((t,i)=>t.changed?<mark key={i}>{t.text}</mark>:t.text):v[k]}</p>
        </div>
        <div className="actions">
          <button className="pill" aria-label={'Study '+v.ref+' · '+k.toUpperCase()} onClick={()=>open('study',{verse:v.id,edition:k})}>Study</button>
          <button className="link" onClick={()=>go(v,k)}>Read in {k.toUpperCase()}</button>
        </div>
      </article>)}
    {missing.length>0&&<p className="small">No separate parallel here in {missing.map(r=>r.lang.toUpperCase()).join(' or ')}. Canon and verse divisions vary by edition.</p>}
    <p className="small">Numbers follow each edition. Check the chapter when verses divide differently. Highlights compare individual English words, ignoring punctuation.</p>
  </section>
}
function Compare({start,edition,all=false}) {
  const {db,row:current,lang:chosen,go,open}=useApp()
  const row=start?db.get(start):current,lang=edition||chosen
  const [target,choose]=useState(all?'all':other(lang)), [offset,shift]=useState(null)
  const [diff,highlight]=useState(false)
  const right=target==='all'?null:offset||db.parallel(row,lang,target)
  const texts=right&&diff?differences(row[lang],right[target]):null
  return <Sheet title="Compare editions" wide>
    <Choice label="Compare with" value={target} options={{...Object.fromEntries(Object.keys(versions).filter(k=>k!==lang).map(k=>[k,k.toUpperCase()])),all:'All editions'}}
      change={k=>{choose(k);shift(null)}}/>
    {target==='all'?<AllReadings row={row} lang={lang} diff={diff} highlight={highlight}/>:<>
    <div className="split">{[row,right].map((v,i)=>{
      const k=i?target:lang
      return <section key={k}><small>{versions[k]}</small>
        {v?<><h3>{v.ref}</h3><p className="quote" lang={k==='vul'?'la':'en'}>{texts?texts[i].map((t,j)=>t.changed?<mark key={j}>{t.text}</mark>:t.text):v[k]}</p>
        <button className="link" onClick={()=>open('study',{verse:v.id,edition:k})}>Study {v.ref} · {k.toUpperCase()}</button>
        {i===1&&<div className="actions">
          {[-1,1].map(d=><button className="pill" key={d} aria-label={d<0?'Earlier parallel':'Later parallel'} disabled={!db.step(v,k,d)} onClick={()=>shift(db.step(v,k,d))}>{d<0?<ChevronLeft/>:<ChevronRight/>}</button>)}
          <button className="primary" onClick={()=>go(v,k)}>Read in {k.toUpperCase()}</button></div>}</>:
        <p className="alert">This edition has no separate text at this reference. Check its book list and surrounding verses.</p>}
      </section>})}</div>
    {right&&lang!=='vul'&&target!=='vul'&&<Toggle checked={diff} change={highlight}>Highlight wording differences</Toggle>}
    <small>References follow each edition. Numbering and verse divisions vary. Use the arrows to adjust the second passage.</small></>}
    <div className="actions"><button className="link" onClick={()=>open('canon')}>How numbering works</button></div>
  </Sheet>
}
function Chapter({start,edition}) {
  const {db,go,s,row,lang,update,open}=useApp()
  const selected=start?db.get(start):row,k=edition||lang
  const [ci,jump]=useState(selected.ci), chapter=db.chapters[ci]
  const focus=useRef(null)
  const done=s.completed.includes(ci)
  function nearby(d) {
    let i=ci+d
    while (db.chapters[i]&&!db.chapters[i].rows.some(v=>v[k])) i+=d
    return db.chapters[i]?.ci
  }
  useLayoutEffect(()=>{
    const id=requestAnimationFrame(()=>focus.current?.scrollIntoView({block:'center'}))
    return ()=>cancelAnimationFrame(id)
  },[ci])
  const lines=chapter.rows.filter(v=>v[k])
  return <Sheet title={chapter.label+' · '+k.toUpperCase()}>
    <button className="pill" onClick={()=>open('study',{verse:(ci===selected.ci?selected:lines[0]).id,edition:k,from:lines[0].n,to:lines.at(-1).n})}><BookMarked/>Study this chapter</button>
    {lines.map((v,i)=>{
      const current=v===selected
      return <div className="chapter-verse" key={v.id}><button ref={current||(!i&&ci!==selected.ci)?focus:null} key={v.id} lang={k==='vul'?'la':'en'} className={'line '+(current?'current':'')} style={{fontSize:23*s.size}} onClick={()=>go(v,k)}><sup>{v.n}</sup>{v[k]}</button>
        <button className="icon study-line" aria-label={'Study '+v.ref} title="Study verse" onClick={()=>open('study',{verse:v.id,edition:k})}><BookMarked size={17}/><span>Study</span></button></div>
    })}
    <div className="bar pin"><button className="icon" aria-label="Previous chapter" disabled={nearby(-1)==null} onClick={()=>jump(nearby(-1))}><ChevronLeft/></button>
    <button className={done?'pill':'primary'} onClick={()=>update({completed:done?s.completed.filter(i=>i!==ci):[...s.completed,ci]})}>
      {done&&<Check/>}{done?'Read · Undo':'Mark chapter read'}</button>
    <button className="icon" aria-label="Next chapter" disabled={nearby(1)==null} onClick={()=>jump(nearby(1))}><ChevronRight/></button></div>
  </Sheet>
}
export const libraryPanels={bible:Bible,picker:Picker,search:SearchPanel,version:Version,compare:Compare,chapter:Chapter,canon:Canon}
