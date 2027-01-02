import { nativePlatform, shareNativeFile } from './mobile.js'
import { courseById } from './guidedStudies.js'
import { initialId, versions } from './scripture.js'
import {validBookPositions} from './bookReading.js'

export const key = 'versevale:1'
export const defaults = {
  schema:1, id:initialId, lang:'drc', theme:'valley', size:1, face:'serif', bookAnimation:'off',
  saved:[], notes:{}, history:[], completed:[], days:[], rosary:null,
  rosaryStone:'lapis', prayerLatin:false, fatima:true, rate:1, continuous:false, practice:{}, studies:{}, paths:{}
}
export const dateKey = (day = new Date()) => [day.getFullYear(),day.getMonth()+1,day.getDate()]
  .map(part => String(part).padStart(2,'0')).join('-')

export function restore(raw, db) {
  const fail = () => { throw new Error('This is not a valid Mappa Verbi backup.') }
  if (typeof raw !== 'string' || raw.length > 4000000) fail()
  const s = JSON.parse(raw)
  const item = (id, lang) => Object.hasOwn(versions,lang) && !!db.get(id)?.[lang]
  if (s?.schema !== 1 || !item(s.id,s.lang)) fail()
  const result = {...defaults, id:s.id, lang:s.lang}
  for (const [k,choices] of Object.entries({
    rosaryStone:['lapis','pearl','garnet'], theme:['paper','night','valley'], size:[.85,1,1.2,1.45], face:['serif','sans'],bookAnimation:['off','slide','turn'],
    continuous:[true,false], rate:[.75,1,1.25], fatima:[true,false], prayerLatin:[true,false]
  })) if (choices.includes(s[k])) result[k] = s[k]
  for (const k of ['saved','history']) {
    if (!Array.isArray(s[k]) || !s[k].every(v => item(v?.id,v?.lang))) fail()
    result[k] = s[k].map(({id,lang}) => ({id,lang}))
  }
  if (!Array.isArray(s.days) || !Array.isArray(s.completed) ||
      !s.days.every(d=>typeof d === 'string' && /^\d{4}-\d\d-\d\d$/.test(d)) ||
      !s.completed.every(i=>Number.isInteger(i) && !!db.chapters[i])) fail()
  result.completed = [...new Set(s.completed)]
  result.days = [...new Set(s.days)]
  const notes = {}, practice = {}, studies = {}
  for (const [k,v] of Object.entries(s.notes || {})) {
    if (!db.get(k) || !item(k,v?.lang) || typeof v.text !== 'string' ||
        v.text.length>12000 || !Number.isSafeInteger(v.at)) fail()
    notes[k] = {lang:v.lang,text:v.text,at:v.at}
  }
  for (const [k,v] of Object.entries(s.practice || {})) {
    if (!db.get(k) || !Number.isInteger(v.level) || v.level < 0 || v.level > 6 ||
        !Number.isSafeInteger(v.due)) fail()
    practice[k] = {level:v.level,due:v.due}
  }
  for (const [k,v] of Object.entries(s.studies || {})) {
    if (!/^[a-z]+-\d{1,3}$/.test(k) || v !== true) fail()
    studies[k] = true
  }
  if (s.rosary && ['Joyful','Luminous','Sorrowful','Glorious'].includes(s.rosary.set) &&
      Number.isInteger(s.rosary.step) && s.rosary.step>=0 && s.rosary.step<85) {
    result.rosary = {set:s.rosary.set,step:s.rosary.step}
  }
  const paths={}
  for(const [id,state] of Object.entries(s.paths||{})){
    const path=courseById.get(id)
    if(!path)continue
    if(!Number.isInteger(state?.step)||state.step<0||state.step>path.steps.length||typeof state.done!=='boolean')fail()
    paths[id]={step:state.step,done:state.done}
  }
  const bookPositions=validBookPositions(db,s.bookPositions)
  if(!bookPositions)fail()
  return {...result,notes,practice,studies,paths,...(s.bookPositions===undefined?{}:{bookPositions})}
}

export async function download(filename, blob) {
  if (nativePlatform()) return shareNativeFile(filename,blob)
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  setTimeout(()=>URL.revokeObjectURL(url),10000)
}
