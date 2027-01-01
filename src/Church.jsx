import { useLayoutEffect,useRef } from 'react'
import { BookOpen, ChevronLeft, ChevronRight, MapPin, ScrollText, Landmark, UsersRound } from 'lucide-react'
import { useApp, Sheet, Choice, Refs, Source, Row } from './ui.jsx'
import { Dropdown } from './Dropdown.jsx'
import { catalog, category, entryByID, sectionNames, directory, documentFor } from './church.js'
import { churchDocuments } from './churchDocumentIndex.js'
import { ChurchDocumentReader, LocalDocuments, DocumentLink } from './ChurchDocuments.jsx'
import { fatherStudies } from './fatherStudies.js'
import { FatherStudy } from './FatherStudy.jsx'
import { Chart } from './Atlas.jsx'
import { layers, places } from './places.js'
import links from './links.json'

const councilViews={life:'Question',writings:'Acts',debate:'Teaching',empire:'Empire',map:'Map'}
const popeGroups=[[49,'Peter to Gelasius I'],[95,'Late antiquity and early Middle Ages'],[155,'The medieval papacy'],[205,'Reform and the Western Schism'],[246,'Renaissance and Reformation'],[267,'From Benedict XIV to Leo XIV']]
function entries(group){
  return catalog[group].map(x=>({
    value:x.id,
    label:(x.number?x.number+'. ':'')+x.name+' · '+x.dates,
    group:x.number?popeGroups.find(([end])=>x.number<=end)[1]:null,
    keywords:[x.issue,x.debate,x.place,x.council,x.empire,x.works?.map(w=>w[0]).join(' ')].join(' ')
  }))
}
const options=Object.fromEntries(Object.keys(category).map(g=>[g,entries(g)]))

function Reading({entry:e,group}){
  const {open}=useApp()
  return <>
    {e.id==='leo'&&<Row icon={ScrollText} title="Study the Tome in full" sub="Six sections with Scripture, commentary and footnotes" onClick={()=>open('tome')}/>}
    {e.id==='peter'&&<><h3>Letters in the Bible</h3><Refs ids={['1Pet.1.1','2Pet.1.1']}/></>}
    <LocalDocuments entry={e} group={group}/>
    <h3>{e.issue?'Related source editions':'Writings and historical testimony'}</h3>
    <p className="small">These additional links open external source editions. Reading notes describe the attribution when it is uncertain.</p>
    {e.works?.map(([title,url,note])=><article className="doc" key={title}>
      <Source href={url}>{title}</Source><p>{note}</p>
    </article>)}
    {e.page&&<article className="doc"><Source href={'https://www.newadvent.org/fathers/'+e.page+'.htm'}>{e.name} · Surviving documents and historical collection</Source><p>{e.read}</p></article>}
    {e.vatican&&<Source href={e.vatican}>Holy See · {e.name}</Source>}
  </>
}
function EntryReferences({entry:e}){
  const entries=[...(e.sources||[e.source].filter(Boolean)),...(e.article?[['Catholic Encyclopedia · Historical biography',e.article]]:[]),...(e.number?[['Holy See · List of pontiffs',directory]]:[])]
  if(!entries.length)return null
  return <details className="father-card-sources"><summary>Context and source references ({entries.length})</summary>
    {entries.map(([label,url])=><Source key={url+label} href={url}>{label}</Source>)}
  </details>
}

function Relatives({entry:e}){
  const {open}=useApp()
  const related=e.related||catalog.councils.filter(c=>c.related.includes(e.id)).map(c=>c.id)
  return <>
    {related.length>0&&<h4>{e.issue?'People to study alongside this council':'Related councils'}</h4>}
    {related.map(id=>{
      const {entry,group}=entryByID.get(id)
      return <Row key={id} icon={Landmark} title={entry.name} sub={entry.dates} onClick={()=>open('church',{group,subject:id})}/>
    })}
    {e.id==='peter'&&<Row icon={UsersRound} title="Peter’s apostolic journeys" sub="Galilee, Jerusalem, Caesarea and Rome" onClick={()=>open('apostles',{person:'peter',view:'map'})}/>}
    {e.id==='chalcedon'&&<Row icon={ScrollText} title="Read Leo’s Tome" onClick={()=>open('tome')}/>}
  </>
}

function MapView({entry:e,group}){
  const {open,amend,panel}=useApp()
  const names=[...new Set([e.place,...(e.related||[]).map(id=>entryByID.get(id).entry.place),
    ...catalog.councils.filter(c=>c.related.includes(e.id)).map(c=>c.place),
    ...(e.id==='peter'?['Bethsaida','Capernaum','Jerusalem','Antioch','Caesarea']:[]),
    ...(group==='fathers'?['Rome','Alexandria','Antioch','Constantinople']:[]),
    ...(group==='popes'?['Milan','Ravenna','Constantinople']:['Rome'])])]
  const active=names.includes(panel.place)?panel.place:names[0]
  return <div className="people-map">
    <Chart key={e.id} active={active} names={names} select={place=>amend({place})}/>
    <div>
      <Dropdown label="Church location" value={active} items={names.map(n=>({label:n,value:n}))} change={place=>amend({place})}/>
      <span className="overline">{active===e.place?'Main location':'Geographic context'}</span>
      <p>{places[active][2]}</p>
      <small>These pins locate cities, sees and related councils. They do not imply that a person traveled to every site.</small>
      <div className="actions"><button className="pill" onClick={()=>open('atlas',{place:active,layer:Object.keys(layers).find(k=>layers[k][1].includes(active))})}><MapPin/>Open in atlas</button></div>
    </div>
  </div>
}

