import assert from 'node:assert/strict'
import {readingModeKey} from '../src/readingMode.js'
const title='Perspectives & law · reviewed sample'
export async function checkPerspectivesShell(browser,url){
 for(const [mode,viewport] of [['study',{width:393,height:852}],['deep',{width:393,height:852}],['research',{width:1440,height:960}]]){
  const c=await browser.newContext({viewport,hasTouch:mode!=='research',serviceWorkers:'block'})
  try{const p=await c.newPage(),requests=[],errors=[];p.on('request',r=>requests.push(r.url()));p.on('pageerror',e=>errors.push(e.message));await p.addInitScript(({key,mode})=>localStorage.setItem(key,mode),{key:readingModeKey,mode});p.setDefaultTimeout(10000);await p.goto(url+'#study/Mark.2.23/kjv/guide');const shell=mode==='research'?p.getByRole('main',{name:'Research workspace'}):p.getByRole('dialog',{name:'Bible study'});await shell.waitFor();const disclosure=shell.locator('details.flow-study-section').filter({has:p.getByText(title,{exact:true})}).first();assert.equal(requests.filter(r=>/\/PassagePerspectives-[^/]+\.js/.test(r)).length,0)
    if(mode==='study'){assert.equal(await disclosure.count(),0);continue}
    await disclosure.locator(':scope>summary').click();const region=shell.getByRole('region',{name:'Perspectives and law'});await region.getByRole('heading',{name:'Sabbath, hunger and the scope of rest'}).waitFor();assert.ok(requests.some(r=>/\/PassagePerspectives-[^/]+\.js/.test(r)));await region.getByText('King James Version · exact reviewed passages only',{exact:true}).waitFor();await region.getByText(/Selected named readings, not a complete account/).waitFor();const group=region.locator('details.pp-group').filter({has:p.getByText('Compare named interpretations',{exact:false})}).first();await group.locator(':scope>summary').click();const jewish=region.locator('article.pp-item').filter({hasText:'The Mishnah classifies harvesting'});await jewish.getByRole('heading',{name:/Mishnah Shabbat/}).waitFor();await jewish.getByRole('button',{name:'Exodus 34:21',exact:true}).click();const linked=p.getByRole('dialog',{name:'Exodus 34:21',exact:true});await linked.waitFor();assert.match(p.url(),/#study\/Exod\.34\.21\/kjv/);await linked.getByRole('button',{name:'Back',exact:true}).click();await region.waitFor();assert.match(p.url(),/#study\/Mark\.2\.23\/kjv/);assert.equal(await disclosure.getAttribute('open'),'');assert.deepEqual(errors,[]);assert.deepEqual(requests.filter(r=>/^https?:/.test(r)&&new URL(r).origin!==new URL(url).origin),[]);console.log(mode+' actual Perspectives exact edition and Back passed')
  }finally{await c.close()}
 }
}

// Actual installed-shell route coverage for the reviewed source supplement,
// including the public build. No external source is visited.
export async function checkComparativeExpansion(browser,url){
  const origin=new URL(url).origin
  const expectLink=async(item,name,href)=>{
    await item.locator('details.pp-sources>summary').click()
    const link=item.getByRole('link',{name})
    await link.waitFor()
    assert.equal(await link.getAttribute('href'),href)
    assert.equal(await link.getAttribute('target'),'_blank')
    assert.equal(await link.getAttribute('rel'),'noopener noreferrer')
  }
  for(const [mode,viewport] of [['deep',{width:393,height:852}],['research',{width:1440,height:960}]]){
    const c=await browser.newContext({viewport,hasTouch:mode==='deep',isMobile:mode==='deep',serviceWorkers:mode==='deep'?'allow':'block'})
    try{
      const p=await c.newPage(),foreign=[],errors=[]
      p.on('pageerror',e=>errors.push(e.message))
      c.on('request',r=>{if(/^https?:/.test(r.url())&&new URL(r.url()).origin!==origin)foreign.push(r.url())})
      await c.route('**/*',r=>/^https?:/.test(r.request().url())&&new URL(r.request().url()).origin!==origin?r.abort():r.continue())
      await p.addInitScript(({key,mode})=>{if(!localStorage.getItem(key))localStorage.setItem(key,mode)},{key:readingModeKey,mode})
      p.setDefaultTimeout(15000)
      const shell=mode==='research'?p.getByRole('main',{name:'Research workspace'}):p.getByRole('dialog',{name:'Bible study'})
      const disclosure=shell.locator('details.flow-study-section').filter({has:p.getByText(title,{exact:true})}).first()
      const region=shell.getByRole('region',{name:'Perspectives and law'})
      async function show(heading){
        await disclosure.locator(':scope>summary').waitFor()
        if(await disclosure.getAttribute('open')===null)await disclosure.locator(':scope>summary').click()
        const card=region.getByRole('article',{name:heading,exact:true})
        await card.getByRole('heading',{name:heading,exact:true}).waitFor()
        assert.equal(await region.locator('.pp-cluster').count(),1)
        const group=card.locator('details.pp-group').filter({has:p.getByText('Compare named interpretations',{exact:false})}).first()
        assert.equal(await group.getAttribute('open'),null)
        await group.locator(':scope>summary').click()
        return card
      }
      if(mode==='deep'){
        await p.goto(url+'#study/Gen.15.6/kjv/guide')
        const card=await show('Abraham’s trust, righteousness and justification')
        await card.getByRole('heading',{name:'Jewish (Rashi)',exact:true}).waitFor()
        await card.getByRole('heading',{name:'Catholic–Lutheran ecumenical dialogue',exact:true}).waitFor()
        const rashi=card.locator('article.pp-item').filter({has:p.getByRole('heading',{name:'Rashi · Genesis 15:6',exact:true})})
        await rashi.getByText(/not a position on Christian justification/).waitFor()
        await expectLink(rashi,'Rashi · Genesis 15:6 · open source','https://www.sefaria.org/Rashi_on_Genesis.15.6.1-2')
        await rashi.getByText('Genesis 15:6:1–2; trust and credited merit',{exact:true}).waitFor()
        const joint=card.locator('article.pp-item').filter({has:p.getByRole('heading',{name:'Joint Declaration on the Doctrine of Justification',exact:true})})
        await joint.getByText(/not a resolution of all disagreements/).waitFor()
        await expectLink(joint,'Joint Declaration on the Doctrine of Justification · open source','https://lutheranworld.org/sites/default/files/2022-02/original_jddj_english.pdf')
        await joint.getByText('31 October 1999',{exact:true}).waitFor()
        assert.ok(await region.evaluate(el=>el.scrollWidth<=el.clientWidth+1))
        const related=joint.getByRole('button',{name:'Open first verse of Romans 4:1–12',exact:true})
        await related.click()
        const linked=p.getByRole('dialog',{name:'Romans 4:1',exact:true})
        await linked.waitFor()
        assert.match(p.url(),/#study\/Rom\.4\.1\/kjv/)
        await linked.getByRole('button',{name:'Back',exact:true}).click()
        await region.waitFor()
        assert.match(p.url(),/#study\/Gen\.15\.6\/kjv/)
        assert.equal(await disclosure.getAttribute('open'),'')
        // The worker is ready before switching the entire browser offline.
        await p.waitForFunction(()=>navigator.serviceWorker?.controller!=null)
        await c.setOffline(true)
        await p.goto(url+'#study/1Pet.3.21/web/guide')
        const noah=await show('Noah’s covenant and Christian baptism')
        await noah.getByRole('heading',{name:'Eastern Orthodox (Orthodox Church in America)',exact:true}).waitFor()
        await noah.getByRole('heading',{name:'Southern Baptist Convention',exact:true}).waitFor()
        await noah.getByText(/^Westminster treats baptism.*includes children of believers/).waitFor()
        await noah.getByText(/immersion of a believer/).waitFor()
        assert.ok(await region.evaluate(el=>el.scrollWidth<=el.clientWidth+1))
        await p.reload()
        const restored=await show('Noah’s covenant and Christian baptism')
        await restored.getByText(/triple immersion and sponsorship/).waitFor()
      }else{
        await p.goto(url+'#study/Heb.8.8/drc/guide')
        const card=await show('Sinai, Jeremiah and the new covenant')
        await card.getByText(/not a direct commentary on Jeremiah/).waitFor()
        const council=card.locator('article.pp-item').filter({has:p.getByRole('heading',{name:'Vatican II · Nostra aetate',exact:true})})
        await council.getByText(/rejects collective guilt/).waitFor()
        await expectLink(council,'Vatican II · Nostra aetate · open source','https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_decl_19651028_nostra-aetate_en.html')
        await council.getByText('28 October 1965',{exact:true}).waitFor()
        await card.locator('details.pp-group').filter({has:p.getByText('Historical and interpretive context',{exact:false})}).locator(':scope>summary').click()
        await card.getByText(/Septuagint locator is a source citation/).waitFor()
        assert.ok(await region.evaluate(el=>el.scrollWidth<=el.clientWidth+1))
      }
      assert.deepEqual(errors,[]);assert.deepEqual(foreign,[])
    }finally{await c.close()}
  }
  console.log('Comparative supplement: actual Android-width and desktop disclosures, named source dates and links, exact edition Back, and offline reload passed.')
}
