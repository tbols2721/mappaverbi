import {source,reading,freezeMeaning} from './verseMeaning/common.js'
const s=(id,author,title,tradition,edition,url)=>source('numbers1519-'+id,author,title,tradition,edition,url)
const lib=freezeMeaning(Object.fromEntries([
 ...[15,16,18].map(n=>s('nab'+n,'USCCB','Numbers '+n+' and notes','Catholic modern editorial','NABRE online edition; link only','https://bible.usccb.org/bible/numbers/'+n+(n===16?'?23=':n===15?'?22=':''))),
 ...[[17,9945],[19,9947]].flatMap(([n,a])=>[
 s('j'+n,'Hebrew Bible','Numbers '+n,'Jewish Scripture','Hebrew numbering and Chabad online translation; link only','https://www.chabad.org/library/bible_cdo/aid/'+a+'/jewish/Chapter-'+n+'.htm'),
 s('r'+n,'Rashi','Commentary on Numbers '+n,'Medieval Jewish commentary','11th-century commentator, Chabad online presentation; link only','https://www.chabad.org/library/bible_cdo/aid/'+a+'/jewish/Chapter-'+n+'.htm')]),
 s('r15','Rashi','Commentary on Numbers 15','Medieval Jewish commentary','11th-century commentator, Chabad online presentation; link only','https://www.chabad.org/library/bible_cdo/aid/9943/jewish/Chapter-15.htm'),
 s('heb9','Letter to the Hebrews','Hebrews 9','Christian Scripture','NABRE online edition; link only','https://bible.usccb.org/bible/hebrews/9')
 ].map(x=>[x.id,x])))
export const N=(c,loc,body)=>reading('numbers1519-nab'+c,loc,body,'Named Catholic editorial interpretation, not independent evidence of the described event.')
export const R=(c,loc,body)=>reading('numbers1519-r'+c,loc,body,'Named Jewish commentary, not a claim of universal Jewish interpretation or independent historical verification.')
export const H=(loc,body)=>reading('numbers1519-heb9',loc,body,'Later Christian scriptural reception, not an independent witness or a replacement for Jewish readings.','context')
const editions=['drc','vul','cpdv','kjv','web']
export function chapter(c,sections,rows){
 const records={},nativeAnchors={}
 for(const [n,k,summary,phrase,meaning,reflection,limits,extra=[]] of rows){
  const [range,context,shared=[]]=sections[k]
  const shifted=c===16&&n>=36,hew=shifted?17:c,hn=shifted?n-35:c===17?n+15:n
  const basis='numbers1519-'+([17,19].includes(hew)?'j':'nab')+hew
  const readings=[...extra,...shared].filter((r,i,a)=>a.findIndex(x=>x.sourceId===r.sourceId)===i).slice(0,6)
  const id='numbers'+c+'-'+n
  const locator=c===15?({12:'11–12',13:'13–14',14:'13–14',15:'15–16',16:'16–17',17:'17–18',20:'20–21',21:'20–21'}[n]??hn):hn
  records[id]={basis,locator:'Numbers '+hew+':'+locator,contextLocator:'Numbers '+hew+':'+range,summary,phrases:[[phrase,meaning]],context,reflection,limits,readings}
  nativeAnchors[id]=Object.fromEntries(editions.map(e=>[e,'Num.'+c+'.'+n]))
 }
 const used=new Set(Object.values(records).flatMap(r=>[r.basis,...r.readings.map(x=>x.sourceId)]))
 return {records:freezeMeaning(records),sources:freezeMeaning(Object.fromEntries([...used].map(id=>[id,lib[id]]))),nativeAnchors:freezeMeaning(nativeAnchors)}
}
