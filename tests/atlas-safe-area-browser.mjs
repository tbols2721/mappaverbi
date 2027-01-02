import assert from 'node:assert/strict'
export async function checkAtlasSafeArea(browser,url,{screenshots=false}={}){
 for(const [width,height,inset,zoom] of [
  [1440,960,[0,0,0,0],false],
  [393,852,[47,0,34,0],false],
  [320,640,[35,0,26,0],true],
  [844,390,[0,42,21,42],false]
 ]){
  const c=await browser.newContext({serviceWorkers:'block',viewport:{width,height},isMobile:width<1000,hasTouch:width<1000,reducedMotion:'reduce'}),p=await c.newPage()
  try{
   await p.goto(url+'#Exod.19.1/drc')
   // Actual native code injects these CSS properties with pixel values.
   // This models notches/system bars only, not a real device's dimensions.
   await p.evaluate(([t,r,b,l])=>{for(const [edge,n] of Object.entries({top:t,right:r,bottom:b,left:l}))document.documentElement.style.setProperty('--safe-area-inset-'+edge,n+'px')},inset)
   if(zoom)await p.evaluate(()=>document.documentElement.style.fontSize='200%')
   await p.getByRole('button',{name:'Atlas',exact:true}).click()
   const d=p.getByRole('dialog',{name:'Historical atlas',exact:true}),head=d.locator('.sheet-head'),sc=d.locator('.scroll'),close=d.getByRole('button',{name:'Close',exact:true}),canvas=d.getByRole('img',{name:/Map of selected places/})
   await canvas.waitFor()
   const g=await d.evaluate(el=>{const r=e=>e.getBoundingClientRect(),sheet=r(el.querySelector('.sheet')),head=r(el.querySelector('.sheet-head')),title=r(el.querySelector('.sheet-head h2')),close=r(el.querySelector('.sheet-head .icon:last-child')),scroll=el.querySelector('.scroll'),sr=r(scroll);return{sheet:sheet.toJSON(),head:head.toJSON(),title:title.toJSON(),close:close.toJSON(),scroll:sr.toJSON(),scrollWidth:scroll.scrollWidth,clientWidth:scroll.clientWidth}})
   const [t,r,b,l]=inset
   assert.ok(g.close.top>=t&&g.title.top>=t&&g.close.right<=width-r&&g.title.left>=l,JSON.stringify(g))
   assert.ok(g.close.width>=48&&g.close.height>=48)
   assert.ok(g.scroll.top>=g.head.bottom-1&&g.scroll.bottom<=height-b+1&&g.scrollWidth<=g.clientWidth+2,JSON.stringify(g))
   if(screenshots)await p.screenshot({path:'test-results/atlas-safe-'+width+(zoom?'-200':'')+'.png'})
   const plus=d.getByRole('button',{name:'Zoom in',exact:true})
   await plus.scrollIntoViewIfNeeded()
   const z=await plus.boundingBox(),currentScroll=await sc.boundingBox();assert.ok(z&&z.width>=48&&z.height>=48&&z.y>=currentScroll.y-1&&z.y+z.height<=currentScroll.y+currentScroll.height+1,JSON.stringify({z,currentScroll}))
   await plus.click();await p.waitForFunction(()=>Number(document.querySelector('dialog[open] .chart')?.dataset.mapZoom)>1)
   await d.getByRole('button',{name:'Reset map',exact:true}).click();await p.waitForFunction(()=>document.querySelector('dialog[open] .chart')?.dataset.mapZoom==='1.000')
   // Reach the last document surface inside the safe bottom, never the OS gesture area.
   if(width<1000){await sc.evaluate(e=>e.scrollTop=e.scrollHeight);const bottom=await sc.evaluate(e=>({top:e.scrollTop,max:e.scrollHeight-e.clientHeight,bottom:e.getBoundingClientRect().bottom}));assert.ok(Math.abs(bottom.top-bottom.max)<2&&bottom.bottom<=height-b+1,JSON.stringify(bottom))}
   await close.click();await d.waitFor({state:'hidden'})
   console.log('Atlas header/Close + map controls and bottom scroll safe at',width,height,'insets',inset.join('/'),zoom?'200%':'100%')
  }finally{await c.close()}
 }
}
