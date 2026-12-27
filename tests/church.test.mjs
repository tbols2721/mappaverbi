import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { catalog, entryByID, churchHash, churchPath, sectionNames } from '../src/church.js'
import { readings, john, guideFor, parallels } from '../src/exegesis.js'
import notes from '../src/bookNotes.js'
import { buildIndex, parts, versions } from '../src/scripture.js'
import { places, layers } from '../src/places.js'
import { prayers, mysteries, sequence, rosaryGuide } from '../src/prayers.js'

const db=buildIndex(Array.from({length:parts},(_,i)=>JSON.parse(gunzipSync(readFileSync('public/text/'+i+'.gz')))).flat())
const {popes,fathers,councils}=catalog
const detailed=popes.filter(p=>p.full)
function verse(id){
  const row=db.get(id)
  assert.ok(row?.drc && row?.vul,'Missing Douay or Vulgate verse '+id)
  return row
}
function source([label,url]){
  assert.ok(label.trim())
  assert.equal(new URL(url).protocol,'https:',url)
}

test('the papal directory runs from Peter to Leo XIV in official order',()=>{
  assert.equal(popes.length,267)
  assert.equal(popes[0].name,'Peter')
  assert.equal(popes[48].name,'Gelasius I')
  assert.equal(popes.at(-1).name,'Leo XIV')
  assert.ok(detailed.length>=95)
  popes.forEach((p,i)=>{
    assert.equal(p.number,i+1)
    assert.ok(p.dates && p.name)
    assert.equal(new URL(p.vatican).hostname,'www.vatican.va')
    if(p.article)assert.match(p.article,/^https:\/\/www\.newadvent\.org\/cathen\/\d+[a-z]\.htm$/)
    if(i<95)assert.ok(p.full,p.name)
  })
})

test('all Church entries have unique addresses, working tabs and map locations',()=>{
  const home={name:'church',group:'popes',subject:'peter',tab:'life'}
  assert.deepEqual(churchHash('#church'),home)
  assert.deepEqual(churchHash('#church/unknown/person/unknown'),home)
  assert.equal(churchHash('#bible'),null)
  for(const [group,entries] of Object.entries(catalog))for(const e of entries){
    assert.equal(entryByID.get(e.id)?.entry,e,e.id)
    const [lon,lat,description]=places[e.place]
    assert.ok(Math.abs(lon)<=180 && Math.abs(lat)<=90 && description.trim(),e.place)
    assert.ok(Object.values(layers).some(([,sites])=>sites.includes(e.place)),e.place)
    for(const tab of Object.keys(sectionNames)){
      const route={name:'church',group,subject:e.id,tab}
      assert.deepEqual(churchHash(churchPath(route)),route)
    }
  }
})

test('full profiles and councils connect to sources, Scripture and related people',()=>{
  assert.ok(fathers.length>=20)
  for(const e of [...detailed,...fathers,...councils]){
    for(const key of ['bio','debate','empire'])assert.ok(e[key]?.trim(),e.id+' '+key)
    assert.ok(e.refs.length>=2,e.id)
    e.refs.forEach(verse)
  }
  for(const e of [...detailed,...fathers]){
    assert.ok(e.council.trim() && e.works.length && e.sources.length,e.id)
    e.sources.forEach(source)
    for(const work of e.works){
      source(work)
      assert.ok(work[2]?.trim(),e.id)
    }
  }
  assert.deepEqual(councils.map(c=>c.dates),['325','381','431','451','553','680–681','787'])
  assert.ok(entryByID.get('chalcedon').entry.related.includes('leo'))
  assert.ok(entryByID.get('nicaea').entry.related.includes('athanasius'))
  for(const c of councils){
    source(c.source)
    assert.ok(c.issue.trim() && c.read.trim() && c.related.length,c.id)
    assert.match(c.page,/^38\d\d$/)
    for(const id of c.related)assert.ok(['popes','fathers'].includes(entryByID.get(id)?.group),c.id+' → '+id)
  }
})

test('all 73 Catholic books have history, interpretation and references',()=>{
  const slugs=JSON.parse(readFileSync('src/haydock.json'))
  assert.equal(db.books.length,73)
  assert.deepEqual(Object.keys(notes).sort(),db.books.map(b=>b.code).sort())
  assert.equal(slugs.length,73)
  assert.equal(new Set(slugs).size,73)
  db.books.forEach(({code},i)=>{
    const [history,reading,url,refs]=notes[code]
    assert.ok(history.trim() && reading.trim() && refs.length,code)
    assert.equal(new URL(url).hostname,'bible.usccb.org')
    assert.match(slugs[i],/^[a-z0-9-]+$/)
    if(code==='John')assert.equal(slugs[i],'john')
    if(code==='Ps')assert.equal(slugs[i],'psalm')
    refs.forEach(verse)
  })
})

