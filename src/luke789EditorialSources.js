import {source,reading,freezeMeaning} from './verseMeaning/common.js'
import {lukeSources} from './lukeEditorialSources.js'
const H=(id,title,url)=>source('luke789-'+id,'Hebrew Bible',title,'Jewish Scripture','Source-native text, Sefaria; translations link only',url)
const sources=freezeMeaning({...lukeSources,...Object.fromEntries([
 ...[7,8,9].map(n=>source('luke-usccb-'+n,'USCCB','Luke chapter '+n+' and notes','Catholic modern editorial','NABRE online text and notes; link only','https://bible.usccb.org/bible/luke/'+n+(n===7?'?23=':n===9?'?10=':''))),
 source('luke789-cyril27','Cyril of Alexandria','Commentary on Luke, sermons 27–38','Early Christian reception','Robert Payne Smith translation, 1859; Tertullian Project; link only','https://www.tertullian.org/fathers/cyril_on_luke_03_sermons_26_38.htm'),
 source('luke789-calvin2','John Calvin','Harmony of Matthew, Mark and Luke, volume 2','Reformed Protestant','William Pringle English translation, 1846; CCEL presentation; link only','https://www.ccel.org/c/calvin/comment2/hag2.htm'),
 source('luke789-challoner7','Douay–Rheims Bible, Challoner notes','Luke 7:47','Catholic historical commentary','Historical Challoner revision, CCEL presentation; link only','https://www.ccel.org/ccel/challoner/douayrheims/Luke/07.html'),
 source('luke789-cyril39','Cyril of Alexandria','Commentary on Luke, sermons 39–46','Early Christian reception','Robert Payne Smith translation, 1859; Tertullian Project; link only','https://www.tertullian.org/fathers/cyril_on_luke_04_sermons_39_46.htm'),
 source('luke789-oca-james','Orthodox Church in America','Apostle James, Brother of the Lord','Orthodox tradition','OCA life of the saint, October 23; link only','https://www.oca.org/saints/lives/2022/10/23/103039-apostle-james-the-brother-of-the-lord'),
 source('luke789-robertson8','A. T. Robertson','Word Pictures in the New Testament, Luke 8:19','Baptist scholarly interpretation','Robertson, 1930; CCEL online presentation; link only','https://www.ccel.org/ccel/robertson_at/wordpictures/files/LU8.RWP.html'),
 source('luke789-cyril47','Cyril of Alexandria','Commentary on Luke, sermons 47–56','Early Christian reception','Robert Payne Smith translation, 1859; Tertullian Project; link only','https://www.tertullian.org/fathers/cyril_on_luke_05_sermons_47_56.htm'),
 source('luke789-oca-transfiguration','Orthodox Church in America','Transfiguration','Orthodox liturgical interpretation','The Orthodox Faith, volume II; link only','https://www.oca.org/orthodoxy/the-orthodox-faith/worship/the-church-year/transfiguration'),
 source('luke789-compendium','Catholic Church','Compendium of the Catechism','Catholic doctrinal interpretation','Holy See online presentation, questions 109–110 (CCC 551–556); link only','https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_en.html'),
 source('luke789-josephus20','Flavius Josephus','Jewish Antiquities 20.118–136','Ancient Jewish historian','William Whiston translation, Lexundria; link only','https://lexundria.com/j_aj/20.118-20.136/wst'),
 source('luke789-bethsaida-tell','Bethsaida Excavations Project','About the excavation at et-Tell','Primary archaeological project report','Project description and modern interpretation; link only','https://bethsaidaarchaeology.org/about/'),
 source('luke789-bethsaida-araj','Mordechai Aviam / Center for Holy Lands Studies','First Season of Excavations at el-Araj','Primary excavation report','2016 report by excavation participant, publisher AG News; link only','https://news.ag.org/en/articles/news/2016/09/first%20season%20of%20excavations%20at%20el%20araj'),
 H('ex24','Exodus 24','https://www.sefaria.org/Exodus.24'),
 H('deut18','Deuteronomy 18','https://www.sefaria.org/Deuteronomy.18'),
 H('ex34','Exodus 34','https://www.sefaria.org/Exodus.34'),
 H('kings19','1 Kings 19','https://www.sefaria.org/I_Kings.19'),
 H('kings2-4','2 Kings 4','https://www.sefaria.org/II_Kings.4'),
 H('isa6','Isaiah 6','https://www.sefaria.org/Isaiah.6'),
 H('lev15','Leviticus 15','https://www.sefaria.org/Leviticus.15'),
 H('num15','Numbers 15','https://www.sefaria.org/Numbers.15'),
 H('kings17','1 Kings 17','https://www.sefaria.org/I_Kings.17'),
 H('isa35','Isaiah 35','https://www.sefaria.org/Isaiah.35'),
 H('isa61','Isaiah 61','https://www.sefaria.org/Isaiah.61'),
 H('mal3','Malachi 3','https://www.sefaria.org/Malachi.3'),
 H('ex23','Exodus 23','https://www.sefaria.org/Exodus.23'),
].map(x=>[x.id,x]))})
export const N=(n,loc,body)=>reading('luke-usccb-'+n,loc,body,'Modern Catholic editorial interpretation, not independent evidence for an event.')
export const Hc=(id,loc,body)=>reading('luke789-'+id,loc,body,'Earlier Jewish Scripture in its own setting, not direct commentary on Luke or proof of a Christian claim.','context')
export const Y=(loc,body)=>reading('luke789-cyril27',loc,body,'Named fifth-century Christian reception, not an eyewitness report; broader polemics not adopted.')
export const Y8=(loc,body)=>reading('luke789-cyril39',loc,body,'Named fifth-century Christian reception, not eyewitness evidence or clinical advice; broader polemics are not adopted.')
export const Y9=(loc,body)=>reading('luke789-cyril47',loc,body,'Named fifth-century Christian reception; historical anti-Jewish polemics and speculative claims about illness are not adopted.')
export const Arch=(id,loc,body)=>reading(id,loc,body,'Modern archaeological project interpretation; candidate place, not proof of a Gospel event or its exact location.','context')
export const Historic=(id,loc,body)=>reading(id,loc,body,'Later historical witness to regional context; not an account of the Gospel encounter.','context')
export const C1=(loc,body)=>reading('luke-calvin',loc,body,'Named Reformed reading; not independent historical evidence.')
export const Teaching=(id,loc,body)=>reading(id,loc,body,'Named later confessional interpretation, distinct from the narrative and historical evidence.')
export const C=(loc,body)=>reading('luke789-calvin2',loc,body,'Named Reformed interpretation; no claim of consensus.')
export const View=(id,loc,body)=>reading(id,loc,body,'Named later interpretation of the relationship terminology; not proof of an individual genealogy.')
export const Ch=(body)=>reading('luke789-challoner7','Note on Luke 7:47',body,'Named historical Catholic reading, not a universal doctrinal consensus.')
export function chapter(c,sections,rows){const records={};for(const [n,k,summary,phrase,meaning,reflection,limits,extra=[]] of rows){const [range,context,shared]=sections[k];const readings=[...extra,...shared].filter((r,i,a)=>a.findIndex(x=>x.sourceId===r.sourceId)===i).slice(0,6);records[`luke${c}-${n}`]={basis:'luke-usccb-'+c,locator:`Luke ${c}:${n}`,contextLocator:`Luke ${c}:${range}`,summary,phrases:[[phrase,meaning]],context,reflection,limits,readings}}const used=new Set(Object.values(records).flatMap(r=>[r.basis,...r.readings.map(x=>x.sourceId)]));return {records:freezeMeaning(records),sources:freezeMeaning(Object.fromEntries([...used].map(id=>[id,sources[id]])))}}
