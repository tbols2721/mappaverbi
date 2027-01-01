import assert from 'node:assert/strict'
import {test} from 'node:test'
import {loadCorpus} from '../cli/reader.mjs'
import {versions} from '../src/scripture.js'
import {mappedID} from '../src/numbering.js'
import {loadDictionary,dictionaryEntities,lookupDictionary,dictionaryEntry,annotationsForVerse,validDictionaryId} from '../src/dictionary.js'
import data from '../src/dictionaryData.json' with {type:'json'}
import {reviewedMentions} from '../src/dictionaryManual.js'
import {reviewedMatthewRows} from '../src/dictionaryMatthewMentions.js'
import {curatedEntities,curatedReferenceExtensions} from '../src/dictionaryDeuterocanonical.js'

const db=loadCorpus(), dictionary=await loadDictionary(), editions=Object.keys(versions)
const HAMOR='person-hamor-gen33-19', PERSON='person-shechem-gen33-19', PLACE='place-shechem-gen12-6'
const rawById=new Map(data.entries.map(e=>[e.id,e]))
const allIds=new Set(dictionary.entities.map(e=>e.id))
const allCurated=[...curatedEntities,...curatedReferenceExtensions]
const rawSourceShape=/^(?:LXX\.)?[1-4]?[A-Za-z]{2,8}\.[1-9]\d*\.(?:0|[1-9]\d*)[a-e]?$/
const codeMap=Object.fromEntries(
  'Gen Exo Lev Num Deu Jos Jdg Rut 1Sa 2Sa 1Ki 2Ki 1Ch 2Ch Ezr Neh Est Job Psa Pro Ecc Sng Isa Jer Lam Ezk Dan Hos Jol Amo Oba Jon Mic Nam Hab Zep Hag Zec Mal Mat Mrk Luk Jhn Act Rom 1Co 2Co Gal Eph Php Col 1Th 2Th 1Ti 2Ti Tit Phm Heb Jas 1Pe 2Pe 1Jn 2Jn 3Jn Jud Rev'.split(' ').map((k,i)=>[k,'Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev'.split(' ')[i]]))
const visible=(id,edition)=>dictionary.annotationsForVerse(db,id,edition)
const ids=items=>items.map(x=>x.entityId)
const directSourceId=ref=>{
  const [,book,c,v]=ref.match(/^([1-4]?[A-Za-z]{2,8})\.([1-9]\d*)\.([1-9]\d*)$/)||[]
  return book&&codeMap[book]?codeMap[book]+'.'+c+'.'+v:null
}

