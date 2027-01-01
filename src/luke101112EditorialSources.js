import {source,reading,freezeMeaning} from './verseMeaning/common.js'
const rec=(id,author,title,tradition,edition,url)=>source('luke101112-'+id,author,title,tradition,edition,url)
const B=(id,title,url)=>rec(id,'Hebrew Bible',title,'Jewish Scripture','Native text and translations online; link only',url)
const lib=freezeMeaning(Object.fromEntries([
 ...[10,11,12].map(n=>rec('nab'+n,'USCCB','Luke '+n+' and notes','Catholic modern editorial','NABRE online text and notes; link only','https://bible.usccb.org/bible/luke/'+n+(n===10?'?25=':n===11?'?2=':'?13='))),
 rec('calvin10','John Calvin','Harmony of Matthew, Mark and Luke, volume 3','Reformed interpretation','William Pringle translation, 1846; link only','https://www.ccel.org/ccel/calvin/calcom33.ii.vii.html'),
 rec('calvinMartha','John Calvin','Harmony of Matthew, Mark and Luke, volume 2','Reformed interpretation','William Pringle translation, 1846; link only','https://ccel.org/ccel/calvin/calcom32/calcom32.ii.xxiv.html'),
 B('deut6','Deuteronomy 6','https://www.sefaria.org/Deuteronomy.6'),
 B('lev19','Leviticus 19','https://www.sefaria.org/Leviticus.19'),
 B('num19','Numbers 19','https://www.sefaria.org/Numbers.19'),
 rec('calvinPrayer','John Calvin','Harmony of Matthew, Mark and Luke, volume 1','Reformed interpretation','William Pringle translation, 1845; link only','https://www.ccel.org/ccel/calvin/calcom31.ix.liv.html'),
 rec('ccc2846','Catholic Church','Catechism §§2846–2849','Catholic interpretation','Holy See online edition; link only','https://www.vatican.va/archive/ENG0015/__PAC.HTM'),
 B('ex8','Exodus 8','https://www.sefaria.org/Exodus.8'),
 B('jon3','Jonah 3','https://www.sefaria.org/Jonah.3'),
 B('kings10','1 Kings 10','https://www.sefaria.org/I_Kings.10'),
 B('lev27','Leviticus 27','https://www.sefaria.org/Leviticus.27'),
 B('gen4','Genesis 4','https://www.sefaria.org/Genesis.4'),
 B('chr24','2 Chronicles 24','https://www.sefaria.org/II_Chronicles.24'),
 rec('ccc1864','Catholic Church','Catechism §1864','Catholic interpretation','Holy See online edition; link only','https://www.vatican.va/content/catechism/en/part_three/section_one/chapter_one/article_8/iv_the_gravity_of_sin_mortal_and_venial_sin.html'),
 rec('calvinWealth','John Calvin','Harmony of Matthew, Mark and Luke, volume 2','Reformed interpretation','William Pringle translation, 1846; link only','https://ccel.org/ccel/calvin/calcom32/calcom32.ii.xxv.html'),
 B('num27','Numbers 27','https://www.sefaria.org/Numbers.27'),
 B('deut21','Deuteronomy 21','https://www.sefaria.org/Deuteronomy.21'),
 B('mic7','Micah 7','https://www.sefaria.org/Micah.7'),
 B('gen19','Genesis 19','https://www.sefaria.org/Genesis.19'),
].map(r=>[r.id,r])))
export const N=(n,loc,body)=>reading('luke101112-nab'+n,loc,body,'Modern Catholic textual/editorial interpretation, not independent historical evidence.')
export const H=(id,loc,body)=>reading('luke101112-'+id,loc,body,'Earlier Hebrew Scripture in its own setting; not later historical testimony about Luke.','context')
export const C=(id,loc,body)=>reading('luke101112-'+id,loc,body,'Named Reformed reception, not an eyewitness account; historical polemics and assumptions not adopted.')
export const T=(id,loc,body)=>reading('luke101112-'+id,loc,body,'Named later confessional interpretation, not historical evidence.')
export function chapter(c,sections,rows){
 const records={};for(const [n,k,summary,phrase,meaning,reflection,limits,extra=[]] of rows){const [range,context,shared]=sections[k];const readings=[...extra,...shared].filter((r,i,a)=>a.findIndex(x=>x.sourceId===r.sourceId)===i).slice(0,6);records['luke'+c+'-'+n]={basis:'luke101112-nab'+c,locator:'Luke '+c+':'+n,contextLocator:'Luke '+c+':'+range,summary,phrases:[[phrase,meaning]],context,reflection,limits,readings}}
 const used=new Set(Object.values(records).flatMap(r=>[r.basis,...r.readings.map(x=>x.sourceId)]));return {records:freezeMeaning(records),sources:freezeMeaning(Object.fromEntries([...used].map(id=>[id,lib[id]])))}
}
