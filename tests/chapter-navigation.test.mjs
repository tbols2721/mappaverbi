import test from 'node:test'
import assert from 'node:assert/strict'
import {loadCorpus} from '../cli/reader.mjs'
import {adjacentChapterVerse,chapterSwipeDirection} from '../src/chapterNavigation.js'
const db=loadCorpus()
test('Adjacent chapters use only native edition rows, crossing book boundaries without fallback',()=>{
 for(const edition of ['drc','vul','cpdv','kjv','web']){
  const available=db.chapters.map(c=>c.rows.find(r=>r[edition])).filter(Boolean)
  for(let i=0;i<available.length;i++){
   assert.equal(adjacentChapterVerse(db,available[i],edition,-1),available[i-1]??null)
   assert.equal(adjacentChapterVerse(db,available[i],edition,1),available[i+1]??null)
  }
 }
 assert.equal(adjacentChapterVerse(db,db.get('John.11.57'),'drc',1),null)
 assert.equal(adjacentChapterVerse(db,db.get('Gen.1.1'),'drc',0),null)
})
test('Only a sufficiently horizontal gesture with bounded vertical excursion turns chapters',()=>{
 assert.equal(chapterSwipeDirection(120,4,7),1)
 assert.equal(chapterSwipeDirection(-120,-4,8),-1)
 for(const a of [[79,0,0],[100,60,60],[160,1,80],[80,48,48],[30,120,120],[Infinity,1,1],[100,0,-1]])assert.equal(chapterSwipeDirection(...a),0)
})
