import assert from 'node:assert/strict'
import {readingModeKey} from '../src/readingMode.js'

const contextRegion=scope=>scope.getByRole('region',{name:'Roman historical context'})
const btn=(scope,name)=>scope.getByRole('button',{name,exact:true})
async function configured(browser,url,mode,wide=false,offlineCapable=false){
  const context=await browser.newContext({viewport:wide?{width:1440,height:960}:{width:390,height:844},
    hasTouch:!wide,isMobile:!wide,serviceWorkers:offlineCapable?'allow':'block'})
  const page=await context.newPage(),errors=[],requests=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('request',r=>requests.push(r.url()))
  await page.addInitScript(({key,mode})=>{if(!localStorage.getItem(key))localStorage.setItem(key,mode)},{key:readingModeKey,mode})
  page.setDefaultTimeout(10000)
  return {context,page,errors,requests,check(){assert.deepEqual(errors,[]);assert.deepEqual(requests.filter(r=>/^https?:/.test(r)&&new URL(r).origin!==new URL(url).origin),[])}}
}
export async function checkRomanContext(browser,url){
  // No historical module requests from ordinary Read (service worker blocked
  // solely to measure demand loading rather than the offline pre-cache).
  const read=await configured(browser,url,'read')
  try{
    await read.page.goto(url+'#Luke.2.1/drc')
    await btn(read.page,'Luke 2:1').waitFor()
    assert.equal(await contextRegion(read.page).count(),0)
    assert.equal(read.requests.filter(r=>/\/RomanContext-[^/]+\.js/.test(r)).length,0)
    read.check()
  }finally{await read.context.close()}
  const study=await configured(browser,url,'study')
  try{
    await study.page.goto(url+'#study/Luke.2.1/drc/setting')
    const region=contextRegion(study.page.getByRole('dialog'))
    await region.getByRole('heading',{name:'Roman historical context',exact:true}).waitFor()
    assert.equal(await region.locator('[data-roman-card]').count(),1)
    assert.equal(await region.locator('.roman-context-preview').count(),1)
    assert.match(await region.innerText(),/Evidence limit:/)
    assert.match(await region.innerText(),/more sourced.*Deep study/)
    await region.locator('.roman-context-citations>summary').click()
    const link=region.getByRole('link',{name:/Augustus · Res Gestae/})
    await link.waitFor()
    assert.equal(await link.getAttribute('target'),'_blank')
    assert.match(await link.getAttribute('rel'),/noopener/)
    assert.ok((await link.getAttribute('href')).startsWith('https://'))
    await study.page.goto(url+'#study/Num.30.3/drc/setting')
    await study.page.getByRole('dialog').getByRole('group',{name:'Bible study section'}).waitFor()
    assert.equal(await study.page.getByRole('region',{name:'Jewish and Roman legal context'}).count(),0)
    study.check()
  }finally{await study.context.close()}
  const deep=await configured(browser,url,'deep',false,true)
  try{
    const page=deep.page,s=page.getByRole('dialog'),region=contextRegion(s)
    await page.goto(url+'#study/Luke.2.1/drc/setting')
    await region.locator('.roman-context-deep,.roman-context-group').first().waitFor()
    assert.equal(await region.locator('[data-roman-card]').count(),3)
    await region.locator('.roman-context-group>summary').filter({hasText:'The historical setting of Jesus’ ministry'}).click()
    const disputed=region.locator('[data-roman-card="roman-context-quirinius-chronology"]')
    await disputed.locator('.roman-context-card-detail>summary').click()
    await disputed.getByText('Chronology or identification debated',{exact:true}).waitFor()
    await disputed.getByText(/An earlier registration or alternative interpretation/).waitFor()
    await disputed.locator('.roman-context-citations>summary').click()
    await disputed.getByRole('link',{name:/Josephus/}).waitFor()
    assert.equal(await region.evaluate(el=>el.scrollWidth<=el.clientWidth+1),true)
    // Native Protestant range includes verse 27; the Catholic span is 23–26.
    await page.goto(url+'#study/Matt.17.27/kjv/setting')
    const tax=region.locator('[data-roman-card="roman-context-tax-distinctions"]')
    await tax.waitFor()
    const ref=btn(tax,'Matthew 17:24–27')
    await ref.scrollIntoViewIfNeeded()
    const before=await s.locator('.scroll').evaluate(el=>el.scrollTop)
    await ref.tap()
    await s.locator('.range-rail strong').getByText(/Matthew 17:24–27/).waitFor()
    assert.match(page.url(),/#study\/Matt\.17\.24\/kjv\/setting\/24-27$/)
    await btn(s,'Back').tap()
    await tax.waitFor()
    assert.match(page.url(),/#study\/Matt\.17\.27\/kjv\/setting$/)
    assert.ok(Math.abs(await s.locator('.scroll').evaluate(el=>el.scrollTop)-before)<4)
    // The same-number Catholic verse 27 is absent and must not be silently substituted.
    await page.goto(url+'#study/Matt.17.23/drc/setting')
    await region.locator('[data-roman-card="roman-context-tax-distinctions"]').getByRole('button',{name:'Matthew 17:23–26',exact:true}).waitFor()
    await page.goto(url+'#study/Num.30.2/kjv/setting')
    const law=s.getByRole('region',{name:'Jewish and Roman legal context'})
    await law.locator('[data-roman-card="legal-context-vows-oaths"]').waitFor()
    assert.equal(await region.count(),0)
    await page.goto(url+'#study/Matt.17.23/drc/setting')
    await tax.waitFor()
    await page.waitForFunction(()=>navigator.serviceWorker?.controller!=null)
    await deep.context.setOffline(true)
    await page.reload()
    await region.locator('[data-roman-card="roman-context-tax-distinctions"]').waitFor()
    deep.check()
  }finally{await deep.context.close()}
  const research=await configured(browser,url,'research',true)
  try{
    const page=research.page,desk=page.getByRole('main',{name:'Research workspace'})
    await page.goto(url+'#study/Acts.18.12/drc/setting')
    await desk.waitFor()
    const region=contextRegion(desk),gallio=region.locator('[data-roman-card="roman-context-gallio"]')
    await region.waitFor()
    const group=gallio.locator('xpath=ancestor::details[contains(@class,"roman-context-group")][1]')
    if(!await group.evaluate(el=>el.open))await group.locator(':scope>summary').click()
    await gallio.waitFor()
    if(!await gallio.locator('.roman-context-card-detail').evaluate(el=>el.open))await gallio.locator('.roman-context-card-detail>summary').click()
    await gallio.getByRole('link',{name:/PHI Greek Inscriptions/}).waitFor()
    await gallio.getByText(/FD III 4:286, lines 1–6/).waitFor()
    assert.equal(await region.evaluate(el=>el.scrollWidth<=el.clientWidth+1),true)
    research.check()
  }finally{await research.context.close()}
  const failure=await configured(browser,url,'deep')
  try{
    let rejected=0
    await failure.page.route(/\/RomanContext-[^/]+\.js$/,r=>{rejected++;return r.abort()})
    await failure.page.goto(url+'#study/Luke.2.1/drc/setting')
    await failure.page.getByText('Local historical context could not load. The existing study remains available.',{exact:true}).waitFor()
    assert.ok(rejected>0)
    await failure.page.getByRole('dialog').getByRole('button',{name:'Connections',exact:true}).click()
    await failure.page.getByRole('group',{name:'Bible study section'}).waitFor()
    failure.check()
  }finally{await failure.context.close()}
  console.log('Roman context: clean Read, concise Study, grouped Deep, native range Back/scroll, offline, Research citations and graceful local chunk failure passed.')
}
