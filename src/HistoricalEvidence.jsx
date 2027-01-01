import {BookOpen, ChevronRight, MapPin, ScrollText, ArrowLeft} from 'lucide-react'
import {Sheet, Source, useApp} from './ui.jsx'
import {historicalEvidenceCategories as categories,historicalEvidenceCards as cards,
  historicalEvidenceSources as sources,historicalEvidenceNotice as notice} from './historicalEvidenceData.js'
import {historicalEvidenceById, findHistoricalEvidence, evidenceClassLabel} from './historicalEvidenceBrowse.js'
import './historical-evidence.css'
import {archiveForEvidence} from './historicalArchiveRoutes.js'
import {StudyMapLink} from './RelatedStudy.jsx'

function EvidenceDetail({card,onList,studyEdition}){
  const {db,lang:currentEdition,open}=useApp()
  const lang=studyEdition||currentEdition
  const local=archiveForEvidence(card.id)
  return <article className="history-evidence-detail">
    <button className="pill history-return" onClick={onList}><ArrowLeft size={16}/>All evidence</button>
    <div className="history-evidence-heading">
      <span className="overline">{categories[card.category]}</span>
      <h3>{card.title}</h3>
      <dl className="history-evidence-meta">
        <div><dt>Date or period</dt><dd>{card.date}</dd></div>
        <div><dt>Evidence type</dt><dd>{evidenceClassLabel(card.evidenceClass)}</dd></div>
      </dl>
    </div>
    <section className="history-evidence-claim"><h4>What the source establishes</h4><p>{card.establishes}</p></section>
    <section className="history-evidence-limits"><h4>Limits and uncertainty</h4><p>{card.limitations}</p></section>
    {!!card.references.length&&<section><h4>Study related Scripture</h4>
      <p className="small">These are contextual readings, not independent confirmations of the card.</p>
      <div className="actions">{card.references.map(id=>{
        const verse=db.get(id),available=Boolean(verse?.[lang])
        return available
          ?<button key={id} className="pill" onClick={()=>open('study',{verse:id,edition:lang})}><BookOpen size={16}/>{verse.ref}</button>
          :<span key={id} className="history-unavailable">{verse?.ref??id} — not available in {lang.toUpperCase()}</span>
      })}</div></section>}
    {!!card.atlasPlaces.length&&<section><h4>Explore regional context</h4>
      <p className="small">An Atlas anchor indicates regional context, not the precise location of a disputed event or artifact.</p>
      <div className="actions">{card.atlasPlaces.map(place=><button key={place} className="pill" onClick={()=>open('atlas',{place})}><MapPin size={16}/>{place}</button>)}</div></section>}
    <StudyMapLink edition={lang} place={card.atlasPlaces[0]}/>
    <section className="history-evidence-sources"><h4>Sources and provenance</h4>
      {local&&<div><p className="small">Read the historical source in a separate named archive edition; wording may differ from the linked external edition.</p><button className="pill" onClick={()=>open('historicalArchive',{archiveId:local.archiveId,archivePart:local.archivePart})}>{local.label}</button></div>}
      <p className="small">Source links open a separate website only when selected. No external source text or media is included in this catalogue.</p>
      {card.sourceIds.map(id=>{
        const source=sources[id]
        return <div className="history-source" key={id}>
          <Source href={source.url}>{source.label}</Source>
          <small>{source.locator}</small>
          <small>{evidenceClassLabel(source.kind)} · Checked {source.checked} (UTC)</small>
          <small>{source.access}</small>
        </div>
      })}
    </section>
  </article>
}

export function HistoricalEvidence({cardId,historyQuery='',historyCategory='all',studyEdition}){
  const {open,amend,back,stack}=useApp()
  const query=typeof historyQuery==='string'?historyQuery.slice(0,120):''
  const category=Object.hasOwn(categories,historyCategory)?historyCategory:'all'
  const card=historicalEvidenceById(cardId)
  const matches=findHistoricalEvidence(category,query)
  // Open a separate detail panel so native Back returns to the directory.
  // For a direct detail deep link, "All evidence" switches to the list.
  const onList=()=>stack.at(-2)?.name==='historicalEvidence'&&!stack.at(-2).cardId?back():amend({cardId:null})
  return <Sheet title="Historical evidence" wide interfaceControl>
    <div className="history-evidence-head">
      <ScrollText aria-hidden="true" size={28}/><div><span className="overline">Sources · Context · Uncertainty</span>
      <h3>{card?'Historical evidence':'Evidence and reception of Jesus'}</h3><details className="flow-help"><summary>How to read the evidence</summary><p>{notice}</p></details></div>
    </div>
    {card?<EvidenceDetail card={card} onList={onList} studyEdition={studyEdition}/>:<>
      <button className="pill" onClick={()=>open('historicalArchive')}><BookOpen size={16}/>Read historical documents</button>
      <div className="history-evidence-filters">
        <label>Search evidence<input aria-label="Search historical evidence" type="search" maxLength={120} value={query} onChange={e=>amend({historyQuery:e.target.value.slice(0,120)})} placeholder="Person, source or place"/></label>
        <label>Evidence category<select aria-label="Evidence category" value={category} onChange={e=>amend({historyCategory:e.target.value})}>
          <option value="all">All categories</option>
          {Object.entries(categories).map(([key,label])=><option key={key} value={key}>{label}</option>)}
        </select></label>
      </div>
      <p className="history-results" role="status">{matches.length} of {cards.length} evidence cards</p>
      {!matches.length&&<p>No matching evidence. Try another term or category.</p>}
      <div className="history-evidence-grid">
        {matches.map(item=><button className="history-evidence-card" key={item.id} onClick={()=>open('historicalEvidence',{cardId:item.id})}>
          <span><span className="overline">{categories[item.category]}</span><strong>{item.title}</strong>
          <span className="small">{item.date}</span><span className="history-evidence-tag">{evidenceClassLabel(item.evidenceClass)}</span></span>
          <ChevronRight size={19} aria-hidden="true"/>
        </button>)}
      </div>
    </>}
  </Sheet>
}
