import {useState,useId} from 'react'
import {BookOpen,ChevronLeft,ChevronRight,ScrollText} from 'lucide-react'
import {Source} from './ui.jsx'
import {loadMeaningPilot} from './meaningPilot.js'
import './meaning.css'
const labels={'text-observation':'Text observation','historical-evidence':'Historical record','historical-inference':'Historical inference','tradition-interpretation':'Named interpretation','textual-variant':'Textual variant','disputed':'Disputed question'}
const roles={'direct-commentary':'Direct commentary','context':'Related context','primary-testimony':'Source testimony','secondary-analysis':'Scholarly analysis','normative-teaching':'Named teaching','text-observation':'Text observation','reception':'Reception','textual-variant':'Textual variant'}
function Citation({citation}){
 const {source,locator,role,limits}=citation
 return <div className="meaning-citation">
  <span className="meaning-label">{roles[role]||role}</span>
  <Source href={source.url}>{source.title} · {locator}</Source>
  <p>{limits}</p>
  <details><summary>Source provenance</summary><dl><dt>Author</dt><dd>{source.author}</dd><dt>Work date</dt><dd>{source.workDate}</dd><dt>Edition</dt><dd>{source.edition}</dd><dt>Edition date</dt><dd>{source.editionDate}</dd><dt>Genre</dt><dd>{source.genre}</dd><dt>Named tradition</dt><dd>{source.tradition}</dd><dt>Authority</dt><dd>{source.authority}</dd><dt>Checked</dt><dd>{source.checked}</dd><dt>Rights</dt><dd>{source.rights}</dd></dl></details>
 </div>
}
function Claim({trace}){
 const receipt=[trace.claim.id+' · revision '+trace.claim.revision+' · '+trace.edition.toUpperCase()+' · '+trace.status,
  trace.scope.nativeLocator+' · selected '+trace.target.ids[0]+' to '+trace.target.ids.at(-1)+' ('+trace.target.ids.length+' exact mapped rows)',
  labels[trace.claim.kind]+': '+trace.claim.statement,'Limits: '+trace.claim.limits,
  ...trace.citations.map(c=>[roles[c.role],c.source.title,c.source.author,c.source.workDate,c.source.edition,c.source.editionDate,c.locator,c.source.url,c.limits,c.source.rights].join(' · '))].join('\n')
 return <article className="meaning-claim" data-evidence-claim={trace.claim.id} data-evidence-edition={trace.edition} data-evidence-receipt={receipt}>
   <div className="meaning-kicker"><span>{labels[trace.claim.kind]}</span><span>{trace.status==='independently-reviewed'?'Independently reviewed':'Source checked'}</span></div>
   <p className="meaning-statement">{trace.claim.statement}</p>
   <p className="meaning-limit"><strong>Limits:</strong> {trace.claim.limits}</p>
   {trace.citations.map(c=><Citation key={c.sourceId+' '+c.locator+' '+c.role} citation={c}/>)}
 </article>
}
export default function MeaningCard({db,verse,edition,initialLevel='verse-range',deep=false,research=false,selection,onChange,onPassage,scale=1,compact=false}){
 const model=loadMeaningPilot(db),uid=useId(),row=db.get(verse)
 const [local,setLocal]=useState({}),state=selection||local
 const change=patch=>{const next={...state,...patch};if(onChange)onChange(next);else setLocal(next)}
 const level=['verse-range','chapter','book'].includes(state.level)?state.level:initialLevel
 const result=model.index.at(verse,edition,level)
 const scope=result.items[0]?.scope, sections=scope?model.sections[scope.id]:[], summary=scope?model.summary[scope.id]:[], all=deep||research||state.all||level==='book'
 const options=all?sections:sections.slice(0,3)
 const selected=options.find(o=>o[1]===state.claimId)||options[0]
 const chosen=selected&&model.index.trace(selected[1],edition)
 const pick=id=>change({claimId:id,all:state.all||!options.some(o=>o[1]===id)})
 const heading=level==='book'?db.books[row.b].name:level==='chapter'?db.chapters[row.ci].label:row.ref
 const rangeLabel=level==='verse-range'&&scope?.targets[edition].ids.length>1?scope.nativeLocator:null
 const exposeBasis=(ids)=>ids.map(id=>model.index.trace(id,edition)).filter(t=>t.claim)
 const openOutline=(start,end)=>{
  const ids=scope.targets[edition].ids
  const first=db.get(ids.find(id=>db.get(id).n===start)),last=db.get(ids.find(id=>db.get(id).n===end))
  if(first&&last&&onPassage)onPassage({verse:first.id,edition,from:first.n,to:last.n})
 }
 const relations=chosen?.relationships||[]
 return <section className={'meaning-card'+(research?' meaning-research':'')+(compact?' meaning-compact':'')} aria-label="Source-choice study" style={{'--meaning-scale':scale}}>
   <div className="meaning-heading"><span className="meaning-label">Source-choice pilot · {edition.toUpperCase()}</span><h3>{level==='verse-range'?'What this verse means':level==='chapter'?'Chapter overview':'Book orientation'}</h3><p>{heading}</p>{rangeLabel&&<p className="meaning-limit">Reviewed passage range · {rangeLabel}; not a separately attested reading for each individual verse.</p>}</div>
   <label className="meaning-field" htmlFor={uid+'-scope'}>Study scope<select id={uid+'-scope'} value={level} onChange={e=>change({level:e.target.value,claimId:null,all:false,compare:false,basis:null})}><option value="verse-range">Selected verse</option><option value="chapter">Chapter</option><option value="book">Book</option></select></label>
   {!scope?<p role="status" className="meaning-limit">No source-checked pilot study for this {level==='verse-range'?'verse':level}. Choose another scope, or use existing commentary. No nearby interpretation is substituted.</p>:<>
    <div className="meaning-selector"><label className="meaning-field" htmlFor={uid+'-choice'}>{level==='book'?'Book section':'Choose a named source'}<select id={uid+'-choice'} value={selected?.[1]||''} onChange={e=>pick(e.target.value)}>{options.map(([title,id])=><option key={id} value={id}>{title}</option>)}</select></label>
    <div className="meaning-kicker"><span>{level==='book'?sections.length+' sections':options.length+' of '+sections.length+' available readings'}</span>{!all&&sections.length>3&&<button className="link" onClick={()=>change({all:true})}>Show all sources</button>}</div></div>
    <section className="meaning-summary"><div className="meaning-kicker"><strong>AI-assisted TL;DR</strong><span>Static editorial synthesis</span></div>
      {summary.map(([text],i)=><p key={i}>{text}</p>)}
      <button type="button" className="meaning-basis" aria-expanded={state.basis===scope.id} onClick={()=>change({basis:state.basis===scope.id?null:scope.id})}>{state.basis===scope.id?'Hide':'Show'} sentence-by-sentence cited basis</button>
      {state.basis===scope.id&&<div className="meaning-basis-list">{summary.map(([sentence,...ids],i)=><section key={i}><h4>Sentence {i+1}</h4><p>{sentence}</p>{exposeBasis(ids).map(t=><Claim key={t.claim.id} trace={t}/>)}</section>)}</div>}
    </section>
    {model.outlines[scope.id]&&<details className="meaning-outline"><summary>Chapter outline · {model.outlines[scope.id].length} sections</summary>{model.outlines[scope.id].map(([start,end,title,text,...ids])=><article key={start}><div className="meaning-kicker"><span>{start}–{end}</span><strong>{title}</strong></div><p>{text}</p><div className="meaning-outline-actions">{onPassage&&<button className="link" onClick={()=>openOutline(start,end)}><BookOpen size={15}/> Study verses {start}–{end}</button>}<button className="link" onClick={()=>pick(ids[0])}>Named source</button></div></article>)}</details>}
    {chosen&&<Claim trace={chosen}/>}
    {chosen&&onPassage&&model.readings[chosen.claim.id]?.map(link=>{
      const ids=link.ids[edition],first=db.get(ids[0]),last=db.get(ids.at(-1))
      return <button key={link.label} className="pill" onClick={()=>onPassage({verse:first.id,edition,...(first!==last?{from:first.n,to:last.n}:{})})}><BookOpen size={15}/>{link.label} · {first.ref}{first!==last?'–'+last.n:''}</button>
    })}
    {level==='book'&&<div className="meaning-page-nav"><button className="pill" disabled={options[0]===selected} onClick={()=>pick(options[options.indexOf(selected)-1][1])}><ChevronLeft size={16}/>Previous</button><small>{options.indexOf(selected)+1} / {options.length}</small><button className="pill" disabled={options.at(-1)===selected} onClick={()=>pick(options[options.indexOf(selected)+1][1])}>Next<ChevronRight size={16}/></button></div>}
    {(deep||research)&&relations.length>0&&<section className="meaning-compare"><h4>Documented disagreement</h4>{relations.map(r=><article key={r.id}><p>{r.limits}</p><button className="link" aria-expanded={state.compare===r.id} onClick={()=>change({compare:state.compare===r.id?null:r.id})}>{state.compare===r.id?'Close comparison':'Compare both named readings'}</button>{state.compare===r.id&&<div className="meaning-pair">{[r.from.id,r.to.id].map(id=>model.index.trace(id,edition)).filter(t=>t.claim).map(t=><Claim key={t.claim.id} trace={t}/>)}</div>}</article>)}</section>}
    {research&&<details className="meaning-evidence"><summary><ScrollText size={15}/> Evidence ledger · {sections.length} checked records</summary><p>Source dates, edition dates, claim type, limitations and exact scope are distinct. No inferred source dependence or verdict.</p>{sections.map(([title,id])=><details key={id}><summary>{title} · {labels[model.index.trace(id,edition).claim.kind]}</summary><Claim trace={model.index.trace(id,edition)}/></details>)}</details>}
   </>}
   <p className="meaning-coverage">{model.coverage} This is not complete book or chapter commentary. Named sources retain their own authority and limits.</p>
 </section>
}
