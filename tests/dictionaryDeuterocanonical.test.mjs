import test from 'node:test'
import assert from 'node:assert/strict'
import {loadCorpus} from '../cli/reader.mjs'
import {curatedEntities,curatedReferenceExtensions} from '../src/dictionaryDeuterocanonical.js'
const corpus=loadCorpus()
const all=[...curatedEntities,...curatedReferenceExtensions]
test('Catholic named-entity additions have stable identities, source citations and scoped book coverage',()=>{
  assert.equal(curatedEntities.length,56)
  assert.equal(curatedEntities.filter(x=>x.kind==='person').length,51)
  assert.equal(curatedEntities.filter(x=>x.kind==='place').length,5)
  assert.equal(curatedReferenceExtensions.length,16)
  assert.equal(new Set(all.map(x=>x.id)).size,all.length)
  assert.equal(new Set(curatedEntities.map(x=>x.sourceKey)).size,curatedEntities.length)
  for(const x of curatedEntities){
    assert.ok(x.id.startsWith(x.kind+'-dc-'))
    assert.equal(x.sourceKey,'local-dc:'+x.id)
    assert.ok(x.name&&x.description&&x.anchor.endsWith('(DRC)'))
    assert.ok(x.aliases.length&&x.references.length)
    if(x.kind==='place'){
      assert.ok(['uncertain','unlocated'].includes(x.geography.status))
      assert.ok(x.sources.some(s=>s.id===x.geography.sourceId))
      assert.equal(x.geography.point,undefined)
    }
  }
  for(const x of all){
    assert.ok(x.sources.length>=4)
    assert.ok(x.references.length)
    assert.equal(new Set(x.sources.map(s=>s.id)).size,x.sources.length)
    for(const s of x.sources){
      const u=new URL(s.url)
      assert.equal(u.protocol,'https:')
      assert.equal(u.username,'')
      assert.equal(u.password,'')
      assert.ok(['public domain','link-only'].includes(s.license))
    }
  }
  for(const x of curatedReferenceExtensions)assert.match(x.id,/^(person|place)-step-[0-9a-f]{24}$/)
  const books=new Set(all.flatMap(x=>x.references.map(r=>r.sourceRef.split('.')[0])))
  assert.deepEqual([...books].sort(),['1Macc','2Macc','Bar','Dan','Esth','Jdt','Sir','Tob','Wis'])
})
test('Every selected reference is actual native Catholic edition text, with exact span offsets',()=>{
  let direct=0,context=0
  for(const entity of all)for(const ref of entity.references){
    assert.equal(ref.sourceScheme,'Mappa-DRC')
    assert.ok(ref.sourceLabel)
    assert.deepEqual(Object.keys(ref.editions).sort(),['cpdv','drc','kjv','vul','web'])
    for(const edition of ['kjv','web'])assert.equal(ref.editions[edition],null)
    for(const edition of ['drc','cpdv','vul']){
      const e=ref.editions[edition]
      assert.equal(e.verseId,ref.sourceRef)
      const txt=corpus.get(e.verseId)?.[edition]
      assert.ok(txt,entity.id+' '+edition+' '+e.verseId)
      if(ref.kind==='direct'){
        assert.ok(e.surface)
        assert.equal(e.textLength,txt.length)
        assert.equal(e.end-e.start,e.surface.length)
        assert.equal(txt.slice(e.start,e.end),e.surface)
        assert.equal(txt.indexOf(e.surface),e.start)
        assert.equal(txt.lastIndexOf(e.surface),e.start)
        const before=Array.from(txt.slice(0,e.start)).at(-1)||''
        const after=Array.from(txt.slice(e.end))[0]||''
        assert.ok(!/[\p{L}\p{N}\p{M}]/u.test(before+after),entity.id+' '+edition)
        direct++
      }else{
        assert.equal(ref.kind,'context')
        assert.deepEqual(Object.keys(e),['verseId'])
        context++
      }
    }
  }
  assert.equal(direct,270)
  assert.equal(context,90)
})
test('Homonyms, alternate forms and unnamed/ambiguous identities fail closed',()=>{
  const lookup=id=>curatedEntities.find(x=>x.id===id)
  assert.notEqual(lookup('person-dc-tobit').id,lookup('person-dc-tobias').id)
  assert.notEqual(lookup('person-dc-anna-tobit').id,lookup('person-dc-anna-raguel').id)
  assert.notEqual(lookup('person-dc-eleazar-avaran').id,lookup('person-dc-eleazar-scribe').id)
  assert.notEqual(lookup('person-dc-jason-cyrene').id,lookup('person-dc-jason-high-priest').id)
  assert.equal(lookup('person-dc-ptolemy-dositheus').references[0].kind,'context')
  assert.ok(!curatedEntities.some(x=>x.id==='person-dc-baruch'))
  assert.ok(!all.some(x=>x.id==='person-step-1e88285c0e34771b85178de1'))
  const jamnia=curatedReferenceExtensions.find(x=>x.id==='place-step-d18b0677286df679e978482e')
  assert.ok(jamnia.sources.some(s=>s.id==='tel-yavneh'&&s.license==='link-only'))
  assert.equal(jamnia.references[0].sourceRef,'2Macc.12.40')
})

test('Maccabean diplomacy distinguishes four envoys, exact city forms and the ambiguous Rome occurrence',()=>{
  const envoyIds=['person-dc-eupolemus-envoy','person-dc-jason-eleazar-envoy','person-dc-numenius-antiochus-envoy','person-dc-antipater-jason-envoy']
  const envoys=envoyIds.map(id=>curatedEntities.find(e=>e.id===id))
  assert.ok(envoys.every(e=>e?.kind==='person'&&!e.geography))
  assert.match(envoys[0].description,/Jacob.*Accos/)
  assert.match(envoys[1].description,/does not establish an identity with Antipater/)
  assert.match(envoys[2].description,/does not establish a Seleucid royal identity/)
  const rome=curatedReferenceExtensions.find(e=>e.id==='place-step-df3c546e2b748c610f4f92a3')
  const jerusalem=curatedReferenceExtensions.find(e=>e.id==='place-step-dd9d8721dd5f0fafd19c3ef6')
  assert.equal(rome.references.find(r=>r.sourceRef==='1Macc.14.24').kind,'context')
  assert.equal(rome.references.find(r=>r.sourceRef==='1Macc.14.16').editions.vul.surface,'Romæ')
  assert.ok(jerusalem.references.some(r=>r.sourceRef==='Bar.1.2'))
  assert.ok(jerusalem.references.some(r=>r.sourceRef==='1Macc.8.22'))
  assert.ok(rome.sources.some(s=>s.id==='unesco-rome-context'&&s.license==='link-only'))
  assert.ok(jerusalem.sources.some(s=>s.id==='unesco-jerusalem-context'&&s.license==='link-only'))
  assert.ok(!curatedEntities.some(e=>e.name==='Sparta'||e.name==='Rome'||e.name==='Jerusalem'))
})
