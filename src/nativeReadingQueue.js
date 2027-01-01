// A foreground, single-owner native reading session. Every asynchronous
// operation is fenced by session identity; native request IDs are unique.
export function createNativeReadingQueue(adapter,{onState,onError,onAdvance}){
 let current=null,sequence=0,tail=Promise.resolve()
 const nonce=Array.from(globalThis.crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
 const live=s=>current===s
 const enqueue=operation=>{
  const job=tail.then(operation)
  tail=job.catch(()=>{})
  return job
 }
 const remove=s=>{const h=s.listener;s.listener=null;if(h)Promise.resolve().then(()=>h.remove()).catch(()=>{})}
 const state=(s,row)=>({scope:s.scope,id:row.id,ci:row.ci,edition:s.edition})
 function finish(s,error=false){
  if(!live(s))return
  current=null;remove(s);onState(null)
  if(error)onError(s.language)
 }
 function stop(){
  const s=current;if(!s)return Promise.resolve()
  const id=s.request
  finish(s)
  return id?enqueue(()=>adapter.stop({requestId:id})).catch(()=>{}):Promise.resolve()
 }
 function play(s,row){
  return enqueue(async()=>{
   if(!live(s))return
   const requestId='read-'+nonce+'-'+(++sequence)
   s.request=requestId;s.row=row
   onState(state(s,row))
   try{
    const result=await adapter.speak({text:row[s.edition],language:s.language,requestId})
    if(!live(s)){await adapter.stop({requestId}).catch(()=>{});return}
    if(result?.accepted!==true)throw new Error('Native speech unavailable')
   }catch{
    if(live(s)&&s.request===requestId){await adapter.stop({requestId}).catch(()=>{});finish(s,true)}
   }
  })
 }
 function start({scope,edition,language,first,next}){
  stop()
  const s={scope,edition,language,next,row:first,request:null,listener:null}
  current=s;onState(state(s,first))
  return enqueue(async()=>{
   try{
    if(!live(s))return
    if(!(await adapter.available(language))?.available){finish(s,true);return}
    if(!live(s))return
    const listener=await adapter.addListener('speechState',event=>{
     if(!live(s)||event.requestId!==s.request)return
     if(event.state==='end'){
      s.request=null
      try{
       const row=s.next(s.row)
       if(!row||!row[s.edition]){finish(s);return}
       if(s.scope==='reader')onAdvance(row,s.edition)
       play(s,row)
      }catch{finish(s,true)}
     }else if(event.state==='error'||event.state==='cancelled'){
      s.request=null;finish(s,event.state==='error')
     }
    })
    if(!live(s)){await Promise.resolve().then(()=>listener.remove()).catch(()=>{});return}
    s.listener=listener
    // Queue the first item after this subscription operation completes.
    play(s,first)
   }catch{finish(s,true)}
  })
 }
 return Object.freeze({start,stop,active:()=>current?state(current,current.row):null,settled:async()=>{let last;do{last=tail;await last}while(last!==tail)}})
}
