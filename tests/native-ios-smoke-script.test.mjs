import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const swift=readFileSync(new URL('../ios/App/App/LocalSpeechPlugin.swift',import.meta.url),'utf8')
const script=swift.match(/private static let speechSmokeScript = #"""([\s\S]+?)"""#/)[1]
const wait=async(test,ms=3000)=>{
 const end=Date.now()+ms
 while(Date.now()<end){if(test())return;await new Promise(r=>setTimeout(r,15))}
 throw Error('mock smoke timeout')
}
function harness({voice=true,violation=false,failAt=null}={}){
 const events=[],requests=[];let listener=null,active=true,resumePoll=0
 const p={
  async available({language}){if(language==='zz')return{available:false,reason:'invalid_language'};if(!active)return{available:false,reason:'inactive'};if(failAt==='resume-availability'&&events.some(x=>x.id==='ci-background'))return{available:false,reason:'voice_unavailable'};if(resumePoll>0){resumePoll--;return{available:false,reason:'inactive'}};return voice?{available:true}:{available:false,reason:'voice_unavailable'}},
  async speak(request){requests.push(request);if(!voice){const e=Error();e.code='voice_unavailable';throw e}if(request.requestId==='ci-resumed'&&failAt==='resumed-accept'){const e=Error('private native details must not escape');e.code='inactive';throw e}if(['ci-one','ci-resumed'].includes(request.requestId))emit(request.requestId,request.requestId==='ci-resumed'&&failAt==='resumed-end'?'error':'end');if(request.requestId==='ci-resumed'&&failAt==='event-count')emit('unexpected-extra','end');if(violation&&request.requestId==='ci-one')emit(request.requestId,'cancelled');return{accepted:true}},
  async stop({requestId}){emit(requestId,'cancelled')},
  async addListener(name,fn){assert.equal(name,'speechState');listener=fn;return{async remove(){listener=null}}}
 }
 function emit(id,state){events.push({id,state});listener?.({requestId:id,state})}
 const window={Capacitor:{isNativePlatform:()=>true,isPluginAvailable:name=>name==='LocalSpeech',Plugins:{LocalSpeech:p}}}
 return {window,requests,events,run:()=>vm.runInNewContext(script,{window,setTimeout,Date,Promise,Array}),background(){active=false;emit('ci-background',failAt==='background-cancel'?'end':'cancelled')},resume(){active=true;resumePoll=1}}
}
test('smoke cannot start without local native registration',()=>{
 const window={Capacitor:{isNativePlatform:()=>true,isPluginAvailable:()=>false}}
 assert.equal(vm.runInNewContext(script,{window}),'waiting-for-bridge')
 assert.equal(window.__mappaCISpeechState,undefined)
})
test('smoke verifies actual no-voice rejection and never substitutes another locale',async()=>{
 const h=harness({voice:false});assert.equal(h.run(),'started')
 await wait(()=>h.window.__mappaCISpeechState==='pass-no-voice')
 assert.equal(h.requests.length,1);assert.equal(h.requests[0].language,'en');assert.equal(h.requests[0].requestId,'ci-unavailable')
 assert.match(h.requests[0].text,/^He hath set me/)
})
test('simulated exact end, stop, background and resume contract',async()=>{
 const h=harness();assert.equal(h.run(),'started')
 await wait(()=>h.window.__mappaCISpeechState==='background-requested')
 h.background();await new Promise(r=>setTimeout(r,200));h.resume()
 await wait(()=>h.window.__mappaCISpeechState==='pass-voice-lifecycle')
 assert.deepEqual(h.requests.map(x=>x.requestId),['ci-one','ci-stop','ci-background','ci-resumed'])
 assert.equal(h.requests.every(x=>x.language==='en'&&x.text.length<=4000),true)
 assert.deepEqual(h.events.map(x=>x.state),['end','cancelled','cancelled','end'])
})
test('duplicate terminal event fails smoke, never incorrectly passes',async()=>{
 const h=harness({violation:true});assert.equal(h.run(),'started')
 await wait(()=>h.window.__mappaCISpeechState==='failed-initial-end-duplicate')
})

test('post-background failures retain exact assertions and disclose only a fixed phase/reason',async()=>{
 for(const [failAt,expected] of [
  ['background-cancel','failed-background-cancel-wrong-state'],
  ['resume-availability','failed-resume-availability-voice-unavailable'],
  ['resumed-accept','failed-resumed-accept-inactive'],
  ['resumed-end','failed-resumed-end-wrong-state'],
  ['event-count','failed-event-count-assertion']
 ]){
  const h=harness({failAt});assert.equal(h.run(),'started');await wait(()=>h.window.__mappaCISpeechState==='background-requested')
  h.background();h.resume();await wait(()=>h.window.__mappaCISpeechState===expected)
  assert.equal(h.window.__mappaCISpeechState,expected);assert.ok(expected.length<64)
 }
})
test('smoke hook is compiled only for Debug iOS simulator with explicit launch argument',()=>{
 assert.match(swift,/#if DEBUG && targetEnvironment\(simulator\)\s+if ProcessInfo\.processInfo\.arguments\.contains\("--mappa-ci-speech-smoke"\)/)
 assert.match(swift,/private static let speechSmokeScript = #"""/)
 assert.match(swift.trimEnd(),/#endif\s*}$/)
})
