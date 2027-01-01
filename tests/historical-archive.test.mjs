import assert from 'node:assert/strict'
import {test} from 'node:test'
import {createHash} from 'node:crypto'
import {readFileSync,readdirSync, lstatSync, existsSync} from 'node:fs'
const root=new URL('../documents/historical/',import.meta.url)
const read=path=>readFileSync(new URL(path,root))
const hash=bytes=>createHash('sha256').update(bytes).digest('hex')
const catalog=JSON.parse(read('manifest.json'))
const items=Object.fromEntries(catalog.documents.map(d=>[d.id,d]))
const body=d=>read(d.path).subarray(d.bodyByteStart,d.bodyByteEnd).toString('utf8')
test('Historical library contains only the nine fixed offline extracts and exact body checksums',()=>{
  assert.equal(catalog.schemaVersion,1)
  assert.equal(catalog.documentCount,9)
  assert.equal(Object.keys(items).length,9)
  const expected=new Set(['README.md','manifest.json',...catalog.documents.map(d=>d.path)])
  const check=(url,prefix='')=>{
    for(const name of readdirSync(url)){
      const current=new URL(name,url),st=lstatSync(current)
      assert.ok(!st.isSymbolicLink())
      if(st.isDirectory())check(new URL(name+'/',url),prefix+name+'/')
      else{assert.ok(st.isFile()&&st.nlink===1);assert.ok(expected.delete(prefix+name),prefix+name)}
    }
  }
  check(root)
  assert.equal(expected.size,0)
  for(const d of catalog.documents){
    assert.match(d.path,/^[a-z-]+\/[a-z0-9-]+\.txt$/)
    const content=read(d.path)
    assert.equal(content.length,d.bytes)
    assert.equal(hash(content),d.sha256)
    assert.ok(d.bodyByteStart>0&&d.bodyByteEnd>d.bodyByteStart&&d.bodyByteEnd<=content.length)
    assert.equal(hash(content.subarray(d.bodyByteStart,d.bodyByteEnd)),d.bodySha256)
    assert.ok(d.sections.length>0)
    let prior=d.bodyByteStart
    for(const section of d.sections){
      assert.ok(section.locator&&section.byteStart>=prior&&section.byteEnd>section.byteStart&&section.byteEnd<=d.bodyByteEnd)
      assert.equal(hash(content.subarray(section.byteStart,section.byteEnd)),section.sha256)
      prior=section.byteEnd
    }
    assert.equal(prior,d.bodyByteEnd)
    assert.match(d.sourceSha256,/^[a-f0-9]{64}$/)
    for(const url of [d.sourceUrl,d.downloadUrl,d.editionReference].filter(Boolean)){
      const parsed=new URL(url);assert.equal(parsed.protocol,'https:');assert.equal(parsed.username,'');assert.equal(parsed.password,'')
    }
    assert.ok(d.edition&&d.translator&&d.year<1932&&d.locator&&d.notes)
    assert.match(d.rights,/public domain in the United States/)
    assert.equal(body(d).includes('\ufffd'),false)
    assert.equal(body(d).includes('*** END OF THE PROJECT GUTENBERG EBOOK'),false)
    if(d.gutenberg){
      assert.ok(content.toString().startsWith('This eBook is for the use of anyone'))
      assert.match(content.subarray(d.bodyByteEnd).toString(),/DIGITAL TRANSCRIPTION LICENSE/)
      assert.match(content.subarray(d.bodyByteEnd).toString(),/Project Gutenberg/)
    }else assert.match(d.rights,/CC BY-SA 4\.0/)
  }
  assert.equal(existsSync(new URL('../public/documents/',import.meta.url)),false)
})
test('Full selected book bodies and exact historical boundaries are explicit',()=>{
  for(const [id,count] of [['antiquities-18',9],['antiquities-20',11]]){
    assert.equal(items[id].scope,'complete-book-body')
    const chapters=[...body(items[id]).matchAll(/^CHAPTER (\d+)\./gm)].map(x=>Number(x[1]))
    assert.deepEqual(chapters,Array.from({length:count},(_,i)=>i+1))
    assert.doesNotMatch(body(items[id]),/^FOOTNOTES:?$/m)
  }
  assert.match(items['antiquities-18'].notes,/disputed transmission and authenticity/)
  assert.match(body(items['antiquities-18']),/John, that was called the Baptist/)
  assert.match(body(items['antiquities-20']),/brother of Jesus, who was called Christ/)
  assert.deepEqual([...body(items['war-2-8-9']).matchAll(/^CHAPTER (\d+)\./gm)].map(x=>x[1]),['8','9'])
  assert.deepEqual([...body(items['war-5-5']).matchAll(/^CHAPTER (\d+)\./gm)].map(x=>x[1]),['5'])
  assert.match(body(items['embassy-38']),/^XXXVIII\./)
  assert.doesNotMatch(body(items['embassy-38']),/^XXXIX\./m)
  assert.match(body(items['embassy-38']),/gilt shields/)
  assert.match(body(items['annals-15-44']),/Pontius Pilatus/)
  assert.match(body(items['claudius-25']),/Chrestus/)
  assert.match(items['claudius-25'].notes,/uncertain/)
  assert.match(body(items['nero-16']),/Christians/)
  assert.match(body(items['letters-10-96-97']),/^XCVII To THE EMPEROR TRAJAN/)
  assert.match(body(items['letters-10-96-97']),/^XCVIII -- TRAJAN TO PLINY/m)
  assert.doesNotMatch(body(items['letters-10-96-97']),/^XCIX/m)
})
