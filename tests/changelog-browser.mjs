import assert from 'node:assert/strict'
export async function checkChangelog(browser,url){
 for(const [width,height,large] of [[1280,900,false],[393,852,false],[320,640,true]]){
  const context=await browser.newContext({viewport:{width,height},hasTouch:width<500,isMobile:width<500})
  const page=await context.newPage(),external=[]
  page.on('request',r=>{if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==new URL(url).origin)external.push(r.url())})
  try{
   const response=await context.request.get(new URL('whats-new.json',url).href)
   assert.ok(response.ok());const notes=await response.json()
   await page.goto(url);await page.getByRole('button',{name:'Settings',exact:true}).waitFor()
   if(large)await page.evaluate(()=>document.documentElement.style.fontSize='200%')
   await page.getByRole('button',{name:'Settings',exact:true}).click()
   const dialog=page.getByRole('dialog')
   await dialog.getByRole('button',{name:/What's new/}).click()
   await dialog.getByRole('heading',{name:"What's new",exact:true}).waitFor()
   await dialog.getByRole('heading',{name:notes.mode==='development'?'Unreleased development':'Version '+notes.versionName,exact:true}).waitFor()
   const current=notes.current||notes.preview
   await dialog.getByRole('heading',{name:current.title,exact:true}).waitFor()
   for(const c of current.changes)await dialog.getByText(c.text,{exact:true}).waitFor()
   for(const skip of notes.skippedVersions||[]){
    await dialog.getByText('1.0.'+skip.versionCode+' — Not published',{exact:true}).waitFor()
    await dialog.getByText(skip.reason,{exact:true}).waitFor()
    assert.equal(await dialog.getByRole('link',{name:new RegExp('1\\.0\\.'+skip.versionCode)}).count(),0)
   }
   const entries=dialog.locator('details.change-entry')
   assert.equal(await entries.count(),notes.history.length)
   await entries.first().locator('summary').focus()
   await page.keyboard.press('Enter')
   await entries.first().getByText(notes.history[0].changes[0].text,{exact:true}).waitFor()
   assert.ok(await entries.first().locator('summary').evaluate(e=>e.getBoundingClientRect().height>=48))
   assert.ok(await dialog.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+1))
   await page.screenshot({path:'test-results/changelog-'+width+(large?'-large':'')+'.png',animations:'disabled'})
   await dialog.getByRole('button',{name:'Back',exact:true}).click()
   await dialog.getByRole('button',{name:/What's new/}).waitFor()
   await dialog.getByRole('button',{name:/What's new/}).click()
   await dialog.getByRole('heading',{name:current.title,exact:true}).waitFor()
   await page.waitForFunction(()=>navigator.serviceWorker?.controller!=null)
   await context.setOffline(true)
   await page.reload();await page.getByRole('button',{name:'Settings',exact:true}).click()
   await dialog.getByRole('button',{name:/What's new/}).click()
   await dialog.getByRole('heading',{name:current.title,exact:true}).waitFor()
   assert.deepEqual(external,[])
  }finally{await context.close()}
 }
 console.log('Changelog: exact artifact text, offline reload, keyboard details, desktop/mobile/large text passed.')
}
