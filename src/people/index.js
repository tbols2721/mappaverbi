import galilee from './galilee.js'
import twelve from './twelve.js'
import witnesses from './witnesses.js'
import { barnabas, records } from './mission.js'

export const groups=[
  ['The original Twelve',[...galilee,...twelve.slice(0,5)]],
  ['Matthias and the wider mission',[...twelve.slice(5),barnabas]],
  ['Women of the Gospels and Acts',witnesses]
]
export const people=groups.flatMap(([,entries])=>entries)
export const profiles=new Map(people.map(person=>[person.id,person]))
export const views={life:'Life',history:'History',map:'Map',scripture:'Scripture',sources:'Sources'}
export const saintProfiles={peter:'peter',paul:'paul',mary:'mary',mag:'magdalene'}
export function profileHash(hash) {
  const [section,person,view]=hash.slice(1).split('/')
  if(section!=='apostles'||(person&&!profiles.has(person)))return null
  return {name:'apostles',person:person||'peter',view:Object.hasOwn(views,view)?view:'life'}
}
export function profilePath({person='peter',view='life'}){
  return '#apostles/'+person+(view==='life'?'':'/'+view)
}
export function contextFor(id){
  const keys={
    peter:['galilee','rome'], paul:['corinth','rome'], barnabas:['corinth','pliny'],
    lydia:['corinth','pliny'], john:['galilee','pliny'], philip:['galilee','pliny'],
    bethany:['pilate','galilee'], martha:['pilate','pliny'], magdalene:['pilate','galilee'],
    judas:['pilate','galilee'], matthias:['pilate','pliny'], thomas:['pilate','pliny']
  }
  return (keys[id]||['galilee','pilate']).map(k=>records.find(r=>r.id===k))
}
