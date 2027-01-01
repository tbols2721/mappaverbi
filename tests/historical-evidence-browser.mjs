import assert from 'node:assert/strict'
import {historicalEvidenceCards as cards,historicalEvidenceSources as sources} from '../src/historicalEvidenceData.js'

export async function checkHistoricalEvidence(browser,url){
  const context=await browser.newContext({viewport:{width:1366,height:900}})
  const page=await context.newPage(),errors=[],foreign=[]
  const origin=new URL(url).origin
  page.on('pageerror',error=>errors.push(error.message))
  context.on('request',request=>{const target=request.url();if(/^https?:/.test(target)&&new URL(target).origin!==origin)foreign.push(target)})
  // Abort any accidental external source request; it would still fail the test.
  await context.route('**/*',route=>{const target=route.request().url();return /^https?:/.test(target)&&new URL(target).origin!==origin?route.abort():route.continue()})
  const button=(name,scope=page)=>scope.getByRole('button',{name,exact:typeof name==='string'})
  const dialog=page.getByRole('dialog',{name:'Historical evidence',exact:true})
  try{
    await page.goto(url)
    await button('Psalm 22:2').waitFor()
    await page.waitForFunction(()=>{
      const s=JSON.parse(localStorage.getItem('versevale:1')||'{}')
      return s.history?.some(x=>x.id==='Ps.22.2')&&s.days?.length
    })
    const baseline=await page.evaluate(()=>localStorage.getItem('versevale:1'))
    await button('Bible').click()
    await button(/^Guided studies/).click()
    await button(/Historical evidence/).click()
    await dialog.waitFor()
    assert.equal(await dialog.locator('.history-evidence-card').count(),cards.length)
    assert.match(page.url(),/#learn\/history$/)
    const category=dialog.getByRole('combobox',{name:'Evidence category'})
    const search=dialog.getByRole('searchbox',{name:'Search historical evidence'})
    await category.selectOption('external-witness')
    await search.fill('josephus james')
    await dialog.getByRole('status').getByText(/evidence cards/).waitFor()
    assert.ok(await dialog.locator('.history-evidence-card').count()>0)
    await button(/Josephus on James/,dialog).click()
    await dialog.getByRole('heading',{name:'Josephus on James',exact:true}).waitFor()
    assert.match(page.url(),/#learn\/history\/josephus-james$/)
    await dialog.getByRole('heading',{name:'Limits and uncertainty',exact:true}).waitFor()
    const external=dialog.getByRole('link',{name:sources['josephus-20'].label,exact:true})
    assert.equal(await external.getAttribute('href'),sources['josephus-20'].url)
    assert.match(await external.getAttribute('rel'),/noopener/)
    assert.equal(await external.getAttribute('target'),'_blank')
    await button('Galatians 1:19',dialog).click()
    await page.getByRole('dialog',{name:'Bible study',exact:true}).waitFor()
    assert.match(page.url(),/#study\/Gal\.1\.19\/drc/)
    await button('Back',page.getByRole('dialog')).click()
    await dialog.getByRole('heading',{name:'Josephus on James'}).waitFor()
    await button('Jerusalem',dialog).click()
    const atlas=page.getByRole('dialog',{name:'Historical atlas',exact:true})
    await atlas.waitFor()
    await atlas.getByRole('heading',{name:'Jerusalem',exact:true}).waitFor()
    await button('Back',atlas).click()
    await dialog.getByRole('heading',{name:'Josephus on James'}).waitFor()
    await button('All evidence',dialog).click()
    assert.equal(await category.inputValue(),'external-witness')
    assert.equal(await search.inputValue(),'josephus james')
    await search.fill('synthetic-no-matches')
    await dialog.getByText('No matching evidence. Try another term or category.').waitFor()
    await page.goto(url+'#learn/history/nazareth-inscription')
    await dialog.getByRole('heading',{name:'The so-called Nazareth Inscription',exact:true}).waitFor()
    for(const [width,height] of [[393,852],[844,390]]){
      await page.setViewportSize({width,height})
      for(const mode of ['Emerald','Crimson','Classic']){
        await button('Reading appearance',dialog).click()
        const appearance=page.getByRole('dialog',{name:'Reading appearance'})
        await button(mode,appearance.getByRole('group',{name:'Interface'})).click()
        await button('Back',appearance).click()
        assert.equal(await page.locator('.app').getAttribute('data-interface'),mode.toLowerCase())
        assert.ok(await dialog.locator('.scroll').evaluate(node=>node.scrollWidth<=node.clientWidth+1))
      }
    }
    await page.waitForFunction(()=>navigator.serviceWorker?.controller!=null)
    await context.setOffline(true)
    await page.reload()
    await dialog.getByRole('heading',{name:'The so-called Nazareth Inscription',exact:true}).waitFor()
    assert.equal(await page.evaluate(()=>localStorage.getItem('versevale:1')),baseline)
    assert.deepEqual(errors,[])
    assert.deepEqual(foreign,[])
    console.log('Historical evidence: real entry, category/search, deep link, sources, exact study/Atlas Back, responsive/offline and unchanged legacy state passed.')
  }finally{await context.close()}
}
