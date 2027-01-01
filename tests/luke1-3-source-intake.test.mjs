import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {db} from '../scripts/coverage.mjs'
import {meaningEditions,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import {dictionaryEntities} from '../src/dictionary.js'
import * as Luke1 from '../src/verseMeaning/luke1.js'
import * as Luke2 from '../src/verseMeaning/luke2.js'
import * as Luke3 from '../src/verseMeaning/luke3.js'
const data=[Luke1,Luke2,Luke3],bounds=[80,52,38]
const read=name=>JSON.parse(readFileSync(new URL('../docs/'+name,import.meta.url),'utf8'))
const anchors=read('luke1-3-anchors.json'), audit=read('luke1-3-identity-audit.json')
test('Luke 1–3 intake maps every exact native verse to one valid original source-checked record',()=>{
 const expected=[]
 const cases=new Set(),summaries=new Set(),reflections=new Set()
 for(let c=1;c<=3;c++){
  const {records,sources}=data[c-1]
  assert.equal(Object.keys(records).length,bounds[c-1])
  for(let n=1;n<=bounds[c-1];n++){
   const key='luke'+c+'-'+n,id='Luke.'+c+'.'+n,x=records[key]
   expected.push(key)
   assert.ok(validVerseMeaningRecord(x,sources),key)
   assert.equal(x.locator,'Luke '+c+':'+n)
   assert.match(x.contextLocator,new RegExp('^Luke '+c+':'))
   for(const k of ['summary','context','reflection','limits'])assert.ok(x[k].length>20&&x[k].length<1100,key+' '+k)
   assert.ok(x.readings.length>=1&&x.readings.length<=6,key)
   assert.ok(Object.isFrozen(x)&&Object.isFrozen(x.phrases)&&Object.isFrozen(x.readings))
   assert.ok(!summaries.has(x.summary)&&!reflections.has(x.reflection),key)
   summaries.add(x.summary);reflections.add(x.reflection)
   const entry=anchors.find(a=>a.id===key)
   assert.ok(validMeaningStatus(entry));assert.equal(entry.book,'Luke');assert.equal(entry.shard,'luke'+c);assert.equal(entry.status,'source-checked')
   assert.equal(entry.reviewed,null);assert.equal(entry.publication,null)
   for(const edition of meaningEditions){assert.equal(entry.refs[edition],id);assert.ok(db.get(id)?.[edition]);cases.add(edition+':'+id)}
  }
 }
 assert.deepEqual(anchors.map(x=>x.id),expected)
 assert.equal(cases.size,850)
})
test('Native clause placement and exact textual variants are explicit in both neighboring guides',()=>{
 for(const e of ['drc','vul','cpdv']){
  assert.match(db.get('Luke.1.32')[e],/Jacob/);assert.doesNotMatch(db.get('Luke.1.33')[e],/Jacob/)
  assert.match(db.get('Luke.3.23')[e],/Mathat|Matthat/i);assert.doesNotMatch(db.get('Luke.3.24')[e],/Mathat|Matthat/i)
 }
 for(const e of ['kjv','web']){
  assert.doesNotMatch(db.get('Luke.1.32')[e],/Jacob/);assert.match(db.get('Luke.1.33')[e],/Jacob/)
  assert.doesNotMatch(db.get('Luke.3.23')[e],/Matthat/i);assert.match(db.get('Luke.3.24')[e],/Matthat/i)
 }
 assert.match(Luke1.records['luke1-32'].summary,/verse 33/);assert.match(Luke1.records['luke1-33'].summary,/verse 32/)
 assert.match(Luke3.records['luke3-23'].summary,/start of 24/);assert.match(Luke3.records['luke3-24'].summary,/verse in KJV\/WEB but in 23/)
 assert.match(db.get('Luke.2.14').drc,/men of good will/);assert.match(db.get('Luke.2.14').web,/good will toward men/)
 assert.match(db.get('Luke.2.22').drc,/her purification/);assert.match(db.get('Luke.2.22').web,/their purification/)
 assert.match(db.get('Luke.2.22').vul,/purgationis ejus/);assert.match(Luke2.records['luke2-22'].summary,/VUL singular possessive.*does not specify his or her/)
 assert.match(Luke2.records['luke2-7'].readings.find(x=>x.sourceId==='luke-usccb-2').body,/rights and privileges/);assert.match(Luke2.records['luke2-23'].limits,/did not itself require a Temple presentation/)
 assert.match(Luke1.records['luke1-42'].summary,/loud cry/);assert.doesNotMatch(Luke1.records['luke1-42'].summary,/publicly/)
 assert.match(db.get('Luke.2.33').drc,/father and mother/);assert.match(db.get('Luke.2.33').web,/Joseph and his mother/)
 assert.match(db.get('Luke.2.49').drc,/father's business/i);assert.match(db.get('Luke.2.49').web,/Father’s house/)
 assert.match(db.get('Luke.3.29').drc,/of Jesus/);assert.match(db.get('Luke.3.29').cpdv,/of Joshua/);assert.match(db.get('Luke.3.29').web,/son of Jose/)
 assert.match(Luke3.records['luke3-29'].phrases[0][1],/not Jesus of Nazareth/)
 for(const e of meaningEditions){assert.match(db.get('Luke.3.36')[e],/Cainan/i);assert.match(db.get('Luke.3.37')[e],/Cainan/i);assert.match(db.get('Mal.4.5')[e],/Eli/)}
})
test('Named interpretations are distinguished from text, material evidence and earlier Jewish commentary',()=>{
 const greeting=Luke1.records['luke1-28']
 assert.ok(greeting.readings.some(x=>x.sourceId==='luke-ccc'))
 assert.ok(greeting.readings.some(x=>x.sourceId==='luke-calvin'))
 assert.match(greeting.limits,/single translation/)
 for(const [shard,key] of [[Luke1,'luke1-37'],[Luke3,'luke3-4']]){
  const r=shard.records[key].readings.find(x=>x.sourceId.startsWith('luke-rashi-'))
  assert.equal(r.relation,'context');assert.match(r.limit,/not on Luke/)
 }
 const census=Luke2.records['luke2-2']
 assert.match(census.summary,/AD 6–7/)
 assert.match(census.limits,/no securely established/)
 assert.ok(census.readings.some(x=>x.sourceId==='luke-josephus18'&&x.relation==='context'))
 assert.ok(Luke2.records['luke2-3'].readings.some(x=>x.sourceId==='luke-papyrus'&&/Later provincial/.test(x.limit)))
 const baptism=Luke3.records['luke3-3']
 assert.ok(baptism.readings.some(x=>x.sourceId==='luke-josephus18'&&x.relation==='context'))
 assert.ok(baptism.readings.some(x=>x.sourceId==='luke-calvin'))
 assert.ok(baptism.readings.some(x=>x.sourceId==='luke-ccc-spirit'))
 assert.match(Luke3.records['luke3-31'].summary,/David’s son/)
 assert.match(Luke3.records['luke3-31'].limits,/do not establish a single reconciliation/)
})
test('Identity audit is exact source snapshot with selected native spans; proposals use explicit local boundaries',async()=>{
 assert.equal(audit.baseline,'437c19fe7828a5af01711ba4ec7f6408c0673ad7')
 assert.equal(Object.keys(audit.selectedRefs).length,50)
 const entities=new Set((await dictionaryEntities()).map(x=>x.id))
 for(const [id,editions] of Object.entries(audit.selectedRefs)){
  for(const edition of meaningEditions){
   const info=editions[edition],row=db.get(id)[edition]
   assert.equal(info.textLength,row.length)
   assert.equal(info.textSha256,createHash('sha256').update(row).digest('hex'))
   for(const m of info.mentions){assert.equal(row.slice(m.start,m.end),m.surface);assert.ok(entities.has(m.id))}
  }
 }
 for(const item of audit.proposals){
  if(item.id)assert.ok(entities.has(item.id))
  for(const edition of meaningEditions){
   const row=db.get(item.verseId)[edition]
   for(const span of item.refs[edition]){assert.equal(row.slice(span.start,span.end),span.surface);assert.equal(span.textLength,row.length);assert.ok(span.start<span.end)}
  }
 }
 const actual=audit.selectedRefs['Luke.3.1'].drc.mentions
 assert.ok(actual.some(m=>m.surface==='Caesar'&&m.id==='person-step-8d40c7719c7c5f57e99ead61'))
 const fix=audit.proposals.find(x=>x.verseId==='Luke.3.1'&&x.id==='person-step-8b45f35fb293b74ebeb7e4c3')
 assert.equal(fix.refs.drc[0].surface,'Tiberius Caesar')
 const herod=audit.proposals.find(x=>x.verseId==='Luke.3.19')
 for(const edition of meaningEditions)assert.equal(herod.refs[edition].length,2)
 assert.ok(audit.gaps.some(x=>x.name==='Gabriel'&&/not be forced/.test(x.reason)))
 for(const id of ['Luke.1.5','Luke.2.36']){const p=audit.proposals.find(x=>x.verseId===id&&x.action==='context-only-not-person-occurrence');assert.ok(p);assert.match(p.reason,/not present this as a direct named-person occurrence/)}
 assert.equal(Luke1.sources['luke-josephus17'].url,'https://lexundria.com/j_aj/17/wst');assert.equal(Luke2.sources['luke-josephus18'].url,'https://lexundria.com/j_aj/18/wst')
})
