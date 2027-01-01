import React from 'react'
import {versions} from './scripture.js'
import {perspectiveSources,perspectiveCoverage,perspectivesForVerse} from './passagePerspectives.js'
import './passage-perspectives.css'

const relations={
  'explicit-scriptural-reference':'Explicit Scripture connection',
  'parallel-gospel':'Parallel Gospel account',
  'shared-scriptural-concept':'Shared concept',
  'christian-canonical-connection':'Christian canonical connection'
}
const lawKinds={
  'torah-command':'Torah provision',
  'later-rabbinic-law':'Later rabbinic legal discussion',
  'biblical-narrative':'Biblical narrative'
}
const sourcesFor=list=>[...new Set(list)].map(id=>perspectiveSources[id]).filter(Boolean)
function Citation({source}){
  return <div className="pp-source">
    <a href={source.url} target="_blank" rel="noopener noreferrer">{source.label} · open source <span aria-hidden="true">↗</span></a>
    <dl>
      <dt>Author</dt><dd>{source.author}</dd>
      <dt>Location in source</dt><dd>{source.locator}</dd>
      <dt>Date</dt><dd>{source.date}</dd>
      <dt>Source type</dt><dd>{source.genre}</dd>
      <dt>Authority and scope</dt><dd>{source.authority}</dd>
    </dl>
    <small>{source.rights}</small>
  </div>
}
function Citations({ids=[]}){
  const sources=sourcesFor(ids)
  if(!sources.length)return null
  return <details className="pp-sources"><summary>Sources ({sources.length})</summary>
    {sources.map(s=><Citation key={s.url+' '+s.locator} source={s}/>)}
  </details>
}
function PassageLinks({ids,refs,onNavigate,edition}){
  const selected=ids.map(id=>refs.find(r=>r.id===id)).filter(Boolean)
  return <div className="pp-refs" aria-label="References">
    {selected.map(r=>r.selected&&onNavigate?
      <button type="button" key={r.id} aria-label={r.selected.startId!==r.selected.endId?'Open first verse of '+r.label:undefined} title={r.selected.startId!==r.selected.endId?'Open first verse of '+r.label:undefined} onClick={()=>onNavigate({verseId:r.selected.startId,edition})}>{r.label}{r.selected.startId!==r.selected.endId&&' · first verse'}</button>:
      <span key={r.id} className={r.selected?'':'pp-reference-unavailable'}>{r.label}{!r.selected&&' — exact mapping unavailable'}</span>)}
  </div>
}
function Group({title,count,children}){
  return <details className="pp-group">
    <summary>{title} <span>{count}</span></summary>
    <div className="pp-group-content">{children}</div>
  </details>
}
function ContextRows({items,refs,onNavigate,edition}){
  return items.map((item,index)=><article className="pp-item" key={item.id??index}>
    <p>{item.summary}</p>
    {item.limits&&<p className="pp-limit">{item.limits}</p>}
    <PassageLinks ids={item.refs} refs={refs} onNavigate={onNavigate} edition={edition}/>
    <Citations ids={item.sourceIds}/>
  </article>)
}
function Cluster({entry,onNavigate}){
  const {card,references:refs,edition}=entry
  const groups=new Map()
  for(const p of card.perspectives){
    const tradition=perspectiveSources[p.sourceId].tradition
    if(!groups.has(tradition))groups.set(tradition,[])
    groups.get(tradition).push(p)
  }
  const lawTitle=card.law.some(item=>item.kind==='later-rabbinic-law')?'Torah and later Jewish legal context':card.law.every(item=>item.kind==='biblical-narrative')?'Narrative and legal scope':'Torah provision and its scope'
  // A named source within a tradition is not a representative of everyone in it.
  return <article className="pp-cluster" aria-label={card.title}>
    <h3>{card.title}</h3>
    <div className="pp-cluster-meta">
      <small>Reviewed passage</small>
      <PassageLinks ids={entry.focus} refs={refs} onNavigate={onNavigate} edition={edition}/>
      <p>{groups.size} named traditions or source traditions · {card.perspectives.length} readings</p>
      <details className="pp-traditions-disclosure"><summary>Named traditions ({groups.size})</summary><ul className="pp-traditions">{[...groups.keys()].map(t=><li key={t}>{t}</li>)}</ul></details>
    </div>
    <Group title="What the text says" count={card.text.length}>
      <ContextRows items={card.text} refs={refs} onNavigate={onNavigate} edition={edition}/>
    </Group>
    <Group title="Compare named interpretations" count={card.perspectives.length}>
      <div className="pp-reading-grid">
        {[...groups].map(([tradition,items])=><section className="pp-tradition" key={tradition}>
          <h4>{tradition}</h4>
          {items.map(p=><article className="pp-item" key={p.id}>
            <h5>{perspectiveSources[p.sourceId].label}</h5>
            <p className="pp-scope">{p.scope}</p>
            <p>{p.summary}</p>
            <p className="pp-limit">{p.limits}</p>
            <PassageLinks ids={p.refs} refs={refs} onNavigate={onNavigate} edition={edition}/>
            <Citations ids={[p.sourceId]}/>
          </article>)}
        </section>)}
      </div>
      <div className="pp-comparisons"><h4>Points of agreement and difference</h4>
        {card.comparisons.map((c,index)=><article key={index} className="pp-item"><p>{c.summary}</p><Citations ids={c.sourceIds}/></article>)}
      </div>
    </Group>
    <Group title={lawTitle} count={card.law.length}>
      <p className="pp-limit">Distinct periods and kinds of evidence. These are not current legal rulings.</p>
      {card.law.map(item=><article className="pp-item" key={item.id}>
        <h4>{lawKinds[item.kind]}</h4>
        <p>{item.summary}</p><p className="pp-limit">{item.limits}</p>
        <PassageLinks ids={item.refs} refs={refs} onNavigate={onNavigate} edition={edition}/>
        <Citations ids={item.sourceIds}/>
      </article>)}
    </Group>
    <Group title="Historical and interpretive context" count={card.context.length}>
      <ContextRows items={card.context} refs={refs} onNavigate={onNavigate} edition={edition}/>
    </Group>
    <Group title="Scripture connections" count={card.connections.length}>
      {card.connections.map((c,i)=><article className="pp-item" key={i}><h4>{relations[c.relation]}</h4>
        <p>{c.summary}</p><PassageLinks ids={[c.from,c.to]} refs={refs} onNavigate={onNavigate} edition={edition}/></article>)}
    </Group>
    <Group title="Coverage limits" count={card.gaps.length}>
      <ul className="pp-gaps">{card.gaps.map(g=><li key={g}>{g}</li>)}</ul>
    </Group>
  </article>
}
const statusMessages={
  'unavailable':'The selected verse is unavailable in this edition.',
  'unverified-edition-mapping':'The exact mapping to this edition has not been verified. No interpretation has been substituted.',
  'not-reviewed':'This passage is outside the reviewed sample. No commentary is inferred from nearby verses.'
}
export default function PassagePerspectives({db,verseId,edition,onNavigate}){
  const {status,cards}=perspectivesForVerse(db,verseId,edition)
  const selected=typeof edition==='string'&&Object.hasOwn(versions,edition)?versions[edition]:'Unknown edition'
  return <section className="passage-perspectives" aria-label="Perspectives and law">
    <div className="pp-head">
      <h3>Perspectives &amp; law</h3>
      <p>Source-checked pilot · {perspectiveCoverage.reviewedOn}</p>
      <p>{selected} · exact reviewed passages only</p>
      <p className="pp-limit">Selected named readings, not a complete account of any tradition. Sources express their own theological positions; no verdict is assigned.</p>
      {!perspectiveCoverage.independentEditorialReview&&<small>Formal editorial review status not recorded in this data.</small>}
    </div>
    {!cards.length?<p className="pp-empty" role="status">{statusMessages[status]??statusMessages['not-reviewed']}</p>:
      cards.map(entry=><Cluster key={edition+' '+entry.card.id} entry={entry} onNavigate={onNavigate}/>)}
  </section>
}
