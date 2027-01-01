import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
import {loadCorpus} from '../cli/reader.mjs'
import {loadDictionary} from '../src/dictionary.js'
import {exactParts} from '../src/dictionaryDisplay.js'
import {groupIdentityParts,entityPresentation,entityPassages} from '../src/entityPresentation.js'
const jesus='person-step-c3bf99855080c4f3ec093537',david='person-step-9a228b4f1e01022d029b8489',abraham='person-step-b0aa2d7a3f65aa38e4251fd1'
const assertText=(text,pattern)=>assert.match(text,pattern)
// Use the existing browser runner's isolated browser and canonical URL.
export async function checkEntityProfileUI(b,u){
 const db=loadCorpus(),service=await loadDictionary()
 const snapshots='test-results/entity-ui/'
 await mkdir(snapshots,{recursive:true})
 for(const edition of ['drc','vul','cpdv','kjv','web']){
  const c=await b.newContext({viewport:{width:393,height:852},isMobile:true,hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'}),p=await c.newPage(),foreign=[],errors=[]
  p.on('request',r=>{if(!r.url().startsWith(u))foreign.push(r.url())});p.on('pageerror',e=>errors.push(e.message))
  await p.goto(u+'#Matt.1.1/'+edition)
  const verse=p.locator('h1.verse'),markers=verse.locator('.read-marker')
  await markers.first().waitFor();assert.equal(await verse.textContent(),db.get('Matt.1.1')[edition])
  const actual=groupIdentityParts(exactParts(db.get('Matt.1.1')[edition],service.annotationsForVerse(db,'Matt.1.1',edition))).filter(x=>x.hit)
  assert.equal(actual.length,3);assert.equal(await markers.count(),3);assert.deepEqual(await markers.evaluateAll(xs=>xs.map(x=>x.textContent)),actual.map(x=>x.text))
  if(edition==='vul')assert.equal(actual.find(x=>x.hit.entityId===jesus).text,'Jesu Christi')
  if(edition==='drc')await p.screenshot({path:snapshots+'matthew1-drc.png'})
  for(const [id,why,identity] of [[david,/royal descent|royal line/i,/king of Israel and Judah/i],[jesus,/covenant and royal lineage/i,/central person of the Gospels/i],[abraham,/ancestral covenant/i,/patriarch named in Genesis/i]]){
   const marker=verse.locator('.read-marker[data-entity-id="'+id+'"]')
   const natural=await marker.boundingBox();assert.ok(natural.width>=48,edition+' inline name readable target')
   await marker.click()
   const dialog=p.locator('.read-note-popover.pinned');await dialog.waitFor()
   const text=await dialog.innerText();assertText(text,identity);assertText(text,why);assert.ok(!text.includes('Profile not yet researched'))
   if(id===jesus){assertText(text,/anointed one.*(?:title|not Jesus’s surname)/is);assert.equal((text.match(/anointed one/gi)||[]).length,1,'title meaning is explained once')}
   if(id===david&&edition==='drc'){assertText(text,/2 Kings in DRC/);assert.equal(await dialog.getByRole('link',{name:'USCCB: 2 Samuel 7'}).getAttribute('href'),'https://bible.usccb.org/bible/2samuel/7')}
   const full=dialog.getByRole('button',{name:'Full dictionary entry'}),close=dialog.getByRole('button',{name:'Close annotation'})
   for(const x of [full,close,...await dialog.locator('.entity-passage').all()]){const r=await x.boundingBox();assert.ok(r.width>=48&&r.height>=48,JSON.stringify(r))}
   const visible=await full.evaluate(x=>{const a=x.getBoundingClientRect(),b=x.closest('[role=dialog]').getBoundingClientRect();return a.top>=b.top-1&&a.bottom<=b.bottom+1});assert.ok(visible,'sticky full entry remains reachable')
   if(edition==='drc'||(edition==='vul'&&id===jesus))await p.screenshot({path:snapshots+edition+'-'+id+'.png'})
   if(edition==='drc'&&id===david){
    await full.click();const detail=p.getByRole('dialog',{name:'People & Places'});await detail.getByRole('heading',{name:'David',exact:true}).waitFor()
    assertText(await detail.innerText(),/king of Israel and Judah/);assertText(await detail.innerText(),/royal descent/)
    await p.screenshot({path:snapshots+'david-detail-drc.png'})
    const headClose=detail.getByRole('button',{name:'Close',exact:true});assert.ok((await headClose.boundingBox()).width>=48)
    await headClose.click();await detail.waitFor({state:'hidden'})
   }else await close.click()
   assert.match(p.url(),new RegExp('#Matt\\.1\\.1/'+edition+'$'));assert.equal(await verse.textContent(),db.get('Matt.1.1')[edition])
   await p.waitForFunction(id=>document.activeElement?.dataset.entityId===id,id)
  }
  // Verified cited passage opens actual selected edition; close returns to
  // the original Reader rather than changing the saved reading selection.
  if(edition==='drc'){
   await verse.locator('.read-marker[data-entity-id="'+david+'"]').click()
   const dlg=p.locator('.read-note-popover.pinned')
   await dlg.getByRole('button',{name:/2 Samuel 7:12/}).click()
   const study=p.getByRole('dialog',{name:'2 Samuel 7:12',exact:true});await study.waitFor()
   assert.match(p.url(),/#study\/2Sam\.7\.12\/drc/)
   await study.getByRole('button',{name:'Close',exact:true}).click()
   await verse.waitFor();assert.match(p.url(),/#Matt\.1\.1\/drc$/)
  }
  assert.deepEqual(foreign,[]);assert.deepEqual(errors,[]);await c.close()
 }
 // Actual 320px + 200% root font: close/footer remain reachable; focus and
 // scrolling are real, no horizontal clipping. Chapter popup preserves scroll.
 {
 const c=await b.newContext({viewport:{width:320,height:640},isMobile:true,hasTouch:true,serviceWorkers:'block'}),p=await c.newPage()
 await p.goto(u+'#Matt.1.1/drc');await p.locator('.read-marker[data-entity-id="'+david+'"]').waitFor()
 await p.evaluate(()=>document.documentElement.style.fontSize='200%')
 await p.locator('h1.verse .read-marker[data-entity-id="'+david+'"]').click()
 const d=p.locator('.read-note-popover.pinned');await d.waitFor();const geom=await d.evaluate(e=>{const r=e.getBoundingClientRect();return {fit:r.top>=0&&r.bottom<=innerHeight,overflow:e.scrollWidth>e.clientWidth+1}})
 assert.ok(geom.fit&&!geom.overflow,JSON.stringify(geom));await p.screenshot({path:snapshots+'david-200-percent.png'})
 const full=d.getByRole('button',{name:'Full dictionary entry'});await full.focus();assert.ok(await full.evaluate(x=>{const a=x.getBoundingClientRect(),b=x.closest('[role=dialog]').getBoundingClientRect();return a.top>=b.top-1&&a.bottom<=b.bottom+1}))
 await p.keyboard.press('Escape');await d.waitFor({state:'hidden'})
 await p.evaluate(()=>document.documentElement.style.fontSize='')
 await p.getByRole('button',{name:'Chapter',exact:true}).click()
 const chapter=p.getByRole('region',{name:'Matthew 1 · DRC'});await chapter.waitFor()
 const marker=chapter.locator('[data-selected=true] .read-marker[data-entity-id="'+david+'"]');await marker.click()
 const before=await chapter.evaluate(e=>e.scrollTop);await p.getByRole('button',{name:'Close annotation'}).click();assert.equal(await chapter.evaluate(e=>e.scrollTop),before)
 await c.close()
 }
 // Catalog-only and previously curated profiles preserve honest distinction.
 {
 const p=await b.newPage({viewport:{width:393,height:852}});await p.goto(u+'#Gen.10.1/drc')
 await p.getByRole('button',{name:/Annotation: Japheth/}).click();const d=p.locator('.read-note-popover.pinned')
 assertText(await d.innerText(),/Profile not yet researched/)
 assert.ok(!(await d.innerText()).includes('Person record in the STEP'))
 assert.ok(await d.locator('.entity-passage').count()>0)
 await p.screenshot({path:snapshots+'catalogue-fallback.png'})
 await d.getByRole('button',{name:'Full dictionary entry'}).click()
 const detail=p.getByRole('dialog',{name:'People & Places'});await detail.waitFor();assertText(await detail.innerText(),/Profile not yet researched/);assert.ok(await detail.getByText(/Indexed passages to explore/).count())
 await p.close()
 }
 // Known general profile, but unreviewed occurrence: do not imply the
 // Matthew-1 editorial explanation was reviewed for John 1:17.
 {
 const p=await b.newPage({viewport:{width:393,height:852}})
 await p.goto(u+'#John.1.17/drc');await p.getByRole('button',{name:'Annotation: Jesus Christ · person',exact:true}).click()
 const d=p.locator('.read-note-popover.pinned');assert.match(await d.innerText(),/Occurrence context not yet researched/);assert.ok(!(await d.innerText()).includes('Why here?'))
 await d.getByRole('button',{name:'Full dictionary entry'}).click()
 const detail=p.getByRole('dialog',{name:'People & Places'});await detail.waitFor()
 assert.match(await detail.innerText(),/General identity profile.*contextual relevance is not yet researched/);assert.ok(!(await detail.innerText()).includes('Why here?'))
 assert.equal(await detail.locator('.dictionary-references').getAttribute('open'),null)
 await p.close()
 }
 // Mary Magdalene is a distinct researched person; the old erroneous
 // Magadan marker must not be attached to her name in Matthew 27/28.
 for(const edition of ['drc','vul','cpdv','kjv','web']){
  const p=await b.newPage({viewport:{width:393,height:852}})
  await p.goto(u+'#Matt.28.1/'+edition)
  const expected=service.annotationsForVerse(db,'Matt.28.1',edition)
  const mary=expected.find(h=>/Magdalen/i.test(h.title)&&h.kind==='person');assert.ok(mary,edition)
  assert.ok(!expected.some(h=>/Magadan/i.test(h.title)))
  const marker=p.locator('h1.verse .read-marker[data-entity-id="'+mary.entityId+'"]');await marker.waitFor()
  assert.equal(await p.locator('h1.verse').textContent(),db.get('Matt.28.1')[edition])
  await marker.click();const d=p.locator('.read-note-popover.pinned');await d.waitFor()
  assert.match(await d.innerText(),/Mary Magdalene/i);assert.match(await d.innerText(),/Why here\?/);assert.ok(!(await d.innerText()).includes('Magadan'))
  if(edition==='drc')await p.screenshot({path:snapshots+'mary-magdalene-drc.png'})
  await d.getByRole('button',{name:'Close annotation'}).click();assert.match(p.url(),new RegExp('#Matt\\.28\\.1/'+edition+'$'));await p.close()
 }
 // Real mouse selection across interactive inline controls must preserve
 // original verse text; no invisible markers or title/punctuation insertion.
 {
 const p=await b.newPage({viewport:{width:1440,height:900}})
 await p.goto(u+'#Matt.1.1/drc');await p.locator('h1.verse .read-marker').first().waitFor()
 const points=await p.locator('h1.verse').evaluate(el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];while(w.nextNode())if(w.currentNode.length)nodes.push(w.currentNode);const r=document.createRange();r.setStart(nodes[0],0);r.setEnd(nodes[0],1);const a=r.getBoundingClientRect();r.setStart(nodes.at(-1),nodes.at(-1).length-1);r.setEnd(nodes.at(-1),nodes.at(-1).length);const z=r.getBoundingClientRect();return [[a.left,a.top+a.height/2],[z.right,z.top+z.height/2]]})
 await p.mouse.move(...points[0]);await p.mouse.down();await p.mouse.move(...points[1],{steps:35});await p.mouse.up()
 assert.equal(await p.evaluate(()=>getSelection().toString()),db.get('Matt.1.1').drc)
 assert.equal(await p.locator('.read-note-popover.pinned').count(),0)
 await p.close()
 }
 console.log('Real educational profile/context/citation, exact grouped names (five editions), fallback, 48px actions, 200%, focus, chapter scroll and exact reference Back passed.')
}
