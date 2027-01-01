import test from 'node:test'
import assert from 'node:assert/strict'
import {roadData,roadBounds,roadCounts,historicalRoads,ancientPlaces,modernPlaces,validateRoadAtlas,formatRoadDate,formatRoadUncertainty,referencePlaceForRoadPlace} from '../src/roadAtlas.js'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
test('exact licensed source subset, chronology and separated geometric certainty',()=>{
 assert.equal(createHash('sha256').update(readFileSync('src/roadAtlasData.json')).digest('hex'),'cefaaacc0022ff1ad9ee10a810f42ff16ac6e6e8217ecb92d69b2fdd65f3e85c')
 assert.deepEqual(roadBounds,[34.2,30.8,36.8,33.7]);assert.equal(roadData.historical.length,445);assert.equal(roadData.modern.length,399)
 assert.deepEqual(roadCounts,{'first-dated':13,undated:207,'other-dated':225})
 assert.equal(historicalRoads('focus').length,220);assert.equal(historicalRoads('first').length,13);assert.equal(historicalRoads('all').length,445)
 const first=roadData.historical.find(r=>r.id===6806);assert.equal(first.name,'Caesarea Maritima-Legio');assert.equal(first.period,'Vespasian (69-70 CE)');assert.deepEqual(first.dates,[70,1,0,0]);assert.equal(first.chronology,'first-dated')
 const later=roadData.historical.find(r=>r.id===1182);assert.equal(later.period,'Hadrian (130 CE)');assert.equal(later.certainty,'Certain');assert.equal(later.chronology,'other-dated');assert.ok(!historicalRoads('focus').includes(later))
 for(const r of roadData.historical)assert.ok(r.author&&r.bibliography&&r.lines.length&&r.type!=='Sea Lane')
 assert.ok(!roadData.historical.some(r=>[22245,22246,22361,22423].includes(r.id)))
 assert.equal(formatRoadDate(0),'Unknown');assert.equal(formatRoadDate(9999),'Unknown');assert.equal(formatRoadDate(-330),'330 BCE');assert.equal(formatRoadUncertainty(0),'0 (source field; meaning not established)');assert.equal(formatRoadUncertainty(9999),'9999 (unknown sentinel)');assert.equal(formatRoadUncertainty(null),'Not supplied');assert.equal(formatRoadUncertainty(1),'1 year');assert.equal(formatRoadUncertainty(50),'50 years')
})
test('modern city points are distinct records from dated ancient gazetteer locations',()=>{
 assert.equal(ancientPlaces.length,15);assert.equal(modernPlaces.length,24)
 const a=ancientPlaces.find(p=>p.id==='ancient-687928'),m=modernPlaces.find(p=>p.name==='Jerusalem')
 assert.equal(a.name,m.name);assert.notDeepEqual(a.point,m.point);assert.notEqual(a.id,m.id)
 const bethlehem=ancientPlaces.find(p=>p.id==='ancient-687856');assert.equal(bethlehem.name,'Bethlehem');assert.equal(referencePlaceForRoadPlace(bethlehem),'Bethlehem');assert.equal(referencePlaceForRoadPlace({...bethlehem,kind:'modern'}),null);assert.equal(referencePlaceForRoadPlace({id:'modern-687856',sourceId:'687856',kind:'modern',name:'Bethlehem'}),null);assert.equal(referencePlaceForRoadPlace({id:'ancient-0',sourceId:'0',kind:'ancient',name:'Bethlehem'}),null)
 assert.equal(ancientPlaces.find(p=>p.id==='ancient-687915').date,null);assert.equal(ancientPlaces.find(p=>p.id==='ancient-687915').locationId,'tel-hebron')
 assert.equal(new Set([...ancientPlaces,...modernPlaces].map(p=>p.id)).size,39)
})
test('bounded validation rejects corrupted geometry, counts, ID reuse and fabricated labels',()=>{
 assert.equal(validateRoadAtlas(roadData),roadData)
 for(const mutate of [
  d=>d.bounds[0]=0,d=>d.historical[0].lines[0][0][0]=999,d=>d.historical[1].id=d.historical[0].id,
  d=>d.historical[0].certainty='Verified itinerary',d=>d.historical[0].bibliography='',d=>d.modern[0].lines=[],
  d=>d.modernPlaces[0].point=[0,0],d=>d.extraAncient[0].name='\u0000bad',d=>d.historical=Array(801).fill(d.historical[0])
 ]){const d=structuredClone(roadData);mutate(d);assert.throws(()=>validateRoadAtlas(d),/Invalid regional atlas data/)}
})
