import assert from 'node:assert/strict'
import test from 'node:test'
import {dispatchWebViewTouch} from './webview-touch.mjs'
const observed={x:27,y:456.03125,width:85.890625,height:48,visualTop:0,visualLeft:0,visualHeight:568,visualWidth:320,scale:1,dpr:1,hit:true}
test('exact observed CSS coordinates dispatch a single paired touch',async()=>{
  const calls=[]
  const point=await dispatchWebViewTouch({send:async (...args)=>calls.push(args)},observed)
  assert.deepEqual(point,{x:69.9453125,y:480.03125})
  assert.deepEqual(calls,[['Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]}],['Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]}]])
})
test('invalid geometry fails without any input',async()=>{
  for(const change of [{hit:false},{scale:2},{visualTop:5},{visualLeft:1},{x:-1},{y:540},{width:47},{height:47},{dpr:0},{dpr:NaN},{x:Infinity}]){
    let calls=0
    await assert.rejects(dispatchWebViewTouch({send:async()=>{calls++}},{...observed,...change}))
    assert.equal(calls,0)
  }
})
test('protocol errors fail closed without a retry or DOM fallback',async()=>{
  for(const failAt of [1,2]){
    let calls=0
    await assert.rejects(dispatchWebViewTouch({send:async()=>{if(++calls===failAt)throw Error('synthetic CDP failure')}},observed),/synthetic CDP failure/)
    assert.equal(calls,failAt)
  }
})
