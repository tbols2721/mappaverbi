import assert from 'node:assert/strict'
export async function checkVerseMeaning(url,browser){
 const origin=new URL(url).origin
 const fresh=await browser.newContext({viewport:{width:393,height:852},serviceWorkers:'block',hasTouch:true,isMobile:true,reducedMotion:'reduce'})
 const requests=[],errors=[],external=[]
 await fresh.route('**/*',r=>{if(new URL(r.request().url()).origin!==origin){external.push(r.request().url());return r.abort()}return r.continue()})
 try{
  const p=await fresh.newPage()
  p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>requests.push(r.url()))
  await p.goto(url+'#Ps.24.15/drc')
  await p.getByRole('button',{name:'Psalm 24:15',exact:true}).waitFor()
  assert.ok(!requests.some(x=>/\/VerseMeaningCard-|\/psalms-|\/matthew(?:[0-9]+(?:genealogy)?)?-|\/mark[0-9]+-|\/luke[0-9]+-|\/john[0-9]+-/.test(x)))
  await p.getByRole('button',{name:'Study',exact:true}).tap()
  const dialog=p.getByRole('dialog'),guide=dialog.getByRole('region',{name:'What this verse means'})
  await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'psalm25-15')
  assert.match(await guide.textContent(),/attention and expectation/)
  assert.match(await guide.textContent(),/not a promise/)
  // Bring the first explanation into view to show the default uncluttered card.
  await guide.getByRole('heading',{name:'What this verse means'}).scrollIntoViewIfNeeded()
  await p.screenshot({path:'test-results/verse-meaning-default.png',animations:'disabled'})
  const summary=guide.getByText('What the words and images represent',{exact:true})
  await summary.tap();await guide.getByRole('term').filter({hasText:'Snare or net'}).waitFor()
  await guide.getByText('Compare named readings (4)',{exact:true}).tap()
  const selector=guide.getByLabel('Choose a source',{exact:true})
  await selector.selectOption('1')
  await guide.getByText(/two readings of the net/).waitFor()
  const link=guide.getByRole('link',{name:/David Kimhi/})
  assert.match(await link.getAttribute('href'),/^https:\/\/www\.mgketer\.org\//)
  assert.equal(await link.getAttribute('rel'),'noopener noreferrer')
  assert.equal(await link.getAttribute('target'),'_blank')
  await guide.getByText('A question for reflection',{exact:true}).tap()
  await guide.getByText(/wise help and taking practical steps/).waitFor()
  assert.match(await dialog.textContent(),/Berthier/) // legacy commentary retained.
  for(const view of [{width:360,height:800},{width:393,height:852},{width:852,height:393}]){
   await p.setViewportSize(view)
   assert.ok(await dialog.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2),'Verse guide overflow')
  }
  await p.setViewportSize({width:393,height:852})
  await p.screenshot({path:'test-results/verse-meaning-exemplar.png',animations:'disabled'})
  await p.goto(url+'#study/Ps.25.15/kjv/guide')
  await guide.waitFor();assert.match(await guide.textContent(),/Psalm 25:15 · KJV/)
  await p.goto(url+'#study/Ps.24.16/cpdv/guide')
  await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'psalm25-16')
  await p.goto(url+'#study/Ps.24.17/drc/guide')
  await dialog.getByText(/expanded phrase-by-phrase explanation has not yet/).waitFor()
  assert.equal(await guide.count(),0)
  await p.goto(url+'#study/Matt.1.5/vul/guide')
  await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'matthew1-5')
  assert.match(await guide.textContent(),/Latin verse boundary differs/)
  await guide.getByText('What the words and images represent',{exact:true}).tap()
  await guide.getByText(/Latin Vulgate places the Jesse-to-King-David clause here/).waitFor()
  await p.goto(url+'#study/Matt.1.10/cpdv/guide')
  await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'matthew1-10')
  await guide.getByText('What the words and images represent',{exact:true}).tap()
  await guide.getByText(/The CPDV reads Amos/).waitFor()
  await p.goto(url+'#study/Matt.5.4/drc/guide')
  await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'matthew5-5')
  assert.match(await guide.textContent(),/Gentle or meek people/)
  await p.goto(url+'#study/Matt.5.4/kjv/guide')
  await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'matthew5-4')
  assert.match(await guide.textContent(),/Those who mourn/)
  await p.goto(url+'#study/Matt.8.28/cpdv/guide')
  await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'matthew8-28')
  assert.match(await guide.textContent(),/No precise arrival site/)
  await guide.getByText('What the words and images represent',{exact:true}).tap()
  await guide.getByText(/NABRE reads Gadarenes/).waitFor()
  // Native-offset guides must survive actual navigation in the active edition.
  for(const [ref,edition,id,claim] of [
   ['Matt.17.14','drc','matthew17-14',/this same verse also contains his petition/],
   ['Matt.17.15','drc','matthew17-16',/disciples/],
   ['Matt.17.15','kjv','matthew17-15',/asks for mercy/],
   ['Matt.17.23','cpdv','matthew17-24',/collectors of a contribution/],
   ['Matt.23.13','web','matthew23-14',/widows/],
   ['Matt.23.14','web','matthew23-13',/barring others/],
   ['Matt.23.13','kjv','matthew23-13',/barring others/],
   ['Matt.26.28','drc','matthew26-28',/covenant|testament/i],
   ['Matt.27.25','kjv','matthew27-25',/collective|crowd/i],
   ['Matt.28.19','web','matthew28-19',/baptize/],
   ['Matt.28.20','cpdv','matthew28-20',/continued presence/]
  ]){
   await p.goto(url+'#study/'+ref+'/'+edition+'/guide')
   await guide.waitFor()
   assert.equal(await guide.getAttribute('data-verse-guide'),id)
   assert.match(await guide.textContent(),claim)
   assert.ok(await dialog.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2))
  }
  await p.goto(url+'#Mark.1.1/drc')
  await p.getByRole('button',{name:'Mark 1:1',exact:true}).waitFor()
  assert.ok(!requests.some(x=>/\/mark[0-9]+-/.test(x)),'Read must not fetch Mark guide shards')
  const markCases=[
   ['Mark.1.1','drc','mark1-1',/good news|gospel/i],
   ['Mark.4.40','drc','mark4-40',/no separate native 4:41/],
   ['Mark.4.41','kjv','mark4-41',/disciples respond with awe/],
   ['Mark.8.39','drc','mark8-39',/kingdom coming in power/],
   ['Mark.9.1','kjv','mark8-39',/kingdom coming in power/],
   ['Mark.9.1','cpdv','mark9-2',/transfigured/],
   ['Mark.9.2','web','mark9-2',/transfigured/],
   ['Mark.14.24','drc','mark14-24',/blood of covenant/],
   ['Mark.15.28','web','mark15-28',/NABRE/],
   ['Mark.16.8','drc','mark16-8',/abrupt stopping point/],
   ['Mark.16.9','kjv','mark16-9',/traditional longer ending/],
   ['Mark.16.18','cpdv','mark16-18',/Do not handle dangerous animals/],
   ['Mark.16.19','web','mark16-19',/traditional longer ending/]
  ]
  for(const [ref,edition,id,claim] of markCases){
   await p.goto(url+'#study/'+ref+'/'+edition+'/guide')
   await guide.waitFor()
   assert.equal(await guide.getAttribute('data-verse-guide'),id)
   assert.match(await guide.textContent(),claim)
   assert.match(await guide.textContent(),new RegExp(ref.replace(/\./g,'[ .:]')+' · '+edition.toUpperCase()))
   assert.ok(await dialog.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2))
  }
  await guide.getByText('Compare named readings (2)',{exact:true}).tap()
  await guide.getByLabel('Choose a source').selectOption('0')
  await guide.getByText(/Irenaeus explicitly cites/).waitFor()
  const markSource=guide.getByRole('link',{name:/Irenaeus/})
  assert.equal(await markSource.getAttribute('href'),'https://www.newadvent.org/fathers/0103310.htm')
  assert.equal(await markSource.getAttribute('rel'),'noopener noreferrer')
  for(const view of [{width:320,height:640},{width:393,height:852},{width:852,height:393}]){
   await p.setViewportSize(view)
   await p.evaluate(()=>document.documentElement.style.fontSize='200%')
   assert.ok(await dialog.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2),'Mark guide overflow at 200%')
   await p.evaluate(()=>document.documentElement.style.removeProperty('font-size'))
  }
  await p.setViewportSize({width:393,height:852})
  await guide.getByRole('heading').scrollIntoViewIfNeeded()
  await p.screenshot({path:'test-results/mark-verse-meaning-mobile.png',animations:'disabled'})
  await dialog.getByRole('group',{name:'Reading mode'}).getByRole('button',{name:'Deep study',exact:true}).tap()
  await guide.waitFor()
  assert.equal(await guide.getAttribute('data-verse-guide'),'mark16-19')
  // A fresh Read view never fetches Luke commentary. Study explicitly
  // requests the exact native guide, including wording differences.
  await p.goto(url+'#Luke.2.2/drc')
  await p.getByRole('button',{name:'Luke 2:2',exact:true}).waitFor()
  assert.ok(!requests.some(x=>/\/luke[0-9]+-/.test(x)),'Read must not fetch Luke guide shards')
  const lukeCases=[
   ['Luke.2.2','drc','luke2-2',/apparent chronology is unresolved/],
   ['Luke.2.22','vul','luke2-22',/does not specify his or her/],
   ['Luke.2.22','cpdv','luke2-22',/her purification/],
   ['Luke.17.36','kjv','luke17-36',/WEB is explicitly unavailable/],
   ['Luke.17.37','web','luke17-37',/vultures/],
   ['Luke.22.43','drc','luke22-43',/probable nonoriginal but ancient text/],
   ['Luke.23.34','kjv','luke23-34',/No collective blame/],
   ['Luke.24.51','web','luke24-51',/no forced chronology/]
  ]
  for(const [ref,edition,id,claim] of lukeCases){
   await p.goto(url+'#study/'+ref+'/'+edition+'/guide')
   await guide.waitFor()
   assert.equal(await guide.getAttribute('data-verse-guide'),id)
   assert.match(await guide.textContent(),claim)
   assert.match(await guide.textContent(),new RegExp(ref.replace(/\./g,'[ .:]')+' · '+edition.toUpperCase()))
   assert.ok(await dialog.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2))
  }
  await p.goto(url+'#Luke.17.35/web')
  await p.getByRole('button',{name:'Luke 17:35',exact:true}).tap()
  const lukePicker=p.getByRole('dialog',{name:'Choose a passage',exact:true})
  const lukeVerse=lukePicker.getByRole('combobox',{name:'Verse',exact:true})
  assert.ok(await lukeVerse.locator('option[value="Luke.17.36"]').evaluate(option=>option.disabled))
  await lukePicker.getByRole('combobox',{name:'Bible edition',exact:true}).selectOption('kjv')
  assert.equal(await lukeVerse.locator('option[value="Luke.17.36"]').evaluate(option=>option.disabled),false)
  await lukeVerse.selectOption('Luke.17.36')
  await lukePicker.getByRole('button',{name:'Read selected verse',exact:true}).tap()
  await p.getByRole('button',{name:'Luke 17:36',exact:true}).waitFor()
  assert.equal(new URL(p.url()).hash,'#Luke.17.36/kjv')
  await p.getByRole('button',{name:'Study',exact:true}).tap()
  await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'luke17-36')
  await p.goto(url+'#study/Luke.2.2/drc/guide')
  await guide.waitFor()
  await guide.getByText(/Compare named readings/).tap()
  await guide.getByLabel('Choose a source').selectOption('0')
  const josephus=guide.getByRole('link',{name:/Josephus/})
  await josephus.waitFor()
  assert.equal(await josephus.getAttribute('href'),'https://lexundria.com/j_aj/18/wst')
  assert.equal(await josephus.getAttribute('rel'),'noopener noreferrer')
  for(const view of [{width:320,height:640},{width:393,height:852},{width:852,height:393}]){
   await p.setViewportSize(view)
   await p.evaluate(()=>document.documentElement.style.fontSize='200%')
   assert.ok(await dialog.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2),'Luke guide overflow at 200%')
   await p.evaluate(()=>document.documentElement.style.removeProperty('font-size'))
  }
  await p.setViewportSize({width:393,height:852})
  await guide.getByRole('heading').scrollIntoViewIfNeeded()
  await p.screenshot({path:'test-results/luke-verse-meaning-mobile.png',animations:'disabled'})
  // John owns every selectable native row, not the same numeral in every edition.
  await p.goto(url+'#John.6.51/web')
  await p.getByRole('button',{name:'John 6:51',exact:true}).waitFor()
  assert.ok(!requests.some(x=>/\/john[0-9]+-/.test(x)),'Read must not request John guide shards')
  const johnCases=[
   ['John.6.51','web','john6-51',/same verse with the promise/],
   ['John.6.52','drc','john6-52',/promise of lasting life/],
   ['John.6.52','kjv','john6-53',/Catholic 53 corresponds/],
   ['John.6.71','web','john6-72',/Judas/],
   ['John.11.56','vul','john11-56',/include the leaders’ order/],
   ['John.11.57','cpdv','john11-57',/separate row only/],
   ['John.20.27','web','john20-27',/does not explicitly report/],
   ['John.21.17','drc','john21-17',/Peter is distressed/]
  ]
  for(const [ref,edition,id,claim] of johnCases){
   await p.goto(url+'#study/'+ref+'/'+edition+'/guide')
   await guide.waitFor()
   assert.equal(await guide.getAttribute('data-verse-guide'),id)
   assert.match(await guide.textContent(),claim)
   assert.match(await guide.textContent(),new RegExp(ref.replace(/\./g,'[ .:]')+' · '+edition.toUpperCase()))
  }
  await guide.getByText('Compare named readings (3)',{exact:true}).tap()
  await guide.getByLabel('Choose a source').selectOption('1')
  const vatican=guide.getByRole('link',{name:/First Vatican Council/})
  await vatican.waitFor()
  assert.match(await vatican.getAttribute('href'),/pastor-aeternus_it[.]html$/)
  assert.equal(await vatican.getAttribute('rel'),'noopener noreferrer')
  await guide.getByLabel('Choose a source').selectOption('2')
  await guide.getByText(/disputes that the text grants/).waitFor()
  for(const view of [{width:320,height:640},{width:393,height:852},{width:852,height:393}]){
   await p.setViewportSize(view)
   const para=guide.locator(':scope > p').first(), regular=await para.evaluate(e=>parseFloat(getComputedStyle(e).fontSize))
   await p.evaluate(()=>document.documentElement.style.fontSize='200%')
   assert.ok(Math.abs(await para.evaluate(e=>parseFloat(getComputedStyle(e).fontSize))-regular*2)<.3)
   assert.ok(await dialog.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2),'John guide overflow at 200%')
   await p.evaluate(()=>document.documentElement.style.removeProperty('font-size'))
  }
  await p.setViewportSize({width:393,height:852})
  await guide.getByRole('heading').scrollIntoViewIfNeeded()
  await p.screenshot({path:'test-results/john-verse-meaning-mobile.png',animations:'disabled'})
  // Acts uses separately audited semantic guide IDs for merged native rows.
  await p.goto(url+'#Acts.8.8/drc')
  await p.getByRole('button',{name:'Acts 8:8',exact:true}).waitFor()
  assert.ok(!requests.some(x=>/\/acts[0-9]+-/.test(x)),'Read must not request Acts guide shards')
  await p.getByRole('button',{name:'Study',exact:true}).tap()
  await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'acts8-7-heal')
  const actsCases=[
   ['Acts.7.56','drc','acts7-57'],['Acts.7.56','kjv','acts7-56'],
   ['Acts.8.8','drc','acts8-7-heal'],['Acts.8.8','vul','acts8-8'],
   ['Acts.8.8','cpdv','acts8-7-heal'],['Acts.8.8','web','acts8-8'],
   ['Acts.14.7','drc','acts14-8'],['Acts.14.7','kjv','acts14-7'],
   ['Acts.24.7','kjv','acts24-7'],['Acts.27.2','cpdv','acts27-2'],
   ['Acts.28.2','vul','acts28-2']
  ]
  for(const [ref,edition,id] of actsCases){
   await p.goto(url+'#study/'+ref+'/'+edition+'/guide')
   await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),id)
   assert.match(await guide.textContent(),new RegExp(ref.replace(/\./g,'[ .:]')+' · '+edition.toUpperCase()))
   assert.ok(await dialog.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2))
  }
  await p.goto(url+'#study/Acts.1.12/drc/guide')
  await guide.waitFor();await guide.getByText('Compare named readings (2)',{exact:true}).tap()
  await guide.getByLabel('Choose a source').selectOption('0')
  await guide.getByText(/compiled around 200 CE/).waitFor()
  const mishnah=guide.getByRole('link',{name:/Mishnah/})
  assert.equal(await mishnah.getAttribute('href'),'https://www.sefaria.org/Mishnah_Eruvin.5.4')
  assert.equal(await mishnah.getAttribute('rel'),'noopener noreferrer')
  for(const view of [{width:320,height:640},{width:393,height:852},{width:852,height:393}]){
   await p.setViewportSize(view)
   const para=guide.locator(':scope > p').first(),regular=await para.evaluate(e=>parseFloat(getComputedStyle(e).fontSize))
   await p.evaluate(()=>document.documentElement.style.fontSize='200%')
   assert.ok(Math.abs(await para.evaluate(e=>parseFloat(getComputedStyle(e).fontSize))-regular*2)<.3)
   assert.ok(await dialog.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2),'Acts guide overflow at 200%')
   await p.evaluate(()=>document.documentElement.style.removeProperty('font-size'))
  }
  await p.setViewportSize({width:393,height:852})
  await guide.getByRole('heading').scrollIntoViewIfNeeded()
  await p.screenshot({path:'test-results/acts-verse-meaning-mobile.png',animations:'disabled'})
  await p.goto(url+'#Acts.8.36/web')
  await p.getByRole('button',{name:'Acts 8:36',exact:true}).tap()
  const actsPicker=p.getByRole('dialog',{name:'Choose a passage',exact:true}),actsVerse=actsPicker.getByRole('combobox',{name:'Verse',exact:true})
  assert.ok(await actsVerse.locator('option[value="Acts.8.37"]').evaluate(option=>option.disabled))
  await actsPicker.getByRole('combobox',{name:'Bible edition',exact:true}).selectOption('kjv')
  assert.equal(await actsVerse.locator('option[value="Acts.8.37"]').evaluate(option=>option.disabled),false)
  await actsVerse.selectOption('Acts.8.37')
  await actsPicker.getByRole('button',{name:'Read selected verse',exact:true}).tap()
  await p.getByRole('button',{name:'Acts 8:37',exact:true}).waitFor()
  await p.getByRole('button',{name:'Study',exact:true}).tap()
  await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'acts8-37')
  // Absent native rows are disabled instead of being synthesized by the guide.
  await p.goto(url+'#John.11.56/drc')
  await p.getByRole('button',{name:'John 11:56',exact:true}).tap()
  const johnPicker=p.getByRole('dialog',{name:'Choose a passage',exact:true}),johnVerse=johnPicker.getByRole('combobox',{name:'Verse',exact:true})
  assert.ok(await johnVerse.locator('option[value="John.11.57"]').evaluate(option=>option.disabled))
  await johnPicker.getByRole('combobox',{name:'Bible edition',exact:true}).selectOption('cpdv')
  assert.equal(await johnVerse.locator('option[value="John.11.57"]').evaluate(option=>option.disabled),false)
  await johnVerse.selectOption('John.11.57')
  await johnPicker.getByRole('button',{name:'Read selected verse',exact:true}).tap()
  await p.getByRole('button',{name:'John 11:57',exact:true}).waitFor()
  assert.equal(new URL(p.url()).hash,'#John.11.57/cpdv')
  await p.getByRole('button',{name:'Study',exact:true}).tap()
  await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'john11-57')
  await p.goto(url+'#study/Matt.1.25/web/guide')
  await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'matthew1-25')
  assert.match(await guide.textContent(),/does not, by itself, prove or disprove/)
  await guide.getByText('Compare named readings (3)',{exact:true}).click()
  await guide.getByLabel('Choose a source').selectOption('2')
  await guide.getByText(/declines to infer/).waitFor()
  await p.setViewportSize({width:360,height:800})
  const text=guide.locator(':scope > p').first(),font=()=>text.evaluate(e=>parseFloat(getComputedStyle(e).fontSize))
  const regular=await font()
  await p.evaluate(()=>document.documentElement.style.fontSize='200%')
  const enlarged=await font()
  assert.ok(Math.abs(enlarged-regular*2)<.3,'actual 200% guide text scaling')
  assert.ok(await dialog.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2))
  await p.evaluate(()=>document.documentElement.style.removeProperty('font-size'))
  assert.equal(external.length,0);assert.deepEqual(errors,[])
 }finally{await fresh.close()}
 const crimson=await browser.newContext({serviceWorkers:'block',viewport:{width:393,height:852},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
 try{
  const p=await crimson.newPage()
  await p.addInitScript(()=>localStorage.setItem('mappaverbi:interface:1','crimson'))
  await p.goto(url+'#study/Ps.24.15/drc/guide')
  const guide=p.getByRole('region',{name:'What this verse means'})
  await guide.waitFor();await guide.getByRole('heading').scrollIntoViewIfNeeded()
  assert.equal(await p.locator('.app').getAttribute('data-interface'),'crimson')
  await p.screenshot({path:'test-results/verse-meaning-crimson-default.png',animations:'disabled'})
  // Actual text preference via the app's own control, then return to same verse.
  const dialog=p.getByRole('dialog'),before=await guide.locator(':scope > p').first().evaluate(e=>parseFloat(getComputedStyle(e).fontSize))
  const address=p.url()
  await dialog.getByRole('button',{name:'Reading appearance',exact:true}).tap()
  const appearance=p.getByRole('dialog',{name:'Reading appearance',exact:true})
  await appearance.getByRole('group',{name:'Size'}).getByRole('button',{name:'Extra large',exact:true}).tap()
  await appearance.getByRole('button',{name:'Back',exact:true}).tap()
  await guide.waitFor();assert.equal(p.url(),address)
  const after=await guide.locator(':scope > p').first().evaluate(e=>parseFloat(getComputedStyle(e).fontSize))
  assert.ok(Math.abs(after-before*1.45)<.3,'actual app text size preference')
  assert.ok(await dialog.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2))
 }finally{await crimson.close()}
 const cached=await browser.newContext({viewport:{width:1440,height:920},reducedMotion:'reduce'})
 try{
  const p=await cached.newPage()
  await p.goto(url+'#study/Matt.1.23/drc/guide')
  const guide=p.getByRole('region',{name:'What this verse means'})
  await guide.waitFor()
  const summary=guide.getByText('Compare named readings (4)',{exact:true})
  await summary.focus();await p.keyboard.press('Enter')
  await guide.getByLabel('Choose a source').selectOption('3')
  await guide.getByText('Related textual context · not direct commentary',{exact:true}).waitFor()
  await guide.getByText(/not a statement about Matthew/).waitFor()
  await p.waitForFunction(()=>navigator.serviceWorker?.controller!=null)
  await cached.setOffline(true)
  await p.reload()
  await guide.waitFor()
  assert.equal(await guide.getAttribute('data-verse-guide'),'matthew1-23')
  // The offline cache must support a Mark shard not previously navigated to.
  await p.goto(url+'#study/Mark.16.19/drc/guide')
  await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'mark16-19')
  assert.match(await guide.textContent(),/traditional longer ending/)
  await p.goto(url+'#study/Luke.24.51/web/guide')
  await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'luke24-51')
  assert.match(await guide.textContent(),/no forced chronology/)
  // Previously unopened John shard remains available after cache install offline.
  await p.goto(url+'#study/John.21.25/kjv/guide')
  await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'john21-25')
  assert.match(await guide.textContent(),/KJV ends with Amen/)
  await p.goto(url+'#study/Acts.8.8/drc/guide')
  await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'acts8-7-heal')
 }finally{await cached.close()}
 const research=await browser.newContext({viewport:{width:1440,height:920},serviceWorkers:'block',reducedMotion:'reduce'})
 const researchErrors=[],researchExternal=[]
 await research.route('**/*',r=>{if(new URL(r.request().url()).origin!==origin){researchExternal.push(r.request().url());return r.abort()}return r.continue()})
 try{
  const p=await research.newPage();p.on('pageerror',e=>researchErrors.push(e.message))
  await p.goto(url+'#study/Matt.1.23/drc/guide')
  await p.getByRole('dialog',{name:'Bible study'}).getByRole('button',{name:'Research',exact:true}).click()
  const desk=p.getByRole('main',{name:'Research workspace'})
  const resource=desk.getByRole('region',{name:'Study & sources pane 2'})
  const guide=scope=>scope.getByRole('region',{name:'What this verse means'})
  await guide(resource).waitFor()
  assert.equal(await guide(desk).count(),1)
  await desk.getByLabel('Add workspace pane').selectOption('evidence')
  await desk.getByRole('button',{name:'Add pane',exact:true}).click()
  const evidence=desk.getByRole('region',{name:'Evidence trail pane 3'})
  await guide(evidence).waitFor();assert.equal(await guide(desk).count(),1)
  assert.equal(await guide(evidence).getAttribute('data-verse-guide'),'matthew1-23')
  assert.match(await guide(evidence).textContent(),/Matthew 1:23 · DRC/)
  await guide(evidence).getByText('Compare named readings (4)',{exact:true}).click()
  await guide(evidence).getByLabel('Choose a source').selectOption('3')
  await guide(evidence).getByText('Related textual context · not direct commentary',{exact:true}).waitFor()
  // Modal nested Back must not lose pane identity or exact reference.
  await desk.getByRole('button',{name:'Atlas',exact:true}).click()
  const atlas=p.getByRole('dialog',{name:'Historical atlas'})
  await atlas.waitFor();await atlas.getByRole('button',{name:'Close',exact:true}).click()
  await guide(evidence).waitFor();assert.equal(await guide(desk).count(),1)
  assert.match(await guide(evidence).textContent(),/Matthew 1:23 · DRC/)
  await evidence.getByRole('button',{name:'Choose reference for pane 3',exact:true}).click()
  await evidence.getByRole('combobox',{name:'Edition',exact:true}).selectOption('kjv')
  await evidence.getByText(/Suggested parallels are not evidence mappings/).waitFor()
  assert.equal(await guide(evidence).count(),0)
  await guide(resource).waitFor();assert.equal(await guide(desk).count(),1)
  await evidence.getByRole('button',{name:'Following',exact:true}).click()
  await evidence.getByRole('textbox',{name:'Reference for pane 3',exact:true}).fill('Matthew 1:23')
  await evidence.getByRole('button',{name:'Go',exact:true}).click()
  await guide(evidence).waitFor()
  assert.match(await guide(evidence).textContent(),/Matthew 1:23 · KJV/)
  await guide(resource).waitFor();assert.equal(await guide(desk).count(),2) // distinct native edition, not duplication
  await evidence.getByRole('textbox',{name:'Reference for pane 3',exact:true}).fill('Mark 9:1')
  await evidence.getByRole('button',{name:'Go',exact:true}).click()
  await guide(evidence).waitFor()
  assert.equal(await guide(evidence).getAttribute('data-verse-guide'),'mark8-39')
  assert.match(await guide(evidence).textContent(),/Mark 9:1 · KJV/)
  await evidence.getByRole('combobox',{name:'Edition',exact:true}).selectOption('drc')
  await evidence.getByText(/Suggested parallels are not evidence mappings/).waitFor()
  assert.equal(await guide(evidence).count(),0)
  await evidence.getByRole('textbox',{name:'Reference for pane 3',exact:true}).fill('Mark 9:1')
  await evidence.getByRole('button',{name:'Go',exact:true}).click()
  await guide(evidence).waitFor()
  assert.equal(await guide(evidence).getAttribute('data-verse-guide'),'mark9-2')
  assert.match(await guide(evidence).textContent(),/Mark 9:1 · DRC/)
  await evidence.getByRole('textbox',{name:'Reference for pane 3',exact:true}).fill('Luke 17:36')
  await evidence.getByRole('button',{name:'Go',exact:true}).click()
  await guide(evidence).waitFor()
  assert.equal(await guide(evidence).getAttribute('data-verse-guide'),'luke17-36')
  assert.match(await guide(evidence).textContent(),/WEB is explicitly unavailable/)
  await evidence.getByRole('combobox',{name:'Edition',exact:true}).selectOption('web')
  await evidence.getByRole('textbox',{name:'Reference for pane 3',exact:true}).fill('Luke 17:36')
  await evidence.getByText('Unavailable in WEB.',{exact:true}).waitFor()
  assert.ok(await evidence.getByRole('button',{name:'Go',exact:true}).isDisabled())
  assert.equal(await guide(evidence).count(),0)
  await evidence.getByRole('combobox',{name:'Edition',exact:true}).selectOption('drc')
  await evidence.getByRole('textbox',{name:'Reference for pane 3',exact:true}).fill('John 6:52')
  await evidence.getByRole('button',{name:'Go',exact:true}).click()
  await guide(evidence).waitFor();assert.equal(await guide(evidence).getAttribute('data-verse-guide'),'john6-52')
  assert.match(await guide(evidence).textContent(),/John 6:52 · DRC/)
  await evidence.getByRole('combobox',{name:'Edition',exact:true}).selectOption('kjv')
  await evidence.getByText(/Suggested parallels are not evidence mappings/).waitFor()
  assert.equal(await guide(evidence).count(),0)
  await evidence.getByRole('textbox',{name:'Reference for pane 3',exact:true}).fill('John 6:52')
  await evidence.getByRole('button',{name:'Go',exact:true}).click()
  await guide(evidence).waitFor();assert.equal(await guide(evidence).getAttribute('data-verse-guide'),'john6-53')
  assert.match(await guide(evidence).textContent(),/John 6:52 · KJV/)
  await evidence.getByRole('combobox',{name:'Edition',exact:true}).selectOption('drc')
  await evidence.getByText(/Suggested parallels are not evidence mappings/).waitFor()
  assert.equal(await guide(evidence).count(),0)
  await evidence.getByRole('textbox',{name:'Reference for pane 3',exact:true}).fill('Acts 8:8')
  await evidence.getByRole('button',{name:'Go',exact:true}).click()
  await guide(evidence).waitFor();assert.equal(await guide(evidence).getAttribute('data-verse-guide'),'acts8-7-heal')
  await evidence.getByRole('combobox',{name:'Edition',exact:true}).selectOption('kjv')
  await evidence.getByText(/Suggested parallels are not evidence mappings/).waitFor()
  assert.equal(await guide(evidence).count(),0)
  await evidence.getByRole('textbox',{name:'Reference for pane 3',exact:true}).fill('Acts 8:8')
  await evidence.getByRole('button',{name:'Go',exact:true}).click()
  await guide(evidence).waitFor();assert.equal(await guide(evidence).getAttribute('data-verse-guide'),'acts8-8')
  await evidence.getByRole('combobox',{name:'Edition',exact:true}).selectOption('drc')
  await evidence.getByText(/Suggested parallels are not evidence mappings/).waitFor()
  assert.equal(await guide(evidence).count(),0)
  await evidence.getByRole('textbox',{name:'Reference for pane 3',exact:true}).fill('Leviticus 26:45')
  await evidence.getByRole('button',{name:'Go',exact:true}).click()
  await guide(evidence).waitFor();assert.equal(await guide(evidence).getAttribute('data-verse-guide'),'leviticus26-45')
  await evidence.getByRole('textbox',{name:'Reference for pane 3',exact:true}).fill('Leviticus 26:46')
  await evidence.getByText('Unavailable in DRC.',{exact:true}).waitFor()
  assert.ok(await evidence.getByRole('button',{name:'Go',exact:true}).isDisabled())
  // An uncommitted invalid query leaves the prior exact reference visible.
  // It must not create a guide for the unavailable 26:46.
  assert.equal(await guide(evidence).count(),1)
  assert.equal(await guide(evidence).getAttribute('data-verse-guide'),'leviticus26-45')
  assert.match(await guide(evidence).textContent(),/Leviticus 26:45 · DRC/)
  await evidence.getByRole('combobox',{name:'Edition',exact:true}).selectOption('kjv')
  await evidence.getByRole('textbox',{name:'Reference for pane 3',exact:true}).fill('Leviticus 26:46')
  await evidence.getByRole('button',{name:'Go',exact:true}).click()
  await guide(evidence).waitFor();assert.equal(await guide(evidence).getAttribute('data-verse-guide'),'leviticus26-46')
  await evidence.getByRole('combobox',{name:'Edition',exact:true}).selectOption('drc')
  await evidence.getByText(/Suggested parallels are not evidence mappings/).waitFor()
  assert.equal(await guide(evidence).count(),0)
  await evidence.getByRole('textbox',{name:'Reference for pane 3',exact:true}).fill('Numbers 27:7')
  await evidence.getByRole('button',{name:'Go',exact:true}).click()
  await guide(evidence).waitFor();assert.equal(await guide(evidence).getAttribute('data-verse-guide'),'numbers27-8a')
  assert.match(await guide(evidence).textContent(),/Numbers 27:7 · DRC/)
  await evidence.getByRole('combobox',{name:'Edition',exact:true}).selectOption('kjv')
  await evidence.getByText(/Suggested parallels are not evidence mappings/).waitFor()
  assert.equal(await guide(evidence).count(),0)
  await evidence.getByRole('textbox',{name:'Reference for pane 3',exact:true}).fill('Numbers 27:7')
  await evidence.getByRole('button',{name:'Go',exact:true}).click()
  await guide(evidence).waitFor();assert.equal(await guide(evidence).getAttribute('data-verse-guide'),'numbers27-7')
  assert.match(await guide(evidence).textContent(),/Numbers 27:7 · KJV/)
  await evidence.getByRole('textbox',{name:'Reference for pane 3',exact:true}).fill('Numbers 12:16')
  await evidence.getByRole('button',{name:'Go',exact:true}).click()
  await guide(evidence).waitFor();assert.equal(await guide(evidence).getAttribute('data-verse-guide'),'numbers13-1')
  assert.match(await guide(evidence).textContent(),/Numbers 12:16 · KJV/)
  await evidence.getByRole('textbox',{name:'Reference for pane 3',exact:true}).fill('Exodus 40:14')
  await evidence.getByRole('button',{name:'Go',exact:true}).click()
  await guide(evidence).waitFor();assert.equal(await guide(evidence).getAttribute('data-verse-guide'),'exodus40-14')
  await evidence.getByRole('combobox',{name:'Edition',exact:true}).selectOption('drc')
  await evidence.getByText(/Suggested parallels are not evidence mappings/).waitFor()
  assert.equal(await guide(evidence).count(),0)
  await evidence.getByRole('textbox',{name:'Reference for pane 3',exact:true}).fill('Exodus 40:14')
  await evidence.getByRole('button',{name:'Go',exact:true}).click()
  await guide(evidence).waitFor();assert.equal(await guide(evidence).getAttribute('data-verse-guide'),'exodus40-16')
  assert.match(await guide(evidence).textContent(),/Exodus 40:14 · DRC/)
  await evidence.getByRole('textbox',{name:'Reference for pane 3',exact:true}).fill('Exodus 40:38')
  await evidence.getByText('Unavailable in DRC.',{exact:true}).waitFor()
  assert.equal(await evidence.getByRole('button',{name:'Go',exact:true}).isEnabled(),false)
  assert.equal(await guide(evidence).getAttribute('data-verse-guide'),'exodus40-16')
  await evidence.getByRole('textbox',{name:'Reference for pane 3',exact:true}).fill('Deuteronomy 12:32')
  await evidence.getByRole('button',{name:'Go',exact:true}).click()
  await guide(evidence).waitFor();assert.equal(await guide(evidence).getAttribute('data-verse-guide'),'deuteronomy12-32')
  assert.match(await guide(evidence).textContent(),/13:1 in the Hebrew numbering/)
  await evidence.getByRole('textbox',{name:'Reference for pane 3',exact:true}).fill('Deuteronomy 13:1')
  await evidence.getByRole('button',{name:'Go',exact:true}).click()
  await guide(evidence).waitFor();assert.equal(await guide(evidence).getAttribute('data-verse-guide'),'deuteronomy13-1')
  await evidence.getByRole('textbox',{name:'Reference for pane 3',exact:true}).fill('Deuteronomy 29:1')
  await evidence.getByRole('button',{name:'Go',exact:true}).click()
  await guide(evidence).waitFor();assert.equal(await guide(evidence).getAttribute('data-verse-guide'),'deuteronomy29-1')
  assert.match(await guide(evidence).textContent(),/28:69/)
  await evidence.getByRole('textbox',{name:'Reference for pane 3',exact:true}).fill('Romans 1:1')
  await evidence.getByRole('button',{name:'Go',exact:true}).click()
  await evidence.getByText(/expanded phrase-by-phrase explanation has not yet/).waitFor()
  assert.equal(await guide(evidence).count(),0)
  // Missing deuterocanonical parallel fails closed as well.
  await evidence.getByRole('button',{name:'Pinned',exact:true}).click()
  await evidence.getByRole('combobox',{name:'Edition',exact:true}).selectOption('kjv')
  const bible=desk.getByRole('region',{name:'Bible pane 1'})
  await bible.getByRole('button',{name:'Choose reference for pane 1',exact:true}).click()
  const primaryRef=bible.getByRole('textbox',{name:'Reference for pane 1',exact:true})
  await primaryRef.fill('2 Maccabees 12:46')
  await bible.getByRole('button',{name:'Go',exact:true}).click()
  await evidence.getByText(/No parallel is available in this edition/).waitFor()
  assert.equal(await guide(evidence).count(),0)
  await primaryRef.fill('Matthew 1:23')
  await bible.getByRole('button',{name:'Go',exact:true}).click()
  await guide(resource).waitFor()
  await evidence.getByRole('combobox',{name:'Edition',exact:true}).selectOption('drc')
  await guide(evidence).waitFor();assert.equal(await guide(desk).count(),1)
  await evidence.getByRole('button',{name:'Close pane 3',exact:true}).click()
  await guide(resource).waitFor();assert.equal(await guide(desk).count(),1)
  assert.deepEqual(researchErrors,[]);assert.deepEqual(researchExternal,[])
 }finally{await research.close()}
 console.log('Exact-edition expanded verse meaning, source choices, graceful gap, no auto-fetch, responsive/offline and Research evidence transfer passed.')
}
