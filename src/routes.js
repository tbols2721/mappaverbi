import { courseById } from './guidedStudies.js'
import { versions } from './scripture.js'
import { profileHash, profilePath } from './people/index.js'
import { churchHash, churchPath } from './church.js'

export function inPage(db,hash){
  const [section,verse,edition,view,span]=hash.slice(1).split('/')
  if(section==='study'&&Object.hasOwn(versions,edition)&&db.get(verse)?.[edition]){
    const [from,to]=/^\d+-\d+$/.test(span||'')?span.split('-').map(Number):[]
    const v=db.get(verse)
    const bounds=from>0&&from<=v.n&&v.n<=to&&from<to&&db.chapters[v.ci].rows[to-1]?.[edition]?{from,to}:{}
    return {name:'study',verse,edition,...bounds,view:['links','fathers','texts','reading','setting','context'].includes(view)?view:'guide'}
  }
  if(section==='learn'){
    if(verse==='chosen')return {name:'studyAlong',episode:/^[1-8]$/.test(edition)?Number(edition):1}
    const p=courseById.get(verse)
    const n=Number(edition)
    if(!p)return {name:'paths'}
    return {name:'paths',course:p.id,step:Number.isInteger(n)&&n>=1&&n<=p.steps.length+1?n-1:0}
  }
  if(section==='rosary')return {name:'rosary'}
  if(section==='bible')return {name:'bible'}
  return profileHash(hash)||churchHash(hash)
}
export function addressFor(stack,id,lang){
  const p=stack.findLast(item=>['apostles','church','study','rosary','paths','studyAlong'].includes(item.name))
  if(p?.name==='studyAlong')return '#learn/chosen/'+(p.episode??1)
  if(p?.name==='paths')return p.course?'#learn/'+p.course+'/'+((p.step??0)+1):'#learn'
  if(p?.name==='apostles')return profilePath(p)
  if(p?.name==='church')return churchPath(p)
  if(p?.name==='study')return '#study/'+(p.verse||id)+'/'+(p.edition||lang)+(p.view&&p.view!=='guide'||p.from?'/'+(p.view||'guide'):'')+(p.from?'/'+p.from+'-'+p.to:'')
  if(p?.name==='rosary')return '#rosary'
  return '#'+id+'/'+lang
}
