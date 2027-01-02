import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as ch1 from '../src/verseMeaning/deuteronomy1.js'
import * as ch2 from '../src/verseMeaning/deuteronomy2.js'
import * as ch3 from '../src/verseMeaning/deuteronomy3.js'
import * as ch4 from '../src/verseMeaning/deuteronomy4.js'
import * as ch5 from '../src/verseMeaning/deuteronomy5.js'
import * as ch6 from '../src/verseMeaning/deuteronomy6.js'
import * as ch7 from '../src/verseMeaning/deuteronomy7.js'
import * as ch8 from '../src/verseMeaning/deuteronomy8.js'
import * as ch9 from '../src/verseMeaning/deuteronomy9.js'
import * as ch10 from '../src/verseMeaning/deuteronomy10.js'
import * as ch11 from '../src/verseMeaning/deuteronomy11.js'
import * as ch12 from '../src/verseMeaning/deuteronomy12.js'
import * as ch13 from '../src/verseMeaning/deuteronomy13.js'
import * as ch14 from '../src/verseMeaning/deuteronomy14.js'
import * as ch15 from '../src/verseMeaning/deuteronomy15.js'
import * as ch16 from '../src/verseMeaning/deuteronomy16.js'
import * as ch17 from '../src/verseMeaning/deuteronomy17.js'
import * as ch18 from '../src/verseMeaning/deuteronomy18.js'
import * as ch19 from '../src/verseMeaning/deuteronomy19.js'
import * as ch20 from '../src/verseMeaning/deuteronomy20.js'
import * as ch21 from '../src/verseMeaning/deuteronomy21.js'
import * as ch22 from '../src/verseMeaning/deuteronomy22.js'
import * as ch23 from '../src/verseMeaning/deuteronomy23.js'
import * as ch24 from '../src/verseMeaning/deuteronomy24.js'
import * as ch25 from '../src/verseMeaning/deuteronomy25.js'
import * as ch26 from '../src/verseMeaning/deuteronomy26.js'
import * as ch27 from '../src/verseMeaning/deuteronomy27.js'
import * as ch28 from '../src/verseMeaning/deuteronomy28.js'
import * as ch29 from '../src/verseMeaning/deuteronomy29.js'
import * as ch30 from '../src/verseMeaning/deuteronomy30.js'
import * as ch31 from '../src/verseMeaning/deuteronomy31.js'
import * as ch32 from '../src/verseMeaning/deuteronomy32.js'
import * as ch33 from '../src/verseMeaning/deuteronomy33.js'
import * as ch34 from '../src/verseMeaning/deuteronomy34.js'
const inv=JSON.parse(readFileSync('docs/deuteronomy-native-inventory.json'))
const sha=s=>createHash('sha256').update(s).digest('hex')
const data=readFileSync(inv.corpus)
const book=JSON.parse(gunzipSync(data)).find(b=>b.code==='Deut')
const ed=['drc','vul','cpdv','kjv','web']
test('exact book inventory and all available native witnesses',()=>{
 assert.equal(sha(data),inv.corpusSha256)
 assert.equal(book.chapters.length,34)
 let total=0
 for(const [ci,ch] of book.chapters.entries())for(const [vi,r] of ch.entries()){
  total++;assert.equal(inv.chapters[ci].rows[vi].native,`Deut.${ci+1}.${vi+1}`)
  for(const [i,e] of ed.entries()){
   assert.ok(r[i]?.trim());assert.deepEqual(inv.chapters[ci].rows[vi].witnesses[e],{ref:`Deut.${ci+1}.${vi+1}`,sha256:sha(r[i])})
  }
 }
 assert.equal(total,959);assert.deepEqual(inv.counts,Object.fromEntries(ed.map(e=>[e,959])))
})
test('source-guide chapters exact native references and production record schema',()=>{
 const shards=[ch1,ch2,ch3,ch4,ch5,ch6,ch7,ch8,ch9,ch10,ch11,ch12,ch13,ch14,ch15,ch16,ch17,ch18,ch19,ch20,ch21,ch22,ch23,ch24,ch25,ch26,ch27,ch28,ch29,ch30,ch31,ch32,ch33,ch34];let total=0,seen=new Set()
 for(const [ci,ch] of shards.entries()){
  assert.equal(Object.keys(ch.records).length,book.chapters[ci].length)
  for(const [vi,r] of book.chapters[ci].entries()){
   total++;const id=`deuteronomy${ci+1}-${vi+1}`,native=`Deut.${ci+1}.${vi+1}`
   assert.ok(validVerseMeaningRecord(ch.records[id],ch.sources),id)
   for(const [i,e] of ed.entries()){assert.equal(ch.nativeAnchors[id][e],native);assert.ok(r[i]);assert.ok(!seen.has(e+':'+native));seen.add(e+':'+native)}
  }
 }
 assert.equal(total,959);assert.equal(seen.size,4795)
})
test('chapter one preserves actual semantic boundaries and historical limits',()=>{
 const r=n=>book.chapters[0][n-1]
 assert.match(r(1)[0],/gold/);assert.match(r(1)[4],/Dizahab/)
 assert.match(r(1)[4],/Suf/);assert.match(ch1.records["deuteronomy1-1"].summary,/WEB names Suf/)
 assert.match(r(25)[1],/ostenderent ubertatem/);assert.match(ch1.records["deuteronomy1-25"].summary,/DRC\/VUL\/CPDV/)
 assert.doesNotMatch(r(9)[0],/bear/);assert.match(r(9)[3],/bear/)
 assert.match(r(11)[0],/many thousands/);assert.match(r(11)[3],/thousand times/)
 assert.match(r(15)[0],/tribunes/);assert.match(r(15)[3],/thousands/)
 assert.match(ch1.records['deuteronomy1-15'].limits,/Roman/)
 assert.match(ch1.records['deuteronomy1-17'].readings[1].locator,/James 2/)
 assert.match(ch1.records['deuteronomy1-37'].limits,/Numbers 20:12/)
})

