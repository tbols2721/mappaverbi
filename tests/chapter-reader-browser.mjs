import assert from 'node:assert/strict'
export async function checkChapterReader(browser,url){
 for(const [width,height] of [[320,568],[320,640],[393,875],[844,390],[1440,900]]){
  const ctx=await browser.newContext({viewport:{width,height},isMobile:width<1000,hasTouch:width<1000,reducedMotion:'reduce',serviceWorkers:'block'}),page=await ctx.newPage(),errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  try{
   await page.addInitScript(()=>{
    const calls=[],voices=[{localService:true,lang:'en-US'}]
    window.__chapterSpeech={calls,voices}
    Object.defineProperty(window,'SpeechSynthesisUtterance',{value:class{constructor(text){this.text=text}}})
    Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>voices,speak:u=>calls.push(u),cancel:()=>{window.__chapterSpeech.cancelled=(window.__chapterSpeech.cancelled||0)+1}}})
   })
   await page.goto(url+'#Ps.24.3/drc')
   await page.getByRole('button',{name:'Chapter',exact:true}).click()
   const flow=page.locator('.read-chapter-flow'),four=flow.locator('[data-verse-id="Ps.24.4"]')
   await four.locator(width<1000?'>span':'[data-verse-select]').scrollIntoViewIfNeeded()
   const before=await flow.evaluate(e=>e.scrollTop)
   if(width<1000)await four.locator('>span').tap();else await four.locator('[data-verse-select]').press('Enter')
   assert.equal(await four.getAttribute('data-selected'),'true')
   assert.ok(Math.abs(await flow.evaluate(e=>e.scrollTop)-before)<4)
   assert.equal(await page.evaluate(()=>location.hash),'#Ps.24.4/drc')
   await four.locator('[data-verse-speech]').click()
   assert.equal(await page.evaluate(()=>window.__chapterSpeech.calls.length),1)
   const text=await four.locator('>span').innerText()
   assert.ok(text.includes(await page.evaluate(()=>window.__chapterSpeech.calls[0].text)))
   await page.evaluate(()=>window.__chapterSpeech.calls[0].onend())
   assert.equal(await page.evaluate(()=>window.__chapterSpeech.calls.length),1)
   await page.getByRole('button',{name:'Listen chapter',exact:true}).click()
   assert.equal(await page.evaluate(()=>window.__chapterSpeech.calls.length),2)
   await page.evaluate(()=>window.__chapterSpeech.calls[1].onend())
   assert.equal(await page.evaluate(()=>window.__chapterSpeech.calls.length),3)
   assert.equal(await page.evaluate(()=>location.hash),'#Ps.24.4/drc')
   await page.getByRole('button',{name:'Stop chapter',exact:true}).click()
   await page.evaluate(()=>window.__chapterSpeech.calls[2].onend())
   assert.equal(await page.evaluate(()=>window.__chapterSpeech.calls.length),3)
   if(width===393){
    // Every local utterance ends before the next starts, and the queue must
    // not continue beyond the actual selected edition's chapter.
    const rows=await flow.locator('[data-verse-id]').count()
    const start=await page.evaluate(()=>window.__chapterSpeech.calls.length)
    await page.getByRole('button',{name:'Listen chapter',exact:true}).click()
    for(let step=0;step<rows;step++)await page.evaluate(()=>window.__chapterSpeech.calls.at(-1).onend())
    await page.getByRole('button',{name:'Listen chapter',exact:true}).waitFor()
    assert.equal(await page.evaluate(()=>window.__chapterSpeech.calls.length),start+rows)
    assert.equal(await page.evaluate(()=>location.hash),'#Ps.24.4/drc')
    await page.evaluate(()=>{window.__chapterSpeech.voices.splice(0,1,{localService:false,lang:'en-US'})})
    await page.getByRole('button',{name:'Listen chapter',exact:true}).click()
    await page.getByRole('status').filter({hasText:'Install a local English voice'}).waitFor()
    assert.equal(await page.evaluate(()=>window.__chapterSpeech.calls.length),start+rows)
   }
   const geometry=await flow.evaluate(e=>({client:e.clientHeight,width:e.clientWidth,scrollWidth:e.scrollWidth,button:[...e.querySelectorAll('[data-verse-select],[data-verse-speech]')].every(b=>b.offsetWidth>=48&&b.offsetHeight>=48)}))
   assert.ok(geometry.client>=180&&geometry.scrollWidth<=geometry.width+1&&geometry.button,JSON.stringify({width,height,...geometry}))
   await page.getByRole('group',{name:'Actions for Psalm 24:4'}).getByRole('button',{name:'Save',exact:true}).click()
   await page.getByRole('group',{name:'Actions for Psalm 24:4'}).getByRole('button',{name:'Saved',exact:true}).waitFor()
   await page.getByRole('group',{name:'Actions for Psalm 24:4'}).getByRole('button',{name:'Compare',exact:true}).click()
   await page.getByRole('dialog').waitFor()
   await page.getByRole('dialog').getByRole('button',{name:'Close',exact:true}).click()
   assert.equal(await four.getAttribute('data-selected'),'true')
   await page.goto(url+'#Gen.34.7/cpdv');await page.getByRole('button',{name:'Verse',exact:true}).click()
   const verse=page.locator('h1.verse')
   assert.ok((await verse.innerText()).includes('perpetrated an unlawful act.'))
   const full=await verse.evaluate(e=>({client:e.clientHeight,scroll:e.scrollHeight,background:getComputedStyle(e).backgroundColor,color:getComputedStyle(e).color}))
   assert.ok(full.scroll<=full.client+1,JSON.stringify(full))
   assert.equal(full.background,'rgb(255, 248, 233)')
   if(height!==568)await page.evaluate(()=>document.documentElement.style.fontSize='200%')
   assert.ok(await verse.evaluate(e=>e.scrollHeight<=e.clientHeight+1&&e.scrollWidth<=e.clientWidth+1))
   if(width<=393){
    // Real CDP touch sequence, not dispatchEvent: a vertical drag in the
    // long-verse surface must scroll the outer reader, never advance a verse.
    const reader=page.locator('.reader--long-verse')
    await reader.evaluate(e=>e.scrollTop=0)
    const rect=await verse.boundingBox(),x=Math.min(width-40,rect.x+rect.width/2),y=Math.min(height-110,rect.y+100)
    const session=await ctx.newCDPSession(page)
    try{
     await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]})
     for(let i=1;i<=6;i++)await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y-i*20}]})
     await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
     await page.waitForFunction(()=>document.querySelector('.reader--long-verse')?.scrollTop>10)
     assert.equal(await page.evaluate(()=>location.hash),'#Gen.34.7/cpdv')
     await verse.focus();await page.keyboard.press('ArrowDown')
     assert.equal(await page.evaluate(()=>location.hash),'#Gen.34.7/cpdv')
     if(width===393){
      const area=await verse.boundingBox(),yy=Math.max(60,Math.min(height-110,area.y+70))
      await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:width-55,y:yy}]})
      for(let i=1;i<=6;i++)await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:width-55-20*i,y:yy}]})
      await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
      await page.waitForFunction(()=>location.hash==='#Gen.34.8/cpdv')
     }
    }finally{await session.detach()}
   }

   if(width===393){
    await page.goto(url+'#Ps.24.3/vul');await page.getByRole('button',{name:'Chapter',exact:true}).click()
    const initial=await page.evaluate(()=>window.__chapterSpeech.calls.length)
    await page.getByRole('button',{name:'Listen chapter',exact:true}).click()
    await page.getByRole('status').filter({hasText:'Install a local Latin voice'}).waitFor()
    assert.equal(await page.evaluate(()=>window.__chapterSpeech.calls.length),initial)
    await page.evaluate(()=>window.__chapterSpeech.voices.push({localService:true,lang:'la'}))
    await page.getByRole('button',{name:'Listen chapter',exact:true}).click()
    assert.equal(await page.evaluate(()=>window.__chapterSpeech.calls.at(-1).lang),'la')
    await page.getByRole('button',{name:'Stop chapter',exact:true}).click()
   }
   assert.deepEqual(errors,[])
  }finally{await ctx.close()}
 }
}