test('Pinned factual catalogue covers 66 source books, not an unverified 73; source IDs, rights and data shape are explicit',()=>{
  assert.equal(data.schema,1)
  assert.equal(data.entries.length,4060)
  assert.equal(data.coverage.people,3054)
  assert.equal(data.coverage.places,1006)
  assert.equal(data.coverage.sourceBookCount,66)
  assert.equal(Object.keys(data.coverage.sourceBookReferenceCounts).length,66)
  for(const b of ['Tob','Jdt','Wis','Sir','Bar','1Macc','2Macc'])assert.equal(data.coverage.sourceBookReferenceCounts[b],undefined)
  assert.equal(rawById.size,data.entries.length)
  assert.equal(data.provenance[0].revision,'5de0a47f35f0fc13dfe1430d104e5db8a4285f9c')
  assert.equal(data.provenance[0].sha256,'d595b9163d32a400bb0ef96b27a6de58335a63da840b82531fe9f5e1d16a318c')
  assert.equal(data.provenance[1].revision,'7eb18a5ee62f27b9b93bd6689ea272d76dd23b8f')
  assert.ok(data.provenance.every(s=>s.license==='CC BY 4.0'&&s.sha256.length===64))
  let heading=0
  for(const e of data.entries){
    assert.ok(validDictionaryId(e.id)&&e.sourceKey.includes('@')&&e.name&&['person','place'].includes(e.kind))
    assert.equal(Object.hasOwn(e,'description'),false,'Do not import source AI prose')
    assert.equal(Object.hasOwn(e,'article'),false)
    assert.equal(Object.hasOwn(e,'scriptureText'),false)
    for(const reading of e.readings){
      assert.ok(['direct','context','variant'].includes(reading.kind))
      assert.ok(reading.refs.every(r=>rawSourceShape.test(r)))
      for(const r of reading.refs)if(r.startsWith('LXX.')||/\.0[a-e]?$/.test(r))heading++
      for(const form of reading.forms){
        assert.match(form[0],/^[A-Z][A-Za-z0-9'’ -]{0,79}$/)
        assert.ok(form[1].every(t=>['ESV','NIV','KJV','OTHER'].includes(t)))
      }
    }
  }
  assert.equal(heading,data.coverage.unmappedHeadingOrLXXReferences)
  assert.ok(data.coverage.unresolved.length&&data.coverage.unreferencedEntities.length)
  assert.ok(data.entries.some(e=>e.readings.some(r=>r.refExpansions?.['Num.13.16']==='Num.13.8,16')))
  assert.equal(db.books.length,73)
})

test('Offline lookup ranks exact primary names first, preserves separate homonyms and aliases, and bounds input',async()=>{
  const search=dictionary.lookup('Shechem')
  assert.ok(search.entries.some(e=>e.id===PERSON)&&search.entries.some(e=>e.id===PLACE))
  assert.equal(search.total,4)
  assert.equal(dictionary.lookup('Shechem',{kind:'person'}).total,3)
  assert.equal(dictionary.lookup('Shechem',{kind:'place'}).total,1)
  assert.ok(dictionary.lookup('Hemor').entries.some(e=>e.id===HAMOR))
  assert.equal(dictionary.lookup('Jesus').entries[0].name,'Jesus')
  assert.ok(dictionary.lookup('Mary').entries.filter(e=>e.name==='Mary').length>1)
  assert.ok(dictionary.lookup('Judas').entries.filter(e=>e.name==='Judas').length>1)
  assert.deepEqual(await lookupDictionary('Hamor'),dictionary.lookup('Hamor'))
  assert.equal(await dictionaryEntities(),dictionary.entities)
  assert.equal((await dictionaryEntry(HAMOR)).name,'Hamor')
  assert.equal(dictionary.entry('person-does-not-exist'),undefined)
  assert.equal(dictionary.entry('__proto__'),undefined)
  for(const q of ['constructor','x'.repeat(121),'a\u001b',null])assert.equal(dictionary.lookup(q).total,0)
  assert.equal(dictionary.lookup('',{kind:'__proto__'}).total,0)
  const page=dictionary.lookup('',{kind:'person',limit:3,offset:2})
  assert.equal(page.entries.length,3)
  assert.deepEqual(page.entries,dictionary.lookup('',{kind:'person',limit:5}).entries.slice(2))
  assert.equal(dictionary.lookup('',{limit:10000}).entries.length,100)
  assert.ok(Object.isFrozen(page)&&Object.isFrozen(page.entries)&&Object.isFrozen(page.entries[0].aliases))
})

test('Exact screenshot case across all five editions: Hamor and Shechem are people in Genesis 33:19; city is distinct',async()=>{
  for(const edition of editions){
    const text=db.get('Gen.33.19')[edition], hits=visible('Gen.33.19',edition)
    assert.deepEqual(ids(hits),[HAMOR,PERSON])
    const expected=edition==='drc'||edition==='vul'?['Hemor','Sichem']:['Hamor','Shechem']
    assert.deepEqual(hits.map(x=>x.surface),expected)
    for(const a of hits){
      assert.equal(text.slice(a.start,a.end),a.surface)
      assert.equal(a.mapping,'reviewed-exact-occurrence')
      assert.ok(a.sourceRefs.includes('Gen.33.19'))
    }
    assert.deepEqual(await annotationsForVerse(db,'Gen.33.19',edition),hits)
    const hamor=dictionary.entry(HAMOR,db,edition)
    assert.equal(hamor.references.find(r=>r.sourceRef==='Gen.33.19').status,'verified')
    assert.equal(hamor.references.find(r=>r.sourceRef==='Gen.33.19').verseId,'Gen.33.19')
    assert.equal(hamor.geography,undefined)
    assert.ok(hamor.related.some(x=>x.id===PERSON))
    assert.ok(dictionary.entry(PERSON).related.some(x=>x.id===HAMOR))
    const city=visible('Gen.33.18',edition)
    assert.ok(!city.some(x=>x.entityId===PERSON))
    assert.equal(city.some(x=>x.entityId===PLACE),edition==='kjv'||edition==='web')
    assert.equal(visible('Gen.33.20',edition).length,0)
    assert.equal(visible('Acts.7.16',edition).length,0)
  }
  const place=dictionary.entry(PLACE,db,'kjv')
  assert.ok(place.references.some(r=>r.sourceRef==='Gen.33.18'&&r.available&&r.verseId==='Gen.33.18'))
  assert.ok(!place.references.some(r=>r.sourceRef==='Gen.33.19'))
  assert.equal(place.geography.sourceId,'adf74d4')
  assert.equal(place.geography.modernName,'Tell Balatah')
  assert.equal(place.geography.sharedVerse,'Gen.33.18')
})

test('Drifted verse, repeated names, substring/compound matches and unavailable editions fail closed',()=>{
  function changed(id,edition,text){
    const old=db.get(id)
    return {...db,get:key=>key===id?{...old,[edition]:text}:db.get(key)}
  }
  const drift=changed('Gen.33.19','cpdv','prefix '+db.get('Gen.33.19').cpdv)
  assert.equal(dictionary.annotationsForVerse(drift,'Gen.33.19','cpdv').length,0)
  const repeat=changed('Matt.1.1','kjv','David and David and Abraham')
  assert.ok(!dictionary.annotationsForVerse(repeat,'Matt.1.1','kjv').some(x=>x.surface==='David'))
  const substring=changed('Matt.1.1','kjv','Davidites and Abrahamite')
  assert.equal(dictionary.annotationsForVerse(substring,'Matt.1.1','kjv').length,0)
  const compound=changed('Matt.1.1','kjv','El-David and Abraham')
  assert.ok(!dictionary.annotationsForVerse(compound,'Matt.1.1','kjv').some(x=>x.surface==='David'))
  for(const k of ['kjv','web'])assert.equal(visible('Tob.1.1',k).length,0)
  assert.equal(visible('constructor','drc').length,0)
  assert.equal(visible('Gen.33.19','__proto__').length,0)
  assert.equal(dictionary.annotationsForVerse(null,'Gen.33.19','drc').length,0)
  assert.ok(dictionary.entry(HAMOR).references.every(r=>!r.available))
})

test('All five actual editions: every emitted annotation has exact selected verse text, nonoverlapping offsets and a named source reference',()=>{
  let count=0
  for(const edition of editions)for(const row of db.rows){
    const hits=visible(row.id,edition)
    let previous=0
    for(const hit of hits){
      count++
      assert.ok(allIds.has(hit.entityId),hit.entityId)
      assert.ok(Number.isInteger(hit.start)&&Number.isInteger(hit.end)&&hit.start>=previous&&hit.end>hit.start&&hit.end<=row[edition].length)
      assert.equal(row[edition].slice(hit.start,hit.end),hit.surface)
      previous=hit.end
      const raw=rawById.get(hit.entityId)
      if(hit.mapping==='reviewed-exact-occurrence'){
        assert.ok(reviewedMentions.some(m=>m.verseId===row.id&&m.edition===edition&&m.entityId===hit.entityId&&m.start===hit.start&&m.end===hit.end))
      }else if(hit.mapping==='reviewed-matthew1-exact-occurrence'){
        const checked=reviewedMatthewRows[row.id+'|'+edition]
        assert.equal(checked[0],row[edition])
        assert.ok(checked[1].some(m=>m[0]===hit.entityId&&m[1]===hit.start&&m[2]===hit.end&&m[3]===hit.surface))
      }else if(hit.mapping==='curated-exact-occurrence'){
        assert.ok(allCurated.some(e=>e.id===hit.entityId&&e.references.some(r=>{
          const m=r.editions[edition]
          return r.kind==='direct'&&hit.sourceRefs.includes(r.sourceRef)&&m?.verseId===row.id&&m.start===hit.start&&m.end===hit.end
        })))
      }else{
        assert.equal(hit.mapping,'source-reference-and-unique-surface')
        assert.ok(hit.sourceRefs.length)
        for(const ref of hit.sourceRefs){
          const english=directSourceId(ref)
          assert.ok(english,ref)
          const traditional=['drc','vul','cpdv'].includes(edition)
          assert.equal(traditional?mappedID(english,false):english,row.id,ref+' '+edition)
          assert.ok(raw.readings.some(r=>r.kind==='direct'&&r.refs.includes(ref)&&r.forms.some(([name,tags])=>name===hit.surface&&!tags.includes('OTHER')&&(edition!=='kjv'||!tags.length||tags.includes('KJV')))))
        }
      }
    }
  }
  assert.ok(count>25000,'Substantial actual corpus links across editions')
})

test('Geography requires explicit source crosswalk and conservative open-license point; no person coordinates or invented map pin',()=>{
  let links=0,points=0
  for(const e of dictionary.entities){
    if(!e.geography)continue
    assert.equal(e.kind,'place')
    if(!rawById.has(e.id)){
      assert.ok(['uncertain','unlocated'].includes(e.geography.status))
      assert.equal(e.geography.point,undefined)
      assert.ok(e.sources.some(s=>s.id===e.geography.sourceId&&s.url===e.geography.url))
      continue
    }
    links++
    assert.match(e.geography.sourceId,/^a[0-9a-f]{6}$/)
    assert.ok(e.geography.url.endsWith(e.geography.sourceId)&&e.geography.linkedSourceKey&&e.geography.sharedVerse)
    if(e.geography.point){
      points++
      const [lon,lat]=e.geography.point
      assert.ok(Number.isFinite(lon)&&Number.isFinite(lat)&&Math.abs(lon)<=180&&Math.abs(lat)<=90)
      assert.equal(e.geography.status,'approximate')
      assert.ok(e.geography.score>=900)
      assert.ok(['CC0','CC BY 3.0'].includes(e.geography.coordinateSource.license))
      assert.ok(e.geography.coordinateSource.url.startsWith('https://'))
    }else assert.ok(['uncertain','unlocated'].includes(e.geography.status))
    for(const k of ['geometry','media','image','description'])assert.equal(Object.hasOwn(e.geography,k),false)
  }
  assert.equal(links,data.coverage.geography.linkedPlaces)
  assert.equal(points,data.coverage.geography.approximatePoints)
})

test('Selected Catholic records extend exact existing identities and provide 270 reviewed direct plus 90 contextual edition references',()=>{
  assert.equal(dictionary.entities.length,4116)
  assert.equal(dictionary.coverage.curatedCatholic.entities,56)
  assert.equal(dictionary.coverage.curatedCatholic.existingIdentityExtensions,16)
  assert.equal(dictionary.lookup('Tobit').entries[0].id,'person-dc-tobit')
  assert.ok(dictionary.lookup('Tobias').entries.some(e=>e.id==='person-dc-tobit'))
  assert.ok(dictionary.lookup('Tobias').entries.some(e=>e.id==='person-dc-tobias'))
  assert.ok(!dictionary.entities.some(e=>e.id==='person-dc-baruch'))
  const baruchId='person-step-85e7094b249ef7cf8cd535c3'
  const baruch=dictionary.entry(baruchId,db,'drc',{limit:100})
  assert.ok(baruch.references.some(r=>r.sourceRef==='Jer.32.12'))
  assert.ok(baruch.references.some(r=>r.sourceRef==='Bar.1.1'&&r.available))
  assert.ok(baruch.sources.some(s=>s.id==='step-tipnr')&&baruch.sources.some(s=>s.id==='drc'))
  const jamnia=dictionary.entry('place-step-d18b0677286df679e978482e',db,'cpdv',{limit:100})
  assert.ok(jamnia.aliases.includes('Jamnia')&&jamnia.sources.some(s=>s.id==='tel-yavneh'))
  assert.ok(jamnia.references.some(r=>r.sourceRef==='2Macc.12.40'&&r.status==='verified'))
  let verified=0,context=0
  for(const curated of allCurated)for(const r of curated.references)for(const edition of editions){
    let found
    for(let offset=0;;offset+=100){
      const page=dictionary.entry(curated.id,db,edition,{limit:100,offset})
      found=page.references.find(x=>x.sourceRef===r.sourceRef&&x.sourceScheme===r.sourceScheme)
      if(found||offset+100>=page.referenceTotal)break
    }
    assert.ok(found,curated.id+' '+r.sourceRef)
    if(edition==='kjv'||edition==='web'){
      assert.equal(found.status,'unavailable')
      assert.equal(found.verseId,undefined)
    }else if(r.kind==='direct'){
      assert.equal(found.status,'verified',curated.id+' '+r.sourceRef+' '+edition)
      assert.equal(found.verseId,r.editions[edition].verseId)
      verified++
    }else{
      assert.equal(found.status,'contextual-verified-reference')
      assert.equal(found.surface,undefined)
      context++
    }
  }
  assert.equal(verified,270)
  assert.equal(context,90)
  const tobit=visible('Tob.1.1','cpdv')
  assert.ok(tobit.some(a=>a.entityId==='person-dc-tobit'))
  assert.equal(visible('Tob.1.1','kjv').length,0)
})

test('Native Maccabean spans link distinct envoys and existing cities, never naming an ambiguous father or repeated Rome',()=>{
  for(const e of ['drc','vul','cpdv']){
    const first=visible('1Macc.8.17',e)
    assert.deepEqual(new Set(ids(first)),new Set(['person-dc-eupolemus-envoy','person-dc-jason-eleazar-envoy','place-step-df3c546e2b748c610f4f92a3']))
    const pair=visible('1Macc.12.16',e)
    assert.deepEqual(new Set(ids(pair)),new Set(['person-dc-numenius-antiochus-envoy','person-dc-antipater-jason-envoy']))
    assert.ok(!ids(visible('1Macc.14.24',e)).includes('place-step-df3c546e2b748c610f4f92a3'))
    assert.ok(ids(visible('1Macc.14.24',e)).includes('person-dc-numenius-antiochus-envoy'))
    assert.ok(ids(visible('1Macc.8.22',e)).includes('place-step-dd9d8721dd5f0fafd19c3ef6'))
    assert.ok(!ids(visible('2Macc.4.7',e)).includes('person-dc-jason-eleazar-envoy'))
    assert.ok(!ids(visible('2Macc.2.24',e)).includes('person-dc-jason-eleazar-envoy'))
  }
  for(const e of ['kjv','web']){
    assert.deepEqual(visible('1Macc.8.17',e),[])
    assert.deepEqual(visible('1Macc.12.16',e),[])
  }
  assert.ok(dictionary.lookup('Jason').entries.some(e=>e.id==='person-dc-jason-eleazar-envoy'))
  assert.ok(dictionary.lookup('Jason').entries.some(e=>e.id==='person-dc-jason-cyrene'))
  assert.ok(dictionary.lookup('Jason').entries.some(e=>e.id==='person-dc-jason-high-priest'))
})
