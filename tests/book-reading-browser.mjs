import assert from 'node:assert/strict'
import {loadCorpus} from '../cli/reader.mjs'
const db=loadCorpus()
export async function checkBookReading(browser,url,{screenshots=false}={}){
  for(const [width,height,touch] of [[1440,920,false],[393,852,true],[320,640,true],[768,1024,true]]){
    const c=await browser.newContext({serviceWorkers:'block',viewport:{width,height},hasTouch:touch,isMobile:touch,reducedMotion:'reduce'}),p=await c.newPage()
    const errors=[],foreign=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==new URL(url).origin)foreign.push(r.url())})
    const b=(name,scope=p)=>scope.getByRole('button',{name,exact:true})
    const book=p.getByRole('dialog',{name:'Book reading',exact:true}),picker=p.getByRole('dialog',{name:'Choose a passage',exact:true})
    try{
      await p.goto(url+'#Ps.22.2/drc');await b('Psalm 22:2').click()
      await picker.getByRole('combobox',{name:'Book',exact:true}).selectOption('John')
      await b('Open book',picker).click();await book.getByRole('heading',{name:'John',exact:true}).waitFor()
      assert.match(p.url(),/#book\/John\/drc\/cover$/)
      const layout=await book.locator('.book-reader').evaluate(e=>{const a=e.querySelector('.book-reader-toolbar').getBoundingClientRect(),b=e.querySelector('.book-leaf').getBoundingClientRect(),c=e.closest('.sheet').querySelector('.book-turns').getBoundingClientRect(),sc=e.closest('.scroll').getBoundingClientRect();return [a.bottom,b.top,sc.bottom,c.top]})
      assert.ok(layout[0]<=layout[1]&&layout[2]<=layout[3],JSON.stringify(layout))
      if(screenshots)await p.screenshot({path:'test-results/book-cover-'+width+'.png'})
      await b('Optional introduction',book).click()
      await book.getByRole('heading',{name:'Catholic reading · one tradition'}).waitFor()
      assert.match(await book.getByRole('link',{name:'USCCB · book context'}).getAttribute('href'),/^https:\/\/bible\.usccb\.org\//)
      await b('Begin reading',book).click()
      await book.locator('[data-verse="John.1.1"]').waitFor();assert.match(p.url(),/#book\/John\/drc\/John\.1\.1$/)
      if(screenshots)await p.screenshot({path:'test-results/book-page-'+width+'.png'})
      const first=await book.locator('[data-verse]').last().getAttribute('data-verse')
      const lastRef='John 1:'+first.split('.').at(-1)
      await b('Select '+lastRef,book).click();assert.match(p.url(),new RegExp(first.replaceAll('.','\\.')+'$'))
      await b('Reading controls',book).click()
      await b('Study selected verse',book).click()
      const study=p.getByRole('dialog',{name:'Bible study',exact:true});await study.waitFor();assert.match(p.url(),/#study\/John\.1\./)
      await b('Back',study).click();await book.locator('[aria-current=true]').waitFor();assert.equal(await book.locator('[aria-current=true]').getAttribute('aria-label'),'Select '+lastRef)
      await b('Next page',book).click();assert.ok(await book.locator('[data-verse]').first().getAttribute('data-verse')!==first)
      const currentPage=await book.locator('[data-verse]').first().getAttribute('data-verse')
      await book.locator('.book-leaf').focus();await p.keyboard.press('ArrowLeft');assert.equal(await book.locator('[data-verse]').first().getAttribute('data-verse'),'John.1.1')
      await book.locator('.book-leaf').focus();await p.keyboard.press('ArrowRight');assert.equal(await book.locator('[data-verse]').first().getAttribute('data-verse'),currentPage)
      if(touch&&width===393){
        // Actual native CDP touch events on the leaf, not a fabricated click.
        const box=await book.locator('.book-leaf').boundingBox(),x=box.x+box.width*.8,y=Math.max(box.y+12,Math.min(box.y+60,height-80)),client=await c.newCDPSession(p)
        try{await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]});await client.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x-box.width*.62,y,id:1}]});await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}finally{await client.detach()}
        await p.waitForFunction(id=>document.querySelector('.book-verse')?.dataset.verse!==id,currentPage)
      }
      const saved=await p.evaluate(()=>JSON.parse(localStorage.getItem('versevale:1')).bookPositions['John/drc'])
      await b('Close',book).click()
      assert.match(p.url(),new RegExp('#'+saved.replaceAll('.','\\.')+'/drc$'))
      await b('John '+saved.split('.')[1]+':'+saved.split('.')[2]).click();await b('Open book',picker).click()
      await b('Resume at John '+saved.split('.')[1]+':'+saved.split('.')[2],book).click();assert.match(p.url(),new RegExp(saved.replaceAll('.','\\.')+'$'))
      await b('Reading controls',book).click()
      const edition=book.getByRole('combobox',{name:'Bible edition',exact:true})
      await edition.selectOption('vul');await book.getByRole('heading',{name:'John',exact:true}).waitFor();assert.match(p.url(),/#book\/John\/vul\/cover$/)
      await b('Begin reading',book).click();assert.equal(await book.locator('.book-scripture').getAttribute('lang'),'la')
      if(width===320){await p.evaluate(()=>document.documentElement.style.fontSize='200%');await book.locator('.book-leaf').scrollIntoViewIfNeeded();assert.ok(await book.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2));await b('Next page',book).scrollIntoViewIfNeeded();assert.ok(await b('Next page',book).isVisible());if(screenshots)await p.screenshot({path:'test-results/book-200-320.png'})}
      assert.deepEqual(foreign,[]);assert.deepEqual(errors,[])
    }finally{await c.close()}
    console.log('Book cover, optional intro, exact pages, anchors, switch and resume passed',width,height)
  }
  const c=await browser.newContext({viewport:{width:393,height:852}}),p=await c.newPage()
  try{
    await p.goto(url+'#book/Tob/drc/cover');const book=p.getByRole('dialog',{name:'Book reading'});await book.getByRole('heading',{name:'Tobit',exact:true}).waitFor()
    await book.getByRole('combobox',{name:'Bible edition'}).selectOption('kjv');await book.getByText('This book is unavailable in KJV. Choose another edition.').waitFor();assert.equal(await book.getByRole('button',{name:'Begin reading'}).count(),0)
    await p.goto(url+'#book/Jude/web/Jude.1.25');await book.locator('[data-verse="Jude.1.25"]').waitFor();assert.ok(await book.getByRole('button',{name:'Next page'}).isDisabled());await book.getByText(/End of book/).waitFor()
    await p.waitForFunction(()=>navigator.serviceWorker?.controller!=null);await c.setOffline(true);await p.goto(url+'#book/Jude/web/cover');await book.getByRole('heading',{name:'Jude',exact:true}).waitFor();await book.getByRole('button',{name:'Begin reading'}).click();await book.locator('[data-verse="Jude.1.1"]').waitFor()
  }finally{await c.close()}
  console.log('Book unavailable edition, final single-chapter page, offline exact deep-link passed')
  // Long CPDV text and the previously reported Gen34:7 art overlap case.
  const contrast=await browser.newContext({serviceWorkers:'block',viewport:{width:320,height:640},hasTouch:true,isMobile:true,reducedMotion:'reduce'}),v=await contrast.newPage()
  try{
    await v.goto(url+'#book/Gen/cpdv/Gen.34.7')
    const d=v.getByRole('dialog',{name:'Book reading'}),verse=d.locator('[data-verse="Gen.34.7"] span')
    assert.equal(await verse.textContent(),db.get('Gen.34.7').cpdv)
    const measure=()=>d.locator('.book-leaf').evaluate(el=>{
      const css=getComputedStyle(el),canvas=document.createElement('canvas');canvas.width=canvas.height=1;const ctx=canvas.getContext('2d')
      function rgb(color){ctx.clearRect(0,0,1,1);ctx.fillStyle=color;ctx.fillRect(0,0,1,1);return [...ctx.getImageData(0,0,1,1).data]}
      function lum(x){return x.slice(0,3).map(k=>{let a=k/255;return a<=.04045?a/12.92:((a+.055)/1.055)**2.4}).reduce((n,k,i)=>n+k*[.2126,.7152,.0722][i],0)}
      const bg=rgb(css.backgroundColor),fg=rgb(getComputedStyle(el.querySelector('.book-verse span')).color),a=lum(bg),b=lum(fg)
      return {ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05),alpha:bg[3],image:css.backgroundImage}
    })
    for(const theme of ['Valley','Paper','Night']){
      await d.getByRole('button',{name:'Reading controls',exact:true}).click();await d.getByRole('button',{name:'Reading appearance',exact:true}).click();const a=v.getByRole('dialog',{name:'Reading appearance',exact:true});await a.getByRole('button',{name:theme,exact:true}).click();await a.getByRole('button',{name:'Back',exact:true}).click()
      await verse.waitFor();const metric=await measure();assert.ok(metric.ratio>=4.5&&metric.alpha===255&&metric.image==='none',JSON.stringify({theme,metric}));console.log('Book opaque Scripture contrast',theme,metric.ratio.toFixed(2))
    }
    await v.goto(url+'#book/Acts/cpdv/Acts.20.7')
    const long=d.locator('[data-verse="Acts.20.7"] span');assert.equal(await long.textContent(),db.get('Acts.20.7').cpdv)
    await v.evaluate(()=>document.documentElement.style.fontSize='200%')
    await long.scrollIntoViewIfNeeded()
    const sc=d.locator('.scroll');assert.ok(await sc.evaluate(e=>e.scrollWidth<=e.clientWidth+2))
    await sc.evaluate(e=>{const leaf=e.querySelector('.book-leaf');e.scrollTop+=leaf.getBoundingClientRect().top-e.getBoundingClientRect().top+20})
    const before=await sc.evaluate(e=>e.scrollTop),leaf=await d.locator('.book-leaf').boundingBox(),region=await sc.boundingBox(),x=leaf.x+leaf.width*.75,y=Math.min(region.y+region.height-40,leaf.y+leaf.height-60)
    assert.ok(y>region.y+180)
    const client=await contrast.newCDPSession(v)
    try{await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]});for(const dy of [30,60,110,155])await client.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y-dy,id:1}]});await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}finally{await client.detach()}
    await v.waitForFunction(before=>document.querySelector('dialog[open] .scroll').scrollTop>before+30,before)
    assert.match(v.url(),/#book\/Acts\/cpdv\/Acts\.20\.7$/)
    await long.scrollIntoViewIfNeeded();if(screenshots)await v.screenshot({path:'test-results/book-long-320-200.png'})
    console.log('Exact long CPDV verse, 200% reflow and real vertical touch scroll without page turn passed')
  }finally{await contrast.close()}
}