test('chapter two preserves territorial restraint, name variants and the ethical difficulty of collective killing',()=>{
 const r=n=>book.chapters[1][n-1]
 assert.match(r(5)[0],/not give/);assert.match(r(9)[3],/not give/);assert.match(r(19)[4],/not give/)
 assert.match(r(11)[4],/Rephaim/);assert.match(ch2.records["deuteronomy2-11"].summary,/WEB uses Rephaim/)
 assert.match(r(20)[1],/Zomzommim/);assert.match(r(20)[2],/Zamzummim/);assert.match(r(20)[4],/Rephaim/);assert.match(ch2.records["deuteronomy2-20"].summary,/CPDV\/KJV\/WEB/)
 assert.match(r(23)[0],/Cappadocia/);assert.match(r(23)[3],/Caphtor/)
 assert.match(r(34)[0],/women and children/);assert.match(r(34)[3],/women, and the little ones/)
 assert.match(ch2.records['deuteronomy2-34'].limits,/no authorization/)
 assert.match(ch2.records['deuteronomy2-34'].readings[0].body,/doubt/)
})

test('chapter three distinguishes object dimensions and explicit civilian harm from historical proof',()=>{
 const r=n=>book.chapters[2][n-1]
 assert.match(r(6)[0],/women and children/);assert.match(r(6)[3],/women, and children/)
 assert.match(r(11)[0],/bed of iron/);assert.match(r(11)[3],/bedstead of iron/)
 assert.match(ch3.records['deuteronomy3-11'].phrases[0][1],/not directly to Og/)
 assert.match(ch3.records['deuteronomy3-11'].limits,/not independent/)
 assert.match(ch3.records['deuteronomy3-6'].limits,/No independently/)
 assert.match(ch3.records['deuteronomy3-26'].limits,/Numbers 20:12/)
 assert.match(r(25)[2],/I will cross/);assert.match(ch3.records["deuteronomy3-25"].summary,/DRC\/VUL\/CPDV/)
 assert.match(r(29)[0],/temple of Phogor/);assert.match(r(29)[2],/shrine of Peor/);assert.match(r(29)[4],/Beth Peor/)
})

