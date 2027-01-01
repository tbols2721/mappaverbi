import {useEffect,useLayoutEffect,useRef,useState} from 'react'
import {BookOpen,ChevronLeft,ChevronRight,Copy,ScrollText} from 'lucide-react'
import {useApp,Sheet,Source,Row} from './ui.jsx'
import {Dropdown} from './Dropdown.jsx'
import {churchDocuments,churchDocumentEditions} from './churchDocumentIndex.js'
import {churchPath} from './church.js'
import {loadChurchDocument} from './churchDocumentLoader.js'
import {copyText,shareAddress} from './mobile.js'
import './church-documents.css'

export function sectionSource(doc,section){
  const start=Number(section.locator.match(/^pp?\. (\d+)/)?.[1])
  const offset=doc.editionId==='npnf2-xiv-1900'?41:17
  return start>0?doc.sourceUrl.replace(/\/page\/n\d+\//,'/page/n'+(start+offset)+'/'):doc.sourceUrl
}
export const documentLabel=doc=>doc.completeness==='complete'?'Complete selected text':'Excerpt as printed'
export function DocumentLink({doc,group,sub}){
  const {open}=useApp()
  return <Row icon={ScrollText} title={doc.title} sub={sub||documentLabel(doc)+' · '+doc.locator}
    onClick={()=>open('church',{group,subject:doc.ownerId,tab:'writings',document:doc.id,section:doc.sections[0].id})}/>
}
export function LocalDocuments({entry,group}){
  const docs=churchDocuments.filter(doc=>doc.ownerId===entry.id)
  if(!docs.length)return null
  return <section className="church-source-list" aria-label="Offline source documents">
    <h3>Read offline</h3>
    <p className="small">Historical translations with edition, page and provenance. Each entry is a distinct selected document, not complete proceedings.</p>
    {docs.map(doc=><DocumentLink key={doc.id} group={group} doc={doc}/>)}
  </section>
}

export function ChurchDocumentReader({doc,section,group}){
  const {amend,back,stack,tell}=useApp()
  const index=Math.max(0,doc.sections.findIndex(s=>s.id===section)), selected=doc.sections[index]
  const edition=churchDocumentEditions[doc.editionId]
  const [loaded,setLoaded]=useState(null)
  const [failed,setFailed]=useState(false)
  useEffect(()=>{
    let cancelled=false
    setFailed(false)
    loadChurchDocument(doc.id).then(text=>{if(!cancelled)setLoaded(text)}).catch(()=>{if(!cancelled)setFailed(true)})
    return ()=>{cancelled=true}
  },[doc.id])
  const body=loaded?.id===doc.id?loaded.sections.find(item=>item.id===selected.id)?.text:null
  const top=useRef(null)
  useLayoutEffect(()=>{if(top.current)top.current.parentElement.scrollTop=0},[doc.id,selected.id])
  const navigate=section=>amend({section})
  const prior=stack.at(-2)
  const parentView=prior?.name==='church'&&prior.subject===doc.ownerId&&!prior.document
  const returnToSources=()=>parentView?back():amend({document:null,section:null,tab:'writings'})
  async function citation(){
    const path=churchPath({group,subject:doc.ownerId,tab:'writings',document:doc.id,section:selected.id})
    const text=[doc.title+', '+selected.title+'.',edition.title+' ('+edition.year+'), '+selected.locator+'.',edition.editor+'. '+documentLabel(doc)+'.',sectionSource(doc,selected),shareAddress(path)].join('\n')
    try{await copyText(text);tell('Citation copied')}catch{tell('Could not copy citation')}
  }
  return <Sheet title="Historical document" wide>
    <div className="church-document" ref={top}>
      <button className="link" onClick={returnToSources}><ChevronLeft size={16}/> Return to documents</button>
      <span className="overline">Historical translation · {edition.year}</span>
      <h3>{doc.title}</h3>
      <div className="church-document-meta"><span>{documentLabel(doc)}</span><span>{doc.locator}</span></div>
      <p>{doc.notes}</p>
      <details className="church-source-details">
        <summary>Edition and provenance</summary>
        <p>{edition.title}. {edition.editor}. {edition.rights}.</p>
        <p>Historical source, not a modern official translation. Footnotes and separate editorial commentary are not included.</p>
        <Source href={doc.sourceUrl}>Printed edition · {doc.locator}</Source>
        <Source href={edition.transcriptionUrl}>Public-domain transcription</Source>
      </details>
      {doc.sections.length>1&&<div className="church-document-nav" aria-label="Document navigation">
        <button className="icon" aria-label="Previous section" disabled={!index} onClick={()=>navigate(doc.sections[index-1].id)}><ChevronLeft/></button>
        <Dropdown label="Choose document section" value={selected.id}
          items={doc.sections.map(s=>({value:s.id,label:s.title,keywords:s.locator}))} change={navigate}/>
        <button className="icon" aria-label="Next section" disabled={index===doc.sections.length-1} onClick={()=>navigate(doc.sections[index+1].id)}><ChevronRight/></button>
      </div>}
      {body?<article className="church-document-text" aria-label="Historical source text">
        <div className="church-section-meta"><span>Section {index+1} of {doc.sections.length}</span><span>{selected.locator.split(';')[0]}</span></div>
        <h4>{selected.title==='Text'?'Document text':selected.title}</h4>
        {body.split('\n\n').map((p,i)=><p key={i}>{p}</p>)}
      </article>:<p role="status">{failed?'Local historical text unavailable in this copy. Reopen the document or consult the cited printed edition when online.':'Opening local historical text…'}</p>}
      <div className="church-document-footer">
        <Source href={sectionSource(doc,selected)}>Original printed edition · {selected.locator.split(';')[0]}</Source>
        <button className="pill" onClick={citation}><Copy size={16}/>Copy citation</button>
      </div>
      {doc.sections.length>1&&index<doc.sections.length-1&&<Row icon={BookOpen} title={'Read '+doc.sections[index+1].title} sub={'Section '+(index+2)+' of '+doc.sections.length} onClick={()=>navigate(doc.sections[index+1].id)}/>}
    </div>
  </Sheet>
}
