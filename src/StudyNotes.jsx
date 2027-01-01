import {AnnotatedVerse} from './AnnotatedVerse.jsx'
import { Chart } from './Atlas.jsx'
import { useState } from 'react'
import { BookOpen, ChevronRight, Search } from 'lucide-react'
import { useApp, Source, Row } from './ui.jsx'
import { editionFor } from './scripture.js'
import { parseSpan } from './verseStudy.js'

export const haySource='https://github.com/cmahte/ENG-B-Haydock1883-pd-PSFM/tree/0332c84aedf35638a0d87b0185cc01eb14a65492'
const challonerSource='https://www.gutenberg.org/ebooks/8300'

export function JumpTo({edition}){
  const {db,amend}=useApp()
  const [input,edit]=useState('')
  const range=parseSpan(db,input,edition)
  const first=range?.first||db.lookup(input)
  const target=first&&editionFor(first,edition)
  return <form className="study-jump" onSubmit={e=>{
    e.preventDefault()
    if(first)amend({verse:first.id,edition:range?.edition||target,from:range?.first.n,to:range?.last.n,view:'guide'})
  }}>
    <input autoFocus type="search" aria-label="Verse or passage" placeholder="John 3:16 or John 3:14–21" value={input} onChange={e=>edit(e.target.value)}/>
    <button className="primary" disabled={!first}><Search/>Go</button>
    {input&&<small>{first?(range?.label||first.ref)+' · '+(range?.edition||target).toUpperCase():'Enter a verse or a range within one chapter.'}</small>}
  </form>
}

