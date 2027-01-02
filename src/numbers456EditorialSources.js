import {source,reading,freezeMeaning} from './verseMeaning/common.js'
const s=(id,author,title,tradition,edition,url)=>source('numbers456-'+id,author,title,tradition,edition,url)
const lib=freezeMeaning(Object.fromEntries([
 ...[4,5,6,7,8,9,10].map(n=>s('nab'+n,'USCCB','Numbers '+n+' and notes','Catholic modern editorial','NABRE online text and notes; link only','https://bible.usccb.org/bible/numbers/'+n)),
 ...[4,5,6,7,8,9,10].flatMap(n=>[
 s('j'+n,'Hebrew Bible','Numbers '+n,'Jewish Scripture','Chabad Hebrew and online translation; link only','https://www.chabad.org/library/bible_cdo/aid/'+(9928+n)+'/jewish/Chapter-'+n+'.htm'),
 s('r'+n,'Rashi','Commentary on Numbers '+n,'Medieval Jewish commentary','11th-century commentator, Chabad online presentation; link only','https://www.chabad.org/library/bible_cdo/aid/'+(9928+n)+'/jewish/Chapter-'+n+'.htm')])
 ,s('sotah','Mishnah','Sotah 9:9','Rabbinic legal tradition','Later rabbinic compilation; Sefaria online presentation, link only','https://www.sefaria.org/Mishnah_Sotah.9.9'),
 s('judges1','USCCB','Judges 1 and notes','Catholic modern editorial','NABRE online text and notes; link only','https://bible.usccb.org/bible/judges/1?28='),
 s('amulets','Israel Museum, Jerusalem','Priestly Benediction on amulets','Archaeological object catalogue','Israel Antiquities Authority objects; museum catalogue, link only','https://artsandculture.google.com/asset/priestly-benediction-on-amulets-unknown/WgGs7fls-QiYdw?hl=en')
 ].map(x=>[x.id,x])))
export const N=(c,loc,body)=>reading('numbers456-nab'+c,loc,body,'Named Catholic editorial interpretation, not independent historical verification.')
export const R=(c,loc,body)=>reading('numbers456-r'+c,loc,body,'Named medieval Jewish interpretation, not a medical claim or universal religious reading.')
export const M=(loc,body)=>reading('numbers456-sotah',loc,body,'Later rabbinic testimony on the practice, not independent proof of every ancient event.','context')
export const D=(loc,body)=>reading('numbers456-judges1',loc,body,'Named Catholic editorial interpretation of conflicting traditions, not established genealogy.')
export const A=(loc,body)=>reading('numbers456-amulets',loc,body,'Museum dating and textual identification, not proof of the Exodus setting or protective efficacy.','context')
export function chapter(c,sections,rows,basis='nab'){
 const records={},nativeAnchors={}
 for(const [n,k,summary,phrase,meaning,reflection,limits,extra=[]] of rows){
  const [range,context,shared=[]]=sections[k]
  const readings=[...extra,...shared].filter((r,i,a)=>a.findIndex(x=>x.sourceId===r.sourceId)===i).slice(0,6)
  const id='numbers'+c+'-'+n
  records[id]={basis:'numbers456-'+basis+c,locator:'Numbers '+c+':'+(c===4&&[4,5].includes(n)?'4–5':n),contextLocator:'Numbers '+c+':'+range,summary,phrases:[[phrase,meaning]],context,reflection,limits,readings}
  nativeAnchors[id]=Object.fromEntries(['drc','vul','cpdv','kjv','web'].map(e=>[e,'Num.'+c+'.'+n]))
 }
 const used=new Set(Object.values(records).flatMap(r=>[r.basis,...r.readings.map(x=>x.sourceId)]))
 return {records:freezeMeaning(records),sources:freezeMeaning(Object.fromEntries([...used].map(id=>[id,lib[id]]))),nativeAnchors:freezeMeaning(nativeAnchors)}
}
