import assert from 'node:assert/strict'
import {test} from 'node:test'
import {loadCorpus} from '../cli/reader.mjs'
import {baptistVerses} from '../src/johnBaptistAtlas.js'
import {baptistEditionSelection} from '../src/baptistEditionSelection.js'
const db=loadCorpus(),cat=['drc','vul','cpdv'],modern=['kjv','web']
function selection(event,id,from,to,filter=()=>true){return baptistEditionSelection(baptistVerses(db,from,event).find(r=>r.verseId===id),from,to,baptistVerses(db,to,event).filter(filter))}
test('Native Mark 9 offsets, Luke 9 named clause and John 10 split are explicit in both directions',()=>{
  for(const c of cat)for(const m of modern){
    for(let i=10;i<=12;i++){
      assert.equal(selection('elijah-allusion','Mark.9.'+i,c,m).verseId,'Mark.9.'+(i+1))
      assert.equal(selection('elijah-allusion','Mark.9.'+(i+1),m,c).verseId,'Mark.9.'+i)
    }
    const a=selection('death','Luke.9.7',m,c,r=>r.category==='named'),b=selection('death','Luke.9.8',c,m,r=>r.category==='named')
    assert.equal(a.verseId,'Luke.9.8');assert.equal(b.verseId,'Luke.9.7');assert.match(a.notice,/not an exact one-to-one/)
    const merged=selection('return-beyond-jordan','John.10.42',c,m,r=>r.category==='named');assert.equal(merged.verseId,'John.10.41');assert.match(merged.notice,/divide/)
    assert.equal(selection('return-beyond-jordan','John.10.41',m,c,r=>r.category==='named').verseId,'John.10.41')
  }
})
test('Changed name wording and filtered or missing matches never fall back to first verse',()=>{
  for(const [event,id,from,to] of [['death','Mark.6.27','web','kjv'],['baptism-jesus','John.1.29','kjv','web']]){
    const absent=selection(event,id,from,to,r=>r.category==='named')
    assert.equal(absent.verseId,'');assert.match(absent.notice,/no substitute/)
    const present=selection(event,id,from,to)
    assert.equal(present.verseId,id);assert.match(present.notice,/evidence label differs/)
  }
  assert.equal(baptistEditionSelection({verseId:'Luke.9.7',eventId:'death'},'kjv','drc',[]).verseId,'')
})
