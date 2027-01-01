const scope = self.registration.scope
// Keep the old project's scope/caches intact, including offline legacy installs.
const prefix = 'mappaverbi:'+scope+':'
const fixedPrefix = prefix+'v2:'
const name = fixedPrefix+revision
const urls = new Set(files.map(path=>new URL(path,scope).href))
const index = new URL('index.html',scope).href
const release = new URL('release.json',scope).href
const manifest = new URL('.mappaverbi-precache-manifest',scope).href
const activated = new URL('.mappaverbi-activated-revision',scope).href
const assetsPath = new URL('assets/',scope).pathname
const origin = new URL(scope).origin
const isFixed=key=>key.startsWith(fixedPrefix)&&/^[a-f0-9]{16}$/.test(key.slice(fixedPrefix.length))
const isLegacy=key=>key.startsWith(prefix)&&/^[a-f0-9]{16}$/.test(key.slice(prefix.length))
// CacheStorage enumerates in creation order. Never choose or clean a cache
// created after this worker's own, for example a concurrent later install.
async function earlierCaches(){
  const keys=await caches.keys(), ownIndex=keys.indexOf(name)
  return ownIndex<0?[]:keys.slice(0,ownIndex).reverse()
}
async function readManifest(cache){
  const response=await cache.match(manifest)
  if(!response)return null
  try{
    const paths=await response.json()
    if(!Array.isArray(paths)||paths.length>8192||!paths.includes(index)||!paths.includes(release)||new Set(paths).size!==paths.length)return null
    if(!paths.every(path=>{
      if(typeof path!=='string'||!path.startsWith(scope))return false
      const parsed=new URL(path)
      return parsed.href===path&&parsed.origin===origin&&!parsed.search&&!parsed.hash
    }))return null
    return paths
  }catch{return null}
}
async function previousCacheNames(){
  const earlier=await earlierCaches()
  let marked=null, uncertain=null
  for(const key of earlier){
    if(!isFixed(key))continue
    const cache=await caches.open(key)
    if(!await readManifest(cache)||!await cache.match(index)||!await cache.match(release))continue
    const marker=await cache.match(activated)
    if(marker&&await marker.text()===key.slice(fixedPrefix.length)){
      marked=key
      break
    }
    // A rejected activate event can still leave a worker active in Chromium.
    // Installation's verified manifest alone cannot distinguish that case
    // from a failed cleanup after skipWaiting. Preserve at most the newest
    // ambiguous verified generation *newer* than the marked predecessor.
    if(!uncertain)uncertain=key
  }
  if(!marked){
    // Only the old unversioned worker format lacks an activation record.
    // It removed other same-scope caches on activation and wrote no runtime
    // fetches into its preload cache. Never apply this exception to v2.
    for(const key of earlier){
      if(!isLegacy(key))continue
      const cache=await caches.open(key)
      if(await cache.match(index)&&await cache.match(release)){marked=key;break}
    }
  }
  return [marked,uncertain].filter(Boolean)
}
function priorAsset(url){
  return url.origin===origin && !url.search &&
    url.pathname.startsWith(assetsPath) &&
    /^[a-zA-Z0-9_.-]+-[a-zA-Z0-9_-]{8}\.[a-zA-Z0-9]+$/.test(url.pathname.slice(assetsPath.length))
}
async function priorResponse(cacheName,key){
  if(!cacheName)return null
  const cache=await caches.open(cacheName)
  const paths=await readManifest(cache)
  if(paths){if(!paths.includes(key))return null}
  else if(!isLegacy(cacheName))return null
  return await cache.match(key)
}
async function verifyCached(cache,path){
  const key=new URL(path,scope).href,response=await cache.match(key),expected=integrity[path]
  if(!response?.ok||response.url!==key||!response.body||!expected)throw new Error('Incomplete preload')
  const reader=response.body.getReader(),bytes=new Uint8Array(Math.max(...expected.map(item=>item.bytes)))
  let offset=0
  try{
    for(;;){
      const {done,value}=await reader.read()
      if(done)break
      if(!(value instanceof Uint8Array)||offset+value.length>bytes.length)throw new Error('Preload size mismatch')
      bytes.set(value,offset);offset+=value.length
    }
  }finally{await reader.cancel().catch(()=>{});reader.releaseLock()}
  if(!expected.some(item=>item.bytes===offset))throw new Error('Preload size mismatch')
  const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes.subarray(0,offset))),b=>b.toString(16).padStart(2,'0')).join('')
  if(!expected.some(item=>item.bytes===offset&&item.sha256===digest))throw new Error('Preload digest mismatch')
}
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    try{
      const cache=await caches.open(name)
      await cache.addAll([...urls].map(url=>new Request(url,{cache:'reload',redirect:'error'})))
      // Check actual bytes, not only a successful HTTP response. Read at most
      // the expected size per file; no second network fetch is needed.
      for(const path of files)await verifyCached(cache,path)
      await cache.put(manifest,new Response(JSON.stringify([...urls]),{headers:{'Content-Type':'application/json'}}))
      await self.skipWaiting()
    }catch(error){
      // Only this never-active candidate, never the installed predecessor.
      await caches.delete(name).catch(()=>{})
      throw error
    }
  })())
})
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(name)
    // Installation success is not proof of activation. A future worker uses
    // this separate record, and a failure here must not evict the old cache.
    await cache.put(activated,new Response(revision))
    const previous=await previousCacheNames()
    const own=(await earlierCaches()).filter(k=>k.startsWith(prefix)&&!previous.includes(k))
    await Promise.all(own.map(k=>caches.delete(k)))
    await self.clients.claim()
  })())
})
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return
  const url=new URL(event.request.url)
  url.hash=''
  if(event.request.mode==='navigate')url.search=''
  const key=url.href===scope?index:url.href
  if(!urls.has(key)){
    // Only exact, already-preloaded hashed files from the previous release.
    // Never search other scopes or serve previous fixed-name resources.
    if(event.request.mode==='navigate'||!priorAsset(url))return
    event.respondWith((async()=>{
      for(const previous of await previousCacheNames()){
        const cached=await priorResponse(previous,key)
        if(cached)return cached
      }
      return fetch(event.request)
    })())
    return
  }
  if(event.request.mode==='navigate'&&key===index){
    // The installed worker owns its installed HTML, even when the host is
    // already serving a newer release whose preload has not completed.
    event.respondWith((async()=>{
      const cached=await (await caches.open(name)).match(index)
      return cached||new Response('Installed reader files are unavailable. Reconnect and reopen Mappa Verbi.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})
    })())
    return
  }
  event.respondWith(caches.open(name).then(async cache=>(await cache.match(key))||fetch(event.request)))
})
