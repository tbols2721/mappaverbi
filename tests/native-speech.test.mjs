import test from 'node:test'
import assert from 'node:assert/strict'
import {validSpeechLanguage,validSpeechRequestId,validSpeechText,createNativeSpeech} from '../src/nativeSpeech.js'

test('language and bounded input contract rejects unsupported/wrong variants and raw controls',()=>{
 for(const l of ['en','en-US','en-GB','es','es-419','es-MX','la','la-VA'])assert.equal(validSpeechLanguage(l),true)
 for(const l of ['fr','lat','en_US','es-abc','EN','la\n','en-',''])assert.equal(validSpeechLanguage(l),false)
 for(const x of ['Dominus vobiscum.','Padre nuestro.','Line 1\nLine 2', '😀'.repeat(2000)])assert.equal(validSpeechText(x),true)
 for(const x of ['', ' \n', 'a'.repeat(4001), '😀'.repeat(2001), 'a\u0000b', 'a\u001bb', 42])assert.equal(validSpeechText(x),false)
 assert.equal(validSpeechRequestId('chapter_1-verse_3'),true)
 for(const x of ['','a'.repeat(81),'abc\n','a/b',null])assert.equal(validSpeechRequestId(x),false)
})
test('web never invokes native speech, and absent or invalid native responses fail explicitly',async()=>{
 const calls=[];const absent=createNativeSpeech({available:()=>{calls.push('available');throw Error('unexpected')},speak:()=>calls.push('speak'),stop:()=>calls.push('stop')},()=>false)
 assert.deepEqual(await absent.available('en'),{available:false,reason:'native_unavailable'})
 await assert.rejects(absent.speak({text:'Test',language:'en',requestId:'1'}),/native_unavailable/);await assert.rejects(absent.stop({requestId:'1'}),/native_unavailable/);assert.deepEqual(calls,[])
 const broken=createNativeSpeech({available:async()=>{throw Error('private error')},speak:async()=>({})},()=>true)
 assert.deepEqual(await broken.available('la'),{available:false,reason:'native_unavailable'})
 await assert.rejects(broken.speak({text:'Test',language:'en',requestId:'2'}),/speech_unavailable/)
})
test('native bridge preserves exact text, matching language and terminal request IDs, no fallback',async()=>{
 const calls=[];let receive;const events=[];const plugin={available:async o=>(calls.push(o),{available:o.language==='en',reason:'voice_unavailable'}),speak:async o=>(calls.push(o),{accepted:true}),stop:async o=>{calls.push(o)},addListener:async (name,cb)=>(assert.equal(name,'speechState'),receive=cb,{remove:async()=>{receive=null}})}
 const n=createNativeSpeech(plugin,()=>true)
 assert.deepEqual(await n.available('la'),{available:false,reason:'voice_unavailable'})
 assert.deepEqual(await n.available('en'),{available:true})
 assert.deepEqual(await n.available('xx'),{available:false,reason:'invalid_language'})
 const sub=await n.addListener('speechState',e=>events.push(e))
 const request={text:'Dominus vobiscum.',language:'la',requestId:'one'}
 assert.deepEqual(await n.speak(request),{accepted:true});assert.deepEqual(calls.at(-1),request)
 await n.stop({requestId:'one'});assert.deepEqual(calls.at(-1),{requestId:'one'})
 receive({requestId:'one',state:'end',text:'omit raw text'});receive({requestId:'two',state:'error',reason:'private raw error'})
 receive({requestId:'three',state:'cancelled'});receive({requestId:'!',state:'end'});receive({requestId:'valid',state:'start'})
 assert.deepEqual(events,[{requestId:'one',state:'end'},{requestId:'two',state:'error',reason:'speech_failed'},{requestId:'three',state:'cancelled'}]);await sub.remove();assert.equal(receive,null)
 await assert.rejects(n.speak({text:'hi',language:'fr',requestId:'r'}),/invalid_request/)
 await assert.rejects(n.stop({requestId:'!'}),/invalid_request/)
})