test('chapter four exact imagery, refuge and named source contexts',()=>{
 const r=n=>book.chapters[3][n-1]
 assert.match(r(9)[0],/words/);assert.match(r(9)[4],/things/)
 assert.match(r(19)[0],/service/);assert.match(r(19)[4],/allotted/)
 assert.match(r(42)[0],/a day or two before/);assert.match(r(42)[4],/in time past/)
 assert.match(r(48)[2],/Zion.*Hermon/);assert.match(ch4.records['deuteronomy4-48'].reflection,/Jerusalem/)
 assert.equal(ch4.records['deuteronomy4-2'].readings[0].locator,'Commentary on 4:2')
 assert.equal(ch4.records['deuteronomy4-24'].readings[0].locator,'Hebrews 12:28–29')
})

test('chapter five native covenant, Decalogue numbering and distinct Sabbath rationale',()=>{
 const r=n=>book.chapters[4][n-1]
 assert.match(r(17)[0],/kill/);assert.match(r(17)[4],/murder/)
 assert.match(r(14)[4],/may rest as well as you/)
 assert.match(r(15)[0],/Egypt/);assert.match(r(15)[4],/Egypt/)
 assert.equal(ch5.records['deuteronomy5-7'].readings.length,2)
 assert.equal(ch5.records['deuteronomy5-15'].readings[0].locator,'Exodus 20:8–11')
 assert.match(ch5.records['deuteronomy5-16'].limits,/abuse/)
})

test('chapter six Shema and exact adjacent fullness/warning distinctions',()=>{
 const r=n=>book.chapters[5][n-1]
 assert.match(r(12)[0],/full/);assert.match(r(12)[4],/forget/);assert.match(r(13)[0],/forget/)
 assert.match(r(25)[0],/merciful/);assert.match(r(25)[4],/righteousness/)
 assert.equal(ch6.records['deuteronomy6-4'].readings.length,3)
 assert.match(ch6.records['deuteronomy6-12'].limits,/No automatic clause equivalence/)
})

test('chapter seven exact variant, agency, covenant and non-authorization constraints',()=>{
 const r=n=>book.chapters[6][n-1]
 assert.match(r(1)[0],/destroyed/);assert.match(r(1)[4],/casts out/)
 assert.match(r(23)[0],/shall slay/);assert.match(r(23)[2],/you shall slay/);assert.match(r(23)[4],/confuse/)
 assert.match(r(26)[0],/anathema/);assert.match(r(26)[4],/devoted thing/)
 assert.match(ch7.records['deuteronomy7-2'].limits,/no authorization/)
 assert.equal(ch7.records['deuteronomy7-7'].readings[0].locator,'Commentary on 7:7')
 assert.equal(ch7.records['deuteronomy7-9'].readings[0].locator,'Commentary on 7:9')
})

test('chapter eight exact wilderness imagery, gratitude, and named reception',()=>{
 const r=n=>book.chapters[7][n-1]
 assert.match(r(4)[0],/not worn/);assert.match(r(4)[4],/swell/)
 assert.match(r(9)[0],/brass/);assert.match(r(9)[4],/copper/)
 assert.match(r(16)[0],/mercy/);assert.match(r(16)[4],/do you good/)
 assert.match(ch8.records['deuteronomy8-3'].limits,/No advice to deny food/)
 assert.equal(ch8.records['deuteronomy8-3'].readings[0].locator,'Matthew 4:1–4 WEB')
 assert.equal(ch8.records['deuteronomy8-10'].readings[0].locator,'Mishneh Torah, Blessings 1:1–2')
})

test('chapter nine exact names, intercession and variant sources',()=>{
 const r=n=>book.chapters[8][n-1]
 assert.match(r(2)[0],/Enacims/);assert.match(r(2)[4],/Anakim/)
 assert.match(r(22)[0],/graves of lust/i);assert.match(r(22)[4],/Kibroth Hattaavah/)
 assert.match(r(23)[0],/Cadesbarne/);assert.match(r(23)[4],/Kadesh Barnea/)
 assert.equal(ch9.records['deuteronomy9-25'].readings[0].locator,'Commentary on 9:25')
 assert.match(ch9.records['deuteronomy9-18'].limits,/No dangerous fasting/)
 assert.match(ch9.records['deuteronomy9-6'].limits,/no modern territorial entitlement/)
})

