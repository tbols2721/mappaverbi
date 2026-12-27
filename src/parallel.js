import {versions, differences} from './scripture.js'

// Use one base verse for all comparisons. A missing parallel must remain empty.
export function parallelsFor(db,v,edition,highlight=false){
  const preferred=edition==='vul'?'drc':edition
  const rows=[edition,...Object.keys(versions).filter(k=>k!==edition)].map(lang=>({
    lang,verse:lang===edition?v:db.parallel(v,edition,lang)
  }))
  const base=rows.find(r=>r.lang===preferred)?.verse?.[preferred]
  return rows.map(({lang,verse})=>{
    const text=verse?.[lang]
    const tokens=highlight&&base&&lang!=='vul'&&lang!==preferred&&text?differences(base,text)[1]:null
    return {lang,verse,tokens,base:lang===preferred}
  })
}
