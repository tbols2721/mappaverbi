import MeaningEntry,{pilotBook,pilotVerse} from './MeaningEntry.jsx'
import VerseMeaningEntry from './VerseMeaningEntry.jsx'
import {verseMeaningAt} from './verseMeaningIndex.js'
import PerspectivesPanel from './PerspectivesPanel.jsx'
import {archiveForPassage} from './historicalArchiveRoutes.js'
import BaptistStudyEntry from './BaptistStudyEntry.jsx'
import RomanContextEntry from './RomanContextEntry.jsx'
import { ChurchLink, Reception } from './Reception.jsx'
import { receptionFor } from './reception.js'
import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import { BookOpen,ChevronLeft,ChevronRight,Landmark,ScrollText } from 'lucide-react'
import { mapFor } from './bibleMaps.js'
import { HistoricalMap } from './StudyNotes.jsx'
import { RelatedPaths } from './Paths.jsx'
import {AnnotatedVerse} from './AnnotatedVerse.jsx'
import { RelatedStudy, StudyMapLink } from './RelatedStudy.jsx'
import { useApp, Sheet, Choice, Refs, Row, Source } from './ui.jsx'
import bookNotes from './bookNotes.js'
import haydock from './haydock.json'
import { commonTerms, coordinates, loadVolume, nearestNotes, notesAt, passage } from './verseStudy.js'
import { Comparison, Historical, InContext, LanguageNotes, LanguageSource, JumpTo, EditionReading } from './StudyNotes.jsx'
import {chapterGuide} from './chapterStudy.js'
import {guides} from './verseGuides.js'
import { parallels, guideFor, john } from './exegesis.js'
import { catalog, entryByID } from './church.js'
import { people } from './people/index.js'
import file from './cross.bin?url'
import links from './links.json'
import { WorkspacePassage, ReferenceRail, ConnectionPanel, ComparedPassage, workspaceConnection } from './StudyWorkspace.jsx'

const ccc='https://www.vatican.va/content/catechism/en/part_one/section_one/chapter_two/article_3/iii_the_holy_spirit%2C_interpreter_of_scripture.html'
const archive='https://www.newadvent.org/fathers/'
// Keep legacy view tokens for shared links, but present four purposeful groups.
const options={guide:'Understand',links:'Connections',setting:'History & map',texts:'Sources'}
const viewGroup={guide:'guide',context:'guide',reading:'guide',links:'links',setting:'setting',texts:'texts',fathers:'texts'}
let table
function getTable(){
  return table??=fetch(file).then(r=>{
    if(!r.ok)throw new Error('Reference index unavailable')
    return r.arrayBuffer()
  }).then(data=>new DataView(data)).catch(e=>{table=null;throw e})
}
function Patristic({v,modern}){
  const id=v?.id||'',n=modern?.c*1000+modern?.n
  const texts=[]
  if(id.startsWith('John.'))for(const [i,start,end] of john)if(n>=start&&n<=end){
    texts.push(['Augustine · Tractate '+i+' on John','1701'+String(i).padStart(3,'0')])
  }
  if(id.startsWith('Ps.')&&modern)texts.push(['Augustine · Exposition on Psalm '+modern.c,'1801'+String(modern.c).padStart(3,'0')])
  if(id.startsWith('Matt.16.')&&v.n>=13)texts.push(['John Chrysostom · Homily 54 on Matthew','200154'])
  if(id.startsWith('1Cor.11.')&&v.n>=17)texts.push(['John Chrysostom · Homily 27 on First Corinthians','220127'])
  return texts.map(([title,url])=><div key={url}><Source href={archive+url+'.htm'}>{title}</Source></div>)
}

