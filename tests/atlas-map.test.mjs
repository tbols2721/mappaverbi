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
