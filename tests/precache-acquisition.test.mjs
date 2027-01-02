// Exercise the actual worker install handler with a bounded synthetic origin.
import assert from 'node:assert/strict'
import test from 'node:test'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
import {createHash,webcrypto} from 'node:crypto'
const worker=readFileSync(new URL('../scripts/worker.js',import.meta.url),'utf8')
const scope='https://example.test/mappaverbi/',revision='1234567890abcdef',name='mappaverbi:'+scope+':v2:'+revision
const old='mappaverbi:'+scope+':v2:0000000000000000',manifest=scope+'.mappaverbi-precache-manifest'
async function fixture(policy=()=>({status:200}),files=['index.html','release.json',...Array.from({length:20},(_,i)=>'assets/fixture-'+i+'.js')],{cacheDelay=0,manifestDelay=0}={}){
 const inventory=Object.fromEntries(files.map(path=>{const bytes=new TextEncoder().encode(path);return [path,[{bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')}]]}))
 const handlers={},counts=new Map(),stores=new Map([[old,new Map([['witness','preserved']])]])
 let active=0,peak=0,skip=0,deleted=[],clockOffset=0
 function response(key,status,body,headers={}){const r=new Response(body,{status,headers});Object.defineProperty(r,'url',{value:key});return r}
 const cacheFor=key=>({
  put:async(k,r)=>{const bytes=new Uint8Array(await r.arrayBuffer());if(k===scope+'index.html')clockOffset+=cacheDelay;if(k===manifest)clockOffset+=manifestDelay;stores.get(key).set(k,{bytes,url:r.url,status:r.status,headers:Object.fromEntries(r.headers)})},
  match:async k=>{const r=stores.get(key).get(k);return r?.bytes?response(r.url,r.status,r.bytes,r.headers):undefined}
 })
 const context={URL,Request,Response,Uint8Array,TextEncoder,crypto:webcrypto,performance:{now:()=>performance.now()+clockOffset},Date,AbortController,setTimeout,clearTimeout,TypeError,
  self:{registration:{scope},addEventListener:(type,listener)=>handlers[type]=listener,skipWaiting:async()=>{skip++}},
  caches:{open:async key=>{if(!stores.has(key))stores.set(key,new Map());return cacheFor(key)},keys:async()=>[...stores.keys()],delete:async key=>{deleted.push(key);return stores.delete(key)}},
  fetch:async req=>{
   const key=req.url,path=key.slice(scope.length),count=(counts.get(path)||0)+1;counts.set(path,count)
   assert.equal(new URL(key).origin,new URL(scope).origin);assert.equal(req.redirect,'manual');assert.equal(req.credentials,'same-origin')
   active++;peak=Math.max(peak,active)
   try{await new Promise(r=>setTimeout(r,5));const result=policy(path,count)
    if(result.reject)throw new TypeError('synthetic network')
    return response(result.url||key,result.status,result.body??path,result.headers)
   }finally{active--}
  }
 }
 vm.createContext(context)
 vm.runInContext('const revision='+JSON.stringify(revision)+',files='+JSON.stringify(files)+',integrity='+JSON.stringify(inventory)+';\n'+worker,context)
 let promise;handlers.install({waitUntil:p=>{promise=p}})
 return {promise,counts,stores,stats:()=>({active,peak,skip,deleted})}
}
test('bounded lanes and one transient 429 retry produce verified complete manifest',async()=>{
 const f=await fixture((path,n)=>path==='index.html'&&n===1?{status:429,headers:{'Retry-After':'0'}}:{status:200})
 await f.promise
 assert.equal(f.counts.get('index.html'),2)
 assert.ok(f.stats().peak<=6&&f.stats().peak>=2)
 assert.equal(f.stats().skip,1)
 assert.ok(f.stores.get(name).has(manifest))
 assert.equal(f.stores.get(name).size,23)
 assert.equal(f.stores.get(old).get('witness'),'preserved')
})
test('permanent missing, bad bytes and long Retry-After fail closed without retry',async()=>{
 for(const failed of [{status:404},{status:200,body:'wrong'},{status:429,headers:{'Retry-After':'999'}},{status:200,url:scope+'wrong'}]){
  const f=await fixture(path=>path==='index.html'?failed:{status:200})
  await assert.rejects(f.promise)
  assert.equal(f.counts.get('index.html'),1);assert.equal(f.stats().skip,0)
  assert.equal(f.stats().active,0);assert.equal(f.stores.has(name),false);assert.deepEqual(f.stats().deleted,[name]);assert.equal(f.stores.get(old).get('witness'),'preserved')
 }
})
test('persistent 429 exactly one per-file retry; incomplete candidate never ready',async()=>{
 const f=await fixture(path=>path==='index.html'?{status:429,headers:{'Retry-After':'0'}}:{status:200})
 await assert.rejects(f.promise)
 assert.equal(f.counts.get('index.html'),2);assert.equal(f.stats().skip,0);assert.equal(f.stores.has(name),false);assert.equal(f.stats().active,0);assert.equal(f.stores.get(old).get('witness'),'preserved')
})
test('global retry budget bounds many transient responses',async()=>{
 const f=await fixture((_,n)=>n===1?{status:503}:{status:200})
 await assert.rejects(f.promise)
 assert.ok([...f.counts.values()].filter(n=>n===2).length<=12)
 assert.ok([...f.counts.values()].every(n=>n<=2));assert.equal(f.stats().skip,0);assert.equal(f.stores.has(name),false)
})
test('network rejection may recover once but redirect never follows or retries',async()=>{
 const f=await fixture((path,n)=>path==='index.html'&&n===1?{reject:true}:{status:200});await f.promise;assert.equal(f.counts.get('index.html'),2)
 const r=await fixture(path=>path==='index.html'?{status:302,headers:{Location:'https://invalid.example/'}}:{status:200})
 await assert.rejects(r.promise);assert.equal(r.counts.get('index.html'),1);assert.equal(r.stats().skip,0);assert.equal(r.stores.has(name),false)
})

test('malformed Retry-After and unsupported non-IMF dates fail without retry',async()=>{
 for(const value of ['1.5','0.5','01/05/2000','Sunday, 06-Nov-94 08:49:37 GMT','Mon, 31 Feb 2025 08:49:37 GMT']){
  const f=await fixture(path=>path==='index.html'?{status:429,headers:{'Retry-After':value}}:{status:200})
  await assert.rejects(f.promise);assert.equal(f.counts.get('index.html'),1);assert.equal(f.stats().skip,0);assert.equal(f.stores.has(name),false)
 }
 const date=new Date(Date.now()+1000).toUTCString()
 const f=await fixture((path,n)=>path==='index.html'&&n===1?{status:429,headers:{'Retry-After':date}}:{status:200})
 await f.promise;assert.equal(f.counts.get('index.html'),2)
})
test('completed cache writes past attempt or manifest budget fail closed',async()=>{
 for(const delays of [{cacheDelay:15001},{manifestDelay:120001}]){
  const f=await fixture(()=>({status:200}),['index.html','release.json'],delays)
  await assert.rejects(f.promise,/time budget/)
  assert.equal(f.stats().skip,0);assert.equal(f.stores.has(name),false);assert.equal(f.stores.get(old).get('witness'),'preserved')
 }
})
