import {firstTanakhId,validTanakhId} from './tanakhRoutes.js'
import {nativePlatform} from './mobile.js'
export const tanakhKey='mappaverbi:tanakh:1'
const slots=['mappaverbi-tanakh-v1-a.json','mappaverbi-tanakh-v1-b.json']
const MAX=1024*1024
const fail=()=>{throw new Error('Invalid or unavailable Tanakh journal.')}
const bytes=value=>new TextEncoder().encode(value).byteLength
const keys=(o,expected)=>!!o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).length===expected.length&&expected.every(k=>Object.hasOwn(o,k))
export const emptyTanakh=()=>({schema:1,edition:'jps1917',revision:0,position:firstTanakhId,notes:{},saved:[]})
export function parseTanakhState(raw){
 if(typeof raw!=='string'||raw.length>MAX||bytes(raw)>MAX)fail()
 const s=JSON.parse(raw)
 if(!keys(s,['schema','edition','revision','position','notes','saved'])||s.schema!==1||s.edition!=='jps1917'||!Number.isSafeInteger(s.revision)||s.revision<0||!validTanakhId(s.position)||!s.notes||typeof s.notes!=='object'||Array.isArray(s.notes)||Object.keys(s.notes).length>256||!Array.isArray(s.saved)||s.saved.length>512||new Set(s.saved).size!==s.saved.length)fail()
 for(const [id,text] of Object.entries(s.notes))if(!validTanakhId(id)||typeof text!=='string'||!text.trim()||text.length>4000||text.includes('\0'))fail()
 if(!s.saved.every(validTanakhId))fail()
 // Strict canonical bytes detect repeated keys, and keep this separate schema
 // fully deterministic. No legacy note or bookmark identity is reused.
 if(raw!==JSON.stringify(s))fail()
 return s
}
export function applyTanakhChange(state,change){
 let next={...state,revision:state.revision+1}
 if(change.kind==='position'){if(!validTanakhId(change.id))fail();next.position=change.id}
 else if(change.kind==='note'){
  if(!validTanakhId(change.id)||typeof change.text!=='string'||change.text.length>4000)fail()
  next.notes={...state.notes};if(change.text.trim())next.notes[change.id]=change.text;else delete next.notes[change.id]
 }else if(change.kind==='bookmark'){
  if(!validTanakhId(change.id))fail();next.saved=state.saved.includes(change.id)?state.saved.filter(x=>x!==change.id):[...state.saved,change.id]
 }else if(change.kind==='restore'){
  const selected=parseTanakhState(JSON.stringify(change.state));next={...selected,revision:state.revision+1}
 }else fail()
 return parseTanakhState(JSON.stringify(next))
}
export function webTanakhStore(storage=globalThis.localStorage){
 let expected=null,state=null
 return {
  async read(){try{expected=storage.getItem(tanakhKey);state=expected===null?emptyTanakh():parseTanakhState(expected);return {state,status:'ready'}}catch{state=null;return {state:null,status:'blocked'}}},
  async change(change){try{if(!state||storage.getItem(tanakhKey)!==expected)fail();const next=applyTanakhChange(state,change),raw=JSON.stringify(next);storage.setItem(tanakhKey,raw);if(storage.getItem(tanakhKey)!==raw)fail();expected=raw;state=next;return next}catch{return null}}
 }
}
// Native journal uses two fixed app-private slots. A new acknowledged write
// never overwrites the last verified slot, and no generic read error is treated
// as file absence. A torn/corrupt slot requires explicit recovery approval.
export function nativeTanakhStore(files,directory,encoding){
 let queue=Promise.resolve(),state=null,active=null,status='blocked',allowBad=false,expected=null
 async function readSlot(path){
  const target={path,directory};let info
  try{info=await files.stat(target)}catch(error){if(error?.code==='OS-PLUG-FILE-0008')return {kind:'absent'};return {kind:'bad'}}
  try{if(info.type!=='file'||!Number.isSafeInteger(info.size)||info.size<1||info.size>MAX)fail();const {data}=await files.readFile({...target,encoding});if(typeof data!=='string'||bytes(data)!==info.size)fail();return {kind:'valid',state:parseTanakhState(data),raw:data}}catch{return {kind:'bad'}}
 }
 async function read(){
  allowBad=false
  const results=await Promise.all(slots.map(readSlot));expected=results;const valid=results.map((r,i)=>({...r,index:i})).filter(r=>r.kind==='valid').sort((a,b)=>b.state.revision-a.state.revision)
  if(!valid.length){state=results.every(r=>r.kind==='absent')?emptyTanakh():null;active=null;status=state?'ready':'blocked';return {state,status}}
  if(valid.length===2&&valid[0].state.revision===valid[1].state.revision&&valid[0].raw!==valid[1].raw){state=null;active=null;status='blocked';return {state,status}}
  state=valid[0].state;active=valid[0].index;status=results.some(r=>r.kind==='bad')?'recovery':'ready';return {state,status}
 }
 const serialize=fn=>{const job=queue.then(fn);queue=job.then(()=>undefined,()=>undefined);return job}
 return {
  read:()=>serialize(read),
  acknowledgeRecovery(){if(status!=='recovery'||!state)return false;status='ready';allowBad=true;return true},
  change:change=>serialize(async()=>{
   try{
    if(status!=='ready'||!state)fail()
    const before=await Promise.all(slots.map(readSlot)),nextIndex=active===0?1:0
    // Pin the two observed slots, not merely the active revision. A distinct
    // inactive valid snapshot (even equal or lower revision) is not ours to
    // overwrite. An already unreadable inactive copy is replaceable only
    // after explicit recovery; newly unreadable valid copies are not.
    const same=(a,b)=>!!a&&!!b&&a.kind===b.kind&&(a.kind!=='valid'||a.raw===b.raw)
    if(!expected||!before.every((r,i)=>same(r,expected[i]))||
      before.some((r,i)=>r.kind==='bad'&&(i!==nextIndex||!allowBad)))fail()
    const next=applyTanakhChange(state,change),raw=JSON.stringify(next),target={path:slots[nextIndex],directory,encoding}
    await files.writeFile({...target,data:raw})
    const after=await Promise.all(slots.map(readSlot)),verified=after[nextIndex]
    if(verified.kind!=='valid'||verified.raw!==raw||!same(after[1-nextIndex],before[1-nextIndex]))fail()
    expected=after;active=nextIndex;state=next;allowBad=false;return next
   }catch{status='blocked';return null}
  })
 }
}
let nativeStore
export async function getTanakhStore(){
 if(!nativePlatform())return webTanakhStore()
 nativeStore??=import('@capacitor/filesystem').then(({Filesystem,Directory,Encoding})=>nativeTanakhStore(Filesystem,Directory.LibraryNoCloud,Encoding.UTF8)).catch(error=>{nativeStore=null;throw error})
 return nativeStore
}
