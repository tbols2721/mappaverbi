import assert from 'node:assert/strict'
import {studyAlongEpisodes,studyAlongSources} from '../src/studyAlongData.js'
import {studyAlongProgressKey} from '../src/studyAlongProgress.js'
export async function checkStudyAlong(browser,url){
  const context=await browser.newContext({viewport:{width:1366,height:900},hasTouch:true})
  const page=await context.newPage()
  const errors=[],requests=[]
  page.on('pageerror',error=>errors.push(error.message))
  page.on('request',request=>requests.push(request.url()))
  const button=(name,scope=page)=>scope.getByRole('button',{name,exact:typeof name==='string'})
  const modal=name=>page.getByRole('dialog',{name,exact:true})
  const along=modal('Study Along')
  try{
    await page.goto(url)
    await button('Psalm 22:2').waitFor()
    // The existing reader records its initial verse and activity date after
    // startup. Wait for those observable baseline writes before snapshotting
    // all legacy schema-1 state, rather than excluding any field or sleeping.
    await page.waitForFunction(()=>{
      const raw=localStorage.getItem('versevale:1')
      if(!raw)return false
      const state=JSON.parse(raw),now=new Date()
      const today=[now.getFullYear(),now.getMonth()+1,now.getDate()].map(n=>String(n).padStart(2,'0')).join('-')
      return state.id==='Ps.22.2'&&state.lang==='drc'
        &&state.history?.[0]?.id==='Ps.22.2'&&state.history[0].lang==='drc'
        &&state.days?.includes(today)
    },undefined,{timeout:10000})
    const old=await page.evaluate(()=>localStorage.getItem('versevale:1'))
    assert.notEqual(old,null)
    await button('Bible').click()
    await button(/^Guided studies/).click()
    await button(/The Chosen Study Along/).click()
    await along.getByRole('heading',{name:studyAlongEpisodes[0].title,exact:true}).waitFor()
    assert.match(page.url(),/#learn\/chosen\/1$/)
    assert.equal(await along.locator('.along-spoilers').getAttribute('open'),null)
    const episodeGroup=along.getByRole('group',{name:'Choose episode'})
    assert.equal(await episodeGroup.getByRole('button').count(),8)
    for(const episode of studyAlongEpisodes){
      await episodeGroup.getByRole('button',{name:new RegExp('Episode '+episode.episode+'\\b')}).click()
      await along.getByRole('heading',{name:episode.title,exact:true}).waitFor()
      assert.equal(await along.locator('.along-spoilers').getAttribute('open'),null)
      for(const id of [episode.episodeSource,episode.roundtableSource]){
        const source=studyAlongSources[id]
        const link=along.getByRole('link',{name:source.label,exact:true})
        assert.equal(await link.getAttribute('href'),source.url)
        assert.equal(await link.getAttribute('target'),'_blank')
        assert.match(await link.getAttribute('rel'),/noopener/)
      }
      await along.locator('.along-spoilers>summary').click()
      assert.equal(await along.locator('.along-card').count(),episode.cards.length)
      for(const card of episode.cards){
        await along.getByRole('heading',{name:card.title,exact:true}).waitFor()
        for(const id of card.sourceIds){
          const source=studyAlongSources[id]
          assert.ok(await along.getByRole('heading',{name:card.title,exact:true}).locator('..').getByRole('link',{name:source.label,exact:true}).count())
        }
      }
      assert.ok(await along.locator('.scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
    }
    await button('Mark episode studied',along).click()
    assert.deepEqual(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),studyAlongProgressKey),[studyAlongEpisodes[7].id])
    assert.equal(await page.evaluate(()=>localStorage.getItem('versevale:1')),old)
    await page.reload()
    await along.getByRole('heading',{name:studyAlongEpisodes[7].title,exact:true}).waitFor()
    await button('Mark unstudied',along).waitFor()
    await button('Mark unstudied',along).click()
    await episodeGroup.getByRole('button',{name:/Episode 1\b/}).focus()
    await page.keyboard.press('Enter')
    await along.getByRole('heading',{name:studyAlongEpisodes[0].title,exact:true}).waitFor()
    await along.locator('.along-spoilers>summary').focus()
    await page.keyboard.press('Enter')
    const editionGroup=along.getByRole('group',{name:'Study Along edition'})
    await editionGroup.getByRole('button',{name:'KJV',exact:true}).focus()
    await page.keyboard.press('Enter')
    assert.equal(await editionGroup.getByRole('button',{name:'KJV',exact:true}).getAttribute('aria-pressed'),'true')
    const first=along.locator('.along-reading').first()
    await first.locator('summary').focus()
    await page.keyboard.press('Enter')
    assert.equal(await first.locator('small').first().textContent(),'KJV')
    assert.ok(await first.locator('.along-verse').count()>0)
    const studyButton=first.getByRole('button',{name:/^Study /})
    await studyButton.click()
    await page.getByRole('dialog',{name:'Bible study'}).waitFor()
    assert.match(page.url(),/#study\/[^/]+\/kjv(?:\/|$)/)
    await button('Back',page.getByRole('dialog')).click()
    await along.waitFor()
    // Retain the explicitly selected edition when returning from the nested study.
    assert.equal(await editionGroup.getByRole('button',{name:'KJV',exact:true}).getAttribute('aria-pressed'),'true')
    await along.locator('.along-spoilers>summary').click()
    await along.locator('.along-reading').first().getByRole('button',{name:/^Compare /}).click()
    await modal('Compare editions').waitFor()
    await button('Back',modal('Compare editions')).click()
    await along.waitFor()
    await along.locator('.along-spoilers>summary').click()
    await along.locator('.along-reading').first().getByRole('button',{name:/^Note /}).click()
    await page.getByRole('textbox',{name:'Your note'}).waitFor()
    await button('Back',page.getByRole('dialog')).click()
    await along.waitFor()
    await button('Explore Bible Atlas',along).click()
    await page.getByRole('dialog',{name:'Historical atlas'}).waitFor()
    await button('Back',page.getByRole('dialog')).click()
    await along.waitFor()
    await button('Open Journal',along).click()
    await modal('Journal').waitFor()
    await button('Back',modal('Journal')).click()
    await along.waitFor()
    await page.setViewportSize({width:393,height:852})
    const mobileEpisode=along.getByRole('combobox',{name:'Choose episode'})
    await mobileEpisode.waitFor()
    assert.equal(await mobileEpisode.locator('option').count(),8)
    await mobileEpisode.selectOption('7')
    await along.getByRole('heading',{name:studyAlongEpisodes[6].title,exact:true}).waitFor()
    await mobileEpisode.selectOption('1')
    for(const mode of ['Emerald','Crimson','Classic']){
      await along.getByRole('group',{name:'Interface'}).getByRole('button',{name:mode,exact:true}).tap()
      assert.equal(await page.locator('.app').getAttribute('data-interface'),mode.toLowerCase())
      assert.ok(await along.locator('.scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
    }
    await page.setViewportSize({width:844,height:390})
    assert.ok(await along.locator('.scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
    await page.waitForFunction(()=>navigator.serviceWorker?.controller!=null)
    const foreign=requests.filter(req=>req.startsWith('https:')&&!req.startsWith(new URL(url).origin))
    assert.deepEqual(foreign,[],'Study Along never loads an external source automatically')
    await context.setOffline(true)
    await page.reload()
    await along.getByRole('heading',{name:studyAlongEpisodes[0].title,exact:true}).waitFor()
    await along.locator('.along-spoilers>summary').click()
    await along.locator('.along-reading').first().locator('summary').click()
    assert.ok(await along.locator('.along-verse').count()>0)
    assert.deepEqual(errors,[])
    console.log('Study Along: 8 episodes, exact source URLs, local readings, navigation, responsive interfaces, offline, no external auto-fetch and separate progress passed.')
  }finally{await context.close()}
}
