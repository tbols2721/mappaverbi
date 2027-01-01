import assert from 'node:assert/strict'
import {test} from 'node:test'
import {createHash} from 'node:crypto'
import {readFileSync,existsSync} from 'node:fs'
import {expectedArchive,checkArchive} from '../scripts/foundational-archive.mjs'
import {churchDocuments,churchDocumentEditions} from '../src/churchDocuments.js'
const root=new URL('../documents/foundational/',import.meta.url)
const read=path=>readFileSync(new URL(path,root))
const hash=bytes=>createHash('sha256').update(bytes).digest('hex')
const manifest=JSON.parse(read('manifest.json'))

test('Archive generated files reproduce byte for byte without writes or network',()=>{
  assert.equal(checkArchive(),34)
  assert.equal(expectedArchive().size,34)
  assert.equal(manifest.documentCount,32)
  assert.equal(manifest.sectionCount,321)
  assert.equal(manifest.documents.filter(d=>d.ownerId==='ignatius').length,7)
  assert.equal(manifest.documents.filter(d=>d.ownerId!=='ignatius').length,25)
  assert.equal(manifest.sourceSha256,hash(readFileSync(new URL('../src/churchDocuments.js',import.meta.url))))
  assert.equal(existsSync(new URL('../public/documents/',import.meta.url)),false)
})

test('Every text file and section is exact UTF-8 content with source edition and page locators',()=>{
  assert.equal(new Set(manifest.documents.map(d=>d.path)).size,32)
  const source=new Map(churchDocuments.map(d=>[d.id,d]))
  let total=0
  for(const doc of manifest.documents){
    const orig=source.get(doc.id), file=read(doc.path), edition=churchDocumentEditions[doc.editionId]
    assert.equal(file.length,doc.bytes)
    assert.equal(hash(file),doc.sha256)
    assert.equal(doc.editionId,orig.editionId)
    assert.equal(doc.completeness,orig.completeness)
    assert.equal(doc.locator,orig.locator)
    assert.equal(doc.scan,orig.sourceUrl)
    assert.equal(doc.sections.length,orig.sections.length)
    assert.ok(file.toString('utf8').includes(edition.title))
    assert.ok(file.toString('utf8').includes('historical translation public domain in the United States'))
    let end=0
    for(const [i,section] of doc.sections.entries()){
      const expected=orig.sections[i],body=file.subarray(section.byteStart,section.byteEnd)
      assert.ok(section.byteStart>end&&section.byteEnd>section.byteStart&&section.byteEnd<=file.length)
      assert.equal(section.id,expected.id)
      assert.equal(section.locator,expected.locator)
      assert.ok(body.equals(Buffer.from(expected.text,'utf8')))
      assert.equal(hash(body),section.sha256)
      assert.match(section.scan,/^https:\/\/archive\.org\/details\/(?:sevenecumenicalc00perc|antenicenefathers01robe)\/page\/n\d+\/mode\/1up$/)
      end=section.byteEnd; total++
    }
  }
  assert.equal(total,321)
})

test('Scope, rights and source-volume verification are explicit',()=>{
  assert.equal(manifest.editions['npnf2-xiv-1900'].transcriptionSha256,'4ae3cb29edcb7b8e58bb9246049243c464b6839f88f6730f98b80122770b9bb4')
  assert.equal(manifest.editions['anf-i-1887'].transcriptionSha256,'8012ea0e35b497d2fbd783f9d4fd7b3a27d98c6dc66fd427b50d7312e6dd45af')
  assert.ok(manifest.documents.some(d=>d.completeness==='excerpt'))
  for(const doc of manifest.documents.filter(d=>d.completeness==='excerpt'))assert.match(read(doc.path).toString(),/Scope: Excerpt:/)
  for(const doc of manifest.documents.filter(d=>d.completeness==='complete'))assert.match(read(doc.path).toString(),/not complete proceedings or apparatus/)
  assert.match(read('README.md').toString(),/does not mean that complete historical council minutes survive/)
  assert.match(read('GUIDE.md').toString(),/not included/)
})
