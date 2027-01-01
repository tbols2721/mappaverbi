import assert from 'node:assert/strict'
import {test} from 'node:test'
import {loadCorpus} from '../cli/reader.mjs'
import {versions} from '../src/scripture.js'
import {bethlehemCandidateSurfaces,bethlehemCoverage,placeReferenceCatalog,placeReferencesFor} from '../src/placeReferences.js'
import dictionary from '../src/dictionaryData.json' with {type:'json'}

const db=loadCorpus(),editions=Object.keys(versions),catalog=placeReferenceCatalog.Bethlehem
const byRole=(result,role,id)=>result.groups[role].find(r=>r.verseId===id)
test('complete checked vocabulary audit: every candidate in each bundled edition is separately classified',()=>{
  const coverage=bethlehemCoverage(db)
  assert.deepEqual(Object.values(coverage).map(item=>item.candidates),[59,61,58,59,57])
  assert.equal(catalog.records.length,61)
  assert.equal(catalog.records.reduce((sum,record)=>sum+Object.keys(record.occurrences).length,0),294)
  for(const [edition,item] of Object.entries(coverage)){
    assert.equal(item.reviewed,item.candidates);assert.deepEqual(item.unreviewed,[]);assert.deepEqual(item.missing,[])
    const entries=catalog.records.flatMap(record=>record.occurrences[edition]?[record.occurrences[edition]]:[])
    assert.equal(new Set(entries.map(r=>r.verseId)).size,entries.length)
    for(const entry of entries)assert.deepEqual(bethlehemCandidateSurfaces(db.get(entry.verseId)[edition]),entry.surfaces)
  }
})
test('edition-native exact IDs and labels; no generic identity inference or edition fallback',()=>{
  for(const edition of editions){
    const result=placeReferencesFor(db,'Bethlehem',edition)
    assert.equal(result.counts.named,37);assert.equal(result.counts.people,['kjv','web'].includes(edition)?11:12)
    assert.equal(result.counts.alias,2);assert.equal(result.counts.other,1);assert.equal(result.counts.uncertain,3)
    for(const group of Object.values(result.groups))for(const entry of group){assert.equal(entry.edition,edition);assert.ok(db.get(entry.verseId)[edition]);assert.ok(entry.label&&entry.surfaces.length)}
    for(const id of ['Gen.35.19','Ruth.1.1','1Sam.16.4','Mic.5.2','Matt.2.1','Luke.2.4','John.7.42'])assert.ok(byRole(result,'named',id))
    assert.ok(byRole(result,'other','Josh.19.15'));assert.equal(byRole(result,'named','Josh.19.15'),undefined)
    for(const id of ['Judg.12.8','Judg.12.10','1Chr.2.24'])assert.ok(byRole(result,'uncertain',id))
    assert.ok(byRole(result,'variant','1Chr.4.22'));assert.equal(byRole(result,'named','1Chr.4.22'),undefined)
    assert.ok(byRole(result,'alias',['kjv','web'].includes(edition)?'Ps.132.6':'Ps.131.6'))
    assert.equal(byRole(result,'named','Luke.2.5'),undefined);assert.equal(result.featured.startId,'Luke.2.4');assert.equal(result.featured.endId,'Luke.2.7');assert.equal(result.featured.label,'Luke 2:4–7')
    assert.equal(result.context.length,6);assert.equal(result.missingContext,0)
    assert.equal(result.gaps.length,['kjv','web'].includes(edition)?1:0)
    if(result.gaps.length){assert.equal(result.gaps[0].id,'1Chr.20.5');assert.equal(byRole(result,'people','1Chr.20.5'),undefined)}
    else assert.ok(byRole(result,'people','1Chr.20.5'))
  }
  assert.equal(byRole(placeReferencesFor(db,'Bethlehem','drc'),'named','1Sam.16.4').label,'1 Kings (1 Samuel) 16:4')
  assert.equal(byRole(placeReferencesFor(db,'Bethlehem','vul'),'named','1Sam.16.4').label,'1 Regum (1 Samuel) 16:4')
  assert.equal(byRole(placeReferencesFor(db,'Bethlehem','kjv'),'named','1Sam.16.4').label,'1 Samuel 16:4')
  for(const input of ['Jerusalem','Bethlehem of Zebulun','__proto__','Ephrathah'])assert.equal(placeReferencesFor(db,input,'drc').status,'not-audited')
  assert.equal(placeReferencesFor(db,'Bethlehem','__proto__').status,'not-audited')
})
test('runtime fail-closed on changed corpus occurrence and unavailable contextual text',()=>{
  const row=db.get('Gen.35.19'),prior=row.drc
  try{row.drc='Changed synthetic fixture';const result=placeReferencesFor(db,'Bethlehem','drc');assert.equal(byRole(result,'named',row.id),undefined);assert.ok(result.gaps.find(g=>g.id===row.id))}finally{row.drc=prior}
  const next=db.get('Luke.2.6'),v=next.drc
  try{next.drc=null;const result=placeReferencesFor(db,'Bethlehem','drc');assert.equal(result.featured,null);assert.equal(result.missingContext,1)}finally{next.drc=v}
})
test('existing dictionary identities are distinct; citations are safe explicit HTTPS links',()=>{
  const a=dictionary.entries.find(e=>e.id===catalog.dictionaryId),b=dictionary.entries.find(e=>e.id===catalog.otherDictionaryId)
  assert.equal(a.name,'Bethlehem');assert.equal(b.name,'Bethlehem');assert.notEqual(a.sourceKey,b.sourceKey);assert.equal(b.sourceKey,'Bethlehem@Jos.19.15')
  for(const source of catalog.sources){const url=new URL(source.url);assert.equal(url.protocol,'https:');assert.equal(url.username,'');assert.equal(url.password,'');assert.ok(source.label&&source.note)}
})