test('chapter ten exact differing place and population narratives, and heart metaphor',()=>{
 const r=n=>book.chapters[9][n-1]
 assert.match(r(3)[0],/setim/);assert.match(r(3)[4],/acacia/)
 assert.match(r(4)[0],/ten words/);assert.match(r(4)[4],/ten commandments/)
 assert.match(r(6)[0],/Mosera/);assert.match(r(6)[4],/Moserah/)
 assert.equal(ch10.records['deuteronomy10-6'].readings.length,2)
 assert.match(ch10.records['deuteronomy10-6'].readings[0].body,/Mount Hor/)
 assert.equal(ch10.records['deuteronomy10-16'].readings.length,3)
 assert.match(ch10.records['deuteronomy10-19'].limits,/not an exhaustive definition/)
 assert.match(ch10.records['deuteronomy10-22'].readings[1].body,/seventy-five/)
})

test('chapter eleven exact rain voices, worship imagery and variant landscape',()=>{
 const r=n=>book.chapters[10][n-1]
 assert.match(r(10)[2],/irrigation/);assert.match(r(10)[4],/with your foot/)
 assert.match(r(14)[0],/He will give/);assert.match(r(14)[4],/I will give/)
 assert.match(r(23)[0],/destroy/);assert.match(r(23)[2],/scatter/);assert.match(r(23)[4],/drive out/)
 assert.match(r(30)[0],/valley/);assert.match(r(30)[4],/oaks of Moreh/)
 assert.equal(ch11.records['deuteronomy11-13'].readings[0].locator,'Commentary on 11:13')
 assert.match(ch11.records['deuteronomy11-24'].limits,/No coordinates/)
 assert.match(ch11.records['deuteronomy11-17'].limits,/No claim that real drought/)
})

test('chapter twelve ritual distinction, native boundary and external Hebrew chapter shift',()=>{
 const r=n=>book.chapters[11][n-1]
 assert.match(r(15)[0],/blemish/);assert.match(r(15)[4],/unclean and the clean may eat/)
 assert.match(r(23)[0],/soul/);assert.match(r(23)[4],/life/)
 assert.match(r(24)[4],/You shall not eat it/);assert.match(r(25)[4],/You shall not eat it/)
 assert.match(ch12.records['deuteronomy12-15'].readings[0].body,/enduring blemish/)
 assert.match(ch12.records['deuteronomy12-32'].summary,/13:1/)
 assert.equal(ch12.records['deuteronomy12-32'].readings[0].locator,'Commentary on 13:1 (bundled 12:32)')
 assert.match(ch12.records['deuteronomy12-31'].limits,/No method/)
})

test('chapter thirteen exact native numbering and source-specific locators, severe ethical limits',()=>{
 const r=n=>book.chapters[12][n-1]
 assert.equal(book.chapters[12].length,18)
 assert.match(r(3)[0],/may appear/);assert.match(r(3)[4],/to know/)
 assert.match(r(13)[0],/Belial/);assert.match(r(13)[4],/wicked fellows/)
 assert.match(r(17)[0],/anathema/);assert.match(r(17)[4],/devoted thing/)
 assert.equal(ch13.records['deuteronomy13-1'].readings[0].locator,'Commentary on Hebrew 13:2 (bundled 13:1)')
 assert.match(ch13.records['deuteronomy13-14'].summary,/13:15/)
 for(const n of [5,8,9,10,11,15,16,17])assert.match(ch13.records['deuteronomy13-'+n].limits,/No authorization of harm/)
})

test('chapter fourteen distinct species renderings, uncertain identities and tithe scopes',()=>{
 const r=n=>book.chapters[13][n-1]
 assert.match(r(5)[0],/camelopardalus/);assert.match(r(5)[2],/giraffe/);assert.match(r(5)[4],/chamois/)
 assert.match(r(7)[2],/hyrax/);assert.match(r(7)[4],/rabbit/)
 assert.equal(ch14.records['deuteronomy14-12'].readings[0].locator,'Note on 14:12–18')
 assert.match(r(20)[0],/All that/);assert.match(r(20)[4],/birds/)
 assert.match(ch14.records['deuteronomy14-21'].readings[0].body,/hypothesis/)
 assert.match(r(28)[0],/another tithe/);assert.match(r(28)[4],/all the tithe/)
 assert.match(ch14.records['deuteronomy14-29'].readings[0].body,/third year/)
})

