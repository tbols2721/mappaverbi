import {churchDocuments} from './churchDocumentIndex.js'
const metadata=new Map(churchDocuments.map(doc=>[doc.id,doc]))
let localTexts
// Local, bundled code/data import starts only when a document reader is opened.
// A missing/corrupt asset must not make unrelated Scripture unavailable.
export async function loadChurchDocument(id){
  if(typeof id!=='string'||!metadata.has(id))throw new Error('Unknown historical document')
  if(!localTexts)localTexts=import('./churchDocuments.js').then(mod=>{
    const docs=mod.churchDocuments
    if(!Array.isArray(docs)||docs.length!==metadata.size)throw new Error('Invalid historical document catalogue')
    const verified=new Map()
    let characters=0
    for(const doc of docs){
      const expected=metadata.get(doc.id)
      if(!expected||verified.has(doc.id)||!Array.isArray(doc.sections)||doc.sections.length!==expected.sections.length)throw new Error('Invalid historical document')
      for(const [i,section] of doc.sections.entries()){
        const meta=expected.sections[i]
        if(section.id!==meta.id||section.title!==meta.title||section.locator!==meta.locator||typeof section.text!=='string'||!section.text.trim()||section.text.length>40_000)throw new Error('Invalid historical section')
        characters+=section.text.length
        if(characters>450_000)throw new Error('Historical catalogue exceeds text limit')
      }
      verified.set(doc.id,doc)
    }
    return verified
  }).catch(error=>{localTexts=undefined;throw error})
  const verified=await localTexts
  return verified.get(id)
}