export function Church({group='popes',subject,tab='life',document,section}){
  const {open,amend}=useApp()
  const items=catalog[group]
  const index=Math.max(0,items.findIndex(x=>x.id===subject)),e=items[index]
  const short=group==='popes'&&!e.full
  const title=group==='popes'?(e.number===1?'St. Peter':'Pope '+e.name):e.name
  const tabs=short?{life:'Directory',map:'Map'}:e.issue?councilViews:sectionNames
  const current=Object.hasOwn(tabs,tab)?tab:'life'
  const top=useRef(null)
  const doc=documentFor(group,e.id,document)
  const profile=group==='fathers'?fatherStudies[e.id]:null
  useLayoutEffect(()=>{if(top.current)top.current.parentElement.scrollTop=0},[group,e.id,current])
  const select=id=>amend({subject:id,place:null,tab:current})
  const sources=e.sources||[e.source].filter(Boolean)
  if(doc)return <ChurchDocumentReader doc={doc} section={section} group={group}/>
  return <Sheet title="Fathers, popes and councils" wide>
    <div className="church" ref={top}>
      <Choice label="Collection" value={group} options={category} change={g=>amend({group:g,subject:catalog[g][0].id,place:null,tab:'life'})}/>
      <div className="who">
        <button className="icon" aria-label="Previous entry" disabled={index===0} onClick={()=>select(items[index-1].id)}><ChevronLeft/></button>
        <Dropdown label={group==='popes'?'Choose a pope':group==='fathers'?'Choose a Church Father':'Choose a council'} items={options[group]} value={e.id} change={select}/>
        <button className="icon" aria-label="Next entry" disabled={index===items.length-1} onClick={()=>select(items[index+1].id)}><ChevronRight/></button>
      </div>
      <small className="small">{group==='popes'?'The Holy See’s sequence of pontificates. Early dates are estimates. Detailed studies cover the first 95, from Peter to Adrian I.':group==='fathers'?'Fathers and early Christian writers. Inclusion does not imply that the Church accepts every opinion of a writer.':'The first seven ecumenical councils, from Nicaea in 325 to Nicaea in 787.'} Search by name, date or topic.</small>
      <div className="person-title">
        <span className="overline">{e.issue||e.place} · {e.dates}</span>
        <h3>{title}</h3>
      </div>
      <Choice label="Church study section" value={current} options={tabs} change={tab=>amend({tab})}/>
      {profile&&<FatherStudy entry={e} profile={profile} tab={current}/>}
      {profile&&current==='life'&&<Row icon={BookOpen} title="Read the sources" sub="Writings and historical testimony" onClick={()=>amend({tab:'writings'})}/>}
      {current==='life'&&!short&&!profile&&<div className="people-columns">
        <div><p>{e.bio}</p><EntryReferences entry={e}/><Refs ids={e.refs}/>
          <Row icon={BookOpen} title={e.issue?'Council documents':'Read the sources'} sub={e.read||e.works?.[0]?.[0]} onClick={()=>amend({tab:'writings'})}/>
        </div>
        <div className="records"><h3>{e.issue?'Decision':'Church disputes'}</h3><p>{e.debate}</p><EntryReferences entry={e}/>
        <button className="link" onClick={()=>amend({tab:'debate'})}>Explore the council context</button></div>
      </div>}
      {current==='life'&&short&&<><p>This entry records pontificate {e.number} in the Holy See’s sequence. Follow the archive links below for further reading.</p>
        <Source href={e.vatican}>Open {e.name} in the Vatican archive</Source></>}
      {current==='writings'&&!profile&&<Reading entry={e} group={group}/>}
      {current==='debate'&&!profile&&<><h3>{e.issue||'Doctrine and controversy'}</h3><p>{e.debate}</p>
        {e.council&&<><h3>Councils and reception</h3><p>{e.council}</p></>}
        <EntryReferences entry={e}/><Refs ids={e.refs}/></>}
      {current==='empire'&&!profile&&<><h3>In the Roman Empire</h3><p>{e.empire}</p><EntryReferences entry={e}/>
        <Row icon={Landmark} title="Rome and the early Church" sub="Timeline from Augustus to the fifth century" onClick={()=>open('history')}/>
        <div className="sources"><Source href={links.met}>Roman Empire</Source><Source href={links.byz}>Eastern Roman Empire</Source></div></>}
      {current==='map'&&!profile&&<MapView entry={e} group={group}/>}
      {e.issue&&['life','debate'].includes(current)&&<section className="church-source-list"><h3>Historical documents</h3>
      {churchDocuments.filter(doc=>doc.ownerId===e.id&&['creed','definition','decree'].includes(doc.category)).map(doc=><DocumentLink key={doc.id} doc={doc} group={group}/>)}
      <Row icon={ScrollText} title="See all council documents" onClick={()=>amend({tab:'writings'})}/></section>}
      <Relatives entry={e}/>
      <div className="sources">
        {e.article&&<Source href={e.article}>Catholic Encyclopedia · Historical biography</Source>}
        {sources.map(([label,url])=><Source key={url+label} href={url}>{label}</Source>)}
        {e.vatican&&current!=='writings'&&!short&&<Source href={e.vatican}>Holy See · {e.name}</Source>}
        {e.number&&<Source href={directory}>Holy See · List of pontiffs</Source>}
        {e.issue&&<Source href="https://www.newadvent.org/library/almanac_14388a.htm">Ecumenical councils</Source>}
      </div>
    </div>
  </Sheet>
}
