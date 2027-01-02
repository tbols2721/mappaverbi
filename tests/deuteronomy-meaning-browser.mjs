import assert from 'node:assert/strict'
export async function checkDeuteronomyMeaning(url,browser){
 const origin=new URL(url).origin,ctx=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,isMobile:true,serviceWorkers:'block',reducedMotion:'reduce'})
 const requests=[],external=[],errors=[]
 await ctx.route('**/*',r=>{if(new URL(r.request().url()).origin!==origin){external.push(r.request().url());return r.abort()}return r.continue()})
 try{
  const p=await ctx.newPage();p.on('request',r=>requests.push(r.url()));p.on('pageerror',e=>errors.push(e.message))
  await p.goto(url+'#Deut.5.17/drc')
  await p.getByRole('button',{name:'Deuteronomy 5:17',exact:true}).waitFor()
  assert.ok(!requests.some(x=>/\/(deuteronomy[0-9]+|deuteronomyEditorialSources)-/.test(x)),'Read must not request Deuteronomy source shards or helper')
  await p.getByRole('button',{name:'Study',exact:true}).tap()
  const dialog=p.getByRole('dialog'),guide=dialog.getByRole('region',{name:'What this verse means'})
  await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'deuteronomy5-17')
  const cases=[
   ['Deut.5.17','web','deuteronomy5-17',/DRC\/KJV.*CPDV\/WEB/],
   ['Deut.5.18','drc','deuteronomy5-18',/adultery/i],
   ['Deut.12.32','drc','deuteronomy12-32',/13:1 in the Hebrew numbering/],
   ['Deut.13.1','kjv','deuteronomy13-1',/13:2/],
   ['Deut.22.30','vul','deuteronomy22-30',/Hebrew\/Rashi and NABRE23:1/],
   ['Deut.23.1','cpdv','deuteronomy23-1',/23:2/],
   ['Deut.29.1','drc','deuteronomy29-1',/28:69/],
   ['Deut.29.2','web','deuteronomy29-2',/Hebrew\/NABRE29:1/],
   ['Deut.5.7','kjv','deuteronomy5-7',/prohibits other gods/]
  ]
  for(const [ref,edition,id,claim] of cases){
   await p.goto(url+'#study/'+ref+'/'+edition+'/guide')
   await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),id)
   assert.match(await guide.textContent(),claim)
   assert.match(await guide.textContent(),new RegExp(ref.replace('Deut.','Deuteronomy ').replace('.',':')+' · '+edition.toUpperCase()))
  }
  const compare=guide.getByText('Compare named readings (2)',{exact:true});await compare.focus();await p.keyboard.press('Enter')
  await guide.getByText('The Catholic catechism follows the Augustinian grouping, treating the other-gods and image material within its first-commandment treatment. It recognizes different numbering traditions.',{exact:true}).waitFor()
  const catholic=guide.getByRole('link',{name:/Ten Commandments §§2056–2069/});assert.equal(await catholic.getAttribute('href'),'https://www.vatican.va/content/catechism/en/part_three/section_two.html');assert.equal(await catholic.getAttribute('rel'),'noopener noreferrer')
  await guide.getByLabel('Choose a source').selectOption('1')
  await guide.getByText('The Westminster Larger Catechism treats the prohibition of other gods as the first commandment, with the image command separately addressed in Q107–110.',{exact:true}).waitFor()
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
  await p.screenshot({path:'test-results/deuteronomy-verse-meaning-mobile.png',animations:'disabled'})
  await p.goto(url+'#Deut.28.68/drc')
  await p.getByRole('button',{name:'Deuteronomy 28:68',exact:true}).tap()
  const picker=p.getByRole('dialog',{name:'Choose a passage',exact:true}),verse=picker.getByRole('combobox',{name:'Verse',exact:true})
  assert.equal(await verse.locator('option[value="Deut.28.69"]').count(),0)
  await picker.getByRole('combobox',{name:'Chapter',exact:true}).selectOption('29')
  await verse.selectOption('Deut.29.1');await picker.getByRole('button',{name:'Read selected verse',exact:true}).tap()
  await p.getByRole('button',{name:'Deuteronomy 29:1',exact:true}).waitFor()
  await p.getByRole('button',{name:'Study',exact:true}).tap();await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'deuteronomy29-1')
  assert.deepEqual(external,[]);assert.deepEqual(errors,[])
 }finally{await ctx.close()}
 const offline=await browser.newContext({viewport:{width:1440,height:920},reducedMotion:'reduce'})
 try{
  const p=await offline.newPage();await p.goto(url+'#Deut.29.1/drc')
  await p.getByRole('button',{name:'Deuteronomy 29:1',exact:true}).waitFor()
  await p.waitForFunction(()=>navigator.serviceWorker?.controller?.state==='activated')
  await offline.setOffline(true)
  await p.getByRole('button',{name:'Study',exact:true}).click()
  const guide=p.getByRole('region',{name:'What this verse means'});await guide.waitFor()
  assert.equal(await guide.getAttribute('data-verse-guide'),'deuteronomy29-1')
  await p.reload();await guide.waitFor();assert.equal(await guide.getAttribute('data-verse-guide'),'deuteronomy29-1')
 }finally{await offline.close()}
 console.log('Deuteronomy exact external numbering, native references, named source comparison, 200% and previously unopened offline guide passed.')
}