function StudyDisclosure({id,title,initialOpen=false,children}){
  const {panel,amend}=useApp()
  const expanded=panel?.studyDisclosures?.[id]??initialOpen
  return <details className="flow-study-section" open={expanded} onToggle={event=>{
    if(event.currentTarget.open!==expanded)amend({studyDisclosures:{...panel?.studyDisclosures,[id]:event.currentTarget.open}})
  }}><summary>{title}</summary>{expanded&&children}</details>
}
export function BibleStudy({verse,edition,view='guide',from,to,linked=false,mapPlace,embedded=false,meaningAllowed=true}){
  const {db,row,lang,open,amend,go,interfaceMode,panel,mode,s}=useApp()
  const workspace=false // Study is a single focused panel, regardless of theme.
  const deep=mode==='deep'||embedded
  const [compareChoice,showCompare]=useState(null)
  const compareOpen=compareChoice??interfaceMode==='crimson'
  const v=db.get(verse)||row, version=edition||lang
  const book=db.books[v.b], [setting,reading,source,topics]=bookNotes[book.code]
  const [data,ready]=useState(null), [error,fail]=useState(false), top=useRef()
  useEffect(()=>{getTable().then(ready).catch(()=>fail(true))},[])
  useLayoutEffect(()=>{
    if(top.current?.parentElement)top.current.parentElement.scrollTop=0
    const rail=top.current.querySelector('.range-rail'),current=rail?.querySelector('[aria-current]')
    if(current)rail.scrollLeft=current.offsetLeft-rail.offsetLeft-rail.clientWidth/2
    const list=top.current.querySelector('.long-lines'),selected=list?.querySelector('[aria-current]')
    if(selected)list.scrollTop=selected.offsetTop-list.offsetTop-list.clientHeight/3
  },[v.id,view,from,to])
  const [loaded,save]=useState(),[jump,showJump]=useState(false)
  const volume=loaded?.code===book.code?loaded:undefined
  useEffect(()=>{
    let active=true
    loadVolume(book.code).then(value=>{if(active)save(value)})
    return ()=>{active=false}
  },[book.code])
  useEffect(()=>showJump(false),[v.id,from,to,view])
  const point=coordinates(db,v,version),{traditional,modern}=point
  const span=passage(db,v,version,from,to)
  const entry=guides[traditional?.id]
  const study=receptionFor(traditional||v)
  const localArchive=archiveForPassage(traditional?.id)
  const detail=notesAt(volume,point)
  const chapter=chapterGuide(traditional), map=mapFor(traditional||v)
  function chapterBackground(){
    if(!chapter)return null
    return <section className="chapter-guide">
      <span className="overline">Passage context · {chapter.range?book.name+' '+chapter.range:db.chapters[traditional.ci].label}</span>
      <h4>{chapter.title}</h4><p>{chapter.text}</p>
      {chapter.url?<Source href={chapter.url}>{chapter.label}</Source>:<Refs ids={[chapter.ref]} />}
    </section>
  }
  const named=detail.haydock.length||detail.challoner.length
  const nearby=!entry&&!named&&!detail.phrases.length&&nearestNotes(db,volume,point)
  const hayRefs=detail.links.filter(id=>id!==entry?.[1])
  function choose(x,tab='guide'){
    const keep=span.range&&x.ci===v.ci&&x.n>=from&&x.n<=to
    amend({verse:x.id,edition:version,view:tab,from:keep?from:undefined,to:keep?to:undefined,...(x.id!==v.id?{mapPlace:null,studyDisclosures:{},meaningSelection:null}:{}),...(['context','reading','fathers'].includes(tab)?{studyDisclosures:{...(x.id===v.id?panel?.studyDisclosures:{}),[tab]:true}}:{})})
  }
  const context={v,version,passage:span,choose}
  const numberNote=version==='vul'&&traditional&&traditional!==v?
    <small className="number-note">The Vulgate divides this saying differently. The study follows {traditional.ref} in Douay–Rheims.</small>:traditional&&modern&&traditional!==modern?
    <small className="number-note">Compare {traditional.ref} in Douay–Rheims with {modern.ref} in KJV. Numbering and verse boundaries vary by edition.</small>:null
  const connection=(embedded||workspace)&&workspaceConnection(db,traditional,embedded?'crimson':'emerald')
  const note=traditional&&guideFor(traditional)
  const related=note&&entryByID.get(note[8])
  const {sources,words}=parallels(data,db,v,version)
  const selected=Object.hasOwn(viewGroup,view)?view:'setting',group=viewGroup[selected]
  const hay=traditional?'https://haydockcommentary.com/'+haydock[v.b]+'-'+traditional.c:'https://haydockcommentary.com/'
  const shift=direction=>{const next=db.step(v,version,direction);if(next)choose(next,view)}
  const chapters=(source.endsWith('/0')&&source.includes('usccb.org/bible/')&&!['Esth','Dan','Joel','Mal','Bar','Tob','Sir','Jdt','1Macc','2Macc','Wis','Song','1Chr','2Chr','1Sam','2Sam','1Kgs','2Kgs','Ezra','Neh'].includes(book.code))
  function commentary(){
    return <>
      <div><Source href={hay}>Haydock · {traditional?db.chapters[traditional.ci].label:'Catholic commentary'}</Source></div>
      {chapters&&modern&&<div><Source href={source.slice(0,-1)+modern.c}>USCCB · {db.chapters[modern.ci].label} and notes</Source></div>}
      <div><Source href={source}>USCCB · Book context</Source></div>
      <Patristic v={traditional} modern={modern}/>
      <p className="small">Haydock uses traditional Catholic book names and numbering. The USCCB and some editions of the Fathers use different divisions. Match the words as well as the number.</p>
    </>
  }
  function precise(){
    return entry?<section className="verse-meaning">
      <span className="overline">Mappa Verbi · {traditional.ref}</span><h3>{meaningAllowed&&(pilotVerse(v.id)||verseMeaningAt(db,v.id,version))?'Existing verse guide':'What this verse means'}</h3>
      <p>{entry[0]}</p><Source href={entry[4]}>{entry[3]}</Source>
    </section>:null
  }
  function summary(){
    return detail.summary?<section>
      <span className="overline">{detail.origin}</span>
      <h4>{db.chapters[(traditional||v).ci].label}</h4><p>{detail.summary}</p>
    </section>:null
  }
  const hasPilot=meaningAllowed&&pilotBook(db,v.id),exactPilot=hasPilot&&pilotVerse(v.id)
  const meaning=()=> <MeaningEntry db={db} verse={v.id} edition={version} deep={deep} research={embedded} scale={s.size}
    selection={panel?.meaningSelection} onChange={meaningSelection=>amend({meaningSelection})}
    onPassage={args=>open('study',{...args,overlay:true})}/>
  function explanation(){
    if(entry)return precise()
    if(!volume)return <p role="status">Loading the annotations…</p>
    if(named)return <Historical key={v.id} notes={detail} point={point} hay={hay}/>
    if(detail.phrases.length)return <LanguageNotes notes={detail} point={point}/>
    return <section className="nearby-note">
      {chapter?chapterBackground():<span className="overline">Read this verse in the passage</span>}
      <p className="small">This guide covers the passage around {v.ref}. The collection has no separate annotation for this verse.</p>
      <EditionReading v={v} version={version}/>
      {nearby&&<><h4>Nearby commentary · {nearby.row.ref}</h4>
        <p className="quote">{nearby.row[nearby.edition]}</p>
        {nearby.notes.challoner.length||nearby.notes.haydock.length?
          <Historical key={nearby.row.id} notes={nearby.notes} point={nearby.point} hay={hay}/>:
          <LanguageNotes notes={nearby.notes} point={nearby.point}/>}
        <button className="link" onClick={()=>open('study',{verse:nearby.row.id,edition:nearby.edition})}>Study {nearby.row.ref}</button></>}
    </section>
  }
  function companion(){
    if(entry)return <Comparison entry={entry}/>
    const other=hayRefs.length?db.get(hayRefs[0]):sources[0]||words[0]
    if(!other)return <section><h4>Related Scripture</h4><Refs ids={topics}/></section>
    const k=hayRefs.length||!sources.length?'drc':version
    const match=commonTerms(v[k]||v[version],other[k])
    return <section className="companion">
      <span className="overline">{hayRefs.length?'Cited in Haydock':sources.length?'OpenBible · Cross-reference':'Shared wording · Suggested comparison'}</span>
      <Row title={other.ref+' · '+k.toUpperCase()} sub={other[k]} icon={BookOpen} onClick={()=>open('study',{verse:other.id,edition:k})}/>
      {!!match.length&&<small className="small">Words in both texts · {match.join(', ')}</small>}
      <button className="link" onClick={()=>choose(v,'links')}>All cross-references</button>
    </section>
  }
  useEffect(()=>{
    if(embedded||!['study','deep'].includes(mode))return
    function keys(e){
      if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target instanceof Element&&e.target.closest('input,textarea,select,[contenteditable=true]'))return
      if(!top.current?.closest('dialog[open]'))return
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();shift(e.key==='ArrowLeft'?-1:1)}
      if(e.key.toLowerCase()==='v'){e.preventDefault();choose(v,'guide')}
      if(e.key.toLowerCase()==='e'){e.preventDefault();top.current?.querySelector('.choose-reference')?.focus()}
    }
    window.addEventListener('keydown',keys)
    return ()=>window.removeEventListener('keydown',keys)
  },[embedded,mode,v,version,view,from,to])
  function changeEdition(k){
    if(k===version)return
    const parallel=db.parallel(v,version,k)
    if(parallel?.[k])amend({verse:parallel.id,edition:k,view:selected,from:undefined,to:undefined})
  }
  const body=<div ref={top} className={'bible-study'+(workspace?' study-workspace':'')}>
      <div className="study-main">
      <div className="bar study-steps">
        <button className="icon" aria-label="Study previous verse" disabled={!db.step(v,version,-1)} onClick={()=>shift(-1)}><ChevronLeft/></button>
        <button className="choose-reference" aria-label="Change study passage" aria-expanded={jump} onClick={()=>showJump(!jump)}>{v.ref} · {version.toUpperCase()} <ChevronRight size={16}/></button>
        <button className="icon" aria-label="Study next verse" disabled={!db.step(v,version,1)} onClick={()=>shift(1)}><ChevronRight/></button>
      </div>
      {jump&&<JumpTo edition={version}/>}
      {workspace&&<div role="group" aria-label="Study edition" className="workspace-editions">
        {Object.entries({drc:'DRC',vul:'Vulgate',cpdv:'CPDV',kjv:'KJV',web:'WEB'}).map(([k,label])=>
          <button key={k} aria-pressed={version===k} disabled={!db.parallel(v,version,k)?.[k]} onClick={()=>changeEdition(k)}>{label}</button>)}
      </div>}
      {span.range&&<div className="range-rail">
        <strong>{span.label}</strong>
        {span.lines.map(x=><button className="number" key={x.id} aria-label={'Go to verse '+x.n} aria-current={x===v?'true':undefined} onClick={()=>choose(x,view)}>{x.n}</button>)}
      </div>}
      {workspace?<WorkspacePassage v={v} version={version} span={span} choose={choose} view={view}/>:<p className="quote study-verse"  lang={version==='vul'?'la':'en'}><AnnotatedVerse verseId={v.id} edition={version} text={v[version]} enabled/></p>}
      {numberNote}
      <div className="actions study-actions">
        {linked&&<button className="primary" onClick={()=>go(v,version)}>Read verse</button>}
        <button className="pill" onClick={()=>open('chapter',{start:v.id,edition:version})}><BookOpen/>Read chapter</button>
        <button className="pill" onClick={()=>open('compare',{start:v.id,edition:version})}>Compare</button>
        <button className="pill" onClick={()=>open('note',{start:v.id,edition:version})}>Note</button>
      </div>
      <div className="flow-context-actions"><RelatedStudy verse={v.id} edition={version}/><StudyMapLink verse={v.id} edition={version}/></div>
      {deep&&<details className="study-depth-note"><summary>Deep study</summary><p>Investigate the text, historical setting and different source perspectives. Editorial interpretation is separate from the historical record.</p></details>}
      <Choice label="Bible study section" options={options} value={group} change={view=>amend({view,verse:v.id,edition:version})}/>
      {workspace&&compareOpen&&<ComparedPassage connection={connection}/>}
      {volume?.failed&&<small role="alert">Some annotations could not load. Reconnect and reopen this study.</small>}
      <div key={v.id+'-'+group} className="notes-body">
      {group==='guide'&&<><div className="guide-columns">
        <div className="study-flow">
          <VerseMeaningEntry db={db} verse={v.id} edition={version} enabled={meaningAllowed}/>
          {exactPilot?<>{meaning()}<StudyDisclosure id="legacy-meaning" title="Existing verse guide and commentary">{explanation()}</StudyDisclosure></>:<>{explanation()}{hasPilot&&<StudyDisclosure id="pilot-context" title="Source-choice book and chapter studies">{meaning()}</StudyDisclosure>}</>}
          <ChurchLink study={study} onClick={()=>choose(v,'fathers')}/>
          <RelatedPaths verse={traditional}/>
          {note&&<section><span className="overline">Passage · {db.chapters[traditional.ci].label}, verses {note[1]}–{note[2]}</span>
            <h3>{note[3]}</h3><p>{note[4]}</p>
            <button className="link" onClick={()=>choose(v,'reading')}>Explore the interpretation</button></section>}
          {chapter&&(entry||named||!!detail.phrases.length)?chapterBackground():!chapter&&!note&&summary()}
          {companion()}
          <section><span className="overline">Historical setting · {book.name}</span><p>{setting}</p>
            <button className="link" onClick={()=>choose(v,'setting')}>More history and sources</button></section>
          {!entry&&!named&&<section><h4>Catholic reading of {book.name}</h4><p>{reading}</p><Source href={source}>USCCB · Book context</Source></section>}
        </div>
        {!!(entry||named||linked&&traditional?.vul&&version!=='vul')&&<aside className="study-flow study-depth-evidence">
          <StudyDisclosure id="text-evidence" title="Language and historical commentary" initialOpen={deep}>
            {!!(entry||named)&&<LanguageNotes notes={detail} point={point}/>}
            {!!entry&&<Historical notes={detail} point={point} hay={hay}/>}
            {linked&&traditional?.vul&&version!=='vul'&&<section><span className="overline">Clementine Vulgate</span><p className="quote" lang="la">{traditional.vul}</p></section>}
          </StudyDisclosure>
        </aside>}
      </div>
      <StudyDisclosure id="context" title="Read in context" initialOpen={selected==='context'||deep}><div className="guide-columns">
        <InContext {...context} full/>
        <aside className="study-flow">

          {detail.introduction&&<section><h4>How the chapter unfolds</h4><p>{detail.introduction}</p><LanguageSource/></section>}
          <EditionReading v={v} version={version}/>
        </aside>
      </div></StudyDisclosure>
      {deep&&<StudyDisclosure id="perspectives" title="Perspectives & law · reviewed sample"><PerspectivesPanel db={db} verseId={v.id} edition={version} onNavigate={({verseId,edition})=>open('study',{verse:verseId,edition,linked:true,overlay:true})}/></StudyDisclosure>}
      <StudyDisclosure id="reading" title="Interpretation and theology" initialOpen={selected==='reading'}>
        {note&&<><span className="overline">Passage study · {db.chapters[traditional.ci].label}, verses {note[1]}–{note[2]}</span>
          <h3>Catholic interpretation of this passage</h3><p>{note[5]}</p><Refs ids={note[6]}/>
          <Source href={links.ccc}>Catechism · §§{note[7]}</Source>
          {related&&<Row title={related.entry.name} sub="Explore the Church’s teaching in its historical setting" icon={Landmark}
            onClick={()=>open('church',{group:related.group,subject:related.entry.id})}/>}</>}
        <h3>Reading {book.name} as a whole</h3><p>{reading}</p><Refs ids={topics}/>
        <p className="small">The study notes are editorial. Begin with the author’s historical setting and literary form. Read the passage in the unity of Scripture and in the living Tradition of the Church.</p>
        <Source href={ccc}>Catechism · §§109–119</Source>
        <button className="link" onClick={()=>choose(v,'texts')}>Explore commentary sources</button>
      </StudyDisclosure></>}
      {group==='setting'&&<div className="people-columns">
        <section><h3>Historical setting · {book.name}</h3><p>{setting}</p>
          <BaptistStudyEntry verse={v.id} edition={version}/>
          <RomanContextEntry verse={v.id} edition={version} from={from} to={to} depth={embedded?'research':mode==='deep'?'deep':'study'}/>
          <ChurchLink study={study} onClick={()=>choose(v,'fathers')}/>
          <RelatedPaths verse={traditional}/>
          {chapterBackground()}{summary()}
          {detail.introduction&&<section><h4>Chapter context · {db.chapters[modern.ci].label}</h4><p>{detail.introduction}</p><LanguageSource/></section>}
          {note&&<><h4>{note[3]}</h4><p>{note[4]}</p></>}
          <Source href={source}>USCCB · Book context</Source></section>
        <aside className="records"><h3>Catholic reading</h3><p>{note?note[5]:reading}</p>
          <button className="link" onClick={()=>choose(v,'reading')}>Explore the interpretation</button>
          <Refs ids={(note?note[6]:topics).slice(0,3)}/>
          {map&&<HistoricalMap map={map} mapPlace={mapPlace}/>}</aside>
      </div>}
      {group==='links'&&<>
        {entry&&<Comparison entry={entry}/>}
        {embedded&&connection?.reverse&&<section><span className="overline">Editorial reciprocal reference · Douay–Rheims</span><ConnectionPanel v={v} connection={connection} mode="crimson" onCompare={()=>showCompare(!compareOpen)} compared={compareOpen} choose={choose}/>{compareOpen&&<ComparedPassage connection={connection}/>}</section>}
        {!!hayRefs.length&&<section><h3>References in Haydock</h3><p className="small">The historical commentary cites these passages in the Douay–Rheims numbering.</p>
          {hayRefs.map(id=><Row key={id} title={db.get(id).ref} sub={db.get(id).drc} icon={BookOpen}
            onClick={()=>open('study',{verse:id,edition:'drc'})}/>)}</section>}
        {!data&&!error&&<p role="status">Loading cross-references…</p>}
        {error&&<p role="alert">The reference index could not load. Reconnect and reopen this study. The book links below remain available.</p>}
        {note&&<><h3>Passage parallels</h3><Refs ids={note[6]}/></>}
        {!!sources.length&&<><h3>Cross-references for {v.ref}</h3>
          <p className="small">Ranked by OpenBible contributors. These use a 66-book index. Psalm numbers are adjusted for the selected edition. Verse boundaries can vary. A link to a range opens its first verse.</p>
          {sources.map(x=><Row key={x.id} title={x.ref+' · '+version.toUpperCase()} sub={x[version]} icon={BookOpen}
             onClick={()=>open('study',{verse:x.id,edition:version})}/>)}</>}
        {!!words.length&&<><h3>Shared wording · Douay–Rheims</h3>
          <p className="small">An automatic match on uncommon words can suggest a comparison. It does not establish a quotation or a shared meaning.</p>
          {words.map(x=><Row key={x.id} title={[x.ref,...commonTerms(traditional?.drc||'',x.drc)].join(' · ')} sub={x.drc} onClick={()=>open('passage',{id:x.id})}/>)}</>}
        <h3>Related to {book.name}</h3><Refs ids={topics}/>
        <div className="sources"><Source href="https://www.openbible.info/labs/cross-references/">OpenBible · Cross-references, adapted and ranked</Source><Source href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</Source></div>
      </>}
      {group==='texts'&&<>
        {embedded&&hasPilot&&<StudyDisclosure id="meaning-source" title="Source-choice study and evidence">{meaning()}</StudyDisclosure>}
        <StudyDisclosure id="commentary" title="Commentary extracts and sources" initialOpen={selected!=='fathers'}>
        <Historical notes={detail} point={point} hay={hay}/>
        {!named&&!(panel?.studyDisclosures?.fathers??selected==='fathers')&&explanation()}
        <h3>Read the commentaries</h3>{commentary()}
        <h3>Historical primary documents</h3>
        {localArchive&&<Row icon={ScrollText} title={localArchive.label} sub="Contextual reading, not independent confirmation of Scripture" onClick={()=>open('historicalArchive',{archiveId:localArchive.archiveId,archivePart:localArchive.archivePart})}/>}
        <Row icon={ScrollText} title="Historical documents" sub="Browse reviewed Jewish and Roman primary-source text editions" onClick={()=>open('historicalArchive')}/>
        <h3>In the study library</h3>
        {Object.entries(catalog).map(([group,items])=>items.filter(x=>x.refs?.includes(traditional?.id)).map(x=>
          <Row key={x.id} title={x.name} icon={ScrollText} sub={x.dates} onClick={()=>open('church',{group,subject:x.id})}/>))}
        {people.filter(x=>x.refs.includes(traditional?.id)).map(x=><Row key={x.id} title={x.name} sub={x.title} onClick={()=>open('apostles',{person:x.id})}/>)}
        <Row icon={BookOpen} title="Guided studies" sub="Explore Scripture with maps, historical notes and review questions" onClick={()=>open('paths')}/>
        <Row icon={BookOpen} title="Catholic study paths"  sub="Study the sacraments, Mary, the Church and other topics with the Catechism" onClick={()=>open('topics')}/>
        <div className="sources"><Source href={archive}>Church Fathers · Works by author</Source><Source href={ccc}>Catechism · Interpreting Scripture</Source></div>
        </StudyDisclosure>
      <StudyDisclosure id="fathers" title="Early Church sources and reception" initialOpen={selected==='fathers'||deep}><Reception study={study} point={point} entry={entry} setting={setting} bookSource={source} verse={v} version={version} choose={choose}>
        <Patristic v={traditional} modern={modern}/>
      </Reception></StudyDisclosure></>}
      </div>
      {workspace&&<footer className="workspace-keys" aria-label="Keyboard shortcuts">
        <span><kbd>←</kbd> <kbd>→</kbd> Change verse</span><span><kbd>E</kbd> Change edition</span>
        <span><kbd>V</kbd> Verse guide</span><span><kbd>/</kbd> Search</span><span><kbd>Ctrl/Cmd K</kbd> Search</span>
      </footer>}
      </div>
      {workspace&&<ConnectionPanel v={v} connection={connection} mode="study" onCompare={()=>showCompare(!compareOpen)} compared={compareOpen} choose={choose}/>}
    </div>
  return embedded?body:<Sheet title={linked?v.ref:'Bible study'} wide workspace={workspace} interfaceControl>{body}</Sheet>
}