export async function checkDirectBookReading(browser,url,{screenshots=false}={}){
 for(const [width,height] of [[393,852],[320,640],[844,390]]){
  const c=await browser.newContext({serviceWorkers:'block',viewport:{width,height},hasTouch:true,isMobile:true,reducedMotion:'reduce'}),p=await c.newPage()
  try{
   await p.goto(url+'#Gen.34.7/cpdv')
   const reader=p.getByRole('group',{name:'Reading view',exact:true}),d=p.getByRole('dialog',{name:'Book reading',exact:true})
   await reader.getByRole('button',{name:'Book',exact:true}).click()
   await d.locator('[aria-current=true]').waitFor()
   assert.match(p.url(),/#book\/Gen\/cpdv\/Gen\.34\.7$/)
   assert.equal(await d.locator('[aria-current=true]').getAttribute('aria-label'),'Select Genesis 34:7')
   assert.equal(await d.locator('[data-verse="Gen.34.7"] span').textContent(),db.get('Gen.34.7').cpdv)
   assert.equal(await d.getByRole('button',{name:'Reading controls',exact:true}).getAttribute('aria-expanded'),'false')
   const metrics=await d.evaluate(el=>{const r=el.getBoundingClientRect(),s=el.querySelector('.scroll').getBoundingClientRect(),f=el.querySelector('.book-turns').getBoundingClientRect(),h=el.querySelector('.sheet-head').getBoundingClientRect();return {r:[r.x,r.y,r.width,r.height],headBottom:h.bottom,scrollTop:s.top,scrollBottom:s.bottom,footerTop:f.top,footerBottom:f.bottom}})
   assert.ok(metrics.r[2]>=width-2&&metrics.r[3]>=height-2,JSON.stringify(metrics))
   assert.ok(metrics.headBottom<=metrics.scrollTop+1&&metrics.scrollBottom<=metrics.footerTop+1&&metrics.footerBottom<=height+1,JSON.stringify(metrics))
   if(screenshots)await p.screenshot({path:'test-results/book-direct-'+width+'x'+height+'.png'})
   const before=await d.locator('.scroll').evaluate(e=>e.scrollTop)
   await d.getByRole('button',{name:'Reading controls',exact:true}).click()
   await d.getByRole('button',{name:'Read selected chapter',exact:true}).waitFor()
   await d.getByRole('button',{name:'Reading controls',exact:true}).click()
   assert.ok(Math.abs(await d.locator('.scroll').evaluate(e=>e.scrollTop)-before)<3)
   await d.getByRole('button',{name:'Next page',exact:true}).click()
   const first=await d.locator('[data-verse]').first().getAttribute('data-verse')
   assert.notEqual(first,'Gen.34.7')
   // Left edge (inside safe reading area, away from buttons) moves exactly one leaf.
   const leaf=d.locator('.book-leaf'),box=await leaf.boundingBox(),sc=await d.locator('.scroll').boundingBox()
   const y=Math.min(sc.y+sc.height-10,Math.max(sc.y+10,box.y+12))
   await p.touchscreen.tap(box.x+5,y)
   await d.locator('[data-verse="Gen.34.7"]').waitFor()
   const right=await leaf.boundingBox(),view=await d.locator('.scroll').boundingBox()
   await p.touchscreen.tap(right.x+right.width-5,Math.min(view.y+view.height-10,Math.max(view.y+10,right.y+12)))
   assert.equal(await d.locator('[data-verse]').first().getAttribute('data-verse'),first)
   await d.getByRole('button',{name:'Previous page',exact:true}).click()
   await d.getByRole('button',{name:'Select Genesis 34:7',exact:true}).click()
   await d.getByRole('button',{name:'Reading controls',exact:true}).click()
   await d.getByRole('button',{name:'Read selected chapter',exact:true}).click()
   await p.locator('.reader--chapter [data-selected=true]').waitFor()
   assert.equal(await p.locator('.reader--chapter [data-selected=true]').getAttribute('data-verse-id'),'Gen.34.7')
   assert.match(p.url(),/#Gen\.34\.7\/cpdv$/)
   await reader.getByRole('button',{name:'Book',exact:true}).click()
   await d.locator('[aria-current=true]').waitFor()
   if(width===320){
    await p.evaluate(()=>document.documentElement.style.fontSize='200%')
    assert.ok(await d.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2))
    for(const label of ['Close','Reading controls','Previous page','Next page']){
      const b=await d.getByRole('button',{name:label,exact:true}).boundingBox()
      assert.ok(b.width>=44&&b.height>=44&&b.x>=0&&b.y>=0&&b.x+b.width<=width+1&&b.y+b.height<=height+1,JSON.stringify({label,b}))
    }
    const exact=d.locator('[data-verse="Gen.34.7"] span')
    assert.equal(await exact.textContent(),db.get('Gen.34.7').cpdv)
    await exact.scrollIntoViewIfNeeded()
    if(screenshots)await p.screenshot({path:'test-results/book-direct-320-200.png'})
   }
   await d.getByRole('button',{name:'Reading controls',exact:true}).click()
   await d.getByRole('button',{name:'Read selected verse',exact:true}).click()
   await p.locator('.reader:not(.reader--chapter) .verse').waitFor()
   assert.match(p.url(),/#Gen\.34\.7\/cpdv$/)
   if(width===393){
    await reader.getByRole('button',{name:'Book',exact:true}).click()
    await d.locator('[aria-current=true]').waitFor()
    const session=await c.newCDPSession(p)
    try{
     const leaf=d.locator('.book-leaf'),r=await leaf.boundingBox(),sc=await d.locator('.scroll').boundingBox()
     const x=r.x+r.width*.78,y=Math.max(sc.y+110,Math.min(sc.y+sc.height-80,r.y+180))
     const initial=await p.evaluate(()=>location.hash)
     // Second finger explicitly begins in the header, outside the article.
     // The first touch must never navigate when the multi-touch gesture ends.
     await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]})
     await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1},{x:40,y:22,id:2}]})
     await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x-125,y,id:1},{x:60,y:25,id:2}]})
     await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
     assert.equal(await p.evaluate(()=>location.hash),initial)
     // A trajectory with a substantial vertical excursion cannot become a
     // horizontal page turn merely by ending at the original Y coordinate.
     await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:3}]})
     for(const [dx,dy] of [[-20,-20],[-50,-75],[-100,-40],[-130,0]])await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+dx,y:y+dy,id:3}]})
     await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
     assert.equal(await p.evaluate(()=>location.hash),initial)
    }finally{await session.detach()}
   }
  }finally{await c.close()}
  console.log('Direct Book, fixed page controls, edge turn and exact cross-view return passed',width,height)
 }
}

