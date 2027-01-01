import assert from 'node:assert/strict'
import {defaults,key} from '../src/storage.js'
import {interfaceKey} from '../src/interface.js'
const id='person-step-9a228b4f1e01022d029b8489'
export async function checkEntityDossier(browser,url){
 const context=await browser.newContext({viewport:{width:393,height:852},isMobile:true,hasTouch:true,reducedMotion:'reduce'}),p=await context.newPage(),foreign=[],errors=[]
 p.on('request',r=>{if(new URL(r.url()).origin!==new URL(url).origin)foreign.push(r.url())});p.on('pageerror',e=>errors.push(e.message))
 try {
  await p.goto(url+'#Matt.1.1/drc');const marker=p.locator('h1.verse .read-marker[data-entity-id="'+id+'"]');await marker.waitFor()
  await marker.click();const pop=p.locator('.read-note-popover.pinned');await pop.waitFor();assert.equal(await p.locator('.entity-dossier').count(),0)
  await pop.getByRole('button',{name:'Full dictionary entry'}).click()
  let sheet=p.getByRole('dialog',{name:'People & Places'}),d=sheet.getByRole('region',{name:'Detailed dictionary profile'});await d.waitFor()
  assert.equal(await d.locator('details').count(),7);assert.equal(await d.locator('details[open]').count(),0)
  assert.equal(await sheet.locator('.dictionary-references').getAttribute('open'),null)
  const leadFit=await d.locator('.dossier-lead').evaluate(e=>{const box=e.getBoundingClientRect(),kids=[...e.children].map(x=>x.getBoundingClientRect()),next=e.nextElementSibling.getBoundingClientRect();return kids.every((r,i)=>r.top>=box.top&&r.bottom<=box.bottom&&(!i||r.top>=kids[i-1].bottom-1))&&next.top>=box.bottom-1});assert.ok(leadFit,'lead contents and scope must not overlap')
  await p.screenshot({path:'test-results/david-dossier-overview.png'})
  const section=(name)=>d.locator('details').filter({has:p.getByText(name,{exact:true})})
  const life=section('Life and reign');await life.locator('summary').click();assert.equal(await life.locator('.dossier-item').count(),8)
  const link=life.getByRole('button',{name:/1 Samuel 24:7.*Refusal/});await link.scrollIntoViewIfNeeded();await link.focus()
  const offset=await sheet.locator('.scroll').evaluate(e=>e.scrollTop);assert.ok(offset>0)
  await link.click();const study=p.getByRole('dialog',{name:'1 Samuel 24:7',exact:true});await study.waitFor();assert.match(p.url(),/#study\/1Sam\.24\.7\/drc/)
  await study.getByRole('button',{name:'Back',exact:true}).click();await d.waitFor();assert.equal(await life.getAttribute('open'),'')
  assert.equal(await sheet.locator('.scroll').evaluate(e=>e.scrollTop),offset)
  assert.equal(await link.evaluate(e=>document.activeElement===e),true)
  const map=life.getByRole('button',{name:'Explore Jerusalem’s geographic setting'});await map.click();const atlas=p.getByRole('dialog',{name:'Historical atlas'});await atlas.waitFor()
  assert.equal(await atlas.getByRole('combobox',{name:'Old Testament event',exact:true}).inputValue(),'david-jerusalem')
  await atlas.getByRole('button',{name:'Back',exact:true}).click();await d.waitFor();assert.equal(await life.getAttribute('open'),'')
  await section('History and archaeology').locator('summary').click();const history=section('History and archaeology');assert.match(await history.innerText(),/does not attest Goliath/)
  const museum=history.getByRole('link',{name:'The Jewish Museum · Tel Dan Stele',exact:true}).first();assert.equal(await museum.getAttribute('href'),'https://thejewishmuseum.org/exhibitions/tel-dan-stele/');assert.equal(await museum.getAttribute('rel'),'noopener noreferrer')
  await museum.scrollIntoViewIfNeeded();await p.screenshot({path:'test-results/david-dossier-history.png'})
  await sheet.getByRole('button',{name:'Close',exact:true}).click();assert.match(p.url(),/#Matt\.1\.1\/drc$/);await p.waitForFunction(id=>document.activeElement?.dataset.entityId===id,id)
  // Direct full entry, explicit English offset, genuine offline without remote fetch.
  await p.goto(url+'#learn/dictionary/'+id+'/kjv');await d.waitFor();await section('Psalms, poetry and prayer').locator('summary').click()
  const ps=section('Psalms, poetry and prayer');assert.ok(await ps.getByRole('button',{name:/Psalm 23:1.*KJV/}).count());assert.ok(await ps.getByRole('button',{name:/Psalm 51:1.*KJV/}).count())
  await p.evaluate(()=>navigator.serviceWorker.ready);if(!await p.evaluate(()=>!!navigator.serviceWorker.controller))await p.reload();await d.waitFor();await context.setOffline(true)
  await p.reload();await d.waitFor();assert.match(await d.innerText(),/King, poet and ancestor/)
  assert.deepEqual(foreign,[]);assert.deepEqual(errors,[])
 }finally{await context.close()}
 // Narrow, 200% root font, keyboard access and actual touch-sized controls.
 const c=await browser.newContext({viewport:{width:320,height:640},isMobile:true,hasTouch:true,serviceWorkers:'block'}),q=await c.newPage()
 try{await q.goto(url+'#learn/dictionary/'+id+'/drc');const d=q.getByRole('region',{name:'Detailed dictionary profile'});await d.waitFor();await q.evaluate(()=>document.documentElement.style.fontSize='200%')
 const geom=await d.evaluate(e=>({width:e.clientWidth,scroll:e.scrollWidth}));assert.ok(geom.scroll<=geom.width+1,JSON.stringify(geom))
 const summary=d.locator('summary').filter({hasText:'Psalms, poetry and prayer'});await summary.focus();await q.keyboard.press('Enter');assert.equal(await summary.locator('..').getAttribute('open'),'')
 assert.ok(await d.getByRole('button',{name:/Psalm 50:3.*DRC/}).count())
 for(const el of await d.locator('summary,details[open] .dossier-ref,details[open] .source').all()){const box=await el.boundingBox();assert.ok(box.height>=48&&box.width>=48,JSON.stringify(box))}
 await summary.scrollIntoViewIfNeeded();await q.screenshot({path:'test-results/david-dossier-200-percent.png'})
 }finally{await c.close()}
 // Desktop dark theme, actual existing Extra large preference, three further
 // native edition entrypoints, real keyboard and lazy boundary. Then simulate
 // a failed local dossier chunk, ensuring the original profile remains useful.
 for(const [edition,theme,ui] of [['vul','night','emerald'],['cpdv','paper','crimson'],['web','valley','classic']]){
  const c=await browser.newContext({viewport:{width:1440,height:900},serviceWorkers:'block'}),p=await c.newPage(),requests=[]
  try{await p.addInitScript(({key,defaults,theme,interfaceKey,ui})=>{localStorage.setItem(key,JSON.stringify({...defaults,theme,size:1.45}));localStorage.setItem(interfaceKey,ui)},{key,defaults,theme,interfaceKey,ui});p.on('request',r=>{if(/\/assets\/EntityDossier-[^/]+\.js$/.test(new URL(r.url()).pathname))requests.push(r.url())})
   await p.goto(url+'#Matt.1.1/'+edition);await p.locator('h1.verse .read-marker').first().waitFor();assert.equal(requests.length,0)
   const m=p.locator('h1.verse .read-marker[data-entity-id="'+id+'"]');await m.click();await p.locator('.read-note-popover.pinned').waitFor();assert.equal(requests.length,0)
   await p.getByRole('button',{name:'Full dictionary entry'}).click();const d=p.getByRole('region',{name:'Detailed dictionary profile'});await d.waitFor();assert.ok(requests.length>=1)
   const ps=d.locator('details').filter({has:p.getByText('Psalms, poetry and prayer',{exact:true})});await ps.locator('summary').click()
   const mapped=edition==='web'?'51:1':'50:3';assert.ok(await ps.getByRole('button',{name:new RegExp('Psalm '+mapped+'.*'+edition.toUpperCase())}).count())
   const body=ps.locator('.dossier-item p').first();assert.ok(await body.evaluate(e=>Math.abs(parseFloat(getComputedStyle(e).fontSize)-1.45*parseFloat(getComputedStyle(document.documentElement).fontSize))<.1))
   assert.ok(await d.evaluate(e=>e.scrollWidth<=e.clientWidth+1));if(edition==='vul'){await ps.locator('summary').scrollIntoViewIfNeeded();await p.screenshot({path:'test-results/david-dossier-desktop-dark.png'})}
  }finally{await c.close()}
 }
 {
  const c=await browser.newContext({viewport:{width:393,height:852},serviceWorkers:'block'}),p=await c.newPage();let failed=0
  await c.route('**/assets/EntityDossier-*.js',route=>{failed++;return route.abort()})
  try{await p.goto(url+'#learn/dictionary/'+id+'/drc');const sheet=p.getByRole('dialog',{name:'People & Places'});await sheet.getByText(/Detailed profile unavailable/).waitFor();assert.ok(failed>0);assert.match(await sheet.innerText(),/king of Israel and Judah/);assert.ok(await sheet.getByRole('button',{name:/2 Samuel 7:12/}).count());assert.equal(await sheet.locator('.entity-dossier').count(),0)}finally{await c.close()}
 }
 console.log('David detailed dossier: source and timeline disclosures, five-edition offsets, exact Back/focus/scroll, existing atlas, offline and 200% passed.')
}
