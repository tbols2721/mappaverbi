import {useEffect,useId,useState} from 'react'
import {Source} from './ui.jsx'
import {loadVerseMeaning} from './verseMeaningIndex.js'
import './verse-meaning.css'
const labels={'source-checked':'Source-checked editorial draft','independently-reviewed':'Independent agent review · editorial guide','published':'Published editorial guide'}
function Citation({source,locator,metadata=false}){
 return <div className="verse-meaning-citation">
  <Source href={source.url}>{source.author} · {source.title}</Source>
  <small>{locator}</small>
  {metadata&&<><small>{source.edition}</small><small>{source.rights}</small></>}
 </div>
}
function Content({entry,record,sources,db,verse,edition,research}){
 const [choice,choose]=useState(0),id=useId()
 const source=record.readings[choice],named=source&&sources[source.sourceId],basis=sources[record.basis]
 return <section className="verse-meaning verse-meaning-layered" role="region" aria-labelledby={id} data-verse-guide={entry.id}>
  <div className="verse-meaning-header">
   <span className="overline">{db.get(verse).ref} · {edition.toUpperCase()}</span>
   <span className="verse-meaning-review">{labels[entry.status]}</span>
  </div>
  <h3 id={id}>What this verse means</h3>
  <p>{record.summary}</p>
  <Citation source={basis} locator={record.locator}/>
  <details><summary>What the words and images represent</summary>
   <dl>{record.phrases.map(([heading,text])=><div key={heading}><dt>{heading}</dt><dd>{text}</dd></div>)}</dl>
  </details>
  <details><summary>Read it in context</summary>
   <p>{record.context}</p><Citation source={basis} locator={record.contextLocator}/>
  </details>
  {source?<details><summary>Compare named readings ({record.readings.length})</summary>
   <div className="verse-meaning-picker"><label htmlFor={id+'-source'}>Choose a source</label>
    <select id={id+'-source'} value={choice} onChange={e=>{const n=Number(e.target.value);if(Number.isInteger(n)&&record.readings[n])choose(n)}}>{record.readings.map((x,i)=><option key={x.sourceId+':'+i} value={i}>{sources[x.sourceId].author} · {sources[x.sourceId].tradition}</option>)}</select>
   </div>
   <article className="verse-meaning-reading">
    <span className="overline">{source.relation==='context'?'Related textual context · not direct commentary':named.tradition}</span>
    <p>{source.body}</p><p className="verse-meaning-limit">{source.limit}</p>
    <Citation source={named} locator={source.locator} metadata/>
   </article>
  </details>:<p className="verse-meaning-limit">No separate named commentary reading is source-checked for this verse yet. The cited text and {research?'other research evidence':'existing commentary'} remain available where covered.</p>}
  <details><summary>A question for reflection</summary><p>{record.reflection}</p><p className="verse-meaning-limit">Optional reflection, not a prescribed conclusion or an additional source claim.</p></details>
  <p className="verse-meaning-limit"><strong>Limits:</strong> {record.limits}</p>
  <p className="verse-meaning-review">AI-assisted original editorial explanation; named interpretations are separate. Source-checked {entry.checked}. {entry.reviewed?' Independent agent review: '+entry.reviewed.date+'.':''} Independent scholarly review is not claimed.</p>
 </section>
}
export default function VerseMeaningCard(props){
 const {entry}=props
 const [result,save]=useState(null),[failed,fail]=useState(false)
 useEffect(()=>{let active=true;loadVerseMeaning(entry).then(x=>{if(active)save(x)},()=>{if(active)fail(true)});return()=>{active=false}},[entry])
 if(failed)return <p role="status" className="small">The local expanded verse explanation could not load. {props.research?'Existing research evidence remains available where covered.':'Existing commentary remains available.'}</p>
 if(result?.entry!==entry)return <p role="status">Opening the local verse explanation…</p>
 return <Content {...props} {...result} key={entry.id+':'+props.edition}/>
}
