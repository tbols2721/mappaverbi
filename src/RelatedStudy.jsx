import {useMemo} from 'react'
import {BookOpen,Clapperboard,ScrollText,Landmark,Compass,MapPin,ChevronRight} from 'lucide-react'
import {useApp} from './ui.jsx'
import {connectionsForVerse} from './studyConnections.js'
import './study-flow.css'

export const connectionGroups=[['episodes','Study Along',Clapperboard],['prayers','Prayers',BookOpen],['history','Historical evidence',Landmark],['guided','Guided studies',Compass],['atlas','Atlas',MapPin],['scripture','Scripture',BookOpen],['suggestedGuided','Suggested guided studies',ScrollText]]
export function RelatedStudy({verse,edition,compact=false}){
  const {db,open}=useApp()
  const data=useMemo(()=>connectionsForVerse(db,verse,edition),[db,verse,edition])
  const groups=connectionGroups.filter(([key])=>data[key]?.length)
  if(!groups.length)return null
  const count=groups.reduce((n,[key])=>n+(data.totals?.[key]??data[key].length),0)
  return <button className={'related-study-entry'+(compact?' compact':'')} onClick={()=>open('paths',{relatedVerse:verse,relatedEdition:edition})}>
    <Compass size={17}/><span><strong>Related study</strong><small>{count} {count===1?'connection':'connections'} · {groups.map(([,label])=>label).slice(0,3).join(', ')}</small></span><ChevronRight size={16}/>
  </button>
}
export function ConnectionsList({data}){
  const {open}=useApp()
  return <div className="flow-connections">{connectionGroups.filter(([key])=>data[key]?.length).map(([key,label,Icon])=><section key={key}>
    <h4><Icon size={17}/>{label} <small>{data.totals?.[key]??data[key].length}</small></h4>
    {data[key].map(item=><button key={item.id} className="flow-result" onClick={()=>{const {name,...args}=item.target;open(name,args)}}>
      <span><strong>{item.title}</strong><small>{[item.subtitle,item.relation].filter(Boolean).join(' · ')}</small>{item.references?.length>0&&<small>{item.references.map(ref=>ref.label).join(' · ')}</small>}</span><ChevronRight size={15}/>
    </button>)}
  </section>)}</div>
}

export function StudyMapLink({verse,edition,place,refs=[]}){
  const {db,open}=useApp()
  const target=useMemo(()=>{
    if(place)return {name:'atlas',place}
    for(const id of [verse,...refs].filter(Boolean)){
      const item=connectionsForVerse(db,id,edition).atlas[0]
      if(item)return item.target
    }
    return null
  },[db,verse,edition,place,refs])
  return <button className="pill flow-map-link" onClick={()=>{if(target){const {name,...args}=target;open(name,args)}else open('atlas',{layer:'overview'})}}><MapPin size={16}/>{target?'Expand interactive map':'Regional Atlas'}{!target&&<small>General orientation</small>}</button>
}
