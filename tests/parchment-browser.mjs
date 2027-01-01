import assert from 'node:assert/strict'
import {loadCorpus} from '../cli/reader.mjs'
const corpus=loadCorpus()
export async function checkParchment(browser,url){
 for(const [width,height,mobile] of [[393,852,true],[1440,920,false]]){
  const context=await browser.newContext({viewport:{width,height},isMobile:mobile,hasTouch:mobile,serviceWorkers:'block',reducedMotion:'reduce'}),page=await context.newPage(),requests=[],foreign=[],errors=[]
  page.on('request',r=>{requests.push(r.url());if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==new URL(url).origin)foreign.push(r.url())});page.on('pageerror',e=>errors.push(e.message))
  const b=(name,scope=page)=>scope.getByRole('button',{name,exact:true}),reader=page.locator('.reader'),texture=scope=>scope.evaluate(el=>getComputedStyle(el).backgroundImage)
  const appearance=async(theme)=>{await b('Reading appearance').first().click();const d=page.getByRole('dialog',{name:'Reading appearance',exact:true});await b(theme,d).click();await b('Close',d).click()}
  try{
   await page.goto(url+'#Gen.33.19/cpdv');await page.locator('h1.verse').waitFor();assert.match(await texture(reader),/(?:valley|portrait)\.webp/);assert.ok(!requests.some(r=>r.includes('paper-grain.png')))
   await appearance('Paper');await page.locator('.app.paper').waitFor();assert.match(await texture(reader),/paper-grain\.png/)
   await page.waitForFunction(()=>performance.getEntriesByType('resource').some(r=>r.name.endsWith('/paper-grain.png')))
   assert.equal(await reader.evaluate(e=>getComputedStyle(e).getPropertyValue('--muted').trim()),'#465748')
   await page.locator('h1.verse .read-marker').first().click();const note=page.getByRole('dialog',{name:/Annotation:/});await note.waitFor();assert.match(await texture(note),/paper-grain\.png/);await b('Close annotation',note).click()
   await b('Chapter').click();const chapter=page.locator('.read-chapter-flow');await chapter.waitFor()
   const row=chapter.locator('[data-verse-id="Gen.33.19"]'),name=row.locator('.read-marker').first(),text=row.locator(':scope > span')
   await name.waitFor();assert.equal(await text.textContent(),corpus.get('Gen.33.19').cpdv)
   const measure=async()=>chapter.evaluate(e=>{
     const outer=e.getBoundingClientRect(),bounds=[...e.querySelectorAll('.read-marker')].map(n=>{const r=n.getBoundingClientRect(),s=getComputedStyle(n);return {fits:r.left>=outer.left-1&&r.right<=outer.right+1,minWidth:s.minWidth,minHeight:s.minHeight,marginStart:s.marginInlineStart,marginEnd:s.marginInlineEnd}})
     return {scrollWidth:e.scrollWidth,clientWidth:e.clientWidth,bounds}
   })
   const verify=async()=>{const m=await measure();assert.ok(m.scrollWidth<=m.clientWidth+1,JSON.stringify({width,height,...m}));assert.ok(m.bounds.length&&m.bounds.every(b=>b.fits&&b.minWidth==='0px'&&b.minHeight==='0px'&&b.marginStart==='0px'&&b.marginEnd==='0px'),JSON.stringify({width,height,...m}))}
   await verify()
   await page.evaluate(()=>document.documentElement.style.fontSize='200%');await verify();assert.equal(await text.textContent(),corpus.get('Gen.33.19').cpdv)
   await name.focus();await page.keyboard.press('Enter');await note.waitFor();await b('Close annotation',note).click();assert.equal(await name.evaluate(e=>document.activeElement===e),true)
   await page.evaluate(()=>document.documentElement.style.fontSize='');await b('Verse').click()
   await page.emulateMedia({contrast:'more'});assert.equal(await texture(reader),'none');await page.emulateMedia({contrast:'no-preference'});assert.match(await texture(reader),/paper-grain\.png/)
   await page.emulateMedia({forcedColors:'active'});assert.equal(await texture(reader),'none');await page.emulateMedia({forcedColors:'none'})
   await appearance('Night');assert.equal(await texture(reader),'none');await appearance('Valley');assert.match(await texture(reader),/(?:valley|portrait)\.webp/)
   await appearance('Paper');await b('Study').click();const study=page.getByRole('dialog',{name:'Bible study'});await study.waitFor();assert.match(await texture(study.locator('.sheet')),/paper-grain\.png/)
   assert.deepEqual(foreign,[]);assert.deepEqual(errors,[])
  }finally{await context.close()}
 }
 // Normal service-worker path: texture remains available offline after install.
 const c=await browser.newContext({viewport:{width:393,height:852}}),p=await c.newPage()
 try{await p.goto(url+'#Gen.33.19/cpdv');await p.getByRole('button',{name:'Reading appearance'}).first().click();const d=p.getByRole('dialog',{name:'Reading appearance'});await d.getByRole('button',{name:'Paper',exact:true}).click();await d.getByRole('button',{name:'Close',exact:true}).click();await p.waitForFunction(()=>navigator.serviceWorker?.controller!=null);await c.setOffline(true);await p.reload();await p.locator('.app.paper').waitFor();assert.match(await p.locator('.reader').evaluate(e=>getComputedStyle(e).backgroundImage),/paper-grain\.png/);const result=await p.evaluate(async()=>{const response=await fetch('./paper-grain.png');return [response.ok,(await response.arrayBuffer()).byteLength]});assert.deepEqual(result,[true,32476])}finally{await c.close()}
 console.log('Original paper: scoped Valley/Night separation, contrast fallback, source card/Study texture, mobile/desktop fit and actual offline tile passed.')
}
