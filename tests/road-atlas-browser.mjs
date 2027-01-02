import assert from 'node:assert/strict'
import {placeReferencesFor} from '../src/placeReferences.js'
import {loadCorpus} from '../cli/reader.mjs'
const db=loadCorpus()
export async function checkRoadAtlas(browser,url,{screenshots=false}={}){
 for(const [width,height,touch] of [[1440,960,false],[393,852,true],[320,640,true],[844,390,true]]){
  const c=await browser.newContext({serviceWorkers:'block',viewport:{width,height},isMobile:touch,hasTouch:touch,reducedMotion:'reduce'}),p=await c.newPage(),foreign=[],errors=[]
  p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==new URL(url).origin)foreign.push(r.url())})
  const d=p.getByRole('dialog',{name:'Historical atlas',exact:true}),b=(name,scope=d)=>scope.getByRole('button',{name,exact:true})
  try{
   const edition=width===1440?'kjv':'drc';await p.goto(url+'#John.3.16/'+edition);await b('Atlas',p).click()
   await d.getByRole('combobox',{name:'Map collection',exact:true}).selectOption('road-comparison')
   await d.getByRole('heading',{name:'Roads across time',exact:true}).waitFor()
   const chart=d.locator('.chart'),canvas=chart.getByRole('img',{name:/Map of selected places/})
   await chart.locator('canvas').waitFor();await p.waitForFunction(()=>document.querySelector('.road-atlas .chart')?.dataset.mapDetail==='ready')
   assert.equal(await chart.getAttribute('data-road-modern'),'399');assert.equal(await chart.getAttribute('data-road-historical'),'220')
   const center=await chart.getAttribute('data-map-center'),zoom=await chart.getAttribute('data-map-zoom'),initial=await canvas.evaluate(e=>e.toDataURL())
   if(screenshots)await p.screenshot({path:'test-results/road-atlas-blend-'+width+'.png'})
   await b('Modern').click();assert.equal(await chart.getAttribute('data-road-historical'),null);assert.equal(await chart.getAttribute('data-road-modern'),'399')
   assert.equal(await chart.getAttribute('data-map-center'),center);assert.equal(await chart.getAttribute('data-map-zoom'),zoom);assert.notEqual(await canvas.evaluate(e=>e.toDataURL()),initial)
   if(screenshots&&width===393)await p.screenshot({path:'test-results/road-atlas-modern-393.png'})
   await d.getByRole('searchbox',{name:'Search road atlas places'}).fill('Jerusalem')
   const place=d.getByRole('combobox',{name:'Road atlas place',exact:true})
   await place.selectOption('modern-1159151203')
   await d.getByRole('link',{name:/Natural Earth place 1159151203/}).waitFor();assert.equal(await d.locator('.place-reference-index').count(),0)
   await b('Historical').click();assert.equal(await chart.getAttribute('data-road-modern'),null)
   assert.equal(await chart.getAttribute('data-map-center'),center)
   await place.selectOption('ancient-687928');await d.getByRole('link',{name:/Pleiades place 687928/}).waitFor()
   await d.getByText('Featured Scripture · '+edition.toUpperCase(),{exact:true}).waitFor()
   await b('Luke 2:41').click();const study=p.getByRole('dialog',{name:'Bible study',exact:true});await study.waitFor();assert.match(p.url(),new RegExp('#study/Luke\\.2\\.41/'+edition));await b('Back',study).click();await d.getByRole('link',{name:/Pleiades place 687928/}).waitFor()
   await d.locator('summary').filter({hasText:'Layers & historical dates'}).click()
   const filter=d.getByRole('combobox',{name:'Historical date scope'})
   await filter.selectOption('first');assert.equal(await chart.getAttribute('data-road-historical'),'13')
   await d.getByRole('combobox',{name:'Historical road segment'}).selectOption('6806')
   await d.getByRole('link',{name:/Itiner-e record 6806/}).waitFor()
   assert.equal(await d.getByRole('link',{name:/Itiner-e record 6806/}).getAttribute('href'),'https://itiner-e.org/route-segment/6806')
   await d.getByText('Source date overlaps 1–100 CE',{exact:true}).waitFor();await d.getByText(/Possible earlier span: 1 year.*Possible later span: 0 \(source field; meaning not established\)/).waitFor()
   await filter.selectOption('all');assert.equal(await chart.getAttribute('data-road-historical'),'445')
   await d.getByRole('combobox',{name:'Historical road segment'}).selectOption('1182');await d.getByText('Other dated start/formalization or end',{exact:true}).waitFor()
   await d.getByRole('checkbox',{name:'Roman-period roads'}).uncheck();assert.equal(await chart.getAttribute('data-road-historical'),null)
   await d.getByRole('checkbox',{name:'Roman-period roads'}).check()
   await filter.selectOption('focus');await d.locator('summary').filter({hasText:'Layers & historical dates'}).click()
   await b('Blend').click();const slider=d.getByRole('slider',{name:'Historical road opacity percentage'})
   await slider.focus();await p.keyboard.press('Home');assert.equal(await chart.getAttribute('data-road-historical'),null)
   await p.keyboard.press('End');assert.equal(await chart.getAttribute('data-road-modern'),null)
   await p.keyboard.press('ArrowLeft');assert.equal(await chart.getAttribute('data-road-modern'),'399')
   await b('Zoom in').scrollIntoViewIfNeeded();await b('Zoom in').click();await p.waitForFunction(()=>Number(document.querySelector('.road-atlas .chart').dataset.mapZoom)>1)
   const zoomed=await chart.getAttribute('data-map-zoom'),before=await chart.getAttribute('data-map-center')
   await canvas.focus();await p.keyboard.press('ArrowRight');await p.waitForFunction(x=>document.querySelector('.road-atlas .chart').dataset.mapCenter!==x,before)
   const moved=await chart.getAttribute('data-map-center');await b('Modern').click();assert.equal(await chart.getAttribute('data-map-center'),moved);assert.equal(await chart.getAttribute('data-map-zoom'),zoomed)
   if(touch&&width===393){
    await canvas.scrollIntoViewIfNeeded();const r=await canvas.boundingBox(),y=Math.min(height-60,r.y+Math.min(180,r.height/2)),x=r.x+r.width/2
    const client=await c.newCDPSession(p);try{
     await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:x-30,y,id:1},{x:x+30,y,id:2}]})
     await client.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x-60,y,id:1},{x:x+60,y,id:2}]})
     await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
    }finally{await client.detach()}
    await p.waitForFunction(z=>Number(document.querySelector('.road-atlas .chart').dataset.mapZoom)>Number(z),zoomed)
   }
   if(width===320){await p.evaluate(()=>document.documentElement.style.fontSize='200%');assert.ok(await d.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2));await b('Zoom in').scrollIntoViewIfNeeded();const rect=await b('Zoom in').boundingBox();assert.ok(rect&&rect.width>=48&&rect.height>=48);const priorZoom=await chart.getAttribute('data-map-zoom');await b('Zoom in').click();await p.waitForFunction(z=>Number(document.querySelector('.road-atlas .chart').dataset.mapZoom)>Number(z),priorZoom);if(screenshots)await p.screenshot({path:'test-results/road-atlas-320-200.png'})}
   await b('Blend').click();await d.getByRole('searchbox',{name:'Search road atlas places'}).fill('Bethlehem');await place.selectOption('ancient-687856')
   const references=d.getByRole('region',{name:'Scripture references at Bethlehem of Judah / Judea',exact:true})
   await references.waitFor();assert.equal(await d.locator('.road-featured').count(),0)
   const expected=placeReferencesFor(db,'Bethlehem',edition)
   assert.match(await references.locator('.place-reference-count').textContent(),new RegExp(String(expected.counts.named+expected.counts.people)))
   const featured=references.getByRole('button',{name:/^Luke 2:4–7/})
   await featured.scrollIntoViewIfNeeded();await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
   const savedView=[await chart.getAttribute('data-map-center'),await chart.getAttribute('data-map-zoom'),await slider.inputValue()]
   await featured.click()
   const chapter=p.getByRole('dialog',{name:'Luke 2 · '+edition.toUpperCase(),exact:true});await chapter.waitFor()
   assert.equal(await chapter.locator('.chapter-verse .line.current sup, .chapter-verse .line.current .verse-number-control').textContent(),'4')
   await b('Back',chapter).click();await references.waitFor()
   assert.deepEqual([await chart.getAttribute('data-map-center'),await chart.getAttribute('data-map-zoom'),await slider.inputValue()],savedView)
   const named=references.locator('details').filter({has:p.getByText('Named place references · 37',{exact:true})}).first();await named.locator(':scope>summary').click()
   const exact=named.getByRole('button',{name:edition==='drc'?/^1 Kings \(1 Samuel\) 16:4/:/^1 Samuel 16:4/})
   const rect=await exact.boundingBox();assert.ok(rect&&rect.height>=48);await exact.click()
   const samuel=p.getByRole('dialog',{name:'1 Samuel 16 · '+edition.toUpperCase(),exact:true});await samuel.waitFor()
   assert.equal(await samuel.locator('.chapter-verse .line.current sup, .chapter-verse .line.current .verse-number-control').textContent(),'4')
   await b('Back',samuel).click();await references.waitFor()
   assert.deepEqual([await chart.getAttribute('data-map-center'),await chart.getAttribute('data-map-zoom'),await slider.inputValue()],savedView)
   await references.getByText('Different, uncertain or variant names · 5',{exact:true}).click();await references.getByText(/different Bethlehem, not this map pin/).waitFor()
   assert.equal(await references.getByRole('button',{name:/^Joshua 19:15/}).count(),1)
   assert.deepEqual(foreign,[]);assert.deepEqual(errors,[])
   console.log('Road atlas modes, aligned center, date filters, source IDs, touch/keyboard, place/Study Back passed',width,height)
  }finally{await c.close()}
 }
 const c=await browser.newContext({viewport:{width:393,height:852}}),p=await c.newPage()
 try{await p.goto(url+'#John.3.16/drc');await p.getByRole('button',{name:'Atlas',exact:true}).click();await p.waitForFunction(()=>navigator.serviceWorker?.controller!=null);await c.setOffline(true);const d=p.getByRole('dialog',{name:'Historical atlas'});await d.getByRole('combobox',{name:'Map collection'}).selectOption('road-comparison');await d.getByRole('heading',{name:'Roads across time'}).waitFor();assert.equal(await d.locator('.chart').getAttribute('data-road-historical'),'220');await d.getByRole('button',{name:'Historical',exact:true}).click();assert.equal(await d.locator('.chart').getAttribute('data-road-modern'),null)}
 finally{await c.close()}
 console.log('Local road geometry, attribution cards and overlay modes work offline')
}
