import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { buildIndex, editionFor, differences, parts, versions, catholic, other } from '../src/scripture.js'
import { prayers, mysteries, sequence, suggested } from '../src/prayers.js'
import { saints, events, lessons } from '../src/tradition.js'
import { places, layers } from '../src/places.js'
import { defaults, restore } from '../src/storage.js'

const db=buildIndex(Array.from({length:parts},(_,i)=>JSON.parse(gunzipSync(readFileSync('public/text/'+i+'.gz')))).flat())
const tome=JSON.parse(readFileSync('src/tome.json'))
const links=JSON.parse(readFileSync('src/links.json'))

test('each edition has the expected books, chapters, and distinct numbered verses',()=>{
  const counts={drc:35808,vul:35809,cpdv:35812,kjv:31102,web:31098}
  for(const k of Object.keys(versions)){
    const visible=db.rows.filter(r=>r[k])
    assert.equal(new Set(visible.map(r=>r.b)).size,catholic(k)?73:66)
    assert.equal(new Set(visible.map(r=>r.ci)).size,catholic(k)?1334:1189)
    assert.equal(new Set(visible.map(r=>r.id)).size,counts[k])
    for (const [i,v] of visible.entries()){
      assert.equal(db.step(v,k,-1), visible[i-1])
      assert.equal(db.step(v,k,1), visible[i+1])
      assert.ok(v[k].trim()&&!v[k].includes('\uFFFD'))
    }
  }
})
test('Catholic additions and supplied records survive packing',()=>{
  for(const id of ['Bar.6.37','1Kgs.17.19','Prov.30.29','Esth.14.1','Dan.3.52','Dan.13.1','Dan.14.1','Wis.3.1','2Macc.12.46']) {
    for(const k of ['drc','cpdv','vul'])assert.ok(db.get(id)[k],id+k)
  }
  assert.match(db.get('Bar.6.37').drc,/widow/)
  assert.equal(db.get('Dan.13.1').kjv,null)
})
test('reference aliases, invalid references, Latin ligatures and exact phrase search',()=>{
  for (const [input,id] of [['1 John 1:7','1John.1.7'],['jn3:16','John.3.16'],['Ps 22','Ps.22.1'],['Ecclesiasticus 1:1','Sir.1.1'],['Tobias 1','Tob.1.1'],['John.1.14','John.1.14'],['2 Maccabees 12:46','2Macc.12.46']])assert.equal(db.lookup(input)?.id,id,input)
  assert.equal(db.lookup('Acts 999:2'),undefined)
  assert.equal(db.lookup('John 0:0'),undefined)
  assert.ok(db.search('caelum','vul','Gen',true).some(v=>v.id==='Gen.1.1'))
  assert.ok(db.search('God so loved','kjv','nt',true).some(v=>v.id==='John.3.16'))
  assert.ok(db.search('the word was made flesh','drc','John').some(v=>v.id==='John.1.14'))
})
test('edition changes respect Psalm joins, the Romans doxology and missing verses',()=>{
  for(const [a,b] of [['Ps.22.2','Ps.23.2'],['Ps.35.4','Ps.36.3'],['Ps.9.22','Ps.10.1'],['Ps.113.9','Ps.115.1'],['Ps.115.1','Ps.116.10'],['Ps.147.1','Ps.147.12']]){
    assert.equal(db.parallel(db.get(a),'drc','kjv')?.id,b)
    assert.equal(db.parallel(db.get(b),'kjv','drc')?.id,a)
  }
  assert.equal(db.parallel(db.get('Rom.16.25'),'kjv','web').id,'Rom.14.24')
  assert.equal(db.parallel(db.get('Rom.14.26'),'web','drc').id,'Rom.16.27')
  assert.equal(db.parallel(db.get('Acts.8.37'),'kjv','web'),undefined)
  assert.equal(db.step(db.get('Acts.8.36'),'web',1).n,38)
  assert.equal(other('drc'),'vul')
})
test('difference highlighting preserves original wording and punctuation',()=>{
  const a='Holy, holy, holy.', b='Holy, truly holy!'
  const pair=differences(a,b)
  assert.deepEqual(pair.map(side=>side.map(t=>t.text).join('')),[a,b])
  assert.deepEqual(pair.map(side=>side.filter(t=>t.changed).length),[1,1])
})
test('the four rosary sets contain 20 mysteries and each cycle includes 53 Hail Marys',()=>{
  const sets=Object.values(mysteries)
  assert.equal(sets.length,4)
  for(const m of sets)assert.equal(m.length,5)
  assert.equal(suggested(new Date(2026,11,26)),'Joyful')
  for (const include of [true,false]){
    const seq=sequence(include)
    for(const [key,count] of Object.entries({cross:2,creed:1,hail:53,glory:6,father:6,fatima:include?5:0,meditation:5,queen:1,collect:1})){
      assert.equal(seq.filter(x=>x.key===key).length,count)
      if(key!=='meditation')assert.ok(prayers[key].length===3)
    }
  }
})
test('Tome sections and all 70 footnotes resolve',()=>{
  assert.equal(tome.sections.length,6)
  assert.equal(lessons.length,tome.sections.length)
  const ids=[...JSON.stringify(tome.sections).matchAll(/\[(\d+)\]/g)].map(m=>m[1])
  assert.equal(new Set(ids).size,70)
  for(const n of ids)assert.ok(tome.notes[n])
})
test('all study passages, profiles, map links and sources resolve',()=>{
  const ids=[...saints,...events].flatMap(x=>x.refs).concat(lessons.flatMap(x=>x[4]),Object.values(mysteries).flat().map(m=>m[1]),Object.values(places).map(x=>x[3]).filter(Boolean))
  for(const file of ['Study.jsx','Library.jsx']) {
    ids.push(...Array.from(readFileSync('src/'+file,'utf8').matchAll(/'([1-3]?[A-Za-z]+\.\d+\.\d+)'/g),m=>m[1]))
  }
  for (const id of ids)assert.ok(db.get(id)?.drc&&db.get(id)?.vul,id)
  for(const item of [...saints,...events]){
    assert.ok(links[item.key||item.source]?.startsWith('https:'),item.title||item.name)
    assert.ok(places[item.place])
    assert.ok(Object.values(layers).some(l=>l[1].includes(item.place)))
  }
  assert.equal(events.filter(x=>x.council).length,4)
  for(const [,names] of Object.values(layers))for(const name of names)assert.ok(places[name],name)
})
test('backups round-trip and reject invalid data',()=>{
  const data={...defaults,saved:[{id:'Tob.1.1',lang:'vul'}],notes:{'John.1.14':{text:'<b>plain text</b>',lang:'drc',at:42}},rosary:{step:52,set:'Sorrowful'}}
  assert.deepEqual(restore(JSON.stringify(data),db),data)
  for(const override of [{lang:'constructor'},{schema:2},{completed:[-1]},{saved:[{id:'Tob.1.1',lang:'kjv'}]},{notes:{strange:'test'}}]) {
    assert.throws(()=>restore(JSON.stringify({...data,...override}),db))
  }
})

