// Reproducible coverage report from the bundled public corpus and dictionary.
// Counts verified emitted links, not a claim of the percentage of all names.
import {loadCorpus} from '../cli/reader.mjs'
import {versions} from '../src/scripture.js'
import {loadDictionary} from '../src/dictionary.js'
const db=loadCorpus(),dictionary=await loadDictionary(),editions=Object.keys(versions)
const books=db.books.map(book=>({book:book.code,editions:Object.fromEntries(editions.map(edition=>{
  let readableVerses=0,annotatedVerses=0,occurrences=0
  const entities=new Set()
  for(const chapter of book.chapters)for(const row of chapter.rows){
    if(!row[edition])continue
    readableVerses++
    const links=dictionary.annotationsForVerse(db,row.id,edition)
    if(links.length)annotatedVerses++
    occurrences+=links.length
    for(const link of links)entities.add(link.entityId)
  }
  return [edition,{readableVerses,annotatedVerses,occurrences,distinctEntities:entities.size}]
}))}))
const status=Object.fromEntries(editions.map(e=>[e,{}]))
for(const edition of editions)for(const entity of dictionary.entities){
  let offset=0
  do{
    const page=dictionary.entry(entity.id,db,edition,{limit:100,offset})
    for(const ref of page.references)status[edition][ref.status]=(status[edition][ref.status]||0)+1
    offset+=page.references.length
    if(!page.references.length||offset>=page.referenceTotal)break
  }while(true)
}
const totals=Object.fromEntries(editions.map(edition=>[edition,{
  readableVerses:books.reduce((n,b)=>n+b.editions[edition].readableVerses,0),
  annotatedVerses:books.reduce((n,b)=>n+b.editions[edition].annotatedVerses,0),
  occurrences:books.reduce((n,b)=>n+b.editions[edition].occurrences,0)
}]))
console.log(JSON.stringify({
  scope:'Counts of named occurrences verified by the current dictionary against the bundled edition text; no complete-entity denominator is established.',
  entities:dictionary.entities.length,sourceCoverage:dictionary.coverage,totals,
  referenceStatuses:Object.fromEntries(editions.map(e=>[e,Object.fromEntries(Object.entries(status[e]).sort(([a],[b])=>a<b?-1:a>b?1:0))])),
  books
},null,2))
