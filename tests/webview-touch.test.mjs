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
  for(const change of [{hit:false},{scale:2},{visualTop:5},{visualLeft:1},{x:-1.0001},{y:540},{width:47},{height:47},{dpr:0},{dpr:NaN},{x:Infinity}]){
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

test('observed main fractional rounding and exact one-pixel edges use interior touch centers',async()=>{
  for(const box of [
    {...observed,y:520.03125}, // actual 1050 main run
    {...observed,y:520}, // exact bottom
    {...observed,y:521}, // one-pixel bottom
    {...observed,x:-1}, // one-pixel left
    {...observed,y:-1}, // one-pixel top
    {...observed,x:320-observed.width+1}, // one-pixel right
  ]){
    const calls=[]
    const point=await dispatchWebViewTouch({send:async(...args)=>calls.push(args)},box)
    assert.deepEqual(point,{x:box.x+box.width/2,y:box.y+box.height/2})
    assert.ok(point.x>0&&point.x<box.visualWidth&&point.y>0&&point.y<box.visualHeight)
    assert.deepEqual(calls,[['Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]}],['Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]}]])
  }
})
test('greater than one pixel overrun, invalid or non-interior viewport fails without input',async()=>{
  for(const change of [
    {x:-1.0001},{y:-1.0001},{y:521.0001},{x:320-observed.width+1.0001},
    {visualWidth:0},{visualHeight:-1},{visualHeight:NaN},
    {x:-24,width:48},{y:-24,height:48},{x:320-24,width:48},{y:568-24,height:48},
  ]){
    let calls=0
    await assert.rejects(dispatchWebViewTouch({send:async()=>{calls++}},{...observed,...change}))
    assert.equal(calls,0)
  }
})
