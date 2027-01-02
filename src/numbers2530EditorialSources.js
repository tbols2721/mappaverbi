import {source,reading,freezeMeaning} from './verseMeaning/common.js'
const s=(id,author,title,tradition,edition,url)=>source('numbers2530-'+id,author,title,tradition,edition,url)
const lib=freezeMeaning(Object.fromEntries([
 s('nab25','USCCB','Numbers 25 and notes','Catholic modern editorial','NABRE online; link only','https://bible.usccb.org/bible/numbers/25'),
 s('nab26','USCCB','Numbers 26 and notes','Catholic modern editorial','NABRE online; link only','https://bible.usccb.org/bible/numbers/26'),
 s('r25','Rashi','Commentary on Numbers 25','Medieval Jewish commentary','11th-century commentator, Chabad online presentation; link only','https://www.chabad.org/library/bible_cdo/aid/9953/jewish/Chapter-25.htm'),
 s('r26','Rashi and Torah text','Numbers 26 and Rashi commentary','Jewish Torah and medieval commentary','Chabad bilingual online presentation; link only','https://www.chabad.org/library/bible_cdo/aid/9954/jewish/Chapter-26.htm'),
 s('r27','Rashi and Torah text','Numbers 27 and Rashi commentary','Jewish Torah and medieval commentary','Chabad bilingual online presentation; link only','https://www.chabad.org/library/bible_cdo/aid/9955/jewish/Chapter-27.htm'),
 ...[28,29,30].map(c=>s('r'+c,'Rashi and Torah text','Numbers '+c+' and Rashi commentary','Jewish Torah and medieval commentary','Chabad bilingual online presentation; link only','https://www.chabad.org/library/bible_cdo/aid/'+(9928+c)+'/jewish/Chapter-'+c+'.htm')),
 s('nab30','USCCB','Numbers 30 and notes','Catholic modern editorial','NABRE online; link only','https://bible.usccb.org/bible/numbers/30'),
 s('mark6','Gospel according to Mark','Mark 6:34','Christian New Testament','NABRE online; link only','https://bible.usccb.org/bible/mark/6?34='),
 ].map(x=>[x.id,x])))
export const N=(c,loc,body)=>reading('numbers2530-nab'+c,loc,body,'Named modern Catholic editorial perspective, not independent factual corroboration or a modern legal rule.')
export const R=(c,loc,body)=>reading('numbers2530-r'+c,loc,body,'Named medieval Jewish interpretation, not the only Jewish reading, a contemporary legal rule or historical proof.')
export const G=(loc,body)=>reading('numbers2530-mark6',loc,body,'Later Christian scriptural context, not replacement of the Torah’s earlier context or proof of direct literary dependence.','context')
export function chapter(c,sections,rows){
 const records={},nativeAnchors={}
 for(const [n,k,summary,phrase,meaning,reflection,limits,readings=[]] of rows){
  const [range,context]=sections[k],id='numbers'+c+'-'+n
  const locator=c===30&&n===1?'Numbers 30:1 (KJV/WEB 29:40)':c===30&&n>=2?'Numbers 30:'+n+' (KJV/WEB 30:'+(n-1)+')':c===27&&n===3?'Numbers 27:3–4 (Latin 27:3 combines the petition)':c===27&&n===4?'Numbers 27:4 (Latin 27:3, combined; no separate native entry)':c===27&&[5,6,7].includes(n)?'Numbers 27:'+n+' (Latin 27:'+(n-1)+')':c===27&&n==='8a'?'Numbers 27:8 opening clause (Latin 27:7 separate)': 'Numbers '+c+':'+n
  records[id]={basis:'numbers2530-'+(c>=26?'r':'nab')+c,locator,contextLocator:range,summary,phrases:[[phrase,meaning]],context,reflection,limits,readings}
  nativeAnchors[id]=Object.fromEntries(['drc','vul','cpdv','kjv','web'].map((e,i)=>[e,c===30&&i>=3?(n===1?'Num.29.40':'Num.30.'+(n-1)):c===27&&n===4&&i<3?null:c===27&&n==='8a'?(i<3?'Num.27.7':null):'Num.'+c+'.'+(c===27&&[5,6,7].includes(n)&&i<3?n-1:n)]))
 }
 const used=new Set(Object.values(records).flatMap(r=>[r.basis,...r.readings.map(x=>x.sourceId)]))
 return {records:freezeMeaning(records),sources:freezeMeaning(Object.fromEntries([...used].map(id=>[id,lib[id]]))),nativeAnchors:freezeMeaning(nativeAnchors)}
}
