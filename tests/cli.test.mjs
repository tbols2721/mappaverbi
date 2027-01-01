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
    assert b"Study Along" in issue("sa")
    assert b"Study question:" in issue("sa S1E1")
    assert b"Study question:" in issue("sa S2E1")
    assert b"Study question:" in issue("sa prayer prayer-shema")
    assert b"Use study-along" in issue("sa S99E1")
    assert b"Psalm 23:4" in issue("n"), "study cards must not move the reader"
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

test('Study Along lists every catalog group and inspects shared cards and sources',async()=>{
  const {studyAlongEpisodes,studyAlongSources,studyAlongRelationLabels,resolveStudyAlongReference,studyAlongSeasons,episodeToken,referenceForEdition}=await import('../src/studyAlongCatalog.js')
  const result=json('study-along','list')
  assert.equal(result.season,null)
  assert.deepEqual(result.groups.map(g=>g.season),studyAlongSeasons.map(g=>g.season))
  assert.equal(result.episodes.length,studyAlongEpisodes.length)
  for(const group of studyAlongSeasons){
    const filtered=json('study-along','list',group.season?'S'+group.season:'SPECIALS')
    assert.equal(filtered.season,group.season)
    assert.deepEqual(filtered.episodes.map(ep=>ep.id),group.episodes.map(ep=>ep.id))
  }
  assert.deepEqual(result.episodes.map(ep=>ep.id),studyAlongEpisodes.map(ep=>ep.id))
  for(const episode of studyAlongEpisodes){
    const detail=json('study-along',episode.id)
    assert.equal(detail.id,episode.id)
    assert.equal(detail.title,episode.title)
    assert.equal(detail.token,episodeToken(episode))
    assert.equal(detail.summary,episode.summary)
    for(const [actual,expected] of [[detail.episode_source,episode.episodeSource],[detail.roundtable_source,episode.roundtableSource]]){
      if(!expected){assert.equal(actual,null);continue}
      assert.equal(actual.id,expected)
      assert.equal(actual.url,studyAlongSources[expected].url)
    }
    assert.equal(detail.cards.length,episode.cards.length)
    for(const [index,card] of detail.cards.entries()){
      const original=episode.cards[index]
      assert.equal(card.type,original.type)
      assert.equal(card.relation,studyAlongRelationLabels[original.type])
      assert.equal(card.confidence,original.confidence)
      assert.equal(card.question,original.question)

      assert.deepEqual(card.references.map(({selected_range,available,missing_ids,reader_reference,...ref})=>ref),original.references)
      for(const [refIndex,ref] of card.references.entries()){
        const resolution=resolveStudyAlongReference(db,original.references[refIndex],detail.edition)
        assert.equal(ref.available,resolution.available)
        const mapped=referenceForEdition(original.references[refIndex],detail.edition)
        assert.deepEqual(ref.selected_range,mapped?{label:mapped.label,startId:mapped.startId,endId:mapped.endId}:null)
        assert.deepEqual(ref.missing_ids,resolution.missingIds)
        assert.equal(Boolean(ref.reader_reference),resolution.available)
      }
      assert.deepEqual(card.sources.map(source=>source.url),original.sourceIds.map(id=>studyAlongSources[id].url))
      assert.ok(card.confidence_label)
    }
    assert.match(detail.notice,/not verified scene-by-scene/)
  }
})

