import { shareAddress, copyText } from './mobile.js'
import {useState,useLayoutEffect,useRef} from 'react'
import {BookOpen, ChevronRight, ChevronLeft, Check, Compass, Copy, MapPin, Layers, Bird, KeyRound, Waves, Wheat, Sprout, Sun, Scroll, Flower2, NotebookPen} from 'lucide-react'
import {useApp, Sheet, Source} from './ui.jsx'
import {Chart} from './Atlas.jsx'
import {courses,courseById,pathsFor} from './guidedStudies.js'
import {places} from './places.js'

const symbols={food:Bird,peter:KeyRound,eucharist:Wheat,shepherd:Sprout,baptism:Waves,departed:Sun,leo:Scroll,mary:Flower2}
function Badge({id}){
  const Icon=symbols[id]||Compass
  return <span className="study-badge"><Icon aria-hidden="true"/></span>
}
function courseStep(s,p){
  const i=s.paths?.[p.id]?.done?0:s.paths?.[p.id]?.step
  return Number.isInteger(i)&&i>=0&&i<=p.steps.length?i:0
}
export function RelatedPaths({verse,compact=false}){
  const {s,open}=useApp()
  const items=pathsFor(verse)
  if(!items.length)return null
  if(compact){
    const p=items[0]
    return <button className="reader-path" onClick={()=>open('paths',{course:p.id,step:courseStep(s,p)})}>
      <Compass size={17}/>{p.title}<ChevronRight size={16}/></button>
  }
  return <section className="path-invite">
    {items.map(p=><button className="study-trail" key={p.id} onClick={()=>open('paths',{course:p.id,step:courseStep(s,p)})}>
      <Badge id={p.id}/><span><span className="overline">Guided study · {p.steps.length} readings</span>
      <strong>{p.title}</strong></span><ChevronRight size={18}/></button>)}
  </section>
}
function Directory(){
  const {s,open,db}=useApp()
  const [filter,change]=useState('')
  const results=courses.filter(p=>[p.title,p.topic,p.summary,...p.steps.flatMap(x=>[db.get(x.verse).ref,x.title,x.place,x.period,x.body])].join(' ').toLowerCase().includes(filter.trim().toLowerCase()))
  return <Sheet title="Guided studies" wide>
    <div className="path-head">
      <span className="overline">Scripture · History · Tradition</span>
      <h3>Follow a question through Scripture</h3>
      <p>Read each passage, explore the places on the map and test your understanding. Your place is saved on this device.</p>
    </div>
    <button className="study-trail along-invite" onClick={()=>open('studyAlong',{episode:1})}>
      <Badge id="chosen"/><span><span className="overline">Independent companion · Six seasons and specials</span><strong>The Chosen Study Along</strong><span className="path-description">Scripture, historical context and prayer research</span></span><ChevronRight size={18}/></button>
    <button className="study-trail along-invite" onClick={()=>open('studyAlong',{section:'prayers'})}>
      <Badge id="prayers"/><span><span className="overline">Historical and Scripture research</span><strong>Prayer library</strong><span className="path-description">Dated prayer traditions, Scripture and evidence limits</span></span><ChevronRight size={18}/></button>
    <button className="study-trail" onClick={()=>open('historicalEvidence')}>
      <Badge id="history"/><span><span className="overline">Independent historical catalogue</span><strong>Historical evidence</strong><span className="path-description">Ancient witnesses, manuscripts, archaeology and what each establishes</span></span><ChevronRight size={18}/></button>
    <input type="search" aria-label="Search guided studies" placeholder="Search by topic, Scripture or place" value={filter} onChange={e=>change(e.target.value)}/>
    <div className="path-catalog">
      {results.map(p=>{
        const pos=courseStep(s,p), state=s.paths?.[p.id]
        return <button key={p.id} className="path-card" onClick={()=>open('paths',{course:p.id,step:state?.done?0:pos})}>
          <Badge id={p.id}/><span>
            <span className="overline">{p.topic}</span>
            <strong>{p.title}</strong>
            <span className="path-description">{p.summary}</span>
            <span className="path-indicator">{state?.done?<><Check size={16}/>Completed · Review</>:!pos?p.steps.length+' readings':pos===p.steps.length?'Continue to review':'Continue at reading '+(pos+1)+' of '+p.steps.length}<ChevronRight size={15}/></span>
          </span>
        </button>
      })}
    </div>
    {!results.length&&<p>No matching study. <button className="link" onClick={()=>change('')}>See all studies</button></p>}
  </Sheet>
}
function Question({p,done,complete,restart}){
  const [choice,answer]=useState(null)
  const [q,answers,right,explain]=p.quiz
  const {open}=useApp()
  return <section className="path-question">
    <div><span className="overline">Catholic interpretation</span>
    <h3>{p.title}</h3><p>{p.conclusion}</p>
    <Source href={p.source[1]}>{p.source[0]}</Source>
    <div className="actions"><button className="pill" onClick={()=>open(p.further[1],p.further[2])}>{p.further[0]}<ChevronRight/></button></div></div>
    <div>
      <span className="overline">Check your understanding</span>
      <h4>{q}</h4>
      {answers.map((a,k)=><button key={a} className="answer-option" aria-pressed={choice===k}
        onClick={()=>{answer(k);if(k===right)complete()}}><span>{String.fromCharCode(65+k)}</span>{a}</button>)}
      <div aria-live="polite">
      {choice===right?<p className="alert"><strong>Correct. Study complete.</strong> {explain}</p>:
       choice!=null?<p className="alert">Look again at the evidence. {explain} Try another answer.</p>:
       done?<p className="small">Completed on this device. You can review the question again.</p>:null}
      </div>
      <button className="link" onClick={restart}>Review from the beginning</button>
    </div>
  </section>
}
function Reading({p,step,move}){
  const {db,open}=useApp()
  const item=p.steps[step],v=db.get(item.verse)
  const names=[...new Set(p.steps.map(x=>x.place))]
  const [active,select]=useState(item.place)
  const readings=p.steps.map((x,i)=>[x,i]).filter(([x])=>x.place===active)
  const {from,to}=item
  return <div className="path-spread">
    <section>
      <span className="overline">{item.period}</span>
      <h3>{item.title}</h3>
      <div className="path-verse">
        <span>{v.ref} · Douay–Rheims</span>
        <p className="quote">{v.drc}</p>
      </div>
      <p>{item.body}</p>
      <Source href={item.source[1]}>{item.source[0]}</Source>
      <div className="actions">
        <button className="pill" onClick={()=>open('study',{verse:v.id,edition:'drc',from,to})}><BookOpen/>Study {v.ref}</button>
        <button className="pill" onClick={()=>open('compare',{start:v.id,edition:'drc',all:true})}><Layers/>All editions</button>
        <button className="pill" onClick={()=>open('note',{start:v.id,edition:'drc'})}><NotebookPen/>Note</button>
      </div>
      <details className="path-passage">
        <summary>Read {db.chapters[v.ci].label}:{from}–{to}</summary>
        {db.chapters[v.ci].rows.slice(from-1,to).filter(x=>x.drc).map(x=>
           <button className={'line '+(v===x?'current':'')} key={x.id}
             onClick={()=>open('study',{verse:x.id,edition:'drc',from,to})}><sup>{x.n}</sup>{x.drc}</button>)}
      </details>
      {p.id==='leo'&&step===2&&<button className="link path-extra" onClick={()=>open('lesson',{index:3})}>Read the Tome, section IV<ChevronRight size={15}/></button>}
      {p.id==='mary'&&step===4&&<button className="link path-extra" onClick={()=>open('church',{group:'councils',subject:'ephesus'})}>Read about the council<ChevronRight size={15}/></button>}
    </section>
    <aside>
      <span className="overline">Places in this study</span>
      <Chart names={names} active={active} select={select}/>
      <div role="group" className="place-options" aria-label="Explore study places">
        {names.map(place=><button key={place} aria-pressed={place===active} onClick={()=>select(place)}>{place}</button>)}
      </div>
      <div className="place-legend" aria-live="polite">
        <h4><MapPin size={19}/>{active}</h4>
        <p>{active===item.place?item.context:places[active][2]}</p>
        {readings.filter(([,i])=>i!==step).map(([x,i])=><button key={i} className="link" onClick={()=>move(i)}>Reading {i+1} · {x.title}<ChevronRight size={15}/></button>)}
      </div>
      <small>Approximate locations across periods. Select a pin or place name to explore.</small>
      <div><button className="link" onClick={()=>open('atlas',{place:active})}>Open in atlas<ChevronRight size={15}/></button></div>
    </aside>
  </div>
}
function Guided({p,step}){
  const {update,amend,s,stack,back}=useApp()
  const top=useRef()
  const [copied,show]=useState('')
  const n=p.steps.length,done=s.paths?.[p.id]?.done
  useLayoutEffect(()=>{
    top.current.parentElement.scrollTop=0
    show('')
    update(old=>{
      const stored=old.paths?.[p.id]
      if(stored?.step===step)return old
      return {...old,paths:{...old.paths,[p.id]:{step,done:stored?.done===true}}}
    })
  },[p,step,update])
  function move(i,correct=false){
    if(i<0||i>n)return
    if(correct)update(old=>({paths:{...old.paths,[p.id]:{step:i,done:true}}}))
    amend({step:i})
  }
  function browse(){
    if(stack.at(-2)?.name==='paths'&&!stack.at(-2)?.course)return back()
    amend({course:undefined,step:undefined})
  }
  return <Sheet title="Guided study" wide>
    <div ref={top} className="guided">
      <div className="path-tools">
        <button className="link" onClick={browse}><Compass size={16}/>All studies</button>
        <button className="link" onClick={async()=>{try{await copyText(shareAddress());show('Copied')}catch{show('Use the address bar')}}}><Copy size={15}/>{copied||'Copy link'}</button>
      </div>
      <div className="path-title"><Badge id={p.id}/><div>
        <span className="overline">{p.topic} · {step===n?'Review':'Reading '+(step+1)+' of '+n}</span>
        <h3>{p.title}</h3>
      </div></div>
      <div className="path-steps" role="group" aria-label="Guided study readings">
        {[...p.steps.map(s=>s.title),'Review'].map((title,i)=>
          <button key={i} title={title} aria-label={i===n?'Review study':'Reading '+(i+1)+' · '+title}
           aria-current={i===step?'step':undefined} onClick={()=>move(i)}>{i<n?i+1:<Check size={19}/>}</button>)}
      </div>
      {step<n?<Reading key={step} p={p} step={step} move={move}/>:<Question p={p} done={done} complete={()=>move(n,true)} restart={()=>move(0)}/>}
      <div className="bar pin path-actions">
        <button className="pill" disabled={!step} onClick={()=>move(step-1)}><ChevronLeft/>Previous</button>
        {step===n?<button className="primary" onClick={browse}>All studies<Compass/></button>:
          <button className="primary" onClick={()=>move(step+1)}>{step+1===n?'Review study':'Next reading'}<ChevronRight/></button>}
      </div>
    </div>
  </Sheet>
}
export function Paths({course,step=0}){
  const p=courseById.get(course)
  return p?<Guided p={p} step={step}/>:<Directory/>
}
