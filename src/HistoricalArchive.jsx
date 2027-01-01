import {useEffect,useState} from 'react'
import {BookOpen,ArrowLeft,ChevronRight,ChevronLeft,ScrollText} from 'lucide-react'
import {Sheet,Source,useApp} from './ui.jsx'
import {archiveById,archiveCatalogue,findArchive,safeArchiveSource} from './historicalArchiveData.js'
import {archiveSection} from './historicalArchiveRoutes.js'
import {loadArchiveDocument} from './historicalArchiveLoader.js'
import './historical-archive.css'

function Link({href,children}){const value=safeArchiveSource(href);return value?<div><Source href={value}>{children}</Source></div>:null}
function sourcePeriod(doc){
  if(doc.kind==='jewish')return 'Later rabbinic compilation, around the end of the second or early third century CE.'
  if(doc.author==='Flavius Josephus')return doc.id.startsWith('antiquities')?'Antiquities completed 93–94 CE; events described are earlier.':'First-century CE historical work; written after the events described.'
  if(doc.id==='embassy-38')return 'Philo’s Embassy to Gaius, around 40 CE; the shields incident is earlier.'
  if(doc.id==='annals-15-44')return 'Annals written in the early second century CE, describing the Roman fire of 64 CE and earlier events.'
  if(['claudius-25','nero-16'].includes(doc.id))return 'Lives of the Caesars, about 120 CE, describing events of earlier reigns.'
  if(doc.id==='letters-10-96-97')return 'Correspondence from about 112 CE.'
  return 'Ancient historical text; date uncertain.'
}
function ArchiveText({doc,part,change}){
  const [load,setLoad]=useState({state:'loading'}),[retry,setRetry]=useState(0)
  useEffect(()=>{
    const controller=new AbortController()
    let active=true
    setLoad({state:'loading'})
    const timeout=setTimeout(()=>controller.abort(),15000)
    loadArchiveDocument(doc.id,controller.signal).then(data=>{if(active)setLoad({state:'ready',data})})
      .catch(()=>{if(active)setLoad({state:'error'})}).finally(()=>clearTimeout(timeout))
    return ()=>{active=false;clearTimeout(timeout);controller.abort()}
  },[doc.id,retry])
  const data=load.state==='ready'?load.data:null,section=data?.parts[part-1]
  return <article className="archive-document">
    <header><span className="overline">{doc.kind==='jewish'?'Later rabbinic compilation':'Ancient historical source'} · {doc.language==='he'?'Hebrew':'English translation'}</span>
      <h3>{doc.title}</h3>
      <p>{doc.author} · {doc.edition}</p>
      <p className="small">Edition year: {doc.year}. This is not the ancient composition date.</p>
    </header>
    <section className="archive-source-note"><h4>Edition scope and limitations</h4><p>{doc.locator} · {doc.scope}</p><p><strong>Historical period:</strong> {sourcePeriod(doc)}</p><p>{doc.notes}</p>
      {doc.kind==='jewish'&&<p>The Mishnah is a later rabbinic compilation, not a transcript of first-century law or Temple-era practice. Section numbering varies across traditions.</p>}
      <p>Historical wording and claims are evidence from the author or tradition, not endorsement, independent confirmation, or current religious or legal authority.</p>
    </section>
    {load.state==='loading'&&<p role="status">Verifying the local historical text…</p>}
    {load.state==='error'&&<div role="alert"><p>The local document could not be verified. No unverified text is shown.</p><button className="pill" onClick={()=>setRetry(n=>n+1)}>Try again</button></div>}
    {data&&<>
      {data.notice&&<section className="archive-reuse"><h4>Digital transcription reuse notice</h4><p>{data.notice}</p><button className="link" onClick={()=>{document.getElementById('archive-reuse-terms')?.setAttribute('open','');document.getElementById('archive-reuse-terms')?.scrollIntoView({block:'start'})}}>Full local reuse terms</button> · <Source href="https://www.gutenberg.org/policy/license.html">Online license</Source></section>}
      <div className="archive-part-controls">
        <button className="icon" aria-label="Previous archive section" disabled={part===1} onClick={()=>change(part-1)}><ChevronLeft/></button>
        <label>Source section<select aria-label="Source section" value={part} onChange={e=>change(Number(e.target.value))}>{doc.sections.map((s,i)=><option key={i} value={i+1}>{s.locator}</option>)}</select></label>
        <button className="icon" aria-label="Next archive section" disabled={part===doc.sections.length} onClick={()=>change(part+1)}><ChevronRight/></button>
      </div>
      <p className="small" role="status">Verified local text · Section {part} of {doc.sections.length}</p>
      {part===1&&data.header&&<p className="archive-text">{data.header}</p>}
      <section className="archive-reading" aria-label="Historical source text" key={part}><h4>{section.locator}</h4><div className="archive-text" lang={doc.language} dir={doc.language==='he'?'rtl':'ltr'}>{section.text}</div></section>
      <section className="archive-citation"><h4>Cite this section</h4><p>{doc.author}. {doc.title}. {doc.edition}. {section.locator}.</p><p className="small">Use the edition and locator, not the archive's section number. Compare source wording and textual variants independently.</p></section>
      {data.license&&<details id="archive-reuse-terms"><summary>Full local digital transcription license</summary><p className="archive-text archive-license">{data.license}</p></details>}
    </>}
    <section className="archive-source-note"><h4>Source provenance and rights</h4><p>{doc.rights}. Check local copyright rules.</p>
      <Link href={doc.sourceUrl}>Digital source record</Link>
      <Link href={doc.editionReference||doc.sourceScan}>Historical edition / scan</Link>
      <Link href={doc.rightsUrl}>Edition rights record</Link>
      {doc.contextReferences?.map(url=><Link key={url} href={url}>Research on textual history</Link>)}
      <Link href={doc.kind==='historical'?'https://github.com/tbols2721/mappaverbi/tree/main/documents/historical':'https://github.com/tbols2721/mappaverbi/tree/main/documents/jewish-historical'}>Download source files and manifest</Link>
      <details><summary>Exact archive checksums (SHA-256)</summary><dl className="archive-checksums"><dt>Original source snapshot</dt><dd>{doc.sourceSha256}</dd><dt>Bundled file</dt><dd>{doc.sha256}</dd><dt>Selected source section</dt><dd>{doc.sections[part-1].sha256}</dd></dl><p className="small">Checksums verify bytes against the archive manifest. They do not establish a historical claim as true.</p></details>
      <p className="small">External source sites open only when selected. This reader does not request them automatically.</p>
    </section>
  </article>
}
export default function HistoricalArchive({archiveId,archivePart,archiveQuery='',archiveCategory='all'}){
  const {open,amend,back,stack}=useApp(),doc=archiveById(archiveId)
  const part=archiveSection(archiveId,archivePart)
  const query=typeof archiveQuery==='string'?archiveQuery.slice(0,120):''
  const category=['all','historical','jewish','he'].includes(archiveCategory)?archiveCategory:'all'
  const list=findArchive(query,category)
  const onList=()=>stack.at(-2)?.name==='historicalArchive'&&!stack.at(-2).archiveId?back():amend({archiveId:null,archivePart:null})
  return <Sheet title="Historical documents" wide interfaceControl>
    <div className="archive-reader">
      <div className="archive-heading"><ScrollText size={28} aria-hidden="true"/><div><span className="overline">Primary sources · Local archive</span><h3>{doc?'Historical document reader':'Read the primary sources'}</h3><p>Selected English and Hebrew historical texts, with edition, scope, source and rights. Not Scripture or commentary.</p></div></div>
      {doc?<><button className="pill" onClick={onList}><ArrowLeft size={16}/>All historical documents</button>
        <ArchiveText key={doc.id} doc={doc} part={part} change={n=>amend({archivePart:archiveSection(doc.id,n)})}/></>:<>
        <div className="archive-filters"><label>Search source catalogue<input type="search" aria-label="Search historical documents" maxLength={120} value={query} onChange={e=>amend({archiveQuery:e.target.value})} placeholder="Author, title, edition or subject"/></label>
        <label>Collection<select aria-label="Historical document collection" value={category} onChange={e=>amend({archiveCategory:e.target.value})}><option value="all">All sources</option><option value="historical">Jewish and Roman historical writers</option><option value="jewish">Later Mishnah</option><option value="he">Hebrew texts</option></select></label></div>
        <p role="status">{list.length} of {archiveCatalogue.length} historical documents</p>
        <p className="small">Search covers the catalogue, not every word in the source texts. Only these reviewed archive excerpts are included.</p>
        {!list.length&&<p>No matching historical document.</p>}
        <div className="archive-list">{list.map(d=><button key={d.id} className="row archive-row" onClick={()=>open('historicalArchive',{archiveId:d.id,archivePart:1})}><BookOpen size={22}/><span><strong>{d.title}</strong><small>{d.edition} · {d.language==='he'?'Hebrew':'English'} · {d.sections.length} sections</small></span><ChevronRight size={18}/></button>)}</div>
      </>}
    </div>
  </Sheet>
}
