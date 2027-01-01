import {validDictionaryId} from './dictionary.js'

// A corrupt or stale span must not remove, replace or reorder original text.
export function exactParts(text,spans){
  if(typeof text!=='string'||!Array.isArray(spans)||spans.length>512)return null
  const parts=[]
  let cursor=0
  for(const hit of spans){
    if(!hit||!validDictionaryId(hit.entityId)||!['person','place'].includes(hit.kind)||
      !hit.entityId.startsWith(hit.kind+'-')||typeof hit.title!=='string'||typeof hit.description!=='string'||
      !Number.isInteger(hit.start)||!Number.isInteger(hit.end)||hit.start<cursor||
      hit.end<=hit.start||hit.end>text.length||text.slice(hit.start,hit.end)!==hit.surface)return null
    if(hit.start>cursor)parts.push({text:text.slice(cursor,hit.start)})
    parts.push({text:hit.surface,hit})
    cursor=hit.end
  }
  if(cursor<text.length)parts.push({text:text.slice(cursor)})
  return parts
}
