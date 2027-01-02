import {source,reading,freezeMeaning} from './verseMeaning/common.js'
const s=(id,author,title,tradition,edition,url)=>source('numbers1114-'+id,author,title,tradition,edition,url)
const lib=freezeMeaning(Object.fromEntries([
 ...[11,12,13,14].map(n=>s('nab'+n,'USCCB','Numbers '+n+' and notes','Catholic modern editorial','NABRE online text and notes; link only','https://bible.usccb.org/bible/numbers/'+n)),
 ...[11,12,13,14].map(n=>s('r'+n,'Rashi','Commentary on Numbers '+n,'Medieval Jewish commentary','11th-century commentator, Chabad online presentation; link only','https://www.chabad.org/library/bible_cdo/aid/'+(9928+n)+'/jewish/Chapter-'+n+'.htm'))
 ].map(x=>[x.id,x])))
export const N=(c,loc,body)=>reading('numbers1114-nab'+c,loc,body,'Named modern Catholic editorial interpretation, not an independently established historical event.')
export const R=(c,loc,body)=>reading('numbers1114-r'+c,loc,body,'Named medieval Jewish commentary, not an independently established event or universal contemporary rule.')
const editions=['drc','vul','cpdv','kjv','web']
export function chapter(c,sections,rows){
 const records={},nativeAnchors={}
 for(const [n,k,summary,phrase,meaning,reflection,limits,readings=[]] of rows){
  const [range,context]=sections[k]
  const id='numbers'+c+'-'+n
  // Keep local canonical IDs and external source locators separate where the
  // Latin-family chapter boundary is displaced relative to KJV/WEB and NABRE.
  const externalChapter=c===13&&n===1?12:c
  const externalVerse=c===13?(n===1?16:n-1):n
  const locator=`Numbers ${externalChapter}:${externalVerse}`+(c===13?` (NABRE; Latin-family 13:${n})`:c===11&&n===34?'–35 (Latin-family combined 11:34)':c===11&&n===35?' (KJV/WEB separate; Latin-family combined in 11:34)':'')
  records[id]={basis:'numbers1114-nab'+externalChapter,locator,contextLocator:range,summary,phrases:[[phrase,meaning]],context,reflection,limits,readings}
  nativeAnchors[id]=Object.fromEntries(editions.map((e,i)=>[e,c===11&&n===35&&i<3?null:c===13&&i>=3?(n===1?'Num.12.16':`Num.13.${n-1}`):`Num.${c}.${n}`]))
 }
 const used=new Set(Object.values(records).flatMap(r=>[r.basis,...r.readings.map(x=>x.sourceId)]))
 return {records:freezeMeaning(records),sources:freezeMeaning(Object.fromEntries([...used].map(id=>[id,lib[id]]))),nativeAnchors:freezeMeaning(nativeAnchors)}
}
