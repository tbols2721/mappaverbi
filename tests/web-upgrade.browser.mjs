import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {readFile,readdir} from 'node:fs/promises'
import {resolve,extname} from 'node:path'
import {createHash} from 'node:crypto'
import {gunzipSync,gzipSync} from 'node:zlib'
import {chromium} from 'playwright'
assert.equal(process.argv.length,4,'Usage: node tests/web-upgrade.browser.mjs <build-A> <build-B>')
const A=resolve(process.argv[2]), B=resolve(process.argv[3])
async function inv(root){return new Map((await readdir(root,{recursive:true,withFileTypes:true})).filter(x=>x.isFile()).map(x=>{const p=resolve(x.parentPath,x.name);return [p.slice(root.length+1),p]}))}
const a=await inv(A), b=await inv(B)
const htmlB=await readFile(b.get('index.html'),'utf8')
const scriptB=htmlB.match(/<script[^>]+src="(?:\.\/|\/mappaverbi\/)?(assets\/[^"]+\.js)"/)?.[1]
assert.ok(scriptB&&b.has(scriptB)&&!a.has(scriptB),scriptB)
const archiveA=[...a.keys()].find(k=>/^assets\/HistoricalArchive-.+\.js$/.test(k))
assert.ok(archiveA&&!b.has(archiveA))
const archiveB=[...b.keys()].find(k=>/^assets\/HistoricalArchive-.+\.js$/.test(k))
assert.ok(archiveB&&!a.has(archiveB))
const revision=async m=>(await readFile(m.get('sw.js'),'utf8')).match(/const revision="([^"]+)"/)[1]
const revA=await revision(a),revB=await revision(b)
const markerA=JSON.parse(await readFile(a.get('release.json'),'utf8')),markerB=JSON.parse(await readFile(b.get('release.json'),'utf8'))
assert.match(markerA.source,/^[a-f0-9]{40}$/);assert.match(markerB.source,/^[a-f0-9]{40}$/);assert.notEqual(markerA.source,markerB.source)
// A third, synthetic worker-only update tests bounded retention without
// claiming to be a separately released app build.
const revC=createHash('sha256').update(revB+'synthetic-next').digest('hex').slice(0,16)
const workerB=await readFile(b.get('sw.js'),'utf8')
const alternate=(rev)=>workerB.replace('const revision='+JSON.stringify(revB),'const revision='+JSON.stringify(rev))
const workerC=alternate(revC)
// A verified A-shaped worker can fail its activation marker write and still
// become the browser's actual active worker. D and E are worker-only
// synthetic successors using B's real artifact bytes.
const revX=createHash('sha256').update(revA+'activation-marker-failure').digest('hex').slice(0,16)
const revD=createHash('sha256').update(revB+'after-marker-failure').digest('hex').slice(0,16)
const revE=createHash('sha256').update(revB+'later-clean-activation').digest('hex').slice(0,16)
const activationWrite='await cache.put(activated,new Response(revision))'
const originalA=await readFile(a.get('sw.js'),'utf8')
assert.ok(originalA.includes(activationWrite))
const workerX=originalA.replace('const revision='+JSON.stringify(revA),'const revision='+JSON.stringify(revX)).replace(activationWrite,'throw new Error("synthetic activation marker failure")')
const workerD=alternate(revD),workerE=alternate(revE)
const faulty={
 'manifest-failure':{needle:'await cache.put(manifest,',replacement:'throw new Error("synthetic manifest write failure"); await cache.put(manifest,'},
 'skip-failure':{needle:'await self.skipWaiting()',replacement:'throw new Error("synthetic skipWaiting failure")'},
 'orphan-failure':{needle:'await self.skipWaiting()',replacement:'throw new Error("synthetic skipWaiting failure with cleanup failure")'},
 'stale-index':{},'stale-release':{},'wrong-hashed':{},'wrong-size':{},'wrong-decoded':{},'redirected-hashed':{},'persistent-429':{}
}
for(const [stage,fault] of Object.entries(faulty)){
 fault.rev=createHash('sha256').update(revB+stage).digest('hex').slice(0,16)
 fault.worker=alternate(fault.rev)
 if(fault.needle){assert.ok(fault.worker.includes(fault.needle));fault.worker=fault.worker.replace(fault.needle,fault.replacement)}
 if(stage==='orphan-failure'){
   const cleanup='await caches.delete(name).catch(()=>{})'
   assert.ok(fault.worker.includes(cleanup));fault.worker=fault.worker.replace(cleanup,'await Promise.reject(new Error("synthetic cache delete failure")).catch(()=>{})')
 }
}
let stage='A', events=[],releaseHeld,holdComplete,notifyHeld,recover429=0
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.gz':'application/gzip','.bin':'application/octet-stream','.png':'image/png','.webp':'image/webp','.woff':'font/woff','.txt':'text/plain; charset=utf-8'}
const server=createServer(async(req,res)=>{
 const match=/^\/mappaverbi\/(.*)$/.exec(new URL(req.url,'http://127.0.0.1').pathname)
 const key=match?.[1]||'index.html'
 const file=match&&((stage==='A'||stage==='activation-marker')||(stage==='stale-index'&&key==='index.html')||(stage==='stale-release'&&key==='release.json')?a:b).get(key)
 const ok=file&&!(stage==='partial-B'&&key===scriptB)
 const limited=key===scriptB&&(stage==='persistent-429'||stage==='complete-B'&&++recover429===1)
 if(['index.html','release.json','sw.js','text/0.gz',scriptB,archiveA,archiveB].includes(key))events.push({stage,key,status:ok?(limited?429:stage==='redirected-hashed'&&key===scriptB?302:200):404})
 if(limited){res.writeHead(429,{'Retry-After':'0','Cache-Control':'no-store'}).end();return}
 if(!ok){res.writeHead(404,{'Cache-Control':'no-store'}).end();return}
 try {
   if(stage==='redirected-hashed'&&key===scriptB){res.writeHead(302,{Location:base+'release.json','Cache-Control':'no-store'}).end();return}
   if(stage==='complete-B'&&key===scriptB&&holdComplete){notifyHeld();await holdComplete}
   let data=key==='sw.js'?(stage==='C'?workerC:stage==='activation-marker'?workerX:stage==='D'?workerD:stage==='E'?workerE:faulty[stage]?.worker??await readFile(file)):await readFile(file)
   if(stage==='wrong-hashed'&&key===scriptB){data=Buffer.from(data);data[0]^=1}
   if(stage==='wrong-size'&&key===scriptB)data=Buffer.concat([data,Buffer.from(' ')])
   const headers={'Content-Type':mime[extname(file)]||'application/octet-stream','Cache-Control':'no-store'}
   if(key.endsWith('.gz')&&['complete-B','wrong-decoded','C','D','E'].includes(stage)){
     headers['Content-Encoding']='gzip'
     if(stage==='wrong-decoded'&&key==='text/0.gz'){
       const decoded=gunzipSync(data,{maxOutputLength:16*1024*1024})
       decoded[0]^=1
       data=gzipSync(decoded)
     }
   }
   res.writeHead(200,headers).end(data)
 }
 catch{res.writeHead(500).end()}
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const origin='http://127.0.0.1:'+server.address().port,base=origin+'/mappaverbi/',route='#John.3.16/drc'
let browser,context
const external=[],pageErrors=[]
const note='Synthetic two-build note'
const getState=page=>page.evaluate(()=>JSON.parse(localStorage.getItem('versevale:1')||'null'))
const assertState=async page=>{
 const s=await getState(page);assert.equal(s.id,'John.3.16');assert.equal(s.lang,'drc');assert.equal(s.notes['John.3.16'].text,note)
}
const loaded=page=>page.getByRole('button',{name:'John 3:16',exact:true}).waitFor({timeout:15000})
// Playwright's waitForFunction checks the predicate's immediate truthiness.
// An async function returns a truthy Promise even when it resolves false.
// Require actual settled activation, and bound the transport as well as polling.
const installed=async page=>{
 const deadline=performance.now()+30000
 let last=null
 for(;;){
  const remaining=deadline-performance.now()
  if(remaining<=0)throw new Error('A activation deadline: '+JSON.stringify(last))
  let timer
  try{
   last=await Promise.race([
    page.evaluate(async ([base,rev])=>{
     const name='mappaverbi:'+base+':v2:'+rev
     const reg=await navigator.serviceWorker.getRegistration()
     const marker=await caches.match(base+'.mappaverbi-activated-revision',{cacheName:name})
     return {registration:reg?.scope||null,active:reg?.active?.state||null,controller:navigator.serviceWorker.controller?.state||null,installing:reg?.installing?.state||null,hasCache:await caches.has(name),marker:marker?await marker.text():null}
    },[base,revA]),
    new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('A activation evaluation deadline')),remaining)})
   ])
  }finally{clearTimeout(timer)}
  if(performance.now()>=deadline)throw new Error('A activation deadline: '+JSON.stringify(last))
  if(last.registration===base&&last.active==='activated'&&last.controller==='activated'&&last.hasCache&&last.marker===revA)return
  await new Promise(resolve=>setTimeout(resolve,Math.min(50,Math.max(0,deadline-performance.now()))))
 }
}
const installAttempt=page=>page.evaluate(async()=>{const reg=await navigator.serviceWorker.getRegistration();let states=[];window.__workerStates=states;reg.addEventListener('updatefound',()=>{const w=reg.installing;if(w){states.push(w.state);w.addEventListener('statechange',()=>states.push(w.state))}},{once:true}); await reg.update().catch(()=>{});return states})
try{
 browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
 context=await browser.newContext({viewport:{width:1280,height:900}})
 await context.route('**/*',r=>new URL(r.request().url()).origin!==origin&&/^https?:/.test(r.request().url())?(external.push(r.request().url()),r.abort()):r.continue())
 const p=await context.newPage();p.on('pageerror',e=>pageErrors.push(e.name))
 await p.goto(base+route);await loaded(p)
 // Use actual app UI, not storage fixture, to seed a note.
 await p.getByRole('button',{name:'Note',exact:true}).click()
 await p.getByRole('dialog').getByRole('textbox').fill(note)
 await p.getByRole('button',{name:'Save note',exact:true}).click()
 await p.getByRole('dialog').waitFor({state:'hidden'})
 await p.waitForFunction(n=>JSON.parse(localStorage.getItem('versevale:1')||'null')?.notes?.['John.3.16']?.text===n,note)
 await installed(p);await assertState(p)

 await p.evaluate(()=>{window.__initialController=navigator.serviceWorker.controller;window.__controlEvents=[];navigator.serviceWorker.addEventListener('controllerchange',()=>window.__controlEvents.push([Boolean(navigator.serviceWorker.controller),navigator.serviceWorker.controller===window.__initialController]))})
 const q=await context.newPage();q.on('pageerror',e=>pageErrors.push(e.name));await q.goto(base+route);await loaded(q);await assertState(q);await installed(q)
 console.log('A installed/readable, two tabs, real saved note, verse/edition verified',revA)
 const otherScope='mappaverbi:'+origin+'/other/:unrelated',legacy='versevale:'+origin+'/versevale/:legacy',outside='other-app',stale='mappaverbi:'+base+':obsolete-test'
 await p.evaluate(async names=>{for(const name of names)await caches.open(name)},[otherScope,legacy,outside,stale])
 stage='partial-B'
 await installAttempt(p)
 await p.waitForFunction(()=>window.__workerStates?.includes('redundant'),undefined,{timeout:30000})
 console.log('partial worker states',await p.evaluate(()=>window.__workerStates))
 assert.equal(events.filter(e=>e.stage==='partial-B'&&e.key===scriptB&&e.status===404).length,1)
 assert.ok(await p.evaluate(([base,rev])=>caches.has('mappaverbi:'+base+':v2:'+rev),[base,revA]))
 await q.reload({waitUntil:'load'})
 const partialReader=await loaded(q).then(()=>true,()=>false)
 console.log('partial B after rejected install: reader visible',partialReader,'root chars',await q.locator('#root').textContent().then(s=>s.length),'hash',new URL(q.url()).hash)
 assert.equal(partialReader,true,'installed A still readable during rejected B install')
 await assertState(q)
 // Every response can exist while installation still fails. Include
 // post-preload exceptions and a cleanup-failure orphan with a valid
 // manifest but no separate activation marker.
 for(const name of Object.keys(faulty)){
   stage=name
   await installAttempt(p)
   await p.waitForFunction(()=>window.__workerStates?.includes('redundant'),undefined,{timeout:30000})
   const own=await p.evaluate(([base,rev])=>caches.has('mappaverbi:'+base+':v2:'+rev),[base,faulty[name].rev])
   assert.equal(own,name==='orphan-failure','candidate cleanup '+name)
   assert.ok(await p.evaluate(([base,rev])=>caches.has('mappaverbi:'+base+':v2:'+rev),[base,revA]))
   await assertState(p);assert.equal(await p.locator('.release-banner').count(),0,'failed install does not claim')
   if(name==='persistent-429'){
     assert.equal(events.filter(e=>e.stage===name&&e.key===scriptB&&e.status===429).length,2,'bounded persistent retry')
     await context.setOffline(true);await q.reload();await loaded(q);await assertState(q)
     await context.setOffline(false)
     console.log('Persistent 429: exactly one retry, candidate rejected, prior verified A still works offline')
   }
   console.log('Rejected candidate',name,'orphan',own)
 }
 // Existing A tab stays open; B becomes complete, then its update claims A.
 stage='complete-B'
 holdComplete=new Promise(resolve=>{releaseHeld=resolve})
 // create a future revision cache after B exists while B is still installing
 const future='mappaverbi:'+base+':v2:ffffffffffffffff'
 const held=new Promise(resolve=>{notifyHeld=resolve})
 const installing=installAttempt(p)
 let holdTimer
 try{await Promise.race([held,new Promise((_,reject)=>{holdTimer=setTimeout(()=>reject(new Error('B script never reached the held preload')),15000)})])}finally{clearTimeout(holdTimer)}
 assert.ok(await p.evaluate(([base,rev])=>caches.has('mappaverbi:'+base+':v2:'+rev),[base,revB]))
 await p.evaluate(async key=>{await caches.open(key)},future)
 console.log('before complete preload release',await p.evaluate(()=>caches.keys()))
 releaseHeld();holdComplete=null
 await installing
 await p.waitForFunction(()=>window.__workerStates?.includes('activated'),undefined,{timeout:30000})
 assert.equal(events.filter(e=>e.stage==='complete-B'&&e.key===scriptB&&e.status===429).length,1)
 assert.equal(recover429>=2,true)
 console.log('Transient 429 recovered with a bounded retry and verified complete activation')
 console.log('complete worker states',await p.evaluate(()=>window.__workerStates))
 await p.waitForFunction(()=>window.__controlEvents.length>0,undefined,{timeout:15000})
 await p.getByRole('button',{name:'New edition ready · Reload',exact:true}).waitFor()
 console.log('controller events',await p.evaluate(()=>window.__controlEvents),'banner count',await p.locator('.release-banner').count())
 const keys=await p.evaluate(()=>caches.keys());console.log('complete B active caches',keys.map(x=>x.split(':').at(-1)))
 assert.ok(keys.includes('mappaverbi:'+base+':v2:'+revB))
 assert.ok(keys.includes('mappaverbi:'+base+':v2:'+revA));for(const name of [otherScope,legacy,outside,future])assert.ok(keys.includes(name),'preserve '+name);assert.ok(!keys.includes(stale));assert.ok(keys.includes('mappaverbi:'+base+':v2:'+faulty['orphan-failure'].rev),'one verified ambiguous generation retained')
 assert.equal(await p.locator('.release-banner').count(),1,'first-install tab sees later update')
 await assertState(p)
 // Real original A lazy module request, initiated by normal archive UI.
 await p.getByRole('button',{name:'Bible',exact:true}).click()
 await p.getByRole('button',{name:/^Guided studies/}).click()
 await p.getByRole('button',{name:/^Historical documents/}).click()
 const archiveLoaded=await p.getByRole('dialog',{name:'Historical documents',exact:true}).locator('.archive-row').first().waitFor({timeout:12000}).then(()=>true,()=>false)
 const archiveMissing=events.some(e=>e.stage==='complete-B'&&e.key===archiveA&&e.status===404)
 console.log('old A archive visible',archiveLoaded,'old hashed module 404',archiveMissing)
 assert.equal(archiveLoaded,true);assert.equal(archiveMissing,false)
 // A cache alone is not an allowlist. Seed inert synthetic entries outside
 // the prior recorded build's manifest and in the unrelated scope.
 const alien='assets/alien-12345678.js',fixed='unlisted.txt',outsidePath='assets/outside-12345678.js'
 await p.evaluate(async ([base,rev,otherScope,alien,fixed,outsidePath])=>{
   const previous=await caches.open('mappaverbi:'+base+':v2:'+rev),other=await caches.open(otherScope)
   for(const path of [alien,fixed])await previous.put(base+path,new Response('not in the old manifest'))
   await other.put(base+outsidePath,new Response('unrelated cache'))
 },[base,revA,otherScope,alien,fixed,outsidePath])
 for(const path of [alien,fixed,outsidePath,archiveA+'?other=1']){
   assert.equal(await p.evaluate(path=>fetch(path).then(r=>r.status),base+path),404,'do not fall back: '+path)
 }
 await p.getByRole('button',{name:/Jewish Antiquities, Book XVIII/}).click()
 await p.getByRole('region',{name:'Historical source text'}).locator('.archive-text').waitFor()
 // Old-tab manual reload after closing the archive panel to preserve exact verse.
 await p.getByRole('dialog',{name:'Historical documents',exact:true}).getByRole('button',{name:'Close',exact:true}).click()
 assert.equal(new URL(p.url()).hash,route)
 await loaded(p);await assertState(p)
 console.log('old tab route before explicit reload',new URL(p.url()).hash)
 await Promise.all([p.waitForEvent('domcontentloaded'),p.getByRole('button',{name:'New edition ready · Reload',exact:true}).click()])
 await loaded(p);await assertState(p);assert.equal(new URL(p.url()).hash,route)
 assert.equal((await p.evaluate(()=>fetch('./release.json').then(r=>r.json()))).source,markerB.source)
 await q.reload();await loaded(q);await assertState(q)
 const marker=await q.evaluate(()=>fetch('./release.json').then(r=>r.json()))
 assert.equal(marker.source,markerB.source)
 await context.setOffline(true);await q.reload();await loaded(q);await assertState(q)
 console.log('B exact marker, note, original verse/edition, offline reopen passed')
 await context.setOffline(false)
 stage='C'
 await installAttempt(p)
 await p.waitForFunction(()=>window.__workerStates?.includes('activated'),undefined,{timeout:30000})
 await p.waitForFunction(async ([base,rev])=>await caches.has('mappaverbi:'+base+':v2:'+rev),[base,revC])
 const third=await p.evaluate(()=>caches.keys())
 assert.ok(third.includes('mappaverbi:'+base+':v2:'+revC))
 assert.ok(third.includes('mappaverbi:'+base+':v2:'+revB))
 assert.ok(!third.includes('mappaverbi:'+base+':v2:'+revA),'only one prior release retained');assert.ok(!third.includes(future),'future orphan is now older and evicted');assert.ok(!third.includes('mappaverbi:'+base+':v2:'+faulty['orphan-failure'].rev),'older ambiguous cache evicted after a marked release')
 for(const name of [otherScope,legacy,outside])assert.ok(third.includes(name))
 assert.equal(await p.evaluate(path=>fetch(path).then(r=>r.status),base+archiveA),404)
 console.log('One previous generation, unrelated cache retention and exact hashed allowlist verified')
 // An actual Chromium activation can succeed despite rejection of its
 // activation event. X has verified A bytes but no activation marker.
 stage='activation-marker'
 await installAttempt(p)
 await p.waitForFunction(()=>window.__workerStates?.includes('activated'),undefined,{timeout:30000})
 const x='mappaverbi:'+base+':v2:'+revX
 const xInfo=await p.evaluate(async ([key,base])=>{
   const cache=await caches.open(key)
   return {manifest:!!await cache.match(base+'.mappaverbi-precache-manifest'),activated:!!await cache.match(base+'.mappaverbi-activated-revision')}
 },[x,base])
 assert.deepEqual(xInfo,{manifest:true,activated:false})
 const r=await context.newPage();r.on('pageerror',e=>pageErrors.push(e.name))
 await r.goto(base+route);await loaded(r);await assertState(r)
 assert.equal((await r.evaluate(()=>fetch('./release.json').then(r=>r.json()))).source,markerA.source)
 await r.waitForFunction(()=>navigator.serviceWorker.controller?.state==='activated')
 // D claims the actual X tab. Its A-only archive has not been loaded in
 // this tab and is absent from D. The marked C and verified unmarked X
 // must both survive so X can still read its exact archive chunk.
 stage='D';await installAttempt(r)
 await r.waitForFunction(()=>window.__workerStates?.includes('activated'),undefined,{timeout:30000})
 await r.getByRole('button',{name:'New edition ready · Reload',exact:true}).waitFor()
 const d='mappaverbi:'+base+':v2:'+revD,c='mappaverbi:'+base+':v2:'+revC
 const retained=await r.evaluate(()=>caches.keys())
 for(const key of [d,x,c,otherScope,legacy,outside])assert.ok(retained.includes(key),'retains '+key)
 assert.equal(retained.filter(key=>key.startsWith('mappaverbi:'+base+':v2:')).length,3)
 await r.getByRole('button',{name:'Bible',exact:true}).click()
 await r.getByRole('button',{name:/^Guided studies/}).click()
 await r.getByRole('button',{name:/^Historical documents/}).click()
 await r.getByRole('dialog',{name:'Historical documents',exact:true}).locator('.archive-row').first().waitFor()
 await r.getByRole('button',{name:/Jewish Antiquities, Book XVIII/}).click()
 await r.getByRole('region',{name:'Historical source text'}).locator('.archive-text').waitFor()
 assert.ok(!events.some(event=>event.stage==='D'&&event.key===archiveA&&event.status===404))
 await r.getByRole('dialog',{name:'Historical documents',exact:true}).getByRole('button',{name:'Close',exact:true}).click()
 await Promise.all([r.waitForEvent('domcontentloaded'),r.getByRole('button',{name:'New edition ready · Reload',exact:true}).click()])
 await loaded(r);await assertState(r)
 assert.equal((await r.evaluate(()=>fetch('./release.json').then(r=>r.json()))).source,markerB.source)
 // After a later marked activation the ambiguity is older, so it cannot
 // accumulate forever; only the most recent marked predecessor is kept.
 stage='E';await installAttempt(r)
 await r.waitForFunction(()=>window.__workerStates?.includes('activated'),undefined,{timeout:30000})
 const last=await r.evaluate(()=>caches.keys())
 const e='mappaverbi:'+base+':v2:'+revE
 assert.deepEqual(last.filter(key=>key.startsWith('mappaverbi:'+base+':v2:')).sort(),[d,e].sort())
 for(const key of [otherScope,legacy,outside])assert.ok(last.includes(key))
 console.log('Actual activation-marker rejection, still-active X, old X lazy archive and bounded later eviction passed')
 // A separate fresh browser context reproduces the rollback boundary.
 // Reinstalling the exact original revision A reuses A's existing cache
 // position. B remains cached but is later in creation order, and is
 // deliberately not eligible as a predecessor of A.
 await context.close()
 // Use a separate browser process so the rollback test cannot inherit any
 // storage/worker teardown from the independent multi-generation scenario.
 await browser.close()
 browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
 context=await browser.newContext({viewport:{width:1280,height:900}})
 await context.route('**/*',r=>new URL(r.request().url()).origin!==origin&&/^https?:/.test(r.request().url())?(external.push(r.request().url()),r.abort()):r.continue())
 stage='A'
 const rollback=await context.newPage();rollback.on('pageerror',e=>pageErrors.push(e.name))
 await rollback.goto(base+route);await loaded(rollback)
 await rollback.getByRole('button',{name:'Note',exact:true}).click()
 await rollback.getByRole('dialog').getByRole('textbox').fill(note)
 await rollback.getByRole('button',{name:'Save note',exact:true}).click()
 await rollback.getByRole('dialog').waitFor({state:'hidden'})
 await rollback.waitForFunction(n=>JSON.parse(localStorage.getItem('versevale:1')||'null')?.notes?.['John.3.16']?.text===n,note)
 await installed(rollback);await assertState(rollback)
 stage='complete-B';await installAttempt(rollback)
 await rollback.waitForFunction(()=>window.__workerStates?.includes('activated'),undefined,{timeout:30000})
 await rollback.getByRole('button',{name:'New edition ready · Reload',exact:true}).waitFor()
 await Promise.all([rollback.waitForEvent('domcontentloaded'),rollback.getByRole('button',{name:'New edition ready · Reload',exact:true}).click()])
 await loaded(rollback);await assertState(rollback)
 assert.equal((await rollback.evaluate(()=>fetch('./release.json').then(r=>r.json()))).source,markerB.source)
 stage='A';await installAttempt(rollback)
 await rollback.waitForFunction(()=>window.__workerStates?.includes('activated'),undefined,{timeout:30000})
 await rollback.getByRole('button',{name:'New edition ready · Reload',exact:true}).waitFor()
 const bCached=await rollback.evaluate(async ([cacheName,asset])=>(await (await caches.open(cacheName)).match(asset))?.ok===true,['mappaverbi:'+base+':v2:'+revB,base+archiveB])
 assert.equal(bCached,true,'B-only lazy chunk remains in B cache')
 assert.equal(await rollback.evaluate(url=>fetch(url).then(r=>r.status),base+archiveB),404,'same-revision rollback cannot use later B cache')
 assert.ok(events.some(event=>event.stage==='A'&&event.key===archiveB&&event.status===404))
 await assertState(rollback);assert.equal(new URL(rollback.url()).hash,route)
 await Promise.all([rollback.waitForEvent('domcontentloaded'),rollback.getByRole('button',{name:'New edition ready · Reload',exact:true}).click()])
 await loaded(rollback);await assertState(rollback);assert.equal(new URL(rollback.url()).hash,route)
 assert.equal((await rollback.evaluate(()=>fetch('./release.json').then(r=>r.json()))).source,markerA.source)
 await context.setOffline(true)
 await rollback.reload();await loaded(rollback);await assertState(rollback)
 await rollback.getByRole('button',{name:'Bible',exact:true}).click()
 await rollback.getByRole('button',{name:/^Guided studies/}).click()
 await rollback.getByRole('button',{name:/^Historical documents/}).click()
 await rollback.getByRole('dialog',{name:'Historical documents',exact:true}).locator('.archive-row').first().waitFor()
 console.log('Same-revision A → B → A rollback: B lazy asset cached but 404; explicit reload restored A, verse/edition/note and offline archive')
 console.log(JSON.stringify({partialReader,archiveLoaded,archiveMissing,events,external:external.length}))
 assert.equal(external.length,0)
 assert.deepEqual(pageErrors,[])
}finally{releaseHeld?.();await browser?.close();server.close()}
