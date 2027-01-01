import assert from 'node:assert/strict'
import {loadCorpus} from '../cli/reader.mjs'
const db=loadCorpus()
export async function checkBookReading(browser,url,{screenshots=false}={}){
  for(const [width,height,touch] of [[1440,920,false],[393,852,true],[320,640,true],[768,1024,true]]){
    const c=await browser.newContext({viewport:{width,height},hasTouch:touch,isMobile:touch,reducedMotion:'reduce'}),p=await c.newPage()
    const errors=[],foreign=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==new URL(url).origin)foreign.push(r.url())})
    const b=(name,scope=p)=>scope.getByRole('button',{name,exact:true})
    const book=p.getByRole('dialog',{name:'Book reading',exact:true}),picker=p.getByRole('dialog',{name:'Choose a passage',exact:true})
    try{
      await p.goto(url+'#Ps.22.2/drc');await b('Psalm 22:2').click()
      await picker.getByRole('combobox',{name:'Book',exact:true}).selectOption('John')
      await b('Open book',picker).click();await book.getByRole('heading',{name:'John',exact:true}).waitFor()
      assert.match(p.url(),/#book\/John\/drc\/cover$/)
      const layout=await book.locator('.book-reader').evaluate(e=>{const a=e.querySelector('.book-reader-toolbar').getBoundingClientRect(),b=e.querySelector('.book-leaf').getBoundingClientRect(),c=e.querySelector('.book-turns').getBoundingClientRect();return [a.bottom,b.top,b.bottom,c.top]})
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
  const contrast=await browser.newContext({viewport:{width:320,height:640},hasTouch:true,isMobile:true,reducedMotion:'reduce'}),v=await contrast.newPage()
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
      await d.getByRole('button',{name:'Reading appearance',exact:true}).click();const a=v.getByRole('dialog',{name:'Reading appearance',exact:true});await a.getByRole('button',{name:theme,exact:true}).click();await a.getByRole('button',{name:'Back',exact:true}).click()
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
