import {test} from 'node:test'
import assert from 'node:assert/strict'
import {db,library,coverage} from '../scripts/coverage.mjs'
import {notesAt,coordinates} from '../src/verseStudy.js'
import {guides} from '../src/verseGuides.js'
import {versions} from '../src/scripture.js'
import {bookMaps,mapFor} from '../src/bibleMaps.js'
import {places,layers} from '../src/places.js'
import {courses,pathsFor,courseById} from '../src/guidedStudies.js'
import {catalog} from '../src/church.js'
import {profiles} from '../src/people/index.js'
import {addressFor,inPage} from '../src/routes.js'
import {defaults,restore} from '../src/storage.js'
import {parallelsFor} from '../src/parallel.js'

test('every reading opens its real Douay passage, source, map and follow-up',()=>{
  assert.equal(courses.length,8)
  assert.equal(courseById.size,courses.length)
  assert.equal(courses.flatMap(p=>p.steps).length,42)
  for(const p of courses){
    const [question,answers,right,why]=p.quiz
    assert.ok(question&&why&&answers[right]&&new Set(answers).size===3,p.id)
    assert.equal(new URL(p.source[1]).protocol,'https:')
    const [,name,args]=p.further
    if(name==='church')assert.ok(catalog[args.group].some(e=>e.id===args.subject))
    else if(name==='apostles')assert.ok(profiles.has(args.person))
    else if(name==='study')assert.ok(db.get(args.verse)?.[args.edition])
    else assert.ok(name==='lesson'&&args.index>=0&&args.index<6)
    for(const s of p.steps){
      const v=db.get(s.verse)
      assert.ok(v?.drc&&v.n>=s.from&&v.n<=s.to,s.verse)
      assert.ok(s.body.length>70&&s.title&&s.period&&s.context.length>48,s.verse)
      for(let i=s.from;i<=s.to;i++)assert.ok(db.chapters[v.ci].rows[i-1]?.drc,s.verse+' '+i)
      assert.ok(pathsFor(v).includes(p))
      assert.equal(new URL(s.source[1]).protocol,'https:')
      assert.ok(places[s.place]&&Object.values(layers).some(([,names])=>names.includes(s.place)),s.place)
    }
  }
  assert.equal(pathsFor(db.get('Deut.14.12'))[0].id,'food')
})
test('study map locations refer to actual passages and have an atlas entry',()=>{
  assert.equal(bookMaps.length,13)
  for(const [keys,title,sites] of bookMaps){
    assert.ok(sites.length>1&&new Set(sites.map(x=>x[0])).size===sites.length,title)
    for(const [place,id,body] of sites){
      assert.ok(places[place]&&db.get(id)?.drc&&body.length>25,place)
      assert.ok(Object.values(layers).some(([,list])=>list.includes(place)),place)
    }
    for(const key of keys.split(' ')){
      const [code,c]=key.split('.')
      const chapters=db.books.find(b=>b.code===code).chapters
      assert.ok(chapters.some(ch=>(!c||ch.c===Number(c))&&mapFor(ch.rows[0])?.title===title),key)
    }
  }
})
test('links preserve each reading, review and directory, including return from a note',()=>{
  for(const {id,steps} of courses)for(let i=0;i<=steps.length;i++){
    const panel={name:'paths',course:id,step:i}
    const hash=addressFor([panel,{name:'note'}])
    assert.equal(hash,'#learn/'+id+'/'+(i+1))
    assert.deepEqual(inPage(db,hash),panel)
  }
  for(const hash of ['#learn','#learn/constructor','#learn/bad/8'])
    assert.deepEqual(inPage(db,hash),{name:'paths'})
  for(const tail of ['0','999999','-1','NaN','1.5'])assert.equal(inPage(db,'#learn/leo/'+tail).step,0)
})
test('reading progress survives backup, older backups and invalid entries are handled',()=>{
  const saved={...defaults,paths:{food:{step:4,done:false},leo:{step:5,done:true}}}
  assert.deepEqual(restore(JSON.stringify(saved),db),saved)
  assert.deepEqual(restore(JSON.stringify({...saved,paths:undefined}),db).paths,{})
  for(let [step,done] of [[-1,false],[8,true],[1.5,true],[3,1]]){
    assert.throws(()=>restore(JSON.stringify({...defaults,paths:{food:{step,done}}}),db))
  }
})
test('simultaneous comparison preserves words and avoids inventing missing text',()=>{
  for(const edition of Object.keys(versions)){
    for(const row of db.rows)if(row[edition]){
      const list=parallelsFor(db,row,edition)
      assert.equal(list[0].verse,row)
      assert.equal(list[0].lang,edition)
      assert.equal(new Set(list.map(x=>x.lang)).size,5)
      for(const x of list)if(x.verse)assert.ok(x.verse[x.lang],row.id+' '+edition+' '+x.lang)
    }
    for(const ref of ['Deut.14.12','John.6.55','Ps.22.2','Matt.16.18']){
      for(const {tokens,lang,verse} of parallelsFor(db,db.get(ref),edition,true)){
        if(tokens)assert.equal(tokens.map(t=>t.text).join(''),verse[lang])
      }
    }
  }
  const missing=id=>parallelsFor(db,db.get(id),'drc').filter(x=>!x.verse).map(x=>x.lang)
  for(const id of ['2Macc.12.46','Dan.3.47','Esth.13.12'])assert.deepEqual(missing(id),['kjv','web'])
})
test('DRC corrections distinguish displaced verses and repair mistranscribed words',()=>{
  const check=(id,re)=>assert.match(db.get(id).drc,re,id)
  check('Bar.6.7',/cannot speak/)
  check('Bar.6.37',/widow/)
  check('1Kgs.17.11',/morsel of bread/)
  check('1Kgs.17.19',/Give me thy son/)
  check('Prov.30.19',/way of a ship/)
  check('Prov.30.29',/three things/)
  check('Esth.13.12',/pride and contempt/)
  check('Wis.11.23',/upon the earth/)
  check('Wis.18.21',/haste to pray/)
  check('Dan.3.47',/nine and forty cubits/)
  check('Dan.13.6',/all that had any/)
  const v=db.get('1Kgs.17.11')
  assert.match(notesAt(library[v.b],coordinates(db,v,'drc')).summary,/widow’s son|widow's son/)
})
test('the new books have direct study material throughout the DRC',()=>{
  for(const code of ['Deut','Jdt','Esth','Wis','Tob','Job','Bar','Dan']){
    const book=db.books.find(b=>b.code===code)
    for(const ch of book.chapters)for(const row of ch.rows)if(row.drc&&!guides[row.id]){
      const n=notesAt(library[row.b],coordinates(db,row,'drc'))
      assert.ok(n.challoner.length||n.haydock.length||n.phrases.length,row.id)
    }
  }
  for(const [code,c] of [['Deut',14],['Lev',11],['1Kgs',17]])for(const v of db.books.find(b=>b.code===code).chapters[c-1].rows)if(v.drc)assert.ok(guides[v.id],v.id)
  assert.ok(coverage('drc').editorial>=1800)
})
