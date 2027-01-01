import {source,reading,freezeMeaning} from './verseMeaning/common.js'
import {lukeSources} from './lukeEditorialSources.js'
const H=(id,title,url)=>source('luke456-'+id,'Hebrew Bible',title,'Jewish Scripture','Earlier Hebrew Scripture, online text; link only',url)
const sources=freezeMeaning({...lukeSources,...Object.fromEntries([
 ...[4,5,6].map(n=>source('luke-usccb-'+n,'USCCB','Luke chapter '+n+' and notes','Catholic modern editorial','NABRE online edition; link only','https://bible.usccb.org/bible/luke/'+n+(n===4?'?16=':''))),
 source('luke456-cyril12','Cyril of Alexandria','Commentary on Luke, sermons 12–25','Early Christian reception','Robert Payne Smith translation, 1859; Tertullian Project; link only','https://www.tertullian.org/fathers/cyril_on_luke_02_sermons_12_25.htm'),
 H('deut8','Deuteronomy 8','https://www.sefaria.org/Deuteronomy.8'),
 H('deut6','Deuteronomy 6','https://www.sefaria.org/Deuteronomy.6'),
 H('ps91','Psalm 91 (Hebrew numbering)','https://www.sefaria.org/Psalms.91'),
 H('isa61','Isaiah 61','https://www.sefaria.org/Isaiah.61'),
 H('isa58','Isaiah 58','https://www.sefaria.org/Isaiah.58'),
 H('lev25','Leviticus 25','https://www.sefaria.org/Leviticus.25'),
 H('kings17','1 Kings 17','https://www.sefaria.org/I_Kings.17'),
 H('kings5','2 Kings 5','https://www.sefaria.org/II_Kings.5'),
 H('lev14','Leviticus 14','https://www.sefaria.org/Leviticus.14'),
 H('sam21','1 Samuel 21','https://www.sefaria.org/I_Samuel.21'),
 H('lev24','Leviticus 24','https://www.sefaria.org/Leviticus.24'),
 H('deut23','Deuteronomy 23','https://www.sefaria.org/Deuteronomy.23'),
 H('ex20','Exodus 20','https://www.sefaria.org/Exodus.20'),
 H('lev19','Leviticus 19','https://www.sefaria.org/Leviticus.19'),
 source('luke456-mishnah-shabbat','Mishnah','Shabbat 7:2','Later rabbinic legal source','Compiled approximately AD 200; Sefaria; link only','https://www.sefaria.org/Mishnah_Shabbat.7.2'),
 source('luke456-mishnah-yoma','Mishnah','Yoma 8:6','Later rabbinic legal source','Compiled approximately AD 200; Sefaria; link only','https://www.sefaria.org/Mishnah_Yoma.8.6'),
 source('luke456-hillel','Babylonian Talmud','Shabbat 31a','Later rabbinic reception','William Davidson Talmud; link only','https://www.sefaria.org/Shabbat.31a'),
].map(x=>[x.id,x]))})
export const N=(n,loc,body)=>reading('luke-usccb-'+n,loc,body,'Modern Catholic editorial interpretation; not independent confirmation of the event.')
export const Hc=(id,loc,body)=>reading('luke456-'+id,loc,body,'Earlier Jewish Scripture in its own setting, not commentary on Luke or proof of Christian claims.','context')
export const Y=(n,loc,body,limit='Fifth-century Christian reception; broader polemics are not adopted.')=>reading('luke456-cyril'+n,loc,body,limit)
export const C=(loc,body)=>reading('luke-calvin',loc,body,'Named Reformed reading; no claim of consensus.')
export const J=(id,loc,body)=>reading('luke456-'+id,loc,body,'Later rabbinic testimony; not a transcript of first-century debate.','context')
export function chapter(c,sections,rows){const records={};for(const [n,k,summary,phrase,meaning,reflection,limits,extra=[]] of rows){const [range,context,shared]=sections[k];const readings=[...extra,...shared].filter((r,i,a)=>a.findIndex(x=>x.sourceId===r.sourceId)===i).slice(0,6);records[`luke${c}-${n}`]={basis:'luke-usccb-'+c,locator:`Luke ${c}:${n}`,contextLocator:`Luke ${c}:${range}`,summary,phrases:[[phrase,meaning]],context,reflection,limits,readings}}const used=new Set(Object.values(records).flatMap(r=>[r.basis,...r.readings.map(x=>x.sourceId)]));return {records:freezeMeaning(records),sources:freezeMeaning(Object.fromEntries([...used].map(id=>[id,sources[id]])))}}
