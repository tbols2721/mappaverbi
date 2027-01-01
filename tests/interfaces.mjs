import assert from 'node:assert/strict'
import { defaults, key } from '../src/storage.js'
import { interfaceKey } from '../src/interface.js'

export async function checkInterfaces(browser,url){
  const legacy={...defaults,id:'John.3.16',lang:'drc',saved:[{id:'Num.21.9',lang:'drc'}],notes:{'John.3.16':{lang:'drc',text:'Synthetic annotation.',at:123}},completed:[1144],paths:{food:{step:2,done:false}}}
  const context=await browser.newContext({viewport:{width:1487,height:1058}})
  const page=await context.newPage()
  const errors=[]
  page.on('pageerror',error=>errors.push(error.message))
  const button=name=>page.getByRole('button',{name,exact:true})
  const switcher=async name=>(await page.locator('dialog[open] .interface-switcher').count()?page.locator('dialog[open] .interface-switcher'):page.getByRole('banner').getByRole('group',{name:'Interface'})).getByRole('button',{name,exact:true})
  const mode=async(name,value)=>{
    await (await switcher(name)).click()
    assert.equal(await (await switcher(name)).getAttribute('aria-pressed'),'true')
    assert.equal(await page.locator('.app').getAttribute('data-interface'),value)
    assert.equal(await page.evaluate(k=>localStorage.getItem(k),interfaceKey),value)
  }
  const legacyLink='#study/John.3.16/drc/guide/14-16'
  try{
    await page.addInitScript(({key,legacy})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(legacy))},{key,legacy})
    await page.goto(url)
    await button('John 3:16').waitFor()
    assert.equal(await page.locator('.app').getAttribute('data-interface'),'classic')
    await mode('Emerald','emerald')
    await page.goto(url+legacyLink)
    const study=page.getByRole('region',{name:'Bible study'})
    await study.getByRole('heading',{name:'What this verse means'}).waitFor()
    await study.getByRole('complementary',{name:'Connections'}).getByText('Romans 8:32',{exact:true}).waitFor()
    assert.equal(await study.getByRole('region',{name:'Reading passage'}).getByRole('button',{name:'Study John 3:16',exact:true}).getAttribute('aria-current'),'true')
    await page.keyboard.press('ArrowLeft')
    await study.getByRole('region',{name:'Reading passage'}).getByRole('button',{name:'Study John 3:15',exact:true}).waitFor()
    await page.keyboard.press('ArrowRight')
    await study.getByRole('region',{name:'Reading passage'}).getByRole('button',{name:'Study John 3:16',exact:true}).waitFor()
    await page.keyboard.press('e')
    assert.equal(await page.locator(':focus').textContent(),'DRC')
    await page.keyboard.press('Control+k')
    await page.getByRole('dialog').getByRole('searchbox').waitFor()
    await page.getByRole('dialog').getByRole('button',{name:'Close',exact:true}).click()
    await mode('Crimson','crimson')
    await page.goto(url+'#study/Num.21.9/drc/guide/8-9')
    await study.getByRole('complementary',{name:'Reference rail'}).getByText('John 3:14',{exact:true}).waitFor()
    await study.getByRole('region',{name:'Compared passage'}).waitFor()
    const compare=study.getByRole('button',{name:'Compare passages',exact:true})
    await compare.click()
    await study.getByRole('region',{name:'Compared passage'}).waitFor({state:'hidden'})
    await compare.click()
    await study.getByRole('region',{name:'Compared passage'}).waitFor()
    await page.reload()
    await button('Crimson').waitFor()
    assert.equal(await button('Crimson').getAttribute('aria-pressed'),'true')
    await page.setViewportSize({width:390,height:844})
    for(const [name,value] of [['Emerald','emerald'],['Crimson','crimson'],['Classic','classic']]){
      await page.goto(url+legacyLink)
      await mode(name,value)
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`${name} mobile horizontal overflow`)
      if(value==='classic')await page.getByRole('dialog').getByRole('heading',{name:'What this verse means'}).waitFor()
      else await study.getByRole('heading',{name:'What this verse means'}).waitFor()
      const restored=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
      assert.deepEqual(restored.saved,legacy.saved)
      assert.deepEqual(restored.notes,legacy.notes)
      assert.deepEqual(restored.completed,legacy.completed)
      assert.deepEqual(restored.paths,legacy.paths)
    }
    await page.setViewportSize({width:844,height:390})
    for(const [name,value] of [['Emerald','emerald'],['Crimson','crimson'],['Classic','classic']]){
      await mode(name,value)
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`${name} landscape horizontal overflow`)
      assert.ok(await (await switcher(name)).isVisible(),`${name} landscape switcher`)
    }
    await mode('Emerald','emerald')
    await page.waitForFunction(()=>navigator.serviceWorker?.controller!=null)
    await context.setOffline(true)
    await page.reload()
    await study.getByRole('heading',{name:'What this verse means'}).waitFor()
    assert.equal(await (await switcher('Emerald')).getAttribute('aria-pressed'),'true')
    await mode('Crimson','crimson')
    await study.getByRole('heading',{name:'What this verse means'}).waitFor()
    await mode('Classic','classic')
    await page.getByRole('dialog').getByRole('heading',{name:'What this verse means'}).waitFor()
    assert.deepEqual(errors,[])
    console.log('Classic, Emerald and Crimson, mobile layout, keyboard, exact legacy chapter/bookmark/note/lesson and deep link verified.')
  }finally{await context.close()}
}