test('verse guides select the correct passage and link to Church entries',()=>{
  assert.ok(readings.length>=27)
  for(const reading of readings){
    const [chapter,first,last,title,context,meaning,refs,paragraphs,link]=reading
    assert.ok(first<=last && title.trim() && context.trim() && meaning.trim() && paragraphs && refs.length,chapter)
    for(let n=first;n<=last;n++)assert.equal(guideFor(verse(chapter+'.'+n)),reading)
    refs.forEach(verse)
    if(link)assert.ok(entryByID.has(link),link)
  }
  assert.equal(guideFor(verse('Matt.16.18'))[8],'peter')
  assert.equal(guideFor(verse('Luke.22.42'))[8],'constantinople-iii')
  assert.equal(guideFor(verse('Luke.22.25')),undefined)
})

test('all 124 tractates of Augustine have ordered, valid endpoints in John',()=>{
  assert.equal(john.length,124)
  john.forEach(([number,first,last],i)=>{
    assert.equal(number,i+1)
    assert.ok(first<=last,'Reversed range in tractate '+number)
    for(const v of [first,last])verse('John.'+Math.floor(v/1000)+'.'+v%1000)
  })
})

test('the bundled reference table resolves in every edition and respects Psalm numbering',()=>{
  const bin=readFileSync('src/cross.bin')
  const table=new DataView(bin.buffer,bin.byteOffset,bin.byteLength)
  assert.equal(table.byteLength,db.rows.length*22)
  for(const row of db.rows){
    const offset=row.i*22, count=table.getUint16(offset,true)
    assert.ok(count<=7,row.id)
    for(let j=0;j<10;j++){
      const index=table.getUint16(offset+2+j*2,true)
      if(index || j<count)assert.ok(db.rows[index-1]?.[j<count?'kjv':'drc'],row.id)
    }
    for(const lang of Object.keys(versions)){
      if(!row[lang])continue
      const {sources,words}=parallels(table,db,row,lang)
      assert.equal(new Set([row,...sources,...words]).size,1+sources.length+words.length,row.id)
      assert.ok(sources.every(r=>r[lang]) && words.every(r=>r.drc),row.id)
    }
  }
  const from=(id,lang='drc')=>parallels(table,db,db.get(id),lang)
  assert.ok(from('John.1.1').sources.includes(verse('Gen.1.1')))
  assert.ok(from('Ps.22.2').sources.includes(verse('Ps.45.5')))
  assert.ok(from('Ps.23.2','kjv').sources.includes(db.get('Ps.46.4')))
  assert.ok(from('2Macc.12.46').words.length)
  assert.deepEqual(parallels(null,db,verse('John.1.1'),'drc'),{sources:[],words:[]})
})

test('Rosary instructions cover each mystery and all 59 beads, with or without the Fatima prayer',()=>{
  assert.equal(Object.keys(mysteries).length,4)
  for(const set of Object.values(mysteries)){
    assert.equal(set.length,5)
    for(const [title,id,reflection] of set){
      assert.ok(title.trim() && reflection.trim())
      verse(id)
    }
  }
  for(const fatima of [false,true]){
    const steps=sequence(fatima)
    const positions=steps.map((step,i)=>{
      const [position,instruction]=rosaryGuide(step,i)
      assert.ok(instruction.trim(),step.key)
      if(step.key!=='meditation'){
        const [name,en,la]=prayers[step.key]
        assert.ok(name.trim() && en.trim() && la.trim())
      }
      return position
    })
    const at=(...keys)=>positions.filter((_,i)=>keys.includes(steps[i].key))
    assert.equal(steps.length,fatima?80:75)
    assert.deepEqual(at('father','hail'),Array.from({length:59},(_,i)=>i+1))
    assert.deepEqual(at('father'),[1,5,16,27,38,49])
    assert.deepEqual(at('meditation'),[5,16,27,38,49])
    assert.deepEqual(at('glory'),[4,15,26,37,48,59])
    assert.deepEqual(at('fatima'),fatima?[15,26,37,48,59]:[])
    assert.deepEqual(at('cross','creed'),[0,0,0])
    assert.deepEqual(at('queen','collect'),[60,60])
  }
})

import { large, positions, stepForPosition } from '../src/rosaryModel.js'
import * as THREE from '../src/vendor/three.module.min.js'
import { crucifix } from '../src/crucifix.js'

test('every 3D bead, the crucifix and medal lead to the correct prayer',()=>{
  assert.equal(positions.length,61)
  for(const fatima of [false,true]){
    const steps=sequence(fatima)
    for(let n=0;n<positions.length;n++){
      const j=stepForPosition(steps,n)
      assert.equal(rosaryGuide(steps[j],j)[0],n)
      assert.equal(steps[j].key,n===0?'cross':n===60?'queen':n===1?'father':large.includes(n)?'meditation':'hail')
    }
  }
  const metals=[1,2,3].map(()=>new THREE.MeshBasicMaterial())
  const pendant=crucifix(THREE,...metals)
  const size=new THREE.Box3().setFromObject(pendant).getSize(new THREE.Vector3())
  assert.ok(Math.abs(size.y-1.5)<.01&&size.x>.9&&size.z>.05)
  for(const mesh of pendant.children){
    assert.ok(mesh.geometry.attributes.position.array.every(Number.isFinite))
    assert.ok(mesh.geometry.attributes.normal.array.every(Number.isFinite))
  }
})
