import assert from 'node:assert/strict'
import {placeReferencesFor} from '../src/placeReferences.js'
import {loadCorpus} from '../cli/reader.mjs'
const db=loadCorpus(),btn=(scope,name)=>scope.getByRole('button',{name,exact:typeof name==='string'})
export async function checkPlaceReferences(browser,url){
  for(const [viewport,edition,touch,largeText] of [[{width:1440,height:960},'kjv',false,false],[{width:393,height:852},'drc',true,false],[{width:320,height:640},'drc',true,true]]){
    const context=await browser.newContext({viewport,isMobile:touch,hasTouch:touch,serviceWorkers:'block'})
    try{
      const page=await context.newPage(),errors=[],requests=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()))
      await page.goto(url+'#Luke.2.4/'+edition);if(largeText)await page.addStyleTag({content:'html{font-size:200% !important}'});await btn(page,'Luke 2:4').waitFor();await btn(page,'Atlas').click()
      const atlas=page.getByRole('dialog',{name:'Historical atlas'});await atlas.getByRole('combobox',{name:'Map collection'}).selectOption('gospel')
      await atlas.getByRole('searchbox',{name:'Search places'}).fill('Bethlehem');await btn(atlas.getByLabel('Place search results'),'Bethlehem').click()
      const panel=atlas.getByRole('region',{name:'Scripture references at Bethlehem of Judah / Judea'}),chart=atlas.locator('.atlas-map .chart')
      await panel.getByRole('heading',{name:'Scripture references'}).waitFor();await chart.locator('canvas').waitFor();assert.ok(await chart.boundingBox())
      const expected=placeReferencesFor(db,'Bethlehem',edition)
      if(touch&&!largeText){await panel.getByRole('heading',{name:'Scripture references'}).scrollIntoViewIfNeeded();await page.screenshot({path:'test-results/place-reference-mobile-overview.png',animations:'disabled'})}
      assert.match(await panel.locator('.place-reference-count').textContent(),new RegExp(String(expected.counts.named+expected.counts.people)))
      await btn(panel,/^Luke 2:4–7/).click();const chapter=page.getByRole('dialog',{name:'Luke 2 · '+edition.toUpperCase(),exact:true});await chapter.waitFor()
      assert.equal(await chapter.locator('.chapter-verse .line.current sup, .chapter-verse .line.current .verse-number-control').textContent(),'4')
      await btn(chapter,'Back').click();await panel.waitFor();assert.equal(await atlas.getByRole('combobox',{name:'Map collection'}).inputValue(),'gospel')
      await btn(atlas,'Zoom in').click();await page.waitForFunction(()=>Number(document.querySelector('.atlas-map .chart')?.dataset.mapZoom)>1);const zoom=await chart.getAttribute('data-map-zoom')
      const named=panel.locator('details').filter({has:page.getByText('Named place references · 37',{exact:true})}).first();await named.locator(':scope>summary').click();assert.equal(await named.locator('.place-reference-row').count(),37)
      if(touch&&!largeText){await named.locator(':scope>summary').scrollIntoViewIfNeeded();await page.screenshot({path:'test-results/place-reference-mobile-named.png',animations:'disabled'})}
      const target=named.getByRole('button',{name:edition==='drc'?/^1 Kings \(1 Samuel\) 16:4/:/^1 Samuel 16:4/});await target.waitFor()
      if(touch){for(const el of [target,named.locator(':scope>summary')]){await el.scrollIntoViewIfNeeded();const rect=await el.boundingBox();assert.ok(rect&&rect.height>=48&&rect.width>=48,JSON.stringify(rect))}}
      await target.click();const samuel=page.getByRole('dialog',{name:'1 Samuel 16 · '+edition.toUpperCase(),exact:true});await samuel.waitFor();assert.equal(await samuel.locator('.chapter-verse .line.current sup, .chapter-verse .line.current .verse-number-control').textContent(),'4')
      await btn(samuel,'Back').click();await panel.waitFor();assert.equal(await chart.getAttribute('data-map-zoom'),zoom)
      const disambiguation=panel.locator('details').filter({has:page.getByText('Different, uncertain or variant names · 5',{exact:true})}).first();await disambiguation.locator(':scope>summary').click();await disambiguation.getByText(/different Bethlehem, not this map pin/).waitFor();assert.equal(await disambiguation.getByRole('button',{name:/^Joshua 19:15/}).count(),1)
      const sources=panel.locator('details').filter({has:page.getByText('Coverage & sources',{exact:true})}).first();await sources.locator(':scope>summary').click();if(edition==='kjv')await sources.getByText(/No reviewed name form in this edition/).waitFor()
      const sourceLink=sources.getByRole('link',{name:/USCCB · Joshua/});assert.ok(await sourceLink.getAttribute('href'));if(touch){await sourceLink.scrollIntoViewIfNeeded();const r=await sourceLink.boundingBox();assert.ok(r&&r.height>=48&&r.width>=48,JSON.stringify(r))}
      if(largeText){assert.ok(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+1&&Array.from(el.querySelectorAll('button,summary,a')).filter(n=>n.getClientRects().length).every(n=>{const r=n.getBoundingClientRect(),p=el.getBoundingClientRect();return r.left>=p.left-1&&r.right<=p.right+1&&r.height>=48&&r.width>=48})));await page.screenshot({path:'test-results/place-reference-mobile-large-text.png',animations:'disabled'})}
      assert.equal(requests.filter(r=>new URL(r).origin!==new URL(url).origin).length,0)
      if(touch&&!largeText){await panel.scrollIntoViewIfNeeded();await page.screenshot({path:'test-results/place-reference-mobile.png',animations:'disabled'})}
      await atlas.getByRole('searchbox',{name:'Search places'}).fill('Jerusalem');await btn(atlas.getByLabel('Place search results'),'Jerusalem').click();await atlas.getByText(/full name-occurrence review is not yet available/).waitFor();assert.equal(await panel.count(),0);assert.ok(await chart.locator('canvas').count())
      assert.deepEqual(errors,[]);console.log('Bethlehem exact edition/native refs, distinct places and map Back passed',edition,largeText?'200%':'standard')
    }finally{await context.close()}
  }
}
