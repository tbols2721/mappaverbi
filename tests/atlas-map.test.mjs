import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {mapFrame,projection,zoomAt,panBy,distanceScale,MAP_BOUNDS,intersects} from '../src/atlasMap.js'
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`)
test('projection, anchor zoom, keyboard/drag pan and approximate scale',()=>{
  const frame=mapFrame([[35.23,31.78],[35.26,31.77]],393,374),view={zoom:1,x:frame.x,y:frame.y}
  const p=projection(frame,view,393,374)
  const xy=p.project([35.23,31.78]),back=p.invert(xy)
  close(back[0],35.23);close(back[1],31.78)
  const next=zoomAt(frame,view,393,374,xy,2)
  const z=projection(frame,next,393,374).project(back)
  close(z[0],xy[0]);close(z[1],xy[1])
  const moved=projection(frame,panBy(frame,next,40,-10),393,374).project(back)
  close(moved[0],xy[0]+40);close(moved[1],xy[1]-10)
  assert.equal(zoomAt(frame,next,393,374,xy,1e6).zoom,32)
  const scale=distanceScale(393,p.sy);assert.ok(scale.km>0&&scale.pixels<=95)
  assert.equal(intersects([0,0,1,1],MAP_BOUNDS),false)
})
test('all bundled physical geography has audited checksums, bounds and size',()=>{
  const root=new URL('../public/maps/',import.meta.url)
  const provenance=JSON.parse(readFileSync(new URL('provenance.json',root)))
  let total=0
  for(const [name,{bytes,sha256}] of Object.entries(provenance.generated)){
    const content=readFileSync(new URL(name,root));assert.equal(content.length,bytes)
    assert.equal(createHash('sha256').update(content).digest('hex'),sha256);total+=bytes
  }
  assert.ok(total<3_000_000,'Keep initial offline assets bounded')
  assert.equal(provenance.localRelief.length,2)
  for(const tile of provenance.localRelief)assert.ok(intersects(tile.bounds,MAP_BOUNDS))
  for(const level of [10,50]){
    const map=JSON.parse(readFileSync(new URL('physical-'+level+'.json',root)))
    assert.deepEqual(map.bounds,MAP_BOUNDS)
    assert.ok(map.land.length>30&&map.lakes.length>20&&map.rivers.length>20)
    assert.ok(map.waterLabels.some(([label])=>label==='Mediterranean Sea'))
    for(const [box,rings] of [...map.land,...map.lakes]){assert.ok(intersects(box,MAP_BOUNDS));for(const ring of rings){assert.ok(ring.length>=4);assert.deepEqual(ring[0],ring.at(-1));assert.ok(ring.every(p=>p.every(Number.isFinite)))}}
  }
  const detail=JSON.parse(readFileSync(new URL('physical-10.json',root)))
  assert.ok(detail.rivers.some(([,name])=>name==='Jordan'))
  assert.ok(detail.rivers.some(([,name])=>name==='Nile'))
})

import {boundedJson,validatePhysicalMap,validateReliefHeader,localTerrainBounds} from '../src/atlasAssets.js'
test('bounded map loader rejects corrupt and oversized input before renderer',async()=>{
  const polygon=[[0,0,1,1],[[[0,0],[1,0],[0,1],[0,0]]]]
  const empty={bounds:MAP_BOUNDS,scale:10,land:[polygon],lakes:[polygon],rivers:[[[0,0,1,1],'River',1,[[0,0],[1,1]]]],waterLabels:[['water',1,[[0,0]]]]}
  assert.equal(validatePhysicalMap(empty,10),empty)
  for(const fault of [
    {...empty,land:null},
    {...empty,land:Array.from({length:1001},()=>[])},
    {...empty,land:[[[0,0,1,1],[[[0,0],[1,0],[0,1],[1000,0]]]]]},
    {...empty,rivers:[[[0,0,1,1],'\u0000',1,[[0,0],[1,1]]]]},
    {...empty,bounds:[0,0,0,0]},
    {...empty,waterLabels:[['water',2,[[0,Infinity]]]]}
  ])assert.throws(()=>validatePhysicalMap(fault,10))
  // Exact artifacts pass the same runtime validator.
  for(const level of [10,50]){
    const raw=JSON.parse(readFileSync(new URL('../public/maps/physical-'+level+'.json',import.meta.url)))
    assert.equal(validatePhysicalMap(raw,level),raw)
  }
  await assert.rejects(boundedJson(new Response('"oversized"',{headers:{'content-length':'11'}}),4))
  const chunks=new ReadableStream({start(controller){controller.enqueue(new Uint8Array(9));controller.close()}})
  await assert.rejects(boundedJson(new Response(chunks),8))
  await assert.rejects(boundedJson(new Response(new Uint8Array([255])),8))
  assert.deepEqual(await boundedJson(new Response('{"ok":1}'),32),{ok:1})
})
test('bounded relief headers and local tile bounds match audited source manifest',()=>{
  const manifest=JSON.parse(readFileSync(new URL('../public/maps/provenance.json',import.meta.url)))
  assert.deepEqual(localTerrainBounds,manifest.localRelief)
  for(const name of ['relief.webp','jerusalem-relief.webp','galilee-relief.webp']){
    const bytes=readFileSync(new URL('../public/maps/'+name,import.meta.url))
    assert.equal(validateReliefHeader(bytes,name),bytes)
    const corrupted=Uint8Array.from(bytes);corrupted[24]=255;corrupted[26]=255
    assert.throws(()=>validateReliefHeader(corrupted,name))
  }
  assert.throws(()=>validateReliefHeader(new Uint8Array(40),'../../unsafe.webp'))
})
