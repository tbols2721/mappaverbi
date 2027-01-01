// Local Capacitor speech, never a network/browser fallback. The reading UI owns
// exact text selection, queue advancement and stale-request cancellation.
// Only bundled public Scripture/prayers belong on this bridge, never notes or user content.
import {Capacitor,registerPlugin} from '@capacitor/core'
const bridge=registerPlugin('LocalSpeech')
export const maxSpeechInput=4000 // UTF-16 units, also checked by both platforms
const languages=/^(?:en|es|la)(?:-(?:[A-Z]{2}|[0-9]{3}))?$(?![\s\S])/
const requests=/^[A-Za-z0-9_-]{1,80}$(?![\s\S])/
export function validSpeechLanguage(language){return typeof language==='string'&&languages.test(language)}
export function validSpeechRequestId(id){return typeof id==='string'&&requests.test(id)}
export function validSpeechText(text){return typeof text==='string'&&text.length<=maxSpeechInput&&text.trim().length>0&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(text)}
export function createNativeSpeech(plugin=bridge,isNative=()=>Capacitor.isNativePlatform()){
 const active=()=>isNative()===true
 const requireNative=()=>{if(!active())throw new Error('native_unavailable')}
 return Object.freeze({
  isNative:active,
  async available(language){if(!validSpeechLanguage(language))return{available:false,reason:'invalid_language'};if(!active())return{available:false,reason:'native_unavailable'};try{const v=await plugin.available({language});return v?.available===true?{available:true}:{available:false,reason:typeof v?.reason==='string'?v.reason:'voice_unavailable'}}catch{return{available:false,reason:'native_unavailable'}}},
  async speak({text,language,requestId}={}){requireNative();if(!validSpeechText(text)||!validSpeechLanguage(language)||!validSpeechRequestId(requestId))throw new Error('invalid_request');const v=await plugin.speak({text,language,requestId});if(v?.accepted!==true)throw new Error('speech_unavailable');return{accepted:true}},
  async stop({requestId}={}){requireNative();if(!validSpeechRequestId(requestId))throw new Error('invalid_request');await plugin.stop({requestId})},
  async addListener(name,callback){requireNative();if(name!=='speechState'||typeof callback!=='function')throw new Error('invalid_listener');return plugin.addListener(name,event=>{if(validSpeechRequestId(event?.requestId)&&['end','error','cancelled'].includes(event.state))callback({requestId:event.requestId,state:event.state,...(event.state==='error'?{reason:'speech_failed'}:{})})})}
 })
}
export const nativeSpeech=createNativeSpeech()
