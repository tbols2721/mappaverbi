import {test} from 'node:test'
import assert from 'node:assert/strict'
import {db,library,coverage} from '../scripts/coverage.mjs'
import {guides} from '../src/verseGuides.js'
import {units} from '../src/series.js'
import {chapters,chapterGuide} from '../src/chapterStudy.js'
import {coordinates,notesAt,nearestNotes,parseSpan,passage} from '../src/verseStudy.js'
import {versions} from '../src/scripture.js'
import {addressFor,inPage} from '../src/routes.js'

test('passage links keep the selected verse, boundaries, edition and view',()=>{
  const span=parseSpan(db,'John 3:14–21','drc')
  assert.equal(span.label,'John 3:14–21')
  for(const input of ['jn3:14 - 21','John 3:14—21','John.3.14-21'])
    assert.deepEqual(parseSpan(db,input,'drc'),span)
  for(const bad of ['John 3:20-2','John 3:0-5','John 3:10-9999','John 3:14-4:1','John 3:11-11','John 3:7'])
    assert.equal(parseSpan(db,bad,'drc'),undefined)
  assert.equal(parseSpan(db,'2 Maccabees 12:38-46','web').edition,'drc')
  const p={name:'study',verse:'John.3.16',edition:'drc',view:'guide',from:14,to:21}
  const hash=addressFor([p])
  assert.equal(hash,'#study/John.3.16/drc/guide/14-21')
  assert.deepEqual(inPage(db,hash),p)
  assert.equal(inPage(db,'#study/John.3.16/drc/context/1-3').from,undefined)
  const result=passage(db,db.get(p.verse),p.edition,p.from,p.to)
  assert.equal(result.lines.length,8)
  assert.equal(result.lines[2].id,p.verse)
  assert.equal(result.label,span.label)
  assert.equal(passage(db,db.get('John.3.22'),'drc',14,21).range,false)
})
test('all five editions have a usable study for every selectable verse',()=>{
  for(const edition of Object.keys(versions)){
    const count=coverage(edition)
    assert.equal(count.chapter,0,edition)
    assert.equal(count.nearby,0,edition)
    assert.equal(count.any,count.verses,edition)
    for(const row of db.rows)if(row[edition]){
      const point=coordinates(db,row,edition)
      const notes=notesAt(library[row.b],point)
      assert.ok(guides[point.traditional?.id]||notes.challoner.length||notes.haydock.length||notes.phrases.length,row.id)
      assert.ok(notes.summary?.length,row.id+' '+edition)
      assert.ok(passage(db,row,edition).lines.includes(row),row.id)
      if(notes.haydock.length||notes.challoner.length)assert.ok(point.traditional)
      if(notes.phrases.length)assert.ok(point.modern)
    }
  }
})
test('the Catholic commentary and translation excerpts have valid anchors and references',()=>{
  let links=0,heads=0
  for(const [b,vol] of library.entries()){
    assert.equal(vol.heads.length,db.books[b].chapters.length)
    heads+=vol.heads.length
    for(const [ref,[notes,ids]] of Object.entries(vol.hist)){
      const id=vol.code+'.'+ref
      assert.ok(db.get(id)?.drc,id)
      assert.ok(notes.every(n=>n.length&&!n.includes('\\')),id)
      for(const target of ids){
        assert.ok(db.get(target)?.drc&&target!==id,target)
        links++
      }
    }
    for(const [c,chapter] of Object.entries(vol.ling))for(const [n,phrases] of Object.entries(chapter)){
      const id=[vol.code,c,Number(n)||1].join('.')
      assert.ok(db.get(id)?.kjv,id)
      for(const [,body,key] of phrases)assert.ok(key&&body.length>0&&!body.includes('rc://'),id)
    }
  }
  assert.equal(heads,1334)
  assert.equal(links,18813)
  assert.equal(coverage('drc').haydock,20944)
  assert.equal(coverage('drc').challoner,1765)
})
test('editorial guides give a reason for the second text and credit their source',()=>{
  assert.ok(Object.keys(guides).length>=4639)
  for(const [id,note] of Object.entries(guides)){
    const [explain,ref,reason,label,url]=note
    assert.ok(note.length===5&&explain.length>40&&reason.length>=15&&label.length>0,id)
    assert.ok(db.get(id)?.drc&&db.get(ref)?.drc&&id!==ref,id+' '+ref)
    assert.equal(new URL(url).protocol,'https:',id)
  }
  assert.equal(Object.keys(chapters).length,147)
  for(const [key,[text,label,url]] of Object.entries(chapters)){
    const row=db.get(key+'.1')
    assert.ok(row?.drc&&text.length>60&&label,key)
    assert.equal(new URL(url).protocol,'https:')
    assert.equal(chapterGuide(row).text,text)
  }
  for(const c of db.chapters){
    const x=chapterGuide(c.rows[0])
    if(x?.ref)assert.ok(db.get(x.ref)?.drc,x.ref)
  }
})
test('number changes do not attach the wrong verse to a study',()=>{
  for(const [drc,kjv] of [['John.6.54','John.6.53'],['Dan.3.91','Dan.3.24'],['Ps.22.2','Ps.23.2'],['Jonah.2.1','Jonah.1.17'],['Mark.9.1','Mark.9.2'],['Matt.17.26','Matt.17.27'],['Acts.7.59','Acts.7.60']]){
    assert.equal(coordinates(db,db.get(drc),'drc').modern.id,kjv)
    assert.equal(coordinates(db,db.get(kjv),'kjv').traditional.id,drc)
  }
  assert.equal(coordinates(db,db.get('Dan.3.25'),'drc').modern,undefined)
  assert.equal(coordinates(db,db.get('Esth.12.1'),'drc').modern,undefined)
  assert.match(db.get('Acts.2.21').drc,/it shall come/)
  assert.match(db.get('Acts.2.29').drc,/present day/)
})
test('nearby notes are identified by the verse they actually explain',()=>{
  const v=db.get('1Macc.1.5')
  const near=nearestNotes(db,library[v.b],coordinates(db,v,'drc'))
  assert.equal(near.row.id,'1Macc.1.4')
  assert.ok(near.notes.haydock.length||near.notes.challoner.length||near.notes.phrases.length)
})

