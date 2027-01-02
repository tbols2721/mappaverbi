import assert from 'node:assert/strict'
export async function checkLeviticusMeaning(url,browser){
 const origin=new URL(url).origin,ctx=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,isMobile:true,serviceWorkers:'block',reducedMotion:'reduce'})
 const requests=[],external=[],errors=[]
 await ctx.route('**/*',r=>{if(new URL(r.request().url()).origin!==origin){external.push(r.request().url());return r.abort()}return r.continue()})
 try{
  const p=await ctx.newPage()
  p.on('request',r=>requests.push(r.url()));p.on('pageerror',e=>errors.push(e.message))
  await p.goto(url+'#Lev.26.45/drc')
  await p.getByRole('button',{name:'Leviticus 26:45',exact:true}).waitFor()
  assert.ok(!requests.some(x=>/\/leviticus[0-9]+-/.test(x)),'Read must not request Leviticus guide shards')
  await p.getByRole('button',{name:'Study',exact:true}).tap()
  const dialog=p.getByRole('dialog'),guide=dialog.getByRole('region',{name:'What this verse means'})
  await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'leviticus26-45')
  const cases=[
   ['Lev.6.1','drc','leviticus6-1',/Leviticus 5:20 \(NABRE; bundled 6:1\)/],
   ['Lev.6.8','kjv','leviticus6-8',/Leviticus 6:1 \(NABRE; bundled 6:8\)/],
   ['Lev.26.45','vul','leviticus26-45',/closing Sinai colophon/],
   ['Lev.26.46','kjv','leviticus26-46',/no separate native 26:46/],
   ['Lev.26.46','web','leviticus26-46',/no separate native 26:46/],
   ['Lev.25.46','cpdv','leviticus25-46',/not endorsed/],
   ['Lev.24.20','drc','leviticus24-20',/No permission for personal retaliation/]
  ]
  for(const [ref,edition,id,claim] of cases){
   await p.goto(url+'#study/'+ref+'/'+edition+'/guide')
   await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),id)
   assert.match(await guide.textContent(),claim)
   assert.match(await guide.textContent(),new RegExp(ref.replace('Lev.','Leviticus ').replace('.',':')+' · '+edition.toUpperCase()))
  }
  const summary=guide.getByText('Compare named readings (2)',{exact:true});await summary.focus();await p.keyboard.press('Enter')
  await guide.getByLabel('Choose a source').selectOption('0');await guide.getByText(/payment rather than actual bodily injury/).waitFor()
  const rashi=guide.getByRole('link',{name:/Rashi/});assert.equal(await rashi.getAttribute('href'),'https://www.chabad.org/library/bible_cdo/aid/9925/jewish/Chapter-24.htm')
  assert.equal(await rashi.getAttribute('rel'),'noopener noreferrer')
  for(const view of [{width:320,height:640},{width:393,height:852},{width:852,height:393}]){
   await p.setViewportSize(view)
   const para=guide.locator(':scope > p').first(),regular=await para.evaluate(e=>parseFloat(getComputedStyle(e).fontSize))
   await p.evaluate(()=>document.documentElement.style.fontSize='200%')
   assert.ok(Math.abs(await para.evaluate(e=>parseFloat(getComputedStyle(e).fontSize))-regular*2)<.3)
   assert.ok(await dialog.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2))
   await p.evaluate(()=>document.documentElement.style.removeProperty('font-size'))
  }
  await p.setViewportSize({width:393,height:852});await guide.getByRole('heading').scrollIntoViewIfNeeded()
  await p.screenshot({path:'test-results/leviticus-verse-meaning-mobile.png',animations:'disabled'})
  await p.goto(url+'#Lev.26.45/drc')
  await p.getByRole('button',{name:'Leviticus 26:45',exact:true}).tap()
  const picker=p.getByRole('dialog',{name:'Choose a passage',exact:true}),verse=picker.getByRole('combobox',{name:'Verse',exact:true})
  assert.ok(await verse.locator('option[value="Lev.26.46"]').evaluate(option=>option.disabled))
  await picker.getByRole('combobox',{name:'Bible edition',exact:true}).selectOption('kjv')
  assert.equal(await verse.locator('option[value="Lev.26.46"]').evaluate(option=>option.disabled),false)
  await verse.selectOption('Lev.26.46');await picker.getByRole('button',{name:'Read selected verse',exact:true}).tap()
  await p.getByRole('button',{name:'Leviticus 26:46',exact:true}).waitFor()
  await p.getByRole('button',{name:'Study',exact:true}).tap();await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'leviticus26-46')
  assert.deepEqual(external,[]);assert.deepEqual(errors,[])
 }finally{await ctx.close()}
 const offline=await browser.newContext({viewport:{width:1440,height:920},reducedMotion:'reduce'})
 try{
  const p=await offline.newPage();await p.goto(url+'#Lev.26.45/drc')
  await p.getByRole('button',{name:'Leviticus 26:45',exact:true}).waitFor()
  await p.waitForFunction(()=>navigator.serviceWorker?.controller!=null)
  await offline.setOffline(true)
  await p.getByRole('button',{name:'Study',exact:true}).click()
  const guide=p.getByRole('region',{name:'What this verse means'});await guide.waitFor()
  assert.equal(await guide.getAttribute('data-verse-guide'),'leviticus26-45')
  await p.reload();await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'leviticus26-45')
 }finally{await offline.close()}
 console.log('Leviticus exact source/native colophon, named readings, unavailable picker, 200% and previously unopened offline guide passed.')
}
