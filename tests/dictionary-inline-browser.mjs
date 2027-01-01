import assert from 'node:assert/strict'
import {loadCorpus} from '../cli/reader.mjs'
import {interfaceKey} from '../src/interface.js'

const db=loadCorpus()
const source='Gen.33.19',person='person-shechem-gen33-19',place='place-shechem-gen12-6'
const nameFor=(page,id)=>page.locator('dialog[open] .dictionary-name[data-entity-id="'+id+'"], .workspace-sheet:not(dialog *) .dictionary-name[data-entity-id="'+id+'"]').first()
export async function checkDictionaryInline(browser,url){
  for(const [theme,touch,viewport] of [
    ['classic',false,{width:1280,height:900}],
    ['crimson',true,{width:393,height:852}]
  ]){
    const context=await browser.newContext({viewport,hasTouch:touch,isMobile:touch})
    try{
      await context.addInitScript(({key,theme})=>localStorage.setItem(key,theme),{key:interfaceKey,theme})
      const page=await context.newPage(),errors=[],external=[]
      page.on('pageerror',error=>errors.push(error.message))
      page.on('request',request=>{if(new URL(request.url()).origin!==new URL(url).origin&&!request.url().startsWith('blob:'))external.push(request.url())})
      if(!touch){
        await page.goto(url+'#'+source+'/cpdv')
        const reading=page.locator('h1.verse')
        await reading.waitFor()
        assert.equal(await reading.textContent(),db.get(source).cpdv)
        assert.equal(await reading.locator('.dictionary-name').count(),0,'Read remains plain by default')
        const names=page.getByRole('button',{name:'Names & places',exact:true}).filter({visible:true})
        await names.click()
        const readerName=reading.locator('[data-entity-id="'+person+'"]')
        await readerName.waitFor()
        assert.equal(await reading.textContent(),db.get(source).cpdv)
        await readerName.click()
        await page.getByRole('dialog').getByText(/Son of Hamor, named in Genesis/).waitFor()
        await page.getByRole('dialog').getByRole('button',{name:'Close',exact:true}).click()
        await readerName.waitFor()
        assert.match(page.url(),/#Gen.33.19\/cpdv/)
      }
      await page.goto(url+'#study/'+source+'/cpdv')
      const shechem=nameFor(page,person)
      await shechem.waitFor()
      const verse=await shechem.evaluate(el=>el.closest('p.study-verse')?.textContent||el.parentElement.textContent)
      assert.equal(verse,db.get(source).cpdv,'annotation preserves full selected verse text')
      assert.equal(await shechem.textContent(),'Shechem')
      const hamor=nameFor(page,'person-hamor-gen33-19')
      assert.equal(await hamor.textContent(),'Hamor')
      if(!touch){
        await shechem.hover()
        const tooltip=page.getByRole('tooltip')
        await tooltip.getByText(/Son of Hamor/).waitFor()
        assert.equal(await page.getByRole('heading',{name:'People & Places'}).count(),0)
        await shechem.focus()
        await tooltip.waitFor()
        const rect=await tooltip.boundingBox()
        assert.ok(rect&&rect.x>=0&&rect.y>=0&&rect.x+rect.width<=viewport.width&&rect.y+rect.height<=viewport.height)
        await shechem.press('Escape')
        await tooltip.waitFor({state:'hidden'})
        await shechem.press('Enter')
      }else await shechem.tap()
      const dictionary=page.getByRole('dialog')
      await dictionary.getByRole('heading',{name:'People & Places'}).waitFor()
      await dictionary.getByText(/Son of Hamor, named in Genesis/).waitFor()
      assert.equal(await dictionary.getByRole('button',{name:'Show offline map',exact:true}).count(),0)
      await dictionary.getByRole('button',{name:'Back',exact:true}).click()
      await shechem.waitFor()
      assert.match(page.url(),/#study\/Gen.33.19\/cpdv/)
      if(!touch)assert.ok(await shechem.evaluate(el=>el===document.activeElement),'keyboard focus restored')
      await page.goto(url+'#study/Gen.33.18/web')
      const city=nameFor(page,place)
      await city.waitFor()
      if(touch)await city.tap();else await city.click()
      await dictionary.getByText(/Tell Balatah · 32\.2136/).waitFor()
      await dictionary.getByRole('button',{name:'Back',exact:true}).click()
      await city.waitFor()
      await page.goto(url+'#study/Gen.33.20/cpdv')
      await page.getByRole('heading',{name:'Bible study',exact:true}).waitFor()
      await page.waitForFunction(()=>!document.querySelector('dialog[open] .dictionary-name,.workspace-sheet .dictionary-name'))
      assert.equal(await nameFor(page,person).count(),0)
      assert.equal(await nameFor(page,place).count(),0)
      assert.deepEqual(errors,[])
      assert.deepEqual(external,[])
    }finally{await context.close()}
  }
  console.log('Inline exact corpus text, desktop hover/focus/Escape/Enter, touch identity tap and Back passed.')
}