test('chapter fifteen exact release, poverty tension, forced labor distinctions and source limits',()=>{
 const r=n=>book.chapters[14][n-1]
 assert.match(r(1)[0],/remission/);assert.match(r(1)[4],/cancel debts/)
 assert.match(ch15.records['deuteronomy15-1'].readings[0].body,/debate/)
 assert.match(ch15.records['deuteronomy15-4'].limits,/morally deficient/)
 assert.match(r(10)[0],/craftily/);assert.match(r(10)[4],/grieved/)
 assert.match(ch15.records['deuteronomy15-11'].readings[0].locator,/Matthew 26/)
 assert.match(ch15.records['deuteronomy15-17'].readings[0].body,/Jubilee/)
 assert.match(ch15.records['deuteronomy15-17'].limits,/No method/)
 assert.match(r(18)[0],/wages/);assert.match(r(18)[4],/double/)
 assert.match(ch15.records['deuteronomy15-21'].limits,/disabled people/)
})

test('chapter sixteen calendar, festival inclusion and judicial distinctions',()=>{
 const r=n=>book.chapters[15][n-1]
 assert.match(r(1)[0],/phase/);assert.match(r(1)[4],/Abib/)
 assert.match(r(3)[0],/fear/);assert.match(r(3)[4],/haste/)
 assert.match(ch16.records['deuteronomy16-1'].readings[0].body,/Numbers33:3/)
 assert.match(ch16.records['deuteronomy16-10'].readings[0].locator,/Acts 2/)
 assert.match(r(13)[2],/orchard/);assert.match(r(13)[4],/threshing floor/)
 assert.match(ch16.records['deuteronomy16-16'].limits,/No broad exclusion/)
 assert.match(ch16.records['deuteronomy16-19'].readings[0].body,/bias/)
 assert.match(r(22)[0],/statue/);assert.match(r(22)[4],/sacred stone/)
})

test('chapter seventeen witness rule, severe penalty, judicial scope and written royal law',()=>{
 const r=n=>book.chapters[16][n-1]
 assert.match(r(6)[0],/two or three/);assert.match(r(6)[4],/one witness/)
 assert.match(ch17.records['deuteronomy17-6'].limits,/No permission/)
 assert.match(r(8)[0],/leprosy/);assert.match(r(8)[4],/stroke/)
 assert.match(ch17.records['deuteronomy17-11'].limits,/unlawful/)
 assert.match(r(18)[0],/Deuteronomy/);assert.match(r(18)[4],/copy of this law/)
 assert.match(ch17.records['deuteronomy17-18'].readings[0].body,/Onkelos/)
 assert.match(ch17.records['deuteronomy17-20'].readings[0].body,/Saul/)
})

test('chapter eighteen priestly variants, prophets and differing named interpretations',()=>{
 const r=n=>book.chapters[17][n-1]
 assert.match(r(3)[0],/breast/);assert.match(r(3)[4],/cheeks/)
 assert.match(r(8)[0],/succession/);assert.match(r(8)[4],/sale/)
 assert.match(r(12)[0],/destroy/);assert.match(r(12)[4],/drives them out/)
 assert.match(ch18.records['deuteronomy18-10'].limits,/No procedure/)
 assert.equal(ch18.records['deuteronomy18-15'].readings.length,2)
 assert.match(ch18.records['deuteronomy18-15'].readings[0].body,/prophet to prophet/)
 assert.match(ch18.records['deuteronomy18-15'].readings[1].locator,/Acts 3/)
 assert.match(ch18.records['deuteronomy18-22'].phrases[0][1],/13:1–3/)
})

test('chapter nineteen refuge intent and testimony contexts; distinct later compensation and nonretaliation',()=>{
 const r=n=>book.chapters[18][n-1]
 assert.match(r(4)[0],/ignorantly/);assert.match(r(4)[4],/unintentionally/)
 assert.match(r(7)[0],/equal distance/);assert.doesNotMatch(r(7)[4],/equal distance/)
 assert.match(ch19.records['deuteronomy19-11'].limits,/No procedural/)
 assert.match(ch19.records['deuteronomy19-15'].readings[0].body,/single witness/)
 assert.equal(ch19.records['deuteronomy19-21'].readings.length,2)
 assert.match(ch19.records['deuteronomy19-21'].readings[0].body,/financial compensation/)
 assert.match(ch19.records['deuteronomy19-21'].readings[1].locator,/Matthew 5:38–42/)
})