test('Study Along command rejects unsupported selectors and remains safe in pipes',()=>{
  const plain=command('study-along','S1E1')
  assert.equal(plain.status,0,plain.stderr)
  assert.match(plain.stdout,/Study question:/)
  assert.match(plain.stdout,/Episode source:/)
  assert.match(plain.stdout,/Discussion source:/)
  assert.match(plain.stdout,/Official episode-related/)
  assert.match(plain.stdout,/Contextual study aid/)
  assert.ok(!/[\x00-\x09\x0b-\x1f\x7f-\x9f\u202e]/.test(plain.stdout))
  for(const invalid of ['S99E1','list S0','list S7','list SPECIALS extra','prayers extra','prayer __proto__','prayer prayer-not-found','SPECIAL-0','S1E0','S1E9','S1E01','../src','S1E1 extra','S1E1\x1b','S1E1\n','a'.repeat(513)]){
    const result=command('study-along',invalid)
    assert.notEqual(result.status,0)
    assert.equal(result.stdout,'')
    assert.ok(result.stderr)
  }
  assert.equal(json('study-along','8').id,'chosen-s1e8')
  assert.equal(json('study-along','s3e2').id,'chosen-s3e2')
  assert.equal(json('study-along','SPECIAL-2').season,0)
  assert.match(command('--help').stdout,/study-along list/)
})

test('Study Along selected-edition reader references preserve the exact passage IDs',async()=>{
  const {studyAlongEpisodes,resolveStudyAlongReference}=await import('../src/studyAlongCatalog.js')
  const {studyAlong}=await import('../cli/studyAlong.mjs')
  for(const edition of ['drc','vul','cpdv','kjv','web']){
    const reader=createReader(edition)
    for(const episode of studyAlongEpisodes){
      const detail=await studyAlong(episode.id,edition)
      assert.equal(detail.edition,edition)
      for(const card of detail.cards)for(const reference of card.references){
        const resolution=resolveStudyAlongReference(db,reference,edition)
        if(!resolution.available){
          assert.equal(reference.reader_reference,null)
          continue
        }
        const answer=await reader.execute('read',reference.reader_reference)
        assert.deepEqual(answer.rows.map(row=>row.id),resolution.rows.map(row=>row.id),
          edition+' '+reference.label+' '+reference.reader_reference)
      }
    }
  }
  const selection=json('--edition','kjv','study-along','S1E8')
  assert.equal(selection.edition,'kjv')
})

test('Prayer glossary shows evidence, witness, source limits and exact edition passages',async()=>{
  const {prayerGlossary,prayerGlossaryEvidenceLabels,studyAlongSources,resolveStudyAlongReference}=await import('../src/studyAlongCatalog.js')
  const {studyAlong}=await import('../cli/studyAlong.mjs')
  const list=json('study-along','prayers')
  assert.equal(list.kind,'study-along-prayers')
  assert.deepEqual(list.prayers.map(p=>p.id),prayerGlossary.map(p=>p.id))
  for(const edition of ['drc','vul','cpdv','kjv','web']){
    const reader=createReader(edition)
    for(const prayer of prayerGlossary){
      const entry=await studyAlong('prayer '+prayer.id,edition)
      assert.equal(entry.evidence_label,prayerGlossaryEvidenceLabels[prayer.evidence])
      assert.equal(entry.witness_date,prayer.witnessDate)
      assert.equal(entry.source_limit,prayer.sourceLimit)
      assert.equal(entry.scene_evidence,'unverified')
      assert.deepEqual(entry.sources.map(s=>s.url),prayer.sourceIds.map(id=>studyAlongSources[id].url))
      for(const [i,ref] of entry.references.entries()){
        const expected=resolveStudyAlongReference(db,prayer.references[i],edition)
        assert.equal(ref.available,expected.available)
        if(!ref.available){assert.equal(ref.reader_reference,null);continue}
        assert.deepEqual((await reader.execute('read',ref.reader_reference)).rows.map(r=>r.id),expected.rows.map(r=>r.id))
      }
    }
  }
  const plain=command('--edition','kjv','study-along','prayer','prayer-hanukkah')
  assert.equal(plain.status,0,plain.stderr)
  assert.match(plain.stdout,/Not fully available in kjv/)
  assert.match(plain.stdout,/Source limits:/)
  assert.match(plain.stdout,/Witness:/)
  assert.match(command('study-along','prayer','prayer-shema').stdout,/Shema/)
})
