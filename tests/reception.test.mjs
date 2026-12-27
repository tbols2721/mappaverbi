import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {db} from '../scripts/coverage.mjs'
import {guides,additions} from '../src/verseGuides.js'
import {coordinates} from '../src/verseStudy.js'
import {readings,receptionFor} from '../src/reception.js'
import {addressFor,inPage} from '../src/routes.js'
import {versions} from '../src/scripture.js'
const {sections,refs}=JSON.parse(readFileSync('data/patristic.json','utf8'))

test('2,807 original guides have distinct notes and working companion verses',()=>{
 const counts={},texts=new Set()
 for(const [id,guide] of Object.entries(additions)){
   const code=id.split('.')[0]
   counts[code]=(counts[code]||0)+1
   texts.add(guide[0])
   assert.equal(guides[id],guide,id)
   assert.ok(db.get(guide[1]).vul&&db.get(guide[1]).drc,id)
   assert.ok(receptionFor(db.get(id)).reading.length>60,id)
 }
 assert.equal(texts.size,2807)
 assert.deepEqual(counts,{Exod:190,Lev:102,Num:220,Josh:124,Judg:28,'1Sam':19,'2Sam':29,'1Kgs':36,'2Kgs':42,
  '1Chr':255,'2Chr':131,Ezra:11,Neh:35,Sir:629,Jer:49,Ezek:102,'1Macc':531,'2Macc':274})
})
test('all editions lead to a source, author, related council document and both Roman settings',()=>{
 const seen=new Set()
 for(const row of db.rows)for(const edition of Object.keys(versions))if(row[edition]){
  const point=coordinates(db,row,edition)
  const x=receptionFor(point.traditional||row)
  assert.ok(point.traditional||point.modern,row.id)
  if(seen.has(x.key))continue
  seen.add(x.key)
  assert.ok(db.get(x.anchor)?.drc&&x.title&&x.work&&x.canon&&x.decision,x.key)
  assert.ok(x.author.empire&&x.council.empire&&x.council.dates&&x.author.dates,x.key)
  for(const url of [x.url,x.author.sources[0][1],x.council.source[1]])assert.equal(new URL(url).protocol,'https:')
  assert.match(x.council.page,/^38\d\d$/)
 }
 assert.deepEqual(seen,new Set(Object.keys(readings)))
})
test('thematic and documented uses are distinguished, with regional councils labeled separately',()=>{
 const at=id=>receptionFor(db.get(id))
 assert.equal(at('1Macc.1.5').proof,undefined)
 assert.equal(at('1Macc.1.5').work,'City of God IV.4')
 assert.match(at('1Macc.2.62').proof,/Quotation/)
 assert.equal(at('1Macc.2.62').author.id,'cyprian')
 assert.equal(at('1Chr.6.35').author.id,'jerome')
 assert.equal(at('John.11.35').council.id,'chalcedon')
 assert.equal(at('John.11.35').author.id,'leo')
 assert.match(at('Sir.3.33').proof,/3:30/)
 assert.equal(at('2Macc.12.46').council.id,'africa')
 const hash='#study/1Macc.1.5/drc/fathers/1-9'
 const panel=inPage(db,hash)
 assert.equal(panel.view,'fathers')
 assert.equal(addressFor([panel]),hash)
})
test('the offline Scripture concordance resolves its sections without duplicate sections per verse',()=>{
 let total=0
 const volumes=new Set()
 for(const [key,items] of Object.entries(refs)){
  assert.ok(db.get(key),key)
  assert.equal(new Set(items).size,items.length,key)
  for(const i of items){
   assert.ok(sections[i],key)
   total++
  }
 }
 for(const [volume,part,title] of sections){
  volumes.add(volume)
  assert.match(volume,/^(?:anf|npnf[12])\d\d$/)
  assert.match(part,/^[a-z\d._-]+$/i)
  assert.ok(title.length>0&&!/[<>]/.test(title),title)
 }
 assert.equal(volumes.size,37)
 assert.equal(Object.keys(refs).length,18007)
 assert.equal(sections.length,8819)
 assert.equal(total,97999)
 assert.ok(refs['Exod.2.14'].some(i=>sections[i][1]==='ii.ii.iv'))
 assert.ok(refs['John.11.35'].some(i=>sections[i][0].startsWith('npnf1')))
})
