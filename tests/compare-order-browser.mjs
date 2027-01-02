import assert from 'node:assert/strict'
import {compareOrderKey,compareSelectionKey} from '../src/compareOrder.js'
import {loadCorpus} from '../cli/reader.mjs'
const db=loadCorpus(),initial=['drc','vul','cpdv','kjv','web']
const center=async loc=>{const r=await loc.boundingBox();assert.ok(r);return {x:r.x+r.width/2,y:r.y+r.height/2}}
const orderOf=d=>d.locator('[data-compare-edition]').evaluateAll(rows=>rows.map(r=>r.dataset.compareEdition))
const b=(d,name)=>d.getByRole('button',{name,exact:true}),grip=(d,k)=>b(d,'Reorder '+k.toUpperCase()),card=(d,k)=>d.locator('[data-compare-edition='+k+']')
const select=(d,n)=>d.getByRole('combobox',{name:'Bible '+n,exact:true})
async function drag(page,d,from,to,touch){
 const f=grip(d,from),t=grip(d,to),scroll=d.locator('.scroll')
 await f.scrollIntoViewIfNeeded()
 const source=await center(f),sc=await scroll.boundingBox();assert.ok(sc)
 const preview=async()=>{
  const target=await center(t)
  return target
 }
 if(touch){
  const client=await page.context().newCDPSession(page)
  try{
   await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...source,id:1}]})
   const target=await preview()
   // If not reachable without scrolling, move near the scrollport edge,
   // then require the actual target to become visible by auto-scroll.
   if(target.y<sc.y+20||target.y>sc.y+sc.height-32){
    const edge={x:sc.x+sc.width/2,y:target.y<sc.y?sc.y+12:sc.y+sc.height-12}
    await client.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{...edge,id:1}]})
    await page.waitForFunction(k=>{const e=document.querySelector('dialog .scroll'),t=e?.querySelector('[data-compare-edition="'+k+'"] .compare-grip');if(!t)return false;const r=t.getBoundingClientRect(),v=e.getBoundingClientRect();return r.top>=v.top&&r.bottom<=v.bottom-24},to)
   }
   const end=await preview()
   await client.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{...end,id:1}]})
   await d.locator('[data-compare-edition='+to+'][data-drop-target=true]').waitFor()
   await d.locator('.compare-lift').getByText(/Place (after|before)/).waitFor()
   assert.equal(await d.locator('.compare-lift').getAttribute('aria-hidden'),'true')
   assert.equal(await d.locator('.compare-lift').evaluate(e=>getComputedStyle(e).pointerEvents),'none')
   assert.ok((await d.locator('.compare-lift').boundingBox()).width>100)
   await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
  }finally{await client.detach()}
 }else{
  const end=await preview()
  await page.mouse.move(source.x,source.y);await page.mouse.down();await page.mouse.move(end.x,end.y,{steps:8})
  await d.locator('[data-compare-edition='+to+'][data-drop-target=true]').waitFor()
  await d.locator('.compare-lift').getByText(/Place (after|before)/).waitFor()
  await page.mouse.up()
 }
 await d.locator('.compare-lift').waitFor({state:'hidden'})
}
export async function checkCompareOrder(browser,url){
 for(const [width,height,touch] of [[393,852,true],[1440,920,false]]){
  const ctx=await browser.newContext({serviceWorkers:'block',viewport:{width,height},hasTouch:touch,isMobile:touch,reducedMotion:'reduce'}),page=await ctx.newPage(),foreign=[],errors=[]
  page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==new URL(url).origin)foreign.push(r.url())})
  const d=page.getByRole('dialog',{name:'Compare editions'}),open=async()=>{await b(page,'Compare').click();await d.waitFor()}
  try{
   await page.goto(url+'#John.3.16/drc');await open();assert.deepEqual(await orderOf(d),['drc','vul'])
   assert.equal(await select(d,1).locator('option[value=vul]').evaluate(e=>e.disabled),true)
   assert.equal(await select(d,2).locator('option[value=drc]').evaluate(e=>e.disabled),true)
   // Choose two unrelated editions; exact source anchor and actual text do not change.
   await select(d,1).selectOption('kjv');await select(d,2).selectOption('web');assert.deepEqual(await orderOf(d),['kjv','web'])
   assert.equal(await card(d,'kjv').locator('.quote').textContent(),db.get('John.3.16').kjv)
   assert.equal(await card(d,'web').locator('.quote').textContent(),db.get('John.3.16').web)
   assert.match(page.url(),/#John\.3\.16\/drc$/)
   await d.getByRole('checkbox').check();assert.ok(await card(d,'web').locator('mark').count()>0);assert.match(await d.getByRole('checkbox').getAttribute('type'),/checkbox/)
   await drag(page,d,'kjv','web',touch);assert.deepEqual(await orderOf(d),['web','kjv'])
   assert.deepEqual(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),compareOrderKey),['drc','vul','cpdv','web','kjv'])
   await d.getByRole('checkbox',{name:'Highlight English differences from KJV'}).uncheck()
   await d.getByRole('combobox',{name:'Add Bible'}).selectOption('cpdv');assert.deepEqual(await orderOf(d),['web','kjv','cpdv'])
   await b(d,'Remove CPDV').click();assert.deepEqual(await orderOf(d),['web','kjv'])
   await b(d,'All editions').click();assert.deepEqual(await orderOf(d),['drc','vul','cpdv','web','kjv']);assert.equal(await card(d,'drc').getByText('Reading edition',{exact:true}).count(),1)
   assert.equal(await card(d,'drc').locator('.quote').textContent(),db.get('John.3.16').drc)
   await grip(d,'drc').click();const menu=d.getByRole('group',{name:'Move DRC'});await b(menu,'Later').click();assert.deepEqual(await orderOf(d),['vul','drc','cpdv','web','kjv']);assert.ok(await grip(d,'drc').evaluate(e=>e===document.activeElement))
   await grip(d,'drc').press('ArrowDown');assert.deepEqual(await orderOf(d),['vul','cpdv','drc','web','kjv']);assert.match(await d.getByRole('status').textContent(),/DRC moved to position 3 of 5/)
   await b(d,'Compare two').click();assert.deepEqual(await orderOf(d),['vul','cpdv']);await select(d,1).selectOption('kjv');await select(d,2).selectOption('drc');assert.deepEqual(await orderOf(d),['kjv','drc'])
   await b(d,'Later KJV parallel').click();assert.match(await card(d,'kjv').innerText(),/John 3:17/);await grip(d,'drc').press('ArrowUp');assert.deepEqual(await orderOf(d),['drc','kjv']);assert.match(await card(d,'kjv').innerText(),/John 3:17/);assert.equal(await card(d,'drc').locator('.quote').textContent(),db.get('John.3.16').drc)
   const saved=await page.evaluate(key=>localStorage.getItem(key),compareOrderKey);await page.waitForFunction(k=>JSON.parse(localStorage.getItem(k)||'null')?.join(',')==='drc,kjv',compareSelectionKey);await b(d,'Close').click();await open();assert.deepEqual(await orderOf(d),['drc','kjv']);assert.match(page.url(),/#John\.3\.16\/drc$/);await b(d,'Close').click();await page.reload();await open();assert.deepEqual(await orderOf(d),['drc','kjv']);await b(d,'All editions').click();assert.deepEqual(await orderOf(d),JSON.parse(saved));await b(d,'Close').click();await open();assert.deepEqual(await orderOf(d),JSON.parse(saved))
   if(!touch){
    const handle=grip(d,'vul');await handle.scrollIntoViewIfNeeded();const pt=await center(handle)
    await page.mouse.move(pt.x,pt.y);await page.mouse.down();await page.mouse.move(pt.x-24,pt.y+12,{steps:4})
    await d.locator('.compare-lift').waitFor();await page.keyboard.press('Escape')
    await d.locator('.compare-lift').waitFor({state:'hidden'});await d.waitFor();await page.mouse.up()
    assert.equal(await page.evaluate(key=>localStorage.getItem(key),compareOrderKey),saved)
   }
   // Cancel outside without committing or shifting scroll.
   await grip(d,'vul').scrollIntoViewIfNeeded();const before=await d.locator('.scroll').evaluate(e=>e.scrollTop),a=await center(grip(d,'vul'))
   if(touch){const client=await ctx.newCDPSession(page);try{await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...a,id:1}]});await client.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:a.x,y:a.y+30,id:1}]});await client.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]})}finally{await client.detach()}}else{await page.mouse.move(a.x,a.y);await page.mouse.down();await page.mouse.move(1,1,{steps:8});await page.mouse.up()}
   assert.equal(await page.evaluate(key=>localStorage.getItem(key),compareOrderKey),saved);assert.equal(await d.locator('.scroll').evaluate(e=>e.scrollTop),before)
   await page.evaluate(()=>document.documentElement.style.fontSize='200%');assert.ok(await d.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2));await page.evaluate(()=>document.documentElement.style.fontSize='')
   await b(card(d,'kjv'),'Read in KJV').click();await d.waitFor({state:'hidden'});assert.match(page.url(),/#John\.3\.16\/kjv$/)
   await page.goto(url+'#Tob.1.1/drc');await open();if((await orderOf(d)).length<5)await b(d,'All editions').click();assert.equal(await d.locator('article[data-version]').count(),3);await d.getByText(/No separate parallel here in KJV or WEB|No separate parallel here in WEB or KJV/).waitFor();for(const k of ['kjv','web']){await card(d,k).getByText(/no separate text/).waitFor();assert.equal(await card(d,k).getByRole('button',{name:'Read in '+k.toUpperCase()}).count(),0);assert.equal(await card(d,k).getByRole('button',{name:/Study/}).count(),0)}
   await page.goto(url+'#Ps.23.3/drc');await open();if((await orderOf(d)).length>2)await b(d,'Compare two').click();let v=await orderOf(d);if(!v.includes('drc')){await select(d,1).selectOption('drc');v=await orderOf(d)}if(!v.includes('kjv'))await select(d,v.indexOf('drc')===0?2:1).selectOption('kjv');assert.match(await card(d,'drc').innerText(),/Psalm 23:3/);assert.match(await card(d,'kjv').innerText(),/Psalm 24:3/);await b(card(d,'kjv'),'Study Psalm 24:3 · KJV').click();assert.match(page.url(),/#study\/Ps\.24\.3\/kjv/)
   assert.deepEqual(foreign,[]);assert.deepEqual(errors,[])
  }finally{await ctx.close()}
 }
 // 320px and actual 200%: both independent selectors visible, no horizontal
 // overflow, 48px grip and non-drag controls, edge-scroll/lift/drop at zoom.
 const ctx=await browser.newContext({serviceWorkers:'block',viewport:{width:320,height:740},isMobile:true,hasTouch:true,reducedMotion:'reduce'}),p=await ctx.newPage()
 try{
  await p.goto(url+'#John.3.16/drc');await b(p,'Compare').tap();const d=p.getByRole('dialog',{name:'Compare editions'});await select(d,1).selectOption('kjv');await select(d,2).selectOption('web');await p.evaluate(()=>document.documentElement.style.fontSize='200%')
  for(const x of [select(d,1),select(d,2)]){const r=await x.boundingBox();assert.ok(r&&r.height>=48&&r.y>=0&&r.y+r.height<=740)}
  await drag(p,d,'kjv','web',true);assert.deepEqual(await orderOf(d),['web','kjv']);assert.match(p.url(),/#John\.3\.16\/drc$/)
  await grip(d,'web').tap();const menu=d.getByRole('group',{name:'Move WEB'}),later=b(menu,'Later');await later.waitFor();for(const x of [grip(d,'web'),later]){const r=await x.boundingBox();assert.ok(r&&r.height>=48&&r.width>=48)}
  await later.tap();assert.deepEqual(await orderOf(d),['kjv','web']);assert.ok(await d.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2));assert.ok(await grip(d,'web').evaluate(e=>e===document.activeElement&&e.getBoundingClientRect().bottom<=e.closest('.scroll').getBoundingClientRect().bottom+1))
  const quote=card(d,'kjv').locator('.quote');await quote.evaluate(e=>{const r=document.createRange();r.selectNodeContents(e);getSelection().removeAllRanges();getSelection().addRange(r)});assert.ok(await p.evaluate(()=>getSelection().toString().length>0));assert.match(p.url(),/#John\.3\.16\/drc$/)
 }finally{await ctx.close()}
 console.log('Compare independent selectors, actual touch/mouse lift + target, keyboard/menu, cancel, order persistence, exact shifts/missing/Study/Read and 200% passed.')
}