test('chapter twenty ancient violence and unequal terms, text scope without modern authorization',()=>{
 const r=n=>book.chapters[19][n-1]
 assert.match(r(6)[0],/common/);assert.match(r(6)[4],/fruit/)
 assert.match(r(11)[0],/tribute/);assert.match(r(11)[4],/forced laborers/)
 assert.match(ch20.records['deuteronomy20-14'].limits,/No endorsement of enslavement/)
 assert.match(ch20.records['deuteronomy20-16'].limits,/No justification of mass killing/)
 assert.equal(ch20.records['deuteronomy20-15'].readings[0].locator,'Note on 20:15')
 assert.match(ch20.records['deuteronomy20-19'].readings[0].body,/rhetorical question/)
 assert.match(ch20.records['deuteronomy20-20'].limits,/No weapon construction/)
})

test('chapter twenty-one ritual variants, captivity, severe penalties and later distinct readings',()=>{
 const r=n=>book.chapters[20][n-1]
 assert.match(r(4)[0],/stony/);assert.match(r(4)[4],/running water/)
 assert.match(r(5)[0],/unclean/);assert.match(r(5)[4],/assault/)
 assert.match(ch21.records['deuteronomy21-12'].readings[0].body,/grow/)
 assert.match(ch21.records['deuteronomy21-13'].limits,/No presumption of consent/)
 assert.match(r(14)[4],/slave/);assert.match(ch21.records['deuteronomy21-21'].limits,/No permission to harm/)
 assert.equal(ch21.records['deuteronomy21-23'].readings.length,2)
 assert.match(ch21.records['deuteronomy21-23'].readings[1].locator,/Galatians 3/)
})

test('chapter twenty-two various laws, invalid evidence and safety limits, external numbering',()=>{
 const r=n=>book.chapters[21][n-1]
 assert.match(r(5)[3],/pertaineth/);assert.match(r(5)[4],/clothing/)
 assert.match(r(9)[0],/sanctified/);assert.match(r(9)[4],/defiled/)
 assert.match(ch22.records['deuteronomy22-15'].readings[0].body,/medically unfounded/)
 assert.match(ch22.records['deuteronomy22-17'].readings[0].body,/figuratively/)
 for(const n of [24,25,26,27,28,29])assert.match(ch22.records['deuteronomy22-'+n].limits,/No assumption of consent/)
 assert.match(ch22.records['deuteronomy22-29'].limits,/assailant/)
 assert.match(ch22.records['deuteronomy22-30'].summary,/NABRE23:1/)
 assert.equal(ch22.records['deuteronomy22-30'].readings[0].locator,'Commentary on Hebrew 23:1 (bundled 22:30)')
})

test('chapter twenty-three native and Hebrew/NABRE shifted references, restrictions and source distinctions',()=>{
 const r=n=>book.chapters[22][n-1]
 assert.equal(book.chapters[22].length,25)
 assert.match(r(1)[0],/church/);assert.match(r(1)[4],/assembly/)
 assert.equal(ch23.records['deuteronomy23-1'].readings[0].locator,'Note on NABRE 23:2 (bundled 23:1)')
 assert.match(ch23.records['deuteronomy23-1'].readings[1].locator,/Isaiah 56/)
 assert.match(r(4)[4],/Pethor/);assert.match(r(4)[0],/Mesopotamia in Syria/)
 assert.match(ch23.records['deuteronomy23-15'].readings[0].locator,/23:16/)
 assert.match(ch23.records['deuteronomy23-17'].readings[0].body,/inconclusive/)
 assert.equal(ch23.records['deuteronomy23-18'].readings.length,2)
 assert.match(ch23.records['deuteronomy23-19'].readings[0].body,/borrower/)
 assert.match(ch23.records['deuteronomy23-25'].summary,/23:26/)
})

