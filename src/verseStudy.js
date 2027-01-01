import { compressedAsset } from './mobile.js'
import { catholic, versions, words } from './scripture.js'
import haydockIndex from './haydockIndex.json' with {type:'json'}
import languageIndex from './languageIndex.json' with {type:'json'}

// Five chapters have no summary in the transcribed Challoner edition.
// These original descriptions refer to the speakers in the text.
export const summaries={
 'Job.25':'Bildad speaks for the last time. He points to the heavens and asks how a mortal can stand pure before God. Job answers him in chapter 26.',
 'Lam.2':'The poet surveys ruined Jerusalem, from the sanctuary to the city gates. Grief over the starving children leads to a call to pour out the heart in prayer.',
 'Lam.3':'A sufferer recalls both affliction and the mercy of God. His personal lament becomes a prayer in which the whole community examines its conduct.',
 'Lam.4':'The poet compares the former splendor of Jerusalem with the hunger and shame of the siege. The poem closes by addressing Edom and Zion.',
 'Hab.3':'Habakkuk recalls God’s coming in power. The prophet trembles, then resolves to rejoice in God even if the harvest and herds fail.'
}
export function parseSpan(db,input,edition){
  const m=input.trim().match(/^(.+[:.]\s*\d+)\s*[–—-]\s*(\d+)$/)
  if(!m)return
  const first=db.lookup(m[1]),last=first&&db.chapters[first.ci].rows[Number(m[2])-1]
  if(!first||!last||last.n<=first.n)return
  const lang=[edition,...Object.keys(versions)].find(k=>first[k]&&last[k])
  if(!lang)return
  return {first,last,edition:lang,label:first.ref+'–'+last.n}
}
export function passage(db,row,edition,from,to){
  const chapter=db.chapters[row.ci]
  const range=from>0&&to>from&&row.n>=from&&row.n<=to&&chapter.rows[from-1]?.[edition]&&chapter.rows[to-1]?.[edition]
  const all=chapter.rows.filter(r=>r[edition])
  const center=all.indexOf(row)
  const lines=range?all.filter(r=>r.n>=from&&r.n<=to):all.slice(Math.max(center-2,0),center+3)
  const label=lines[0].ref+(lines.length>1?'–'+lines.at(-1).n:'')
  return {all,lines,label,range:!!range}
}
export function coordinates(db,row,edition){
  const traditional=edition==='vul'&&row.id.startsWith('Sir.29.')?db.parallel(row,edition,'drc'):catholic(edition)?row:db.parallel(row,edition,'drc')
  const modern=catholic(edition)?db.parallel(row,edition,'kjv'):row
  const code=db.books[row.b].code
  return {code,traditional,modern}
}

const cache=new Map()
async function decode(path){
  const response=await fetch(compressedAsset('./study/'+path))
  if(!response.ok)throw Error('Study file unavailable')
  const bytes=new Uint8Array(await response.arrayBuffer())
  if(bytes[0]!==31||bytes[1]!==139)return JSON.parse(new TextDecoder().decode(bytes))
  const data=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
  return new Response(data).json()
}
function volume(path){
  if(!cache.has(path))cache.set(path,decode(path).catch(e=>{cache.delete(path);throw e}))
  return cache.get(path)
}
export const loadWitnesses=()=>volume('patristic')
export async function loadVolume(code){
  const [heads,hist,ling]=await Promise.allSettled([
    volume('challoner-0'),volume('haydock-'+haydockIndex[code]),
    languageIndex[code]!=null?volume('language-'+languageIndex[code]):Promise.resolve({})
  ])
  return {code,heads:heads.value?.[code],hist:hist.value?.[code],ling:ling.value?.[code],failed:[heads,hist,ling].some(x=>x.status==='rejected')}
}
export function notesAt(volume,point){
  const {code,traditional:t,modern:m}=point
  const [historical,challoner]=volume?.heads?.[(t?.c??m?.c)-1]||[]
  const [haydock=[],links=[]]=volume?.hist?.[t?.c+'.'+t?.n]||[]
  const language=volume?.ling?.[m?.c]
  return {
    summary:historical?.replace("raiseth the window's son","raiseth the widow's son")||summaries[code+'.'+t?.c],
    origin:historical?'Douay–Rheims · Chapter summary':'Mappa Verbi · Chapter summary',
    challoner:challoner?.[t?.n]||[],haydock,links,
    phrases:language?.[m?.n]||[],introduction:language?.[0]?.[0]?.[1]
  }
}
export function nearestNotes(db,volume,{traditional:t,modern:m,code}){
  const a=t||m
  if(!a||!volume)return
  const cap=db.chapters[a.ci].rows.length
  for(let d=1;d<=cap;d++)for(const n of [a.n-d,a.n+d]){
    const row=db.chapters[a.ci].rows[n-1]
    if(!row?.[t?'drc':'kjv'])continue
    const point=coordinates(db,row,t?'drc':'kjv'),notes=notesAt(volume,point)
    if(notes.haydock.length||notes.challoner.length||notes.phrases.length)
      return {row,edition:t?'drc':'kjv',point,notes}
  }
}

// A shared word is evidence of wording only. Never infer a doctrinal link from it.
export function commonTerms(left,right){
  const other=new Set(words(right))
  const generic=new Set('which where about would could having should their these there those every other yours shall therefore behold against himself them that because without before among after whilst heard spake thine thing things hath this until under neither called saying spoke again whose being'.split(' '))
  return [...new Set(words(left))].filter(w=>w.length>=5&&!generic.has(w)&&other.has(w)).sort((a,b)=>b.length-a.length).slice(0,4)
}
