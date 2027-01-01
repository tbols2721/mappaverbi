import {useMemo} from 'react'
import {BookOpen,ChevronRight} from 'lucide-react'
import {Source} from './ui.jsx'
import {versions} from './scripture.js'
import {placeReferencesFor} from './placeReferences.js'
import './place-references.css'

function ReferenceButton({entry,open}){
  return <button className="place-reference-row" type="button" onClick={()=>open('chapter',{start:entry.verseId||entry.startId,edition:entry.edition})}>
    <BookOpen size={16} aria-hidden="true"/><span><strong>{entry.label}</strong><small>{entry.title||entry.roleLabel}{entry.surfaces?.length?' · '+entry.surfaces.join(', '):''}</small>{(entry.note||entry.detail)&&<small>{entry.note||entry.detail}</small>}</span><ChevronRight size={16} aria-hidden="true"/>
  </button>
}
function ByBook({rows,open}){
  const grouped=rows.reduce((out,row)=>{const key=row.testament+'|'+row.book;let group=out.get(key);if(!group){group={testament:row.testament,book:row.book,rows:[]};out.set(key,group)}group.rows.push(row);return out},new Map())
  return ['Old Testament','New Testament'].map(testament=>{const groups=[...grouped.values()].filter(group=>group.testament===testament);return groups.length?<section key={testament}><h5>{testament}</h5>{groups.map(group=><div key={group.book}><h6>{group.book} · {group.rows.length}</h6>{group.rows.map(entry=><ReferenceButton key={entry.verseId} entry={entry} open={open}/>)}</div>)}</section>:null})
}
export function PlaceReferences({db,place,edition,open}){
  const index=useMemo(()=>placeReferencesFor(db,place,edition),[db,place,edition])
  if(index.status==='not-audited')return <p className="small place-reference-gap">Only selected source passages are indexed for this place so far. A full name-occurrence review is not yet available.</p>
  const {counts,groups}=index
  return <section className="place-reference-index" aria-label={'Scripture references at '+index.label}>
    <h4>Scripture references</h4><p className="small">{index.label} · {versions[edition]}</p>
    <p className="place-reference-count"><strong>{counts.named+counts.people}</strong> reviewed name / origin verses <small>· {counts.alias} alias or regional references</small></p>
    {index.featured&&<div className="place-reference-featured"><span className="small">Featured reading · opens at first verse</span><ReferenceButton entry={index.featured} open={open}/></div>}
    <details><summary>Named place references · {counts.named}</summary><ByBook rows={groups.named} open={open}/></details>
    <details><summary>Named origins &amp; genealogy · {counts.people}</summary><ByBook rows={groups.people} open={open}/></details>
    <details><summary>Aliases &amp; regional context · {counts.alias}</summary><ByBook rows={groups.alias} open={open}/></details>
    <details><summary>Related readings · {index.context.length}</summary><p className="small">These passages include context that does not name the place. Links open at the first verse.</p>{index.context.map(entry=><ReferenceButton key={entry.startId} entry={entry} open={open}/>)}</details>
    <details><summary>Different, uncertain or variant names · {counts.other+counts.uncertain+counts.variant}</summary><p className="small">Not assigned to the Bethlehem map anchor.</p><ByBook rows={[...groups.other,...groups.uncertain,...groups.variant].sort((a,b)=>a.order-b.order)} open={open}/></details>
    <details><summary>Coverage &amp; sources</summary><p className="small">{index.scope}</p><p className="small">Reviewed forms in context: {index.aliases.join(', ')}. These forms do not always refer to this place.</p>
      {index.gaps.length>0&&<><h5>Edition differences</h5>{index.gaps.map(gap=><p className="small" key={gap.id}><strong>{gap.label}</strong> · {gap.note} {gap.detail}</p>)}</>}
      {index.missingContext>0&&<p className="small">{index.missingContext} contextual reading(s) unavailable in this edition.</p>}
      {counts.excluded>0&&<details><summary>Excluded name forms · {counts.excluded}</summary><p className="small">Personal names and Ephraimite designations are not assigned to this city.</p><ByBook rows={groups.excluded} open={open}/></details>}
      <button className="place-reference-row" onClick={()=>open('dictionary',{entityId:index.dictionaryId,studyEdition:edition})}><BookOpen size={16}/><span>People &amp; Places source entry</span><ChevronRight size={16}/></button>
      <button className="place-reference-row" onClick={()=>open('dictionary',{entityId:index.otherDictionaryId,studyEdition:edition})}><BookOpen size={16}/><span>Separate Bethlehem of Zebulun entry</span><ChevronRight size={16}/></button>
      <p className="small">Text evidence: the selected bundled Scripture edition, with original corpus provenance in Notices. External links provide additional context and are opened only if selected.</p>
      <div className="sources">{index.sources.map(source=><div key={source.url}><Source href={source.url}>{source.label}</Source><small>{source.note}</small></div>)}</div>
    </details>
  </section>
}
