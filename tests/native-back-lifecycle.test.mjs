import test from 'node:test'
import assert from 'node:assert/strict'
import {registerAndroidBack} from '../src/mobile.js'
import {amendOriginPanel} from '../src/panelView.js'

const tick=()=>new Promise(resolve=>setImmediate(resolve))
function deferred(){
  let resolve,reject
  const promise=new Promise((yes,no)=>{resolve=yes;reject=no})
  return {promise,resolve,reject}
}
function fakeApp(){
  const pending=[],active=new Set()
  let adds=0,removes=0,minimizes=0
  const App={
    addListener(event,callback){
      assert.equal(event,'backButton')
      adds++
      const d=deferred()
      pending.push({callback,finish(){
        active.add(callback)
        d.resolve({remove(){removes++;active.delete(callback);return Promise.resolve()}})
      },reject:d.reject})
      return d.promise
    },
    minimizeApp(){minimizes++;return Promise.resolve()}
  }
  return {App,pending,emit(){for(const callback of active)callback()},active,
    get adds(){return adds},get removes(){return removes},get minimizes(){return minimizes}}
}

test('one native listener survives nested panel changes and reads latest committed state each event',async()=>{
  const f=fakeApp()
  let stack=['atlas','study'],seen=[]
  const snapshot=()=>({atRoot:stack.length===0,back(){seen.push(stack.at(-1));stack=stack.slice(0,-1)}})
  let state=snapshot()
  const cleanup=registerAndroidBack(()=>Promise.resolve({App:f.App}),()=>state)
  await tick()
  assert.equal(f.adds,1)
  f.pending.shift().finish()
  await tick()
  f.emit()
  assert.deepEqual(seen,['study'])
  assert.deepEqual(stack,['atlas'])
  // Commit the restored panel while the same listener remains registered.
  state=snapshot()
  f.emit()
  assert.deepEqual(seen,['study','atlas'])
  assert.deepEqual(stack,[])
  assert.equal(f.adds,1)
  assert.equal(f.removes,0)
  // Now the current committed reader is at root. A prior panel callback
  // must not be used, and only this event minimizes the application.
  state=snapshot()
  f.emit()
  assert.equal(f.minimizes,1)
  assert.deepEqual(seen,['study','atlas'])
  cleanup();cleanup();await tick()
  assert.equal(f.removes,1)
  f.emit()
  assert.equal(f.minimizes,1)
})

test('a panel change while bridge registration is pending uses latest state, not mount state',async()=>{
  const f=fakeApp()
  let seen=[]
  let state={atRoot:true,back(){seen.push('stale')}}
  const cleanup=registerAndroidBack(()=>Promise.resolve({App:f.App}),()=>state)
  await tick()
  state={atRoot:false,back(){seen.push('latest')}}
  f.pending.shift().finish()
  await tick()
  f.emit()
  assert.deepEqual(seen,['latest'])
  assert.equal(f.minimizes,0)
  assert.equal(f.adds,1)
  cleanup()
})

test('unmount before import resolution creates no listener; late registration is removed and inert',async()=>{
  const f=fakeApp(),load=deferred()
  let pressed=0
  const state=()=>({atRoot:false,back(){pressed++}})
  const dispose=registerAndroidBack(()=>load.promise,state)
  await tick();dispose()
  load.resolve({App:f.App});await tick()
  assert.equal(f.adds,0)
  const disposeLater=registerAndroidBack(()=>Promise.resolve({App:f.App}),state)
  await tick()
  const late=f.pending.shift()
  disposeLater()
  late.callback() // even a late bridge event is inert
  late.finish()
  await tick()
  assert.equal(f.removes,1)
  assert.equal(f.active.size,0)
  assert.equal(pressed,0)
  disposeLater()
  assert.equal(f.removes,1)
})

test('native bridge initialization or registration failure is contained',async()=>{
  const f=fakeApp()
  const loadError=registerAndroidBack(()=>Promise.reject(new Error('synthetic import failure')),()=>({atRoot:true,back(){}}))
  await tick();loadError()
  assert.equal(f.adds,0)
  const registrationError=registerAndroidBack(()=>Promise.resolve({App:f.App}),()=>({atRoot:true,back(){}}))
  await tick();f.pending.shift().reject(new Error('synthetic registration failure'));await tick()
  registrationError()
  assert.equal(f.active.size,0)
  assert.equal(f.minimizes,0)
})

test('delayed panel amendments cannot resurrect a dismissed panel or overwrite its restored parent',()=>{
  const parent={name:'atlas',_viewId:1,place:'Sinai'}
  const child={name:'study',_viewId:2,view:'setting'}
  const nested=[parent,child]
  const updated=amendOriginPanel(nested,2,{view:'connections'})
  assert.deepEqual(updated,[parent,{...child,view:'connections'}])
  assert.equal(updated[0],parent)
  const restored=[parent]
  const empty=[]
  // In the old unguarded expression, both cases would alter the stack:
  // [...old.slice(0,-1), {...old.at(-1), ...patch}].
  assert.equal(amendOriginPanel(restored,2,{studyDisclosures:{stale:true}}),restored)
  assert.equal(amendOriginPanel(empty,2,{studyDisclosures:{stale:true}}),empty)
  assert.equal(amendOriginPanel(restored,undefined,{view:'unexpected'}),restored)
  assert.deepEqual(amendOriginPanel(restored,1,{place:'Jerusalem'}),[{...parent,place:'Jerusalem'}])
  assert.equal(amendOriginPanel(restored,1,{_viewId:99})[0]._viewId,1)
})
