// Bundled geographic data is still an input boundary: corrupt assets must
// degrade to coarse context, never crash the reader or allocate unbounded data.
import {MAP_BOUNDS} from './atlasMap.js'
export const geographicByteLimits={10:2_000_000,50:300_000}
export const localTerrainBounds=Object.freeze([
  Object.freeze({file:'jerusalem-relief.webp',bounds:[35.149861111111115,31.680138888888887,35.33986111111111,31.90013888888889]}),
  Object.freeze({file:'galilee-relief.webp',bounds:[35.149861111111115,32.600138888888885,35.79986111111111,32.990138888888886]})
])
const require=(ok)=>{if(!ok)throw new Error('Invalid bundled map data')}
const array=(v,max,min=0)=>Array.isArray(v)&&v.length>=min&&v.length<=max
const finite=(v,min,max)=>typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max
const coordinate=v=>array(v,2,2)&&finite(v[0],-180,180)&&finite(v[1],-90,90)
const box=v=>array(v,4,4)&&coordinate(v.slice(0,2))&&coordinate(v.slice(2))&&v[0]<=v[2]&&v[1]<=v[3]
const same=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i])
const text=v=>typeof v==='string'&&v.length<=100&&!/[\u0000-\u001f\u007f]/.test(v)
export function validatePhysicalMap(data,level){
  require(data&&typeof data==='object'&&!Array.isArray(data)&&data.scale===level&&box(data.bounds)&&same(data.bounds,MAP_BOUNDS))
  require(Object.keys(data).length===6&&array(data.land,1000,1)&&array(data.lakes,300,1)&&array(data.rivers,500,1)&&array(data.waterLabels,30,1))
  let total=0
  function line(points,minimum,closed=false){
    require(array(points,30_000,minimum));total+=points.length;require(total<=120_000)
    require(points.every(coordinate))
    if(closed)require(same(points[0],points.at(-1)))
  }
  for(const polygon of [...data.land,...data.lakes]){
    require(array(polygon,2,2)&&box(polygon[0])&&array(polygon[1],500,1))
    for(const ring of polygon[1])line(ring,4,true)
  }
  for(const item of data.rivers){
    require(array(item,4,4)&&box(item[0])&&text(item[1])&&Number.isInteger(item[2])&&finite(item[2],0,12))
    line(item[3],2)
  }
  for(const item of data.waterLabels){
    require(array(item,3,3)&&text(item[0])&&Number.isInteger(item[1])&&finite(item[1],0,4)&&array(item[2],81,1))
    line(item[2],1)
  }
  return data
}
export async function boundedAssetBytes(response,max){
  require(response?.ok&&Number.isSafeInteger(max)&&max>0)
  const length=response.headers.get('content-length')
  if(length!==null)require(/^\d+$/.test(length)&&Number(length)<=max)
  require(response.body)
  const reader=response.body.getReader(),parts=[]
  let total=0
  try{
    for(;;){
      const {value,done}=await reader.read()
      if(done)break
      total+=value.byteLength;require(total<=max)
      parts.push(value)
    }
  }catch(error){
    try{await reader.cancel()}catch{}
    throw error
  }finally{reader.releaseLock()}
  require(total>0)
  const bytes=new Uint8Array(total);let offset=0
  for(const part of parts){bytes.set(part,offset);offset+=part.byteLength}
  return bytes
}
export async function boundedJson(response,max){
  return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(await boundedAssetBytes(response,max)))
}
export const reliefLimits=Object.freeze({
  'relief.webp':Object.freeze([250_000,3420,1800]),
  'jerusalem-relief.webp':Object.freeze([80_000,684,792]),
  'galilee-relief.webp':Object.freeze([220_000,2340,1404])
})
export function validateReliefHeader(bytes,name){
  const limits=reliefLimits[name]
  require(Object.hasOwn(reliefLimits,name)&&bytes instanceof Uint8Array&&bytes.length>=30&&bytes.length<=limits[0])
  const marker=(start,text)=>[...text].every((c,i)=>bytes[start+i]===c.charCodeAt(0))
  const data=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength)
  require(marker(0,'RIFF')&&marker(8,'WEBP')&&data.getUint32(4,true)+8===bytes.length)
  let width,height
  if(marker(12,'VP8X')){
    require(data.getUint32(16,true)===10)
    width=1+bytes[24]+256*bytes[25]+65536*bytes[26]
    height=1+bytes[27]+256*bytes[28]+65536*bytes[29]
  }else{
    require(marker(12,'VP8 ')&&bytes[23]===0x9d&&bytes[24]===1&&bytes[25]===0x2a)
    width=data.getUint16(26,true)&0x3fff;height=data.getUint16(28,true)&0x3fff
  }
  require(width===limits[1]&&height===limits[2])
  return bytes
}
