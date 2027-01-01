import {source,reading,freezeMeaning} from './verseMeaning/common.js'
const rec=(id,author,title,tradition,edition,url)=>source('luke2124-'+id,author,title,tradition,edition,url)
const B=(id,title,url)=>rec(id,'Hebrew Bible',title,'Jewish Scripture','Native text and translations online; link only',url)
const lib=freezeMeaning(Object.fromEntries([
 ...[21,22,23,24].map(n=>rec('nab'+n,'USCCB','Luke '+n+' and notes','Catholic modern editorial','NABRE online text and notes; link only','https://bible.usccb.org/bible/luke/'+n+({21:'?10=',22:'?48=',23:'?29=',24:'?15='}[n]))),
 rec('cccEucharist','Catholic Church','Catechism §§1374–1376','Catholic interpretation','Holy See online edition; link only','https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_one/article_3/v_the_sacramental_sacrifice_thanksgiving_memorial_presence.index.html'),
 rec('augsburg','Augsburg Confession','Article X, Lord’s Supper','Lutheran confession','Book of Concord presentation; link only','https://bookofconcord.org/augsburg-confession/of-the-lords-supper/'),
 rec('westminster','Westminster Confession','Chapter 29, sections 6–7','Reformed confession','Orthodox Presbyterian Church presentation; link only','https://www.opc.org/wcf.html'),
 B('ex12','Exodus 12','https://www.sefaria.org/Exodus.12'),
 B('jer31','Jeremiah 31','https://www.sefaria.org/Jeremiah.31'),
 B('isa53','Isaiah 53','https://www.sefaria.org/Isaiah.53'),
 B('ps110','Psalm 110 (Hebrew numbering)','https://www.sefaria.org/Psalms.110'),
 rec('nostra','Second Vatican Council','Nostra aetate §4','Catholic conciliar teaching','1965; Holy See presentation; link only','https://press.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_decl_19651028_nostra-aetate_en.html'),
 B('ps22','Psalm 22 (Hebrew numbering)','https://www.sefaria.org/Psalms.22'),
 B('ps31','Psalm 31 (Hebrew numbering)','https://www.sefaria.org/Psalms.31'),
 B('hos10','Hosea 10','https://www.sefaria.org/Hosea.10'),
 B('ex20','Exodus 20','https://www.sefaria.org/Exodus.20'),
 rec('cccRes','Catholic Church','Catechism §§645–646','Catholic interpretation','Holy See online edition; link only','https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_two/article_5/paragraph_2_on_the_third_day_he_rose_from_the_dead.html'),
 rec('ocaRes','Lawrence Farley','Up It Comes Again—the Whack-a-Mole Heresy','Orthodox interpretation','Orthodox Church in America reflection; link only','https://www.oca.org/reflections/fr.-lawrence-farley/up-it-comes-againthe-whack-a-mole-heresy'),
 rec('pilateStone','Archaeological Museum of Milan','Inscription of Pontius Pilate (plaster cast)','Museum material evidence','Caesarea Maritima inscription, AD 26–36 by museum dating; link only','https://www.comune.milano.it/en/web/museo-archeologico-milano/le-collezioni-del-museo/cesarea-marittima/epigrafe-di-ponzio-pilato'),
 B('dan7','Daniel 7','https://www.sefaria.org/Daniel.7'),
].map(r=>[r.id,r])))
export const N=(n,loc,body)=>reading('luke2124-nab'+n,loc,body,'Modern Catholic textual/editorial interpretation, not independent historical evidence.')
export const H=(id,loc,body)=>reading('luke2124-'+id,loc,body,'Earlier Hebrew Scripture in its own setting; not later historical testimony about Luke.','context')
export const C=(id,loc,body)=>reading('luke2124-'+id,loc,body,'Named Reformed reception, not an eyewitness account; historical polemics and assumptions not adopted.')
export const T=(id,loc,body)=>reading('luke2124-'+id,loc,body,'Named later confessional interpretation, not historical evidence.')
export function chapter(c,sections,rows){
 const records={};for(const [n,k,summary,phrase,meaning,reflection,limits,extra=[]] of rows){const [range,context,shared]=sections[k];const readings=[...extra,...shared].filter((r,i,a)=>a.findIndex(x=>x.sourceId===r.sourceId)===i).slice(0,6);records['luke'+c+'-'+n]={basis:'luke2124-nab'+c,locator:'Luke '+c+':'+n,contextLocator:'Luke '+c+':'+range,summary,phrases:[[phrase,meaning]],context,reflection,limits,readings}}
 const used=new Set(Object.values(records).flatMap(r=>[r.basis,...r.readings.map(x=>x.sourceId)]));return {records:freezeMeaning(records),sources:freezeMeaning(Object.fromEntries([...used].map(id=>[id,lib[id]])))}
}
