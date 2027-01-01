// Platform adapters only. The browser edition keeps its original behavior.
import { Capacitor } from '@capacitor/core'
export const nativePlatform = () => Capacitor.isNativePlatform()
export const publicBase = 'https://tbols2721.github.io/mappaverbi/'
const legacyBase = 'https://tbols2721.github.io/versevale/'
export const compressedAsset = (path,native=nativePlatform()) => path+(native?'.bin':'.gz')
export function addressForShare(href,hash,isNative) {
  if(isNative)return publicBase+hash
  const current=href.split('#')[0]
  // Only canonicalize the exact former project on its official origin.
  // Local previews, mirrors and custom hosting retain their own origin.
  try {
    const url=new URL(current),old=new URL(legacyBase)
    if(url.origin===old.origin&&(url.pathname===old.pathname||url.pathname===old.pathname.slice(0,-1)))return publicBase+hash
  }catch{/* keep the existing share behavior for a nonstandard local address */}
  return current+hash
}
export function shareAddress(hash=location.hash) {
  return addressForShare(location.href,hash,nativePlatform())
}
export async function copyText(text) {
  if (nativePlatform()) {
    const { Clipboard } = await import('@capacitor/clipboard')
    return Clipboard.write({string:text})
  }
  return navigator.clipboard.writeText(text)
}
export function canShare() {
  return nativePlatform() || typeof navigator.share==='function'
}
export async function shareText(data) {
  if (nativePlatform()) {
    const { Share } = await import('@capacitor/share')
    return Share.share(data)
  }
  return navigator.share(data)
}
// Both old and new export names are accepted; no broader path access.
export const validExportName = filename => typeof filename==='string' && /^(?:versevale|mappaverbi)-[A-Za-z0-9_.-]+\.(json|png)(?![\s\S])/.test(filename)
let exporting=false
export async function shareNativeFile(filename, blob) {
  if (!nativePlatform()) throw new Error('Native export is unavailable.')
  if (exporting || !validExportName(filename))
    throw new Error('Invalid or concurrent export.')
  exporting=true
  try {
    const [{Filesystem,Directory},{Share}] = await Promise.all([
      import('@capacitor/filesystem'),import('@capacitor/share')
    ])
    // Dedicated, private cache directory. Keep the current file available to
    // the chosen receiver; remove older app exports before the next one.
    try {
      const {files}=await Filesystem.readdir({path:'exports',directory:Directory.Cache})
      for (const file of files) if (file.type==='directory' && /^\d+-[a-f0-9]{16}$/.test(file.name))
        await Filesystem.rmdir({path:'exports/'+file.name,directory:Directory.Cache,recursive:true})
    } catch { /* cache may not exist yet */ }
    const nonce=Array.from(crypto.getRandomValues(new Uint8Array(8)),x=>x.toString(16).padStart(2,'0')).join('')
    const path='exports/'+Date.now()+'-'+nonce+'/'+filename
    const data=await new Promise((resolve,reject)=>{
      const reader=new FileReader()
      reader.onerror=()=>reject(new Error('Could not read export.'))
      reader.onload=()=>resolve(String(reader.result).split(',')[1])
      reader.readAsDataURL(blob)
    })
    const {uri}=await Filesystem.writeFile({path,data,directory:Directory.Cache,recursive:true})
    await Share.share({title:filename,files:[uri]})
  } finally {exporting=false}
}
// Register once for the mounted reader. A panel transition must not dispose
// the listener while the native bridge is registering its replacement.
export function registerAndroidBack(loadApp,currentState) {
  let disposed=false,handle
  const remove=listener=>{try{Promise.resolve(listener?.remove()).catch(()=>{})}catch{}}
  Promise.resolve().then(loadApp).then(({App})=>{
    if(disposed)return null
    return App.addListener('backButton',()=>{
      if(disposed)return
      const {back,atRoot}=currentState()
      if(atRoot)App.minimizeApp().catch(()=>{})
      else back()
    })
  }).then(listener=>{
    if(!listener)return
    if(disposed)remove(listener)
    else handle=listener
  }).catch(()=>{})
  return ()=>{if(disposed)return;disposed=true;remove(handle)}
}
export function handleAndroidBack(currentState) {
  if (Capacitor.getPlatform()!=='android') return ()=>{}
  return registerAndroidBack(()=>import('@capacitor/app'),currentState)
}
