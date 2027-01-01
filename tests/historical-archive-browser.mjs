import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {archiveById,verifyArchiveBytes} from '../src/historicalArchiveData.js'
import {webcrypto} from 'node:crypto'

async function expected(id,part){
  const doc=archiveById(id)
  const data=await verifyArchiveBytes(doc,new Uint8Array(readFileSync(new URL('../documents/'+(doc.kind==='historical'?'historical/':'jewish-historical/')+doc.path,import.meta.url))),webcrypto)
  return data.parts[part-1].text
}
export async function checkHistoricalArchive(browser,url){
  const ctx=await browser.newContext({viewport:{width:1400,height:900}}),page=await ctx.newPage(),foreign=[],errors=[]
  const origin=new URL(url).origin,button=(name,scope=page)=>scope.getByRole('button',{name,exact:typeof name==='string'})
  page.on('pageerror',e=>errors.push(e.message))
  ctx.on('request',r=>{if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==origin)foreign.push(r.url())})
  await ctx.route('**/*',r=>/^https?:/.test(r.request().url())&&new URL(r.request().url()).origin!==origin?r.abort():r.continue())
  const dialog=page.getByRole('dialog',{name:'Historical documents',exact:true})
  const text=dialog.getByRole('region',{name:'Historical source text'}).locator('.archive-text')
  try{
    await page.goto(url);await button('Psalm 22:2').waitFor()
    await page.waitForFunction(()=>{let s=JSON.parse(localStorage.getItem('versevale:1')||'{}');return s.history?.some(x=>x.id==='Ps.22.2')&&s.days?.length})
    const baseline=await page.evaluate(()=>localStorage.getItem('versevale:1'))
    await button('Bible').click();await button(/^Guided studies/).click();await button(/^Historical documents/).click()
    await dialog.waitFor();assert.equal(await dialog.locator('.archive-row').count(),23)
    await dialog.getByRole('searchbox',{name:'Search historical documents'}).fill('josephus')
    assert.equal(await dialog.locator('.archive-row').count(),4)
    await button(/Jewish Antiquities, Book XVIII/,dialog).click()
    await text.waitFor();assert.equal(await text.textContent(),await expected('antiquities-18',1))
    await dialog.getByRole('combobox',{name:'Source section'}).selectOption('5')
    await dialog.getByRole('heading',{name:'Whiston chapter 5',exact:true}).waitFor()
    assert.equal(await text.textContent(),await expected('antiquities-18',5))
    assert.match(page.url(),/#learn\/archive\/antiquities-18\/5$/)
    assert.match(await dialog.getByText('Digital transcription reuse notice').textContent(),/Digital/)
    await dialog.getByText('Full local reuse terms',{exact:true}).click()
    assert.equal(await dialog.locator('#archive-reuse-terms').getAttribute('open'),'')
    await button('Next archive section',dialog).click()
    await dialog.getByRole('heading',{name:'Whiston chapter 6',exact:true}).waitFor()
    await button('All historical documents',dialog).click()
    assert.equal(await dialog.getByRole('searchbox',{name:'Search historical documents'}).inputValue(),'josephus')
    await dialog.getByRole('searchbox',{name:'Search historical documents'}).fill('')
    await dialog.getByRole('combobox',{name:'Historical document collection'}).selectOption('he')
    assert.equal(await dialog.locator('.archive-row').count(),8)
    await button(/Mishnah – Pesachim, chapter 10/,dialog).click();await text.waitFor()
    assert.equal(await text.getAttribute('dir'),'rtl');assert.equal(await text.getAttribute('lang'),'he')
    assert.equal(await text.textContent(),await expected('mishnah-pesachim-10-he',1))
    for(const [width,height] of [[393,852],[844,390],[1024,768]]){
      await page.setViewportSize({width,height})
      assert.ok(await dialog.locator('.scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
      assert.ok(await text.boundingBox())
    }
    await page.goto(url+'#learn/history/josephus-baptist')
    const evidence=page.getByRole('dialog',{name:'Historical evidence',exact:true})
    await button(/Josephus · Antiquities XVIII.5/,evidence).click();await text.waitFor()
    assert.equal(await text.textContent(),await expected('antiquities-18',5))
    await button('Back',dialog).click();await evidence.getByRole('heading',{name:'Josephus on John the Baptist'}).waitFor()
    await page.goto(url+'#learn/archive/mishnah-pesachim-10-en-1843-scan/5')
    await text.waitFor();assert.equal(await text.textContent(),await expected('mishnah-pesachim-10-en-1843-scan',5))
    await page.waitForFunction(()=>navigator.serviceWorker?.controller!=null)
    await ctx.setOffline(true);await page.reload();await text.waitFor()
    assert.equal(await text.textContent(),await expected('mishnah-pesachim-10-en-1843-scan',5))
    assert.equal(await page.evaluate(()=>localStorage.getItem('versevale:1')),baseline)
    assert.deepEqual(foreign,[]);assert.deepEqual(errors,[])
  }finally{await ctx.close()}
  const studyContext=await browser.newContext({viewport:{width:1366,height:900},serviceWorkers:'block'}),sp=await studyContext.newPage()
  try{
    await sp.goto(url+'#study/Exod.12.8/drc/texts')
    const study=sp.getByRole('dialog',{name:'Bible study',exact:true})
    await button(/Mishnah · Pesachim X.5/,study).click()
    const archive=sp.getByRole('dialog',{name:'Historical documents',exact:true})
    const localText=archive.getByRole('region',{name:'Historical source text'}).locator('.archive-text')
    await localText.waitFor();assert.equal(await localText.textContent(),await expected('mishnah-pesachim-10-en-1843-scan',5))
    await button('Back',archive).click();await study.waitFor()
    await button('Close',study).click()
    await button('Research',sp.getByRole('group',{name:'Reading mode'})).click()
    const desk=sp.getByRole('main',{name:'Research workspace'})
    await desk.waitFor();await button('Historical documents',desk).click()
    await archive.getByRole('searchbox',{name:'Search historical documents'}).waitFor()
    await button('Close',archive).click();await desk.waitFor()
  }finally{await studyContext.close()}
  // No worker: prove selecting the directory does not fetch any text, and a
  // corrupted asset fails closed rather than displaying a partial document.
  const bad=await browser.newContext({serviceWorkers:'block'}),p=await bad.newPage(),files=[]
  bad.on('request',r=>{if(/\/assets\/(?:antiquities|mishnah)-.*\.txt$/.test(r.url()))files.push(r.url())})
  try{
    await p.goto(url+'#learn/archive')
    const d=p.getByRole('dialog',{name:'Historical documents',exact:true})
    await d.getByRole('status').getByText('23 of 23 historical documents').waitFor()
    assert.deepEqual(files,[])
    await bad.route(/\/assets\/antiquities-18-.*\.txt$/,async r=>{
      const source=await r.fetch(),body=Buffer.from(await source.body());body[500]^=1
      await r.fulfill({response:source,body})
    })
    await button(/Jewish Antiquities, Book XVIII/,d).click()
    await d.getByRole('alert').getByText(/could not be verified/).waitFor()
    assert.equal(await d.getByRole('region',{name:'Historical source text'}).count(),0)
    assert.equal(files.length,1)
  }finally{await bad.close()}
  console.log('Historical documents: real library and evidence entries, exact source text, license, section navigation, nested Back, RTL, responsive, offline and tamper rejection passed.')
}
