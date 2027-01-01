import {versions} from './scripture.js'
// Bounded, local-only pane layout. Journal and reading data remain in legacy storage.
export const researchKey='mappaverbi:research-workspace:1'
export const paneTypes=Object.freeze({bible:'Bible',resource:'Study & sources',evidence:'Evidence trail',compare:'Parallel Bible',search:'Search Scripture',notes:'Notes'})
const types=Object.keys(paneTypes)
const viewNames=['guide','context','reading','setting','links','texts','fathers']
const knownEdition=e=>typeof e==='string'&&Object.hasOwn(versions,e)
export function reference(db,id,edition){
 return knownEdition(edition)&&typeof id==='string'&&id.length<=45&&db.get(id)?.[edition]?{id,edition}:null
}
export function initialResearch(){
 return {panes:[{id:1,type:'bible',follow:true,weight:55},{id:2,type:'resource',follow:true,weight:45}]}
}
export function validateResearch(value,db){
 if(!value||!Array.isArray(value.panes)||value.panes.length<2||value.panes.length>4)return initialResearch()
 const seen=new Set(),panes=[]
 for(const p of value.panes){
  if(!p||!Number.isInteger(p.id)||p.id<1||p.id>16||seen.has(p.id)||!types.includes(p.type)||typeof p.follow!=='boolean'||!Number.isFinite(p.weight)||p.weight<15||p.weight>85)return initialResearch()
  if(panes.length===0&&p.type!=='bible')return initialResearch()
  seen.add(p.id)
  const next={id:p.id,type:p.type,follow:p.follow,weight:p.weight}
  if(knownEdition(p.edition))next.edition=p.edition
  if(typeof p.view==='string'&&viewNames.includes(p.view))next.view=p.view
  if(!p.follow){const ref=reference(db,p.anchor?.id,p.anchor?.edition);if(ref)next.anchor=ref;else next.follow=true}
  panes.push(next)
 }
 return {panes}
}
export function readResearch(db,storage){
 try{const raw=(storage??globalThis.localStorage)?.getItem(researchKey);return typeof raw==='string'&&raw.length<=8192?validateResearch(JSON.parse(raw),db):initialResearch()}catch{return initialResearch()}
}
export function writeResearch(layout,db,storage){
 try{(storage??globalThis.localStorage)?.setItem(researchKey,JSON.stringify(validateResearch(layout,db)));return true}catch{return false}
}
export function addResearchPane(layout,type){
 if(!types.includes(type)||layout.panes.length>=4)return layout
 const used=new Set(layout.panes.map(p=>p.id)),id=Array.from({length:16},(_,i)=>i+1).find(i=>!used.has(i)),weight=100/(layout.panes.length+1)
 return {...layout,panes:[...layout.panes.map(p=>({...p,weight})),{id,type,follow:true,weight}]}
}
export function removeResearchPane(layout,id){
 if(layout.panes.length<=2||layout.panes[0].id===id)return layout
 const panes=layout.panes.filter(p=>p.id!==id)
 return {...layout,panes:panes.map(p=>({...p,weight:100/panes.length}))}
}
export function updateResearchPane(layout,id,patch){return {...layout,panes:layout.panes.map(p=>p.id===id?{...p,...patch}:p)}}
export function resizeResearchPair(layout,index,delta){
 const a=layout.panes[index],b=layout.panes[index+1]
 if(!a||!b||!Number.isFinite(delta))return layout
 const pair=a.weight+b.weight,next=Math.min(pair-15,85,Math.max(15,pair-85,a.weight+delta))
 return {...layout,panes:layout.panes.map((p,i)=>i===index?{...p,weight:next}:i===index+1?{...p,weight:pair-next}:p)}
}
