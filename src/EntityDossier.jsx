import {BookOpen,ChevronDown,ChevronRight,MapPin} from 'lucide-react'
import {Source,useApp} from './ui.jsx'
import {dossierFor,resolveDossierReference} from './entityDossiers.js'
import './entity-dossier.css'

function DossierDisclosure({id,title,subtitle,kind,initialOpen,children}){
 const {panel,amend}=useApp(),saved=panel?.studyDisclosures
 const expanded=saved?.[id]??initialOpen
 return <details className="dossier-disclosure" open={expanded} onToggle={e=>{
  if(e.currentTarget.open!==expanded)amend({studyDisclosures:{...saved,[id]:e.currentTarget.open}})
 }}><summary><span><strong>{title}</strong><small>{subtitle}</small></span><ChevronDown aria-hidden="true" size={20}/></summary>
 <div className="dossier-body"><span className="dossier-kind">{kind}</span>{children}</div></details>
}
export default function EntityDossier({entryId,edition}){
 const {db,open}=useApp(),dossier=dossierFor(entryId)
 if(!dossier)return null
 return <section className="entity-dossier" aria-label="Detailed dictionary profile">
  <div className="dossier-lead"><span className="overline">Explore the person</span><h4>{dossier.title}</h4><p className="dossier-period">{dossier.period}</p><p className="dossier-count">{dossier.sections.length} sections · {dossier.sections.find(s=>s.timeline)?.items.length||0} timeline stages</p></div>
  <p className="dossier-scope">{dossier.scope}</p>
  <div className="dossier-sections">
  {dossier.sections.map(section=><DossierDisclosure key={section.id} id={'dossier:'+entryId+':'+section.id} title={section.title} subtitle={section.subtitle} kind={section.kind} initialOpen={false}>
    {section.id==='identity'&&<p>{dossier.summary}</p>}
    <div className={section.timeline?'dossier-timeline':'dossier-items'}>{section.items.map(item=><article className="dossier-item" key={item.title}>
      <h5>{item.title}</h5><p>{item.body}</p>
      {item.references.length>0&&<div className="dossier-ref-list" aria-label={'Scripture: '+item.title}>{item.references.map(r=>{
       const row=resolveDossierReference(db,r,edition)
       return row?<button key={row.id} className="dossier-ref" onClick={()=>open('study',{verse:row.id,edition,linked:true})}>
        <BookOpen aria-hidden="true" size={16}/><span><strong>{row.reference} · {edition.toUpperCase()}</strong><small>{row.label}{row.traditional?' · '+row.traditional+' in DRC':''}</small></span><ChevronRight aria-hidden="true" size={16}/></button>:
        <p className="small" key={r.label}>{r.label} · Selected edition reference unavailable. No substitution.</p>
      })}</div>}
      {item.atlas&&<button className="pill dossier-map" onClick={()=>open('atlas',{layer:'ot-events',otEvent:item.atlas.event,place:item.atlas.place,studyEdition:edition})}><MapPin size={18} aria-hidden="true"/>{item.atlas.label}</button>}
      {item.sourceIds.length>0&&<ul className="dossier-citations">{item.sourceIds.map(id=>{const s=dossier.sources[id];return <li key={id}><Source href={s.url}>{s.label}</Source><small>{s.kind} · {s.locator} · {s.rights}</small></li>})}</ul>}
    </article>)}</div>
  </DossierDisclosure>)}
  </div>
  <p className="small">Read the Scripture directly in the selected edition. External sources open only when you choose a citation. No new name occurrences or historical coordinates are inferred by this profile.</p>
 </section>
}
