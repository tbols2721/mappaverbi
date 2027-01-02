import assert from 'node:assert/strict'
import {baptistVerses} from '../src/johnBaptistAtlas.js'
import {loadCorpus} from '../cli/reader.mjs'
import {readingModeKey} from '../src/readingMode.js'
import {baptistDictionaryIdentity} from '../src/johnBaptistAtlas.js'
const db=loadCorpus()
const btn=(scope,name)=>scope.getByRole('button',{name,exact:true})
export async function checkBaptistAtlas(browser,url){
  for(const [label,viewport,touch] of [['desktop',{width:1440,height:960},false],['mobile',{width:393,height:852},true]]){
    const c=await browser.newContext({viewport,isMobile:touch,hasTouch:touch,serviceWorkers:'block'})
    try{
      const p=await c.newPage(),errors=[],requests=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>requests.push(r.url()))
      await p.goto(url+'#Luke.9.7/drc');await btn(p,'Luke 9:7').waitFor()
      assert.equal(requests.filter(r=>/\/johnBaptistAtlas-.*\.js/.test(r)).length,0)
      await btn(p,'Atlas').click();const atlas=p.getByRole('dialog',{name:'Historical atlas',exact:true})
      await atlas.getByRole('combobox',{name:'Map collection'}).selectOption('john-baptist')
      const event=atlas.getByRole('combobox',{name:'John atlas event'}),filter=atlas.getByRole('combobox',{name:'John atlas evidence'}),edition=atlas.getByRole('combobox',{name:'John atlas edition'})
      await event.waitFor();assert.ok(requests.some(r=>/\/johnBaptistAtlas-.*\.js/.test(r)))
      const map=atlas.locator('.atlas-map'),chart=map.locator('.chart');await chart.locator('canvas').waitFor()
      const mapBox=await chart.boundingBox();assert.ok(mapBox.width>=220&&mapBox.height>=300)
      await filter.selectOption('named');await edition.selectOption('kjv');await event.selectOption('death')
      const verses=atlas.getByRole('group',{name:'Select verse'}),expected=baptistVerses(db,'kjv','death').filter(r=>r.category==='named')
      assert.equal(await verses.getByRole('button').count(),expected.length)
      const luke=verses.getByRole('button',{name:/^Luke 9:7/});await luke.click();assert.equal(await luke.getAttribute('aria-pressed'),'true')
      await btn(atlas,'Zoom in').click();await p.waitForFunction(()=>Number(document.querySelector('.baptist-atlas .chart')?.dataset.mapZoom)>1)
      const zoom=await chart.getAttribute('data-map-zoom');await btn(atlas,'Study selected verse').click()
      await p.getByRole('dialog',{name:'Luke 9:7',exact:true}).waitFor();assert.match(p.url(),/#study\/Luke\.9\.7\/kjv/)
      await btn(p.getByRole('dialog'), 'Back').click();await atlas.waitFor();assert.equal(await edition.inputValue(),'kjv');assert.equal(await event.inputValue(),'death');assert.equal(await filter.inputValue(),'named');assert.equal(await luke.getAttribute('aria-pressed'),'true');assert.equal(await chart.getAttribute('data-map-zoom'),zoom)
      await edition.selectOption('drc');const drcLuke=verses.getByRole('button',{name:/^Luke 9:8/});assert.equal(await drcLuke.getAttribute('aria-pressed'),'true');await atlas.getByText(/not an exact one-to-one verse/).waitFor();assert.equal(await chart.getAttribute('data-map-zoom'),zoom);assert.equal(await event.inputValue(),'death');assert.equal(await filter.inputValue(),'named')
      await edition.selectOption('kjv');assert.equal(await luke.getAttribute('aria-pressed'),'true')
      await edition.selectOption('web');await verses.getByRole('button',{name:/^Mark 6:27/}).click();await edition.selectOption('kjv');await atlas.getByText(/no substitute opened/).waitFor();assert.equal(await verses.locator('[aria-pressed=true]').count(),0);assert.equal(await btn(atlas,'Study selected verse').count(),0)
      await filter.selectOption('context');await event.selectOption('elijah-allusion');await verses.getByRole('button',{name:/^Mark 9:11/}).click();await edition.selectOption('drc');assert.equal(await verses.getByRole('button',{name:/^Mark 9:10/}).getAttribute('aria-pressed'),'true');await edition.selectOption('kjv');assert.equal(await verses.getByRole('button',{name:/^Mark 9:11/}).getAttribute('aria-pressed'),'true')
      await filter.selectOption('named');await edition.selectOption('drc');await event.selectOption('return-beyond-jordan');await verses.getByRole('button',{name:/^John 10:42/}).click();await edition.selectOption('kjv');assert.equal(await verses.getByRole('button',{name:/^John 10:41/}).getAttribute('aria-pressed'),'true');await atlas.getByText(/divide John 10:41–42 differently/).waitFor()
      await filter.selectOption('all');await event.selectOption('aenon-witness');assert.equal(await map.getAttribute('data-baptist-marker-count'),'0');await atlas.getByText(/No verified mapped location.*General geography only/).waitFor()
      await atlas.getByRole('button',{name:/Aenon near Salim.*no map marker/}).click();await atlas.getByText(/The proposed upper Jordan valley and Samaria identifications remain uncertain/).waitFor();assert.equal(await map.getAttribute('data-baptist-marker-count'),'0')
      await filter.selectOption('external');await event.selectOption('josephus-john');assert.equal(await map.getAttribute('data-baptist-marker-count'),'1');assert.equal(await verses.count(),0);await atlas.getByText('Ancient literary testimony',{exact:true}).last().waitFor()
      await atlas.getByText('Sources and map credits',{exact:true}).click();const witness=atlas.getByRole('link',{name:/Josephus · Jewish Antiquities 18.5.2/}).first();await witness.waitFor();if(touch){for(const target of await atlas.locator('.baptist-toolbar .atlas-toggle,.atlas-source-details>summary,.atlas-source-details a.source').all()){const bounds=await target.boundingBox();assert.ok(bounds&&bounds.height>=44-1,JSON.stringify(bounds))}}assert.equal(await witness.getAttribute('href'),'https://lexundria.com/j_aj/18.116-18.119/wst');assert.equal(await witness.getAttribute('target'),'_blank');assert.match(await witness.getAttribute('rel'),/noopener/)
      await atlas.getByRole('combobox',{name:'Map collection'}).selectOption('exodus');await atlas.getByRole('heading',{name:'Covenant at Sinai',exact:true}).waitFor()
      // Exact study context must seed the selected edition even while the reader's
      // global edition is different, without silently replacing verse numbering.
      await p.goto(url+'#study/Luke.9.8/drc/setting');const study=p.getByRole('dialog',{name:'Bible study'});await study.getByRole('button',{name:'John the Baptist atlas · Named reference'}).click();await atlas.waitFor();assert.equal(await edition.inputValue(),'drc');assert.equal(await event.inputValue(),'death');assert.equal(await verses.getByRole('button',{name:/^Luke 9:8/}).getAttribute('aria-pressed'),'true')
      // Exact identity in the existing names dictionary, never other John names.
      await p.goto(url+'#study/Matt.3.1/kjv');const annotation=p.locator('[data-entity-id="'+baptistDictionaryIdentity+'"]').first();await annotation.click();const dictionary=p.getByRole('dialog',{name:'People & Places',exact:true});await btn(dictionary,'John the Baptist atlas').click();await atlas.waitFor();assert.equal(await edition.inputValue(),'kjv')
      assert.deepEqual(errors,[]);assert.deepEqual(requests.filter(r=>/^https?:/.test(r)&&new URL(r).origin!==new URL(url).origin),[])
      console.log(label+' John atlas source filters, exact native verse, map, nested Back and unlocated evidence passed')
    }finally{await c.close()}
  }
  const roman=await browser.newContext({serviceWorkers:'block',viewport:{width:393,height:852},hasTouch:true})
  try{const p=await roman.newPage();await p.addInitScript(key=>localStorage.setItem(key,'deep'),readingModeKey);await p.goto(url+'#study/Acts.18.12/kjv/setting');const study=p.getByRole('dialog',{name:'Bible study'}),gallio=study.locator('[data-roman-card="roman-context-gallio"]'),group=gallio.locator('xpath=ancestor::details[contains(@class,"roman-context-group")][1]');await group.waitFor();if(!await group.evaluate(el=>el.open))await group.locator(':scope>summary').click();if(!await gallio.locator('.roman-context-card-detail').evaluate(el=>el.open))await gallio.locator('.roman-context-card-detail>summary').click();await btn(gallio,'Open place in atlas').click();const atlas=p.getByRole('dialog',{name:'Historical atlas'});await btn(atlas,'Read in context').click();await p.getByRole('heading',{name:'Acts 18 · KJV',exact:true}).waitFor();console.log('Roman context explicit selected edition survives Atlas handoff')}
  finally{await roman.close()}
  const c=await browser.newContext({viewport:{width:393,height:852},hasTouch:true})
  try{const p=await c.newPage();await p.goto(url);await btn(p,'Atlas').waitFor();await p.waitForFunction(()=>navigator.serviceWorker?.controller);await c.setOffline(true);await p.reload();await btn(p,'Atlas').click();const atlas=p.getByRole('dialog');await atlas.getByRole('combobox',{name:'Map collection'}).selectOption('john-baptist');await atlas.getByRole('combobox',{name:'John atlas event'}).waitFor();await atlas.locator('.chart[data-map-detail="ready"]').waitFor();await atlas.getByRole('combobox',{name:'John atlas evidence'}).selectOption('external');await atlas.getByRole('combobox',{name:'John atlas event'}).selectOption('baptism-heritage');await atlas.getByText(/Heritage recognition identifies a historical property/).waitFor();console.log('John atlas cached offline data and map passed')}
  finally{await c.close()}
  const failure=await browser.newContext({viewport:{width:393,height:852},serviceWorkers:'block'})
  try{await failure.route(/\/BaptistAtlas-[^/]+\.js$/,r=>r.abort());const p=await failure.newPage();await p.goto(url);await btn(p,'Atlas').click();const atlas=p.getByRole('dialog');await atlas.getByRole('combobox',{name:'Map collection'}).selectOption('john-baptist');await atlas.getByText(/Local John the Baptist atlas could not load/).waitFor();await btn(atlas,'Return to geographic overview').click();await atlas.getByRole('combobox',{name:'Map collection'}).waitFor();assert.equal(await atlas.getByRole('combobox',{name:'Map collection'}).inputValue(),'overview');console.log('John atlas local chunk failure preserves ordinary maps')}
  finally{await failure.close()}

}
