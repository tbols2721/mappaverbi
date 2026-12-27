import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {buildIndex,parts,versions} from '../src/scripture.js'
import {coordinates,notesAt,nearestNotes} from '../src/verseStudy.js'
import haydockIndex from '../src/haydockIndex.json' with {type:'json'}
import languageIndex from '../src/languageIndex.json' with {type:'json'}
import {guides} from '../src/verseGuides.js'
const file=path=>JSON.parse(gunzipSync(readFileSync('public/'+path+'.gz')))
const db=buildIndex(Array.from({length:parts},(_,i)=>file('text/'+i)).flat())
const cache={}
const volume=key=>cache[key]??=file('study/'+key)
const library=db.books.map(({code})=>({code,
 heads:volume('challoner-0')[code],hist:volume('haydock-'+haydockIndex[code])[code],
 ling:languageIndex[code]==null?{}:volume('language-'+languageIndex[code])[code]
}))
export {db,library}
export function coverage(lang){
 const totals={verses:0,editorial:0,haydock:0,challoner:0,words:0,any:0,nearby:0,chapter:0}
 for(const row of db.rows)if(row[lang]){
  const point=coordinates(db,row,lang)
  const notes=notesAt(library[row.b],point)
  const entry=guides[point.traditional?.id]
  totals.verses++
  if(entry)totals.editorial++
  if(notes.haydock.length)totals.haydock++
  if(notes.challoner.length)totals.challoner++
  if(notes.phrases.length)totals.words++
  if(entry||notes.haydock.length||notes.challoner.length||notes.phrases.length)totals.any++
  else if(nearestNotes(db,library[row.b],point))totals.nearby++
  else totals.chapter++
 }
 return totals
}
if(process.argv[1]?.endsWith('/coverage.mjs'))console.table(Object.fromEntries(Object.keys(versions).map(k=>[k,coverage(k)])))
