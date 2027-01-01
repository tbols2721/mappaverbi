// Combined, source-labelled independent study resources. No remote fetch.
import {studyAlongEpisodes as seasonOne,studyAlongSources as seasonOneSources,
  studyAlongRelationLabels,resolveStudyAlongReference,referenceForEdition} from './studyAlongData.js'
import {sources as sources12,episodes as episodes2,additionalCards} from './studyAlongSeasons12.js'
import {sources as sources34,episodes as episodes34} from './studyAlongSeasons34.js'
import {studyAlongSources56 as sources56,studyAlongEpisodes56 as episodes56} from './studyAlongSeasons56.js'
import {studyAlongSpecialsSources,studyAlongSpecialsEpisodes,studyAlongUpcomingFilms,prayerGlossary,prayerGlossaryEvidenceLabels} from './studyAlongSpecials.js'
export {studyAlongRelationLabels,resolveStudyAlongReference,referenceForEdition,studyAlongUpcomingFilms,prayerGlossary,prayerGlossaryEvidenceLabels}
function combineSources(...maps){
  const result=Object.create(null)
  for(const map of maps)for(const [id,value] of Object.entries(map)){
    if(Object.hasOwn(result,id))throw new Error('Duplicate Study Along source: '+id)
    result[id]=value
  }
  return Object.freeze(result)
}
export const studyAlongSources=combineSources(seasonOneSources,sources12,sources34,sources56,studyAlongSpecialsSources)
export const studyAlongEpisodes=Object.freeze([
  ...seasonOne.map(episode=>({...episode,cards:[...episode.cards,...(additionalCards[episode.id]||[])]})),
  ...episodes2,...episodes34,...episodes56,...studyAlongSpecialsEpisodes
])
export const studyAlongSeasons=Object.freeze([1,2,3,4,5,6,0].map(season=>Object.freeze({
  season,label:season===0?'Christmas specials':'Season '+season,
  episodes:Object.freeze(studyAlongEpisodes.filter(episode=>episode.season===season))
})))
export function episodeToken(episode){
  return episode.season===0?'SPECIAL-'+episode.episode:'S'+episode.season+'E'+episode.episode
}
export function findStudyAlongEpisode(token){
  if(typeof token!=='string'||token.length>80)return null
  const value=token.trim().toUpperCase()
  const legacy=/^[1-8]$/.test(value)?'S1E'+value:value
  return studyAlongEpisodes.find(episode=>episode.id.toUpperCase()===legacy||episodeToken(episode)===legacy)||null
}
