import {useState} from 'react'
import {BookOpen, Check, Clapperboard, Compass, Layers, NotebookPen, ChevronRight, ChevronLeft} from 'lucide-react'
import {useApp, Sheet, Source, Choice} from './ui.jsx'
import {versions} from './scripture.js'
import {studyAlongEpisodes,studyAlongSources,studyAlongRelationLabels,resolveStudyAlongReference} from './studyAlongData.js'
import {readStudyAlongProgress,writeStudyAlongProgress} from './studyAlongProgress.js'
import './study-along.css'

const editionNames={drc:'DRC',vul:'Vulgate',cpdv:'CPDV',kjv:'KJV',web:'WEB'}
function Evidence({id}){
  const source=studyAlongSources[id]
  if(!source)return null
  return <Source href={source.url}>{source.label}</Source>
}
function Reading({reference,edition}){
  const {db,open}=useApp()
  const resolved=resolveStudyAlongReference(db,reference,edition)
  const first=resolved.rows[0],last=resolved.rows.at(-1)
  const sameChapter=first&&last&&first.ci===last.ci
  const span=sameChapter&&first.n<last.n?{from:first.n,to:last.n}:{}
  const start=first?.id
  return <div className="along-reading">
    <strong>{reference.label}</strong> <small>{editionNames[edition]}</small>
    {!resolved.available?<p className="small" role="status">The complete selected reading is not available in this edition. Choose a different edition to open or compare it.</p>:<>
      <details><summary>Read canonical Scripture here</summary>
        {resolved.rows.map(row=><p className="along-verse" key={row.id} lang={edition==='vul'?'la':'en'}><sup>{row.ref}</sup> {row[edition]}</p>)}
      </details>
      <div className="actions">
        <button className="pill" onClick={()=>open('study',{verse:start,edition,...span})}><BookOpen size={17}/>Study {first.ref}</button>
        <button className="pill" onClick={()=>open('chapter',{start,edition})}><BookOpen size={17}/>Read chapter</button>
        <button className="pill" onClick={()=>open('compare',{start,edition,all:true})}><Layers size={17}/>Compare {first.ref}</button>
        <button className="pill" onClick={()=>open('note',{start,edition})}><NotebookPen size={17}/>Note {first.ref}</button>
      </div>
      {!sameChapter&&<small>Study, compare and note start at the first verse. The full reading is listed above.</small>}
    </>}
  </div>
}
function StudyCard({card,edition}){
  return <article className="along-card">
    <div className="along-card-kicker"><span className="along-relation">{studyAlongRelationLabels[card.type]||card.type}</span><span className="along-confidence">{card.confidence==='official'?'Official reading metadata':'Editorial context'}</span></div>
    <h4>{card.title}</h4><p>{card.body}</p>
    {card.references.map(ref=><Reading key={ref.startId+'-'+ref.endId} reference={ref} edition={edition}/>)}
    {card.question&&<div className="along-question"><span className="overline">Think about</span><p>{card.question}</p></div>}
    <div className="along-sources"><span className="overline">Sources</span>{card.sourceIds.map(id=><Evidence key={id} id={id}/>)}</div>
  </article>
}
export function StudyAlong({episode=1,studyEdition}){
  const {lang,open,amend}=useApp()
  const current=studyAlongEpisodes.find(e=>e.episode===episode)||studyAlongEpisodes[0]
  const edition=Object.hasOwn(versions,studyEdition)?studyEdition:Object.hasOwn(versions,lang)?lang:'drc'
  const setEdition=value=>amend({studyEdition:value})
  const [progress,setProgress]=useState(readStudyAlongProgress)
  const [status,setStatus]=useState('')
  const done=progress.includes(current.id)
  function toggle(){
    const next=done?progress.filter(id=>id!==current.id):[...progress,current.id]
    setProgress(next)
    setStatus(writeStudyAlongProgress(next)?(done?'Episode marked unstudied.':'Episode marked studied on this device.'):'Session updated. Device storage is unavailable.')
  }
  function move(to){amend({episode:to});setStatus('')}
  return <Sheet title="Study Along" wide interfaceControl>
    <div className="along-head">
      <span className="along-brand-icon"><Clapperboard aria-hidden="true"/></span>
      <div><span className="overline">Independent Scripture companion · Season 1</span><h3>The Chosen Study Along</h3>
      <p>Study Scripture and historical context alongside a series episode. This independent guide is not an official adaptation or a transcript. Watch separately through the links below.</p></div>
    </div>
    <div className="along-layout">
      <aside className="along-episodes" aria-label="Season 1 episodes">
        <div className="along-progress"><strong>{progress.length} of 8 studied</strong><progress value={progress.length} max={8} aria-label="Season 1 study progress"/></div>
        <label className="along-mobile-selector">Choose episode<select value={current.episode} onChange={event=>move(Number(event.target.value))}>
          {studyAlongEpisodes.map(e=><option key={e.id} value={e.episode}>{e.episode}. {e.title}{progress.includes(e.id)?' · Studied':''}</option>)}
        </select></label>
        <div role="group" aria-label="Choose episode" className="along-episode-list">
          {studyAlongEpisodes.map(e=><button className="along-episode" key={e.id} aria-current={current.id===e.id?'true':undefined} onClick={()=>move(e.episode)}>
            <span className="along-episode-number">{String(e.episode).padStart(2,'0')}</span><span><small>Episode {e.episode}</small><strong>{e.title}</strong></span>{progress.includes(e.id)?<Check size={17} aria-label="Studied"/>:<ChevronRight size={15} aria-hidden="true"/>}
          </button>)}
        </div>
      </aside>
      <section className="along-content" aria-labelledby="along-episode-heading">
        <div className="along-episode-title"><span className="overline">Season 1 · Episode {current.episode} of 8</span><h3 id="along-episode-heading">{current.title}</h3></div>
        <div className="along-tags">{current.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
        <div className="along-official-links"><span className="overline">Official viewing & discussion links</span><Evidence id={current.episodeSource}/><Evidence id={current.roundtableSource}/><small>Links open a separate website only when selected. The episode is not embedded or downloaded here.</small></div>
        <div className="along-editions"><span className="overline">Scripture edition</span><Choice value={edition} change={setEdition} label="Study Along edition" options={editionNames}/></div>
        <details className="along-spoilers" key={current.id}>
          <summary>Open episode study notes · may contain spoilers</summary>
          <p>{current.summary}</p>
          <div className="along-evidence-legend"><strong>How to read the labels</strong><p>Official related reading identifies material linked by the official source, not a claim that every scene follows the text. Suggested context and historical or Catholic interpretation are separately identified; the series is a dramatization.</p></div>
          <div className="along-cards">{current.cards.map(card=><StudyCard key={card.id} card={card} edition={edition}/>)}</div>
        </details>
        <div className="along-explore"><span className="overline">Keep exploring</span><div className="actions"><button className="pill" onClick={()=>open('atlas')}><Compass size={18}/>Explore Bible Atlas</button><button className="pill" onClick={()=>open('journal')}><NotebookPen size={18}/>Open Journal</button></div><small>The Atlas is a general Scripture geography tool, not a map of verified episode scenes.</small></div>
        <div className="along-completion"><button className="primary" aria-pressed={done} onClick={toggle}><Check size={19}/>{done?'Mark unstudied':'Mark episode studied'}</button><small role="status" aria-live="polite">{status||'Study progress stays on this device, separate from the Bible journal backup.'}</small></div>
        <div className="along-paging"><button className="pill" disabled={current.episode===1} onClick={()=>move(current.episode-1)}><ChevronLeft/>Previous episode</button><button className="pill" disabled={current.episode===8} onClick={()=>move(current.episode+1)}>Next episode<ChevronRight/></button></div>
      </section>
    </div>
  </Sheet>
}
