import {MapPin} from 'lucide-react'
import {useApp,Refs,Source,Row} from './ui.jsx'
import {fatherStudySources} from './fatherStudies.js'
import {churchDocumentById} from './church.js'
import {DocumentLink} from './ChurchDocuments.jsx'
import {Chart} from './Atlas.jsx'
import {Dropdown} from './Dropdown.jsx'

const sourceKinds={'primary-text':'Historical text','church-reception':'Later Church reception','scholarly-study':'Scholarship'}
const confidenceLabels={'textual-witness':'Textual witness','historical-context':'Historical context','later-testimony':'Later testimony','disputed':'Disputed or uncertain'}
const relationLabels={'explicit-allusion':'Explicit allusion','editorial-comparison':'Editorial comparison'}

function Citations({ids}){
  const selected=[...new Set(ids)].map(id=>fatherStudySources[id]).filter(Boolean)
  return <details className="father-card-sources">
    <summary>Sources ({selected.length})</summary>
    {selected.map(s=><Source key={s.url+s.label} href={s.url}>{s.label} · {sourceKinds[s.kind]||s.kind}</Source>)}
  </details>
}
function Card({item,children,meta}){
  return <article className="doc father-study-card" data-study-id={item.id}>
    {meta&&<span className="overline">{meta}</span>}
    {item.title&&<h4>{item.title}</h4>}
    <p>{item.body||item.detail}</p>
    {children}
    {item.question&&<details className="father-study-question"><summary>Optional question for reading</summary><p>{item.question}</p></details>}
    <Citations ids={item.sourceIds}/>
  </article>
}
export function FatherStudy({entry,profile,tab}){
  const {open,amend,panel}=useApp()
  if(tab==='life')return <>
    <p>{profile.summary}</p><Citations ids={profile.summarySourceIds}/>
    <h3>Life and chronology</h3>
    {profile.chronology.map(item=><Card key={item.id} item={item} meta={item.date+' · '+confidenceLabels[item.confidence]}/>)}
  </>
  if(tab==='writings')return <>
    <h3>Writings and historical testimony</h3>
    <p className="small">Read the source and compare the context. Each card identifies its supporting evidence.</p>
    {profile.writings.map(item=>{
      const doc=churchDocumentById.get(item.documentKey)
      return <Card key={item.id} item={item} meta={item.recipient+' · '+item.locator}>
        {doc?.ownerId===entry.id&&<DocumentLink group="fathers" doc={doc} sub="Read the historical translation offline"/>}
      </Card>
    })}
  </>
  if(tab==='debate')return <>
    <h3>Doctrine and controversy</h3>
    {profile.themes.map(item=><Card key={item.id} item={item}/>)}
    <h3>Scripture and the writings</h3>
    {profile.scripture.map(item=><Card key={item.id} item={item} meta={relationLabels[item.relation]}>
      <Refs ids={item.verseIds}/>
    </Card>)}
    <h3>Reception and uncertainty</h3>
    {profile.reception.map(item=><Card key={item.id} item={item}/>)}
  </>
  if(tab==='empire')return <>
    <h3>In the Roman Empire</h3>
    {profile.imperial.map(item=><Card key={item.id} item={item}/>)}
  </>
  const mapNames=[...new Set(profile.places.map(p=>p.atlasKey).filter(Boolean))]
  const active=mapNames.includes(panel.place)?panel.place:mapNames[0]
  if(tab==='map')return <>
    <h3>Places in the sources</h3>
    <p className="small">Locations indicate the stated relationship, not a reconstructed itinerary.</p>
    {mapNames.length>0&&<div className="people-map"><Chart names={mapNames} key={entry.id} active={active} select={place=>amend({place})}/><div><Dropdown label="Source location" value={active} items={mapNames.map(name=>({label:name,value:name}))} change={place=>amend({place})}/>{profile.places.filter(p=>p.atlasKey===active).map(item=><Card key={item.id} item={{...item,title:item.name}} meta={item.relation}/>)}</div></div>}
    {profile.places.map(item=><Card key={item.id} item={{...item,title:item.name}} meta={item.relation}>
      {item.atlasKey&&<Row icon={MapPin} title={'Open '+item.name+' in atlas'} onClick={()=>open('atlas',{place:item.atlasKey})}/>}
    </Card>)}
  </>
  return null
}
