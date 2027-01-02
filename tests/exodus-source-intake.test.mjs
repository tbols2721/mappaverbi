import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {db} from '../scripts/coverage.mjs'
import {intake,ledgerText} from '../scripts/exodus-intake-audit.mjs'
import {records} from '../src/verseMeaning/exodus1.js'
test('Exact reconstructed source-only native witness',()=>{
 assert.equal(readFileSync(new URL('../docs/exodus-source-native-ledger.json',import.meta.url),'utf8'),ledgerText)
 assert.equal(intake.availableAnchors,intake.guideCount*5-(intake.completed.includes(40)?6:0))
 assert.equal(intake.nativeCounts.length,40)
 assert.equal(intake.nativeCounts.flatMap(x=>x.missing).length,6)
})
test('Native Chapter 1 variants and source claims',()=>{
 assert.equal(Object.keys(records).length,22)
 for(const e of intake.editions)assert.match(db.get('Exod.1.5')[e],e==='vul'?/septuaginta/:/seventy/i)
 assert.match(db.get('Exod.1.12').web,/dread/);assert.doesNotMatch(db.get('Exod.1.12').drc,/dread|hate/)
 assert.match(db.get('Exod.1.13').drc,/hated/);assert.match(db.get('Exod.1.13').web,/ruthlessly/)
 assert.match(db.get('Exod.1.19').drc,/skilful/);assert.match(db.get('Exod.1.19').web,/vigorous/)
 assert.match(db.get('Exod.1.21').web,/families/);assert.match(db.get('Exod.1.21').drc,/houses/)
 assert.match(records['exodus1-20'].summary,/strong/)
 assert.match(records['exodus1-19'].limits,/Not medical or ethnic evidence/)
})
import {records as chapter2} from '../src/verseMeaning/exodus2.js'
test('Native chapter 2 family and clause differences',()=>{
 assert.equal(Object.keys(chapter2).length,25)
 for(const e of ['drc','vul','cpdv']){
  assert.match(db.get('Exod.2.22')[e],/Eliezer/)
  assert.match(db.get('Exod.2.21')[e],e==='vul'?/juravit/i:/swore/)
  assert.match(db.get('Exod.2.9')[e],e==='vul'?/tradidit/:/delivered/)
 }
 for(const e of ['kjv','web']){
  assert.doesNotMatch(db.get('Exod.2.22')[e],/Eliezer/)
  assert.match(db.get('Exod.2.21')[e],/content/)
  assert.match(db.get('Exod.2.10')[e],/brought/)
  assert.match(db.get('Exod.18.4')[e],/Eliezer/)
 }
 assert.match(chapter2['exodus2-5'].limits,/No forced historical identification/)
})
import {records as chapter3} from '../src/verseMeaning/exodus3.js'
test('Native chapter 3 name, speech boundary and theological readings',()=>{
 assert.equal(Object.keys(chapter3).length,22)
 for(const e of ['drc','cpdv']){assert.match(db.get('Exod.3.2')[e],/Lord appeared/);assert.match(db.get('Exod.3.14')[e],/HE WHO IS/)}
 assert.match(db.get('Exod.3.2').vul,/Dominus/);assert.match(db.get('Exod.3.14').vul,/Qui est/)
 for(const e of ['kjv','web']){assert.match(db.get('Exod.3.2')[e],/angel/i);assert.match(db.get('Exod.3.7')[e],/know their sorrows/)}
 for(const e of ['drc','cpdv'])assert.match(db.get('Exod.3.8')[e],/knowing their sorrow/)
 assert.match(db.get('Exod.3.19').vul,/nisi/);assert.match(db.get('Exod.3.19').web,/no, not/)
 assert.match(db.get('Exod.3.22').kjv,/borrow/);assert.match(db.get('Exod.3.22').web,/ask/)
 assert.equal(chapter3['exodus3-14'].readings.length,3)
 assert.match(chapter3['exodus3-12'].summary,/singular.*plural/);assert.match(chapter3['exodus3-15'].phrases[0][1],/YHWH/);assert.match(db.get('Exod.1.15').cpdv,/Shiphrah/);assert.match(db.get('Exod.1.16').cpdv,/time of delivery/)
})
import {records as chapter4} from '../src/verseMeaning/exodus4.js'
test('Native chapter 4 communication and ambiguous ritual',()=>{
 assert.equal(Object.keys(chapter4).length,31)
 assert.match(db.get('Exod.4.10').drc,/more impediment/);assert.match(db.get('Exod.4.10').web,/slow of speech/)
 assert.match(db.get('Exod.4.13').cpdv,/else/);assert.match(db.get('Exod.4.13').web,/else/);assert.doesNotMatch(db.get('Exod.4.13').kjv,/else/)
 assert.match(db.get('Exod.4.16').drc,/pertain to God/);assert.match(db.get('Exod.4.16').web,/as God/)
 assert.match(db.get('Exod.4.24').web,/met Moses/);assert.match(db.get('Exod.4.24').kjv,/met him/)
 assert.match(db.get('Exod.4.26').cpdv,/after she had said/);assert.match(db.get('Exod.4.26').web,/Then she said/)
 assert.match(chapter4['exodus4-11'].limits,/No moral blame for disability/)
 assert.match(chapter4['exodus4-25'].limits,/Not medical, ritual performance or harm instructions/)
})
import {records as chapter5} from '../src/verseMeaning/exodus5.js'
test('Native chapter 5 oppression and attribution distinctions',()=>{
 assert.equal(Object.keys(chapter5).length,23)
 assert.match(db.get('Exod.5.1').drc,/sacrifice/);assert.match(db.get('Exod.5.1').web,/feast/)
 assert.match(db.get('Exod.5.5').cpdv,/turmoil/)
 assert.match(db.get('Exod.5.12').drc,/straw/);assert.match(db.get('Exod.5.12').web,/stubble/)
 assert.match(db.get('Exod.5.16').cpdv,/injustice is done against your people/)
 assert.match(db.get('Exod.5.16').web,/fault is in your own people/)
 assert.match(db.get('Exod.5.17').web,/idle! You are idle/)
 assert.match(chapter5['exodus5-8'].limits,/No endorsement/)
})
import {records as chapter6} from '../src/verseMeaning/exodus6.js'
test('Native chapter 6 name, genealogy boundaries and identity',()=>{
 assert.equal(Object.keys(chapter6).length,30)
 for(const e of ['drc','vul','cpdv'])assert.match(db.get('Exod.6.3')[e],/Adonai/i)
 assert.match(db.get('Exod.6.3').kjv,/Jehovah/);assert.match(db.get('Exod.6.3').web,/LORD/)
 assert.match(db.get('Exod.6.15').cpdv,/kindred of Reuben/);assert.match(db.get('Exod.6.14').web,/families of Reuben/)
 assert.match(db.get('Exod.6.20').vul,/patruelem/)
 for(const e of intake.editions)assert.doesNotMatch(db.get('Exod.6.20')[e],/Miriam/i)
 assert.match(db.get('Exod.6.23').cpdv,/Elizabeth/);assert.match(db.get('Exod.6.23').web,/Elisheba/)
 assert.match(db.get('Exod.6.24').drc,/Aser/);assert.match(db.get('Exod.6.24').web,/Assir/)
 assert.match(chapter6['exodus6-9'].limits,/Do not blame/)
})
import {records as chapter7} from '../src/verseMeaning/exodus7.js'
test('Native chapter 7 representative authority and agency',()=>{
 assert.equal(Object.keys(chapter7).length,25)
 assert.match(db.get('Exod.7.1').web,/as God/);assert.match(db.get('Exod.7.1').kjv,/a god/)
 assert.match(db.get('Exod.7.7').kjv,/fourscore and three/)
 assert.match(db.get('Exod.7.10').web,/cast down/);assert.match(db.get('Exod.7.10').drc,/took/)
 assert.match(db.get('Exod.7.12').vul,/dracones/)
 assert.match(db.get('Exod.7.13').kjv,/he hardened/);assert.match(db.get('Exod.7.13').web,/was hardened/)
 assert.match(chapter7['exodus7-3'].limits,/polemic/)
})
import {records as chapter8} from '../src/verseMeaning/exodus8.js'
test('Native chapter 8 exact external numbering and translation boundaries',()=>{
 assert.equal(Object.keys(chapter8).length,32)
 assert.equal(chapter8['exodus8-1'].basis,'exod-usccb-7')
 assert.equal(chapter8['exodus8-5'].basis,'exod-usccb-8')
 assert.match(chapter8['exodus8-4'].limits,/7:29/)
 assert.match(chapter8['exodus8-19'].readings[0].locator,/8:15.*8:19/)
 assert.match(db.get('Exod.8.3').drc,/remains of thy meats/);assert.match(db.get('Exod.8.3').web,/kneading troughs/)
 assert.match(db.get('Exod.8.16').cpdv,/stinging insects/);assert.match(db.get('Exod.8.22').cpdv,/my people/);assert.doesNotMatch(db.get('Exod.8.22').drc,/my people/)
 assert.match(db.get('Exod.8.32').drc,/was hardened/);assert.match(db.get('Exod.8.32').web,/hardened his heart/)
})
import {records as chapter9} from '../src/verseMeaning/exodus9.js'
test('Native chapter 9 field scope, reception and crop distinctions',()=>{
 assert.equal(Object.keys(chapter9).length,35)
 assert.match(db.get('Exod.9.3').web,/livestock which are in the field/);assert.match(db.get('Exod.9.3').drc,/upon thy fields/)
 assert.match(db.get('Exod.9.15').web,/would have stretched/);assert.match(db.get('Exod.9.15').drc,/I will stretch/)
 assert.match(db.get('Exod.9.16').cpdv,/by you/);assert.match(db.get('Exod.9.16').web,/show you/)
 assert.match(db.get('Exod.9.32').kjv,/rie/);assert.match(db.get('Exod.9.32').web,/spelt/)
 assert.match(db.get('Exod.9.34').web,/he and his servants/);assert.match(db.get('Exod.9.35').drc,/heart of his servants/)
 assert.ok(chapter9['exodus9-16'].readings.some(r=>r.sourceId==='exod-rom9'))
})
import {records as chapter10} from '../src/verseMeaning/exodus10.js'
test('Native chapter 10 wind and participants',()=>{
 assert.equal(Object.keys(chapter10).length,29)
 assert.match(db.get('Exod.10.7').drc,/scandal/);assert.match(db.get('Exod.10.7').web,/snare/)
 assert.match(db.get('Exod.10.13').drc,/burning wind/);assert.match(db.get('Exod.10.13').web,/east wind/)
 assert.match(db.get('Exod.10.24').drc,/Moses and Aaron/);assert.doesNotMatch(db.get('Exod.10.24').web,/Aaron/)
 assert.match(chapter10['exodus10-21'].limits,/No established weather explanation/)
})
import {records as chapter11} from '../src/verseMeaning/exodus11.js'
test('Native chapter 11 clause placement and grief limits',()=>{
 assert.equal(Object.keys(chapter11).length,10)
 assert.match(db.get('Exod.11.8').web,/hot anger/);assert.match(db.get('Exod.11.9').drc,/exceeding angry/)
 assert.doesNotMatch(db.get('Exod.11.9').web,/anger/)
 assert.match(chapter11['exodus11-5'].limits,/No justification for harming children/)
})
import {records as chapter12} from '../src/verseMeaning/exodus12.js'
test('Native chapter 12 legal context, reception and duration',()=>{
 assert.equal(Object.keys(chapter12).length,51)
 for(const e of ['drc','cpdv','kjv','web'])assert.match(db.get('Exod.12.40')[e],/four hundred (and )?thirty/i)
 assert.match(db.get('Exod.12.40').vul,/quadringentorum triginta/)
 assert.match(db.get('Exod.12.8').drc,/wild lettuce/);assert.match(db.get('Exod.12.8').web,/bitter herbs/)
 assert.match(db.get('Exod.12.29').drc,/captive woman/);assert.match(db.get('Exod.12.29').web,/the captive who/)
 assert.match(db.get('Exod.12.35').kjv,/borrowed/);assert.match(db.get('Exod.12.35').web,/asked/)
 assert.ok(chapter12['exodus12-40'].readings.some(r=>r.sourceId==='exod-rashi12'))
 assert.ok(chapter12['exodus12-27'].readings.some(r=>r.sourceId==='exod-1cor5'))
 assert.match(chapter12['exodus12-44'].limits,/Slavery and coerced bodily alteration are not endorsed/)
 assert.match(chapter12['exodus12-48'].limits,/No instructions for circumcision/)
})
import {records as chapter13} from '../src/verseMeaning/exodus13.js'
test('Native chapter 13 season, sign and firstborn distinctions',()=>{
 assert.equal(Object.keys(chapter13).length,22)
 assert.match(db.get('Exod.13.4').drc,/new corn/);assert.match(db.get('Exod.13.4').web,/Abib/)
 assert.match(db.get('Exod.13.10').cpdv,/day to day/);assert.match(db.get('Exod.13.10').web,/year to year/)
 assert.match(db.get('Exod.13.16').kjv,/frontlets/);assert.match(db.get('Exod.13.16').drc,/hung between/)
 assert.ok(chapter13['exodus13-19'].readings.some(r=>r.sourceId==='exod-rashi13'))
 assert.match(chapter13['exodus13-13'].limits,/child harm/)
})
import {records as chapter14} from '../src/verseMeaning/exodus14.js'
test('Native chapter 14 reassurance, wording and final clause boundaries',()=>{
 assert.equal(Object.keys(chapter14).length,31)
 assert.match(db.get('Exod.14.13').drc,/great wonders/);assert.match(db.get('Exod.14.13').web,/salvation/)
 assert.match(db.get('Exod.14.21').cpdv,/burning wind/);assert.match(db.get('Exod.14.21').web,/east wind/)
 assert.match(db.get('Exod.14.24').cpdv,/put to death/);assert.match(db.get('Exod.14.24').web,/confused/)
 assert.doesNotMatch(db.get('Exod.14.30').drc,/shore/);assert.match(db.get('Exod.14.30').web,/shore/)
 assert.match(db.get('Exod.14.31').drc,/shore/);assert.doesNotMatch(db.get('Exod.14.31').web,/shore/)
 assert.ok(chapter14['exodus14-19'].readings.some(r=>r.sourceId==='exod-usccb-14'))
})
import {records as chapter15} from '../src/verseMeaning/exodus15.js'
test('Native chapter 15 poetic translation and Miriam distinctions',()=>{
 assert.equal(Object.keys(chapter15).length,27)
 assert.match(db.get('Exod.15.1').drc,/Let us sing/);assert.match(db.get('Exod.15.1').web,/I will sing/)
 assert.match(db.get('Exod.15.2').kjv,/habitation/);assert.match(db.get('Exod.15.2').web,/praise him/)
 assert.match(db.get('Exod.15.11').drc,/among the strong/);assert.match(db.get('Exod.15.11').web,/among the gods/)
 assert.match(db.get('Exod.15.20').drc,/Mary the prophetess/);assert.match(db.get('Exod.15.20').web,/Miriam the prophetess/)
 assert.match(db.get('Exod.15.21').cpdv,/prophesied/);assert.match(db.get('Exod.15.21').web,/answered/)
 assert.ok(chapter15['exodus15-1'].readings.some(r=>r.sourceId==='exod-rashi15'))
 assert.match(chapter15['exodus15-25'].limits,/No water purification method/)
})
import {records as chapter16} from '../src/verseMeaning/exodus16.js'
test('Native chapter 16 manna naming, measure and remembrance',()=>{
 assert.equal(Object.keys(chapter16).length,36)
 assert.match(db.get('Exod.16.14').cpdv,/covered the face/);assert.match(db.get('Exod.16.14').web,/had gone/)
 assert.match(db.get('Exod.16.15').drc,/Manhu/);assert.match(db.get('Exod.16.15').kjv,/It is manna/);assert.match(db.get('Exod.16.15').web,/What is it/)
 assert.match(db.get('Exod.16.16').drc,/gomor/);assert.match(db.get('Exod.16.16').web,/omer/)
 assert.match(db.get('Exod.16.31').cpdv,/flour/);assert.match(db.get('Exod.16.31').web,/wafers/)
 assert.match(db.get('Exod.16.34').cpdv,/tabernacle/);assert.match(db.get('Exod.16.34').web,/Testimony/)
 assert.ok(chapter16['exodus16-29'].readings.some(r=>r.sourceId==='exod-rashi16'))
 assert.match(chapter16['exodus16-24'].limits,/No modern food preservation advice/)
})
import {records as chapter17} from '../src/verseMeaning/exodus17.js'
test('Native chapter 17 place names, signs and uncertain final wording',()=>{
 assert.equal(Object.keys(chapter17).length,16)
 assert.match(db.get('Exod.17.7').drc,/Temptation/);assert.match(db.get('Exod.17.7').web,/Massah, and Meribah/)
 assert.match(db.get('Exod.17.11').drc,/his hands/);assert.match(db.get('Exod.17.11').web,/his hand,/)
 assert.match(db.get('Exod.17.15').cpdv,/Exaltation/);assert.match(db.get('Exod.17.15').web,/Banner/)
 assert.match(db.get('Exod.17.16').drc,/throne/);assert.match(db.get('Exod.17.16').web,/sworn/)
 assert.ok(chapter17['exodus17-11'].readings.some(r=>r.sourceId==='exod-rashi17'))
 assert.match(chapter17['exodus17-16'].limits,/modern mandate for violence/)
})
import {records as chapter18} from '../src/verseMeaning/exodus18.js'
test('Native chapter 18 family, judicial role and conditional counseling',()=>{
 assert.equal(Object.keys(chapter18).length,27)
 assert.match(db.get('Exod.18.1').drc,/kinsman/);assert.match(db.get('Exod.18.1').web,/father-in-law/)
 assert.match(db.get('Exod.18.7').drc,/worshipped/);assert.match(db.get('Exod.18.7').web,/bowed/)
 assert.doesNotMatch(db.get('Exod.18.10').drc,/Pharao/);assert.match(db.get('Exod.18.10').web,/Pharaoh/)
 assert.match(db.get('Exod.18.20').cpdv,/rituals of worship/);assert.match(db.get('Exod.18.20').web,/statutes and the laws/)
 assert.match(db.get('Exod.18.23').cpdv,/fulfill the orders/);assert.match(db.get('Exod.18.23').web,/God commands/)
 assert.ok(chapter18['exodus18-12'].readings.some(r=>r.sourceId==='exod-usccb-18'))
})
import {records as chapter19} from '../src/verseMeaning/exodus19.js'
test('Native chapter 19 covenant, priestly kingdom and sensory distinctions',()=>{
 assert.equal(Object.keys(chapter19).length,25)
 assert.match(db.get('Exod.19.6').drc,/priestly kingdom/);assert.match(db.get('Exod.19.6').web,/kingdom of priests/)
 assert.match(db.get('Exod.19.15').drc,/wives/);assert.match(db.get('Exod.19.15').web,/sexual relations with a woman/)
 assert.match(db.get('Exod.19.18').drc,/terrible/);assert.match(db.get('Exod.19.18').web,/quaked greatly/)
 assert.ok(chapter19['exodus19-6'].readings.some(r=>r.sourceId==='exod-rashi19'))
 assert.ok(chapter19['exodus19-6'].readings.some(r=>r.sourceId==='exod-usccb-19'))
 assert.match(chapter19['exodus19-13'].limits,/No punishment methods/)
})
import {records as chapter20} from '../src/verseMeaning/exodus20.js'
test('Native chapter 20 Decalogue enumeration, Hebrew grouping and renditions',()=>{
 assert.equal(Object.keys(chapter20).length,26)
 assert.match(db.get('Exod.20.1').drc,/Lord spoke/);assert.match(db.get('Exod.20.1').web,/God spoke/)
 assert.match(db.get('Exod.20.13').drc,/not kill/);assert.match(db.get('Exod.20.13').cpdv,/not murder/);assert.match(db.get('Exod.20.13').web,/not murder/)
 assert.match(db.get('Exod.20.18').drc,/saw the voices/);assert.match(db.get('Exod.20.18').web,/perceived the thunderings/)
 for(const n of [13,14,15,16])assert.match(chapter20['exodus20-'+n].summary,/Hebrew\/Chabad (?:numbering .* )?20:13/)
 for(let n=17;n<=26;n++)assert.ok(chapter20['exodus20-'+n].summary.includes('Hebrew/Chabad 20:'+(n-3)))
 assert.ok(chapter20['exodus20-3'].readings.some(r=>r.sourceId==='exod-decalogue-jewish'))
 assert.ok(chapter20['exodus20-3'].readings.some(r=>r.sourceId==='exod-decalogue-reformed'))
 assert.ok(chapter20['exodus20-4'].readings.some(r=>r.sourceId==='exod-decalogue-catholic'))
 assert.ok(chapter20['exodus20-15'].readings.some(r=>r.sourceId==='exod-rashi20'&&r.locator.includes('Hebrew 20:13')))
 assert.match(chapter20['exodus20-12'].limits,/endure abuse/)
})
import {records as chapter21} from '../src/verseMeaning/exodus21.js'
test('Native chapter 21 ancient status and disputed injury terms',()=>{
 assert.equal(Object.keys(chapter21).length,36)
 assert.match(db.get('Exod.21.3').drc,/raiment/);assert.match(db.get('Exod.21.3').web,/by himself/)
 assert.match(db.get('Exod.21.6').drc,/gods/);assert.match(db.get('Exod.21.6').cpdv,/heavens/);assert.match(db.get('Exod.21.6').kjv,/judges/);assert.match(db.get('Exod.21.6').web,/God/)
 assert.match(db.get('Exod.21.7').cpdv,/female servant is accustomed/);assert.match(db.get('Exod.21.7').web,/male servants do/)
 assert.match(db.get('Exod.21.10').cpdv,/price of her chastity/);assert.match(db.get('Exod.21.10').web,/marital rights/)
 assert.match(db.get('Exod.21.12').drc,/will to kill/);assert.match(db.get('Exod.21.12').web,/so that he dies/)
 assert.match(db.get('Exod.21.22').cpdv,/miscarries/);assert.match(db.get('Exod.21.22').web,/birth prematurely/)
 assert.match(db.get('Exod.21.23').cpdv,/her death/);assert.match(db.get('Exod.21.23').web,/any harm/)
 assert.ok(chapter21['exodus21-24'].readings.some(r=>r.sourceId==='exod-rashi21'))
 assert.ok(chapter21['exodus21-24'].readings.some(r=>r.sourceId==='exod-matt5'))
})
import {records as chapter22} from '../src/verseMeaning/exodus22.js'
test('Native chapter 22 shifted external numbering and legal distinctions',()=>{
 assert.equal(Object.keys(chapter22).length,31)
 assert.equal(chapter22['exodus22-1'].basis,'exod-usccb-21')
 assert.match(chapter22['exodus22-1'].summary,/Hebrew\/NABRE21:37/)
 for(let n=2;n<=31;n++)assert.ok(chapter22['exodus22-'+n].summary.includes('Hebrew/NABRE22:'+(n-1)))
 assert.match(db.get('Exod.22.3').drc,/committed murder/);assert.match(db.get('Exod.22.3').web,/guilty of bloodshed/)
 assert.match(db.get('Exod.22.8').cpdv,/heavens/);assert.match(db.get('Exod.22.8').kjv,/judges/);assert.match(db.get('Exod.22.8').web,/God/)
 assert.match(db.get('Exod.22.12').web,/the one who stole/)
 assert.match(db.get('Exod.22.18').drc,/Wizards/);assert.match(db.get('Exod.22.18').web,/sorceress/)
 assert.ok(chapter22['exodus22-25'].readings.some(r=>r.sourceId==='exod-rashi22'&&r.locator.includes('22:24')))
})
import {records as chapter23} from '../src/verseMeaning/exodus23.js'
test('Native chapter 23 judgment, festival and disputed land-expression wording',()=>{
 assert.equal(Object.keys(chapter23).length,33)
 assert.match(db.get('Exod.23.1').drc,/receive the voice/);assert.match(db.get('Exod.23.1').web,/spread a false report/)
 assert.match(db.get('Exod.23.7').drc,/abhor/);assert.match(db.get('Exod.23.7').web,/not justify/)
 assert.match(db.get('Exod.23.13').drc,/not swear/);assert.match(db.get('Exod.23.13').web,/invoke/)
 assert.match(db.get('Exod.23.26').cpdv,/fruitless/);assert.match(db.get('Exod.23.26').web,/miscarry/)
 assert.match(db.get('Exod.23.27').cpdv,/will kill/);assert.match(db.get('Exod.23.27').web,/confuse/)
 assert.match(db.get('Exod.23.28').cpdv,/wasps/);assert.match(db.get('Exod.23.28').web,/hornet/)
 assert.match(db.get('Exod.23.31').cpdv,/Sea of the Palestinians/);assert.match(db.get('Exod.23.31').web,/sea of the Philistines/)
 assert.ok(chapter23['exodus23-2'].readings.some(r=>r.sourceId==='exod-rashi23'))
 assert.match(chapter23['exodus23-31'].limits,/No modern territorial entitlement/)
})
import {records as chapter24} from '../src/verseMeaning/exodus24.js'
test('Native chapter 24 covenant, visual and later reception distinctions',()=>{
 assert.equal(Object.keys(chapter24).length,18)
 assert.match(db.get('Exod.24.4').drc,/twelve titles/);assert.match(db.get('Exod.24.4').web,/twelve pillars/)
 assert.match(db.get('Exod.24.6').drc,/poured upon/);assert.match(db.get('Exod.24.6').web,/sprinkled/)
 for(const e of ['drc','cpdv','kjv','web'])assert.match(db.get('Exod.24.7')[e],/obedient/)
 assert.match(db.get('Exod.24.11').cpdv,/at a distance/);assert.match(db.get('Exod.24.11').web,/nobles/)
 assert.match(db.get('Exod.24.17').cpdv,/burning fire/);assert.match(db.get('Exod.24.17').web,/devouring fire/)
 for(const id of ['exod-matt26','exod-heb9'])assert.ok(chapter24['exodus24-8'].readings.some(r=>r.sourceId===id))
 assert.ok(chapter24['exodus24-7'].readings.some(r=>r.sourceId==='exod-shabbat88'))
})
import {records as chapter25} from '../src/verseMeaning/exodus25.js'
test('Exodus25 portable sanctuary, native terms and named source distinction',()=>{
 assert.equal(Object.keys(chapter25).length,40)
 assert.match(db.get('Exod.25.5').drc,/violet skins/);assert.match(db.get('Exod.25.5').kjv,/badgers/);assert.match(db.get('Exod.25.5').web,/sea cow/)
 assert.match(chapter25['exodus25-5'].limits,/does not establish the species/)
 assert.match(db.get('Exod.25.17').cpdv,/propitiatory/);assert.match(db.get('Exod.25.17').web,/mercy seat/)
 assert.match(chapter25['exodus25-21'].readings[0].locator,/25:21/)
 assert.match(chapter25['exodus25-22'].readings[0].body??chapter25['exodus25-22'].readings[0].summary??JSON.stringify(chapter25['exodus25-22'].readings[0]),/Numbers7:89/)
})
import {records as chapter26} from '../src/verseMeaning/exodus26.js'
test('Exodus26 native textile designs, materials, supports and interior division',()=>{
 assert.equal(Object.keys(chapter26).length,37)
 assert.doesNotMatch(db.get('Exod.26.1').cpdv,/cherub/i);assert.match(db.get('Exod.26.1').web,/cherubim/)
 assert.match(db.get('Exod.26.17').cpdv,/dovetails/);assert.match(db.get('Exod.26.17').web,/tenons/)
 assert.match(chapter26['exodus26-14'].limits,/do not establish an exact species/)
 assert.match(chapter26['exodus26-33'].readings[0].locator,/Hebrews9:2/)
})
import {records as chapter27} from '../src/verseMeaning/exodus27.js'
test('Exodus27 court, independent source and continuing sanctuary light',()=>{
 assert.equal(Object.keys(chapter27).length,21)
 assert.equal(chapter27['exodus27-1'].basis,'exod-web-27')
 assert.doesNotMatch(db.get('Exod.27.21').drc,/evening/);assert.match(db.get('Exod.27.21').web,/evening to morning/)
 assert.match(chapter27['exodus27-19'].readings[0].locator,/27:19/)
 assert.match(chapter27['exodus27-20'].limits,/No fire safety/)
})
import {records as chapter28} from '../src/verseMeaning/exodus28.js'
test('Exodus28 garment material and interpretation distinctions',()=>{
 assert.equal(Object.keys(chapter28).length,43)
 assert.match(db.get('Exod.28.30').cpdv,/Doctrine and Truth/);assert.match(db.get('Exod.28.30').web,/Urim and the Thummim/)
 assert.equal(chapter28['exodus28-30'].readings.length,2)
 assert.match(db.get('Exod.28.31').cpdv,/hyacinth/);assert.match(db.get('Exod.28.41').web,/anoint/)
 assert.match(chapter28['exodus28-30'].limits,/No reconstruction of an oracle technique/)
})
import {records as chapter29} from '../src/verseMeaning/exodus29.js'
test('Exodus29 consecration semantic distinctions and source limits',()=>{
 assert.equal(Object.keys(chapter29).length,46)
 assert.match(db.get('Exod.29.8').cpdv,/belt/);assert.match(db.get('Exod.29.9').web,/belts/)
 assert.match(db.get('Exod.29.37').kjv,/whatsoever/)
 assert.match(chapter29['exodus29-43'].summary,/KJV the tabernacle/)
 assert.match(chapter29['exodus29-20'].limits,/no animal harm/)
 assert.equal(chapter29['exodus29-18'].readings[0].locator,'Commentary on 29:18')
})
import {records as chapter30} from '../src/verseMeaning/exodus30.js'
test('Exodus30 census amount, contact and restrictions across native witnesses',()=>{
 assert.equal(Object.keys(chapter30).length,38)
 assert.match(db.get('Exod.30.13').cpdv,/obols/);assert.match(db.get('Exod.30.13').web,/gerahs/)
 assert.match(chapter30['exodus30-12'].limits,/does|No claim/)
 assert.match(db.get('Exod.30.33').cpdv,/and have given/);assert.match(db.get('Exod.30.33').web,/or whoever puts/)
 assert.match(chapter30['exodus30-33'].summary,/KJV\/WEB use or/)
 assert.equal(chapter30['exodus30-12'].readings[0].locator,'Commentary on 30:12')
})
import {records as chapter31} from '../src/verseMeaning/exodus31.js'
test('Exodus31 named craftsmen and Sabbath legal/context boundaries',()=>{
 assert.equal(Object.keys(chapter31).length,18)
 assert.equal(chapter31['exodus31-1'].basis,'exod-web-31')
 assert.match(db.get('Exod.31.2').drc,/Beseleel/);assert.match(db.get('Exod.31.2').web,/Bezalel/)
 assert.match(chapter31['exodus31-14'].limits,/No endorsement of violence/)
 assert.equal(chapter31['exodus31-13'].readings[0].locator,'Commentary on 31:13')
})
import {records as chapter32} from '../src/verseMeaning/exodus32.js'
test('Exodus32 native calf and intercession distinctions',()=>{
 assert.equal(Object.keys(chapter32).length,35)
 assert.equal(chapter32['exodus32-1'].basis,'exod-web-32')
 assert.match(db.get('Exod.32.25').cpdv,/naked/);assert.match(db.get('Exod.32.25').web,/out of control/)
 assert.match(db.get('Exod.32.28').cpdv,/twenty-three thousand/);assert.match(db.get('Exod.32.28').web,/three thousand/)
 assert.match(chapter32['exodus32-27'].limits,/no authorization of violence/)
 assert.match(chapter32['exodus32-31'].summary,/verse32/)
})
import {records as chapter33} from '../src/verseMeaning/exodus33.js'
test('Exodus33 accompaniment and face/way imagery',()=>{
 assert.equal(Object.keys(chapter33).length,23)
 assert.match(db.get('Exod.33.13').drc,/face/);assert.match(db.get('Exod.33.13').web,/way/)
 assert.match(db.get('Exod.33.14').cpdv,/face/);assert.match(db.get('Exod.33.14').web,/presence/)
 assert.equal(chapter33['exodus33-11'].readings[0].locator,'Commentary on 33:11')
 assert.equal(chapter33['exodus33-19'].readings[0].locator,'Romans 9:14–18')
})
import {records as chapter34} from '../src/verseMeaning/exodus34.js'
test('Exodus34 covenant and veil native distinctions',()=>{
 assert.equal(Object.keys(chapter34).length,35)
 assert.match(db.get('Exod.34.29').drc,/horned/);assert.match(db.get('Exod.34.29').cpdv,/radiant/);assert.match(db.get('Exod.34.29').web,/shone/)
 assert.match(chapter34['exodus34-20'].summary,/not their sacrifice/)
 assert.equal(chapter34['exodus34-29'].readings[0].locator,'Commentary on 34:29')
 assert.equal(chapter34['exodus34-35'].readings[0].locator,'2 Corinthians 3:7–18')
})
import {records as chapter35} from '../src/verseMeaning/exodus35.js'
test('Exodus35 Sabbath, voluntary work and craftsmen',()=>{
 assert.equal(Object.keys(chapter35).length,35)
 assert.equal(chapter35['exodus35-2'].readings[0].locator,'Commentary on 35:2')
 assert.match(db.get('Exod.35.34').web,/teach/);assert.match(chapter35['exodus35-34'].summary,/teaching/)
 assert.match(chapter35['exodus35-29'].limits,/No pressure/)
})
import {records as chapter36} from '../src/verseMeaning/exodus36.js'
test('Exodus36 surplus, native textile and framework distinctions',()=>{
 assert.equal(Object.keys(chapter36).length,38)
 assert.match(chapter36['exodus36-6'].limits,/No contemporary donation/)
 assert.match(db.get('Exod.36.8').web,/cherubim/);assert.match(db.get('Exod.36.22').drc,/mortises/);assert.match(db.get('Exod.36.22').web,/tenons/)
 assert.match(chapter36['exodus36-38'].summary,/Five pillars/)
})
import {records as chapter37} from '../src/verseMeaning/exodus37.js'
test('Exodus37 ark and incense details shift across local verse boundaries',()=>{
 assert.equal(Object.keys(chapter37).length,29)
 assert.match(db.get('Exod.37.1').drc,/gold/);assert.doesNotMatch(db.get('Exod.37.1').web,/gold/);assert.match(db.get('Exod.37.2').web,/inside and outside/)
 assert.match(chapter37['exodus37-29'].limits,/No mixture recipe/)
})
import {records as chapter38} from '../src/verseMeaning/exodus38.js'
test('Exodus38 native census clause placement and divergent metal totals',()=>{
 assert.equal(Object.keys(chapter38).length,31)
 assert.match(db.get('Exod.38.25').drc,/twenty years/);assert.match(db.get('Exod.38.25').web,/silver/);assert.match(db.get('Exod.38.26').web,/half a shekel/)
 assert.match(db.get('Exod.38.29').cpdv,/seventy-two thousand/);assert.match(db.get('Exod.38.29').web,/seventy talents and two thousand/)
 assert.match(chapter38['exodus38-29'].limits,/not independent/)
})
import {records as chapter39} from '../src/verseMeaning/exodus39.js'
test('Exodus39 native clause shifts are not semantic alignment',()=>{
 assert.equal(Object.keys(chapter39).length,43)
 assert.match(db.get('Exod.39.20').drc,/tunic/);assert.match(db.get('Exod.39.20').web,/rings/);assert.match(db.get('Exod.39.22').web,/robe/)
 assert.match(db.get('Exod.39.31').drc,/finished/);assert.match(db.get('Exod.39.32').web,/finished/)
 for(let n=17;n<=40;n++)assert.match(chapter39['exodus39-'+n].limits,/not assert clause equivalence/)
})
import {records as chapter40} from '../src/verseMeaning/exodus40.js'
test('Exodus40 semantic offset follows actual native clauses; no duplicated Latin merged verse',()=>{
 assert.equal(Object.keys(chapter40).length,38)
 const a=n=>intake.guides.find(g=>g.id==='exodus40-'+n)
 for(const e of ['drc','cpdv','vul']){
  assert.equal(a(13).refs[e],'Exod.40.13')
  for(const n of [14,15]){assert.equal(a(n).refs[e],null);assert.equal(a(n).nativeSha256[e],null)}
  for(let n=16;n<=38;n++)assert.equal(a(n).refs[e],'Exod.40.'+(n-2))
 }
 assert.match(db.get(a(34).refs.drc).drc,/glory/);assert.match(db.get(a(34).refs.web).web,/glory/)
 assert.match(db.get(a(38).refs.cpdv).cpdv,/fire by night/);assert.match(db.get(a(38).refs.web).web,/fire/)
 assert.equal(intake.completed.length,40)
 assert.equal(intake.guideCount,1213);assert.equal(intake.availableAnchors,6059)
})
