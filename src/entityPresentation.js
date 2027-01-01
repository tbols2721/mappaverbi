// Presentation only: keep exact dictionary spans and corpus data unchanged.
// A contiguous same-identity name/title phrase can share one UI target;
// retain both verified component hits for their separate source meanings.
export function groupIdentityParts(parts){
 if(!Array.isArray(parts))return parts
 const grouped=[]
 for(let i=0;i<parts.length;i++){
   const a=parts[i],space=parts[i+1],b=parts[i+2]
   if(a.hit&&space?.text===' '&&!space.hit&&b?.hit&&a.hit.entityId===b.hit.entityId&&a.hit.end+1===b.hit.start){
     const text=a.text+' '+b.text
     grouped.push({text,hit:{...a.hit,surface:text,title:text,end:b.hit.end,sourceRefs:[...new Set([...a.hit.sourceRefs,...b.hit.sourceRefs])],displayHits:[a.hit,b.hit]}})
     i+=2
   }else grouped.push(a)
 }
 return grouped
}
// Existing catalogue-only descriptions are machine-written source-index
// disclaimers. They are not a researched biography. Preserve their index and
// exact passage access, but never use that disclaimer as educational prose.
const catalogueDescription=text=>typeof text!=='string'||!text.trim()||
 /^(?:Person|Place) record in the STEP Bible source index(?: \(identity anchor [^)]*\))?\./.test(text)||
 /^Unnamed individual in the source index\./.test(text)
const distinct=values=>[...new Set(values.filter(x=>typeof x==='string'&&x.trim()))]
export function entityPresentation(hit,entry,{includeGeneralProfile=false}={}){
 const parts=hit?.displayHits||[hit].filter(Boolean)
 const profile=entry?.profile
 const scoped=parts.some(x=>!!x.profile)
 const contextPending=!!hit&&!!profile&&!scoped
 const main=contextPending&&!includeGeneralProfile?(hit.description||''):(profile?.description||entry?.description||hit?.description||'')
 const reviewed=!catalogueDescription(main)
 const title=hit?.title||entry?.title||''
 const descriptions=distinct(parts.map(x=>x.description)).filter(x=>!catalogueDescription(x)&&x!==main)
 const whys=distinct(parts.map(x=>x.profile?.why))
 return {title,reviewed,contextPending,description:reviewed?main:null,context:descriptions,
  why:whys.length?whys:[],limit:profile?.limit||null}
}
export function entityPassages(entry,db,edition,originVerse,limit=3){
 const rows=entry?.profile?.passages||entry?.references||[]
 const seen=new Set(),result=[]
 for(const p of rows){
   if(!p?.available||typeof p.verseId!=='string'||p.verseId===originVerse||seen.has(p.verseId)||!db.get(p.verseId)?.[edition])continue
   const row=db.get(p.verseId)
   const traditional=edition==='drc'?{'1Sam':'1 Kings','2Sam':'2 Kings','1Kgs':'3 Kings','2Kgs':'4 Kings'}[row.id.split('.')[0]]:null
   const context=entry.profile&&typeof p.label==='string'&&p.label!==row.ref?p.label:null
   const detail=[traditional?traditional+' in DRC':null,context].filter(Boolean).join(' · ')||null
   seen.add(p.verseId);result.push({id:p.verseId,label:row.ref,detail,source:p.source||null})
   if(result.length>=limit)break
 }
 return result
}
export function entitySources(entry,limit=3){
 const sources=[...entry?.profile?.sources||[],...entry?.sources||[]],seen=new Set()
 return sources.filter(s=>{
  if(!s?.id||seen.has(s.id)||typeof s.url!=='string'||!s.url.startsWith('https://'))return false
  seen.add(s.id);return true
 }).slice(0,limit)
}
