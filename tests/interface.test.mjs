import { test } from 'node:test'
import assert from 'node:assert/strict'
import { interfaceKey, readInterface, writeInterface, validInterface } from '../src/interface.js'
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { buildIndex, parts } from '../src/scripture.js'
import { defaults, key, restore } from '../src/storage.js'

const db=buildIndex(Array.from({length:parts},(_,i)=>JSON.parse(gunzipSync(readFileSync('public/text/'+i+'.gz')))).flat())

test('interface preferences are isolated from schema-1 study data',()=>{
  const legacy={...defaults,id:'John.3.16',lang:'drc',saved:[{id:'Num.21.9',lang:'drc'}],notes:{'John.3.16':{lang:'drc',text:'Synthetic annotation.',at:123}},completed:[1144],paths:{food:{step:2,done:false}}}
  const serialized=JSON.stringify(legacy), map=new Map([[key,serialized]])
  const storage={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)}
  assert.equal(readInterface(storage),'classic')
  for(const mode of ['emerald','crimson','classic']){
    writeInterface(mode,storage)
    assert.equal(readInterface(storage),mode)
    assert.equal(map.get(key),serialized)
    assert.deepEqual(restore(map.get(key),db),legacy)
  }
  // This was the chapter position in the pre-interface release, not a guessed new index.
  assert.equal(db.chapters[1144].label,'John 3')
  assert.equal(db.get('John.3.16').ci,1144)
  map.set(interfaceKey,'unknown')
  assert.equal(readInterface(storage),'classic')
  assert.equal(validInterface('__proto__'),'classic')
  const blocked={getItem(){throw Error('blocked')},setItem(){throw Error('blocked')}}
  assert.equal(readInterface(blocked),'classic')
  assert.doesNotThrow(()=>writeInterface('emerald',blocked))
})
