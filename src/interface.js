// Appearance preference only: never migrate or rewrite Versevale schema-1 study data.
export const interfaceKey='mappaverbi:interface:1'
export const interfaces={classic:'Classic',emerald:'Emerald',crimson:'Crimson'}
export function validInterface(value){return Object.hasOwn(interfaces,value)?value:'classic'}
export function readInterface(storage){
  try{return validInterface((storage??globalThis.localStorage)?.getItem(interfaceKey))}catch{return 'classic'}
}
export function writeInterface(value,storage){
  try{(storage??globalThis.localStorage)?.setItem(interfaceKey,validInterface(value))}catch{/* a temporary appearance is safe */}
}
