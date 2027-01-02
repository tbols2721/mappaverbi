import assert from 'node:assert/strict'
import {key,defaults} from '../src/storage.js'

// Verify actual computed text sizes, not only the local preference or a viewport resize.
export async function checkReadingSize(browser,url){
 const c=await browser.newContext({viewport:{width:393,height:852},hasTouch:true,serviceWorkers:'block'})
 const page=await c.newPage(),errors=[],requests=[]
 page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()));page.setDefaultTimeout(10000)
 const app=page.locator('.app'),dialog=page.getByRole('dialog'),banner=page.getByRole('banner')
 const button=(scope,name)=>scope.getByRole('button',{name,exact:true}),modes=scope=>scope.getByRole('group',{name:'Reading mode'})
 const px=async loc=>loc.evaluate(el=>parseFloat(getComputedStyle(el).fontSize))
 const size=async(scope,label,close)=>{await button(scope,'Reading appearance').click();const a=page.getByRole('dialog',{name:'Reading appearance',exact:true});await button(a.getByRole('group',{name:'Size'}),label).click();await button(a,close).click()}
 // Two independent lazy panels are present for this exact reference. The
 // previous union locator could change identities during a Back transition:
 // legacy Source-choice TL;DR at 19px vs expanded guide at 16px. Wait for and
 // measure both exact identities instead of accepting whichever loads first.
 const expanded=scope=>scope.locator('[data-verse-guide="john3-16"]').filter({visible:true}).first()
 const meaningText=scope=>expanded(scope).locator(':scope>p:first-of-type')
 const meaningHeading=scope=>expanded(scope).locator(':scope>h3')
 const studyMetrics=async(scope)=>{
  const text=meaningText(scope),heading=meaningHeading(scope)
  const legacy=scope.locator('.meaning-summary p').filter({visible:true}).first()
  const legacyHeading=scope.locator('.meaning-heading h3').filter({visible:true}).first()
  for(const el of [text,heading,legacy,legacyHeading])await el.waitFor({state:'visible'})
  assert.equal(await heading.textContent(),'What this verse means')
  assert.match(await text.textContent(),/\S/)
  assert.match(await legacy.textContent(),/\S/)
  return [await px(scope.locator('.study-verse')),await px(text),await px(heading),await px(legacy),await px(legacyHeading),await px(scope.getByRole('group',{name:'Bible study section'}).getByRole('button').first())]
 }
 const factor=(a,b,f)=>{for(let i=0;i<a.length-1;i++)assert.ok(Math.abs(b[i]-a[i]*f)<.2,`size ${a[i]} × ${f} != ${b[i]}`);assert.equal(a.at(-1),b.at(-1),'navigation control should retain default size')}
 const fit=async scope=>{assert.ok(await scope.evaluate(el=>el.scrollWidth<=el.clientWidth+1),'horizontal overflow in reading area')}
 const body=()=>dialog.locator('.scroll')
 try{
  await page.addInitScript(({key,defaults})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({...defaults,id:'John.3.16',lang:'kjv'}))},{key,defaults})
  await page.goto(url+'#John.11.35/kjv');await button(page,'John 11:35').waitFor()
  const readRegular=await px(page.locator('.verse'));assert.equal(requests.filter(x=>/\/(RomanContext|ResearchDesk|churchDocuments)-/.test(x)).length,0)
  await size(banner,'Extra large','Close');const readLarge=await px(page.locator('.verse'));assert.ok(readLarge>readRegular,`${readRegular}→${readLarge}`)
  await page.goto(url+'#John.3.16/kjv');await button(page,'John 3:16').waitFor()
  await button(modes(banner),'Study').click();await dialog.getByRole('heading',{name:'Bible study',exact:true}).waitFor()
  await meaningText(dialog).waitFor();const large=await studyMetrics(dialog)
  await size(dialog,'Regular','Back');const regular=await studyMetrics(dialog);factor(regular,large,1.45);console.log("Study size computed px",{regular,large,readRegular,readLarge})
  // Changing size through Settings returns to the same specific verse and section.
  await button(dialog,'Connections').click();await body().evaluate(e=>e.scrollTop=90);const prevScroll=await body().evaluate(e=>e.scrollTop),address=page.url()
  await size(dialog,'Extra large','Back');assert.equal(page.url(),address);assert.ok(await body().evaluate(e=>e.scrollTop)>=Math.max(0,prevScroll-2));
  await button(modes(dialog),'Deep study').click();assert.equal(page.url(),address);await button(dialog,'Understand').click();factor(regular,await studyMetrics(dialog),1.45)
  assert.equal(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).size,key),1.45)
  await page.reload();await dialog.getByRole('heading',{name:'Bible study',exact:true}).waitFor();assert.equal(await app.getAttribute('data-mode'),'deep');factor(regular,await studyMetrics(dialog),1.45)
  for(const viewport of [{width:360,height:800},{width:393,height:852},{width:852,height:393}]){await page.setViewportSize(viewport);await fit(body());const heights=await dialog.getByRole('group',{name:'Bible study section'}).getByRole('button').evaluateAll(els=>els.map(e=>e.getBoundingClientRect().height));assert.ok(heights.every(h=>h>=44));await button(dialog,'Understand').focus();await page.keyboard.press('Enter')}
  await page.setViewportSize({width:360,height:800});await size(dialog,'Regular','Back');const beforeZoom=await studyMetrics(dialog)
  // User-agent text size override: the underlying rem-based reading content
  // really grows to 200%, while the surrounding controls reflow and stay usable.
  await page.evaluate(()=>document.documentElement.style.fontSize='200%');const zoom=await studyMetrics(dialog);factor(beforeZoom,zoom,2);console.log("Study 200% actual computed px",{beforeZoom,zoom});await fit(body());await button(dialog,'History & map').focus();await page.keyboard.press('Enter');await dialog.getByRole('heading',{name:'Historical setting · John',exact:true}).waitFor();await fit(body());await button(dialog,'Understand').click();await page.evaluate(()=>document.documentElement.style.removeProperty('font-size'))
  assert.deepEqual(errors,[]);assert.deepEqual(requests.filter(x=>/^https?:/.test(x)&&!x.startsWith(new URL(url).origin)),[])
 }finally{await c.close()}
 const wide=await browser.newContext({viewport:{width:1440,height:900},deviceScaleFactor:2,serviceWorkers:'block'})
 const p=await wide.newPage();p.setDefaultTimeout(10000);const desk=p.getByRole('main',{name:'Research workspace'}),d=p.getByRole('dialog'),top=p.getByRole('banner'),appWide=p.locator('.app'),faults=[];p.on('pageerror',e=>faults.push(e.message))
 try{
  await p.goto(url+'#John.3.16/kjv');await button(top,'Research').click();await desk.waitFor();const selected=desk.locator('.research-verses li.selected>span');await selected.waitFor();const study=desk.locator('.research-pane[data-pane-id="2"]');await study.locator('.study-verse').waitFor();const base=[await px(selected),await px(study.locator('.study-verse')),await px(study.getByRole('group',{name:'Bible study section'}).getByRole('button').first())]
  await button(top,'Reading appearance').click();const appearance=p.getByRole('dialog',{name:'Reading appearance'});await button(appearance.getByRole('group',{name:'Size'}),'Extra large').click();await button(appearance,'Close').click();const large=[await px(selected),await px(study.locator('.study-verse')),await px(study.getByRole('group',{name:'Bible study section'}).getByRole('button').first())];factor(base,large,1.45);console.log("Research size computed px",{base,large})
  assert.ok(await selected.evaluate(e=>{const r=e.getBoundingClientRect(),s=e.closest('.research-scroll').getBoundingClientRect();return r.top<s.bottom&&r.bottom>s.top}),'selected verse must remain visible after size change')
  await fit(study.locator('.research-scroll'))
  // 1440 physical-width at 2x browser reflow equivalence: the 720 CSS-pixel
  // viewport presents Study but keeps the stored desktop Research preference.
  await p.setViewportSize({width:720,height:450});await d.getByRole('heading',{name:'Bible study',exact:true}).waitFor();assert.equal(await appWide.getAttribute('data-mode'),'study');await fit(d.locator('.scroll'));await p.setViewportSize({width:1440,height:900});await desk.waitFor();factor(base,[await px(selected),await px(study.locator('.study-verse')),await px(study.getByRole('group',{name:'Bible study section'}).getByRole('button').first())],1.45)
  // The verse-number control is not the inline person-name button. Both the
  // scaled glyphs and actual entity navigation must remain native text/controls.
  const bible=desk.locator('.research-pane[data-pane-id="1"]')
  await button(bible,'Select John 3:14').click()
  const person=bible.locator('.research-verses li.selected .dictionary-name[data-entity-id="person-step-c6cdfea6fdc8952d6850abf3"]')
  await person.waitFor();assert.equal(await person.textContent(),'Moses')
  const typography=()=>person.evaluate(el=>{const own=getComputedStyle(el),parent=getComputedStyle(el.parentElement),number=getComputedStyle(el.closest('li').querySelector(':scope>button'));const props=['fontSize','fontFamily','fontWeight','lineHeight','letterSpacing'];return {own:props.map(k=>own[k]),parent:props.map(k=>parent[k]),number:number.fontSize,underline:own.textDecorationLine,dotted:own.textDecorationStyle}})
  const openPerson=async()=>{await person.focus();await p.keyboard.press('Tab');await p.keyboard.press('Shift+Tab');assert.ok(await person.evaluate(el=>el===document.activeElement));assert.ok(await person.evaluate(el=>getComputedStyle(el).outlineStyle!=='none'));await person.press('Enter');const preview=p.getByRole('dialog',{name:'People & Places'});await preview.getByRole('heading',{name:'Moses',exact:true}).waitFor();assert.match(p.url(),/#learn\/dictionary\/person-step-c6cdfea6fdc8952d6850abf3\/kjv$/);await button(preview,'Back').click();await person.waitFor();assert.match(await desk.getByRole('heading',{level:1}).textContent(),/John 3:14/);assert.match(p.url(),/#study\/John\.3\.14\/kjv/)}
  const normalName=await typography();assert.deepEqual(normalName.own,normalName.parent);assert.equal(normalName.number,'13px');assert.equal(normalName.underline,'underline');assert.equal(normalName.dotted,'dotted');await openPerson()
  await p.evaluate(()=>document.documentElement.style.fontSize='200%');const zoomName=await typography();assert.deepEqual(zoomName.own,zoomName.parent);assert.ok(parseFloat(zoomName.own[0])>parseFloat(normalName.own[0]));assert.equal(zoomName.number,'13px');await openPerson();await p.evaluate(()=>document.documentElement.style.removeProperty('font-size'))
  console.log('Research inline name exact surrounding typography', {extraLarge:normalName.own[0],zoom200:zoomName.own[0],verseNumber:zoomName.number})
  assert.deepEqual(faults,[])
  console.log('Reading size: actual Scripture/commentary/heading growth in Study, Deep and Research; persistent 145%, actual 200% text, coarse landscape tabs, keyboard/Back and 720 CSS-pixel reflow passed.')
 }finally{await wide.close()}
}
