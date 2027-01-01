import { BookOpen, Link2, Clock3, Layers, NotebookPen, ArrowLeftRight, ChevronRight } from 'lucide-react'
import { useApp, Source } from './ui.jsx'
import { guides } from './verseGuides.js'

const reversed=new Map()
for(const [id,entry] of Object.entries(guides)){
  if(!entry?.[1]||!entry?.[2])continue
  if(!reversed.has(entry[1]))reversed.set(entry[1],[])
  reversed.get(entry[1]).push([id,entry])
}

// Use authored reciprocal references only. Prefer a cross-Testament connection
// when several authored guides cite the selected verse; otherwise retain the
// documented direct reference. This changes display order, never corpus order.
export function workspaceConnection(db,traditional,mode){
  const direct=guides[traditional?.id]
  const directRow=direct&&db.get(direct[1])
  if(mode==='emerald'&&directRow?.drc)return {other:directRow,entry:direct,reverse:false}
  const candidates=(reversed.get(traditional?.id)||[])
    .map(([id,entry])=>({other:db.get(id),entry,reverse:true})).filter(x=>x.other?.drc)
  const crossing=candidates.find(x=>traditional && (x.other.b>=46)!==(traditional.b>=46))
  return crossing || (directRow?.drc?{other:directRow,entry:direct,reverse:false}:candidates[0])
}
export function WorkspacePassage({v,version,span,choose,view}){
  const lines=span.lines.length>8?span.lines.filter(x=>Math.abs(v.n-x.n)<=2):span.lines
  return <section className="workspace-passage" aria-label="Reading passage">
    <span className="overline">{span.label} · {version.toUpperCase()}</span>
    {lines.map(x=><button key={x.id} className="workspace-verse" aria-current={x===v?'true':undefined}
      aria-label={'Study '+x.ref} onClick={()=>choose(x,view)}>
      <span>{x.n}</span><span lang={version==='vul'?'la':'en'}>{x[version]}</span>
    </button>)}
    {lines.length!==span.lines.length&&<button className="link" onClick={()=>choose(v,'context')}>See full selected passage</button>}
  </section>
}
export function ReferenceRail({v,version,selected,choose,connection}){
  const {open}=useApp()
  const views=[['Bible study','guide',BookOpen],['Cross-references','links',Link2],['Interpretation','reading',Layers],['History','setting',Clock3]]
  return <aside className="workspace-reference-rail" aria-label="Reference rail">
    <div className="workspace-section-nav">{views.map(([label,tab,Icon])=>
      <button key={tab} aria-pressed={selected===tab} onClick={()=>choose(v,tab)}><Icon/>{label}</button>)}
      <button onClick={()=>open('note',{start:v.id,edition:version})}><NotebookPen/>Notes</button>
    </div>
    <span className="overline">Reference rail</span>
    <div className="reference-list">
      <button aria-current="true" onClick={()=>choose(v,'guide')}><strong>{v.ref}</strong><small>Current verse · {version.toUpperCase()}</small></button>
      {connection&&<button onClick={()=>open('study',{verse:connection.other.id,edition:'drc'})}>
        <strong>{connection.other.ref}</strong><small>Related passage · DRC</small></button>}
    </div>
  </aside>
}
export function ConnectionPanel({v,connection,mode,onCompare,compared,choose}){
  const {open}=useApp()
  return <aside className="workspace-connection" aria-label="Connections">
    <span className="overline">{mode==='crimson'?'Why these passages connect':'Context'}</span>
    {connection?<article>
      <h3>{v.ref} <ChevronRight size={19}/> {connection.other.ref}</h3>
      <blockquote lang="en">{connection.other.drc}</blockquote>
      <small>— {connection.other.ref} · Douay–Rheims</small>
      <hr/><span className="overline">Why this connection?</span>
      <p>{connection.entry[2]}</p>
      <Source href={connection.entry[4]}>{connection.entry[3]}</Source>
      {mode==='crimson'&&<button className="primary connection-action" aria-pressed={compared} onClick={onCompare}><ArrowLeftRight/>Compare passages</button>}
      <button className="pill connection-action" onClick={()=>open('study',{verse:connection.other.id,edition:'drc'})}><BookOpen/>Study the connection <ChevronRight size={17}/></button>
      <hr/><span className="overline">Key references</span>
      <button className="connection-reference" onClick={()=>choose(v,'guide')}><BookOpen/><span><strong>{v.ref}</strong><small>Current verse</small></span></button>
      <button className="connection-reference" onClick={()=>open('study',{verse:connection.other.id,edition:'drc'})}><Link2/><span><strong>{connection.other.ref}</strong><small>Related passage</small></span></button>
    </article>:<><p>No dedicated authored connection is available for this verse. Explore the existing cross-references and their source notes.</p>
      <button className="pill connection-action" onClick={()=>choose(v,'links')}><Link2/>Cross-references</button></>}
  </aside>
}
export function ComparedPassage({connection}){
  if(!connection)return null
  return <section className="workspace-compare" aria-label="Compared passage">
    <span className="overline">{connection.other.ref} · DRC</span>
    <p className="quote">{connection.other.drc}</p>
    <div><span className="overline">Connection</span><p>{connection.entry[2]}</p>
      <Source href={connection.entry[4]}>{connection.entry[3]}</Source>
    </div>
  </section>
}