test('every numbered search result opens in a named edition that contains it',()=>{
  for (const v of db.rows) for (const lang of Object.keys(versions)){
    const chosen=editionFor(v,lang)
    assert.ok(v[chosen])
    if(v[lang]) assert.equal(chosen,lang)
  }
  assert.equal(editionFor(db.lookup('2 Maccabees 12:46'),'kjv'),'drc')
  assert.notEqual(editionFor(db.lookup('Genesis 5:32'),'drc'),'drc')
})

import { profiles, people, groups, views, profileHash, profilePath, contextFor } from '../src/people/index.js'
test('the Twelve, the wider mission and the women of the Gospels and Acts are distinct',()=>{
  assert.deepEqual(groups.map(([,items])=>items.length),[12,3,7])
  assert.equal(profiles.size,22)
  assert.deepEqual(groups[0][1].map(p=>p.id),['peter','andrew','james','john','philip','bartholomew','matthew','thomas','james-alphaeus','jude','simon','judas'])
  for (const id of ['mary','magdalene','bethany','martha','joanna','salome','lydia','paul','matthias','barnabas'])assert.ok(profiles.has(id))
  for (const {id:person} of people) for (const view of Object.keys(views)){
    assert.deepEqual(profileHash(profilePath({person,view})),{name:'apostles',person,view})
  }
  assert.equal(profileHash('#apostles/not-a-profile'),null)
  assert.equal(profileHash('#John.1.1/drc'),null)
  assert.equal(profileHash('#apostles/mary/not-a-tab').view,'life')
})

test('each biography links Scripture, historical records, books and scholarship to mapped evidence',()=>{
  for(const p of people){
    assert.ok(p.title&&p.aliases&&p.bio&&p.context&&p.tradition,p.name)
    assert.ok(p.refs.length>=5&&new Set(p.refs).size===p.refs.length,p.name)
    assert.ok(p.places.length>=2&&new Set(p.places.map(x=>x[0])).size===p.places.length,p.name)
    for(const [name,type,description,id] of p.places){
      assert.ok(places[name]?.slice(0,2).every(Number.isFinite),name)
      assert.ok(Object.values(layers).some(l=>l[1].includes(name)),name)
      assert.ok(['Scripture','Context','Tradition'].includes(type)&&description,p.name)
      assert.equal(Boolean(id),type==='Scripture',p.name+' '+name)
    }
    const records=contextFor(p.id)
    assert.equal(records.length,2)
    for(const id of [...p.refs,...p.places.map(m=>m[3]).filter(Boolean),...records.map(r=>r.ref)]){
      assert.ok(db.get(id)?.drc&&db.get(id)?.vul,p.name+' '+id)
    }
    for(const kind of ['Church','Document','Book','Paper'])assert.ok(p.sources.some(s=>s[0]===kind),p.name+' '+kind)
    for(const [kind,title,url,note] of p.sources){
      assert.ok(['Church','Document','Book','Paper'].includes(kind)&&title&&note,p.name)
      assert.equal(new URL(url).protocol,'https:',p.name)
    }
  }
})

test('legacy Versevale schema 1 maps to identical content and progress after branding',()=>{
  const legacy=JSON.parse(readFileSync('tests/fixtures/versevale-schema1.json','utf8'))
  assert.deepEqual(restore(JSON.stringify(legacy),db),{...legacy,bookAnimation:'off'})
  assert.deepEqual(legacy.completed.map(i=>db.chapters[i].label),['Psalm 22','John 3'])
})
