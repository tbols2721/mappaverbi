import test from 'node:test'
import assert from 'node:assert/strict'
import {createNativeReadingQueue} from '../src/nativeReadingQueue.js'
const verse=(n)=>({id:'Ps.24.'+n,ci:24,drc:'Verse '+n,vul:'Latin '+n})
const rows=[verse(1),verse(2),verse(3)]
const delay=()=>{let resolve;const promise=new Promise(r=>resolve=r);return {promise,resolve}}
function fixture(){
 const calls=[],listeners=new Set(),states=[],errors=[],advances=[]
 const a={awaitVoice:null,awaitSpeak:null,available:async language=>{calls.push(['available',language]);return a.awaitVoice?await a.awaitVoice.promise:{available:true}},addListener:async(name,cb)=>{assert.equal(name,'speechState');listeners.add(cb);return{remove:()=>listeners.delete(cb)}},speak:async p=>{calls.push(['speak',p]);return a.awaitSpeak?await a.awaitSpeak.promise:{accepted:true}},stop:async p=>{calls.push(['stop',p.requestId])}}
 const q=createNativeReadingQueue(a,{onState:v=>states.push(v),onError:e=>errors.push(e),onAdvance:(v,e)=>advances.push([v.id,e])})
 const emit=(id,state='end')=>{for(const cb of [...listeners])cb({requestId:id,state})}
 const start=(scope='chapter',edition='drc',language='en')=>q.start({scope,edition,language,first:rows[0],next:r=>scope==='verse'?null:rows[rows.indexOf(r)+1]})
 const speaks=()=>calls.filter(x=>x[0]==='speak').map(x=>x[1])
 return {a,q,calls,listeners,states,errors,advances,emit,start,speaks}
}
test('chapter exact ordering, unique IDs, no selection changes, terminal cleanup',async()=>{
 const f=fixture();await f.start();await f.q.settled()
 for(let i=0;i<3;i++){assert.equal(f.speaks().length,i+1);assert.equal(f.speaks()[i].text,rows[i].drc);f.emit(f.speaks()[i].requestId);await f.q.settled()}
 assert.equal(new Set(f.speaks().map(x=>x.requestId)).size,3);assert.deepEqual(f.advances,[]);assert.equal(f.q.active(),null);assert.equal(f.listeners.size,0)
})
test('single verse, exact Latin, error/cancel never advance; legacy reader advances',async()=>{
 const f=fixture();await f.start('verse','vul','la');await f.q.settled();assert.equal(f.speaks()[0].language,'la');assert.equal(f.speaks()[0].text,'Latin 1')
 f.emit(f.speaks()[0].requestId);await f.q.settled();assert.equal(f.speaks().length,1)
 await f.start('reader');await f.q.settled();f.emit(f.speaks().at(-1).requestId);await f.q.settled();assert.deepEqual(f.advances,[['Ps.24.2','drc']]);f.emit(f.speaks().at(-1).requestId,'cancelled');await f.q.settled();assert.equal(f.q.active(),null)
 await f.start();await f.q.settled();f.emit(f.speaks().at(-1).requestId,'error');await f.q.settled();assert.deepEqual(f.errors,['en'])
})
test('stop pending availability invalidates without speaking; unavailable explicit',async()=>{
 const f=fixture();f.a.awaitVoice=delay();f.start();await Promise.resolve();const stopped=f.q.stop();f.a.awaitVoice.resolve({available:true});await stopped;await f.q.settled();assert.equal(f.speaks().length,0);assert.equal(f.listeners.size,0);assert.deepEqual(f.errors,[])
 f.a.awaitVoice=delay();f.start('chapter','vul','la');f.a.awaitVoice.resolve({available:false});await f.q.settled();assert.deepEqual(f.errors,['la']);assert.equal(f.speaks().length,0)
})
test('navigation cancels in-flight acceptance; old IDs cannot advance replacement',async()=>{
 const f=fixture();f.a.awaitSpeak=delay();f.start();while(!f.speaks().length)await Promise.resolve()
 const old=f.speaks()[0].requestId;f.q.stop();f.start('verse','vul','la');f.a.awaitSpeak.resolve({accepted:true});f.a.awaitSpeak=null;await f.q.settled();assert.equal(f.speaks().length,2)
 assert.ok(f.calls.some(x=>x[0]==='stop'&&x[1]===old));f.emit(old);await f.q.settled();assert.equal(f.speaks().length,2);assert.equal(f.q.active().edition,'vul');f.emit(f.speaks()[1].requestId);await f.q.settled();assert.equal(f.q.active(),null)
})

test('listener registration after cancellation is removed before new speech',async()=>{
 const f=fixture(),gate=delay(),original=f.a.addListener
 f.a.addListener=async(...args)=>{await gate.promise;return original(...args)}
 f.start();await Promise.resolve();await Promise.resolve();await f.q.stop();gate.resolve();await f.q.settled()
 assert.equal(f.listeners.size,0);assert.equal(f.speaks().length,0);assert.equal(f.q.active(),null)
})
test('terminal event arriving before acceptance queues exactly one next request',async()=>{
 const f=fixture(),gate=delay();f.a.awaitSpeak=gate;f.start();while(!f.speaks().length)await Promise.resolve()
 const first=f.speaks()[0].requestId;f.emit(first);f.emit(first);f.a.awaitSpeak=null;gate.resolve({accepted:true});await f.q.settled()
 assert.equal(f.speaks().length,2);assert.equal(f.speaks()[1].text,rows[1].drc)
 await f.q.stop();await f.q.settled();f.emit(first);assert.equal(f.speaks().length,2)
})