test('chapter twenty-four conditional remarriage, Miriam identity, wage and individual responsibility',()=>{
 const r=n=>book.chapters[23][n-1]
 assert.match(ch24.records['deuteronomy24-1'].phrases[0][1],/verses1–4/)
 assert.equal(ch24.records['deuteronomy24-1'].readings.length,2)
 assert.match(r(9)[0],/Mary/);assert.match(r(9)[4],/Miriam/)
 assert.match(ch24.records['deuteronomy24-9'].readings[0].locator,/Numbers 12/)
 assert.match(r(15)[0],/maintaineth his life/);assert.match(r(15)[4],/sets his heart/)
 assert.match(ch24.records['deuteronomy24-16'].limits,/No authorization of capital punishment/)
 assert.match(ch24.records['deuteronomy24-20'].readings[0].body,/glory/)
})

test('chapter twenty-five native wording, distinct historic legal readings and textual parallels',()=>{
 const r=n=>book.chapters[24][n-1]
 assert.equal(book.chapters[24].length,19)
 assert.match(r(1)[1],/palmam/);assert.match(r(1)[4],/justify/)
 assert.match(r(5)[0],/without children/);assert.match(r(5)[4],/no son/)
 assert.match(ch25.records['deuteronomy25-5'].limits,/No forced marriage/)
 assert.match(ch25.records['deuteronomy25-4'].readings[1].locator,/1 Corinthians 9/)
 assert.match(ch25.records['deuteronomy25-12'].readings[0].body,/payment/)
 assert.match(r(19)[1],/nomen/);assert.match(r(19)[4],/memory/)
 assert.match(ch25.records['deuteronomy25-19'].limits,/No endorsement of collective destruction/)
})

test('chapter twenty-six ancestral expression and reciprocal covenant native distinctions',()=>{
 const r=n=>book.chapters[25][n-1]
 assert.match(r(5)[0],/Syrian pursued/);assert.match(r(5)[4],/Syrian ready to perish/)
 assert.match(ch26.records['deuteronomy26-5'].readings[0].body,/Laban/)
 assert.match(ch26.records['deuteronomy26-5'].readings[1].body,/Aram Naharaim/)
 assert.match(r(14)[0],/funerals/);assert.match(r(14)[4],/for the dead/)
 assert.match(r(17)[3],/avouched/);assert.match(r(18)[4],/declared/)
 assert.match(ch26.records['deuteronomy26-19'].limits,/No present-day territorial claim/)
})

test('chapter twenty-seven assembly, spelling, harm wording and later interpretive distinction',()=>{
 const r=n=>book.chapters[26][n-1]
 assert.match(r(4)[0],/Hebal/);assert.match(r(4)[4],/Ebal/)
 assert.match(r(12)[0],/Garizim/);assert.match(r(12)[4],/Gerizim/)
 assert.match(ch27.records['deuteronomy27-13'].phrases[0][1],/rather than asserting/)
 assert.match(r(24)[0],/killeth/);assert.match(r(24)[3],/smiteth/)
 assert.match(ch27.records['deuteronomy27-24'].readings[0].body,/harmful speech/)
 assert.match(ch27.records['deuteronomy27-26'].readings[1].locator,/Galatians 3/)
})

test('chapter twenty-eight literary reversal, severe harm limits and native wording',()=>{
 const r=n=>book.chapters[27][n-1]
 assert.equal(book.chapters[27].length,68)
 assert.match(r(5)[0],/barns/);assert.match(r(5)[4],/basket/)
 assert.match(r(23)[0],/brass/);assert.match(r(23)[4],/bronze/)
 for(const n of [53,55,57,63])assert.match(ch28.records['deuteronomy28-'+n].limits,/No/)
 assert.match(ch28.records['deuteronomy28-63'].limits,/No endorsement of mass destruction/)
 assert.match(r(68)[0],/set to sale/);assert.match(r(68)[4],/offer yourselves/)
})

