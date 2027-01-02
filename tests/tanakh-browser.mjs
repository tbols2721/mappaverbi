import assert from 'node:assert/strict'
import {defaults,key,dateKey,restore} from '../src/storage.js'
import {tanakhKey} from '../src/tanakhState.js'
import {loadCorpus} from '../cli/reader.mjs'
const legacy=loadCorpus()
export const exampleLegacy={...defaults,id:'Ruth.1.1',lang:'drc',saved:[{id:'Mal.4.1',lang:'kjv'}],notes:{'Mal.4.1':{lang:'kjv',text:'Synthetic old note',at:1}},completed:[legacy.get('Ruth.1.1').ci],history:[{id:'Ruth.1.1',lang:'drc'}],days:[dateKey()],bookPositions:{'Ruth/drc':'Ruth.1.1'}}
export async function checkTanakh(browser,url){
 const ctx=await browser.newContext({viewport:{width:393,height:852},hasTouch:true}),p=await ctx.newPage(),errors=[],foreign=[]
 p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(new URL(r.url()).protocol.startsWith('http')&&new URL(r.url()).origin!==new URL(url).origin)foreign.push(r.url())})
 const tanakh=p.getByRole('dialog',{name:'Jewish Bible · JPS 1917',exact:true})
 const button=(name,scope=p)=>scope.getByRole('button',{name,exact:true})
 const select=(name)=>tanakh.getByRole('combobox',{name,exact:true})
 const current=()=>tanakh.locator('[data-native-id].selected')
 try{
  await p.addInitScript(({key,state})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(state))},{key,state:exampleLegacy})
  await p.goto(url+'#Ruth.1.1/drc');await button('Ruth 1:1').waitFor()
  const expected=JSON.stringify(restore(JSON.stringify(exampleLegacy),legacy));await p.waitForFunction(({key,expected})=>localStorage.getItem(key)===expected,{key,expected});const original=await p.evaluate(k=>localStorage.getItem(k),key)
  await button('DRC').click();const versions=p.getByRole('dialog',{name:'Bible editions',exact:true});await versions.getByRole('button',{name:/JPS 1917.*Jewish Bible/}).click();await tanakh.waitFor();await current().waitFor()
  assert.equal(await current().getAttribute('data-native-id'),'Gen.1.1')
  assert.equal(await select('Tanakh book').locator('optgroup').count(),3);assert.equal(await select('Tanakh book').locator('optgroup option').count(),39)
  await select('Tanakh book').selectOption('Deut');await select('Tanakh chapter').selectOption('34');await button('Next chapter',tanakh).click();assert.equal(await current().getAttribute('data-native-id'),'Josh.1.1')
  await select('Tanakh book').selectOption('Mal');await select('Tanakh chapter').selectOption('3');await select('Tanakh verse').selectOption('24');assert.ok(await tanakh.getByText('Closing reading repetition · not a separate numbered verse').isVisible())
  await button('Study selected verse',tanakh).click();await tanakh.getByText(/Reviewed reference link: KJV Malachi 4:6/).waitFor();await button('Open KJV Malachi 4:6',tanakh).click();await p.getByRole('dialog',{name:'Malachi 4:6',exact:true}).waitFor();assert.match(p.url(),/#study\/Mal\.4\.6\/kjv/);await button('Back',p.getByRole('dialog',{name:'Malachi 4:6',exact:true})).click();await tanakh.waitFor();assert.equal(await current().getAttribute('data-native-id'),'Mal.3.24')
  await button('Next chapter',tanakh).click();assert.equal(await current().getAttribute('data-native-id'),'Ps.1.1')
  await select('Tanakh book').selectOption('Mal');await select('Tanakh chapter').selectOption('3');await select('Tanakh verse').selectOption('19');await button('My notes',tanakh).click();const note=tanakh.getByLabel('Note for Malachi 3:19 · JPS 1917');await note.fill('Synthetic native note');await button('Save note',tanakh).click();await tanakh.getByText('Tanakh note saved on this device.').waitFor();await button('Bookmark Malachi 3:19',tanakh).click();await button('Remove bookmark',tanakh).waitFor()
  const [file]=await Promise.all([p.waitForEvent('download'),button('Export Tanakh backup',tanakh).click()]);assert.match(file.suggestedFilename(),/^mappaverbi-tanakh-/)
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),original)
  const native=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),tanakhKey);assert.equal(native.notes['Mal.3.19'],'Synthetic native note');assert.equal(native.position,'Mal.3.19')
  // An already-confirmable import cannot replace a draft typed after
  // selection. Explicitly cancel the pending import without touching state.
  await tanakh.getByLabel('Import Tanakh backup').setInputFiles({name:'synthetic-tanakh.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(native))})
  const replace=button('Replace Tanakh journal',tanakh);await replace.waitFor();assert.equal(await replace.isEnabled(),true)
  await note.fill('New unsaved text after import selection')
  assert.equal(await replace.isDisabled(),true);assert.equal(await note.inputValue(),'New unsaved text after import selection')
  await button('Cancel',tanakh).click();assert.equal(await note.inputValue(),'New unsaved text after import selection')
  await button('Discard draft',tanakh).click();assert.equal(await note.inputValue(),'Synthetic native note')
  assert.deepEqual(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),tanakhKey),native)
  // Hold a real file's async read until after a draft is typed. The
  // application's completion guard must refuse to create confirmation.
  await p.evaluate(()=>{const original=File.prototype.text;File.prototype.text=async function(){const raw=await original.call(this);await new Promise(resolve=>{window.releaseSyntheticImport=resolve});return raw};window.restoreSyntheticFileText=()=>{File.prototype.text=original}})
  await tanakh.getByLabel('Import Tanakh backup').setInputFiles({name:'synthetic-delayed.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(native))})
  await p.waitForFunction(()=>typeof window.releaseSyntheticImport==='function')
  await note.fill('Draft typed during file read')
  await p.evaluate(()=>{window.releaseSyntheticImport();window.restoreSyntheticFileText()})
  await tanakh.getByText('Save or explicitly discard the unsaved note before importing.').waitFor()
  assert.equal(await replace.count(),0);assert.equal(await note.inputValue(),'Draft typed during file read');assert.deepEqual(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),tanakhKey),native)
  await button('Discard draft',tanakh).click()
  // Reversed reads (older completion after newer) and cancel during a
  // pending read must not resurrect or overwrite the selected identity.
  await p.evaluate(()=>{const original=File.prototype.text;window.syntheticReads={};File.prototype.text=async function(){const raw=await original.call(this);await new Promise(resolve=>{window.syntheticReads[this.name]=resolve});return raw};window.restoreSyntheticFileText=()=>{File.prototype.text=original}})
  const importInput=tanakh.getByLabel('Import Tanakh backup')
  const selectFile=(name,state)=>importInput.setInputFiles({name,mimeType:'application/json',buffer:Buffer.from(JSON.stringify(state))})
  await selectFile('first.json',native);await p.waitForFunction(()=>typeof window.syntheticReads['first.json']==='function')
  await selectFile('second.json',{...native,notes:{'Gen.1.1':'Second synthetic selection'}});await p.waitForFunction(()=>typeof window.syntheticReads['second.json']==='function')
  await p.evaluate(()=>window.syntheticReads['second.json']())
  await tanakh.getByText('second.json',{exact:true}).waitFor();assert.equal(await replace.isEnabled(),true)
  await p.evaluate(()=>window.syntheticReads['first.json']())
  // The promise completion is observed after the current event loop turn.
  await p.evaluate(()=>new Promise(resolve=>setTimeout(resolve,0)))
  assert.equal(await tanakh.getByText('first.json',{exact:true}).count(),0);assert.ok(await tanakh.getByText('second.json',{exact:true}).isVisible())
  await button('Cancel',tanakh).click()
  await selectFile('cancel-during-read.json',native);await p.waitForFunction(()=>typeof window.syntheticReads['cancel-during-read.json']==='function')
  await button('Cancel',tanakh).click();await p.evaluate(()=>{window.syntheticReads['cancel-during-read.json']();window.restoreSyntheticFileText()})
  await p.evaluate(()=>new Promise(resolve=>setTimeout(resolve,0)))
  assert.equal(await replace.count(),0);assert.equal(await tanakh.getByText('cancel-during-read.json',{exact:true}).count(),0)
  assert.deepEqual(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),tanakhKey),native)
  await p.setViewportSize({width:320,height:640});await p.evaluate(()=>document.documentElement.style.fontSize='200%');assert.ok(await tanakh.locator('.scroll').evaluate(el=>el.scrollWidth<=el.clientWidth+1));await p.evaluate(()=>document.documentElement.style.removeProperty('font-size'))
  await p.waitForFunction(()=>!!navigator.serviceWorker?.controller,null,{timeout:60000});await ctx.setOffline(true);await p.reload();await tanakh.waitFor();await current().waitFor();assert.equal(await current().getAttribute('data-native-id'),'Mal.3.19');await button('My notes',tanakh).click();assert.equal(await tanakh.getByLabel('Note for Malachi 3:19 · JPS 1917').inputValue(),'Synthetic native note');await button('Remove bookmark',tanakh).waitFor();assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),original)
  // Failed save (competing tab) must retain unsaved text even when the
  // journal status changes to blocked. Export actual draft bytes; all local
  // dismissal paths refuse to lose the draft until explicit discard.
  const edited=tanakh.getByLabel('Note for Malachi 3:19 · JPS 1917')
  await edited.fill('Unsaved synthetic draft retained')
  const competing=await p.evaluate(k=>{const x=JSON.parse(localStorage.getItem(k));x.revision++;x.notes['Gen.1.1']='Competing synthetic note';const raw=JSON.stringify(x);localStorage.setItem(k,raw);return raw},tanakhKey)
  await button('Save note',tanakh).click();await tanakh.getByText(/The local Tanakh journal is unavailable/).waitFor()
  assert.equal(await edited.inputValue(),'Unsaved synthetic draft retained');assert.equal(await edited.getAttribute('readonly'),'')
  const [draftFile]=await Promise.all([p.waitForEvent('download'),button('Export unsaved draft',tanakh).click()]);assert.match(draftFile.suggestedFilename(),/^mappaverbi-tanakh-draft-Mal\.3\.19\.txt$/)
  assert.equal(await (await import('node:fs/promises')).readFile(await draftFile.path(),'utf8'),'Unsaved synthetic draft retained')
  await button('Close',tanakh).click();await tanakh.getByText(/Unsaved Tanakh note retained/).waitFor();assert.ok(await tanakh.isVisible())
  await p.keyboard.press('Escape');assert.ok(await tanakh.isVisible());assert.equal(await edited.inputValue(),'Unsaved synthetic draft retained')
  await p.evaluate(()=>location.hash='#tanakh/jps1917/Gen.1.1');await p.waitForFunction(()=>location.hash==='#tanakh/jps1917/Mal.3.19')
  assert.equal(await edited.inputValue(),'Unsaved synthetic draft retained');assert.equal(await p.evaluate(k=>localStorage.getItem(k),tanakhKey),competing)
  await button('Discard draft',tanakh).click();assert.equal(await edited.inputValue(),'Synthetic native note')
  // Unavailable native route is explicit; existing legacy reading state unchanged.
  await p.evaluate(()=>location.hash='#tanakh/jps1917/Matt.1.1');await tanakh.getByText(/That native Tanakh reference is not available/).waitFor();assert.equal(await current().count(),0);assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),original);assert.deepEqual(errors,[]);assert.deepEqual(foreign,[])
 }finally{await ctx.close()}
 console.log('JPS1917 actual native order, exact verse and study Back, separate journal/export, offline restart, invalid route and 320/200% reflow passed.')
}
