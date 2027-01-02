import test from 'node:test'
import assert from 'node:assert/strict'
import {loadCorpus} from '../cli/reader.mjs'
import {versions} from '../src/scripture.js'
import {bookAvailable,bookLeaves,bookLeafBudget,leafIndex,exactBookVerse,validBookPositions} from '../src/bookReading.js'
import {defaults,restore} from '../src/storage.js'
import {inPage,addressFor} from '../src/routes.js'
const db=loadCorpus()
test('every edition-native book leaf partitions the exact corpus, no missing or duplicate verses',()=>{
  let count=0
  for(const book of db.books)for(const edition of Object.keys(versions)){
    const expected=book.chapters.flatMap(ch=>ch.rows).filter(row=>row[edition])
    const leaves=bookLeaves(book,edition)
    assert.deepEqual(leaves.flatMap(leaf=>leaf.rows),expected)
    assert.equal(bookAvailable(book,edition),expected.length>0)
    for(const leaf of leaves){
      assert.equal(leaf.rows[0].id,leaf.anchor)
      assert.ok(leaf.rows.length<=10&&leaf.rows.every(r=>r.c===leaf.chapter))
      const countWords=leaf.rows.reduce((n,r)=>n+r[edition].trim().split(/\s+/u).length,0)
      assert.ok(countWords<=210||leaf.rows.length===1)
      assert.equal(leafIndex(leaves,leaf.anchor),leaves.indexOf(leaf))
    }
    count+=expected.length
  }
  console.log('Exact edition verse instances partitioned:',count)
  assert.ok(count>130000)
})
test('long single verse remains intact, unavailable and unknown edition stay unavailable',()=>{
  const verse={id:'Long.1.1',c:1,drc:'word '.repeat(500)}
  const book={code:'Long',chapters:[{c:1,label:'Long 1',rows:[verse]}]}
  assert.deepEqual(bookLeaves(book,'drc')[0].rows,[verse])
  assert.deepEqual(bookLeaves(book,'web'),[])
  assert.deepEqual(bookLeaves(book,'__proto__'),[])
  const tob=db.books.find(b=>b.code==='Tob')
  assert.ok(bookAvailable(tob,'drc'));assert.equal(bookAvailable(tob,'kjv'),false)
  assert.equal(exactBookVerse(db,'Tob','kjv','Tob.1.1'),null)
  const jude=db.books.find(b=>b.code==='Jude'),pages=bookLeaves(jude,'web')
  assert.equal(pages.at(-1).rows.at(-1).ref,'Jude 1:25')
})
test('resume exact book/edition and route anchor, old backups accepted, malformed backup rejected',()=>{
  assert.deepEqual(restore(JSON.stringify(defaults),db).bookPositions,undefined)
  const legacy={...defaults};delete legacy.bookPositions
  assert.deepEqual(restore(JSON.stringify(legacy),db).bookPositions,undefined)
  const saved={'Ps/drc':'Ps.22.2','Ps/kjv':'Ps.23.1','Tob/cpdv':'Tob.1.1'}
  assert.deepEqual(restore(JSON.stringify({...defaults,bookPositions:saved}),db).bookPositions,saved)
  for(const bad of [{'Ps/kjv':'Tob.1.1'},{'Tob/kjv':'Tob.1.1'},{'Ps/kjv/extra':'Ps.23.1'},JSON.parse('{"__proto__":"Ps.23.1"}'),[]]){
    assert.equal(validBookPositions(db,bad),null)
    assert.throws(()=>restore(JSON.stringify({...defaults,bookPositions:bad}),db))
  }
  for(const bookAnchor of ['cover','intro','Ps.23.1']){
    const panel={name:'bookReader',bookCode:'Ps',bookEdition:'kjv',bookAnchor}
    assert.deepEqual(inPage(db,addressFor([panel],'Ps.22.2','drc')),panel)
  }
  assert.deepEqual(inPage(db,'#book/Ps/kjv/Tob.1.1'),{name:'bookReader',bookCode:'Ps',bookEdition:'kjv',bookAnchor:'cover'})
  assert.equal(inPage(db,'#book/__proto__/kjv/cover'),null)
})

test('Phone, landscape and large-font budgets conserve every exact edition row',()=>{
 for(const [w,h,font] of [[393,852,18.88],[320,640,18.88],[844,390,20],[320,640,38]]){
  const budget=bookLeafBudget(w,h,font)
  assert.ok(budget.maxWords<=210&&budget.maxVerses<=10)
  for(const book of db.books)for(const edition of Object.keys(versions)){
   const expected=book.chapters.flatMap(c=>c.rows).filter(r=>r[edition])
   const leaves=bookLeaves(book,edition,budget)
   assert.deepEqual(leaves.flatMap(p=>p.rows),expected)
   for(const page of leaves){
    assert.ok(page.rows.length<=budget.maxVerses)
    assert.ok(page.rows.length===1||page.rows.reduce((n,r)=>n+r[edition].trim().split(/\s+/u).length,0)<=budget.maxWords)
   }
  }
 }
 assert.ok(bookLeafBudget(320,640,38).maxWords<bookLeafBudget(393,852,18.88).maxWords)
})

test('Book motion is an optional validated appearance preference, independent of exact resume data',()=>{
 const saved={'Gen/cpdv':'Gen.34.7'}
 const legacy={...defaults,bookPositions:saved};delete legacy.bookAnimation
 assert.equal(restore(JSON.stringify(legacy),db).bookAnimation,'off')
 for(const bookAnimation of ['off','slide','turn']){
   const state=restore(JSON.stringify({...legacy,bookAnimation}),db)
   assert.equal(state.bookAnimation,bookAnimation);assert.deepEqual(state.bookPositions,saved)
 }
 for(const bookAnimation of ['auto','__proto__',{},null,1]){
   const state=restore(JSON.stringify({...legacy,bookAnimation}),db)
   assert.equal(state.bookAnimation,'off');assert.deepEqual(state.bookPositions,saved)
 }
})