test('chapter twenty-nine native chapter boundary and exact external numbering',()=>{
 const r=n=>book.chapters[28][n-1]
 assert.equal(book.chapters[28].length,29)
 assert.match(ch29.records['deuteronomy29-1'].summary,/28:69/)
 for(let n=2;n<=29;n++)assert.match(ch29.records['deuteronomy29-'+n].summary+' '+ch29.records['deuteronomy29-'+n].phrases[0][1],new RegExp('29:'+String(n-1)+'\\b'))
 assert.match(r(9)[0],/understand/);assert.match(r(9)[4],/prosper/)
 assert.match(r(19)[0],/drunken/);assert.match(r(19)[4],/moist/)
 assert.match(ch29.records['deuteronomy29-29'].readings[0].locator,/29:28/)
})

test('chapter thirty return, native accessibility wording and Romans distinction',()=>{
 const r=n=>book.chapters[29][n-1]
 assert.equal(book.chapters[29].length,20)
 assert.match(r(1)[0],/repentance/);assert.match(r(1)[4],/call them to mind/)
 assert.match(r(11)[0],/not above/);assert.match(r(11)[4],/not too hard/)
 assert.match(ch30.records['deuteronomy30-13'].readings[0].body,/abyss/)
 assert.match(ch30.records['deuteronomy30-14'].readings[0].body,/original command to act/)
 assert.match(ch30.records['deuteronomy30-19'].limits,/No self-harm judgment/)
})

test('chapter thirty-one successor, teaching, writing and shared assurance',()=>{
 const r=n=>book.chapters[30][n-1]
 assert.equal(book.chapters[30].length,30)
 assert.match(r(7)[0],/Josue/);assert.match(r(7)[4],/Joshua/)
 assert.match(ch31.records['deuteronomy31-9'].readings[0].body,/public reading/)
 assert.match(ch31.records['deuteronomy31-12'].summary,/resident outsiders/)
 assert.match(ch31.records['deuteronomy31-6'].readings[0].locator,/Hebrews 13/)
 assert.match(ch31.records['deuteronomy31-26'].phrases[0][1],/beside the ark/)
})

test('chapter thirty-two poetic and external variant distinctions with exact native death boundary',()=>{
 const r=n=>book.chapters[31][n-1]
 assert.equal(book.chapters[31].length,52)
 assert.ok(r(8).every(t=>/Isra[ëe]l/i.test(t)))
 assert.match(ch32.records['deuteronomy32-8'].summary,/NABRE reads divine beings/)
 assert.match(r(15)[0],/beloved/);assert.match(r(15)[4],/Jeshurun/)
 assert.match(r(44)[3],/Hoshea/);assert.match(r(44)[4],/Joshua/)
 assert.match(r(49)[0],/die thou/);assert.match(r(50)[4],/Die on the mountain/)
 assert.match(ch32.records['deuteronomy32-35'].readings[0].locator,/Romans 12/)
 assert.match(ch32.records['deuteronomy32-50'].limits,/No self-harm instruction/)
})

test('chapter thirty-three tribal designations and non-equivalent native renderings',()=>{
 const r=n=>book.chapters[32][n-1]
 assert.equal(book.chapters[32].length,29)
 assert.match(r(6)[0],/small in number/);assert.match(r(6)[4],/Nor let his men be few/)
 assert.match(r(8)[0],/perfection/);assert.match(r(8)[4],/Thummim/)
 assert.match(r(17)[3],/unicorns/);assert.match(r(17)[4],/wild ox/)
 assert.match(r(25)[0],/shoe/);assert.match(r(25)[4],/bars/)
 assert.match(r(28)[0],/eye of Jacob/);assert.match(r(28)[4],/fountain of Jacob/)
 assert.match(ch33.records['deuteronomy33-7'].readings[0].body,/not adopted/)
})

test('chapter thirty-four death narrative, unknown burial and named traditional readings',()=>{
 const r=n=>book.chapters[33][n-1]
 assert.equal(book.chapters[33].length,12)
 assert.match(r(1)[0],/Phasga/);assert.match(r(1)[4],/Pisgah/)
 assert.match(r(7)[0],/teeth/);assert.match(r(7)[4],/strength/)
 assert.match(ch34.records['deuteronomy34-5'].readings[0].body,/Rabbi Meir/)
 assert.match(ch34.records['deuteronomy34-6'].limits,/No claim of a discovered tomb/)
 assert.match(ch34.records['deuteronomy34-9'].summary,/Joshua son of Nun/)
})
