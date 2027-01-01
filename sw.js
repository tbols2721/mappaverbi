const revision="47337bcdcd3200ac", files=["EBGaramond-LICENSE.txt","EBGaramond08-Regular.woff","NOTICES.txt","THREE-LICENSE.txt","assets/BaptistAtlas-02letn0n.js","assets/BaptistAtlas-Dp8QvqkG.css","assets/PassagePerspectives-DAXoDKRr.css","assets/PassagePerspectives-Dq19sKBx.js","assets/ResearchDesk-BxCLdZoL.css","assets/ResearchDesk-v_zAydZg.js","assets/RomanContext-DB4fjWjO.js","assets/RomanContext-DxxBF2s2.css","assets/church-BNRI6h12.js","assets/churchDocuments-CY5kKa_X.js","assets/coast-Bn1gc7cO.js","assets/cross-CINGR_Px.bin","assets/dictionaryData-Cq_lXyG3.js","assets/dictionaryDeuterocanonical-BUyAHpfo.js","assets/esm-BQIs0NZG.js","assets/esm-CA1FOv3U.js","assets/esm-CPmU15NN.js","assets/esm-DfVi6OJB.js","assets/guides-CM81OV7W.js","assets/guides-Chronicles-8cR8zue9.js","assets/guides-Joshua-IStWC5Kg.js","assets/guides-Kings-DIsWQDdG.js","assets/guides-Maccabees-BiYw9lf9.js","assets/guides-Prophets-DQS3Gdwr.js","assets/guides-SecondChronicles-DnrjvyA4.js","assets/guides-SecondMaccabees-B9VJ_ZQe.js","assets/guides-Sirach-BhYUiFBn.js","assets/guides-Torah-BjoyTz_S.js","assets/index-CygSWP4M.css","assets/index-DAMBbm6f.js","assets/johnBaptistAtlas-CmTYkpmI.js","assets/rosaryScene-CX96Hwpq.js","assets/study-Bvnpfqev.js","assets/three-B2LRIS1j.js","assets/web-B43sWAcV.js","assets/web-D0LvwKVK.js","assets/web-GAqxhbrB.js","assets/witnesses-DDzEk0SF.js","icon-192.png","icon-512.png","index.html","manifest.webmanifest","maps/galilee-relief.webp","maps/jerusalem-relief.webp","maps/physical-10.json","maps/physical-50.json","maps/provenance.json","maps/relief.webp","policy.css","portrait.webp","privacy.html","release.json","study/challoner-0.gz","study/haydock-0.gz","study/haydock-1.gz","study/haydock-2.gz","study/haydock-3.gz","study/haydock-4.gz","study/haydock-5.gz","study/haydock-6.gz","study/haydock-7.gz","study/language-0.gz","study/language-1.gz","study/language-2.gz","study/language-3.gz","study/language-4.gz","study/language-5.gz","study/language-6.gz","study/language-7.gz","study/language-8.gz","study/patristic.gz","sunrise.png","support.html","text/0.gz","text/1.gz","text/10.gz","text/11.gz","text/12.gz","text/13.gz","text/14.gz","text/15.gz","text/16.gz","text/17.gz","text/18.gz","text/2.gz","text/3.gz","text/4.gz","text/5.gz","text/6.gz","text/7.gz","text/8.gz","text/9.gz","valley.webp"]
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
