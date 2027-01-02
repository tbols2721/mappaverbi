// Source-only editorial intake; external presentations link-only, original prose.
import {source,reading,freezeMeaning} from './verseMeaning/common.js'
const U=n=>source('exod-usccb-'+n,'USCCB','Exodus '+n+' and notes','Catholic modern editorial','NABRE online text and notes; link only','https://bible.usccb.org/bible/exodus/'+n+(n===26?'?31=':n===29?'?43=':n===33?'?18=':''))
const Rsrc=(n,url)=>source('exod-rashi'+n,'Rashi (Solomon ben Isaac)','Commentary on Exodus '+n,'Medieval Jewish interpretation','Judaica Press English presentation on Chabad; link only',url)
export const exodusSources=freezeMeaning(Object.fromEntries([
 ...[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,28,29,30,33].map(U),
 Rsrc(1,'https://www.chabad.org/library/bible_cdo/aid/9862/showrashi/true'),
 Rsrc(2,'https://www.chabad.org/library/bible_cdo/aid/9863'),
 Rsrc(3,'https://www.chabad.org/library/bible_cdo/aid/9864/jewish/showrashi/trueChapter-3.htm'),
 Rsrc(4,'https://www.chabad.org/library/bible_cdo/aid/9865/jewish/Chapter-4.htm'),
 Rsrc(5,'https://www.chabad.org/library/bible_cdo/aid/9866/jewish/showrashi/trueChapter-5.htm'),
 Rsrc(6,'https://www.chabad.org/library/bible_cdo/aid/9867/jewish/Chapter-6.htm'),
 Rsrc(7,'https://www.chabad.org/library/bible_cdo/aid/9868/jewish/Chapter-7.htm'),
 Rsrc(8,'https://www.chabad.org/library/bible_cdo/aid/9869/jewish/Chapter-8.htm'),
 Rsrc(9,'https://www.chabad.org/library/bible_cdo/aid/9870/jewish/Chapter-9.htm'),
 Rsrc(24,'https://www.chabad.org/library/bible_cdo/aid/9885/jewish/Chapter-24.htm'),
 Rsrc(25,'https://www.chabad.org/library/bible_cdo/aid/9886/jewish/Chapter-25.htm'),
 Rsrc(26,'https://www.chabad.org/library/bible_cdo/aid/9887/jewish/Chapter-26.htm'),
 Rsrc(27,'https://www.chabad.org/library/bible_cdo/aid/9888/jewish/Chapter-27.htm'),
 Rsrc(28,'https://www.chabad.org/library/bible_cdo/aid/9889/jewish/Chapter-28.htm'),
 Rsrc(29,'https://www.chabad.org/library/bible_cdo/aid/9890/jewish/Chapter-29.htm'),
 Rsrc(30,'https://www.chabad.org/library/bible_cdo/aid/9891/jewish/Chapter-30.htm'),
 Rsrc(31,'https://www.chabad.org/library/bible_cdo/aid/9892/jewish/Chapter-31.htm'),
 source('exod-web-40','World English Bible','Exodus chapter 40','Scripture','Public-domain WEB updated; compare native witnesses','https://ebible.org/engwebp/EXO40.htm'),
 source('exod-web-39','World English Bible','Exodus chapter 39','Scripture','Public-domain WEB updated; compare native witnesses','https://ebible.org/engwebp/EXO39.htm'),
 source('exod-web-38','World English Bible','Exodus chapter 38','Scripture','Public-domain WEB updated; compare native witnesses','https://ebible.org/engwebp/EXO38.htm'),
 source('exod-web-37','World English Bible','Exodus chapter 37','Scripture','Public-domain WEB updated; compare native witnesses','https://ebible.org/engwebp/EXO37.htm'),
 source('exod-web-36','World English Bible','Exodus chapter 36','Scripture','Public-domain WEB updated; compare native witnesses','https://ebible.org/engwebp/EXO36.htm'),
 Rsrc(35,'https://www.chabad.org/library/bible_cdo/aid/9896/jewish/Chapter-35.htm'),
 source('exod-web-35','World English Bible','Exodus chapter 35','Scripture','Public-domain WEB updated; compare native witnesses','https://ebible.org/engwebp/EXO35.htm'),
 Rsrc(34,'https://www.chabad.org/library/bible_cdo/aid/9895/jewish/Chapter-34.htm'),
 source('exod-web-34','World English Bible','Exodus chapter 34','Scripture','Public-domain WEB updated; compare native witnesses','https://ebible.org/engwebp/EXO34.htm'),
 Rsrc(33,'https://www.chabad.org/library/bible_cdo/aid/9894/jewish/Chapter-33.htm'),
 Rsrc(32,'https://www.chabad.org/library/bible_cdo/aid/9893/jewish/Chapter-32.htm'),
 source('exod-web-32','World English Bible','Exodus chapter 32','Scripture','Public-domain WEB updated; compare native witnesses','https://ebible.org/engwebp/EXO32.htm'),
 source('exod-web-31','World English Bible','Exodus chapter 31','Scripture','Public-domain WEB updated; compare actual native text','https://ebible.org/engwebp/EXO31.htm'),
 source('exod-web-27','World English Bible','Exodus chapter 27','Scripture','Public-domain WEB updated; compare actual local native witnesses','https://ebible.org/engwebp/EXO27.htm'),
 Rsrc(23,'https://www.chabad.org/library/bible_cdo/aid/9884/jewish/Chapter-23.htm'),
 Rsrc(22,'https://www.chabad.org/library/bible_cdo/aid/9883/jewish/Chapter-22.htm'),
 Rsrc(21,'https://www.chabad.org/library/bible_cdo/aid/9882/jewish/Chapter-21.htm'),
 Rsrc(20,'https://www.chabad.org/library/bible_cdo/aid/9881/jewish/Chapter-20.htm'),
 Rsrc(19,'https://www.chabad.org/library/bible_cdo/aid/9880/jewish/Chapter-19.htm'),
 Rsrc(18,'https://www.chabad.org/library/bible_cdo/aid/9879/jewish/Chapter-18.htm'),
 Rsrc(17,'https://www.chabad.org/library/bible_cdo/aid/9878/jewish/Chapter-17.htm'),
 Rsrc(16,'https://www.chabad.org/library/bible_cdo/aid/9877/jewish/Chapter-16.htm'),
 Rsrc(15,'https://www.chabad.org/library/bible_cdo/aid/9876/jewish/Chapter-15.htm'),
 Rsrc(14,'https://www.chabad.org/library/bible_cdo/aid/9875/jewish/Chapter-14.htm'),
 Rsrc(13,'https://www.chabad.org/library/bible_cdo/aid/9874/jewish/Chapter-13.htm'),
 Rsrc(12,'https://www.chabad.org/library/bible_cdo/aid/9873/showrashi/true/jewish/Chapter-12.htm'),
 source('exod-shabbat88','Babylonian Talmud','Shabbat 88a','Rabbinic Jewish interpretation','Sefaria online presentation; link only','https://www.sefaria.org/Shabbat.88'),
 source('exod-decalogue-jewish','Menachem Posner (Chabad.org)','What Are the Ten Commandments? – Aseret Hadibrot','Jewish contemporary explanation','Chabad English numbered presentation; link only','https://www.chabad.org/library/article_cdo/aid/2896/jewish/What-Are-the-Ten-Commandments.htm'),
 source('exod-decalogue-catholic','Catholic Catechism','Decalogue §§2056–2069','Catholic doctrine','Vatican English presentation; link only','https://www.vatican.va/content/catechism/en/part_three/section_two.html'),
 source('exod-decalogue-reformed','Westminster Larger Catechism','Questions 103–110','Reformed Presbyterian confession','Orthodox Presbyterian Church English presentation; link only','https://opc.org/lc.html'),
 source('exod-ccc-name','Catholic Catechism','The divine name, §§203–213','Catholic doctrine','Vatican English online presentation; link only','https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_one/article_1/paragraph_1_i_believe_in_god.index.html'),
 ...[['gen2','Genesis 2','genesis/2'],['gen46','Genesis 46','genesis/46'],['gen1','Genesis 1','genesis/1'],['gen6','Genesis 6','genesis/6'],['acts7','Acts 7','acts/7'],['matt5','Matthew 5','matthew/5'],['matt26','Matthew 26','matthew/26'],['heb9','Hebrews 9','hebrews/9'],['rom9','Romans 9','romans/9'],['1cor5','1 Corinthians 5','1corinthians/5'],['2cor3','2 Corinthians 3','2corinthians/3']].map(([id,title,p])=>source('exod-'+id,'Scripture',title,id.startsWith('gen')?'Jewish Scripture':'Christian Scripture','USCCB online text; link only','https://bible.usccb.org/bible/'+p))
].map(s=>[s.id,s])))
export const N=(c,loc,body)=>reading('exod-usccb-'+c,loc,body,'Modern Catholic editorial interpretation, not independent historical testimony.')
export const R=(c,loc,body)=>reading('exod-rashi'+c,loc,body,'Named medieval Jewish reading; the additional details are interpretation, not contemporary historical evidence.')
export const H=(id,loc,body)=>reading('exod-'+id,loc,body,'Scripture in its own literary context, not independent historical corroboration.','context')
export const C=(loc,body)=>reading('exod-ccc-name',loc,body,'Named later Catholic theology, not philological proof or a verdict about other readings.')
export function chapter(c,sections,rows){
 const records={}
 for(const [n,k,summary,phrase,meaning,reflection,limits,extra=[]] of rows){
  const [range,context,shared=[]]=sections[k],readings=[...extra,...shared].filter((r,i,a)=>a.findIndex(x=>x.sourceId===r.sourceId)===i).slice(0,6)
  records['exodus'+c+'-'+n]={basis:c===27||c===31||c===32||c===34||c===35||c===36||c===37||c===38||c===39||c===40?'exod-web-'+c:'exod-usccb-'+(c===8&&n<=4?7:c===22&&n===1?21:c),locator:'Exodus '+c+':'+n,contextLocator:'Exodus '+c+':'+range,summary,phrases:[[phrase,meaning]],context,reflection,limits,readings}
 }
 return {records:freezeMeaning(records),sources:exodusSources}
}