export async function checkBookModeReturn(browser,url){
 for(const mode of ['study','deep','research']){
  const c=await browser.newContext({serviceWorkers:'block',viewport:{width:1440,height:920},reducedMotion:'reduce'}),p=await c.newPage()
  try{
   await p.goto(url+'#John.3.16/drc')
   const modeLabel={study:'Study',deep:'Deep study',research:'Research'}[mode]
   await p.getByRole('group',{name:'Reading mode',exact:true}).getByRole('button',{name:modeLabel,exact:true}).click()
   await p.waitForFunction(m=>document.querySelector('.app')?.dataset.mode===m,mode)
   if(mode==='research'){
    const original=await p.evaluate(()=>location.hash)
    const current=p.locator('.research-desk .choose-reference')
    await current.waitFor();const originalRef=await current.textContent()
    // Actual nested legacy library entry from Research. Ordinary Back must
    // restore the Research root, not switch modes or replace its anchor.
    await p.getByRole('button',{name:'Bible',exact:true}).click()
    const library=p.getByRole('dialog',{name:'Sacred Scripture',exact:true})
    await library.getByRole('button',{name:/Read a book Cover/}).click()
    const picker=p.getByRole('dialog',{name:'Choose a passage',exact:true})
    await picker.getByRole('combobox',{name:'Bible edition',exact:true}).selectOption('cpdv')
    await picker.getByRole('combobox',{name:'Book',exact:true}).selectOption('Gen')
    await picker.getByRole('button',{name:'Open book',exact:true}).click()
    const nested=p.getByRole('dialog',{name:'Book reading',exact:true})
    await nested.getByRole('button',{name:'Begin reading',exact:true}).click()
    assert.match(p.url(),/#book\/Gen\/cpdv\/Gen\.1\.1$/)
    await nested.getByRole('button',{name:'Back',exact:true}).click()
    await picker.getByRole('button',{name:'Back',exact:true}).click()
    await library.getByRole('button',{name:'Back',exact:true}).click()
    await current.waitFor()
    assert.equal(await p.locator('.app').getAttribute('data-mode'),'research')
    assert.equal(await p.evaluate(()=>location.hash),original)
    assert.equal(await current.textContent(),originalRef)
   }
   // This legacy deep-link is valid independent of the currently selected reading mode.
   await p.evaluate(()=>location.hash='#book/Gen/cpdv/Gen.34.7')
   const book=p.getByRole('dialog',{name:'Book reading',exact:true})
   await book.locator('[aria-current=true]').waitFor()
   assert.equal(await p.locator('.app').getAttribute('data-mode'),mode)
   assert.equal(await book.locator('[aria-current=true]').getAttribute('aria-label'),'Select Genesis 34:7')
   await book.getByRole('button',{name:'Reading controls',exact:true}).click()
   await book.getByRole('button',{name:'Read selected chapter',exact:true}).click()
   await p.waitForFunction(()=>document.querySelector('.app')?.dataset.mode==='read')
   await p.locator('.reader--chapter [data-selected=true]').waitFor()
   assert.equal(await p.locator('.reader--chapter [data-selected=true]').getAttribute('data-verse-id'),'Gen.34.7')
   assert.match(p.url(),/#Gen\.34\.7\/cpdv$/)
   // Opening and closing Book again preserves the ordinary Read anchor and view.
   await p.getByRole('group',{name:'Reading view',exact:true}).getByRole('button',{name:'Book',exact:true}).click()
   await book.getByRole('button',{name:'Close',exact:true}).click()
   await p.locator('.reader--chapter [data-selected=true]').waitFor()
   assert.equal(await p.locator('.reader--chapter [data-selected=true]').getAttribute('data-verse-id'),'Gen.34.7')
   assert.match(p.url(),/#Gen\.34\.7\/cpdv$/)
   // Repeat explicit Verse action from the legacy non-Read origin.
   await p.getByRole('group',{name:'Reading mode',exact:true}).getByRole('button',{name:modeLabel,exact:true}).click()
   await p.waitForFunction(m=>document.querySelector('.app')?.dataset.mode===m,mode)
   await p.evaluate(()=>location.hash='#book/Gen/cpdv/Gen.34.7')
   await book.locator('[aria-current=true]').waitFor()
   await book.getByRole('button',{name:'Reading controls',exact:true}).click()
   await book.getByRole('button',{name:'Read selected verse',exact:true}).click()
   await p.waitForFunction(()=>document.querySelector('.app')?.dataset.mode==='read')
   await p.locator('.reader:not(.reader--chapter) .verse').waitFor()
   assert.match(p.url(),/#Gen\.34\.7\/cpdv$/)
   assert.equal(await p.locator('h1.verse').textContent(),db.get('Gen.34.7').cpdv)
  }finally{await c.close()}
  console.log('Explicit Book return from '+mode+' enters exact Read Chapter/Verse, ordinary Close preserves position')
 }
}

export async function checkBookMotion(browser,url,{screenshots=false}={}){
 const c=await browser.newContext({serviceWorkers:'block',viewport:{width:393,height:852},hasTouch:true,isMobile:true,reducedMotion:'no-preference'})
 const p=await c.newPage(), d=p.getByRole('dialog',{name:'Book reading',exact:true})
 const foreign=[],errors=[]
 p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==new URL(url).origin)foreign.push(r.url())})
 // Observe actual Web Animations without replacing animation behavior.
 await p.addInitScript(()=>{
   const animate=Element.prototype.animate
   window.bookMotion=[]
   Element.prototype.animate=function(frames,options){if(this.classList.contains('book-leaf'))window.bookMotion.push({frames,options});return animate.call(this,frames,options)}
 })
 const b=(name,scope=d)=>scope.getByRole('button',{name,exact:true})
 async function choose(name){
   await b('Reading controls').click();await b('Reading appearance').click()
   const a=p.getByRole('dialog',{name:'Reading appearance',exact:true})
   const choice=a.getByRole('group',{name:'Book page animation',exact:true}).getByRole('button',{name,exact:true})
   await choice.click();assert.equal(await choice.getAttribute('aria-pressed'),'true')
   await b('Back',a).click();await d.locator('[aria-current=true]').waitFor()
 }
 try{
   await p.goto(url+'#John.1.1/drc')
   await p.getByRole('group',{name:'Reading view',exact:true}).getByRole('button',{name:'Book',exact:true}).click()
   await d.locator('[data-verse="John.1.1"]').waitFor()
   const count=()=>p.evaluate(()=>window.bookMotion.length)
   await b('Next page').click()
   assert.equal(await count(),0)
   await b('Previous page').click()
   assert.equal(await count(),0)
   await choose('Slide / fade')
   const initial=p.url();await b('Next page').click();assert.notEqual(p.url(),initial)
   assert.equal(await count(),1)
   assert.match((await p.evaluate(()=>window.bookMotion.at(-1))).frames[0].transform,/translateX/)
   await b('Previous page').click();assert.equal(p.url(),initial);assert.equal(await count(),2)
   await choose('Page turn')
   await d.locator('.book-leaf').focus();await p.keyboard.press('ArrowRight');assert.equal(await count(),3)
   const turn=await p.evaluate(()=>window.bookMotion.at(-1))
   assert.match(turn.frames[0].transform,/rotateY/);assert.ok(turn.options.duration<=300)
   const turnHash=p.url()
   const leaf=d.locator('.book-leaf'),box=await leaf.boundingBox(),view=await d.locator('.scroll').boundingBox()
   const x=box.x+box.width*.8,y=Math.max(view.y+35,Math.min(view.y+view.height-35,box.y+100))
   const session=await c.newCDPSession(p)
   try{
      await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]})
      await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x-box.width*.6,y,id:1}]})
      await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
   }finally{await session.detach()}
   await p.waitForFunction(old=>location.href!==old,turnHash)
   assert.equal(await count(),4)
   await b('Previous page').click();assert.equal(p.url(),turnHash);assert.equal(await count(),5)
   const current=await d.locator('[aria-current=true]').getAttribute('aria-label')
   // Resize/rotation must conserve selected native position and never trigger a turn.
   const hash=p.url();await p.setViewportSize({width:844,height:390});await d.locator('[aria-current=true]').waitFor()
   assert.equal(p.url(),hash);assert.equal(await d.locator('[aria-current=true]').getAttribute('aria-label'),current);assert.equal(await count(),5)
   await p.setViewportSize({width:320,height:640});await p.evaluate(()=>document.documentElement.style.fontSize='200%')
   await d.locator('[aria-current=true]').waitFor();assert.equal(p.url(),hash);assert.equal(await count(),5)
   assert.ok(await d.locator('.scroll').evaluate(e=>e.scrollWidth<=e.clientWidth+2))
   for(const label of ['Close','Reading controls','Previous page','Next page']){
     const box=await b(label).boundingBox()
     assert.ok(box.width>=44&&box.height>=44&&box.x>=0&&box.y>=0&&box.x+box.width<=321&&box.y+box.height<=641,JSON.stringify({label,box}))
   }
   await d.locator('[aria-current=true]').scrollIntoViewIfNeeded()
   if(screenshots)await p.screenshot({path:'test-results/book-polish-motion-200.png'})
   // OS preference always overrides the persisted opt-in, even after change.
   await p.emulateMedia({reducedMotion:'reduce'})
   await b('Next page').click();assert.equal(await count(),5)
   await p.reload();await d.locator('[aria-current=true]').waitFor()
   assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('versevale:1')).bookAnimation),'turn')
   assert.equal(await count(),0)
   await b('Previous page').click();assert.equal(await count(),0)
   await choose('Off')
   await p.emulateMedia({reducedMotion:'no-preference'})
   await b('Next page').click();assert.equal(await count(),0)
   assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('versevale:1')).bookAnimation),'off')
   assert.deepEqual(foreign,[]);assert.deepEqual(errors,[])
   console.log('Book optional motion: off, slide, turn; exact anchor/rotation/200%, persisted choice and OS override')
 }finally{await c.close()}
}
