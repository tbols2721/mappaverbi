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

// The native WebView may acknowledge localStorage writes before its backing
// store is flushed. Use the already-installed app-private Filesystem plugin
// for this one non-sensitive preference. No paths come from user input.
const nativeModePath='mappaverbi-interface-v1.txt'
const isKnown=value=>typeof value==='string'&&Object.hasOwn(interfaces,value)
export function nativeInterfaceStore(files,directory,encoding,storage){
  let pending=Promise.resolve()
  const target={path:nativeModePath,directory}
  async function readStored(){
    try{
      const info=await files.stat(target)
      // Every allowed value is exactly seven ASCII bytes. Reject other types
      // and lengths before asking the native bridge to allocate file data.
      if(info.type!=='file'||info.size!==7)return null
      const {data}=await files.readFile({...target,encoding})
      return isKnown(data)?data:null
    }catch{return null}
  }
  return {
    async read(){return (await readStored())??readInterface(storage)},
    save(value){
      if(!isKnown(value))return Promise.resolve(false)
      const job=pending.then(async()=>{
        try{
          await files.writeFile({...target,encoding,data:value})
          // Do not display a successful native selection until the bridge
          // completed the write and the same fixed file reads back exactly.
          if(await readStored()!==value)return false
          writeInterface(value,storage)
          return true
        }catch{return false}
      })
      pending=job.then(()=>undefined,()=>undefined)
      return job
    }
  }
}
export async function getNativeInterfaceStore(){
  const {Filesystem,Directory,Encoding}=await import('@capacitor/filesystem')
  // Internal Android application files; private non-cloud iOS Library.
  return nativeInterfaceStore(Filesystem,Directory.LibraryNoCloud,Encoding.UTF8)
}
