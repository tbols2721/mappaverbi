import raw from './roadAtlasData.json' with {type:'json'}
import {romanMapPlaces,romanMapSources} from './atlasRomanData.js'
export const roadBounds=Object.freeze([34.2,30.8,36.8,33.7])
const need=ok=>{if(!ok)throw new Error('Invalid regional atlas data')}
const finite=(v,a,b)=>typeof v==='number'&&Number.isFinite(v)&&v>=a&&v<=b
const point=p=>Array.isArray(p)&&p.length===2&&finite(p[0],roadBounds[0],roadBounds[2])&&finite(p[1],roadBounds[1],roadBounds[3])
const text=(v,limit=350)=>typeof v==='string'&&v.length>0&&v.length<=limit&&!/[\u0000-\u001f\u007f]/.test(v)
const maybe=(v,limit)=>v==null||text(v,limit)
const id=v=>Number.isSafeInteger(v)&&v>=0
const keys=(v,expected)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join('|')===expected.split(' ').sort().join('|')
export function validateRoadAtlas(data){
 need(keys(data,'schema bounds historical modern modernPlaces extraAncient')&&data.schema===1&&Array.isArray(data.bounds)&&data.bounds.length===4&&data.bounds.every((v,i)=>v===roadBounds[i]))
 let vertices=0
 function rows(list,max,check){need(Array.isArray(list)&&list.length>0&&list.length<=max);const seen=new Set();for(const row of list){need(id(row.id)&&!seen.has(row.id));seen.add(row.id);check(row)}}
 function geometry(r){
  need(Array.isArray(r.lines)&&r.lines.length>0&&r.lines.length<=120&&Array.isArray(r.box)&&r.box.length===4&&point(r.box.slice(0,2))&&point(r.box.slice(2)))
  need(r.box[0]<=r.box[2]&&r.box[1]<=r.box[3])
  for(const line of r.lines){need(Array.isArray(line)&&line.length>=2&&line.length<=5000);vertices+=line.length;need(vertices<=50_000)
   for(const p of line)need(point(p)&&p[0]>=r.box[0]&&p[0]<=r.box[2]&&p[1]>=r.box[1]&&p[1]<=r.box[3])
  }
 }
 rows(data.historical,800,r=>{need(keys(r,'id name type certainty chronology dates period author bibliography box lines')&&text(r.name)&&['Main Road','Secondary Road'].includes(r.type)&&['Certain','Conjectured','Hypothetical'].includes(r.certainty)&&['first-dated','undated','other-dated'].includes(r.chronology)&&Array.isArray(r.dates)&&r.dates.length===4&&r.dates.every(x=>x==null||Number.isSafeInteger(x)&&Math.abs(x)<=9999)&&maybe(r.period,200)&&text(r.author,500)&&text(r.bibliography,1000));geometry(r)})
 rows(data.modern,800,r=>{need(keys(r,'id sourceId name type rank box lines')&&id(r.sourceId)&&maybe(r.name,200)&&text(r.type,150)&&Number.isSafeInteger(r.rank)&&r.rank>=0&&r.rank<=15);geometry(r)})
 rows(data.modernPlaces,80,r=>need(keys(r,'id name point')&&text(r.name)&&point(r.point)))
 rows(data.extraAncient,30,r=>need(keys(r,'id name point start end locationId creators accuracy archiveHash')&&text(r.name)&&point(r.point)&&[r.start,r.end].every(x=>x==null||Number.isSafeInteger(x)&&Math.abs(x)<=9999)&&text(r.locationId,100)&&Array.isArray(r.creators)&&r.creators.length>0&&r.creators.length<=8&&r.creators.every(x=>text(x,120))&&finite(r.accuracy,0,10000)&&/^[a-f0-9]{64}$/.test(r.archiveHash)))
 return data
}
export const roadData=validateRoadAtlas(raw)
export const chronologyLabels={'first-dated':'Source date overlaps 1–100 CE','undated':'Date insufficient to place in first century','other-dated':'Other dated start/formalization or end'}
export const historicalRoads=(filter)=>roadData.historical.filter(r=>filter==='all'||(filter==='first'?r.chronology==='first-dated':r.chronology!=='other-dated'))
export const roadCounts=Object.fromEntries(Object.keys(chronologyLabels).map(k=>[k,roadData.historical.filter(r=>r.chronology===k).length]))
export const ancientPlaces=[
 ...romanMapPlaces.filter(p=>point([p.lon,p.lat])).map(p=>({id:'ancient-'+p.pleiadesId,name:p.name,point:[p.lon,p.lat],sourceId:p.pleiadesId,kind:'ancient',date:p.locationPeriod,detail:p.detail,verseIds:p.verseIds,precision:p.coordinateKind,locationId:p.locationId,creators:romanMapSources['roman-pleiades-'+p.pleiadesId]?.creators||[],archiveUrl:romanMapSources['roman-pleiades-'+p.pleiadesId]?.archiveUrl})),
 ...roadData.extraAncient.map(p=>({id:'ancient-'+p.id,name:p.name.split('/')[0],sourceName:p.name,point:p.point,sourceId:String(p.id),kind:'ancient',date:p.start==null||p.end==null?null:[p.start,p.end],detail:'Gazetteer location point independently matched to the pinned Pleiades record. The full source name may include names from later periods.',verseIds:[],precision:'location-point',locationId:p.locationId,creators:p.creators,archiveUrl:'https://github.com/isawnyu/pleiades.datasets/blob/b6a6790f71c45e4a4ef60fce296c506f28f458bf/data/json/'+String(p.id).slice(0,4).split('').join('/')+'/'+p.id+'.json'}))
]
export const modernPlaces=roadData.modernPlaces.map(p=>({id:'modern-'+p.id,name:p.name,point:p.point,sourceId:String(p.id),kind:'modern',detail:'Natural Earth generalized populated-place point, not an address or the matching ancient site.'}))
export const allRoadPlaces=Object.freeze([...ancientPlaces,...modernPlaces])
export function formatRoadDate(value){return !value||value===9999?'Unknown':value<0?(-value)+' BCE':value+' CE'}

export function formatRoadUncertainty(value){
 if(value==null)return 'Not supplied'
 if(value===9999)return '9999 (unknown sentinel)'
 if(value===0)return '0 (source field; meaning not established)'
 return value>0?value+(value===1?' year':' years'):'Source value '+value+' (meaning not established)'
}

// Identity crosswalk only. Neither a matching display name nor a modern
// city point can acquire ancient Scripture references.
export function referencePlaceForRoadPlace(place){return place?.kind==='ancient'&&place.id==='ancient-687856'&&place.sourceId==='687856'?'Bethlehem':null}
