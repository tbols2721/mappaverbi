import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

// Synthetic old backup used both as stored state and as a user-imported file.
export async function checkBrandCompatibility(browser,url){
  assert.equal(new URL(url).pathname,'/mappaverbi/')
  const raw=await readFile('tests/fixtures/versevale-schema1.json','utf8')
  const legacy=JSON.parse(raw)
  const stored=await browser.newContext({serviceWorkers:'block',viewport:{width:1280,height:900}})
  try{
    const page=await stored.newPage()
    // Set only the legacy storage key, on this isolated test origin, once.
    await page.addInitScript(value=>{
      if(!localStorage.getItem('versevale:1'))localStorage.setItem('versevale:1',value)
    },raw)
    await page.goto(url)
    await page.getByRole('button',{name:'John 3:16',exact:true}).waitFor()
    const state=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('versevale:1')))
    for(const k of ['id','lang','saved','notes','completed','rosary','practice','studies','paths'])
      assert.deepEqual((await state())[k],legacy[k],k)
    await page.goto(url+'#learn/food/2')
    await page.getByRole('heading',{name:'Who is being addressed?'}).waitFor()
    assert.match(page.url(),/#learn\/food\/2$/)
    await page.goto(url+'#study/John.3.16/drc/guide/14-21')
    await page.getByRole('region',{name:'What this verse means',exact:true}).getByRole('heading',{name:'What this verse means',exact:true}).waitFor()
    assert.equal(await page.getByRole('region',{name:'What this verse means',exact:true}).getAttribute('data-verse-guide'),'john3-16')
    await page.getByRole('region',{name:'Source-choice study',exact:true}).getByRole('heading',{name:'What this verse means',exact:true}).waitFor()
    assert.match(page.url(),/#study\/John\.3\.16\/drc\/guide\/14-21$/)
    await page.reload()
    await page.getByRole('region',{name:'What this verse means',exact:true}).getByRole('heading',{name:'What this verse means',exact:true}).waitFor()
    assert.equal(await page.getByRole('region',{name:'What this verse means',exact:true}).getAttribute('data-verse-guide'),'john3-16')
    await page.getByRole('region',{name:'Source-choice study',exact:true}).getByRole('heading',{name:'What this verse means',exact:true}).waitFor()
    assert.deepEqual((await state()).notes,legacy.notes)
  }finally{await stored.close()}
  const importer=await browser.newContext({serviceWorkers:'block',viewport:{width:1280,height:900},acceptDownloads:true})
  try{
    const page=await importer.newPage()
    await page.goto(url)
    await page.getByRole('button',{name:'Settings',exact:true}).click()
    await page.locator('input[type=file]').setInputFiles({name:'versevale-2026-12-31.json',mimeType:'application/json',buffer:Buffer.from(raw)})
    await page.getByRole('button',{name:'Replace data',exact:true}).click()
    await page.getByRole('status').filter({hasText:'Backup restored.'}).waitFor()
    const download=page.waitForEvent('download')
    await page.getByRole('button',{name:'Export backup',exact:true}).click()
    const file=await download
    assert.match(file.suggestedFilename(),/^mappaverbi-.*\.json$/)
    const exported=JSON.parse(await readFile(await file.path(),'utf8'))
    for(const k of ['schema','id','lang','saved','notes','history','completed','rosary','practice','studies','paths'])
      assert.deepEqual(exported[k],legacy[k],k)
  }finally{await importer.close()}
  console.log('Legacy stored schema 1, chapter/lesson progress, deep links and backup import/export passed.')
}
