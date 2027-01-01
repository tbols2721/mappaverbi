import assert from 'node:assert/strict'
import { defaults, key } from '../src/storage.js'
import { interfaceKey } from '../src/interface.js'

export async function checkInterfaces(browser,url){
  const legacy={...defaults,id:'John.3.16',lang:'drc',saved:[{id:'Num.21.9',lang:'drc'}],notes:{'John.3.16':{lang:'drc',text:'Synthetic annotation.',at:123}},completed:[1144],paths:{food:{step:2,done:false}}}
  const context=await browser.newContext({viewport:{width:1487,height:1058},hasTouch:true})
  const page=await context.newPage()
  const errors=[]
  page.on('pageerror',error=>errors.push(error.message))
  const button=name=>page.getByRole('button',{name,exact:true})
  const switcher=async name=>(await page.locator('dialog[open] [aria-label=Interface]').count()?page.locator('dialog[open] [aria-label=Interface]'):page.getByRole('banner').getByRole('group',{name:'Interface'})).getByRole('button',{name,exact:true})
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
    // Tap the switcher after scrolling through a real long study on touch screens.
    await mode('Emerald','emerald')
    for(const viewport of [{width:393,height:852},{width:844,height:390}]){
      await page.setViewportSize(viewport)
      await page.evaluate(()=>window.scrollTo(0,0))
      const cdp=await context.newCDPSession(page)
      // Use OS-style touch movement rather than an automatic locator scroll.
      for(let n=0;n<3;n++){
        const x=Math.round(viewport.width*.6), startY=Math.round(viewport.height*.85), endY=Math.round(viewport.height*.34)
        await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y:startY}]})
        for(let i=1;i<=7;i++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:Math.round(startY+(endY-startY)*i/7)}]})
        await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
      }
      await page.waitForFunction(()=>window.scrollY>100,{},{timeout:3500})
      await cdp.detach()
      // Scroll fully to the end; test that the selector remains hit-testable there.
      await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight))
      await page.waitForFunction(async()=>{const y=window.scrollY;await new Promise(r=>setTimeout(r,180));return window.scrollY===y})
      const control=await switcher('Crimson'), box=await control.boundingBox()
      assert.ok(box&&box.y>=0&&box.y+box.height<viewport.height/2,'Switcher stays above scroll content')
      await control.tap()
      await page.waitForFunction(()=>document.querySelector('.app')?.dataset.interface==='crimson')
      await (await switcher('Emerald')).tap()
      await page.waitForFunction(()=>document.querySelector('.app')?.dataset.interface==='emerald')
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
    }
    await page.getByRole('banner').getByRole('button',{name:'Settings',exact:true}).tap()
    const settings=page.getByRole('dialog',{name:'Settings'})
    await settings.getByRole('group',{name:'Interface'}).waitFor()
    await mode('Crimson','crimson')
    await settings.getByRole('button',{name:'Back',exact:true}).tap()
    await study.getByRole('heading',{name:'What this verse means'}).waitFor()
    assert.equal(await (await switcher('Crimson')).getAttribute('aria-pressed'),'true')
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
