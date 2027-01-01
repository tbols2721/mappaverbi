import test from 'node:test'
import assert from 'node:assert/strict'
import {defaultCompareOrder,validCompareOrder,validCompareSelection,readCompareSelection,writeCompareSelection,compareSelectionKey,mergeVisibleOrder,moveVisibleEdition,readCompareOrder,writeCompareOrder,compareOrderKey} from '../src/compareOrder.js'
const original=['drc','vul','cpdv','kjv','web']
const storage=initial=>{let raw=initial;return {getItem:key=>{assert.equal(key,compareOrderKey);return raw},setItem:(key,v)=>{assert.equal(key,compareOrderKey);raw=v}}}
test('permutation strictly validates all five known editions and preserves legacy default',()=>{
 assert.deepEqual(defaultCompareOrder('kjv'),['kjv','drc','vul','cpdv','web']);assert.deepEqual(defaultCompareOrder('unknown'),original)
 assert.ok(validCompareOrder(original));for(const bad of [null,[],['drc','drc','cpdv','kjv','web'],['drc','vul','cpdv','kjv','invalid'],['drc','vul','cpdv','kjv','web','extra'],{order:original},'drc'])assert.equal(validCompareOrder(bad),false)
 assert.deepEqual(readCompareOrder('vul',storage('{invalid')),defaultCompareOrder('vul'));assert.deepEqual(readCompareOrder('web',storage('x'.repeat(101))),defaultCompareOrder('web'))
})
test('sparse permutations are rejected directly, without writing or moving hidden values',()=>{
 const lastHole=['drc','vul','cpdv','kjv',,],middleHole=['drc',,'cpdv','kjv','web']
 const inherited=['drc','vul','cpdv','kjv',,];const proto=Object.create(Array.prototype);proto[4]='web';Object.setPrototypeOf(inherited,proto)
 const store=storage(JSON.stringify(original))
 for(const bad of [lastHole,middleHole,inherited]){
  assert.equal(bad.length,5);assert.equal(validCompareOrder(bad),false);assert.equal(writeCompareOrder(bad,store),false)
  assert.equal(moveVisibleEdition(bad,original,'drc','kjv'),bad);assert.deepEqual(readCompareOrder('web',store),original)
 }
})
test('full order persists independently of active edition, with safe write failure',()=>{
 const store=storage(null),order=moveVisibleEdition(original,original,'drc','kjv');assert.deepEqual(order,['vul','cpdv','kjv','drc','web']);assert.equal(writeCompareOrder(order,store),true);assert.deepEqual(readCompareOrder('drc',store),order);assert.deepEqual(readCompareOrder('web',store),order)
 assert.equal(writeCompareOrder([],store),false);assert.deepEqual(readCompareOrder('web',store),order);assert.equal(writeCompareOrder(order,{setItem(){throw Error('quota')}}),false)
})
test('pair and available-edition reorder filter fixed hidden slots, not reference identity',()=>{
 assert.deepEqual(moveVisibleEdition(original,['drc','web'],'web','drc'),['web','vul','cpdv','kjv','drc'])
 assert.deepEqual(moveVisibleEdition(original,['drc','vul','cpdv'],'drc','cpdv'),['vul','cpdv','drc','kjv','web'])
 assert.equal(moveVisibleEdition(original,['drc','vul'],'kjv','vul'),original);assert.equal(moveVisibleEdition(original,['drc','vul','vul'],'drc','vul'),original)
})

test('strict independent selection and persisted merge preserve every hidden edition slot',()=>{
 assert.equal(validCompareSelection(['kjv','web']),true);for(const bad of [['drc'],['drc','drc'],['drc',,'web'],['drc','invalid'],null])assert.equal(validCompareSelection(bad),false)
 assert.deepEqual(mergeVisibleOrder(original,['web','kjv']),['drc','vul','cpdv','web','kjv'])
 assert.deepEqual(mergeVisibleOrder(['vul','cpdv','kjv','drc','web'],['drc','kjv']),['vul','cpdv','drc','kjv','web'])
 assert.equal(mergeVisibleOrder(original,['drc',,'web']),original)
})

test('independent edition selection preference persists only strict ordered lists',()=>{
 let raw=null;const store={getItem:k=>{assert.equal(k,compareSelectionKey);return raw},setItem:(k,v)=>{assert.equal(k,compareSelectionKey);raw=v}}
 assert.equal(readCompareSelection(store),null);assert.ok(writeCompareSelection(['web','kjv'],store));assert.deepEqual(readCompareSelection(store),['web','kjv']);assert.equal(writeCompareSelection(['kjv',,'web'],store),false);assert.deepEqual(readCompareSelection(store),['web','kjv']);raw='x'.repeat(101);assert.equal(readCompareSelection(store),null)
})
