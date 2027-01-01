import {historicalEvidenceCards, historicalEvidenceCategories, historicalEvidenceSources} from './historicalEvidenceData.js'

export const historicalEvidenceById=id=>typeof id==='string'&&id.length<=80?historicalEvidenceCards.find(card=>card.id===id):undefined

// One bounded, offline search contract for browser and terminal; only literal
// text comparison, never dynamic regex, external requests or HTML.
export function findHistoricalEvidence(category='all',query=''){
  if(typeof category!=='string'||(category!=='all'&&!Object.hasOwn(historicalEvidenceCategories,category)))return []
  if(typeof query!=='string'||query.length>120)return []
  const words=query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  return historicalEvidenceCards.filter(card=>{
    if(category!=='all'&&card.category!==category)return false
    const index=[card.id,card.title,card.date,card.evidenceClass,historicalEvidenceCategories[card.category],card.establishes,
      card.limitations,...card.references,...card.atlasPlaces,...card.sourceIds.map(id=>historicalEvidenceSources[id].label)].join(' ').toLowerCase()
    return words.every(word=>index.includes(word))
  })
}
export const evidenceClassLabel=value=>value.replaceAll('-',' ')