test('all passage units refer to existing chapters',()=>{
  for(const [book,first,last,title,text,id] of units){
    assert.ok(title&&text.length>60&&first<=last&&db.get(id)?.drc,id)
    for(let chapter=first;chapter<=last;chapter++)assert.ok(db.get(book+'.'+chapter+'.1')?.drc,book+' '+chapter)
  }
})

test('split verses point to the same passage across the editions',()=>{
  for(const [modern,traditional] of [
   ['Exod.40.14','Exod.40.13'],['Exod.40.15','Exod.40.13'],['Josh.21.37','Josh.21.36'],['Josh.21.38','Josh.21.37'],
   ['Josh.21.39','Josh.21.37'],['Josh.21.45','Josh.21.43'],['1Chr.11.47','1Chr.11.46'],['Acts.14.7','Acts.14.6'],
   ['Acts.19.41','Acts.19.40'],['Ps.136.15','Ps.135.15'],['Ps.136.26','Ps.135.26']
  ])for(const edition of ['kjv','web'])assert.equal(coordinates(db,db.get(modern),edition).traditional.id,traditional)
  for(let i=17;i<=35;i++)assert.equal(coordinates(db,db.get('Sir.29.'+i),'vul').traditional.n,i-1)
  assert.equal(db.parallel(db.get('Sir.29.34'),'drc','vul').n,35)
  assert.equal(db.parallel(db.get('Ps.135.27'),'drc','vul').n,26)
})
test('verified transcript repairs are present in the Douay reader',()=>{
 for(const [key,phrase] of Object.entries({
 'Josh.19.7':'Ain and Remmon','Sir.4.3':'defer not to give','Sir.20.3':'executeth unjust judgment',
 'Sir.15.20':'knoweth all','Ezek.45.19':'and on the posts of the gate','Ezek.48.4':'side of the sea, one',
 '2Macc.3.38':'traitor to thy kingdom','2Macc.4.4':'Celesyria','2Macc.6.30':'when he was now'
 }))assert.ok(db.get(key).drc.includes(phrase),key)
})
