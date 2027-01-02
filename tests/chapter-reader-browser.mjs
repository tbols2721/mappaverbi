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

export async function checkChapterSwipes(browser,url){
 for(const [width,height] of [[393,852],[320,640],[844,390]]){
  const ctx=await browser.newContext({viewport:{width,height},hasTouch:true,isMobile:true,reducedMotion:'reduce',serviceWorkers:'block'}),p=await ctx.newPage()
  const client=await ctx.newCDPSession(p)
  const btn=name=>p.getByRole('button',{name,exact:true})
  async function open(anchor){
   await p.goto(url+'#'+anchor)
   await btn('Chapter').click()
   await p.locator('.read-chapter-flow').waitFor()
  }
  const hash=()=>p.evaluate(()=>location.hash)
  const flow=p.locator('.read-chapter-flow')
  async function gesture(dx,dy,{multi=false,point=null}={}){
   await flow.scrollIntoViewIfNeeded()
   const b=await flow.boundingBox()
   const yMin=Math.max(b.y+18,18),yMax=Math.min(b.y+b.height-18,height-84)
   const at=point||await flow.evaluate((el,{dy,yMin,yMax,dx})=>{
    const r=el.getBoundingClientRect(),left=Math.max(r.left+70,12),right=Math.min(r.right-18,innerWidth-18)
    for(let y=Math.floor(yMin+(dy<0?Math.abs(dy):0));y<=yMax-(dy>0?dy:0);y+=9){
      const x=dx<0?right:left
      const target=document.elementFromPoint(x,y)
      if(target?.closest('.read-chapter-row')&&!target.closest('button,a,input,select,textarea,[role=button]'))return {x,y}
    }
    return null
   },{dx,dy,yMin,yMax})
   assert.ok(at,'No visible safe Scripture gesture target')
   const {x,y}=at
   const points=()=>[{x,y,id:1},...(multi?[{x:x+15,y:y+15,id:2}]:[])]
   await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:points()})
   for(let i=1;i<=6;i++)await client.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+dx*i/6,y:y+dy*i/6,id:1},...(multi?[{x:x+15+dx*i/6,y:y+15+dy*i/6,id:2}]:[])]})
   await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
  }
  try{
   if(width===393){
    // Test ordinary annotation tap independently before a marker-origin drag.
    await open('Gen.33.19/cpdv')
    const marker=flow.locator('[data-verse-id="Gen.33.19"]').getByRole('button',{name:'Annotation: Shechem · person',exact:true})
    await marker.tap()
    const note=p.getByRole('dialog',{name:/Annotation: Shechem/})
    await note.waitFor();assert.match(await note.innerText(),/Son of Hamor/)
    await note.getByRole('button',{name:'Close annotation',exact:true}).click()
    assert.equal(await hash(),'#Gen.33.19/cpdv')
    await marker.scrollIntoViewIfNeeded()
    const b=await marker.boundingBox()
    assert.ok(b)
    await gesture(-110,0,{point:{x:b.x+b.width/2,y:b.y+b.height/2}})
    assert.equal(await hash(),'#Gen.33.19/cpdv')
    assert.equal(await p.locator('.read-note-popover.pinned').count(),0)
    // A synthetic CDP drag may suppress the next emulated compatibility
    // click. Keep this assertion separate from later navigation input.
    await p.reload()
   }
   await open('Gen.34.7/cpdv')
   const completed=await p.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('versevale:1')).completed))
   await gesture(-120,0)
   await p.waitForFunction(()=>location.hash==='#Gen.35.1/cpdv')
   await gesture(120,0)
   await p.waitForFunction(()=>location.hash==='#Gen.34.1/cpdv')
   const before=await flow.evaluate(e=>e.scrollTop)
   await gesture(0,-90)
   await p.waitForFunction(previous=>document.querySelector('.read-chapter-flow').scrollTop>previous+10,before)
   assert.equal(await hash(),'#Gen.34.1/cpdv')
   await gesture(-90,-60)
   assert.equal(await hash(),'#Gen.34.1/cpdv')
   await gesture(-120,0,{multi:true})
   assert.equal(await hash(),'#Gen.34.1/cpdv')
   if(width===393){
    const b=await flow.boundingBox(),x=b.x+b.width*.75,y=Math.max(b.y+25,Math.min(b.y+b.height-30,height-90))
    await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]})
    await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1},{x:30,y:25,id:2}]})
    await client.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x-120,y,id:1},{x:50,y:25,id:2}]})
    await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
    assert.equal(await hash(),'#Gen.34.1/cpdv')
   }
   assert.equal(await p.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('versevale:1')).completed)),completed)
   // A chapter transition across a book boundary retains the exact edition.
   await open('Gen.50.25/cpdv')
   await gesture(-120,0);await p.waitForFunction(()=>location.hash==='#Exod.1.1/cpdv')
   await btn('Previous chapter').click();assert.equal(await hash(),'#Gen.50.1/cpdv')
   await open('Gen.1.1/cpdv');assert.ok(await btn('Previous chapter').isDisabled())
   console.log('Deliberate horizontal chapter swipe, vertical/diagonal/multitouch bounds and edition navigation passed',width,height)
  }finally{await client.detach();await ctx.close()}
 }
}
