import {useEffect,useState} from 'react'
import {MapPin} from 'lucide-react'
import {useApp} from './ui.jsx'
let data,pending
const load=()=>data?Promise.resolve(data):pending??=import('./johnBaptistAtlas.js').then(module=>{data=module;return data}).catch(error=>{pending=null;throw error})
export default function BaptistStudyEntry({verse,edition}){
  const {db,open}=useApp()
  const [module,setModule]=useState(()=>data)
  const candidate=typeof verse==='string'&&/^(Matt|Mark|Luke|John|Acts|Isa|Mal)\./.test(verse)
  useEffect(()=>{
    if(!candidate||module)return
    let active=true
    load().then(value=>{if(active)setModule(value)}).catch(()=>{})
    return ()=>{active=false}
  },[candidate,module])
  const row=candidate&&module?.baptistVerses(db,edition).find(r=>r.verseId===verse)
  return row?<button className="pill" onClick={()=>open('atlas',{layer:'john-baptist',studyEdition:edition,baptistEvent:row.eventId,baptistVerse:row.verseId})}><MapPin size={17}/>John the Baptist atlas · {row.category==='named'?'Named reference':'Related context'}</button>:null
}
