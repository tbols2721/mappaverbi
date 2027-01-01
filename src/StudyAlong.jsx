import {useState,useLayoutEffect,useRef} from 'react'
import {BookOpen, Check, Clapperboard, Compass, Layers, NotebookPen, ChevronRight, ChevronLeft} from 'lucide-react'
import {useApp, Sheet, Source, Choice} from './ui.jsx'
import {versions} from './scripture.js'
import {StudyMapLink} from './RelatedStudy.jsx'
import {studyAlongEpisodes,studyAlongSeasons,studyAlongSources,studyAlongRelationLabels,resolveStudyAlongReference,referenceForEdition,episodeToken,studyAlongUpcomingFilms,prayerGlossary,prayerGlossaryEvidenceLabels} from './studyAlongCatalog.js'
import {readStudyAlongProgress,writeStudyAlongProgress} from './studyAlongProgress.js'
import './study-along.css'

const editionNames={drc:'DRC',vul:'Vulgate',cpdv:'CPDV',kjv:'KJV',web:'WEB'}
const sourceKinds={'official-episode':'Official episode','official-catalog':'Official catalog','official-roundtable':'Official Roundtable','official-aftershow':'Official Aftershow','distributor':'Distributor listing','scripture':'Scripture','jewish-text':'Jewish text','catholic-teaching':'Catholic teaching','historical-study':'Historical study','historical-context':'Historical context','historical-text':'Historical text'}
function Evidence({id}){
  const source=studyAlongSources[id]
  if(!source)return null
  return <div className="along-source-entry"><Source href={source.url}>{source.label}</Source>
    <small>{sourceKinds[source.kind]||String(source.kind||'Reference').replaceAll('-',' ')}{source.checked?' · Checked '+source.checked:''}</small>
  </div>
}
function Reading({reference,edition}){
  const {db,open}=useApp()
  const mapping=referenceForEdition(reference,edition)
  const resolved=resolveStudyAlongReference(db,reference,edition)
  const first=resolved.rows[0],last=resolved.rows.at(-1)
  const sameChapter=first&&last&&first.ci===last.ci
  const span=sameChapter&&first.n<last.n?{from:first.n,to:last.n}:{}
  const start=first?.id
  return <div className="along-reading">
    <strong>{mapping?mapping.label:reference.label+' (source reference)'}</strong> <small>{editionNames[edition]}</small>
    {!resolved.available?<p className="small" role="status">{mapping?'The complete selected reading is not available in this edition.':'There is no audited reference mapping for this edition.'} Choose a different edition to open or compare it.</p>:<>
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
function StudyCard({card,edition,prayer=false,episodeLabel}){
  return <article className="along-card" id={card.id} tabIndex={-1}>
    {episodeLabel&&<span className="overline along-card-origin">{episodeLabel}</span>}
    <div className="along-card-kicker"><span className="along-relation">{studyAlongRelationLabels[card.type]||card.type}</span><span className="along-confidence">{card.confidence==='official'?'Official reading metadata':'Editorial context'}</span></div>
    <h4>{card.title}</h4>
    {prayer&&<div className="along-prayer-evidence"><strong>{prayerGlossaryEvidenceLabels[card.evidence]}</strong><p>{card.witnessDate}</p></div>}
    <p>{card.body}</p>
    {card.sourceLimit&&<div className="along-evidence-legend"><strong>Limits of the evidence</strong><p>{card.sourceLimit}</p></div>}
    {card.sceneEvidence==='unverified'&&<small className="along-scope">Occurrence in a particular show scene is not verified.</small>}
    {card.references.map(ref=><Reading key={ref.startId+'-'+ref.endId} reference={ref} edition={edition}/>)}
    <StudyMapLink edition={edition} refs={card.references.map(ref=>referenceForEdition(ref,edition)?.startId).filter(Boolean)}/>
    {card.question&&<div className="along-question"><span className="overline">Think about</span><p>{card.question}</p></div>}
    <div className="along-sources"><span className="overline">Sources</span>{card.sourceIds.map(id=><Evidence key={id} id={id}/>)}</div>
  </article>
}
function EditionChoice({edition,setEdition}){
  return <div className="along-editions"><span className="overline">Scripture edition</span><Choice value={edition} change={setEdition} label="Study Along edition" options={editionNames}/></div>
}
function PrayerLibrary({prayerId,edition,setEdition,choose,query='',family='',setQuery,setFamily}){
  const titleRef=useRef(null)
  const last=useRef(null)
  useLayoutEffect(()=>{
    if(prayerId&&last.current!==prayerId){titleRef.current?.scrollIntoView({block:'start'});titleRef.current?.focus({preventScroll:true})}
    last.current=prayerId
  },[prayerId])
  const families=[...new Set(prayerGlossary.map(item=>item.family))]
  const selected=prayerGlossary.find(item=>item.id===prayerId)
  const needle=query.trim().toLowerCase()
  const results=prayerGlossary.filter(item=>(!family||item.family===family)&&[item.title,item.family,item.body].join(' ').toLowerCase().includes(needle))
  return <div className="along-layout">
    <aside className="along-episodes along-prayer-directory" aria-label="Prayer library directory">
      <label className="along-select-label">Search prayers<input type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Name or topic"/></label>
      <label className="along-select-label">Prayer category<select value={family} onChange={event=>setFamily(event.target.value)}>
        <option value="">All categories</option>{families.map(name=><option key={name}>{name}</option>)}
      </select></label>
      <p className="small" role="status">{results.length} of {prayerGlossary.length} entries</p>
      <label className="along-prayer-picker along-select-label">Choose prayer<select value={results.some(item=>item.id===selected?.id)?selected.id:''} onChange={event=>choose(event.target.value)}>
        <option value="">Choose an entry</option>{results.map(item=><option key={item.id} value={item.id}>{item.title}</option>)}
      </select></label>
      <ul className="along-prayer-list">{results.map(item=><li key={item.id}><button className="along-episode" aria-current={selected?.id===item.id?'true':undefined} onClick={()=>choose(item.id)}><BookOpen size={16}/><span><strong>{item.title}</strong><small>{item.family}</small></span><ChevronRight size={15}/></button></li>)}</ul>
      {!results.length&&<p className="small">No matching prayers. Change the search or category.</p>}
    </aside>
    <section className="along-content" aria-labelledby="along-prayer-heading">
      <div className="along-detail-heading"><span className="overline">Prayer library · {selected?.family||'Research'}</span><h3 id="along-prayer-heading" ref={titleRef} tabIndex={-1}>{selected?.title||'Choose a prayer'}</h3>
      <details className="flow-help"><summary>About this evidence</summary><p>Explore prayers and customs alongside biblical texts and dated witnesses. Later sources are distinguished from ancient evidence. These entries are not a transcript of the series or a claim that a prayer occurs in a particular episode.</p></details></div>
      <EditionChoice edition={edition} setEdition={setEdition}/>
      {selected?<StudyCard key={selected.id} card={selected} edition={edition} prayer/>:<div className="along-evidence-legend"><strong>Choose a prayer to study</strong><p>Each entry includes source dates, evidence limits, Scripture references and a reflection question. Related practice does not establish identical wording across time.</p></div>}
    </section>
  </div>
}
export function StudyAlong({season=1,episode=1,section,prayerId,studyEdition,cardId,prayerQuery='',prayerFamily=''}){
  const {lang,open,amend}=useApp()
  const currentSeason=studyAlongSeasons.find(item=>item.season===season)||studyAlongSeasons[0]
  const current=currentSeason.episodes.find(e=>e.episode===episode)||currentSeason.episodes[0]
  const index=studyAlongEpisodes.indexOf(current)
  const edition=Object.hasOwn(versions,studyEdition)?studyEdition:Object.hasOwn(versions,lang)?lang:'drc'
  const setEdition=value=>amend({studyEdition:value})
  const [progress,setProgress]=useState(readStudyAlongProgress)
  const [status,setStatus]=useState('')
  const done=progress.includes(current.id)
  const seasonDone=currentSeason.episodes.filter(e=>progress.includes(e.id)).length
  const prayers=section==='prayers'
  const contentRef=useRef(null),notesRef=useRef(null)
  useLayoutEffect(()=>{
    if(prayers){if(prayerId){const title=document.getElementById('along-prayer-heading');title?.scrollIntoView({block:'start'});title?.focus({preventScroll:true})}return}
    if(!cardId)return
    const card=current.cards.find(item=>item.id===cardId)
    const target=card&&contentRef.current?.querySelector('[id="'+card.id+'"]')
    if(target&&notesRef.current){notesRef.current.open=true;target.scrollIntoView({block:'start'});target.focus({preventScroll:true})}
  },[current.id,cardId,prayers,prayerId])
  function toggle(){
    const next=done?progress.filter(id=>id!==current.id):[...progress,current.id]
    setProgress(next)
    setStatus(writeStudyAlongProgress(next)?(done?'Episode marked unstudied.':'Episode marked studied on this device.'):'Session updated. Device storage is unavailable.')
  }
  function move(to){amend({season:to.season,episode:to.episode,section:null,prayerId:null,cardId:null});setStatus('')}
  function changeSeason(value){const next=studyAlongSeasons.find(item=>item.season===Number(value));if(next?.episodes.length)move(next.episodes[0])}
  function choosePrayer(id){amend({section:'prayers',prayerId:id||null})}
  return <Sheet title="Study Along" wide interfaceControl>
    <div className="along-head flow-compact-head">
      <span className="along-brand-icon"><Clapperboard aria-hidden="true"/></span>
      <div><span className="overline">Independent Scripture companion</span><h3>{prayers?'Prayer library':'The Chosen Study Along'}</h3>
      <details className="flow-help"><summary>About this guide</summary><p>Study Scripture and historical context alongside numbered seasons, Christmas specials and a prayer library. This independent guide is not an official adaptation or a transcript. Watch separately through the links below.</p></details></div>
    </div>
    <div className="along-tabs" role="group" aria-label="Study Along section">
      <button className="pill" aria-pressed={!prayers} onClick={()=>move(current)}><Clapperboard size={17}/>Episodes &amp; specials</button>
      <button className="pill" aria-pressed={prayers} onClick={()=>choosePrayer(prayerId)}><BookOpen size={17}/>Prayer library</button>
    </div>
    {prayers?<PrayerLibrary prayerId={prayerId} edition={edition} setEdition={setEdition} choose={choosePrayer} query={prayerQuery} family={prayerFamily} setQuery={value=>amend({prayerQuery:value})} setFamily={value=>amend({prayerFamily:value})}/>:<div className="along-layout">
      <aside className="along-episodes" aria-label={currentSeason.label+' episodes'}>
        <label className="along-select-label">Choose season<select value={currentSeason.season} onChange={event=>changeSeason(event.target.value)}>
          {studyAlongSeasons.map(item=><option key={item.season} value={item.season}>{item.label} ({item.episodes.length})</option>)}
        </select></label>
        <label className="along-mobile-selector along-select-label">Choose episode<select value={current.episode} onChange={event=>move(currentSeason.episodes.find(e=>e.episode===Number(event.target.value)))}>
          {currentSeason.episodes.map(e=><option key={e.id} value={e.episode}>{e.episode}. {e.title}{progress.includes(e.id)?' · Studied':''}</option>)}
        </select></label>
        <div className="along-progress"><strong>{seasonDone} of {currentSeason.episodes.length} studied</strong><progress value={seasonDone} max={currentSeason.episodes.length} aria-label={currentSeason.label+' study progress'}/></div>
        <div className="along-overall"><small>Overall: {progress.length} of {studyAlongEpisodes.length} studied</small><progress value={progress.length} max={studyAlongEpisodes.length} aria-label="Overall study progress"/></div>
        <div role="group" aria-label="Choose episode" className="along-episode-list">
          {currentSeason.episodes.map(e=><button className="along-episode" key={e.id} aria-current={current.id===e.id?'true':undefined} onClick={()=>move(e)}>
            <span className="along-episode-number">{String(e.episode).padStart(2,'0')}</span><span><small>{e.season===0?'Special':'Episode'} {e.episode}</small><strong>{e.title}</strong></span>{progress.includes(e.id)?<Check size={17} aria-label="Studied"/>:<ChevronRight size={15} aria-hidden="true"/>}
          </button>)}
        </div>
        {currentSeason.season===6&&<details className="along-upcoming"><summary>Announced future films</summary><p className="small">Not released episodes; excluded from study progress.</p>{studyAlongUpcomingFilms.map(film=><div key={film.id}><strong>{film.title}</strong><p className="small">{film.timing}</p><Evidence id={film.sourceId}/></div>)}</details>}
      </aside>
      <section className="along-content" aria-labelledby="along-episode-heading" ref={contentRef}>
        <div className="along-episode-title"><span className="overline">{currentSeason.label} · {current.season===0?'Special':'Episode'} {current.episode} of {currentSeason.episodes.length}</span><h3 id="along-episode-heading">{current.title}</h3></div>
        <div className="along-tags">{current.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
        <div className="along-quick-actions"><EditionChoice edition={edition} setEdition={setEdition}/><button className="pill" aria-pressed={done} onClick={toggle}><Check size={17}/>{done?'Mark unstudied':'Mark episode studied'}</button><small className="along-status" role="status" aria-live="polite">{status||'Study progress stays on this device, separate from the Bible journal backup.'}</small></div>
        <details className="along-spoilers" key={current.id} ref={notesRef}>
          <summary>Open episode study notes · may contain spoilers</summary>
          <p>{current.summary}</p>
          <details className="flow-help"><summary>How to read the labels</summary><p>Official related reading identifies material linked by the official source, not a claim that every scene follows the text. Suggested context, historical evidence and Catholic interpretation are separately identified; the series is a dramatization.</p></details>
          <nav className="along-card-jump" aria-label="Episode study sections">{current.cards.map(card=><button key={card.id} className="pill" onClick={()=>{const target=document.getElementById(card.id);target?.scrollIntoView({block:'start'});target?.focus({preventScroll:true})}}>{card.title}</button>)}</nav>
          <div className="along-cards">{current.cards.map(card=><StudyCard key={card.id} card={card} edition={edition} episodeLabel={episodeToken(current)+' · '+current.title}/>)}</div>
        </details>
        <details className="along-official-links"><summary>Viewing &amp; discussion sources</summary><Evidence id={current.episodeSource}/><Evidence id={current.roundtableSource}/><small>Links open a separate website only when selected. The episode is not embedded or downloaded here.</small></details>
        <div className="along-explore"><span className="overline">Keep exploring</span><div className="actions"><button className="pill" onClick={()=>choosePrayer(null)}><BookOpen size={18}/>Explore prayer library</button><button className="pill" onClick={()=>open('atlas',{layer:'overview'})}><Compass size={18}/>Explore Bible Atlas</button><button className="pill" onClick={()=>open('journal')}><NotebookPen size={18}/>Open Journal</button></div><small>The Atlas is a general Scripture geography tool, not a map of verified episode scenes.</small></div>
        <div className="along-paging"><button className="pill" disabled={index<=0} onClick={()=>move(studyAlongEpisodes[index-1])}><ChevronLeft/>Previous {index>0?episodeToken(studyAlongEpisodes[index-1]):'episode'}</button><button className="pill" disabled={index>=studyAlongEpisodes.length-1} onClick={()=>move(studyAlongEpisodes[index+1])}>Next {index<studyAlongEpisodes.length-1?episodeToken(studyAlongEpisodes[index+1]):'episode'}<ChevronRight/></button></div>
      </section>
    </div>}
  </Sheet>
}
