import {source,reading,freezeMeaning} from './verseMeaning/common.js'
const rec=(id,author,title,tradition,edition,url)=>source('luke1316-'+id,author,title,tradition,edition,url)
const B=(id,title,url)=>rec(id,'Hebrew Bible',title,'Jewish Scripture','Native text and translations online; link only',url)
const lib=freezeMeaning(Object.fromEntries([
 ...[13,14,15,16].map(n=>rec('nab'+n,'USCCB','Luke '+n+' and notes','Catholic modern editorial','NABRE online text and notes; link only','https://bible.usccb.org/bible/luke/'+n+(n===14?'?1=':''))),
 rec('calvinFig','John Calvin','Harmony of Matthew, Mark and Luke, volume 2','Reformed interpretation','William Pringle translation, 1846; link only','https://www.ccel.org/ccel/calvin/comment3/comm_vol32/htm/xxvii.htm'),
 B('deut22','Deuteronomy 22','https://www.sefaria.org/Deuteronomy.22'),
 B('prov25','Proverbs 25','https://www.sefaria.org/Proverbs.25'),
 rec('ccc1439','Catholic Church','Catechism §1439','Catholic interpretation','Holy See online edition; link only','https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_two/article_4/v_the_many_forms_of_penance_in_christian_life.index.html'),
 rec('ocaProdigal','Metropolitan Tikhon','Homily on the Sunday of the Prodigal Son','Orthodox interpretation','Orthodox Church in America; link only','https://www.oca.org/reflections/metropolitan-tikhon/homily-on-the-sunday-of-the-prodigal-son'),
 B('ez34','Ezekiel 34','https://www.sefaria.org/Ezekiel.34'),
 B('lev11','Leviticus 11','https://www.sefaria.org/Leviticus.11'),
 B('deut21','Deuteronomy 21','https://www.sefaria.org/Deuteronomy.21'),
 rec('calvinSteward','John Calvin','Harmony of Matthew, Mark and Luke, volume 2','Reformed interpretation','William Pringle translation, 1846; link only','https://www.ccel.org/c/calvin/comment2/hag2.htm'),
 rec('calvinLazarus','John Calvin','Harmony of Matthew, Mark and Luke, volume 2','Reformed interpretation','William Pringle translation, 1846; link only','https://www.ccel.org/ccel/calvin/comment3/comm_vol32/htm/xxxv.htm'),
 rec('cccMarriage','Catholic Church','Catechism §§2382–2386','Catholic interpretation','Holy See online edition; link only','https://www.vatican.va/content/catechism/en/part_three/section_two/chapter_two/article_6/iv_offenses_against_the_dignity_of_marriage.html'),
 B('deut24','Deuteronomy 24','https://www.sefaria.org/Deuteronomy.24'),
 B('deut15','Deuteronomy 15','https://www.sefaria.org/Deuteronomy.15'),
 B('ex20','Exodus 20','https://www.sefaria.org/Exodus.20'),
 B('ez17','Ezekiel 17','https://www.sefaria.org/Ezekiel.17'),
 B('ps118','Psalm 118 (Hebrew numbering)','https://www.sefaria.org/Psalms.118'),
].map(r=>[r.id,r])))
export const N=(n,loc,body)=>reading('luke1316-nab'+n,loc,body,'Modern Catholic textual/editorial interpretation, not independent historical evidence.')
export const H=(id,loc,body)=>reading('luke1316-'+id,loc,body,'Earlier Hebrew Scripture in its own setting; not later historical testimony about Luke.','context')
export const C=(id,loc,body)=>reading('luke1316-'+id,loc,body,'Named Reformed reception, not an eyewitness account; historical polemics and assumptions not adopted.')
export const T=(id,loc,body)=>reading('luke1316-'+id,loc,body,'Named later confessional interpretation, not historical evidence.')
export function chapter(c,sections,rows){
 const records={};for(const [n,k,summary,phrase,meaning,reflection,limits,extra=[]] of rows){const [range,context,shared]=sections[k];const readings=[...extra,...shared].filter((r,i,a)=>a.findIndex(x=>x.sourceId===r.sourceId)===i).slice(0,6);records['luke'+c+'-'+n]={basis:'luke1316-nab'+c,locator:'Luke '+c+':'+n,contextLocator:'Luke '+c+':'+range,summary,phrases:[[phrase,meaning]],context,reflection,limits,readings}}
 const used=new Set(Object.values(records).flatMap(r=>[r.basis,...r.readings.map(x=>x.sourceId)]));return {records:freezeMeaning(records),sources:freezeMeaning(Object.fromEntries([...used].map(id=>[id,lib[id]])))}
}
