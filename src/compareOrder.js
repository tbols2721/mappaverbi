import {versions} from './scripture.js'
export const compareOrderKey='mappaverbi:compare-order:1'
export const compareSelectionKey='mappaverbi:compare-selection:1'
const editions=Object.freeze(Object.keys(versions))
export function validCompareOrder(value){return Array.isArray(value)&&value.length===editions.length&&new Set(value).size===editions.length&&editions.every((_,i)=>Object.hasOwn(value,i)&&editions.includes(value[i]))}
export function validCompareSelection(value){return Array.isArray(value)&&value.length>=2&&value.length<=editions.length&&new Set(value).size===value.length&&Array.from({length:value.length},(_,i)=>Object.hasOwn(value,i)&&editions.includes(value[i])).every(Boolean)}
// A visible reorder fills only existing visible slots in the persistent
// permutation. Replacing a selector does not move hidden preferences.
export function mergeVisibleOrder(order,visible){
 if(!validCompareOrder(order)||!validCompareSelection(visible))return order
 let i=0;return order.map(k=>visible.includes(k)?visible[i++]:k)
}
export function readCompareSelection(storage){
 try{const raw=(storage??globalThis.localStorage)?.getItem(compareSelectionKey);if(typeof raw==='string'&&raw.length<=100){const value=JSON.parse(raw);if(validCompareSelection(value))return value}}catch{}
 return null
}
export function writeCompareSelection(value,storage){
 if(!validCompareSelection(value))return false
 try{const store=storage??globalThis.localStorage;if(!store)return false;store.setItem(compareSelectionKey,JSON.stringify(value));return true}catch{return false}
}
export function defaultCompareOrder(active){return editions.includes(active)?[active,...editions.filter(k=>k!==active)]:[...editions]}
export function readCompareOrder(active,storage){
 try{const raw=(storage??globalThis.localStorage)?.getItem(compareOrderKey);if(typeof raw==='string'&&raw.length<=100){const order=JSON.parse(raw);if(validCompareOrder(order))return order}}
 catch{}
 return defaultCompareOrder(active)
}
export function writeCompareOrder(order,storage){
 if(!validCompareOrder(order))return false
 try{const store=storage??globalThis.localStorage;if(!store)return false;store.setItem(compareOrderKey,JSON.stringify(order));return true}catch{return false}
}
// Reorder only the displayed editions, filling their original slots so absent
// books and non-selected pair editions do not silently move.
export function moveVisibleEdition(order,visible,moving,target){
 if(!validCompareOrder(order)||!validCompareSelection(visible)||!visible.includes(moving)||!visible.includes(target)||moving===target)return order
 const display=order.filter(k=>visible.includes(k)),from=display.indexOf(moving),to=display.indexOf(target)
 display.splice(from,1);display.splice(to,0,moving)
 let i=0;return order.map(k=>visible.includes(k)?display[i++]:k)
}
