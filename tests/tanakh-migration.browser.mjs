import assert from 'node:assert/strict'
import {createServer} from 'node:http'
import {readFile,stat} from 'node:fs/promises'
import {resolve,extname,join} from 'node:path'
import {chromium} from 'playwright'
import {exampleLegacy} from './tanakh-browser.mjs'
import {key} from '../src/storage.js'
import {tanakhKey} from '../src/tanakhState.js'

// Real old/new/old/new application builds, one origin and one browser profile.
// Old must be a verified historical site artifact, never the current source.
const [oldArg,newArg='dist']=process.argv.slice(2)
assert.ok(oldArg,'Usage: node tests/tanakh-migration.browser.mjs <verified-old-site> [new-site]')
const old=resolve(oldArg),modern=resolve(newArg)
assert.notEqual(old,modern)
const oldMarker=JSON.parse(await readFile(join(old,'release.json'),'utf8'))
const expectedOld=process.env.MAPPAVERBI_LEGACY_SOURCE||'3e3861f5c3b74cd75fe2a4630f3e83c94d54d3ec'
assert.equal(oldMarker.source,expectedOld)
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.gz':'application/octet-stream','.png':'image/png','.woff':'font/woff','.woff2':'font/woff2'}
let root=old
const server=createServer(async(req,res)=>{
 try{
  const pathname=new URL(req.url,'http://localhost').pathname
  if(!pathname.startsWith('/mappaverbi/')){res.writeHead(404).end();return}
  const name=pathname.slice('/mappaverbi/'.length)||'index.html'
  if(!/^[a-zA-Z0-9._/-]+$/.test(name)||name.split('/').some(p=>p==='..'||p==='.')||!name){res.writeHead(400).end();return}
  const path=join(root,name),info=await stat(path)
  if(!info.isFile()){res.writeHead(404).end();return}
  res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream','Cache-Control':'no-store'})
  res.end(await readFile(path))
 }catch{res.writeHead(404).end()}
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const url='http://127.0.0.1:'+server.address().port+'/mappaverbi/'
let browser
try{
 browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
 // Explicitly isolate compatibility from cache lifecycle; separate Tanakh
 // browser test exercises actual ServiceWorker offline reload.
 const ctx=await browser.newContext({viewport:{width:393,height:852},serviceWorkers:'block',acceptDownloads:true})
 const p=await ctx.newPage(),errors=[],foreign=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('request',r=>{const u=new URL(r.url());if(u.protocol.startsWith('http')&&u.origin!==new URL(url).origin)foreign.push(r.url())})
 await p.addInitScript(({key,state})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(state))},{key,state:exampleLegacy})
 const button=(name,scope=p)=>scope.getByRole('button',{name,exact:true})
 const legacy=async()=>{
  await p.goto(url+'#Ruth.1.1/drc');await button('Ruth 1:1').waitFor();await button('Settings').click()
  const settings=p.getByRole('dialog',{name:'Settings',exact:true})
  const [download]=await Promise.all([p.waitForEvent('download'),button('Export backup',settings).click()])
  const bytes=await readFile(await download.path())
  await button('Close',settings).click()
  const data=JSON.parse(bytes)
  assert.equal(data.id,'Ruth.1.1');assert.equal(data.lang,'drc')
  assert.deepEqual(data.saved,exampleLegacy.saved);assert.deepEqual(data.notes,exampleLegacy.notes)
  assert.deepEqual(data.completed,exampleLegacy.completed)
  assert.deepEqual(data.bookPositions,exampleLegacy.bookPositions)
  return bytes
 }
 const prior=await legacy(),raw=await p.evaluate(k=>localStorage.getItem(k),key)
 root=modern
 await p.reload()
 assert.deepEqual(await legacy(),prior)
 await button('DRC').click();await p.getByRole('dialog',{name:'Bible editions',exact:true}).getByRole('button',{name:/JPS 1917.*Jewish Bible/}).click()
 const reader=p.getByRole('dialog',{name:'Jewish Bible · JPS 1917',exact:true})
 await reader.waitFor()
 for(const [name,value] of [['Tanakh book','Mal'],['Tanakh chapter','3'],['Tanakh verse','19']])await reader.getByRole('combobox',{name,exact:true}).selectOption(value)
 await button('My notes',reader).click();await reader.getByLabel('Note for Malachi 3:19 · JPS 1917').fill('Synthetic native note');await button('Save note',reader).click()
 await reader.getByText('Tanakh note saved on this device.').waitFor();await button('Bookmark Malachi 3:19',reader).click();await button('Remove bookmark',reader).waitFor()
 const nativeRaw=await p.evaluate(k=>localStorage.getItem(k),tanakhKey)
 const native=JSON.parse(nativeRaw);assert.equal(native.position,'Mal.3.19');assert.equal(native.notes['Mal.3.19'],'Synthetic native note')
 assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),raw)
 root=old
 await p.reload()
 assert.deepEqual(await legacy(),prior);assert.equal(await p.evaluate(k=>localStorage.getItem(k),tanakhKey),nativeRaw)
 root=modern
 await p.reload()
 await p.goto(url+'#tanakh/jps1917');await reader.waitFor();await reader.locator('[data-native-id].selected').waitFor()
 assert.equal(await reader.locator('[data-native-id].selected').getAttribute('data-native-id'),'Mal.3.19')
 await button('My notes',reader).click();assert.equal(await reader.getByLabel('Note for Malachi 3:19 · JPS 1917').inputValue(),'Synthetic native note')
 await button('Remove bookmark',reader).waitFor()
 assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),raw)
 assert.equal(await p.evaluate(k=>localStorage.getItem(k),tanakhKey),nativeRaw)
 assert.deepEqual(errors,[]);assert.deepEqual(foreign,[])
 await ctx.close()
 console.log('Actual verified legacy → new → same legacy → new: byte-identical UI legacy backup, position, bookmark, note, completion and separate JPS native journal preserved.')
}finally{await browser?.close();await new Promise(r=>server.close(r))}
