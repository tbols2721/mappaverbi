import assert from 'node:assert/strict'
export async function checkExodusMeaning(url,browser){
 const origin=new URL(url).origin,ctx=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,isMobile:true,serviceWorkers:'block',reducedMotion:'reduce'})
 const requests=[],external=[],errors=[]
 await ctx.route('**/*',r=>{if(new URL(r.request().url()).origin!==origin){external.push(r.request().url());return r.abort()}return r.continue()})
 try{
  const p=await ctx.newPage();p.on('request',r=>requests.push(r.url()));p.on('pageerror',e=>errors.push(e.message))
  await p.goto(url+'#Exod.40.14/drc')
  await p.getByRole('button',{name:'Exodus 40:14',exact:true}).waitFor()
  assert.ok(!requests.some(x=>/\/(exodus[0-9]+|exodusEditorialSources)-/.test(x)),'Read must not request Exodus source shards or helper')
  await p.getByRole('button',{name:'Study',exact:true}).tap()
  const dialog=p.getByRole('dialog'),guide=dialog.getByRole('region',{name:'What this verse means'})
  await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'exodus40-16')
  const cases=[
   ['Exod.40.13','drc','exodus40-13',/combining details/],
   ['Exod.40.14','kjv','exodus40-14',/combined into native13/],
   ['Exod.40.15','web','exodus40-15',/enduring priesthood/],
   ['Exod.40.15','cpdv','exodus40-17',/second year/],
   ['Exod.40.32','vul','exodus40-34',/Glory-filled dwelling/],
   ['Exod.40.36','drc','exodus40-38',/Cloud by day/],
   ['Exod.40.38','web','exodus40-38',/Cloud by day/],
   ['Exod.20.3','drc','exodus20-3',/exclusive allegiance/]
  ]
  for(const [ref,edition,id,claim] of cases){
   await p.goto(url+'#study/'+ref+'/'+edition+'/guide')
   await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),id)
   assert.match(await guide.textContent(),claim)
   assert.match(await guide.textContent(),new RegExp(ref.replace('Exod.','Exodus ').replace('.',':')+' · '+edition.toUpperCase()))
  }
  const compare=guide.getByText('Compare named readings (3)',{exact:true});await compare.focus();await p.keyboard.press('Enter')
  await guide.getByLabel('Choose a source').selectOption('1')
  await guide.getByText('Chabad places the prohibition of other gods and the accompanying image prohibitions together in the second utterance.',{exact:true}).waitFor()
  const jewish=guide.getByRole('link',{name:/What Are the Ten Commandments/});assert.equal(await jewish.getAttribute('href'),'https://www.chabad.org/library/article_cdo/aid/2896/jewish/What-Are-the-Ten-Commandments.htm')
  assert.equal(await jewish.getAttribute('rel'),'noopener noreferrer')
  await guide.getByLabel('Choose a source').selectOption('2');await guide.getByText('The Westminster Larger Catechism treats the prohibition of other gods as the first commandment in its Reformed division.',{exact:true}).waitFor()
  assert.equal(await guide.getByRole('link',{name:/Questions 103–110/}).getAttribute('href'),'https://opc.org/lc.html')
  for(const view of [{width:320,height:640},{width:393,height:852},{width:852,height:393}]){
   await p.setViewportSize(view)
   const para=guide.locator(':scope > p').first(),regular=await para.evaluate(e=>parseFloat(getComputedStyle(e).fontSize))
   await p.evaluate(()=>document.documentElement.style.fontSize='200%')
   assert.ok(Math.abs(await para.evaluate(e=>parseFloat(getComputedStyle(e).fontSize))-regular*2)<.3)
   assert.ok(await dialog.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2))
   await p.evaluate(()=>document.documentElement.style.removeProperty('font-size'))
  }
  await p.setViewportSize({width:393,height:852});await guide.getByRole('heading').scrollIntoViewIfNeeded()
  await p.screenshot({path:'test-results/exodus-verse-meaning-mobile.png',animations:'disabled'})
  await p.goto(url+'#Exod.40.36/drc')
  await p.getByRole('button',{name:'Exodus 40:36',exact:true}).tap()
  const picker=p.getByRole('dialog',{name:'Choose a passage',exact:true}),verse=picker.getByRole('combobox',{name:'Verse',exact:true})
  assert.ok(await verse.locator('option[value="Exod.40.38"]').evaluate(option=>option.disabled))
  await picker.getByRole('combobox',{name:'Bible edition',exact:true}).selectOption('kjv')
  assert.equal(await verse.locator('option[value="Exod.40.38"]').evaluate(option=>option.disabled),false)
  await verse.selectOption('Exod.40.38');await picker.getByRole('button',{name:'Read selected verse',exact:true}).tap()
  await p.getByRole('button',{name:'Exodus 40:38',exact:true}).waitFor()
  await p.getByRole('button',{name:'Study',exact:true}).tap();await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'exodus40-38')
  assert.deepEqual(external,[]);assert.deepEqual(errors,[])
 }finally{await ctx.close()}
 const offline=await browser.newContext({viewport:{width:1440,height:920},reducedMotion:'reduce'})
 try{
  const p=await offline.newPage();await p.goto(url+'#Exod.40.32/drc')
  await p.getByRole('button',{name:'Exodus 40:32',exact:true}).waitFor()
  await p.waitForFunction(()=>navigator.serviceWorker?.controller?.state==='activated')
  await offline.setOffline(true)
  await p.getByRole('button',{name:'Study',exact:true}).click()
  const guide=p.getByRole('region',{name:'What this verse means'});await guide.waitFor()
  assert.equal(await guide.getAttribute('data-verse-guide'),'exodus40-34')
  await p.reload();await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'exodus40-34')
 }finally{await offline.close()}
 console.log('Exodus exact combined clauses, native offsets, named source comparison, unavailable picker, 200% and previously unopened offline guide passed.')
}
