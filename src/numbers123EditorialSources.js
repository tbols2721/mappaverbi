import {source,reading,freezeMeaning} from './verseMeaning/common.js'
const s=(id,author,title,tradition,edition,url)=>source('numbers123-'+id,author,title,tradition,edition,url)
const lib=freezeMeaning(Object.fromEntries([
 ...[1,2,3].map(n=>s('nab'+n,'USCCB','Numbers '+n+' and notes','Catholic modern editorial','NABRE online text and notes; link only','https://bible.usccb.org/bible/numbers/'+n+(n===1?'?11=':n===3?'?10=':''))),
 ...[1,2,3].map(n=>s('r'+n,'Rashi','Commentary on Numbers '+n,'Medieval Jewish commentary','11th-century commentator, Chabad online edition; link only','https://www.chabad.org/library/bible_cdo/aid/'+(9928+n)+'/jewish/Chapter-'+n+'.htm')),
 ].map(r=>[r.id,r])))
export const N=(c,loc,body)=>reading('numbers123-nab'+c,loc,body,'Named Catholic editorial interpretation, not independent historical verification.')
export const R=(c,loc,body)=>reading('numbers123-r'+c,loc,body,'Named medieval Jewish interpretation; not a universal interpretation or independent historical witness.')
export function chapter(c,sections,rows){
 const records={},nativeAnchors={}
 for(const [n,k,summary,phrase,meaning,reflection,limits,extra=[]] of rows){
  const [range,context,shared=[]]=sections[k]
  const readings=[...extra,...shared].filter((r,i,a)=>a.findIndex(x=>x.sourceId===r.sourceId)===i).slice(0,6)
  const id='numbers'+c+'-'+n
  records[id]={basis:'numbers123-nab'+c,locator:'Numbers '+c+':'+(c===3?({6:'6–7',9:'9–10',10:'9–10',20:'20–21',25:'25–26',26:'25–26'}[n]??n):n),contextLocator:'Numbers '+c+':'+range,summary,phrases:[[phrase,meaning]],context,reflection,limits,readings}
  nativeAnchors[id]=Object.fromEntries(['drc','vul','cpdv','kjv','web'].map(e=>[e,'Num.'+c+'.'+n]))
 }
 const used=new Set(Object.values(records).flatMap(r=>[r.basis,...r.readings.map(x=>x.sourceId)]))
 return {records:freezeMeaning(records),sources:freezeMeaning(Object.fromEntries([...used].map(id=>[id,lib[id]]))),nativeAnchors:freezeMeaning(nativeAnchors)}
}
