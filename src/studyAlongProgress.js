import {studyAlongEpisodes} from './studyAlongCatalog.js'

// Episode completion is a separate device-local preference, never schema-1 backup data.
export const studyAlongProgressKey = 'mappaverbi:study-along:1'
const validEpisodes = new Set(studyAlongEpisodes.map(episode=>episode.id))
export function validStudyAlongEpisode(value){return typeof value==='string'&&validEpisodes.has(value)}
export function readStudyAlongProgress(storage){
  try {
    const value=JSON.parse((storage??globalThis.localStorage)?.getItem(studyAlongProgressKey)||'[]')
    return Array.isArray(value)?[...new Set(value.filter(validStudyAlongEpisode))]:[]
  } catch {return []}
}
export function writeStudyAlongProgress(value,storage){
  try{(storage??globalThis.localStorage)?.setItem(studyAlongProgressKey,JSON.stringify([...new Set(value.filter(validStudyAlongEpisode))]));return true}catch{return false}
}
