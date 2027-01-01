import assert from 'node:assert/strict'
import {test} from 'node:test'
import {readFileSync} from 'node:fs'
import {webcrypto} from 'node:crypto'
import {archiveById,archiveCatalogue,findArchive,safeArchiveSource,verifyArchiveBytes} from '../src/historicalArchiveData.js'
import {archiveSection,archiveSectionCounts,archiveForEvidence,archiveForPassage,validArchiveId} from '../src/historicalArchiveRoutes.js'
import {addressFor,inPage} from '../src/routes.js'
const read=doc=>new Uint8Array(readFileSync(new URL('../documents/'+(doc.kind==='historical'?'historical/':'jewish-historical/')+doc.path,import.meta.url)))
test('All archived documents and every rendered section verify exact source bytes',async()=>{
  assert.equal(archiveCatalogue.length,23)
  assert.equal(archiveCatalogue.reduce((a,d)=>a+d.sections.length,0),127)
  assert.deepEqual(new Set(archiveCatalogue.map(d=>d.id)),new Set(Object.keys(archiveSectionCounts)))
  for(const d of archiveCatalogue){
    const bytes=read(d),data=await verifyArchiveBytes(d,bytes,webcrypto)
    assert.equal(data.parts.length,d.sections.length)
    for(const [i,p] of data.parts.entries()){
      const expected=d.sections[i]
      assert.equal(p.locator,expected.locator);assert.ok(p.text.length>20)
      if(d.kind==='historical')assert.equal(p.text,new TextDecoder('utf-8',{fatal:true}).decode(bytes.subarray(expected.byteStart,expected.byteEnd)))
    }
    if(d.gutenberg){assert.match(data.notice,/This eBook is for the use/);assert.match(data.license,/DIGITAL TRANSCRIPTION LICENSE/)}
    else{assert.equal(data.notice,'');assert.equal(data.license,'')}
  }
})
test('Reject tampered, truncated, oversized, unsupported or malformed archive data',async()=>{
  const d=archiveById('antiquities-18'),raw=read(d)
  const bad=raw.slice();bad[d.bodyByteStart+10]^=1
  await assert.rejects(verifyArchiveBytes(d,bad,webcrypto),/checksum/)
  await assert.rejects(verifyArchiveBytes(d,raw.subarray(0,raw.length-1),webcrypto),/checksum/)
  const larger=new Uint8Array(raw.length+1);larger.set(raw)
  await assert.rejects(verifyArchiveBytes(d,larger,webcrypto),/checksum/)
  await assert.rejects(verifyArchiveBytes({...d,bodySha256:'0'.repeat(64)},raw,webcrypto),/body checksum/)
  await assert.rejects(verifyArchiveBytes({...d,sections:[{...d.sections[0],byteEnd:raw.length+5},...d.sections.slice(1)]},raw,webcrypto),/section bounds/)
  await assert.rejects(verifyArchiveBytes(d,raw,{}),/SHA-256/)
  const j=archiveById('mishnah-pesachim-10-he')
  await assert.rejects(verifyArchiveBytes({...j,sections:[{...j.sections[0],sha256:'0'.repeat(64)},...j.sections.slice(1)]},read(j),webcrypto),/section checksum/)
})
test('Catalog search, exact links and validated deep-link section tokens',()=>{
  assert.equal(findArchive('', 'he').length,8)
  assert.equal(findArchive('', 'jewish').length,14)
  assert.equal(findArchive('josephus').length,4)
  assert.equal(findArchive('X'.repeat(121)).length,0)
  assert.equal(findArchive('', '__proto__').length,0)
  assert.equal(findArchive('synthetic-missing').length,0)
  assert.equal(archiveById('../foo'),undefined);assert.equal(validArchiveId('__proto__'),false)
  assert.equal(archiveSection('antiquities-18','5'),5);assert.equal(archiveSection('antiquities-18','0'),1)
  assert.equal(archiveSection('antiquities-18','1e0'),1);assert.equal(archiveSection('antiquities-18','99'),1)
  assert.equal(archiveSection('x',1),undefined)
  assert.equal(safeArchiveSource('javascript:bad'),null);assert.equal(safeArchiveSource('https://u:p@example.org/'),null)
  for(const key of ['josephus-baptist','josephus-james','tacitus-christus','suetonius-claudius','suetonius-nero','pliny-trajan','philo-pilate','josephus-testimonium']){
    const choice=archiveForEvidence(key);assert.ok(archiveById(choice.archiveId).sections[choice.archivePart-1])
  }
  assert.equal(archiveForEvidence('unmapped'),undefined)
  assert.equal(archiveForPassage('Exod.12.8').archivePart,5)
  assert.equal(archiveForPassage('John.1.1'),undefined)
  assert.deepEqual(inPage({},'#learn/archive/antiquities-18/5'),{name:'historicalArchive',archiveId:'antiquities-18',archivePart:5})
  assert.deepEqual(inPage({},'#learn/archive/%2e%2e/5'),{name:'historicalArchive'})
  assert.deepEqual(inPage({},'#learn/archive/antiquities-18/99'),{name:'historicalArchive',archiveId:'antiquities-18',archivePart:1})
  assert.equal(addressFor([{name:'historicalArchive',archiveId:'antiquities-18',archivePart:5}],null,null),'#learn/archive/antiquities-18/5')
  assert.equal(addressFor([{name:'historicalArchive',archiveId:'__proto__'}],null,null),'#learn/archive')
})
