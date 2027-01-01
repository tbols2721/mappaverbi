// Run only on an isolated CI emulator; never attach to a user's phone.
import assert from 'node:assert/strict'
import {_android as android} from 'playwright'
const id='io.github.tbols2721.mappaverbi'
const devices=await android.devices()
assert.equal(devices.length,1,'Exactly one isolated emulator is required')
const device=devices[0]
assert.match(device.serial(),/^emulator-\d+$/,'Refuse physical devices')
const shell=async command=>(await device.shell(command)).toString()
const apk='android/app/build/outputs/apk/debug/app-debug.apk'
await device.installApk(apk)
await shell('svc wifi disable')
await shell('svc data disable')
await shell('cmd connectivity airplane-mode enable')
assert.equal((await shell('settings get global airplane_mode_on')).trim(),'1')
const open=async()=>{
  await shell('am start -W -n '+id+'/.MainActivity')
  const webview=await device.webView({pkg:id},{timeout:60000})
  const page=await webview.page()
  page.setDefaultTimeout(30000)
  await page.getByRole('button',{name:'Psalm 22:2',exact:true}).waitFor()
  assert.equal(await page.evaluate(()=>window.Capacitor.isNativePlatform()),true)
  // Inspect plugin registration only. Do not attempt a live HTTP request.
  assert.equal(await page.evaluate(()=>window.Capacitor.isPluginAvailable('CapacitorHttp')),false)
  assert.equal(await page.evaluate(()=>window.Capacitor.isPluginAvailable('CapacitorCookies')),false)
  assert.equal(new URL(page.url()).origin,'https://localhost')
  return page
}
try {
  let page=await open()
  const btn=(name,scope=page)=>scope.getByRole('button',{name,exact:typeof name==='string'})
  const sheet=page.getByRole('dialog')
  await btn('Settings').click()
  await sheet.getByText('The library is built into this app and available offline.',{exact:true}).waitFor()
  await shell('input keyevent 4')
  await sheet.waitFor({state:'hidden'})
  await btn('Save').click()
  await btn('Note').click()
  await sheet.getByRole('textbox').fill('Synthetic offline mobile note')
  await btn('Save note',sheet).click()
  await btn('Search Scripture').click()
  await sheet.getByRole('searchbox').fill('2 Maccabees 12:46')
  await btn(/^2 Maccabees 12:46/,sheet).click()
  await btn('2 Maccabees 12:46').waitFor()
  await btn('Read chapter').click()
  await btn('Mark chapter read',sheet).waitFor()
  await btn('Close',sheet).click()
  await btn('Atlas').click()
  await sheet.getByRole('img',{name:/Map of selected places/}).waitFor()
  await btn('Zoom in',sheet).click()
  await shell('input keyevent 4')
  await sheet.waitFor({state:'hidden'})
  // Verify new reader/atlas interfaces in the installed offline WebView.
  const interfaceMode=async(label,value)=>{
    await btn(label,page.getByRole('banner')).click()
    assert.equal(await page.locator('.app').getAttribute('data-interface'),value)
  }
  await interfaceMode('Emerald','emerald')
  await btn('Atlas').click()
  await sheet.getByRole('heading',{name:'Covenant at Sinai'}).waitFor()
  const canvas=await sheet.locator('.atlas-map canvas').boundingBox()
  assert.ok(canvas.width>=200&&canvas.height>=300,JSON.stringify(canvas))
  await btn('Exodus 14 · Crossing',sheet).click()
  await btn('Connections',sheet).click()
  await page.getByRole('region',{name:'Bible study'}).getByText(/Cross-references for Exodus 14:21/).waitFor()
  await shell('input keyevent 4')
  await sheet.getByRole('heading',{name:'Crossing the sea'}).waitFor()
  await shell('input keyevent 4')
  await sheet.waitFor({state:'hidden'})
  await interfaceMode('Crimson','crimson')
  await interfaceMode('Classic','classic')
  await btn('Share').click()
  await btn('Copy link',sheet).click()
  await sheet.getByText('Copied.',{exact:true}).waitFor()
  await btn('Close',sheet).click()
  await shell('am force-stop '+id)
  await shell('am start -W -n '+id+'/.MainActivity')
  page=await (await device.webView({pkg:id},{timeout:60000})).page()
  page.setDefaultTimeout(30000)
  await btn('2 Maccabees 12:46',page).waitFor()
  await btn('Journal',page).click()
  const journal=page.getByRole('dialog')
  await btn(/Notes \(/,journal).click()
  await journal.getByText('Synthetic offline mobile note',{exact:true}).waitFor()
  assert.ok(await page.evaluate(()=>{
    const state=JSON.parse(localStorage.getItem('versevale:1'))
    return state.saved.some(x=>x.id==='Ps.22.2') && state.notes['Ps.22.2']?.text==='Synthetic offline mobile note'
  }))
  console.log('Installed APK, cold-started offline, read/search, chapter, canvas atlas, all reader interfaces, nested native back, clipboard and synthetic journal retained after force-stop.')
} finally {
  await device.close()
}
