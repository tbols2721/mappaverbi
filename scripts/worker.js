const scope = self.registration.scope
const prefix = 'versevale:'+scope+':'
const name = prefix+revision
const urls = new Set(files.map(path=>new URL(path,scope).href))
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(name).then(cache=>cache.addAll(
    [...urls].map(url=>new Request(url,{cache:'reload'}))
  )))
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
  event.respondWith(caches.open(name).then(async cache=>(await cache.match(key))||fetch(event.request)))
})
