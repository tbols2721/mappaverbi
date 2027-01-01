import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
export async function checkPrivacySupport(browser,url){
  const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true})
  const page=await context.newPage(),external=[]
  page.on('request',r=>{if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==new URL(url).origin)external.push(r.url())})
  try{
    const synthetic=await readFile(new URL('./fixtures/versevale-schema1.json',import.meta.url),'utf8')
    await page.addInitScript(raw=>{if(!localStorage.getItem('versevale:1'))localStorage.setItem('versevale:1',raw)},synthetic)
    await page.goto(url)
    // Let the reader finish its ordinary initial reading-history update before
    // comparing the complete synthetic journal across privacy navigation.
    await page.waitForFunction(()=>{
      const journal=JSON.parse(localStorage.getItem('versevale:1')||'{}'),now=new Date()
      const today=[now.getFullYear(),now.getMonth()+1,now.getDate()].map(part=>String(part).padStart(2,'0')).join('-')
      return journal.history?.[0]?.id==='John.3.16'&&journal.history[0].lang==='drc'&&journal.days?.includes(today)
    })
    await page.getByRole('button',{name:'Settings',exact:true}).tap()
    const dialog=page.getByRole('dialog')
    await dialog.getByText('A personal Bible reading, study and historical research companion. For Catholic liturgy, use the readings approved in your diocese.',{exact:true}).waitFor()
    const privacy=dialog.locator('details.privacy-card').first(),support=dialog.locator('details.privacy-card').last()
    // Capture only fresh synthetic profile keys, never existing user storage.
    const before=await page.evaluate(()=>JSON.stringify({journal:JSON.parse(localStorage.getItem('versevale:1')),interface:localStorage.getItem('mappaverbi:interface:1'),studyAlong:localStorage.getItem('mappaverbi:study-along:1')}))
    assert.ok(Object.keys(JSON.parse(before).journal.notes).length>0)
    await privacy.locator('summary').tap()
    await privacy.getByRole('heading',{name:'Optional actions that can leave the app'}).waitFor()
    await privacy.getByText(/GitHub Pages logs visitor IP addresses/).waitFor()
    await support.locator('summary').tap()
    await support.getByRole('link',{name:'Public GitHub issue tracker',exact:true}).waitFor()
    assert.match(await support.innerText(),/Issues and comments are public/)
    assert.equal(await dialog.locator('.scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1),true)
    const after=await page.evaluate(()=>JSON.stringify({journal:JSON.parse(localStorage.getItem('versevale:1')),interface:localStorage.getItem('mappaverbi:interface:1'),studyAlong:localStorage.getItem('mappaverbi:study-along:1')}))
    assert.equal(after,before)
    await page.waitForFunction(()=>navigator.serviceWorker?.controller!=null)
    await context.setOffline(true)
    await page.goto(new URL('privacy.html',url).href)
    await page.getByRole('heading',{name:'Privacy notice',exact:true}).waitFor()
    await page.getByText(/not encrypted by the app/).waitFor()
    await page.getByRole('navigation').getByRole('link',{name:'Support and rights',exact:true}).tap()
    await page.getByRole('heading',{name:'Support and rights',exact:true}).waitFor()
    await page.getByText(/Issues and comments are public/).waitFor()
    assert.deepEqual(external,[])
  }finally{await context.close()}
  console.log('Privacy and support: in-app mobile accessible, unchanged local records, offline public pages and no external auto-fetch passed.')
}
