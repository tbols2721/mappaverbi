import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {createServer} from 'vite'
import {mkdir} from 'node:fs/promises'
import {join} from 'node:path'
const html='<!doctype html><html lang="en"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Perspectives test fixture</title><div id="root"></div><script type="module" src="/tests/fixtures/perspectives-panel.fixture.jsx"></script></html>'
const server=await createServer({base:'/',server:{host:'127.0.0.1',port:0,strictPort:false},plugins:[{name:'perspectives-fixture',configureServer(server){server.middlewares.use(async(req,res,next)=>{
  if(new URL(req.url,'http://localhost').pathname!=='/perspectives-fixture.html')return next()
  res.setHeader('Content-Type','text/html');res.end(await server.transformIndexHtml(req.url,html))
})}}]})
let browser
try{
  await server.listen()
  const url=new URL('/perspectives-fixture.html',server.resolvedUrls.local[0])
  browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
  const cases=[
    {width:1180,height:800,theme:'classic',zoom:1},
    {width:360,height:780,theme:'emerald',zoom:1},
    {width:393,height:852,theme:'crimson',zoom:1},
    {width:844,height:390,theme:'emerald',zoom:1},
    {width:786,height:852,theme:'classic',zoom:2}
  ]
  const screenshots='test-results/perspectives-layout'
  await mkdir(screenshots,{recursive:true})
  for(const {width,height,theme,zoom} of cases){
    const viewport={width,height}
    const themedUrl=new URL(url.href);themedUrl.searchParams.set('theme',theme)
    const label=width+'x'+height+'-'+theme+'-'+zoom+'x'
    const context=await browser.newContext({viewport})
    const foreign=[],errors=[],requests=[]
    await context.route('**/*',route=>{const target=new URL(route.request().url());requests.push(target.pathname);if(target.origin!==url.origin){foreign.push(target.href);return route.abort()}return route.continue()})
    const page=await context.newPage()
    page.setDefaultTimeout(10000)
    page.on('pageerror',err=>errors.push(err.message))
    await page.goto(themedUrl.href)
    if(zoom!==1)await page.evaluate(z=>{document.documentElement.style.zoom=String(z)},zoom)
    await page.getByRole('button',{name:'Open perspectives'}).waitFor()
    assert.equal(requests.some(p=>p.endsWith('/PassagePerspectives.jsx')),false,'module loaded before explicit open')
    await page.getByRole('button',{name:'Open perspectives'}).click()
    const panel=page.getByRole('region',{name:'Perspectives and law'})
    await panel.getByRole('heading',{name:'Sabbath, hunger and the scope of rest'}).waitFor()
    assert.equal(await panel.getByText('The Mishnah classifies harvesting',{exact:false}).isVisible(),false)
    const bounds=await panel.locator('.pp-head').evaluate(el=>{
      const box=el.getBoundingClientRect(),children=[...el.children].map(e=>e.getBoundingClientRect())
      return {contained:children.every(r=>r.left>=box.left-1&&r.right<=box.right+1&&r.top>=box.top-1&&r.bottom<=box.bottom+1),
        ordered:children.every((r,i)=>i===0||r.top>=children[i-1].bottom-1),
        compact:box.height>65,display:getComputedStyle(el).display}
    })
    assert.deepEqual(bounds,{contained:true,ordered:true,compact:true,display:'block'},'header descendants respect own vertical bounds')
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true)
    assert.equal(await panel.locator('.pp-traditions-disclosure').getAttribute('open'),null)
    await page.screenshot({path:join(screenshots,label+'-collapsed.png'),fullPage:true})
    const group=panel.locator('details.pp-group').filter({has:page.getByText('Compare named interpretations',{exact:false})}).first()
    await group.locator(':scope > summary').focus();await page.keyboard.press('Enter')
    await panel.getByRole('heading',{name:'Rabbinic Jewish',exact:true}).waitFor()
    assert.ok(await panel.getByText('No direct first-century legal judgment',{exact:false}).count())
    assert.equal(await panel.getByText('No direct first-century legal judgment',{exact:false}).isVisible(),false)
    const jewish=panel.locator('article.pp-item').filter({hasText:'The Mishnah classifies harvesting'})
    assert.equal(await jewish.getByText('not a Jewish commentary on Mark',{exact:false}).count(),1)
    await jewish.locator('summary').click()
    const external=jewish.getByRole('link',{name:'Mishnah Shabbat · open source'})
    assert.match(await external.getAttribute('href'),/^https:\/\/www.sefaria.org\//)
    assert.equal(await external.getAttribute('rel'),'noopener noreferrer')
    assert.equal(await external.getAttribute('target'),'_blank')
    assert.ok(await jewish.getByText('Compiled around 200 CE',{exact:false}).isVisible())
    assert.equal(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth),true,'expanded comparison does not overflow')
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true,'expanded sources fit viewport')
    const targets=await panel.locator('summary,button,a').evaluateAll(nodes=>nodes.filter(n=>n.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})).map(n=>{
      const r=n.getBoundingClientRect();return [r.width,r.height]
    }))
    assert.ok(targets.length>10&&targets.every(([w,h])=>w>=44*zoom-1&&h>=44*zoom-1),'visible touch targets meet 44 CSS px')
    await page.screenshot({path:join(screenshots,label+'-expanded.png'),fullPage:true})
    const range=panel.locator('.pp-cluster-meta').getByRole('button',{name:'Open first verse of Mark 2:23–28'})
    assert.ok(await range.isVisible())
    await range.click()
    assert.equal(await page.getByRole('status',{name:'Navigation'}).textContent(),'Mark.2.23 drc')
    await jewish.getByRole('button',{name:'Exodus 34:21'}).click()
    assert.equal(await page.getByRole('status',{name:'Navigation'}).textContent(),'Exod.34.21 drc')
    await panel.getByText('Torah and later Jewish legal context',{exact:false}).click()
    assert.ok(await panel.getByRole('heading',{name:'Later rabbinic legal discussion'}).first().isVisible())
    assert.ok(await panel.getByText('danger to life is not established merely',{exact:false}).isVisible())
    await page.getByLabel('Verse',{exact:true}).selectOption('John.3.14')
    await panel.getByText('Compare named interpretations',{exact:false}).click()
    assert.ok(await panel.getByText('He rejects the direct-cross reading',{exact:false}).isVisible())
    assert.ok(await panel.getByText('Chrysostom explains the serpent through Christ’s sinless death',{exact:false}).isVisible())
    await page.getByLabel('Verse',{exact:true}).selectOption('Gen.1.26')
    await panel.getByText('Compare named interpretations',{exact:false}).click()
    assert.ok(await panel.getByText('whereas Calvin distinguishes that wider Christian theology',{exact:false}).isVisible())
    await page.getByLabel('Edition',{exact:true}).selectOption('kjv')
    await panel.getByText('King James Version · exact reviewed passages only',{exact:true}).waitFor()
    await page.getByLabel('Fixture',{exact:true}).selectOption('partial')
    await panel.getByText('Scripture connections',{exact:false}).click()
    const unmapped=panel.locator('details.pp-group[open]').getByText('Genesis 9:6 — exact mapping unavailable',{exact:true})
    assert.equal(await unmapped.count(),1);assert.ok(await unmapped.isVisible());assert.notEqual(await unmapped.evaluate(el=>el.tagName),'BUTTON')
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true,'viewport overflow')
    await page.getByLabel('Fixture',{exact:true}).selectOption('drift')
    await panel.getByText('The exact mapping to this edition has not been verified.',{exact:false}).waitFor()
    assert.equal(await panel.locator('.pp-reading-grid').count(),0)
    await page.getByLabel('Fixture',{exact:true}).selectOption('normal')
    await page.getByLabel('Verse',{exact:true}).selectOption('John.3.16')
    await panel.getByText('This passage is outside the reviewed sample.',{exact:false}).waitFor()
    await page.getByLabel('Verse',{exact:true}).selectOption('1Macc.1.1')
    await panel.getByText('The selected verse is unavailable in this edition.',{exact:true}).waitFor()
    await page.getByLabel('Fixture',{exact:true}).selectOption('error')
    await page.getByText('Perspectives are unavailable in this local build.',{exact:false}).waitFor()
    await page.getByLabel('Fixture',{exact:true}).selectOption('normal')
    await page.getByLabel('Verse',{exact:true}).selectOption('Exod.12.1')
    await panel.getByRole('heading',{name:'Passover remembrance and Christian Pascha'}).waitFor()
    assert.deepEqual(foreign,[],'no external requests without explicit user click')
    assert.deepEqual(errors,[],'boundary catches synthetic rendering issue')
    await context.close()
    console.log('Perspectives fixture passed',label)
  }
  // A lost lazy chunk must not make the reader unusable. No external fetch or retry.
  const failure=await browser.newContext()
  const page=await failure.newPage();page.setDefaultTimeout(10000)
  let blocked=0
  await page.route('**/src/PassagePerspectives.jsx*',route=>{blocked++;return route.abort()})
  await page.goto(url.href)
  await page.getByRole('button',{name:'Open perspectives'}).click()
  await page.getByText('Perspectives are unavailable in this local build.',{exact:false}).waitFor()
  assert.equal(blocked,1)
  await page.getByRole('button',{name:'Close perspectives'}).click()
  assert.equal(await page.getByText('Perspectives are unavailable in this local build.',{exact:false}).count(),0)
  await failure.close()
  console.log('Perspectives lazy-chunk failure isolated')
}finally{await browser?.close();await server.close()}