function Annotation({text}){
  const [expanded,show]=useState(false)
  const parts=text.split(/\s+---\s+/g)
  const limit=parts[0].slice(0,510).match(/^.*[.!?](?=\s|$)/)?.[0]||parts[0].slice(0,395).replace(/\s+\S*$/,'')+'…'
  const short=parts[0].length>520?limit:parts[0]
  return <div className="historic-extract">
    {(expanded?parts:[short]).map((p,i)=><p key={i}>{p}</p>)}
    {text!==short&&<button className="link" aria-expanded={expanded} onClick={()=>show(!expanded)}>{expanded?'Show less':'Read the full note'}</button>}
  </div>
}
export function Historical({notes,point,hay}){
  if(!notes.challoner.length&&!notes.haydock.length)return null
  return <section className="historical">
    <span className="overline">Historical Catholic commentary · {point.traditional.ref}</span>
    {notes.challoner.map((text,i)=><section key={'c'+i}><h4>Challoner’s note</h4>
      <Annotation text={text}/><Source href={challonerSource}>Douay–Rheims · Challoner revision</Source></section>)}
    {notes.haydock.map((text,i)=><section key={'h'+i}><h4>Haydock’s commentary</h4>
      <Annotation text={text}/><Source href={hay||haySource}>Haydock · 1883 edition</Source></section>)}
    <small className="small">These historical notes preserve older vocabulary, debates and opinions. Read them alongside current Church teaching and scholarship.</small>
  </section>
}
export function LanguageSource(){
  return <small className="study-credit">
    Adapted excerpts for language study. The original work by unfoldingWord is available from{' '}
    <Source href="https://www.unfoldingword.org/utn">unfoldingword.org/utn</Source>.{' '}
    <Source href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</Source>
  </small>
}
export function LanguageNotes({notes,point}){
  if(!notes.phrases.length)return null
  return <section className="translation-notes">
    <span className="overline">Words and images · {point.modern.ref}</span>
    {notes.phrases.map(([phrase,explanation,key,kind])=><div key={key}>
      {phrase&&<bdi dir="auto" className="original">{phrase}</bdi>}
      <p>{kind==='gloss'?<>One possible rendering of this phrase is “{explanation}”</>:explanation}</p>
    </div>)}
    <small>These translation notes use a different English text and may phrase the verse differently. They are separate from Catholic teaching.</small>
    <LanguageSource/>
  </section>
}
export function EditionReading({v,version}){
  const {db,open}=useApp()
  const choices=['cpdv','web','drc','kjv','vul'].filter(k=>k!==version)
    .map(k=>[k,db.parallel(v,version,k)]).filter(([k,r])=>r?.[k])
  if(!choices.length)return null
  const [k,verse]=choices[0]
  return <section>
    <span className="overline">Another translation · {k.toUpperCase()}</span>
    <p className="quote" lang={k==='vul'?'la':'en'}><AnnotatedVerse verseId={verse.id} edition={k} text={verse[k]} enabled/></p>
    <button className="link" onClick={()=>open('compare',{start:v.id,edition:version})}>Compare editions <ChevronRight size={16}/></button>
  </section>
}
export function Comparison({entry}){
  const {db,open}=useApp()
  const other=db.get(entry[1])
  return <section className="companion">
    <span className="overline">Why these verses belong together</span>
    <h4>{other.ref}</h4><p>{entry[2]}</p>
    <Row icon={BookOpen} title={'Study '+other.ref} sub={other.drc} onClick={()=>open('study',{verse:other.id,edition:'drc'})}/>
  </section>
}
export function InContext({v,version,passage,choose,full=false}){
  const {open,db}=useApp()
  const before=db.step(v,version,-1),after=db.step(v,version,1)
  const chapter=db.chapters[v.ci]
  // Keep long selections usable on a small screen. The full passage remains available in Context.
  const sample=passage.lines.length>8&&!full?passage.lines.filter(x=>Math.abs(x.n-v.n)<=2):passage.lines
  return <section className="context-lines">
    <span className="overline">{passage.range?'Selected passage':'Surrounding verses'}</span>
    <h3>{passage.label}</h3>
    {before?.ci!==v.ci&&before?.b===v.b&&<button className="link" onClick={()=>choose(before)}>From {before.ref}</button>}
    <div className={full?'long-lines':''}>
      {sample.map(x=><div key={x.id} className="context-line" aria-current={x===v?'true':undefined}>
        <button className="verse-number-control" aria-label={'Study '+x.ref} onClick={()=>choose(x)}>{x.n}</button><span lang={version==='vul'?'la':'en'}><AnnotatedVerse verseId={x.id} edition={version} text={x[version]} enabled={Math.abs(x.n-v.n)<=3}/></span></div>)}
    </div>
    {after?.ci!==v.ci&&after?.b===v.b&&<button className="link" onClick={()=>choose(after)}>Continue to {after.ref}</button>}
    <div className="bar">
      {!full&&<button className="link" onClick={()=>choose(v,'context')}>See the passage in full</button>}
      <button className="pill" onClick={()=>open('chapter',{start:v.id,edition:version})}><BookOpen/>{'Read '+chapter.label}</button>
    </div>
  </section>
}

export function HistoricalMap({map,mapPlace}){
  const {open,db,amend}=useApp()
  const names=map.pins.map(p=>p[0])
  const name=names.includes(mapPlace)?mapPlace:names[0]
  const choose=place=>amend({mapPlace:place})
  const [,ref,note]=map.pins.find(p=>p[0]===name)
  return <section className="history-map">
    <span className="overline">Biblical geography</span>
    <h4>{map.title}</h4>
    <Chart names={names} select={choose} active={name}/>
    <div className="place-options" role="group" aria-label="Bible map places">
      {names.map(n=><button key={n} aria-pressed={name===n} onClick={()=>choose(n)}>{n}</button>)}
    </div>
    <div aria-live="polite">
      <p>{note}</p>
      <button className="link" onClick={()=>open('study',{verse:ref,edition:'drc'})}>Study {db.get(ref).ref}<ChevronRight size={14}/></button>
    </div>
    <button className="link" onClick={()=>open('atlas',{place:name})}>Expand interactive map<ChevronRight size={14}/></button>
    <small className="small">Approximate locations of related passages. A pin can show a region or a traditional site.</small>
  </section>
}
