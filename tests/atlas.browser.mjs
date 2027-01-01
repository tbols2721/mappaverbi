import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { preview } from 'vite'
import { mkdir } from 'node:fs/promises'

const server=await preview({preview:{host:'127.0.0.1',port:4183,strictPort:false}})
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
await mkdir('test-results',{recursive:true})
try{
  for(const [name,viewport] of [['desktop',{width:1487,height:1058}],['mobile',{width:393,height:852}],['desktop-small',{width:1024,height:768}],['landscape',{width:844,height:390}]]){
    const context=await browser.newContext({viewport,isMobile:name==='mobile'||name==='landscape',hasTouch:name==='mobile'||name==='landscape',deviceScaleFactor:1})
    const page=await context.newPage(),errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    await page.goto(server.resolvedUrls.local[0])
    const click=(label,scope=page)=>scope.getByRole('button',{name:label,exact:true}).click()
    const sheet=page.getByRole('dialog')
    await click('Atlas')
    await sheet.getByRole('heading',{name:'Covenant at Sinai'}).waitFor()
    const chart=sheet.locator('.atlas-map canvas')
    await chart.waitFor()
    const chartBounds=await chart.boundingBox()
    assert.ok(chartBounds.width>=200&&chartBounds.height>=300,JSON.stringify(chartBounds))
    const pixels=async()=>chart.evaluate(c=>c.toDataURL())
    await sheet.locator('.atlas-map .chart[data-map-detail="ready"]').waitFor()
    const initial=await pixels()
    await sheet.getByRole('checkbox',{name:'Regional marker halos'}).uncheck()
    assert.notEqual(await pixels(),initial)
    await sheet.getByRole('checkbox',{name:'Regional marker halos'}).check()
    await click('Zoom in',sheet)
    await sheet.locator('.atlas-map .chart[data-map-zoom="2.000"]').waitFor()
    assert.notEqual(await pixels(),initial)
    await click('Reset map',sheet)
    await sheet.locator('.atlas-map .chart[data-map-zoom="1.000"]').waitFor()
    await sheet.locator('.scroll').evaluate(el=>el.scrollTop=0)
    const bounds=await sheet.boundingBox()
    assert.equal(Math.round(bounds.width),viewport.width)
    assert.equal(Math.round(bounds.height),viewport.height)
    await page.screenshot({path:'test-results/atlas-desk-'+name+'.png',animations:'disabled'})
    if(name==='landscape'||name==='desktop-small'){
      await chart.scrollIntoViewIfNeeded()
      await page.screenshot({path:'test-results/atlas-desk-'+name+'-map.png',animations:'disabled'})
    }
    await click('Exodus 14 · Crossing',sheet)
    await sheet.getByRole('heading',{name:'Crossing the sea'}).waitFor()
    await sheet.getByText('The crossing site and route are debated. No event marker or route is drawn.').waitFor()
    await click('Compare editions',sheet)
    await sheet.getByRole('heading',{name:/Exodus 14:21/}).first().waitFor()
    await click('Back',sheet)
    await sheet.getByRole('heading',{name:'Crossing the sea'}).waitFor()
    await click('Read in context',sheet)
    await sheet.getByRole('heading',{name:/Exodus 14 ·/}).waitFor()
    await click('Back',sheet)
    await click('Connections',sheet)
    await sheet.getByText(/Cross-references for Exodus 14:21/).waitFor()
    await click('Back',sheet)
    const search=sheet.getByRole('searchbox',{name:'Search places'})
    await search.fill('Chalcedon')
    await sheet.getByLabel('Place search results').getByRole('button',{name:'Chalcedon'}).click()
    await sheet.getByRole('heading',{name:'Chalcedon',exact:true}).waitFor()
    assert.equal(await sheet.getByRole('combobox',{name:'Map collection'}).inputValue(),'councils')
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    await click('Close',sheet)
    await page.waitForFunction(()=>navigator.serviceWorker?.controller!=null)
    await context.setOffline(true)
    await page.reload()
    await click('Atlas')
    await sheet.getByRole('heading',{name:'Covenant at Sinai'}).waitFor()
    await sheet.locator('.atlas-map .chart[data-map-detail="ready"]').waitFor()
    assert.ok((await pixels()).length>1000)
    // Both opt-in reader themes must still reach the same independent Atlas
    // Desk, even in a warmed offline browser. Its layout must not inherit a
    // dark study workspace that obscures the map or controls.
    if(name==='desktop-small'||name==='landscape'){
      await click('Close',sheet)
      const theme=name==='desktop-small'?'Emerald':'Crimson'
      await click('Reading appearance',page.getByRole('banner'))
      await click(theme,page.getByRole('dialog',{name:'Reading appearance'}))
      await click('Close',page.getByRole('dialog',{name:'Reading appearance'}))
      await click('Atlas')
      await sheet.getByRole('heading',{name:'Covenant at Sinai'}).waitFor()
      const themedChart=await chart.boundingBox()
      assert.ok(themedChart.width>=200&&themedChart.height>=300,JSON.stringify(themedChart))
      await click('Exodus 14 · Crossing',sheet)
      await click('Connections',sheet)
      const workspace=page.getByRole('dialog',{name:'Bible study'})
      await workspace.getByText(/Cross-references for Exodus 14:21/).waitFor()
      await click('Back',workspace)
      await sheet.getByRole('heading',{name:'Crossing the sea'}).waitFor()
    }
    assert.deepEqual(errors,[])
    await context.close()
    console.log(name+' Atlas Desk, halos, zoom, chapter navigation, back, comparison, cross-references, search, offline passed.')
  }
}finally{await browser.close();server.httpServer.close()}
