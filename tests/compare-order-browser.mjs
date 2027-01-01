import assert from 'node:assert/strict'
import {compareOrderKey} from '../src/compareOrder.js'
import {loadCorpus} from '../cli/reader.mjs'
const db=loadCorpus(),initial=['drc','vul','cpdv','kjv','web']
async function touchDrag(page,from,to){
 const client=await page.context().newCDPSession(page)
 try{
  await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:from.x,y:from.y,id:1}]})
  for(const t of [.25,.5,.75,1])await client.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:from.x+(to.x-from.x)*t,y:from.y+(to.y-from.y)*t,id:1}]})
  await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
 }finally{await client.detach()}
}
const center=async loc=>{const r=await loc.boundingBox();assert.ok(r);return {x:r.x+r.width/2,y:r.y+r.height/2}}
export async function checkCompareOrder(browser,url){
 for(const [width,height,touch] of [[393,852,true],[1440,920,false]]){
  const context=await browser.newContext({viewport:{width,height},hasTouch:touch,isMobile:touch,reducedMotion:'reduce'}),page=await context.newPage(),foreign=[],errors=[]
  page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==new URL(url).origin)foreign.push(r.url())})
  const dialog=page.getByRole('dialog',{name:'Compare editions'}),b=(name,scope=dialog)=>scope.getByRole('button',{name,exact:true}),grip=k=>b('Reorder '+k.toUpperCase()),card=k=>dialog.locator('[data-compare-edition='+k+']'),order=()=>dialog.locator('[data-compare-edition]').evaluateAll(rows=>rows.map(r=>r.dataset.compareEdition))
  try{
   await page.goto(url+'#John.3.16/drc');await page.getByRole('button',{name:'Compare',exact:true}).click();await dialog.waitFor();assert.deepEqual(await order(),['drc','vul']);await b('All editions').click();assert.deepEqual(await order(),initial)
   // Actual touch events, or actual mouse pointer drag, bring VUL above DRC.
   assert.ok((await grip('vul').boundingBox()).height>=44);const start=await center(grip('vul')),end=await center(grip('drc'))
   if(touch)await touchDrag(page,start,end);else{await page.mouse.move(start.x,start.y);await page.mouse.down();await page.mouse.move(end.x,end.y,{steps:8});await page.mouse.up()}
   await page.waitForFunction(()=>JSON.parse(localStorage.getItem('mappaverbi:compare-order:1')||'null')?.[0]==='vul');assert.deepEqual(await order(),['vul','drc','cpdv','kjv','web']);assert.equal(await card('drc').getByText('Reading edition',{exact:true}).count(),1);assert.match(page.url(),/#John\.3\.16\/drc$/)
   assert.equal(await card('drc').locator('.quote').textContent(),db.get('John.3.16').drc)
   // Compact menu alternative and keyboard. Focus is restored to moved handle.
   if(touch)await grip('drc').tap();else await grip('drc').click();const menu=dialog.getByRole('group',{name:'Move DRC'});if(touch)await b('Later',menu).tap();else await b('Later',menu).click();assert.deepEqual(await order(),['vul','cpdv','drc','kjv','web']);assert.ok(await grip('drc').evaluate(e=>e===document.activeElement));await grip('drc').press('ArrowDown');assert.deepEqual(await order(),['vul','cpdv','kjv','drc','web']);assert.match(await dialog.getByRole('status').textContent(),/DRC moved to position 4 of 5/)
   // Reorder is a display preference, not a scripture selection or new reference.
   await b('KJV').click();assert.deepEqual(await order(),['kjv','drc']);await b('Later parallel').click();assert.match(await card('kjv').innerText(),/John 3:17/);await grip('drc').press('ArrowUp');assert.deepEqual(await order(),['drc','kjv']);assert.match(await card('kjv').innerText(),/John 3:17/);assert.equal(await card('drc').locator('.quote').textContent(),db.get('John.3.16').drc)
   const saved=await page.evaluate(key=>localStorage.getItem(key),compareOrderKey);assert.ok(saved);await b('Close').click();await page.getByRole('button',{name:'Compare',exact:true}).click();await b('All editions').click();assert.deepEqual(await order(),JSON.parse(saved));await b('Close').click();await page.reload();await page.getByRole('button',{name:'Compare',exact:true}).click();await b('All editions').click();assert.deepEqual(await order(),JSON.parse(saved))
   // Cancel drag outside the list without writing. Move-scroll return preserved.
   await grip('vul').scrollIntoViewIfNeeded();const before=await dialog.locator('.scroll').evaluate(e=>e.scrollTop),a=await center(grip('vul'))
   if(touch){const client=await context.newCDPSession(page);try{await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...a,id:1}]});await client.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:a.x,y:a.y+30,id:1}]});await client.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]})}finally{await client.detach()}}else{await page.mouse.move(a.x,a.y);await page.mouse.down();await page.mouse.move(1,1,{steps:8});await page.mouse.up()}
   assert.equal(await page.evaluate(key=>localStorage.getItem(key),compareOrderKey),saved);assert.equal(await dialog.locator('.scroll').evaluate(e=>e.scrollTop),before)
   await page.evaluate(()=>document.documentElement.style.fontSize='200%');assert.ok(await dialog.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2));await page.evaluate(()=>document.documentElement.style.fontSize='')
   await b('KJV').click();await b('Read in KJV',card('kjv')).click();await dialog.waitFor({state:'hidden'});assert.match(page.url(),/#John\.3\.16\/kjv$/)
   // Missing books and native Psalm numbering remain exact.
   await page.goto(url+'#Tob.1.1/drc');await page.getByRole('button',{name:'Compare',exact:true}).click();await b('All editions').click();assert.equal(await dialog.locator('article[data-version]').count(),3);await dialog.getByText(/No separate parallel here in KJV or WEB/).waitFor();await b('KJV').click();await card('kjv').getByText(/no separate text/).waitFor();assert.equal(await card('kjv').getByRole('button',{name:'Read in KJV'}).count(),0)
   await page.goto(url+'#Ps.23.3/drc');await page.getByRole('button',{name:'Compare',exact:true}).click();await b('KJV').click();assert.match(await card('drc').innerText(),/Psalm 23:3/);assert.match(await card('kjv').innerText(),/Psalm 24:3/);await b('Study Psalm 24:3 · KJV',card('kjv')).click();assert.match(page.url(),/#study\/Ps\.24\.3\/kjv/)
   assert.deepEqual(foreign,[]);assert.deepEqual(errors,[])
  }finally{await context.close()}
 }
 // Long touch drag: actual edge-scroll makes the off-screen final edition reachable.
 const mobile=await browser.newContext({viewport:{width:393,height:852},isMobile:true,hasTouch:true,reducedMotion:'reduce'}),p=await mobile.newPage()
 try{
  await p.goto(url+'#John.3.16/drc');await p.getByRole('button',{name:'Compare',exact:true}).tap();await p.getByRole('button',{name:'All editions',exact:true}).tap()
  const d=p.getByRole('dialog',{name:'Compare editions'}),grip=k=>d.getByRole('button',{name:'Reorder '+k.toUpperCase(),exact:true}),sc=d.locator('.scroll')
  await grip('drc').scrollIntoViewIfNeeded();const from=await center(grip('drc')),r=await sc.boundingBox(),edge={x:r.x+r.width/2,y:r.y+r.height-10}
  const c=await mobile.newCDPSession(p)
  try{
   await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...from,id:1}]});await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{...edge,id:1}]})
   await p.waitForFunction(()=>{const el=document.querySelector('dialog[open] .scroll'),last=el?.querySelector('[data-compare-edition=web]');if(!last)return false;const a=last.getBoundingClientRect(),s=el.getBoundingClientRect();return el.scrollTop>0&&a.top>=s.top&&a.top<s.bottom-60})
   const to=await center(grip('web'));await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{...to,id:1}]});await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
   await p.waitForFunction(()=>JSON.parse(localStorage.getItem('mappaverbi:compare-order:1')||'null')?.at(-1)==='drc');assert.deepEqual(await d.locator('[data-compare-edition]').evaluateAll(rows=>rows.map(r=>r.dataset.compareEdition)),['vul','cpdv','kjv','web','drc']);assert.match(p.url(),/#John\.3\.16\/drc$/)
  }finally{await c.detach()}
 }finally{await mobile.close()}
 // Narrow reflow and non-drag alternative at 200% text, including both controls.
 const narrow=await browser.newContext({viewport:{width:320,height:740},isMobile:true,hasTouch:true,reducedMotion:'reduce'}),np=await narrow.newPage()
 try{
  await np.goto(url+'#John.3.16/drc');await np.getByRole('button',{name:'Compare',exact:true}).tap();const nd=np.getByRole('dialog',{name:'Compare editions'});await nd.getByRole('button',{name:'All editions',exact:true}).tap();await np.evaluate(()=>document.documentElement.style.fontSize='200%')
  const h=nd.getByRole('button',{name:'Reorder DRC',exact:true});await h.tap();const m=nd.getByRole('group',{name:'Move DRC'}),later=m.getByRole('button',{name:'Later'});await later.waitFor();for(const control of [h,later]){const r=await control.boundingBox();assert.ok(r&&r.height>=44&&r.width>=44)}
  await later.tap();assert.equal(await nd.locator('[data-compare-edition]').first().getAttribute('data-compare-edition'),'vul');assert.ok(await nd.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2));assert.ok(await h.evaluate(e=>e===document.activeElement&&e.getBoundingClientRect().bottom<=e.closest('.scroll').getBoundingClientRect().bottom+1))
  const quote=nd.locator('[data-compare-edition=drc] .quote');await quote.evaluate(e=>{const r=document.createRange();r.selectNodeContents(e);getSelection().removeAllRanges();getSelection().addRange(r)});assert.ok(await np.evaluate(()=>getSelection().toString().length>0));assert.match(np.url(),/#John\.3\.16\/drc$/)
 }finally{await narrow.close()}
 console.log('Compare order actual touch/mouse drag, keyboard/menu, cancel, order persistence, exact shifts/missing/Study/Read and 200% passed.')
}
