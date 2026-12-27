import { versions } from './scripture.js'
import { profileHash, profilePath } from './people/index.js'
import { churchHash, churchPath } from './church.js'

export function inPage(db,hash){
  const [section,verse,edition,view]=hash.slice(1).split('/')
  if(section==='study'&&Object.hasOwn(versions,edition)&&db.get(verse)?.[edition]){
    return {name:'study',verse,edition,view:['links','texts','reading'].includes(view)?view:'setting'}
  }
  if(section==='rosary')return {name:'rosary'}
  if(section==='bible')return {name:'bible'}
  return profileHash(hash)||churchHash(hash)
}
export function addressFor(stack,id,lang){
  const p=stack.findLast(item=>['apostles','church','study','rosary'].includes(item.name))
  if(p?.name==='apostles')return profilePath(p)
  if(p?.name==='church')return churchPath(p)
  if(p?.name==='study')return '#study/'+(p.verse||id)+'/'+(p.edition||lang)+(p.view&&p.view!=='setting'?'/'+p.view:'')
  if(p?.name==='rosary')return '#rosary'
  return '#'+id+'/'+lang
}
