// Explicit mappings for edition-native offsets and split/merged clauses in the
// reviewed Baptist source index. A selected verse is never replaced by the
// first verse in an event when the corresponding row is filtered or missing.
const catholic=new Set(['drc','vul','cpdv'])
const valid=new Set(['drc','vul','cpdv','kjv','web'])
const between=(from,to)=>catholic.has(from)!==catholic.has(to)
export function baptistEditionSelection(row,from,to,available){
  if(!row||!valid.has(from)||!valid.has(to))return {verseId:'',notice:'Choose a verse in this edition.'}
  let id=row.verseId,notice=''
  if(between(from,to)){
    if(row.eventId==='elijah-allusion'&&/^Mark\.9\.(?:10|11|12|13)$/.test(id)){
      id='Mark.9.'+(Number(id.split('.').at(-1))+(catholic.has(from)?1:-1))
      notice='Verse numbering differs between these editions. The corresponding Elijah discussion remains selected.'
    }else if(row.eventId==='death'&&/^Luke\.9\.[78]$/.test(id)){
      // Named resurrection report: modern v7 = Catholic v8 (which includes
      // the following report too). Other clauses overlap but do not align 1:1.
      id=catholic.has(from)?(row.category==='named'?'Luke.9.7':id):'Luke.9.8'
      notice='These editions divide Luke 9:7–8 differently. The overlapping clause is selected, not an exact one-to-one verse.'
    }else if(row.eventId==='return-beyond-jordan'&&/^John\.10\.4[12]$/.test(id)){
      if(catholic.has(from)&&row.category==='named')id='John.10.41'
      notice='These editions divide John 10:41–42 differently. The corresponding or overlapping clause is selected.'
    }
  }
  const next=available.find(r=>r.verseId===id&&r.eventId===row.eventId)
  if(!next)return {verseId:'',notice:'The selected reference has no verified match in this edition and evidence filter. Choose a verse; no substitute opened.'}
  if(next.category!==row.category)notice+=(notice?' ':'')+'The evidence label differs in this edition; review the selected wording.'
  return {verseId:next.verseId,notice}
}
