// Source intake for the Luke 1–3 tranche; original editorial paraphrase only.
import {source,reading,freezeMeaning} from './verseMeaning/common.js'
const U=n=>source('luke-usccb-'+n,'USCCB','Luke chapter '+n+' and notes','Catholic modern editorial','NABRE online text and editorial notes','https://bible.usccb.org/bible/luke/'+n+(n===1?'?8=':''))
const H=(id,title,url)=>source('luke-'+id,'Hebrew Bible',title,'Jewish Scripture','Source-native chapter, Sefaria presentation; translations link-only',url)
export const lukeSources=freezeMeaning(Object.fromEntries([
 ...[1,2,3].map(U),
 source('luke-calvin','John Calvin','Harmony of the Evangelists','Reformed Protestant','Vol. 1, William Pringle English translation, CCEL presentation','https://www.ccel.org/ccel/calvin/calcom31.all.html'),
 source('luke-cyril','Cyril of Alexandria','Commentary on Luke, sermons 1–11','Early Christian reception','Robert Payne Smith English translation, Oxford 1859; Tertullian Project presentation','https://tertullian.org/fathers/cyril_on_luke_01_sermons_01_11.htm'),
 source('luke-ccc','Catechism of the Catholic Church','Conceived by the power of the Holy Spirit and born of the Virgin Mary','Catholic doctrinal reception','Vatican English online presentation, §§484–511','https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_two/artcile_3/paragraph_2_conceived_by_the_power_of_the_holy_spirit_and_born_of_the_virgin_mary.html'),
 source('luke-ccc-prayer','Catechism of the Catholic Church','The Way of Prayer','Catholic devotional reception','Vatican English online presentation, §§2673–2679','https://www.vatican.va/content/catechism/en/part_four/section_one/chapter_two/article_2/the_way_of_prayer.html'),
 source('luke-oca-annunciation','Orthodox Church in America','Annunciation','Eastern Orthodox liturgical reception','The Orthodox Faith, vol. II, online exposition','https://www.oca.org/orthodoxy/the-orthodox-faith/worship/the-church-year/annunciation'),
 source('luke-oca-baptism','Orthodox Church in America','Baptism','Eastern Orthodox liturgical reception','The Orthodox Faith, vol. II, online exposition','https://www.oca.org/orthodoxy/the-orthodox-faith/worship/the-sacraments/baptism'),
 source('luke-ccc-spirit','Catechism of the Catholic Church','The Spirit of Christ in the fullness of time','Catholic doctrinal reception','Vatican English presentation, §§717–726','https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_three/article_8/iv_the_spirit_of_christ_in_the_fullness_of_time.html'),
 source('luke-oca-meeting','Orthodox Church in America','Meeting of the Lord','Eastern Orthodox liturgical reception','The Orthodox Faith, vol. II, online exposition','https://www.oca.org/orthodoxy/the-orthodox-faith/worship/the-church-year/meeting-of-the-lord'),
 source('luke-josephus18','Flavius Josephus','Jewish Antiquities, Book XVIII','Ancient Jewish historiography','William Whiston English translation, Lexundria presentation','https://lexundria.com/j_aj/18/wst'),
 source('luke-josephus17','Flavius Josephus','Jewish Antiquities, Book XVII','Ancient Jewish historiography','William Whiston English translation, Lexundria presentation','https://lexundria.com/j_aj/17/wst'),
 source('luke-augustus','Augustus','Res Gestae Divi Augusti, §8','Roman primary inscription','Frederick W. Shipley translation, 1924; Lexundria presentation','https://lexundria.com/aug_anc/8/ship'),
 source('luke-papyrus','British Library','Papyrus 904 (P.Lond. III 904)','Roman documentary evidence','Catalogue record, column 2, Egypt AD 104','https://searcharchives.bl.uk/catalog/040-003725950'),
 source('luke-pilate','Israel Museum','Caesarea dedication naming Pontius Pilate','Roman inscription','Israel Antiquities Authority 1961-529, museum catalogue','https://www.imj.org.il/en/node/6580989'),
 source('luke-rashi-gen18','Rashi (Solomon ben Isaac)','Commentary on Genesis 18:14','Medieval Jewish commentary','M. Rosenbaum and A. M. Silbermann English presentation, Sefaria; link only','https://www.sefaria.org/Rashi_on_Genesis.18.14'),
 source('luke-rashi-isa40','Rashi (Solomon ben Isaac)','Commentary on Isaiah 40:3','Medieval Jewish commentary','Judaica Press Tanach with Rashi, Sefaria presentation; link only','https://www.sefaria.org/Rashi_on_Isaiah.40.3.1'),
 source('luke-tamid','Mishnah Tamid','Temple incense lot, Tamid 5:2','Later rabbinic witness','Mishnah (compiled around 200 CE), Sefaria presentation','https://www.sefaria.org/Tamid.32b'),
 H('chron24','1 Chronicles 24','https://www.sefaria.org/I_Chronicles.24'),
 H('gen17','Genesis 17','https://www.sefaria.org/Genesis.17'),
 H('gen18','Genesis 18','https://www.sefaria.org/Genesis.18'),
 H('gen22','Genesis 22','https://www.sefaria.org/Genesis.22'),
 H('sam2','1 Samuel 2','https://www.sefaria.org/I_Samuel.2'),
 H('sam7','2 Samuel 7','https://www.sefaria.org/II_Samuel.7'),
 H('mal3','Malachi 3','https://www.sefaria.org/Malachi.3'),
 H('dan8','Daniel 8','https://www.sefaria.org/Daniel.8'),
 H('ex30','Exodus 30','https://www.sefaria.org/Exodus.30'),
 H('ex13','Exodus 13','https://www.sefaria.org/Exodus.13'),
 H('lev12','Leviticus 12','https://www.sefaria.org/Leviticus.12'),
 H('num18','Numbers 18','https://www.sefaria.org/Numbers.18'),
 H('deut16','Deuteronomy 16','https://www.sefaria.org/Deuteronomy.16'),
 H('isa40','Isaiah 40','https://www.sefaria.org/Isaiah.40'),
 H('isa49','Isaiah 49','https://www.sefaria.org/Isaiah.49'),
 H('isa60','Isaiah 60','https://www.sefaria.org/Isaiah.60'),
 H('gen5','Genesis 5','https://www.sefaria.org/Genesis.5'),
 H('gen11','Genesis 11','https://www.sefaria.org/Genesis.11'),
 H('ruth4','Ruth 4','https://www.sefaria.org/Ruth.4'),
 H('chron3','1 Chronicles 3','https://www.sefaria.org/I_Chronicles.3'),
 H('chron2','1 Chronicles 2','https://www.sefaria.org/I_Chronicles.2'),
 H('judg13','Judges 13','https://www.sefaria.org/Judges.13'),
].map(x=>[x.id,x])))
export const C=(loc,body)=>reading('luke-calvin','Luke '+loc,body,'A named Reformed interpretation; historical conjectures and polemics are not adopted.')
export const Y=(loc,body)=>reading('luke-cyril',loc,body,'Fifth-century Christian interpretation, not an eyewitness report; broader polemics not adopted.')
export const Uc=(n,loc,body)=>reading('luke-usccb-'+n,loc,body,'Modern Catholic editorial interpretation, not independent confirmation of events.')
export const Hc=(id,loc,body)=>reading('luke-'+id,loc,body,'Earlier Jewish Scripture in its own setting; not independent evidence for Luke or a Jewish endorsement of later Christian claims.','context')
export const J=(book,loc,body)=>reading('luke-josephus'+book,loc,body,'Later first-century historical account, not an eyewitness or independent confirmation of the Gospel’s religious claims.','context')
export const Ra=(id,loc,body)=>reading('luke-rashi-'+id,loc,body,'Rashi comments on the earlier Hebrew Bible passage in its own Jewish setting, not on Luke.','context')
export const R=(id,loc,body,limit)=>reading('luke-'+id,loc,body,limit,'context')
export const T=(loc,body)=>reading('luke-tamid',loc,body,'Later rabbinic compilation preserves a Temple tradition; not a contemporary report of Zechariah’s individual service.','context')
export const K=(loc,body)=>reading('luke-ccc',loc,body,'Named Catholic doctrine; not a textual-critical proof or an independent historical witness.')
export const KS=(loc,body)=>reading('luke-ccc-spirit',loc,body,'Named Catholic doctrinal interpretation, not a historical claim about independently observed events.')
export const KP=(loc,body)=>reading('luke-ccc-prayer',loc,body,'Named Catholic devotional reception, not a claim that Luke records the later prayer in this form.')
export const O=(id,loc,body)=>reading('luke-oca-'+id,loc,body,'Named Eastern Orthodox liturgical reception; later celebration, not a contemporary calendar date.')
// A section-level reading gives passage context; verse-level explanations,
// phrase and question are authored explicitly, never inferred from a nearby verse.
export function buildLukeChapter(chapter,sections,rows){
 const records={}
 for(const row of rows){
  const [n,section,summary,phrase,phraseMeaning,reflection,limits,extra=[]]=row
  const [range,context,sectionReadings]=sections[section]
  const readings=[...extra,...sectionReadings].filter((r,i,a)=>a.findIndex(x=>x.sourceId===r.sourceId)===i).slice(0,6)
  records['luke'+chapter+'-'+n]={basis:'luke-usccb-'+chapter,locator:'Luke '+chapter+':'+n,contextLocator:'Luke '+chapter+':'+range,summary,phrases:[[phrase,phraseMeaning]],context,reflection,limits,readings}
 }
 const used=new Set(Object.values(records).flatMap(record=>[record.basis,...record.readings.map(r=>r.sourceId)]))
 return {records:freezeMeaning(records),sources:freezeMeaning(Object.fromEntries([...used].map(id=>[id,lukeSources[id]])))}
}
