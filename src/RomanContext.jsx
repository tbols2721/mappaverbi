import {useMemo} from 'react'
import {BookOpen,MapPin,Landmark} from 'lucide-react'
import {Source,useApp} from './ui.jsx'
import {contextMatches,contextGroups,contextConfidenceLabels,contextEvidenceTypeLabels,contextStudyTarget,contextAtlasTarget,selectedContextRange,legalContextCatalog} from './romanContextBrowse.js'
import {versions} from './scripture.js'
import {historicalEvidenceCards} from './historicalEvidenceData.js'
import './roman-context.css'
const evidenceNames=new Map(historicalEvidenceCards.map(card=>[card.id,card.title]))

function Disclosure({id,title,initialOpen=false,children,className=''}) {
  const {panel,amend}=useApp()
  const saved=panel?.studyDisclosures
  const expanded=saved?.[id]??initialOpen
  return <details className={className} open={expanded} onToggle={e=>{
    if(e.currentTarget.open!==expanded&&typeof amend==='function')amend({studyDisclosures:{...saved,[id]:e.currentTarget.open}})
  }}><summary>{title}</summary>{children}</details>
}
const sourceKinds={'ancient-text':'Ancient text','artifact':'Material evidence','institutional':'Institutional source','scholarship':'Scholarship'}
function Citations({match,id,expanded=false}){
  return <Disclosure id={id} className="roman-context-citations" initialOpen={expanded} title={'Sources ('+match.citations.length+')'}>
    <ul>{match.citations.map(c=><li key={c.id+'|'+c.locator}>
      <Source href={c.url}>{c.label}</Source>
      <small>{sourceKinds[c.kind]||'Source'} · {c.locator}</small>
      {c.edition&&<small>{c.edition}</small>}
      {c.sourceDate&&<small>Source date: {c.sourceDate}</small>}
    </li>)}</ul>
  </Disclosure>
}
function CardBody({match,edition,depth,identity,selected,sourceOpen=false}){
  const {open}=useApp()
  const {card}=match
  const target=contextAtlasTarget(card,edition)
  const evidenceType=Object.hasOwn(contextEvidenceTypeLabels,card.evidenceType)?contextEvidenceTypeLabels[card.evidenceType]:null
  return <>
    <div className="roman-context-meta"><span>{card.period}</span><span>{contextConfidenceLabels[card.confidence]||'Historical context'}</span>{evidenceType&&<span>{evidenceType}</span>}</div>
    <p>{card.body}</p>
    <p className="roman-context-limit"><strong>Evidence limit:</strong> {card.limit}</p>
    <Citations match={match} id={identity+'-sources'} expanded={sourceOpen}/>
    {depth!=='study'&&<>
      <div className="roman-context-reading"><span className="overline">Related readings · {versions[edition]}</span>
        <div className="roman-context-links">{match.references.map(ref=>{
          const current=selected&&ref.ci===selected.ci&&ref.from===selected.from&&ref.to===selected.to
          const key=ref.startId+'-'+ref.endId
          return current?<span className="roman-context-current" key={key} aria-current="true">{ref.label} · Current reading</span>:
            <button className="pill" key={key} onClick={()=>open('study',contextStudyTarget(ref))}><BookOpen size={15}/>{ref.label}</button>
        })}</div>
      </div>
      <div className="roman-context-links">
        {target&&<button className="pill" onClick={()=>open('atlas',target)}><MapPin size={15}/>Open place in atlas</button>}
        {card.evidenceIds?.filter(id=>evidenceNames.has(id)).map(id=><button className="pill" key={id} onClick={()=>open('historicalEvidence',{cardId:id})}><Landmark size={15}/>{evidenceNames.get(id)}</button>)}
      </div>
      {target&&<small className="roman-context-map-limit">The map locates a place for geographic orientation, not an event or reconstructed route.</small>}
    </>}
  </>
}
function ContextSection({matches,heading,identity,selected,edition,depth}){
  if(!matches.length)return null
  const deep=depth==='deep'||depth==='research',first=matches[0]
  return <section className={'roman-context '+(deep?'roman-context-deep':'roman-context-study')} aria-label={heading}>
    <h3>{heading}</h3>
    {!deep?<article className="roman-context-preview" data-roman-card={first.card.id}>
      <h4>{first.card.title}</h4>
      <CardBody match={first} selected={selected} edition={edition} depth="study" identity={identity+'-'+first.card.id}/>
      {matches.length>1&&<p className="small">{matches.length-1} more sourced {matches.length===2?'card':'cards'} for this passage in Deep study.</p>}
    </article>:<>
      <p className="small">{matches.length} sourced {matches.length===1?'card':'cards'} for the selected reading. Textual, material and disputed evidence stay distinct.</p>
      {contextGroups(matches).map((group,g)=><Disclosure key={group.id} id={identity+'-group-'+group.id} title={group.label+' ('+group.cards.length+')'} className="roman-context-group" initialOpen={g===0}>
        {group.cards.map((match,i)=><article key={match.card.id} data-roman-card={match.card.id} className="roman-context-card">
          <Disclosure id={identity+'-'+match.card.id} className="roman-context-card-detail" initialOpen={g===0&&i===0} title={match.card.title}>
            <CardBody match={match} selected={selected} edition={edition} depth={depth} identity={identity+'-'+match.card.id} sourceOpen={depth==='research'}/>
          </Disclosure>
          <small className="roman-context-card-period">{match.card.period} · {contextConfidenceLabels[match.card.confidence]||'Historical context'}</small>
        </article>)}
      </Disclosure>)}
    </>}
  </section>
}
export default function RomanContext({verse,edition,from,to,depth='study'}){
  const {db}=useApp()
  const deep=depth==='deep'||depth==='research'
  const matches=useMemo(()=>contextMatches(db,verse,edition,from,to),[db,verse,edition,from,to])
  const legal=useMemo(()=>deep?contextMatches(db,verse,edition,from,to,legalContextCatalog):[],[db,verse,edition,from,to,deep])
  if(!matches.length&&!legal.length)return null
  const selected=selectedContextRange(db,verse,edition,from,to)
  const identity=verse+'-'+edition+'-'+(from??'')+'-'+(to??'')
  return <>
    <ContextSection matches={matches} heading="Roman historical context" identity={'roman-context-'+identity} selected={selected} edition={edition} depth={depth}/>
    {deep&&<ContextSection matches={legal} heading="Jewish and Roman legal context" identity={'legal-context-'+identity} selected={selected} edition={edition} depth={depth}/>}
  </>
}
