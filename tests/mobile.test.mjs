import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { addressForShare, compressedAsset, validExportName } from '../src/mobile.js'

test('native and exact old official browser shares use the new canonical path with the same hash',()=>{
  for(const local of ['https://localhost/#Ps.22.2/drc','capacitor://localhost/#Ps.22.2/drc'])
    assert.equal(addressForShare(local,'#apostles/paul',true),'https://tbols2721.github.io/mappaverbi/#apostles/paul')
  for(const legacy of ['https://tbols2721.github.io/versevale/#old','https://tbols2721.github.io/versevale?from=old#old'])
    assert.equal(addressForShare(legacy,'#learn/chosen/8',false),'https://tbols2721.github.io/mappaverbi/#learn/chosen/8')
  assert.equal(addressForShare('https://tbols2721.github.io/mappaverbi/#old','#learn/chosen/8',false),'https://tbols2721.github.io/mappaverbi/#learn/chosen/8')
  assert.equal(addressForShare('https://example.test/versevale/#old','#Ps.22.2/drc',false),'https://example.test/versevale/#Ps.22.2/drc')
})
test('native config is bundled-only and IDs agree',()=>{
  const config=JSON.parse(readFileSync('capacitor.config.json','utf8'))
  assert.equal(config.appName,'MappaVerbi')
  assert.equal(config.appId,'io.github.tbols2721.mappaverbi')
  assert.equal(config.webDir,'mobile-dist')
  assert.equal(config.server.hostname,'localhost')
  assert.equal(config.server.cleartext,false)
  assert.equal(config.server.url,undefined)
  assert.deepEqual(config.server.allowNavigation,[])
  assert.equal(config.android.allowMixedContent,false)
  assert.notEqual(config.android.webContentsDebuggingEnabled,true)
  assert.equal(config.plugins.CapacitorHttp.disabled,true)
  assert.equal(config.plugins.CapacitorCookies.disabled,true)
  const android=readFileSync('android/app/src/main/AndroidManifest.xml','utf8')
  assert.doesNotMatch(android,/android.permission.INTERNET/)
  assert.match(android,/android:allowBackup="false"/)
  assert.match(android,/android:usesCleartextTraffic="false"/)
  assert.match(readFileSync('android/app/build.gradle','utf8'),/applicationId "io\.github\.tbols2721\.mappaverbi"/)
  assert.match(readFileSync('ios/App/App.xcodeproj/project.pbxproj','utf8'),/PRODUCT_BUNDLE_IDENTIFIER = io\.github\.tbols2721\.mappaverbi;/)
  const paths=readFileSync('android/app/src/main/res/xml/file_paths.xml','utf8')
  assert.match(paths,/cache-path[^>]+path="exports\//)
  assert.doesNotMatch(paths,/external-path|root-path/)
})

test('native compressed asset names survive Android packaging without changing web URLs',()=>{
  for(const path of ['./text/0','./study/patristic']){
    assert.equal(compressedAsset(path,true),path+'.bin')
    assert.equal(compressedAsset(path,false),path+'.gz')
  }
})

test('native export allowlist accepts both brand prefixes, without path access',()=>{
  for(const name of ['versevale-2026-12-31.json','mappaverbi-2027-01-01.json','versevale-John.3.16.png','mappaverbi-John.3.16.png'])assert.ok(validExportName(name),name)
  for(const name of ['../mappaverbi-a.json','mappaverbi-../a.json','mappaverbi-a.exe','mappaverbi-a.json/','mappaverbi-a.json\n','other-a.json','mappaverbi-foo\\bar.json',null])assert.equal(validExportName(name),false,String(name))
})
