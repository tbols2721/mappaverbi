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

test('native preference is acknowledged only after a bounded private write and exact read-back',async()=>{
  const {nativeInterfaceStore}=await import('../src/interface.js')
  const memory=new Map([[key,'untouched schema 1']]), storage={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)}
  let content=null, fail=false, readbackMismatch=false, reads=0
  const calls=[]
  const files={
    async stat(args){calls.push(['stat',args]);if(content===null)throw Error('not found');return {type:'file',size:Buffer.byteLength(content)}},
    async readFile(args){calls.push(['read',args]);reads++;return {data:readbackMismatch?'invalid':content}},
    async writeFile(args){calls.push(['write',args]);if(fail)throw Error('write failed');content=args.data}
  }
  const native=nativeInterfaceStore(files,'LIBRARY_NO_CLOUD','utf8',storage)
  assert.equal(await native.read(),'classic')
  assert.equal(await native.save('emerald'),true)
  assert.equal(await native.read(),'emerald')
  assert.equal(memory.get(interfaceKey),'emerald')
  assert.equal(memory.get(key),'untouched schema 1')
  // Fresh store represents a relaunched native app without any WebView cache.
  const empty={getItem:()=>null,setItem:()=>{}}
  const relaunched=nativeInterfaceStore(files,'LIBRARY_NO_CLOUD','utf8',empty)
  assert.equal(await relaunched.read(),'emerald')
  assert.deepEqual(await Promise.all([native.save('crimson'),native.save('classic')]),[true,true])
  assert.equal(await relaunched.read(),'classic')
  fail=true
  assert.equal(await native.save('emerald'),false)
  assert.equal(await relaunched.read(),'classic')
  fail=false
  assert.equal(await native.save('__proto__'),false)
  readbackMismatch=true
  assert.equal(await native.save('crimson'),false)
  assert.equal(memory.get(interfaceKey),'classic')
  assert.equal(await native.read(),'classic')
  readbackMismatch=false
  content='x'.repeat(1000000)
  const before=reads
  assert.equal(await native.read(),'classic')
  assert.equal(reads,before,'oversized files must not be read')
  content='invalid'
  assert.equal(await native.read(),'classic')
  memory.set(interfaceKey,'crimson')
  content=null
  assert.equal(await native.read(),'crimson','pre-existing localStorage is a migration fallback')
  for(const [,args] of calls){
    assert.equal(args.path,'mappaverbi-interface-v1.txt')
    assert.equal(args.directory,'LIBRARY_NO_CLOUD')
  }
})
