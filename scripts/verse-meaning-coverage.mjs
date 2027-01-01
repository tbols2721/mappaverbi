// Reproducible, local corpus accounting. The published JSON is a source ledger,
// not a claim that development, review or release has occurred.
import {readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
import {db,library} from './coverage.mjs'
import {guides} from '../src/verseGuides.js'
import {coordinates,notesAt} from '../src/verseStudy.js'
import {meaningEditions,validMeaningStatus,verseMeaningManifest} from '../src/verseMeaningIndex.js'
const columns=['availableVerseRows','legacyEditorialGuide','legacyDirectCommentary','legacyLanguageNote','draft','source-checked','independently-reviewed','published','withdrawn','pendingVisibleGuide']
const statusByRef=new Map()
for(const m of verseMeaningManifest){
 if(!validMeaningStatus(m))throw Error('Invalid review status')
 for(const edition of meaningEditions){
  const id=m.refs[edition]
  if(id===null)continue
  if(!db.get(id)?.[edition]||db.books[db.get(id).b].code!==m.book)throw Error('Invalid explicit edition anchor: '+edition+' '+id)
  const k=edition+':'+id
  if(statusByRef.has(k))throw Error('Duplicate anchor '+k)
  statusByRef.set(k,m.status)
 }
}
function sum(rows,edition){
 const out=Array(columns.length).fill(0)
 for(const row of rows){
  if(!row[edition])continue
  out[0]++
  const point=coordinates(db,row,edition),notes=notesAt(library[row.b],point)
  if(guides[point.traditional?.id])out[1]++
  if(notes.haydock.length||notes.challoner.length)out[2]++
  if(notes.phrases.length)out[3]++
  const status=statusByRef.get(edition+':'+row.id)
  if(status)out[columns.indexOf(status)]++
  if(!['source-checked','independently-reviewed','published'].includes(status))out[out.length-1]++
 }
 return out
}
export function makeVerseMeaningCoverage(){
 const books=db.books.map(book=>{
  const chapters=book.chapters.map(chapter=>[chapter.c,...meaningEditions.map(e=>sum(chapter.rows,e))])
  return {book:book.code,chapterCount:chapters.length,totals:meaningEditions.map((_,i)=>columns.map((_,j)=>chapters.reduce((n,chapter)=>n+chapter[i+1][j],0))),chapters}
 })
 const totalFor=items=>meaningEditions.map((_,i)=>columns.map((_,j)=>items.reduce((n,book)=>n+book.totals[i][j],0)))
 const totals=totalFor(books),nt=books.slice(46)
 const anchors=verseMeaningManifest.map(m=>({...m,witnessSHA256:Object.fromEntries(meaningEditions.map(e=>[e,m.refs[e]===null?null:createHash('sha256').update(db.get(m.refs[e])[e]).digest('hex')]))}))
 return {schemaVersion:1,meaning:'Counts are native selectable edition rows, not universal verse numbers. Legacy categories overlap and are not expanded-guide coverage. Review status counts are exclusive. Pending means no visible source-checked/reviewed/published expanded guide; reviewed and published require separately documented evidence. A zero available count denotes unavailable rows, not editorial omission.',editions:meaningEditions,columns,totals,availableBooks:meaningEditions.map((_,i)=>books.filter(b=>b.totals[i][0]>0).length),availableChapters:meaningEditions.map((_,i)=>books.reduce((n,b)=>n+b.chapters.filter(c=>c[i+1][0]>0).length,0)),newTestamentTotals:totalFor(nt),newTestamentAvailableChapters:meaningEditions.map((_,i)=>nt.reduce((n,b)=>n+b.chapters.filter(c=>c[i+1][0]>0).length,0)),books,anchors}
}
export function renderCoverage(x){
 const {books,anchors,...summary}=x
 return JSON.stringify(summary,null,2).slice(0,-2)+',\n  "books": [\n'+books.map(x=>'    '+JSON.stringify(x)).join(',\n')+'\n  ],\n  "anchors": [\n'+anchors.map(x=>'    '+JSON.stringify(x)).join(',\n')+'\n  ]\n}\n'
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===process.argv[1]){
 const target=new URL('../docs/verse-meaning-coverage.json',import.meta.url),report=makeVerseMeaningCoverage(),rendered=renderCoverage(report)
 const mode=process.argv[2]
 if(mode==='--write')writeFileSync(target,rendered,'utf8')
 else if(mode==='--check'){if(readFileSync(target,'utf8')!==rendered)throw Error('Verse meaning coverage ledger is stale. Rebuild it with --write.')}
 else if(mode!==undefined)throw Error('Expected --write or --check')
 console.table(Object.fromEntries(meaningEditions.map((e,i)=>[e,Object.fromEntries(columns.map((c,j)=>[c,report.totals[i][j]]))])))
 const matthew=report.books.find(x=>x.book==='Matt')
 console.table(Object.fromEntries(meaningEditions.map((e,i)=>[e,Object.fromEntries(columns.map((c,j)=>[c,matthew.totals[i][j]]))])))
}
