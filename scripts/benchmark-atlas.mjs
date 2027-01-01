import {chromium} from 'playwright'
import {preview} from 'vite'
import {readdir,stat,writeFile,mkdir} from 'node:fs/promises'
import {join,resolve} from 'node:path'
import {gzipSync} from 'node:zlib'
import {readFileSync} from 'node:fs'
// Run only against trusted, separately built local Git worktrees. This serves
// static dist files on loopback; it does not execute a baseline Vite config.
if(!process.argv[2]||!process.env.CHROME_PATH)throw new Error('Usage: CHROME_PATH=/path/to/chrome node scripts/benchmark-atlas.mjs BASELINE_WORKTREE')
const root=process.cwd(),base=resolve(process.argv[2])
const repeats=Number(process.env.REPEATS||3)
if(!Number.isInteger(repeats)||repeats<1||repeats>5||base===root)throw new Error('Provide separate baseline and 1–5 repeats')
await mkdir('test-results',{recursive:true})
const servers=[await preview({root:base,configFile:false,preview:{host:'127.0.0.1',port:4211,strictPort:true}}),await preview({root,configFile:false,preview:{host:'127.0.0.1',port:4212,strictPort:true}})]
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH})
const metrics=[]
async function files(dir){
 const values=[]
 for(const item of await readdir(dir,{withFileTypes:true})){const path=join(dir,item.name);if(item.isDirectory())values.push(...await files(path));else if(item.isFile())values.push(path)}
 return values
}
async function bytes(dir){
 const paths=await files(join(dir,'dist'))
 const total=await Promise.all(paths.map(f=>stat(f)))
 const js=paths.filter(f=>f.endsWith('.js'))
 return {files:paths.length,raw:total.reduce((s,f)=>s+f.size,0),jsRaw:js.reduce((s,f)=>s+readFileSync(f).length,0),jsGzip:js.reduce((s,f)=>s+gzipSync(readFileSync(f)).length,0),mainJsRaw:Math.max(...js.map(f=>readFileSync(f).length))}
}
const size={baseline:await bytes(base),candidate:await bytes(root)}
async function run(index,kind,viewport,touch,rep){
 const context=await browser.newContext({viewport,deviceScaleFactor:1,isMobile:touch,hasTouch:touch})
 const page=await context.newPage()
 const cdp=await context.newCDPSession(page)
 await cdp.send('Performance.enable')
 const heap=async()=>Number((await cdp.send('Performance.getMetrics')).metrics.find(m=>m.name==='JSHeapUsedSize')?.value)||0
 const external=[]
 page.on('request',r=>{const u=new URL(r.url());if(/^https?:$/.test(u.protocol)&&u.origin!==new URL(servers[index].resolvedUrls.local[0]).origin)external.push(u.origin)})
 const url=servers[index].resolvedUrls.local[0]
 let start=performance.now()
 await page.goto(url,{waitUntil:'domcontentloaded'})
 await page.getByRole('button',{name:'Psalm 22:2',exact:true}).waitFor()
 const cold=Math.round(performance.now()-start),heapReader=await heap()
 await page.waitForFunction(()=>navigator.serviceWorker?.controller!=null,undefined,{timeout:30000})
 const offlineReady=Math.round(performance.now()-start)
 await context.setOffline(true)
 start=performance.now()
 await page.reload({waitUntil:'domcontentloaded'})
 await page.getByRole('button',{name:'Psalm 22:2',exact:true}).waitFor()
 const offlineReload=Math.round(performance.now()-start)
 await context.setOffline(false)
 start=performance.now()
 await page.getByRole('button',{name:'Atlas',exact:true}).click()
 const sheet=page.getByRole('dialog',{name:'Historical atlas'}),canvas=sheet.locator('.atlas-map canvas')
 await canvas.waitFor()
 const canvasReady=Math.round(performance.now()-start)
 if(index)await sheet.locator('[data-map-detail="ready"]').waitFor()
 const detailedReady=Math.round(performance.now()-start),heapAtlas=await heap()
 await canvas.scrollIntoViewIfNeeded()
 const {x,y,width,height}=await canvas.boundingBox()
 const times=[]
 for(let i=0;i<5;i++){
  start=performance.now()
  await page.mouse.move(x+width*.52,y+height*.4)
  await page.mouse.down()
  await page.mouse.move(x+width*.52+35,y+height*.4+12,{steps:5})
  await page.mouse.up()
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
  times.push(Math.round(performance.now()-start))
 }
 const zoom=[]
 for(let i=0;i<3;i++){
  start=performance.now()
  await sheet.getByRole('button',{name:'Zoom in',exact:true}).click()
  if(index)await sheet.locator('[data-map-detail="ready"]').waitFor()
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))))
  zoom.push(Math.round(performance.now()-start))
  await sheet.getByRole('button',{name:'Zoom out',exact:true}).click()
  if(index)await sheet.locator('[data-map-detail="ready"]').waitFor()
 }
 const item={build:index?'candidate':'baseline',kind,rep,cold,offlineReady,offlineReload,canvasReady,detailedReady,heapReader,heapAtlas,pan:times,zoom,external}
 metrics.push(item)
 console.log(JSON.stringify(item))
 await context.close()
}
try{
 for(let rep=0;rep<repeats;rep++)for(const [kind,viewport,touch] of [['desktop',{width:1440,height:1000},false],['mobile',{width:393,height:852},true]])for(const index of rep%2?[1,0]:[0,1])await run(index,kind,viewport,touch,rep)
 const median=a=>[...a].sort((x,y)=>x-y)[Math.floor(a.length/2)]
 const aggregate={}
 for(const kind of ['desktop','mobile'])for(const build of ['baseline','candidate']){
   const data=metrics.filter(x=>x.kind===kind&&x.build===build)
   aggregate[kind+' '+build]=Object.fromEntries(['cold','offlineReady','offlineReload','canvasReady','detailedReady','heapReader','heapAtlas','pan','zoom'].map(k=>[k,median(data.flatMap(d=>d[k]))]))
 }
 const result={chrome:browser.version(),repeats,size,aggregate,metrics}
 console.log(JSON.stringify(result,null,2))
 await writeFile(process.env.OUT||'test-results/atlas-performance.json',JSON.stringify(result,null,2)+'\n')
}finally{await browser.close();servers.forEach(s=>s.httpServer.close())}
