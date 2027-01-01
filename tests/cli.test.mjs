import {test} from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {mkdtempSync,readdirSync,rmSync,writeFileSync,truncateSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {createReader,loadCorpus,safeText,readBoundedAsset} from '../cli/reader.mjs'

const entry=fileURLToPath(new URL('../cli/mappaverbi.mjs',import.meta.url))
const db=loadCorpus()
function command(...args){
  const cwd=mkdtempSync(join(tmpdir(),'mappaverbi-cli-test-'))
  try{
    const result=spawnSync(process.execPath,[entry,...args],{
      cwd,env:{...process.env,HOME:cwd,XDG_CONFIG_HOME:cwd,XDG_STATE_HOME:cwd},
      encoding:'utf8',timeout:20000,maxBuffer:2*1024*1024
    })
    assert.ifError(result.error)
    assert.deepEqual(readdirSync(cwd),[],'CLI must not persist state or write to working directory')
    return result
  }finally{rmSync(cwd,{recursive:true,force:true})}
}
function json(...args){
  const result=command('--json',...args)
  assert.equal(result.status,0,result.stderr)
  assert.equal(result.stderr,'')
  return JSON.parse(result.stdout)
}

test('scriptable read uses the exact bundled selected edition and cwd-independent loading',()=>{
  for(const edition of ['drc','vul','cpdv','kjv','web']){
    const result=json('--edition',edition,'read','John','3:16')
    assert.equal(result.edition,edition)
    assert.equal(result.current,'John.3.16')
    assert.equal(result.rows[0].text,safeText(db.get(result.current)[edition]))
  }
})

test('chapter and range preserve numbering and do not fill missing text',()=>{
  const range=json('read','John 3:14–21')
  assert.equal(range.rows.length,8)
  assert.equal(range.rows.at(-1).id,'John.3.21')
  const chapter=json('--edition','web','chapter','Acts 8')
  assert.deepEqual(chapter.rows.map(r=>r.id),db.chapters[db.get('Acts.8.1').ci].rows.filter(r=>r.web).map(r=>r.id))
  assert.ok(!chapter.rows.some(r=>r.id==='Acts.8.37'))
  for(const args of [
    ['--edition','kjv','read','2 Maccabees 12:46'],
    ['--edition','web','read','2 Maccabees 12:38-46'],
    ['--edition','web','read','Acts 8:37'],
    ['read','John 3:21-14'],['read','John 999:2']
  ]){
    const result=command(...args)
    assert.notEqual(result.status,0)
    assert.equal(result.stdout,'')
    assert.ok(result.stderr)
  }
})

test('search returns bounded results from only the chosen edition',()=>{
  const result=json('--edition','kjv','--limit','2','search','God')
  assert.equal(result.rows.length,2)
  assert.equal(result.total,db.search('God','kjv','all',true).length)
  assert.equal(result.rows[0].text,safeText(db.get(result.rows[0].id).kjv))
  for(const args of [['--limit','101','search','God'],['--limit','-1','search','God'],
    ['--edition','constructor','read','John 3:16'],['--edition','','read','John 3:16'],
    ['search','---'],['read','\x1b]52;synthetic\x07'],['--unknown','synthetic']]){
    const bad=command(...args)
    assert.notEqual(bad.status,0)
    assert.equal(bad.stdout,'')
    assert.ok(!bad.stderr.includes('\x1b')&&!bad.stderr.includes('synthetic'))
  }
})

test('references and guides carry source/edition mapping and no inferred connection',()=>{
  const result=json('--edition','kjv','refs','John 3:16')
  assert.match(result.source,/OpenBible/)
  assert.match(result.notice,/not doctrinal/)
  assert.ok(result.ranked.length>0)
  for(const row of result.ranked)assert.equal(row.text,safeText(db.get(row.id).kjv))
  const guide=json('--edition','kjv','guide','Psalm 23:2')
  assert.equal(guide.mappings.traditional,db.get('Ps.22.2').ref)
  assert.equal(guide.mappings.modern,db.get('Ps.23.2').ref)
  assert.ok(guide.items.length>0)
  for(const note of guide.items)assert.ok(note.kind&&note.anchor&&note.source&&note.text)
  assert.match(guide.notice,/never opened/)
  const sources=json('sources')
  assert.match(sources.text,/Scrollmapper/)
  assert.equal(json('editions').editions.length,5)
})

test('interactive reader maps editions, stays put on failed switch and navigation crosses gaps',async()=>{
  const reader=createReader('drc')
  let result=await reader.execute('read','Ps 22:2')
  assert.equal(result.current,'Ps.22.2')
  result=await reader.execute('edition','kjv')
  assert.equal(result.current,'Ps.23.2')
  await reader.execute('read','Acts 8:37')
  await assert.rejects(reader.execute('edition','web'),/not available/)
  result=await reader.execute('edition')
  assert.equal(result.edition,'kjv')
  assert.equal(result.current,'Acts.8.37')
  await reader.execute('read','Acts 8:36')
  await reader.execute('edition','web')
  assert.equal((await reader.execute('next')).current,'Acts.8.38')
  assert.equal((await reader.execute('prev')).current,'Acts.8.36')
  assert.equal((await reader.execute('next-chapter')).reference,'Acts 9')
  assert.equal((await reader.execute('prev-chapter')).reference,'Acts 8')
})

test('plain output is pipe-safe; corpus text sanitizer removes terminal controls',()=>{
  assert.equal(safeText('a\x1b]52;clipboard\x07\u009B\u202eb\n'),'a]52;clipboardb\n')
  const result=command('read','John 3:16')
  assert.equal(result.status,0)
  assert.ok(!/[\x00-\x09\x0b-\x1f\x7f-\x9f]/.test(result.stdout))
  assert.match(result.stdout,/Douay/)
  assert.notEqual(command('interactive').status,0,'Do not hang waiting on a non-TTY.')
  assert.match(command().stdout,/Usage:/)
})

test('actual keyboard terminal interaction via synthetic PTY', {skip:!['linux','darwin'].includes(process.platform)},()=>{
  const cwd=mkdtempSync(join(tmpdir(),'mappaverbi-pty-'))
  try {
    const script=String.raw`
import os, pty, select, subprocess, sys, time
node, entry = sys.argv[1:]
master, slave = pty.openpty()
env = dict(os.environ, HOME=os.getcwd(), XDG_CONFIG_HOME=os.getcwd(), XDG_STATE_HOME=os.getcwd(), TERM="xterm")
proc = subprocess.Popen([node, entry, "interactive"], stdin=slave, stdout=slave, stderr=slave, env=env)
os.close(slave)
def wait_prompt(needle=b""):
    data = bytearray()
    deadline = time.monotonic() + 15
    while time.monotonic() < deadline:
        if select.select([master], [], [], 0.25)[0]:
            data.extend(os.read(master, 65536))
            if data.endswith(b"mappaverbi> ") and needle in data:
                return bytes(data)
    raise AssertionError("terminal prompt did not appear")
def issue(command):
    os.write(master, command.encode() + b"\n")
    return wait_prompt()
try:
    assert b"MappaVerbi" in wait_prompt()
    assert b"Psalm 22:2" in issue("g Ps 22:2")
    assert b"Psalm 23:2" in issue("e kjv")
    assert b"Psalm 23:3" in issue("n")
    assert b"Psalm 23:2" in issue("p")
    assert b"Matches:" in issue("/shepherd")
    assert b"Unknown command" in issue("!touch synthetic-shell-test")
    for raw in ("g John 3:16\u009b2J", "g John 3:16\u202e"):
        result = issue(raw)
        assert b"Invalid command" in result
        assert "\u009b".encode() not in result and "\u202e".encode() not in result
        assert b"John 3:16  " not in result
    result = issue("g John 3:16" + "a"*600)
    assert b"Invalid command" in result and b"a"*512 not in result
    assert b"Psalm 23:3" in issue("n")
    os.write(master, b"g John 3:1x\x7f6\n")
    assert b"John 3:16  " in wait_prompt(b"John 3:16  ")

    os.write(master, b"q\n")
    assert proc.wait(timeout=10) == 0
    assert not os.path.exists("synthetic-shell-test")
finally:
    if proc.poll() is None:
        proc.kill()
        proc.wait()
    os.close(master)
`
    const result=spawnSync('python3',['-c',script,process.execPath,entry],
      {cwd,encoding:'utf8',timeout:120000})
    assert.ifError(result.error)
    assert.equal(result.status,0,result.stderr)
    assert.deepEqual(readdirSync(cwd),[])
  }finally{rmSync(cwd,{recursive:true,force:true})}
})

test('fixed asset read rejects oversized and nonregular input before allocation',()=>{
  const cwd=mkdtempSync(join(tmpdir(),'mappaverbi-asset-bound-'))
  try{
    const file=join(cwd,'synthetic')
    writeFileSync(file,'safe')
    assert.equal(readBoundedAsset(file).toString(),'safe')
    truncateSync(file,8*1024*1024+1)
    assert.throws(()=>readBoundedAsset(file),/size limit/)
    assert.throws(()=>readBoundedAsset(cwd),/size limit/)
  }finally{rmSync(cwd,{recursive:true,force:true})}
})
