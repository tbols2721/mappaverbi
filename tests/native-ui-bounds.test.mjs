import test from 'node:test'
import assert from 'node:assert/strict'
import {nativeButtonBounds,maxHierarchyBytes} from './native-ui-bounds.mjs'
const pkg='io.github.tbols2721.mappaverbi',label='Save note'
const wrap=body=>"<?xml version='1.0' encoding='UTF-8' standalone='yes' ?><hierarchy rotation=\"0\">"+body+"</hierarchy>"
const action=(extra='')=>'<node text="Save note" content-desc="" package="'+pkg+'" class="android.widget.Button" enabled="true" clickable="true" password="false" bounds="[27,480][113,528]" '+extra+'/>'
const parse=xml=>nativeButtonBounds(xml,pkg,label)
test('bounded hierarchy exact native action, text or accessibility label, unrelated node',()=>{
  assert.deepEqual(parse(wrap('<node text="other &amp; data" package="other">'+action()+'</node>')),{x:27,y:480,width:86,height:48})
  assert.deepEqual(parse(wrap(action().replace('text="Save note" content-desc=""','text="" content-desc="Save note"'))),{x:27,y:480,width:86,height:48})
})
test('reject absent, duplicate, other package, disabled, wrong class or conflicting text',()=>{
  for(const bad of ['',action()+action(),action().replace(pkg,'another'),action().replace('enabled="true"','enabled="false"'),action().replace('clickable="true"','clickable="false"'),action().replace('android.widget.Button','android.widget.TextView'),action().replace('content-desc=""','content-desc="Different"'),action('visible-to-user="false"'),action().replace('password="false"','password="true"')])assert.throws(()=>parse(wrap(bad)))
})
test('reject malformed, duplicate attribute, DTD, unbalanced and oversized hierarchy',()=>{
  for(const bad of [wrap(action('text="Save note"')),wrap(action()).replace('</hierarchy>',''),wrap('<node>'+action()),wrap(action()).replace('<hierarchy','<!DOCTYPE hierarchy><hierarchy'),wrap(action()).replace('rotation="0"','rotation="1"'),wrap(action('text2="<"')),wrap(action())+'\u0000',wrap('<node text="'+('x'.repeat(maxHierarchyBytes))+'"/>')])assert.throws(()=>parse(bad))
})
test('reject clipped empty, reversed, nonnumeric or implausibly large bounds',()=>{
  for(const b of ['[27,480][27,528]','[28,480][27,528]','[-1,2][30,40]','[1.5,2][3,4]','[0,0][16385,20]'])assert.throws(()=>parse(wrap(action().replace('[27,480][113,528]',b))))
})
