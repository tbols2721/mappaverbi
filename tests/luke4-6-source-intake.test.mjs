import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {db} from '../scripts/coverage.mjs'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import {loadDictionary} from '../src/dictionary.js'
import * as four from '../src/verseMeaning/luke4.js'
import * as five from '../src/verseMeaning/luke5.js'
import * as six from '../src/verseMeaning/luke6.js'
const read=name=>JSON.parse(readFileSync(new URL('../docs/'+name,import.meta.url),'utf8'))
const anchors=read('luke4-6-anchors.json'),audit=read('luke4-6-identity-audit.json')
test('Luke 4–6 original distinct guide records and exact native anchors',()=>{
 const sums=new Set(),questions=new Set(),native=new Set();let total=0
 for(const [c,last,p] of [[4,44,four],[5,39,five],[6,49,six]]){
  assert.equal(Object.keys(p.records).length,last)
  for(let n=1;n<=last;n++){const id=`luke${c}-${n}`,ref=`Luke.${c}.${n}`,r=p.records[id],a=anchors[total++];assert.ok(validVerseMeaningRecord(r,p.sources),id);assert.ok(Object.isFrozen(r)&&Object.isFrozen(r.readings));assert.ok(!sums.has(r.summary)&&!questions.has(r.reflection));sums.add(r.summary);questions.add(r.reflection);assert.ok(validMeaningStatus(a));assert.equal(a.id,id);assert.equal(a.status,'source-checked');assert.equal(a.reviewed,null);assert.equal(a.publication,null);for(const e of meaningEditions){assert.equal(a.refs[e],ref);assert.ok(db.get(ref)[e].trim());native.add(`${e}:${ref}`)}}
 }
 assert.equal(total,132);assert.equal(anchors.length,total);assert.equal(native.size,660)
})
test('Exact edition-native clause boundaries and variants',()=>{
 for(const e of ['drc','vul','cpdv']){assert.doesNotMatch(db.get('Luke.4.18')[e],/captiv/i);assert.match(db.get('Luke.4.19')[e],/captiv/i);assert.match(db.get('Luke.4.19')[e],/reward|retribution/i);assert.doesNotMatch(db.get('Luke.6.17')[e],/heal|sanar/i);assert.match(db.get('Luke.6.18')[e],/heal|sanar/i)}
 for(const e of ['kjv','web']){assert.match(db.get('Luke.4.18')[e],/captiv/i);assert.doesNotMatch(db.get('Luke.4.19')[e],/captiv|reward|retribution/i);assert.match(db.get('Luke.6.17')[e],/heal/);assert.doesNotMatch(db.get('Luke.6.18')[e],/diseases/)}
 assert.match(db.get('Ps.90.11').drc,/angels charge/);assert.match(db.get('Ps.91.11').kjv,/angels charge/);assert.match(db.get('Luke.4.44').vul,/Galilææ/);assert.match(four.records['luke4-44'].summary,/NABRE reads Judea/)
 assert.match(db.get('Luke.5.10').web,/catching people alive/);assert.match(db.get('Luke.5.39').web,/old is better/);assert.match(db.get('Luke.6.1').drc,/second first sabbath/);assert.match(db.get('Luke.6.16').web,/son of James/);assert.match(db.get('Luke.6.16').drc,/brother of James/);assert.match(db.get('Luke.6.16').vul,/Judam Jacobi/);assert.match(six.records['luke6-16'].summary,/WEB explicitly says he became/);assert.match(db.get('Luke.6.37').web,/Set free/)
})
test('Jewish legal sources remain contextual and later; separate comparative interpretation and safe limits',()=>{
 const sh=six.records['luke6-2'].readings.find(r=>r.sourceId==='luke456-mishnah-shabbat');assert.equal(sh.relation,'context');assert.match(sh.limit,/Later rabbinic/)
 const y=six.records['luke6-9'].readings.find(r=>r.sourceId==='luke456-mishnah-yoma');assert.equal(y.relation,'context');assert.match(six.records['luke6-9'].limits,/not.*immediate threat to life/)
 const h=six.records['luke6-31'].readings.find(r=>r.sourceId==='luke456-hillel');assert.equal(h.relation,'context');assert.match(h.body,/not proof of direct borrowing/);assert.match(six.records['luke6-29'].limits,/Never use this passage to pressure/)
 assert.ok(six.records['luke6-27'].readings.some(r=>r.sourceId==='luke-calvin'));assert.match(six.records['luke6-35'].summary,/great reward/);assert.match(six.records['luke6-35'].readings.find(r=>r.sourceId==='luke-calvin').body,/free divine adoption/);assert.match(five.records['luke5-27'].limits,/does not explicitly equate Levi with Matthew/)
})
test('Read-only identity observations preserve every selected native offset and known problematic baseline',async()=>{
 const d=await loadDictionary();assert.equal(Object.keys(audit.selected).length,17)
 for(const [id,editions] of Object.entries(audit.selected))for(const [e,m] of Object.entries(editions)){const row=db.get(id)[e];assert.equal(m.textSha256,createHash('sha256').update(row).digest('hex'));assert.equal(m.textLength,row.length);for(const h of m.mentions)assert.equal(row.slice(h.start,h.end),h.surface);assert.deepEqual(d.annotationsForVerse(db,id,e).map(h=>({id:h.entityId,surface:h.surface,start:h.start,end:h.end})),m.mentions)}
 for(const id of ['Luke.4.25','Luke.4.27'])assert.ok(audit.selected[id].drc.mentions.some(h=>h.surface==='Israel'&&h.id==='person-step-cd45282aad98e6aca49779b9'))
 assert.ok(audit.selected['Luke.6.3'].drc.mentions.some(h=>h.surface==='David'&&h.id==='person-step-9a228b4f1e01022d029b8489'))
})
