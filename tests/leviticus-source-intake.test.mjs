import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as chapter1 from '../src/verseMeaning/leviticus1.js'
import * as chapter2 from '../src/verseMeaning/leviticus2.js'
import * as chapter3 from '../src/verseMeaning/leviticus3.js'
import * as chapter4 from '../src/verseMeaning/leviticus4.js'
import * as chapter5 from '../src/verseMeaning/leviticus5.js'
import * as chapter6 from '../src/verseMeaning/leviticus6.js'
import * as chapter7 from '../src/verseMeaning/leviticus7.js'
import * as chapter8 from '../src/verseMeaning/leviticus8.js'
import * as chapter9 from '../src/verseMeaning/leviticus9.js'
import * as chapter10 from '../src/verseMeaning/leviticus10.js'
import * as chapter11 from '../src/verseMeaning/leviticus11.js'
import * as chapter12 from '../src/verseMeaning/leviticus12.js'
import * as chapter13 from '../src/verseMeaning/leviticus13.js'
import * as chapter14 from '../src/verseMeaning/leviticus14.js'
import * as chapter15 from '../src/verseMeaning/leviticus15.js'
import * as chapter16 from '../src/verseMeaning/leviticus16.js'
import * as chapter17 from '../src/verseMeaning/leviticus17.js'
import * as chapter18 from '../src/verseMeaning/leviticus18.js'
import * as chapter19 from '../src/verseMeaning/leviticus19.js'
import * as chapter20 from '../src/verseMeaning/leviticus20.js'
import * as chapter21 from '../src/verseMeaning/leviticus21.js'
import * as chapter22 from '../src/verseMeaning/leviticus22.js'
import * as chapter23 from '../src/verseMeaning/leviticus23.js'
import * as chapter24 from '../src/verseMeaning/leviticus24.js'
import * as chapter25 from '../src/verseMeaning/leviticus25.js'
import * as chapter26 from '../src/verseMeaning/leviticus26.js'
import * as chapter27 from '../src/verseMeaning/leviticus27.js'
const publicRoot=new URL('../public/text/',import.meta.url)
const inventory=JSON.parse(readFileSync(new URL('../docs/leviticus-native-inventory.json',import.meta.url)))
const book=readdirSync(publicRoot).filter(x=>x.endsWith('.gz')).flatMap(x=>JSON.parse(gunzipSync(readFileSync(new URL(x,publicRoot))))).find(b=>b.code==='Lev')
const editions=['drc','vul','cpdv','kjv','web']
test('exact whole-book native presence, row identity, hashes and explicit unavailable',()=>{
 assert.equal(book.chapters.length,27)
 const counts=Object.fromEntries(editions.map(e=>[e,0]));let total=0
 for(const [ci,ch] of book.chapters.entries()){
  assert.equal(inventory.chapters[ci].rows.length,ch.length)
  for(const [i,row] of ch.entries()){
   total++;const id=`Lev.${ci+1}.${i+1}`,expected=inventory.chapters[ci].rows[i]
   assert.equal(expected.id,id)
   editions.forEach((e,k)=>{let text=row[k];assert.deepEqual(expected.witnesses[e],text?{id,sha256:createHash('sha256').update(text).digest('hex')}:null);if(text)counts[e]++})
  }
 }
 assert.deepEqual(counts,{drc:858,vul:858,cpdv:858,kjv:859,web:859})
 assert.equal(total,859)
 assert.deepEqual(Object.fromEntries(Object.entries(inventory.chapters[25].rows[45].witnesses).filter(([e,v])=>!v)),{drc:null,vul:null,cpdv:null})
})
test('chapters 1–27 exact guide coverage, source references and original interpretation fields',()=>{
 const shards=[chapter1,chapter2,chapter3,chapter4,chapter5,chapter6,chapter7,chapter8,chapter9,chapter10,chapter11,chapter12,chapter13,chapter14,chapter15,chapter16,chapter17,chapter18,chapter19,chapter20,chapter21,chapter22,chapter23,chapter24,chapter25,chapter26,chapter27]
 let count=0
 for(const [ci,shard] of shards.entries()){
  const ch=book.chapters[ci]
  assert.equal(Object.keys(shard.records).length,ch.length)
  for(const [i,row] of ch.entries()){
   count++;assert.equal(row.filter(Boolean).length,ci===25&&i===45?2:5)
   const guide=shard.records[`leviticus${ci+1}-${i+1}`]
   assert.equal(guide.locator,ci===5?`Leviticus ${i<7?5:6}:${i<7?i+20:i-6} (NABRE; bundled 6:${i+1})`:`Leviticus ${ci+1}:${i+1}`)
   assert.ok(shard.sources[guide.basis])
   assert.ok(validVerseMeaningRecord(guide,shard.sources),`leviticus${ci+1}-${i+1}`)
   for(const field of ['summary','context','reflection','limits','contextLocator'])assert.ok(guide[field]?.length>10)
   assert.ok(guide.phrases.length>=1)
   for(const r of guide.readings){assert.ok(shard.sources[r.sourceId]);assert.ok(r.locator&&r.body&&r.limit)}
  }
  for(const source of Object.values(shard.sources)){assert.match(source.url,/^https:\/\//);assert.match(source.rights,/Link and original editorial paraphrase/)}
 }
 assert.equal(count,859)
})

test('Leviticus 11 water-creature wording preserves all five native witnesses',()=>{
 const row=book.chapters[10][9]
 assert.match(row[0],/hath not fins and scales/);assert.match(row[1],/pinnulas et squamas non habet/)
 assert.match(row[2],/does not have fins and scales/);assert.match(row[3],/have not fins and scales/)
 assert.match(row[4],/don’t have fins and scales/)
 assert.match(chapter11.records['leviticus11-10'].summary,/KJV\/WEB and the Latin-family/)
})

test('childbirth ritual status, exact duration and priestly wording are not medical or moral claims',()=>{
 const r=n=>book.chapters[11][n-1]
 assert.match(r(3)[0],/infant/);assert.match(r(3)[3],/foreskin/)
 assert.match(r(5)[0],/two weeks/);assert.match(r(5)[2],/sixty-six/)
 assert.match(r(7)[0],/pray for her/);assert.match(r(7)[3],/atonement/)
 assert.match(r(8)[2],/pray for her/);assert.match(r(8)[4],/atonement/)
 assert.match(chapter12.records['leviticus12-5'].summary,/no explicit explanation/)
 assert.match(chapter12.records['leviticus12-6'].limits,/does not mean childbirth is a moral offense/)
 assert.match(chapter12.records['leviticus12-8'].readings[0].locator,/Luke 2:22–24/)
})

test('ancient ritual diagnosis is not modern clinical instruction; actual edition variants retained',()=>{
 const r=n=>book.chapters[12][n-1]
 assert.match(r(3)[0],/separated/);assert.match(r(3)[4],/pronounce him unclean/)
 assert.match(r(31)[0],/hair black/);assert.match(r(31)[1],/capillum nigrum/);assert.match(r(31)[2],/hair is black/);assert.match(r(31)[3],/no black hair/);assert.match(r(31)[4],/no black hair/)
 assert.match(chapter13.records['leviticus13-31'].summary,/absence of black hair/)
 assert.match(r(49)[0],/white or red/);assert.match(r(49)[1],/alba vel rufa/);assert.match(r(49)[2],/white or red/);assert.match(r(49)[3],/greenish or reddish/);assert.match(r(49)[4],/greenish or reddish/)
 assert.match(chapter13.records['leviticus13-49'].summary,/greenish or reddish/)
 assert.match(r(59)[4],/mildew/);assert.match(chapter13.records['leviticus13-59'].limits,/not a modern mold diagnosis/)
 assert.match(chapter13.records['leviticus13-46'].limits,/No support for forced isolation/)
})

test('purification after recovery, material means and edition-specific house/offerings wording',()=>{
 const r=n=>book.chapters[13][n-1]
 assert.match(r(3)[3],/be healed/);assert.match(chapter14.records['leviticus14-2'].readings[0].body,/following recovery/)
 assert.match(chapter14.records['leviticus14-4'].readings[0].body,/proposed causation is not adopted as medical fact/)
 assert.match(r(31)[0],/for trespass/);assert.match(r(31)[1],/pro delicto/);assert.match(r(31)[2],/for transgression/);assert.match(r(31)[3],/sin offering/);assert.match(r(31)[4],/sin offering/)
 assert.match(chapter14.records['leviticus14-31'].summary,/substantial category difference/)
 assert.match(r(36)[0],/let all things become unclean/);assert.match(r(36)[1],/ne immunda fiant/);assert.match(r(36)[2],/lest all/);assert.match(r(36)[4],/not be made unclean/)
 assert.match(chapter14.records['leviticus14-36'].summary,/not be silently harmonized/)
 assert.match(r(37)[0],/paleness or redness/);assert.match(r(37)[4],/greenish or reddish/)
 assert.match(r(47)[0],/sleepeth in it, and eateth/);assert.match(r(47)[2],/slept in it, or eaten/);assert.match(r(47)[4],/lies down/)
 assert.match(chapter14.records['leviticus14-45'].limits,/not a modern mold, structural, demolition/)
})

test('Leviticus 15 native bodily ritual distinctions and shifted clauses are preserved',()=>{
 const r=n=>book.chapters[14][n-1],g=n=>chapter15.records[`leviticus15-${n}`]
 assert.match(r(2)[0],/issue of seed/);assert.match(r(2)[3],/running issue out of his flesh/)
 assert.match(r(3)[0],/cleaveth to his flesh/);assert.match(r(3)[4],/body has stopped/)
 assert.match(r(10)[0],/whatsoever has been under him/);assert.match(r(10)[4],/Whoever touches/)
 assert.match(r(13)[0],/be healed/);assert.match(g(13).readings[0].body,/following cessation/)
 assert.match(r(17)[0],/that he weareth/);assert.match(r(17)[4],/semen is on/)
 assert.match(r(18)[0],/woman/);assert.match(r(18)[4],/they shall both/)
 assert.match(r(19)[0],/seven days/);assert.doesNotMatch(r(19)[0],/toucheth/);assert.match(r(19)[3],/toucheth her/)
 assert.match(r(20)[0],/toucheth her/);assert.match(r(20)[4],/lies on/)
 assert.match(r(21)[0],/sleepeth on/);assert.match(r(21)[4],/touches her bed/)
 assert.match(r(22)[0],/toucheth her bed/);assert.match(r(22)[4],/anything that she sits/)
 assert.match(r(23)[0],/vessel on which she sitteth/);assert.match(r(23)[4],/If it is on the bed/)
 assert.match(g(23).summary,/Hebrew construction is difficult/)
 assert.match(g(18).readings[0].body,/semen rather than the conjugal act itself/)
 assert.equal(g(25).readings[1].relation,'context');assert.match(g(25).readings[1].limit,/not an asserted direct quotation/)
 assert.match(g(31).limits,/No authority for present-day harm/)
})

test('Leviticus 16 annual sanctuary rite, disputed Azazel, distinct traditions and variants',()=>{
 const r=n=>book.chapters[15][n-1],g=n=>chapter16.records[`leviticus16-${n}`]
 assert.match(r(1)[0],/strange fire/);assert.match(r(1)[4],/came near/)
 assert.match(r(2)[0],/enter not at all/);assert.match(r(2)[2],/not, at any time/);assert.match(g(2).summary,/DRC and CPDV/)
 assert.match(r(20)[1],/offerat hircum/);assert.match(g(20).summary,/DRC, VUL and CPDV/)
 assert.match(r(8)[0],/emissary goat/);assert.match(r(8)[4],/scapegoat/)
 assert.match(g(8).readings[0].body,/demonic figure/);assert.match(g(8).readings[1].body,/rugged mountainous place/)
 assert.match(r(10)[1],/vivum/);assert.match(r(10)[3],/alive/);assert.doesNotMatch(r(10)[0],/alive/)
 assert.match(r(18)[0],/pray for himself/);assert.match(r(18)[4],/atonement for it/)
 assert.match(r(29)[4],/seventh month, on the tenth day/)
 assert.match(r(30)[3],/priest/);assert.doesNotMatch(r(30)[4],/priest/)
 assert.match(g(30).readings[0].locator,/8:8.*1843.*8:9/)
 assert.match(g(30).readings[0].body,/reconciliation/)
 const archive=readFileSync(new URL('../documents/jewish-historical/mishnah-yoma-8-en.txt',import.meta.url),'utf8')
 assert.match(archive,/Mishnah Yoma 8:8[\s\S]*cannot atone for, until he has appeased/)
 assert.equal(g(34).readings[0].relation,'context');assert.match(g(34).readings[0].limit,/not proof/)
})

test('Leviticus 17 distinct offering and blood contexts, interpretations and narrative comparison',()=>{
 const r=n=>book.chapters[16][n-1],g=n=>chapter17.records[`leviticus17-${n}`]
 assert.match(g(4).summary,/KJV\/WEB/);assert.match(r(4)[0],/As if he had shed blood/);assert.match(r(4)[4],/He has shed blood/)
 assert.match(r(6)[0],/pour the blood/);assert.match(r(6)[3],/sprinkle the blood/)
 assert.match(r(7)[0],/devils/);assert.match(r(7)[4],/goat idols/)
 assert.match(g(3).readings[1].body,/sanctified sacrifices/)
 assert.equal(g(5).readings[0].relation,'context')
 assert.match(r(11)[4],/by reason of the life/);assert.match(g(11).limits,/no conclusion about modern healthcare/)
 assert.equal(g(12).readings[0].relation,'context');assert.match(g(12).readings[0].limit,/not a direct quotation/)
 assert.match(r(13)[2],/cover the earth with it/);assert.match(r(13)[4],/cover it with dust/)
 assert.match(r(14)[2],/perish/);assert.match(r(14)[4],/cut off/)
})

test('Leviticus 18 preserves family, other cases, translation details and no harm or collective blame',()=>{
 const r=n=>book.chapters[17][n-1],g=n=>chapter18.records[`leviticus18-${n}`]
 assert.match(r(6)[2],/close blood-relative/);assert.match(r(6)[4],/any close relatives/)
 assert.match(g(15).summary,/KJV\/WEB with nakedness/);assert.match(r(17)[0],/thy wife and her daughter/);assert.match(r(17)[3],/a woman and her daughter/)
 assert.match(r(18)[0],/harlot/);assert.match(r(18)[2],/rival mistress/)
 assert.match(r(21)[0],/consecrated to the idol Moloch/);assert.match(r(21)[3],/pass through the fire to Molech/);assert.match(r(21)[4],/children as a sacrifice/)
 assert.match(g(22).summary,/does not discuss modern sexual orientation/)
 assert.match(g(22).limits,/No basis for degrading LGBTQ people/)
 assert.equal(g(22).readings.length,2);assert.ok(g(22).readings.every(x=>x.relation==='context'))
 assert.match(g(23).meaning||g(23).context,/distinct restrictions/);assert.match(g(23).phrases[0][1],/not be equated/)
 assert.match(r(25)[0],/I will visit/);assert.match(r(25)[4],/I punished/)
 assert.match(g(27).limits,/not demographic evidence/)
 assert.match(g(26).readings[0].limit,/no direct quote/)
 assert.match(r(29)[0],/perish/);assert.match(r(29)[4],/cut off/)
})

test('Leviticus 19 preserves exact treatment, timing, and named reception differences',()=>{
 const r=n=>book.chapters[18][n-1],g=n=>chapter19.records[`leviticus19-${n}`]
 assert.match(r(18)[0],/love thy friend/);assert.match(r(18)[3],/love thy neighbour/)
 assert.equal(g(18).readings[1].relation,'context');assert.match(g(18).readings[0].body,/Rabbi Akiva/)
 assert.match(g(17).readings[0].body,/publicly humiliating/);assert.match(g(17).summary,/and NABRE explicitly/)
 assert.match(r(20)[0],/both shall be scourged/);assert.match(r(20)[3],/she shall be scourged/);assert.match(g(20).limits,/victim blame/);assert.match(g(20).readings[0].body,/investigation/);assert.match(g(20).readings[0].body,/not establish consent/)
 assert.doesNotMatch(r(23)[0],/three years/);assert.match(r(23)[4],/three years/)
 assert.match(r(34)[4],/native-born/);assert.match(g(34).limits,/modern immigration statute/)
 assert.match(r(36)[0],/bushel/);assert.match(r(36)[4],/ephah/)
})

test('Leviticus 20 distinguishes ancient penalties, exact witnesses, and no modern punishment or blame',()=>{
 const r=n=>book.chapters[19][n-1],g=n=>chapter20.records[`leviticus20-${n}`]
 assert.match(r(2)[0],/idol Moloch/);assert.match(r(2)[4],/offspring to Molech/)
 assert.match(g(2).readings[0].body,/possible deity/)
 assert.match(r(7)[2],/Be sanctified/);assert.match(r(7)[4],/Sanctify yourselves/)
 assert.match(r(11)[2],/stepmother, or/);assert.match(r(11)[4],/father’s wife/)
 assert.match(g(13).limits,/No authority for stigma/);assert.match(g(13).summary,/both participants/);assert.match(g(13).summary,/does not establish consent/)
 assert.match(r(17)[0],/shall be slain/);assert.match(r(17)[4],/shall be cut off/)
 assert.match(r(17)[0],/they shall bear/);assert.match(r(17)[4],/He shall bear/)
 assert.equal(g(17).readings[1].relation,'context')
 assert.match(r(20)[2],/paternal or maternal uncle/);assert.match(r(21)[4],/be childless/)
 assert.match(g(20).limits,/No infertility or bereavement/)
 assert.match(g(23).limits,/not verified demographic history/);assert.match(g(23).summary,/KJV\/WEB singular/);assert.match(g(18).summary,/VUL specifically states/);assert.match(r(18)[1],/interficientur/)
})

test('Leviticus 21 distinguishes priestly offices, contested kinship and retained sacred-food entitlement',()=>{
 const r=n=>book.chapters[20][n-1],g=n=>chapter21.records[`leviticus21-${n}`]
 assert.match(r(4)[0],/prince of his people/);assert.match(r(4)[4],/being a chief man/);assert.match(g(4).readings[0].body,/relatives through marriage/)
 assert.match(r(6)[0],/burnt offering/);assert.match(r(6)[2],/incense/);assert.match(r(6)[4],/offerings of the LORD made by fire/)
 assert.match(r(10)[0],/hands have been consecrated/);assert.match(r(10)[4],/hair of his head hang loose/)
 assert.match(g(20).summary,/the word dwarf/);assert.match(r(20)[2],/hernia/);assert.match(r(20)[4],/damaged testicles/)
 assert.match(r(22)[0],/loaves that are offered/);assert.match(r(22)[4],/both of the most holy, and of the holy/)
 assert.match(g(22).readings[0].body,/retains sacred-food access/)
 assert.match(g(17).limits,/neither moral fault/);assert.match(g(23).limits,/No contemporary exclusion/)
})

test('Leviticus 22 preserves ritual eligibility, household distinction, and offering exceptions',()=>{
 const r=n=>book.chapters[21][n-1],g=n=>chapter22.records[`leviticus22-${n}`]
 assert.match(r(3)[0],/perish before/);assert.match(r(3)[4],/cut off/)
 assert.match(r(4)[0],/until he be healed/);assert.match(r(4)[4],/until he is clean/)
 assert.match(r(11)[4],/buys a slave/);assert.match(g(11).limits,/never endorses/)
 assert.match(r(12)[0],/firstfruits/);assert.match(r(12)[4],/heave offering/)
 assert.match(r(23)[0],/ear and the tail/);assert.match(r(23)[4],/deformity or lacking/)
 assert.match(g(23).readings[0].body,/minor imperfections/);assert.match(g(23).summary,/CPDV ear or tail/);assert.match(g(16).summary,/KJV speaks of allowing/)
 assert.match(r(25)[0],/nor any other thing/);assert.match(r(25)[4],/any of these/)
 assert.match(g(25).limits,/No justification for discrimination/)
 assert.match(r(27)[4],/eighth day/);assert.match(r(30)[4],/same day/)
})

test('Leviticus 23 festival dates, interpretive count, and DRC split are exact',()=>{
 const r=n=>book.chapters[22][n-1],g=n=>chapter23.records[`leviticus23-${n}`]
 assert.match(r(5)[0],/fourteenth day/);assert.match(r(6)[4],/fifteenth day/)
 assert.match(r(10)[0],/sheaves/);assert.match(r(10)[4],/the sheaf/)
 assert.match(g(11).readings[0].body,/following the seven-day/);assert.match(g(11).readings[1].body,/first holy day/)
 assert.match(r(16)[4],/fifty days/);assert.equal(g(16).readings[1].relation,'context')
 assert.match(g(27).summary,/VUL\/CPDV\/KJV explicitly afflict your souls/);assert.match(r(27)[0],/await your souls/);assert.match(r(32)[4],/ninth day of the month at evening/)
 assert.match(r(35)[0],/seven days you shall offer/);assert.doesNotMatch(r(35)[2],/seven days/);assert.match(r(36)[2],/seven days/)
 assert.match(r(40)[4],/rejoice.*seven days/);assert.doesNotMatch(r(40)[0],/seven days/)
 assert.match(g(43).readings[0].body,/protective clouds/)
 assert.equal(g(26).reflection,'What date does the next verse specify?')
})

test('Leviticus 24 preserves sanctuary items, distinct injury terms and named talion readings',()=>{
 const r=n=>book.chapters[23][n-1],g=n=>chapter24.records[`leviticus24-${n}`]
 assert.match(r(4)[4],/pure gold lamp stand/);assert.match(r(5)[4],/two tenths of an ephah/)
 assert.match(r(8)[0],/shall be changed/);assert.match(r(8)[4],/set it in order/)
 assert.match(g(9).summary,/All five call the portion most holy/);assert.match(r(9)[3],/most holy.*made by fire/);assert.match(r(9)[4],/most holy.*made by fire/)
 assert.match(g(19).summary,/Latin-family and KJV/);assert.match(r(19)[3],/blemish/)
 assert.match(g(10).limits,/No ethnic culpability/)
 assert.match(r(20)[0],/eye for ere/);assert.match(r(20)[4],/eye for eye/)
 assert.match(g(19).readings[0].body,/monetary-compensation/)
 assert.match(g(20).readings[0].body,/payment rather than actual bodily injury/)
 assert.equal(g(20).readings[1].relation,'context')
 assert.match(r(21)[0],/striketh a man shall be punished/);assert.match(r(21)[4],/kills a man shall be put to death/)
 assert.match(g(21).readings[0].body,/father or mother, including nonfatal injury/);assert.match(g(21).readings[0].body,/not endorsement/)
})

test('Leviticus 25 preserves Jubilee count, clause shift and unequal ancient slavery rules',()=>{
 const r=n=>book.chapters[24][n-1],g=n=>chapter25.records[`leviticus25-${n}`]
 assert.match(r(8)[0],/forty-nine/);assert.match(r(10)[4],/fiftieth/)
 assert.match(r(14)[0],/number of years/);assert.doesNotMatch(r(14)[4],/number of years/);assert.match(r(15)[4],/number of years/)
 assert.match(r(30)[4],/not be released in the Jubilee/);assert.match(r(32)[4],/at any time/)
 assert.match(r(44)[4],/buy male and female slaves/);assert.match(r(46)[4],/inheritance.*forever/)
 assert.match(g(44).readings[0].body,/does not apply Jubilee release universally/)
 assert.match(g(46).limits,/are not endorsed/)
 assert.match(r(54)[4],/released.*Jubilee.*children/)
 assert.doesNotMatch(r(55)[0],/I am the Lord/);assert.match(r(55)[4],/I am the LORD/)
})

test('Leviticus 26 exact boundary shifts, retained covenant, colophon and explicit nulls',()=>{
 const r=n=>book.chapters[25][n-1],g=n=>chapter26.records[`leviticus26-${n}`]
 assert.match(r(3)[0],/rain in due seasons/);assert.doesNotMatch(r(3)[4],/rain/);assert.match(r(4)[4],/rains in their season/)
 assert.match(r(34)[0],/When you shall be/);assert.match(r(35)[0],/^In the enemy/)
 assert.match(r(41)[0],/pray for their sins/);assert.match(r(41)[4],/accept the punishment/)
 assert.match(r(44)[0],/did not cast them off altogether/);assert.match(r(44)[4],/will not reject/)
 assert.match(g(45).summary,/former or original covenant/);assert.match(r(45)[0],/former covenant/);assert.match(r(45)[2],/original covenant/);assert.match(r(45)[4],/covenant of their ancestors/)
 assert.match(r(45)[2],/on mount Sinai/);assert.doesNotMatch(r(45)[4],/Mount Sinai/)
 assert.deepEqual(r(46).slice(0,3),[null,null,null]);assert.match(r(46)[4],/Mount Sinai/)
 assert.match(g(46).summary,/no separate native 26:46/)
 assert.match(g(39).limits,/No inherited moral blame/)
})

test('Leviticus 27 valuation limits, ancient unit variants and distinct dedication types',()=>{
 const r=n=>book.chapters[26][n-1],g=n=>chapter27.records[`leviticus27-${n}`]
 assert.match(r(2)[0],/promised his soul/);assert.match(r(2)[4],/consecrates a person/)
 assert.match(g(3).limits,/not a valuation of the dignity/)
 assert.match(r(8)[3],/ability that vowed/);assert.match(g(8).readings[0].body,/necessities and tools/)
 assert.match(r(13)[0],/will give/);assert.match(r(13)[4],/redeem it/)
 assert.match(r(16)[0],/thirty bushels/);assert.match(r(16)[4],/homer of barley/)
 assert.match(r(20)[0],/be sold/);assert.match(g(20).readings[0].body,/possible seller/)
 assert.match(r(25)[0],/twenty obols/);assert.match(r(25)[4],/twenty gerahs/)
 assert.match(g(27).readings[0].body,/firstborn context/);assert.match(g(27).readings[1].body,/not a firstborn/)
 assert.match(g(28).summary,/DRC opens with devotion and closes with consecration/);assert.match(r(28)[0],/devoted.*consecrated/);assert.match(r(28)[4],/devoted.*most holy/)
 assert.match(g(29).limits,/No authority or instructions for human sacrifice/)
 assert.match(r(33)[4],/not be redeemed/)
})
