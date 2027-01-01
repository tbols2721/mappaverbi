import {source,reading,freezeMeaning} from './verseMeaning/common.js'
const rec=(id,author,title,tradition,edition,url)=>source('luke1720-'+id,author,title,tradition,edition,url)
const B=(id,title,url)=>rec(id,'Hebrew Bible',title,'Jewish Scripture','Native text and translations online; link only',url)
const lib=freezeMeaning(Object.fromEntries([
 ...[17,18,19,20].map(n=>rec('nab'+n,'USCCB','Luke '+n+' and notes','Catholic modern editorial','NABRE online text and notes; link only','https://bible.usccb.org/bible/luke/'+n+(n===18?'?9=':''))),
 rec('calvinKingdom','John Calvin','Harmony of Matthew, Mark and Luke, volume 2','Reformed interpretation','William Pringle translation, 1846; link only','https://www.ccel.org/ccel/calvin/calcom32.ii.xxxviii.html'),
 rec('calvinJust','John Calvin','Harmony of Matthew, Mark and Luke, volume 2','Reformed interpretation','William Pringle translation, 1846; link only','https://www.ccel.org/ccel/calvin/calcom32.ii.xxxvii.html'),
 B('ex20','Exodus 20','https://www.sefaria.org/Exodus.20'),
 B('deut5','Deuteronomy 5','https://www.sefaria.org/Deuteronomy.5'),
 rec('josephus17','Flavius Josephus','Jewish Antiquities 17.299–323','Ancient Jewish historian','William Whiston translation, Lexundria; link only','https://lexundria.com/j_aj/17.299-17.323/wst'),
 B('ex21','Exodus 21–22','https://www.sefaria.org/Exodus.21-22'),
 B('num5','Numbers 5','https://www.sefaria.org/Numbers.5'),
 B('ez34','Ezekiel 34','https://www.sefaria.org/Ezekiel.34'),
 B('zech9','Zechariah 9','https://www.sefaria.org/Zechariah.9'),
 B('ps118','Psalm 118 (Hebrew numbering)','https://www.sefaria.org/Psalms.118'),
 B('isa56','Isaiah 56','https://www.sefaria.org/Isaiah.56'),
 B('jer7','Jeremiah 7','https://www.sefaria.org/Jeremiah.7'),
 rec('josephus18','Flavius Josephus','Jewish Antiquities 18.16–17','Ancient Jewish historian','William Whiston translation, Lexundria; link only','https://lexundria.com/j_aj/18.16-17/wst'),
 B('isa5','Isaiah 5','https://www.sefaria.org/Isaiah.5'),
 B('deut25','Deuteronomy 25','https://www.sefaria.org/Deuteronomy.25'),
 B('ex3','Exodus 3','https://www.sefaria.org/Exodus.3'),
 B('ps110','Psalm 110 (Hebrew numbering)','https://www.sefaria.org/Psalms.110'),
 B('lev14','Leviticus 14','https://www.sefaria.org/Leviticus.14'),
 B('gen6','Genesis 6','https://www.sefaria.org/Genesis.6'),
 B('gen19','Genesis 19','https://www.sefaria.org/Genesis.19'),
].map(r=>[r.id,r])))
export const N=(n,loc,body)=>reading('luke1720-nab'+n,loc,body,'Modern Catholic textual/editorial interpretation, not independent historical evidence.')
export const H=(id,loc,body)=>reading('luke1720-'+id,loc,body,'Earlier Hebrew Scripture in its own setting; not later historical testimony about Luke.','context')
export const C=(id,loc,body)=>reading('luke1720-'+id,loc,body,'Named Reformed reception, not an eyewitness account; historical polemics and assumptions not adopted.')
export const T=(id,loc,body)=>reading('luke1720-'+id,loc,body,'Named later confessional interpretation, not historical evidence.')
export function chapter(c,sections,rows){
 const records={};for(const [n,k,summary,phrase,meaning,reflection,limits,extra=[]] of rows){const [range,context,shared]=sections[k];const readings=[...extra,...shared].filter((r,i,a)=>a.findIndex(x=>x.sourceId===r.sourceId)===i).slice(0,6);records['luke'+c+'-'+n]={basis:'luke1720-nab'+c,locator:'Luke '+c+':'+n,contextLocator:'Luke '+c+':'+range,summary,phrases:[[phrase,meaning]],context,reflection,limits,readings}}
 const used=new Set(Object.values(records).flatMap(r=>[r.basis,...r.readings.map(x=>x.sourceId)]));return {records:freezeMeaning(records),sources:freezeMeaning(Object.fromEntries([...used].map(id=>[id,lib[id]])))}
}
