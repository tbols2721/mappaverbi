import {source,reading,freezeMeaning} from './verseMeaning/common.js'
const s=(id,author,title,tradition,edition,url)=>source('numbers3136-'+id,author,title,tradition,edition,url)
const lib=freezeMeaning(Object.fromEntries([31,32,33,34,35,36].flatMap(c=>[
 s('nab'+c,'USCCB','Numbers '+c+' and notes','Catholic modern editorial','NABRE online; link only','https://bible.usccb.org/bible/numbers/'+c+({31:'?1=',33:'?1=',34:'?16=',35:'?20=',36:'?10='}[c]||'')),
 s('r'+c,'Rashi and Torah text','Numbers '+c+' and Rashi commentary','Jewish Torah and medieval commentary','Chabad bilingual online presentation; link only','https://www.chabad.org/library/bible_cdo/aid/'+(9928+c)+'/jewish/Chapter-'+c+'.htm')
]).map(x=>[x.id,x])))
export const N=(c,loc,body)=>reading('numbers3136-nab'+c,loc,body,'Named modern Catholic editorial perspective, not independent factual corroboration or a modern legal rule.')
export const R=(c,loc,body)=>reading('numbers3136-r'+c,loc,body,'Named medieval Jewish interpretation, not the only Jewish reading, independently verified history or a modern rule.')
export function chapter(c,sections,rows){
 const records={},nativeAnchors={}
 for(const [n,k,summary,phrase,meaning,reflection,limits,readings=[]] of rows){
  const [range,context]=sections[k],id='numbers'+c+'-'+n
  records[id]={basis:'numbers3136-'+(c>=34?'r':'nab')+c,locator:'Numbers '+c+':'+n,contextLocator:range,summary,phrases:[[phrase,meaning]],context,reflection,limits,readings}
  nativeAnchors[id]=Object.fromEntries(['drc','vul','cpdv','kjv','web'].map(e=>[e,'Num.'+c+'.'+n]))
 }
 const used=new Set(Object.values(records).flatMap(r=>[r.basis,...r.readings.map(x=>x.sourceId)]))
 return {records:freezeMeaning(records),sources:freezeMeaning(Object.fromEntries([...used].map(id=>[id,lib[id]]))),nativeAnchors:freezeMeaning(nativeAnchors)}
}
