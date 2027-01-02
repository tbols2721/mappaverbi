import assert from 'node:assert/strict'
export async function checkNumbersMeaning(url,browser){
 const origin=new URL(url).origin,ctx=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,isMobile:true,serviceWorkers:'block',reducedMotion:'reduce'})
 const requests=[],external=[],errors=[]
 await ctx.route('**/*',r=>{if(new URL(r.request().url()).origin!==origin){external.push(r.request().url());return r.abort()}return r.continue()})
 try{
  const p=await ctx.newPage();p.on('request',r=>requests.push(r.url()));p.on('pageerror',e=>errors.push(e.message))
  await p.goto(url+'#Num.13.1/drc')
  await p.getByRole('button',{name:'Numbers 13:1',exact:true}).waitFor()
  assert.ok(!requests.some(x=>/\/(numbers[0-9]+|numbers[0-9]+EditorialSources)-/.test(x)),'Read must not request Numbers source shards or helpers')
  await p.getByRole('button',{name:'Study',exact:true}).tap()
  const dialog=p.getByRole('dialog'),guide=dialog.getByRole('region',{name:'What this verse means'})
  await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'numbers13-1')
  const cases=[
   ['Num.12.16','kjv','numbers13-1',/Latin-family 13:1/],
   ['Num.13.1','web','numbers13-2',/speech begins at Latin-family 13:2/],
   ['Num.20.29','drc','numbers20-29',/not a separate native English verse/],
   ['Num.20.29','kjv','numbers20-30',/thirty days/],
   ['Num.27.4','drc','numbers27-5',/Moses/],
   ['Num.27.7','vul','numbers27-8a',/following instruction/],
   ['Num.27.7','kjv','numbers27-7',/affirms the daughters’ case/],
   ['Num.29.40','web','numbers30-1',/numbered 30:1/],
   ['Num.30.1','cpdv','numbers30-1',/numbered 30:1/],
   ['Num.10.29','kjv','numbers10-29',/grammatical attachment/]
  ]
  for(const [ref,edition,id,claim] of cases){
   await p.goto(url+'#study/'+ref+'/'+edition+'/guide')
   await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),id)
   assert.match(await guide.textContent(),claim)
   assert.match(await guide.textContent(),new RegExp(ref.replace('Num.','Numbers ').replace('.',':')+' · '+edition.toUpperCase()))
  }
  const summary=guide.getByText('Compare named readings (3)',{exact:true});await summary.focus();await p.keyboard.press('Enter')
  await guide.getByLabel('Choose a source').selectOption('1');await guide.getByText(/cannot be resolved with certainty/).waitFor()
  const judges=guide.getByRole('link',{name:/Judges 1 and notes/})
  assert.equal(await judges.getAttribute('href'),'https://bible.usccb.org/bible/judges/1?28=')
  assert.equal(await judges.getAttribute('rel'),'noopener noreferrer')
  for(const view of [{width:320,height:640},{width:393,height:852},{width:852,height:393}]){
   await p.setViewportSize(view)
   const para=guide.locator(':scope > p').first(),regular=await para.evaluate(e=>parseFloat(getComputedStyle(e).fontSize))
   await p.evaluate(()=>document.documentElement.style.fontSize='200%')
   assert.ok(Math.abs(await para.evaluate(e=>parseFloat(getComputedStyle(e).fontSize))-regular*2)<.3)
   assert.ok(await dialog.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2))
   await p.evaluate(()=>document.documentElement.style.removeProperty('font-size'))
  }
  await p.setViewportSize({width:393,height:852});await guide.getByRole('heading').scrollIntoViewIfNeeded()
  await p.screenshot({path:'test-results/numbers-verse-meaning-mobile.png',animations:'disabled'})
  await p.goto(url+'#Num.11.34/drc')
  await p.getByRole('button',{name:'Numbers 11:34',exact:true}).tap()
  const picker=p.getByRole('dialog',{name:'Choose a passage',exact:true}),verse=picker.getByRole('combobox',{name:'Verse',exact:true})
  assert.ok(await verse.locator('option[value="Num.11.35"]').evaluate(option=>option.disabled))
  await picker.getByRole('combobox',{name:'Bible edition',exact:true}).selectOption('kjv')
  assert.equal(await verse.locator('option[value="Num.11.35"]').evaluate(option=>option.disabled),false)
  await verse.selectOption('Num.11.35');await picker.getByRole('button',{name:'Read selected verse',exact:true}).tap()
  await p.getByRole('button',{name:'Numbers 11:35',exact:true}).waitFor()
  await p.getByRole('button',{name:'Study',exact:true}).tap();await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'numbers11-35')
  assert.deepEqual(external,[]);assert.deepEqual(errors,[])
 }finally{await ctx.close()}
 const offline=await browser.newContext({viewport:{width:1440,height:920},reducedMotion:'reduce'})
 try{
  const p=await offline.newPage();await p.goto(url+'#Num.27.7/drc')
  await p.getByRole('button',{name:'Numbers 27:7',exact:true}).waitFor()
  await p.waitForFunction(()=>navigator.serviceWorker?.controller!=null)
  await offline.setOffline(true)
  await p.getByRole('button',{name:'Study',exact:true}).click()
  const guide=p.getByRole('region',{name:'What this verse means'});await guide.waitFor()
  assert.equal(await guide.getAttribute('data-verse-guide'),'numbers27-8a')
  await p.reload();await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'numbers27-8a')
 }finally{await offline.close()}
 console.log('Numbers exact native chapter offsets, split clauses, named readings, unavailable picker, 200% and previously unopened offline guide passed.')
}
