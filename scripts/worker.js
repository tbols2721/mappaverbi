const scope = self.registration.scope
// Keep the old project's scope/caches intact, including offline legacy installs.
const prefix = 'mappaverbi:'+scope+':'
const name = prefix+revision
const urls = new Set(files.map(path=>new URL(path,scope).href))
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(name).then(cache=>cache.addAll(
    [...urls].map(url=>new Request(url,{cache:'reload'}))
  )).then(()=>self.skipWaiting()))
})
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const own=(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==name)
    await Promise.all(own.map(k=>caches.delete(k)))
    await self.clients.claim()
  })())
})
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return
  const url=new URL(event.request.url)
  url.hash=''
  if(event.request.mode==='navigate')url.search=''
  const key=url.href===scope?new URL('index.html',scope).href:url.href
  if(!urls.has(key))return
  // Revalidate navigation when online. A socket error or failed deployment falls back to the installed edition.
  if(event.request.mode==='navigate' && key===new URL('index.html',scope).href){
    event.respondWith((async()=>{
      try{
        const response=await fetch(event.request,{cache:'no-cache',signal:AbortSignal.timeout(3500)})
        if(response.ok)return response
      }catch{}
      return await (await caches.open(name)).match(key)||Response.error()
    })())
    return
  }
  event.respondWith(caches.open(name).then(async cache=>(await cache.match(key))||fetch(event.request)))
})
