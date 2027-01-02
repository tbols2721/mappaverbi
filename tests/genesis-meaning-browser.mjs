import assert from 'node:assert/strict'
export async function checkGenesisMeaning(url,browser){
 const origin=new URL(url).origin,ctx=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,isMobile:true,serviceWorkers:'block',reducedMotion:'reduce'})
 const requests=[],external=[],errors=[]
 await ctx.route('**/*',r=>{if(new URL(r.request().url()).origin!==origin){external.push(r.request().url());return r.abort()}return r.continue()})
 try{
  const p=await ctx.newPage();p.on('request',r=>requests.push(r.url()));p.on('pageerror',e=>errors.push(e.message))
  await p.goto(url+'#Gen.49.32/drc')
  await p.getByRole('button',{name:'Genesis 49:32',exact:true}).waitFor()
  assert.ok(!requests.some(x=>/\/genesis[0-9]+-/.test(x)),'Read must not request Genesis source shards')
  await p.getByRole('button',{name:'Study',exact:true}).tap()
  const dialog=p.getByRole('dialog'),guide=dialog.getByRole('region',{name:'What this verse means'})
  await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'genesis49-33')
  const cases=[
   ['Gen.5.31','drc','genesis5-31',/combine in this row/],
   ['Gen.5.32','kjv','genesis5-32',/carry its contents in 5:31/],
   ['Gen.49.32','web','genesis49-32',/no independent repetition/],
   ['Gen.49.32','vul','genesis49-33',/no Latin 49:33 row/],
   ['Gen.50.22','cpdv','genesis50-22',/Latin witnesses also include/],
   ['Gen.50.23','kjv','genesis50-23',/no separate anchor here/],
   ['Gen.50.23','drc','genesis50-24',/Latin native23/],
   ['Gen.50.25','drc','genesis50-26',/Latin native25/],
   ['Gen.50.26','web','genesis50-26',/no Latin native26 row/],
   ['Gen.49.10','drc','genesis49-10',/Shiloh/],
   ['Gen.3.15','drc','genesis3-15',/final pronouns differ significantly/]
  ]
  for(const [ref,edition,id,claim] of cases){
   await p.goto(url+'#study/'+ref+'/'+edition+'/guide')
   await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),id)
   assert.match(await guide.textContent(),claim)
   assert.match(await guide.textContent(),new RegExp(ref.replace('Gen.','Genesis ').replace('.',':')+' · '+edition.toUpperCase()))
   if(id==='genesis49-10'){
    const summary=guide.getByText('Compare named readings (2)',{exact:true});await summary.focus();await p.keyboard.press('Enter')
    await guide.getByLabel('Choose a source').selectOption('1')
    await guide.getByText(/Calvin reads the scepter as a promise/).waitFor()
    const calvin=guide.getByRole('link',{name:/Commentary on Genesis, chapter 49/})
    assert.equal(await calvin.getAttribute('href'),'https://ccel.org/c/calvin/comment2/ge21-50.htm')
   }
  }
  const compare=guide.getByText('Compare named readings (4)',{exact:true});await compare.focus();await p.keyboard.press('Enter')
  await guide.getByLabel('Choose a source').selectOption('1')
  await guide.getByText('Rashi explains hostility and the head-and-heel images in the serpent narrative, including inherited interpretive traditions.',{exact:true}).waitFor()
  const jewish=guide.getByRole('link',{name:/Commentary on Genesis 3/});assert.equal(await jewish.getAttribute('href'),'https://www.chabad.org/library/bible_cdo/aid/8167/jewish/Chapter-3.htm');assert.equal(await jewish.getAttribute('rel'),'noopener noreferrer')
  await guide.getByLabel('Choose a source').selectOption('2')
  await guide.getByText('The Catechism reads the verse as the first announcement of redemption in Christ and presents Mary in a new-Eve interpretation, dependent on Christ’s grace.',{exact:true}).waitFor()
  assert.equal(await guide.getByRole('link',{name:/Catechism of the Catholic Church, The Fall/}).getAttribute('href'),'https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_one/article_1/paragraph_7_the_fall.html')
  for(const view of [{width:320,height:640},{width:393,height:852},{width:852,height:393}]){
   await p.setViewportSize(view)
   const para=guide.locator(':scope > p').first(),regular=await para.evaluate(e=>parseFloat(getComputedStyle(e).fontSize))
   await p.evaluate(()=>document.documentElement.style.fontSize='200%')
   assert.ok(Math.abs(await para.evaluate(e=>parseFloat(getComputedStyle(e).fontSize))-regular*2)<.3)
   assert.ok(await dialog.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2))
   await p.evaluate(()=>document.documentElement.style.removeProperty('font-size'))
  }
  await p.setViewportSize({width:393,height:852});await guide.getByRole('heading').scrollIntoViewIfNeeded()
  await p.screenshot({path:'test-results/genesis-verse-meaning-mobile.png',animations:'disabled'})
  await p.goto(url+'#Gen.49.32/drc')
  await p.getByRole('button',{name:'Genesis 49:32',exact:true}).tap()
  const picker=p.getByRole('dialog',{name:'Choose a passage',exact:true}),verse=picker.getByRole('combobox',{name:'Verse',exact:true})
  assert.ok(await verse.locator('option[value="Gen.49.33"]').evaluate(option=>option.disabled))
  await picker.getByRole('combobox',{name:'Bible edition',exact:true}).selectOption('kjv')
  assert.equal(await verse.locator('option[value="Gen.49.33"]').evaluate(option=>option.disabled),false)
  await verse.selectOption('Gen.49.33');await picker.getByRole('button',{name:'Read selected verse',exact:true}).tap()
  await p.getByRole('button',{name:'Genesis 49:33',exact:true}).waitFor()
  await p.getByRole('button',{name:'Study',exact:true}).tap();await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'genesis49-33')
  assert.deepEqual(external,[]);assert.deepEqual(errors,[])
 }finally{await ctx.close()}
 const offline=await browser.newContext({viewport:{width:1440,height:920},reducedMotion:'reduce'})
 try{
  const p=await offline.newPage();await p.goto(url+'#Gen.50.23/drc')
  await p.getByRole('button',{name:'Genesis 50:23',exact:true}).waitFor()
  await p.waitForFunction(()=>navigator.serviceWorker?.controller?.state==='activated')
  await offline.setOffline(true)
  await p.getByRole('button',{name:'Study',exact:true}).click()
  const guide=p.getByRole('region',{name:'What this verse means'});await guide.waitFor()
  assert.equal(await guide.getAttribute('data-verse-guide'),'genesis50-24')
  await p.reload();await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'genesis50-24')
 }finally{await offline.close()}
 console.log('Genesis exact split/merged native anchors, named readings and source metadata, unavailable picker, 200% and previously unopened offline guide passed.')
}
