import test from 'node:test'
import assert from 'node:assert/strict'
import {exactParts} from '../src/dictionaryDisplay.js'
import {inPage,addressFor} from '../src/routes.js'

test('inline parts retain original text and fail closed for drift or invalid spans',()=>{
  const text='Hamor, son? Shechem.'
  const hit={entityId:'person-hamor-gen33-19',kind:'person',title:'Hamor',description:'Father',surface:'Hamor',start:0,end:5}
  const shechem={...hit,entityId:'person-shechem-gen33-19',title:'Shechem',surface:'Shechem',start:12,end:19}
  assert.equal(exactParts(text,[hit,shechem]).map(p=>p.text).join(''),text)
  for(const spans of [[{...hit,end:6}],[{...hit,kind:'place'}],[{...hit,entityId:'../x'}],[shechem,hit],[hit,hit],[{...hit,start:-1}],[{...hit,surface:'wrong'}],null])assert.equal(exactParts(text,spans),null)
})
test('dictionary routes use bounded identity IDs, preserve edition, and do not infer identities',()=>{
  const db={get:()=>null}
  for(const edition of ['drc','vul','cpdv','kjv','web']){
    const panel={name:'dictionary',entityId:'person-shechem-gen33-19',studyEdition:edition}
    assert.deepEqual(inPage(db,addressFor([panel],'Gen.33.19',edition)),panel)
  }
  assert.deepEqual(inPage(db,'#learn/dictionary/../../invalid'),{name:'dictionary'})
  assert.deepEqual(inPage(db,'#learn/dictionary/'+('person-'+('a'.repeat(100)))),{name:'dictionary'})
  assert.deepEqual(inPage(db,'#learn/dictionary/person-unknown-identity'),{name:'dictionary',entityId:'person-unknown-identity'})
})
