import { shareAddress, copyText } from './mobile.js'
import {useState,useLayoutEffect,useRef} from 'react'
import {BookOpen, ChevronRight, ChevronLeft, Check, Compass, Copy, MapPin, Layers, Bird, KeyRound, Waves, Wheat, Sprout, Sun, Scroll, Flower2, NotebookPen,Clapperboard,Landmark} from 'lucide-react'
import {useApp, Sheet, Source} from './ui.jsx'
import {Chart} from './Atlas.jsx'
import {courses,courseById,pathsFor} from './guidedStudies.js'
import {places} from './places.js'
import {ConnectionsList} from './RelatedStudy.jsx'
import {connectionsForVerse} from './studyConnections.js'
import {studyAlongEpisodes,prayerGlossary} from './studyAlongCatalog.js'
import {historicalEvidenceCards} from './historicalEvidenceData.js'

const symbols={chosen:Clapperboard,prayers:BookOpen,history:Landmark,dictionary:BookOpen,atlas:MapPin,food:Bird,peter:KeyRound,eucharist:Wheat,shepherd:Sprout,baptism:Waves,departed:Sun,leo:Scroll,mary:Flower2}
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
const libraryGroups=[
  {id:'episodes',label:'The Chosen Study Along',icon:'chosen',description:'Six seasons and specials · Scripture and historical context',target:{name:'studyAlong',episode:1}},
  {id:'prayers',label:'Prayer library',icon:'prayers',description:'Dated prayer traditions and evidence limits',target:{name:'studyAlong',section:'prayers'}},
  {id:'history',label:'Historical evidence',icon:'history',description:'Ancient witnesses, manuscripts and archaeology',target:{name:'historicalEvidence'}},
  {id:'archive',label:'Historical documents',icon:'history',description:'Read selected Jewish and Roman sources in the local archive',target:{name:'historicalArchive'}},
  {id:'dictionary',label:'People & Places',icon:'dictionary',description:'Names, distinct identities and source references',target:{name:'dictionary'}},
  {id:'atlas',label:'Bible Atlas',icon:'atlas',description:'Places and regional context',target:{name:'atlas'}},
]
function Directory({libraryQuery='',libraryCategory='all',relatedVerse,relatedEdition}){
  const {s,open,db,amend}=useApp()
  const filter=libraryQuery.trim().toLowerCase()
  const category=libraryCategory
  const matches=(...fields)=>fields.flat(Infinity).filter(Boolean).join(' ').toLowerCase().includes(filter)
  const results=courses.filter(p=>matches(p.title,p.topic,p.summary,p.steps.flatMap(x=>[db.get(x.verse).ref,x.title,x.place,x.period,x.body])))
  const episodeResults=filter?studyAlongEpisodes.flatMap(e=>e.cards.filter(c=>matches(e.title,e.tags,c.title,c.body,c.references.map(r=>r.label))).map(c=>({id:c.id,title:c.title,sub:(e.season?'S'+e.season+'E'+e.episode:'Special '+e.episode)+' · '+e.title,target:{name:'studyAlong',season:e.season,episode:e.episode,cardId:c.id}}))):[]
  const prayerResults=filter?prayerGlossary.filter(p=>matches(p.title,p.family,p.body,p.references.map(r=>r.label))).map(p=>({id:p.id,title:p.title,sub:p.family,target:{name:'studyAlong',section:'prayers',prayerId:p.id}})):[]
  const historyResults=filter?historicalEvidenceCards.filter(c=>matches(c.title,c.date,c.establishes,c.limitations,c.references.map(id=>db.get(id)?.ref),c.atlasPlaces)).map(c=>({id:c.id,title:c.title,sub:c.date,target:{name:'historicalEvidence',cardId:c.id}})):[]
  const related=relatedVerse&&relatedEdition?connectionsForVerse(db,relatedVerse,relatedEdition):null
  const relatedRow=relatedVerse&&db.get(relatedVerse)
  const selectTarget=target=>{const {name,...args}=target;open(name,args)}
  function searchResults(label,items){
    if(!items.length)return null
    return <section className="flow-search-results"><h4>{label} · {items.length}</h4>{items.slice(0,30).map(item=><button className="flow-result" key={item.id} onClick={()=>selectTarget(item.target)}><span><strong>{item.title}</strong><small>{item.sub}</small></span><ChevronRight size={16}/></button>)}{items.length>30&&<p className="small">Showing 30 results. Refine the search to see others.</p>}</section>
  }
  return <Sheet title="Guided studies" wide>
    {related&&relatedRow?<><div className="flow-hub-head"><span className="overline">Related study · {relatedEdition.toUpperCase()}</span><h3>{relatedRow.ref}</h3><p>Exact audited references, with suggested context kept separate.</p></div><ConnectionsList data={related}/><button className="pill" onClick={()=>amend({relatedVerse:null,relatedEdition:null})}>Browse full study library</button></>:<>
      <div className="flow-hub-head"><span className="overline">Study library</span><h3>Explore Scripture and its context</h3><p>Choose a collection or search study topics, names, prayers and historical evidence.</p></div>
      <div className="flow-library-search">
        <label>Search study library<input type="search" aria-label="Search guided studies" placeholder="Topic, prayer, reference or place" value={libraryQuery} maxLength={120} onChange={e=>amend({libraryQuery:e.target.value})}/></label>
        <label>Collection<select value={category} onChange={e=>amend({libraryCategory:e.target.value})}><option value="all">All collections</option><option value="guided">Guided studies</option><option value="episodes">Study Along</option><option value="prayers">Prayers</option><option value="history">Historical evidence</option><option value="archive">Historical documents</option><option value="dictionary">People &amp; Places</option></select></label>
      </div>
      {!filter&&<div className="flow-library-destinations">{libraryGroups.filter(g=>category==='all'||g.id===category).map(g=><button key={g.id} className="study-trail" onClick={()=>selectTarget(g.target)}><Badge id={g.icon}/><span><strong>{g.label}</strong><span className="path-description">{g.description}</span></span><ChevronRight size={18}/></button>)}</div>}
      {filter&&(category==='all'||category==='archive')&&<button className="study-trail" onClick={()=>open('historicalArchive',{archiveQuery:libraryQuery})}><Badge id="history"/><span><strong>Search historical documents</strong><span className="path-description">Look up {libraryQuery} in the source catalogue</span></span><ChevronRight size={18}/></button>}
      {filter&&(category==='all'||category==='dictionary')&&<button className="study-trail" onClick={()=>open('dictionary',{dictionaryQuery:libraryQuery})}><Badge id="dictionary"/><span><strong>Search People &amp; Places</strong><span className="path-description">Look up {libraryQuery}</span></span><ChevronRight size={18}/></button>}
      {filter&&(category==='all'||category==='episodes')&&searchResults('Study Along',episodeResults)}
      {filter&&(category==='all'||category==='prayers')&&searchResults('Prayer library',prayerResults)}
      {filter&&(category==='all'||category==='history')&&searchResults('Historical evidence',historyResults)}
      {(category==='all'||category==='guided')&&<><h4 className="flow-section-title">Guided readings · {results.length}</h4><div className="path-catalog">
        {results.map(p=>{const pos=courseStep(s,p),state=s.paths?.[p.id];return <button key={p.id} className="path-card" onClick={()=>open('paths',{course:p.id,step:state?.done?0:pos})}>
          <Badge id={p.id}/><span><span className="overline">{p.topic}</span><strong>{p.title}</strong><span className="path-description">{p.summary}</span><span className="path-indicator">{state?.done?<><Check size={16}/>Completed · Review</>:!pos?p.steps.length+' readings':pos===p.steps.length?'Continue to review':'Continue at reading '+(pos+1)+' of '+p.steps.length}<ChevronRight size={15}/></span></span>
        </button>})}</div></>}
      {filter&&category!=='dictionary'&&category!=='archive'&&!((category==='all'||category==='guided')&&results.length||(category==='all'||category==='episodes')&&episodeResults.length||(category==='all'||category==='prayers')&&prayerResults.length||(category==='all'||category==='history')&&historyResults.length)&&<p>No matching study. <button className="link" onClick={()=>amend({libraryQuery:'',libraryCategory:'all'})}>See all studies</button></p>}
    </>}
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
function Reading({p,step,move,mapPlace}){
  const {db,open,amend}=useApp()
  const item=p.steps[step],v=db.get(item.verse)
  const names=[...new Set(p.steps.map(x=>x.place))]
  const active=names.includes(mapPlace)?mapPlace:item.place
  const select=name=>amend({mapPlace:name})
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
      <button className="pill" onClick={()=>open('atlas',{place:active})}><MapPin size={16}/>Expand interactive map</button>
      <div role="group" className="place-options" aria-label="Explore study places">
        {names.map(place=><button key={place} aria-pressed={place===active} onClick={()=>select(place)}>{place}</button>)}
      </div>
      <div className="place-legend" aria-live="polite">
        <h4><MapPin size={19}/>{active}</h4>
        <p>{active===item.place?item.context:places[active][2]}</p>
        {readings.filter(([,i])=>i!==step).map(([x,i])=><button key={i} className="link" onClick={()=>move(i)}>Reading {i+1} · {x.title}<ChevronRight size={15}/></button>)}
      </div>
      <small>Approximate locations across periods. Select a pin or place name to explore.</small>
    </aside>
  </div>
}
function Guided({p,step,preview=false,mapPlace}){
  const {update,amend,s,stack,back}=useApp()
  const top=useRef()
  const [copied,show]=useState('')
  const n=p.steps.length,done=s.paths?.[p.id]?.done
  useLayoutEffect(()=>{
    top.current.parentElement.scrollTop=0
    show('')
    if(preview)return
    update(old=>{
      const stored=old.paths?.[p.id]
      if(stored?.step===step)return old
      return {...old,paths:{...old.paths,[p.id]:{step,done:stored?.done===true}}}
    })
  },[p,step,update,preview])
  function move(i,correct=false){
    if(i<0||i>n)return
    if(correct)update(old=>({paths:{...old.paths,[p.id]:{step:i,done:true}}}))
    amend({step:i,preview:false,mapPlace:null})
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
      {step<n?<Reading key={step} p={p} step={step} move={move} mapPlace={mapPlace}/>:<Question p={p} done={done} complete={()=>move(n,true)} restart={()=>move(0)}/>}
      <div className="bar pin path-actions">
        <button className="pill" disabled={!step} onClick={()=>move(step-1)}><ChevronLeft/>Previous</button>
        {step===n?<button className="primary" onClick={browse}>All studies<Compass/></button>:
          <button className="primary" onClick={()=>move(step+1)}>{step+1===n?'Review study':'Next reading'}<ChevronRight/></button>}
      </div>
    </div>
  </Sheet>
}
export function Paths({course,step=0,preview=false,mapPlace,...args}){
  const p=courseById.get(course)
  return p?<Guided p={p} step={step} preview={preview} mapPlace={mapPlace}/>:<Directory {...args}/>
}
