import assert from 'node:assert/strict'
import { defaults, key } from '../src/storage.js'
import { interfaceKey } from '../src/interface.js'
import {readingModeKey} from '../src/readingMode.js'
export async function checkInterfaces(browser,url){
 const legacy={...defaults,id:'John.3.16',lang:'drc',saved:[{id:'Num.21.9',lang:'drc'}],notes:{'John.3.16':{lang:'drc',text:'Synthetic annotation.',at:123}},completed:[1144],paths:{food:{step:2,done:false}}}
 const context=await browser.newContext({serviceWorkers:'block',viewport:{width:1487,height:1058},hasTouch:true})
 const page=await context.newPage(),errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 const b=(name,scope=page)=>scope.getByRole('button',{name,exact:true})
 const study=page.getByRole('dialog',{name:'Bible study'})
 const appearance=page.getByRole('dialog',{name:'Reading appearance'})
 async function palette(label,value,scope=page.getByRole('banner')){
  await b('Reading appearance',scope).click()
  await appearance.getByRole('group',{name:'Interface'}).getByRole('button',{name:label,exact:true}).click()
  assert.equal(await appearance.getByRole('button',{name:label,exact:true}).getAttribute('aria-pressed'),'true')
  assert.equal(await page.locator('.app').getAttribute('data-interface'),value)
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),interfaceKey),value)
  const back=b('Back',appearance)
  if(await back.isVisible())await back.click();else await b('Close',appearance).click()
 }
 try{
  await page.addInitScript(({key,legacy})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(legacy))},{key,legacy})
  await page.goto(url)
  await b('John 3:16').waitFor()
  assert.equal(await page.locator('.app').getAttribute('data-interface'),'classic')
  await palette('Emerald','emerald')
  await page.goto(url+'#study/John.3.16/drc/guide/14-16')
  await study.getByRole('region',{name:'What this verse means',exact:true}).getByRole('heading',{name:'What this verse means',exact:true}).waitFor()
    assert.equal(await study.getByRole('region',{name:'What this verse means',exact:true}).getAttribute('data-verse-guide'),'john3-16')
    await study.getByRole('region',{name:'Source-choice study',exact:true}).getByRole('heading',{name:'What this verse means',exact:true}).waitFor()
  assert.equal(await b('Go to verse 16',study).getAttribute('aria-current'),'true')
  await b('Study previous verse',study).click()
  assert.equal(await b('Go to verse 15',study).getAttribute('aria-current'),'true')
  await b('Study next verse',study).click()
  assert.equal(await b('Go to verse 16',study).getAttribute('aria-current'),'true')
  await b('Connections',study).click()
  await study.getByText('Why these verses belong together',{exact:true}).waitFor()
  await palette('Crimson','crimson',study)
  await study.getByText('Why these verses belong together',{exact:true}).waitFor()
  await page.reload()
  await study.getByRole('heading',{name:'Bible study',exact:true}).waitFor()
  assert.equal(await page.locator('.app').getAttribute('data-interface'),'crimson')
  // Appearance changes are now a separate menu; Study remains the same four-section view.
  for(const viewport of [{width:393,height:852},{width:844,height:390}]){
   await page.setViewportSize(viewport)
   for(const [name,value] of [['Emerald','emerald'],['Crimson','crimson'],['Classic','classic']]){
    await page.goto(url+'#study/John.3.16/drc/guide/14-16')
    await study.getByRole('region',{name:'What this verse means',exact:true}).getByRole('heading',{name:'What this verse means',exact:true}).waitFor()
    assert.equal(await study.getByRole('region',{name:'What this verse means',exact:true}).getAttribute('data-verse-guide'),'john3-16')
    await study.getByRole('region',{name:'Source-choice study',exact:true}).getByRole('heading',{name:'What this verse means',exact:true}).waitFor()
    await study.locator('.scroll').evaluate(el=>el.scrollTop=el.scrollHeight)
    await palette(name,value,study)
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
    assert.equal(await study.getByRole('group',{name:'Bible study section'}).getByRole('button').count(),4)
    const restored=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
    assert.deepEqual(restored.saved,legacy.saved);assert.deepEqual(restored.notes,legacy.notes);assert.deepEqual(restored.completed,legacy.completed);assert.deepEqual(restored.paths,legacy.paths)
   }
  }
  await page.setViewportSize({width:1487,height:1058})
  await b('Research',study.getByRole('group',{name:'Reading mode'})).click()
  const desk=page.getByRole('main',{name:'Research workspace'})
  await desk.waitFor()
  await page.goto(url+'#study/Num.21.9/drc/links/8-9')
  await desk.locator('[data-pane-id="2"]').getByRole('button',{name:'Connections',exact:true}).click()
  const reciprocal=desk.getByRole('complementary',{name:'Connections'})
  await reciprocal.getByText('John 3:14',{exact:true}).first().waitFor()
  await b('Compare passages',reciprocal).click();await desk.getByRole('region',{name:'Compared passage'}).waitFor()
  await b('Compare passages',reciprocal).click();await desk.getByRole('region',{name:'Compared passage'}).waitFor({state:'hidden'})
  await palette('Emerald','emerald')
  assert.equal(await page.locator('.app').getAttribute('data-mode'),'research')
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),readingModeKey),'research')
  assert.deepEqual(errors,[])
  console.log('Independent palettes, legacy passage/notes/progress, reciprocal comparison and mobile theme controls passed.')
 }finally{await context.close()}
}
