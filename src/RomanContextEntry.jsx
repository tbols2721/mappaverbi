import {useEffect,useState} from 'react'

// Only mounted in History & map. A local chunk failure must not remove the
// existing reading, study and navigation controls. Cache the component once
// loaded so nested Back can restore the same disclosure/scroll synchronously.
let ReadyContext, pending
function loadContext(){
  if(ReadyContext)return Promise.resolve(ReadyContext)
  return pending??=import('./RomanContext.jsx').then(module=>{
    ReadyContext=module.default
    return ReadyContext
  }).catch(error=>{pending=null;throw error})
}
export default function RomanContextEntry(props){
  const [View,setView]=useState(()=>ReadyContext),[failed,setFailed]=useState(false)
  useEffect(()=>{
    if(View)return
    let active=true
    loadContext().then(view=>{if(active)setView(()=>view)}).catch(()=>{if(active)setFailed(true)})
    return ()=>{active=false}
  },[View])
  if(View)return <View {...props}/>
  if(failed)return <p className="small" role="status">Local historical context could not load. The existing study remains available.</p>
  return <p className="small" role="status">Opening local historical context…</p>
}
