import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {readFile,readdir} from 'node:fs/promises'
import {resolve,extname} from 'node:path'
import {chromium} from 'playwright'
import {verifyPublishedArtifact} from './published-artifact.mjs'

// Disposable same-origin old/new mounts of the real production artifact.
// The old mount uses the former service-worker prefix to model an installed
// legacy scope; this is not a claim that the old public Pages URL survives.
const root=resolve('dist')
const inventory=(await readdir(root,{recursive:true,withFileTypes:true}))
  .filter(item=>item.isFile())
  .map(item=>resolve(item.parentPath,item.name))
const files=new Map(inventory.map(file=>[file.slice(root.length+1),file]))
const worker=await readFile(files.get('sw.js'),'utf8')
const legacyWorker=worker.replace("const prefix = 'mappaverbi:'+scope+':'","const prefix = 'versevale:'+scope+':'")
assert.notEqual(legacyWorker,worker,'Expected the exact former cache-prefix simulation')
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.gz':'application/gzip','.bin':'application/octet-stream','.png':'image/png','.webp':'image/webp','.woff':'font/woff','.txt':'text/plain; charset=utf-8'}
let corruptAsset=false,redirectWorker=false
const server=createServer(async(req,res)=>{
  // Only serve exact paths in the generated inventory; never use a URL path
  // directly as a filesystem path.
  const match=/^\/(versevale|mappaverbi)\/(.*)$/.exec(new URL(req.url,'http://127.0.0.1').pathname)
  const key=match?.[2]||'index.html',file=match&&files.get(key)
  if(!file){res.writeHead(404).end();return}
  try{
    if(match[1]==='mappaverbi'&&redirectWorker&&key==='sw.js'){
      res.writeHead(302,{Location:'/versevale/sw.js'}).end();return
    }
    let data=match[1]==='versevale'&&key==='sw.js'?legacyWorker:await readFile(file)
    if(match[1]==='mappaverbi'&&corruptAsset&&key==='NOTICES.txt')data=Buffer.concat([data,Buffer.from('test-only mismatch')])
    res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream','Cache-Control':'no-store'})
    res.end(data)
  }catch{res.writeHead(500).end()}
})
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const origin='http://127.0.0.1:'+server.address().port,old=origin+'/versevale/',next=origin+'/mappaverbi/'
const route='#study/John.3.16/drc/guide/14-21'
const fixture=await readFile('tests/fixtures/versevale-schema1.json','utf8')
let browser
try{
  browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
  const context=await browser.newContext({viewport:{width:1280,height:900}})
  const marker=JSON.parse(await readFile(files.get('release.json'),'utf8'))
  if(marker.source){
    await verifyPublishedArtifact(context.request,next,marker.source)
    corruptAsset=true
    await assert.rejects(verifyPublishedArtifact(context.request,next,marker.source),/Published asset differs: NOTICES.txt/)
    corruptAsset=false
    redirectWorker=true
    await assert.rejects(verifyPublishedArtifact(context.request,next,marker.source),/Unexpected published redirect: sw.js/)
    redirectWorker=false
  }else{
    await assert.rejects(verifyPublishedArtifact(context.request,next,marker.source),/requires exact expected source SHA/)
  }
  const page=await context.newPage(),errors=[]
  page.on('pageerror',err=>errors.push(err.message))
  // Import the legacy fixture only at the former path. A new-path load must
  // reuse the existing origin data rather than silently reseeding it.
  await page.addInitScript(raw=>{
    if(location.pathname==='/versevale/'&&!localStorage.getItem('versevale:1'))localStorage.setItem('versevale:1',raw)
  },fixture)
  await page.goto(old+route)
  await page.getByRole('region',{name:'What this verse means',exact:true}).getByRole('heading',{name:'What this verse means',exact:true}).waitFor()
    assert.equal(await page.getByRole('region',{name:'What this verse means',exact:true}).getAttribute('data-verse-guide'),'john3-16')
    await page.getByRole('region',{name:'Source-choice study',exact:true}).getByRole('heading',{name:'What this verse means',exact:true}).waitFor()
  assert.equal(new URL(page.url()).hash,route)
  await page.waitForFunction(()=>{
    const state=JSON.parse(localStorage.getItem('versevale:1')||'null'),now=new Date()
    const today=[now.getFullYear(),now.getMonth()+1,now.getDate()].map(n=>String(n).padStart(2,'0')).join('-')
    return state?.history?.[0]?.id==='John.3.16'&&state.days?.includes(today)
  },undefined,{timeout:10000})
  await page.waitForFunction(()=>navigator.serviceWorker?.controller!=null)
  const legacyState=await page.evaluate(()=>localStorage.getItem('versevale:1'))
  assert.equal(JSON.parse(legacyState).notes['John.3.16'].text,'Synthetic legacy note')
  const cacheKeys=()=>page.evaluate(()=>caches.keys())
  const before=await cacheKeys(),legacyCache=before.find(key=>key.startsWith('versevale:'+old+':'))
  assert.ok(legacyCache,'legacy installed scope cache')
  const staleNew='mappaverbi:'+next+':obsolete-test',otherScope='mappaverbi:'+old+':separate-scope-test',unrelated='unrelated-app-test'
  await page.evaluate(async names=>{for(const name of names)await caches.open(name)},[staleNew,otherScope,unrelated])
  // Changing paths in the same origin keeps the hash and profile storage.
  // No redirect is required or assumed in production.
  await page.goto(next+'?from=old'+route)
  await page.getByRole('region',{name:'What this verse means',exact:true}).getByRole('heading',{name:'What this verse means',exact:true}).waitFor()
    assert.equal(await page.getByRole('region',{name:'What this verse means',exact:true}).getAttribute('data-verse-guide'),'john3-16')
    await page.getByRole('region',{name:'Source-choice study',exact:true}).getByRole('heading',{name:'What this verse means',exact:true}).waitFor()
  assert.equal(new URL(page.url()).pathname,'/mappaverbi/')
  assert.equal(new URL(page.url()).search,'?from=old')
  assert.equal(new URL(page.url()).hash,route)
  await page.waitForFunction(()=>navigator.serviceWorker?.controller!=null)
  await page.waitForFunction(scope=>navigator.serviceWorker.getRegistration().then(reg=>reg?.scope===scope),next)
  const after=await cacheKeys()
  assert.ok(after.some(key=>key.startsWith('mappaverbi:'+next+':')&&key!==staleNew),'new scope cache')
  assert.ok(!after.includes(staleNew),'only obsolete cache for new scope removed')
  for(const keep of [legacyCache,otherScope,unrelated])assert.ok(after.includes(keep),'preserve '+keep)
  const scopes=await page.evaluate(async()=> (await navigator.serviceWorker.getRegistrations()).map(reg=>reg.scope))
  assert.ok(scopes.includes(old)&&scopes.includes(next),'both registered scopes remain distinct')
  assert.equal(await page.evaluate(()=>localStorage.getItem('versevale:1')),legacyState)
  for(const base of [old,next]){
    const response=await context.request.get(base+'manifest.webmanifest')
    assert.ok(response.ok())
    const manifest=await response.json()
    for(const field of ['id','start_url','scope'])assert.equal(new URL(manifest[field],base+'manifest.webmanifest').href,base,field)
  }
  // The new deployment works offline at its own scope with the same hash and
  // data; the old installed cache still works independently on this test origin.
  await context.setOffline(true)
  await page.reload()
  await page.getByRole('region',{name:'What this verse means',exact:true}).getByRole('heading',{name:'What this verse means',exact:true}).waitFor()
    assert.equal(await page.getByRole('region',{name:'What this verse means',exact:true}).getAttribute('data-verse-guide'),'john3-16')
    await page.getByRole('region',{name:'Source-choice study',exact:true}).getByRole('heading',{name:'What this verse means',exact:true}).waitFor()
  assert.equal(new URL(page.url()).hash,route)
  assert.equal(await page.evaluate(()=>localStorage.getItem('versevale:1')),legacyState)
  await page.goto(old+route)
  await page.getByRole('region',{name:'What this verse means',exact:true}).getByRole('heading',{name:'What this verse means',exact:true}).waitFor()
    assert.equal(await page.getByRole('region',{name:'What this verse means',exact:true}).getAttribute('data-verse-guide'),'john3-16')
    await page.getByRole('region',{name:'Source-choice study',exact:true}).getByRole('heading',{name:'What this verse means',exact:true}).waitFor()
  assert.equal(await page.evaluate(()=>localStorage.getItem('versevale:1')),legacyState)
  assert.deepEqual(errors,[])
  console.log('Migration: actual old/new project mounts, unchanged hash and query, same-origin legacy data, both PWA scopes, independent cache ownership and offline reload passed.')
  await context.close()
}finally{await browser?.close();server.close()}
