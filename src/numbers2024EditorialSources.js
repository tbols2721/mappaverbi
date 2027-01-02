import {source,reading,freezeMeaning} from './verseMeaning/common.js'
const s=(id,author,title,tradition,edition,url)=>source('numbers2024-'+id,author,title,tradition,edition,url)
const lib=freezeMeaning(Object.fromEntries([
 s('puech','Émile Puech','Balaam and Deir Alla','Epigraphic scholarship','Brill chapter preview, pp. 25–26; link only','https://brill.com/previewpdf/book/edcoll/9789047433132/Bej.9789004165649.i-329_003.xml'),
 s('mishnah','Mishnah','Rosh Hashanah 3:8','Rabbinic Jewish text','Mishnah compiled around 200 CE, Sefaria modern presentation; link only','https://www.sefaria.org/Mishnah_Rosh_Hashanah.3.8?lang=he-en'),
 s('matt2','USCCB','Matthew 2 and notes','Christian New Testament and Catholic editorial notes','NABRE online text and notes; link only','https://bible.usccb.org/bible/matthew/2'),
 s('john3','Gospel according to John','John 3:14–15 and note','Christian New Testament and Catholic editorial notes','NABRE online; link only','https://bible.usccb.org/bible/john/3'),
 ...[20,21,22,23,24].map(n=>s('nab'+n,'USCCB','Numbers '+n+' and notes','Catholic modern editorial','NABRE online text and notes; link only','https://bible.usccb.org/bible/numbers/'+n)),
 ...[20,21,22,23,24].map(n=>s('r'+n,'Rashi','Commentary on Numbers '+n,'Medieval Jewish commentary','11th-century commentator, Chabad online presentation; link only','https://www.chabad.org/library/bible_cdo/aid/'+(9928+n)+'/jewish/Chapter-'+n+'.htm'))
 ].map(x=>[x.id,x])))
export const N=(c,loc,body)=>reading('numbers2024-nab'+c,loc,body,'Named modern Catholic editorial interpretation, not an independently established historical event.')
export const R=(c,loc,body)=>reading('numbers2024-r'+c,loc,body,'Named medieval Jewish commentary, not an independently established historical event or universal contemporary rule.')
export const M=(loc,body)=>reading('numbers2024-mishnah',loc,body,'Named rabbinic interpretation; not a medical claim or the only Jewish reading.')
export const J=(loc,body)=>reading('numbers2024-john3',loc,body,'Later Christian scriptural reception, not a replacement for the Torah’s earlier Jewish context.')
export const P=(loc,body)=>reading('numbers2024-puech',loc,body,'Published scholarly analysis of a damaged ancient object, not proof of the biblical episode or its chronology.')
export const T=(loc,body)=>reading('numbers2024-matt2',loc,body,'Named Christian editorial interpretation of a possible literary relationship, not the original Torah meaning or certainty of a direct quotation.')
export function chapter(c,sections,rows){
 const records={},nativeAnchors={}
 for(const [n,k,summary,phrase,meaning,reflection,limits,readings=[]] of rows){
  const [range,context]=sections[k],id='numbers'+c+'-'+n
  const externalVerse=c===20&&n>=29?n-1:n
  const locator='Numbers '+c+':'+externalVerse+(c===20&&n===28?' (NABRE combines Latin-family 28–29)':c===20&&n===29?' (NABRE combined with vesting; Latin-family separate 29)':c===20&&n===30?' (Latin-family 30)':'')
  records[id]={basis:'numbers2024-nab'+c,locator,contextLocator:range,summary,phrases:[[phrase,meaning]],context,reflection,limits,readings}
  nativeAnchors[id]=Object.fromEntries(['drc','vul','cpdv','kjv','web'].map((e,i)=>[e,c===20&&n===29&&i>=3?null:'Num.'+c+'.'+(c===20&&n===30&&i>=3?29:n)]))
 }
 const used=new Set(Object.values(records).flatMap(r=>[r.basis,...r.readings.map(x=>x.sourceId)]))
 return {records:freezeMeaning(records),sources:freezeMeaning(Object.fromEntries([...used].map(id=>[id,lib[id]]))),nativeAnchors:freezeMeaning(nativeAnchors)}
}
