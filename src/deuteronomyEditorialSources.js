// Source-only intake for Deuteronomy 4 onward. Link-only external editions; original guide prose.
import {source,reading,freezeMeaning} from './verseMeaning/common.js'
export const U=(n,url)=>source('deut-usccb-'+n,'USCCB','Deuteronomy '+n+' and notes','Catholic modern editorial','NABRE online; link only',url)
export const J=(n,url)=>source('deut-rashi-'+n,'Rashi (Shlomo Yitzchaki)','Commentary on Deuteronomy '+n,'Medieval Jewish interpretation','Eleventh-century commentary, Judaica Press online presentation; link only',url)
export const W=(n,url)=>source('deut-web-'+n,'World English Bible','Deuteronomy '+n,'Scripture','Public-domain WEB; compare bundled native editions',url)
export const X=(id,title,url)=>source(id,'Scripture',title,'Textual context','Online presentation; link only',url)
export const R=(n,loc,body)=>reading('deut-rashi-'+n,loc,body,'Named medieval Jewish interpretation, not independent historical evidence or a universal Jewish ruling.')
export const N=(n,loc,body)=>reading('deut-usccb-'+n,loc,body,'Named modern editorial reading, not independently established historical evidence.')
export const H=(id,loc,body,limit='Textual parallel, not independent historical corroboration.')=>reading(id,loc,body,limit,'context')
export function chapter(n,sourceList,groups,rows){
 const sources=freezeMeaning(Object.fromEntries(sourceList.map(s=>[s.id,s]))),basis=sourceList[0].id
 const records={},nativeAnchors={}
 for(const [v,k,summary,label,meaning,reflection,limits,readings=[]] of rows){
  const id='deuteronomy'+n+'-'+v,[range,context]=groups[k]
  records[id]={basis,locator:'Deuteronomy '+n+':'+v,contextLocator:'Deuteronomy '+n+':'+range,summary,phrases:[[label,meaning]],context,reflection,limits,readings}
  nativeAnchors[id]=Object.fromEntries(['drc','vul','cpdv','kjv','web'].map(e=>[e,'Deut.'+n+'.'+v]))
 }
 return {records:freezeMeaning(records),nativeAnchors:freezeMeaning(nativeAnchors),sources}
}
