import assert from 'node:assert/strict'
import {loadCorpus} from '../cli/reader.mjs'
const db=loadCorpus(),id='Gen.33.19',person='person-shechem-gen33-19',place='place-shechem-gen12-6'
export async function checkReadAnnotations(browser,url){
 // A short viewport exposed overlapping related paths and the real pager.
 // Preserve the contextual link and the actual chapter action; do not force click.
 for(const [width,height] of [[320,568],[393,640],[844,390]]){
  const ctx=await browser.newContext({serviceWorkers:'block',viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:'reduce'}),page=await ctx.newPage()
  try{
   await page.goto(url+'#2Macc.12.46/drc')
   await page.getByRole('button',{name:'2 Maccabees 12:46',exact:true}).waitFor()
   // On portrait, keep the actual contextual path reachable, not hidden.
   if(height>width) await page.getByRole('button',{name:/Why pray for the dead/}).waitFor()
   const chapter=page.getByRole('button',{name:'Read chapter',exact:true})
   await chapter.scrollIntoViewIfNeeded()
   const geometry=await chapter.evaluate(e=>{const r=e.getBoundingClientRect(),links=document.querySelector('.reader-flow-links'),a=links.getBoundingClientRect();return{hit:e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)),separated:!a.height||a.bottom<=r.top+1,viewport:[innerWidth,innerHeight],pager:[r.top,r.bottom],links:[a.top,a.bottom]}})
   assert.ok(geometry.hit&&geometry.separated,JSON.stringify(geometry))
   await chapter.click();await page.getByRole('dialog').getByRole('button',{name:'Mark chapter read',exact:true}).waitFor()
   await page.getByRole('dialog').getByRole('button',{name:'Close',exact:true}).click()
  }finally{await ctx.close()}
 }
 // The signed-upgrade fixture enters Journal from the saved Psalm on a
 // short WebView. Verify the whole navigation target stays on screen, not
 // merely that a partially clipped button is present in the DOM.
 for(const [width,height] of [[320,640],[320,568],[393,852],[844,390]]){
  const ctx=await browser.newContext({serviceWorkers:'block',viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:'reduce'}),page=await ctx.newPage()
  try{
   await page.goto(url+'#Ps.22.2/drc')
   await page.getByRole('button',{name:'Psalm 22:2',exact:true}).waitFor()
   await page.getByRole('button',{name:'Save',exact:true}).click()
   await page.getByRole('button',{name:'Saved',exact:true}).waitFor()
   const journal=page.getByRole('button',{name:'Journal',exact:true})
   const geometry=await journal.evaluate(e=>{const r=e.getBoundingClientRect(),n=e.closest('nav').getBoundingClientRect(),reader=e.closest('.reader').getBoundingClientRect();return{hit:e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)),button:[r.top,r.bottom],nav:[n.top,n.bottom],readerBottom:reader.bottom,height:innerHeight}})
   assert.ok(geometry.hit&&geometry.button[0]>=0&&geometry.button[1]<=height+1&&geometry.nav[1]<=height+1&&geometry.readerBottom<=geometry.nav[0]+1,JSON.stringify({width,height,...geometry}))
   await journal.click()
   const sheet=page.getByRole('dialog',{name:'Journal',exact:true})
   await sheet.getByRole('button',{name:'Saved (1)',exact:true}).waitFor()
   await sheet.getByRole('button',{name:'Close',exact:true}).click()
   await sheet.waitFor({state:'hidden'});await page.getByRole('button',{name:'Saved',exact:true}).waitFor()
  }finally{await ctx.close()}
 }
 // A fresh persisted opt-out must keep the full dictionary out of Read startup.
 const optout=await browser.newContext({viewport:{width:393,height:852},serviceWorkers:'block'}),plain=await optout.newPage(),loads=[]
 try{
  await plain.addInitScript(()=>{if(!localStorage.getItem('mappaverbi:read-notes:1'))localStorage.setItem('mappaverbi:read-notes:1','off')})
  plain.on('request',r=>loads.push(r.url()))
  await plain.goto(url+'#'+id+'/cpdv');await plain.locator('h1.verse').waitFor()
  assert.equal(await plain.locator('.read-marker').count(),0)
  assert.equal(await plain.getByRole('button',{name:'Names & places'}).getAttribute('aria-pressed'),'false')
  assert.ok(!loads.some(x=>/\/(dictionaryData|dictionaryDeuterocanonical|ResearchDesk|churchDocuments)-/.test(x)))
  await plain.getByRole('button',{name:'Names & places'}).click();await plain.locator('.read-marker').first().waitFor()
  assert.ok(loads.some(x=>/\/dictionaryData-/.test(x)))
  await plain.getByRole('button',{name:'Names & places'}).click();await plain.reload();await plain.locator('h1.verse').waitFor()
  assert.equal(await plain.getByRole('button',{name:'Names & places'}).getAttribute('aria-pressed'),'false')
  assert.equal(await plain.locator('.read-marker').count(),0)
 }finally{await optout.close()}
 for(const [width,height,touch] of [[360,800,true],[393,852,true],[1440,920,false]]){
  const ctx=await browser.newContext({viewport:{width,height},isMobile:touch,hasTouch:touch,reducedMotion:'reduce'}),page=await ctx.newPage(),foreign=[],errors=[]
  const button=(name,within=page)=>within.getByRole('button',{name,exact:true}),dialog=page.getByRole('dialog',{name:/Annotation:/}),marker=()=>page.locator('h1.verse .read-marker[data-entity-id="'+person+'"]')
  page.on('pageerror',e=>errors.push(e.message));ctx.on('request',r=>{if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==new URL(url).origin)foreign.push(r.url())})
  await ctx.route('**/*',r=>/^https?:/.test(r.request().url())&&new URL(r.request().url()).origin!==new URL(url).origin?r.abort():r.continue())
  try{
   await page.goto(url+'#'+id+'/cpdv');await marker().waitFor();const selected=page.locator('h1.verse')
   assert.equal(await selected.textContent(),db.get(id).cpdv)
   if(!touch){await marker().hover();await page.getByRole('tooltip').getByText(/Son of Hamor/).waitFor();await marker().press('Escape');await page.getByRole('tooltip').waitFor({state:'hidden'});await marker().press('Enter')}else await marker().tap()
   await dialog.getByText(/Son of Hamor/).waitFor();assert.match(await dialog.innerText(),/Genesis 33:19 · CPDV/);assert.equal(await dialog.getAttribute('aria-modal'),'true');assert.equal(await page.locator('.reader').getAttribute('inert'),'');const close=button('Close annotation',dialog);await close.focus();await page.keyboard.press('Shift+Tab');assert.ok(await button('Full dictionary entry',dialog).evaluate(e=>e===document.activeElement));await page.keyboard.press('Tab');assert.ok(await close.evaluate(e=>e===document.activeElement));await page.keyboard.press('/');await dialog.waitFor();assert.equal(await page.getByRole('dialog',{name:'Search scripture'}).count(),0);assert.match(page.url(),/#Gen\.33\.19\/cpdv$/);assert.equal(await dialog.getByRole('link').first().getAttribute('rel'),'noopener noreferrer');const box=await dialog.boundingBox();assert.ok(box&&box.x>=0&&box.y>=0&&box.x+box.width<=width+1&&box.y+box.height<=height+1)
   await page.locator('.read-note-scrim').click({position:{x:1,y:1}});await dialog.waitFor({state:'hidden'});assert.match(page.url(),/#Gen\.33\.19\/cpdv$/)
   if(!touch)assert.ok(await marker().evaluate(e=>e===document.activeElement))
   await marker().focus();await marker().press('Enter');await dialog.waitFor();const full=button('Full dictionary entry',dialog);await full.focus();await full.press('Enter');const dictionary=page.getByRole('dialog',{name:'People & Places',exact:true});await dictionary.waitFor();await button('Close',dictionary).click();await dictionary.waitFor({state:'hidden'});await page.waitForFunction(id=>document.activeElement?.dataset.entityId===id,person);assert.match(page.url(),/#Gen\.33\.19\/cpdv$/)
   // Ordinary text selection never activates an annotation or study.
   await selected.evaluate(e=>{let r=document.createRange();r.selectNodeContents(e);const s=getSelection();s.removeAllRanges();s.addRange(r)})
   await marker().evaluate(e=>e.click());assert.equal(await dialog.count(),0);await page.evaluate(()=>getSelection().removeAllRanges())
   if(touch)for(const name of ['Verse','Chapter','Names & places'])assert.ok((await button(name).boundingBox()).height>=44);await button('Chapter').click();const ch=page.getByRole('region',{name:'Genesis 33 · CPDV'});await ch.waitFor();assert.ok(await ch.evaluate(e=>e.clientHeight>=180&&e.scrollHeight>e.clientHeight));assert.equal(await ch.locator('[data-selected=true] span').first().textContent(),db.get(id).cpdv)
   const cm=ch.locator('[data-selected=true] .read-marker[data-entity-id="'+person+'"]');await cm.click();await dialog.waitFor();const before=await ch.evaluate(e=>e.scrollTop);await button('Close annotation',dialog).click();await dialog.waitFor({state:'hidden'});assert.equal(await ch.evaluate(e=>e.scrollTop),before)
   await cm.focus();await cm.press('Enter');await dialog.waitFor();const chapterScroll=await ch.evaluate(e=>e.scrollTop);await button('Full dictionary entry',dialog).focus();await button('Full dictionary entry',dialog).press('Enter');await dictionary.waitFor();await page.keyboard.press('Escape');await dictionary.waitFor({state:'hidden'});await page.waitForFunction(id=>document.activeElement?.dataset.entityId===id,person);assert.ok(await cm.evaluate(e=>document.activeElement===e));assert.equal(await ch.evaluate(e=>e.scrollTop),chapterScroll);assert.match(page.url(),/#Gen\.33\.19\/cpdv$/)
   await button('Verse').click();await marker().waitFor();assert.match(page.url(),/#Gen\.33\.19\/cpdv$/)
   await button('Names & places').click();await marker().waitFor({state:'hidden'});assert.equal(await selected.textContent(),db.get(id).cpdv);await button('Names & places').click();await marker().waitFor()
   // Real 200% text size, no horizontal overflow in chapter or popover.
   await page.evaluate(()=>document.documentElement.style.fontSize='200%');await button('Chapter').click();await ch.waitFor();assert.ok(await ch.evaluate(e=>e.scrollWidth<=e.clientWidth+2));await ch.locator('[data-selected=true] .read-marker').first().click();await dialog.waitFor();const geometry=await dialog.evaluate(e=>{const r=e.getBoundingClientRect();return{scrollWidth:e.scrollWidth,clientWidth:e.clientWidth,top:r.top,bottom:r.bottom,height:innerHeight}});assert.ok(geometry.scrollWidth<=geometry.clientWidth+2&&geometry.top>=-1&&geometry.bottom<=geometry.height+1,JSON.stringify({width,height,...geometry}));await button('Full dictionary entry',dialog).focus();assert.ok(await button('Full dictionary entry',dialog).evaluate(e=>{const r=e.getBoundingClientRect(),d=e.closest('[role=dialog]').getBoundingClientRect();return r.top>=d.top-1&&r.bottom<=d.bottom+1}));await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});await page.evaluate(()=>document.documentElement.style.fontSize='')
   await button('Verse').click();await marker().waitFor();await page.waitForFunction(()=>navigator.serviceWorker?.controller!=null);await ctx.setOffline(true);await page.reload();await marker().waitFor();await marker().click();await dialog.waitFor();await button('Close annotation',dialog).click()
   await page.goto(url+'#Gen.33.18/web');const city=page.locator('h1.verse .read-marker[data-entity-id="'+place+'"]');await city.waitFor();await city.click();await dialog.getByText(/Shechem/).last().waitFor();await button('Close annotation',dialog).click();assert.equal(await page.locator('h1.verse').textContent(),db.get('Gen.33.18').web)
   await page.goto(url+'#Ps.23.3/drc');await page.locator('h1.verse').waitFor();assert.equal(await page.locator('h1.verse').textContent(),db.get('Ps.23.3').drc);assert.equal(await page.locator('h1.verse .read-marker').count(),0)
   if(touch){await page.setViewportSize({width:844,height:390});for(const name of ['Verse','Chapter','Names & places'])assert.ok((await button(name).boundingBox()).height>=44)}
   assert.deepEqual(foreign,[]);assert.deepEqual(errors,[])
  }finally{await ctx.close()}
 }
 console.log('Read annotations: exact text, touch/hover/keyboard, outside dismissal, chapter scroll, 200% text, offline, person/place and unmapped Psalm passed.')
}
