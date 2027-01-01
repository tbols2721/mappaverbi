import {test} from 'node:test'
import assert from 'node:assert/strict'
import {cpSync,existsSync,linkSync,mkdirSync,mkdtempSync,readFileSync,readdirSync,rmSync,symlinkSync,writeFileSync} from 'node:fs'
import {execFileSync,spawnSync} from 'node:child_process'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {fileURLToPath} from 'node:url'

const source=fileURLToPath(new URL('../src/churchDocuments.js',import.meta.url))
const generator=fileURLToPath(new URL('../scripts/foundational-archive.mjs',import.meta.url))
// Never run --write against the checked-in archive. Sandbox every failure
// fixture in a disposable temporary repository with a sibling target.
function fixture(fn){
  const top=mkdtempSync(join(tmpdir(),'mappa-archive-safety-'))
  try{
    const repo=join(top,'repo');mkdirSync(repo);mkdirSync(join(repo,'scripts'));mkdirSync(join(repo,'src'))
    cpSync(source,join(repo,'src','churchDocuments.js'))
    cpSync(generator,join(repo,'scripts','foundational-archive.mjs'))
    const out=join(repo,'documents','foundational')
    const outside=join(top,'outside');mkdirSync(outside)
    const run=mode=>spawnSync(process.execPath,[join(repo,'scripts','foundational-archive.mjs'),mode],{cwd:repo,encoding:'utf8',timeout:10000})
    return fn({repo,out,outside,run})
  }finally{rmSync(top,{recursive:true,force:true})}
}
const original='outside sentinel, do not overwrite\n'
const failure=(out,pattern)=>{
  assert.ok(out.status!==0,'unexpected generator success')
  assert.match(out.stderr,pattern)
  assert.equal(out.error,undefined,'unexpected timeout or process error')
}
test('ancestor symlink cannot redirect a generated archive outside repo',{skip:process.platform==='win32'},()=>{
  fixture(({repo,outside,run})=>{
    mkdirSync(join(outside,'foundational'));writeFileSync(join(outside,'foundational','README.md'),original)
    symlinkSync(outside,join(repo,'documents'),'dir')
    failure(run('--write'),/Unsafe archive directory/)
    failure(run('--check'),/Unsafe archive directory/)
    assert.equal(readFileSync(join(outside,'foundational','README.md'),'utf8'),original)
    assert.deepEqual(readdirSync(join(outside,'foundational')),['README.md'])
  })
})
test('linked or special managed files are refused before any write',{skip:process.platform==='win32'},()=>{
  for(const kind of ['hardlink','symlink','fifo']){
    fixture(({out,outside,run})=>{
      mkdirSync(out,{recursive:true})
      const sentinel=join(outside,'sentinel');writeFileSync(sentinel,original)
      const dest=join(out,'README.md')
      if(kind==='hardlink')linkSync(sentinel,dest)
      if(kind==='symlink')symlinkSync(sentinel,dest)
      if(kind==='fifo')execFileSync('mkfifo',[dest])
      failure(run('--write'),/Unsafe archive file|symlink/)
      failure(run('--check'),/Unsafe archive file|symlink/)
      assert.equal(readFileSync(sentinel,'utf8'),original)
      assert.deepEqual(readdirSync(out),['README.md'])
    })
  }
})
test('GUIDE.md must itself be a regular single-link file',{skip:process.platform==='win32'},()=>{
  for(const kind of ['fifo','directory','hardlink']){
    fixture(({out,outside,run})=>{
      mkdirSync(out,{recursive:true});const dest=join(out,'GUIDE.md')
      const sentinel=join(outside,'sentinel');writeFileSync(sentinel,original)
      if(kind==='fifo')execFileSync('mkfifo',[dest])
      if(kind==='directory')mkdirSync(dest)
      if(kind==='hardlink')linkSync(sentinel,dest)
      failure(run('--write'),/Unsafe archive file|Unsafe archival guide/)
      assert.equal(readFileSync(sentinel,'utf8'),original)
      assert.deepEqual(readdirSync(out),['GUIDE.md'])
    })
  }
})
test('clean fixture writes exactly expected files, preserves guide and refuses unknown files',()=>{
  fixture(({out,run})=>{
    mkdirSync(out,{recursive:true})
    writeFileSync(join(out,'GUIDE.md'),'human guide\n')
    const written=run('--write');assert.equal(written.status,0,written.stderr)
    assert.match(written.stdout,/Verified 34 foundational archive files/)
    const existing=readFileSync(join(out,'manifest.json'))
    assert.equal(JSON.parse(existing).documentCount,32)
    assert.equal(readFileSync(join(out,'GUIDE.md'),'utf8'),'human guide\n')
    assert.equal(run('--check').status,0)
    // A second generation replaces known files without leaving temp files.
    assert.equal(run('--write').status,0)
    assert.deepEqual(readFileSync(join(out,'manifest.json')),existing)
    assert.ok(!readdirSync(out,{recursive:true}).some(name=>String(name).includes('.mappaverbi-archive-')))
    const readme=join(out,'README.md')
    writeFileSync(readme,original)
    writeFileSync(join(out,'unexpected.txt'),original)
    // Native directory traversal order is unspecified; a full valid inventory
    // may reach the hard entry limit before inspecting the extra file. Both
    // fail closed during preflight, before any replacement or staging.
    const rejection=/Unrecognized managed archive file|Archive entry count exceeds expected file set/
    failure(run('--write'),rejection)
    failure(run('--check'),rejection)
    assert.deepEqual(readFileSync(join(out,'manifest.json')),existing)
    assert.equal(readFileSync(readme,'utf8'),original)
    assert.equal(readFileSync(join(out,'unexpected.txt'),'utf8'),original)
    assert.ok(!readdirSync(out,{recursive:true}).some(name=>String(name).includes('.mappaverbi-archive-')))
  })
})

test('preflight rejects expected-file directories and unrelated empty directories before replacing any file',()=>{
  for(const directory of ['manifest.json','unexpected-empty','councils/unexpected-empty']){
    fixture(({out,run})=>{
      mkdirSync(out,{recursive:true})
      assert.equal(run('--write').status,0)
      const manifest=join(out,'manifest.json')
      const readme=join(out,'README.md')
      const previousReadme='unchanged sentinel before regeneration\n'
      writeFileSync(readme,previousReadme)
      const previousManifest=readFileSync(manifest)
      const dest=join(out,directory)
      if(directory==='manifest.json')rmSync(dest)
      mkdirSync(dest)
      failure(run('--write'),/Unexpected archive directory|entry count exceeds/)
      failure(run('--check'),/Unexpected archive directory|entry count exceeds/)
      assert.equal(readFileSync(readme,'utf8'),previousReadme)
      if(directory!=='manifest.json')assert.deepEqual(readFileSync(manifest),previousManifest)
      assert.deepEqual(readdirSync(dest),[])
      assert.ok(!readdirSync(out,{recursive:true}).some(name=>String(name).includes('.mappaverbi-archive-')))
    })
  }
})
