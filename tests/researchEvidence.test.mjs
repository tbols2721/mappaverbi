import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {createResearchEvidenceIndex} from '../src/researchEvidence.js'

const editions=['drc','vul','cpdv','kjv','web']
// Read actual bundled corpus coordinates independently, without loading app/native
// dependencies. These are synthetic evidence records, not scholarly content.
const books=Array.from({length:19},(_,i)=>JSON.parse(gunzipSync(readFileSync(new URL('../public/text/'+i+'.gz',import.meta.url))))).flat()
const rows=new Map()
for(const [b,book] of books.entries())for(const [c,chapter] of book.chapters.entries())for(const [v,text] of chapter.entries()){
 const id=[book.code,c+1,v+1].join('.')
 rows.set(id,{id,b,i:rows.size,...Object.fromEntries(editions.map((e,n)=>[e,text[n]]))})
}
const db={books,get:id=>rows.get(id)}
const source=(id)=>({id,title:'Synthetic '+id,author:'Fixture author',workDate:'Unknown',edition:'Fixture edition',editionDate:'Unknown',genre:'commentary',tradition:'Fixture only',authority:'No scholarly authority',url:'https://example.invalid/'+id,rights:'Synthetic test only',checked:'2027-01-01'})
const target=(ids,status='exact',chapterIds=[])=>({status,ids,chapterIds,limits:'Synthetic mapping only'})
const scope=(id,book,ids,level='verse-range')=>({id,book,level,nativeScheme:'Fixture scheme',nativeLocator:'Fixture locator',targets:Object.fromEntries(editions.map(e=>[e,target(ids,'exact',level==='chapter'?[...new Set(ids.map(id=>id.slice(0,id.lastIndexOf('.'))))]:[])]))})
const claim=(id,scopeId,status='source-checked',sourceId='source-a')=>({id,scopeId,kind:'tradition-interpretation',statement:'Synthetic claim only.',eventDate:'Not applicable',limits:'This is not a real scholarly claim.',status,checked:'2027-01-01',revision:'r-1',evidence:[{sourceId,locator:'Fixture section 1',role:'direct-commentary',limits:'No evidence of historical proof'}]})
const edge=(id,from,to,relation,kind,status='source-checked')=>({id,from:{kind,id:from},to:{kind,id:to},relation,status,checked:'2027-01-01',basis:[{sourceId:'source-a',locator:'Synthetic relation section'}],limits:'The fixture does not establish an actual relation'})
const fixture=()=>{
 const gen=scope('gen-passage','Gen',['Gen.33.19','Gen.33.20'])
 const john=scope('john-passage','John',['John.3.14','John.3.15'])
 const chap=scope('john-chapter','John',['John.3.14','John.3.15'],'chapter')
 const absent=scope('maccabees','2Macc',['2Macc.1.1'])
 for(const e of ['web','kjv'])absent.targets[e]=target([],'absent')
 // Explicit tested native edition numbering from Genesis end-of-book dossier.
 const end=scope('gen-end','Gen',['Gen.50.24','Gen.50.25'])
 for(const e of ['web','kjv'])end.targets[e]=target(['Gen.50.25','Gen.50.26'])
 return {schema:1,sources:['source-a','source-b','source-c'].map(source),scopes:[gen,john,chap,absent,end],claims:[
  claim('gen-a','gen-passage'),claim('john-a','john-passage'),claim('john-b','john-passage','independently-reviewed','source-b'),
  claim('john-draft','john-passage','draft'),claim('john-withdrawn','john-passage','withdrawn'),
  claim('chapter-a','john-chapter'),claim('macc-a','maccabees'),claim('end-a','gen-end')],links:[
  edge('ref-a','gen-passage','john-passage','related-context','scope'),
  edge('difference-a','john-a','john-b','disagrees-with','claim'),
  edge('difference-draft','john-a','john-draft','disagrees-with','claim'),
  edge('dependency-a','source-b','source-a','documented-source-dependence','source'),
  edge('dependency-b','source-c','source-b','documented-source-dependence','source')
 ]}
}
const invalid=(mutate)=>{const v=fixture();mutate(v);assert.throws(()=>createResearchEvidenceIndex(v,db),/Invalid research evidence/)}
test('the direct claim trace preserves exact source, scope, role, review and cited locator',()=>{
 const v=createResearchEvidenceIndex(fixture(),db)
 const a=v.trace('john-b','web')
 assert.equal(a.status,'independently-reviewed')
 assert.deepEqual(a.target.ids,['John.3.14','John.3.15'])
 assert.equal(a.citations[0].source.id,'source-b')
 assert.equal(a.citations[0].locator,'Fixture section 1')
 assert.equal(a.citations[0].role,'direct-commentary')
 assert.equal(a.citations[0].source.authority,'No scholarly authority')
 assert.equal(a.relationships[0].id,'difference-a')
 assert.equal(a.scopeRelationships[0].id,'ref-a')
})
test('no related, draft, withdrawn or different-level claim attaches to verse',()=>{
 const v=createResearchEvidenceIndex(fixture(),db)
 assert.deepEqual(v.at('John.3.14','drc').items.map(x=>x.claim.id),['john-a','john-b'])
 assert.deepEqual(v.at('John.3.14','drc','chapter').items.map(x=>x.claim.id),['chapter-a'])
 assert.equal(v.trace('john-draft','drc').status,'not-reviewed')
 assert.equal(v.trace('john-withdrawn','drc').status,'not-reviewed')
 assert.equal(v.at('John.3.16','drc').status,'not-reviewed')
 assert.deepEqual(v.trace('john-a','drc').relationships.map(x=>x.id),['difference-a'])
 assert.equal(v.at('Gen.33.19','drc').total,1)
})
test('source-dependence graph is explicitly one hop, no inferred relation',()=>{
 const v=createResearchEvidenceIndex(fixture(),db)
 assert.deepEqual(v.sourceContext('source-c').relationships.map(x=>x.id),['dependency-b'])
 assert.deepEqual(v.sourceContext('source-a').relationships.map(x=>x.id),['dependency-a'])
 assert.equal(v.sourceContext('other').status,'unavailable')
})
test('explicit edition mappings preserve actual Genesis end shift and missing KJV/WEB books',()=>{
 const v=createResearchEvidenceIndex(fixture(),db)
 assert.deepEqual(v.trace('end-a','drc').target.ids,['Gen.50.24','Gen.50.25'])
 assert.deepEqual(v.trace('end-a','kjv').target.ids,['Gen.50.25','Gen.50.26'])
 assert.equal(v.at('Gen.50.24','kjv').total,0)
 assert.equal(v.at('Gen.50.26','drc').status,'unavailable')
 assert.equal(v.trace('macc-a','kjv').status,'absent')
 assert.equal(v.trace('macc-a','web').status,'absent')
 assert.equal(v.scopeContext('maccabees','web').status,'absent')
 assert.deepEqual(v.scopeContext('maccabees','web').target.ids,[])
 assert.equal(v.at('2Macc.1.1','drc').total,1)
 const f=fixture();f.scopes[1].targets.kjv=target([],'unverified')
 const unresolved=createResearchEvidenceIndex(f,db)
 assert.equal(unresolved.trace('john-a','kjv').status,'unverified')
 assert.equal(unresolved.at('John.3.14','kjv').total,0)
})
test('reject malformed relationship basis and endpoint types, missing evidence and duplicate IDs',()=>{
 invalid(f=>f.links[0].basis=[])
 invalid(f=>f.links[0].from.kind='claim')
 invalid(f=>f.links[0].to.id='missing')
 invalid(f=>f.links[0].to.id=f.links[0].from.id)
 invalid(f=>f.links[0].relation='__proto__')
 invalid(f=>f.links.push(f.links[0]))
 invalid(f=>f.links.push({...f.links[0],id:'duplicate-link'}))
 invalid(f=>f.links[0].basis.push(f.links[0].basis[0]))
 invalid(f=>f.claims[0].evidence=[])
 invalid(f=>f.claims[0].evidence[0].sourceId='missing')
 invalid(f=>f.claims[0].evidence.push(f.claims[0].evidence[0]))
 invalid(f=>f.claims.push(f.claims[0]))
 invalid(f=>f.sources.push(f.sources[0]))
 invalid(f=>f.scopes.push(f.scopes[0]))
})
test('reject false or malformed corpus targets, unknown fields and unsafe URLs',()=>{
 invalid(f=>f.scopes[0].targets.kjv.ids=['Gen.33.20','Gen.33.19'])
 invalid(f=>f.scopes[0].targets.kjv.ids=['Gen.33.19','Gen.33.19'])
 invalid(f=>f.scopes[0].targets.web.ids=['John.3.14'])
 invalid(f=>f.scopes[3].targets.kjv=target(['2Macc.1.1']))
 invalid(f=>f.scopes[0].targets.web=target(['Gen.33.19'],'unverified'))
 invalid(f=>f.scopes[0].targets.web=target([],'exact'))
 invalid(f=>delete f.scopes[0].targets.web)
 invalid(f=>f.sources[0].url='javascript:fixture')
 invalid(f=>f.sources[0].url='https://username:password@example.invalid')
 invalid(f=>f.sources[0].url='https:example.invalid')
 invalid(f=>f.sources[0].url='https:///example.invalid')
 invalid(f=>f.sources[0].url=String.raw`https://\example.invalid`)
 invalid(f=>f.sources[0].url=String.raw`https://example.invalid\path`)
 invalid(f=>f.sources[0].url='https://@example.invalid')
 invalid(f=>f.sources[0].url='https://example.invalid/ space')
 invalid(f=>f.sources[0].checked='2027-02-30')
 invalid(f=>f.claims[0].extra='unknown')
 invalid(f=>f.claims[0].statement='x'.repeat(2401))
})
test('exact chapter membership cannot spill into the next chapter; explicit split may span chapters',()=>{
 // Previous implementation accepted this accidental John 3 -> John 4 attachment.
 invalid(f=>f.scopes[2].targets.drc.ids.push('John.4.1'))
 invalid(f=>{f.scopes[2].targets.drc.ids.push('John.4.1');f.scopes[2].targets.drc.chapterIds.push('John.4')})
 invalid(f=>f.scopes[2].targets.drc.chapterIds=['John.4'])
 invalid(f=>f.scopes[2].targets.drc.chapterIds=['John.3','John.3'])
 invalid(f=>f.scopes[2].targets.drc.chapterIds=[])
 invalid(f=>f.scopes[0].targets.drc.chapterIds=['Gen.33'])
 const f=fixture()
 // Synthetic split: two actual chapter coordinates. No claim of a real John split.
 f.scopes[2].targets.drc=target(['John.3.14','John.4.1'],'split',['John.3','John.4'])
 const v=createResearchEvidenceIndex(f,db)
 assert.equal(v.at('John.4.1','drc','chapter').total,1)
 assert.equal(v.at('John.4.1','web','chapter').total,0)
 assert.deepEqual(v.scopeContext('john-chapter','drc').target.chapterIds,['John.3','John.4'])
 assert.equal(v.scopeContext('john-chapter','web').target.status,'exact')
})
test('bounded pages, stable output and mutation isolation',()=>{
 const input=fixture(), v=createResearchEvidenceIndex(input,db)
 const page=v.at('John.3.14','drc','verse-range',{limit:1,offset:1})
 assert.equal(page.total,2)
 assert.equal(page.items[0].claim.id,'john-b')
 assert.equal(v.at('John.3.14','drc','verse-range',{limit:257}).status,'unavailable')
 assert.equal(v.at('John.3.14','__proto__').status,'unavailable')
 assert.equal(v.at('John.3.14','drc','verse-range',{offset:-1}).status,'unavailable')
 input.sources[1].title='changed'
 input.scopes[1].targets.web.ids[0]='John.3.16'
 assert.equal(v.trace('john-b','web').citations[0].source.title,'Synthetic source-b')
 assert.equal(v.trace('john-b','web').target.ids[0],'John.3.14')
 assert.ok(Object.isFrozen(v.trace('john-b','web').claim.evidence[0]))
 assert.deepEqual(v.at('John.3.14','drc'),v.at('John.3.14','drc'))
})
