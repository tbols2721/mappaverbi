import {versions} from './scripture.js'
import {bethlehemRecords} from './placeReferencesData.js'

// Candidate vocabulary is an explicit audit boundary, not a global place
// linker. Every occurrence below has a separately reviewed identity and role.
const tokenPattern=/[\p{L}\p{M}]+(?:[-‐‑][\p{L}\p{M}]+)*/gu
const candidate=/^(?:bethlehem(?:judah|it(?:e|es|em|ae|a|as|is)?)?|bethleem\w*|ephrat(?:h)?(?:a|ah|am|ae|aeus|aei|ite|ites)?|calebephratah|lahem|lehem|jashubilehem)$/
const normalize=text=>text.toLowerCase().replace(/æ/g,'ae').normalize('NFKD').replace(/[^\p{L}]/gu,'')
export function bethlehemCandidateSurfaces(text){return typeof text==='string'?(text.match(tokenPattern)||[]).filter(token=>candidate.test(normalize(token))):[]}
const deepFreeze=value=>{if(value&&typeof value==='object'&&!Object.isFrozen(value)){for(const child of Object.values(value))deepFreeze(child);Object.freeze(value)}return value}
const allEditions=Object.keys(versions)
const roleLabels={named:'Named place',people:'Named origin or genealogy',alias:'Alias / regional context',variant:'Translation variant',other:'Different place',uncertain:'Unassigned identity',excluded:'Excluded name'}
const range=(start,end,title,detail)=>({start,end,title,detail})
export const placeReferenceCatalog=deepFreeze({Bethlehem:{
  label:'Bethlehem of Judah / Judea',aliases:['Bethlehem of Judah','Bethlehem of Judea','Ephrath','Ephrata','Ephratah','Ephrathah'],dictionaryId:'place-step-4ef7b2187a7ca6824f4851bb',otherDictionaryId:'place-step-0a4c1a01ff87fccf2f8cbcce',
  records:bethlehemRecords,scope:'All occurrences of the checked Bethlehem, Ephrath and related spelling forms in the five bundled editions were reviewed. Names, personal designations and contextual readings are separate; other possible aliases or implicit references are not exhaustively indexed.',
  featured:range('Luke.2.4','Luke.2.7','Nativity at Bethlehem','Luke 2:4 names the city; verses 5–7 describe the narrative there without naming it again.'),
  context:[range('Gen.35.16','Gen.35.20','Rachel and Ephrath','Verse 19 identifies Ephrath with Bethlehem; other verses give narrative context.'),range('Ruth.1.1','Ruth.1.6','Ruth and Naomi','Verses 1–2 name Bethlehem of Judah; the remaining verses are narrative context.'),range('Ruth.1.19','Ruth.1.22','Return to Bethlehem','Verses 19 and 22 name the city; verses 20–21 are context.'),range('1Sam.16.1','1Sam.16.13','Samuel and David','Verses 1 and 4 identify Bethlehem; the remainder gives the setting of the encounter.'),range('Matt.2.1','Matt.2.12','Matthew’s infancy narrative','Bethlehem is named in verses 1, 5, 6 and 8; the surrounding passage is context.'),range('Luke.2.15','Luke.2.20','The shepherds','Luke 2:15 names Bethlehem; the following verses give narrative context.')],
  sources:[
    {label:'STEP Bible · TIPNR dictionary source (CC BY 4.0)',url:'https://github.com/STEPBible/STEPBible-Data/tree/5de0a47f35f0fc13dfe1430d104e5db8a4285f9c',note:'Original source identity cross-check; not every source reading establishes the same city.'},
    {label:'USCCB · Joshua 19:10–16, note',url:'https://bible.usccb.org/bible/joshua/19',note:'Explicit distinction between the Bethlehem of Zebulun and Judah.'},
    {label:'USCCB · Judges 12:8–10',url:'https://bible.usccb.org/bible/judges/12',note:'Text does not identify which Bethlehem in these verses.'},
    {label:'USCCB · Genesis 35:19, note',url:'https://bible.usccb.org/bible/genesis/35',note:'Later tradition identifying Ephrath with Bethlehem; no exact site.'},
    {label:'USCCB · Ruth 1:1–2, note',url:'https://bible.usccb.org/bible/ruth/1',note:'Bethlehem of Judah and the Ephrathah clan.'},
    {label:'USCCB · Psalm 132:6, note',url:'https://bible.usccb.org/bible/psalms/132',note:'Ephrathah understood as David’s homeland, not an exact mapped point.'},
    {label:'USCCB · 1 Chronicles 2:50–55, note',url:'https://bible.usccb.org/bible/1chronicles/2',note:'Genealogical clan context.'},
    {label:'USCCB · 1 Chronicles 4:22',url:'https://bible.usccb.org/bible/1chronicles/4',note:'Different rendering of the Lahem/Lehem/Jashubilehem passage.'},
    {label:'USCCB · Micah 5:1–6, note',url:'https://bible.usccb.org/bible/micah/5',note:'Modern NABRE numbering differs from these five bundled editions.'},
    {label:'USCCB · Matthew 2',url:'https://bible.usccb.org/bible/matthew/2',note:'Narrative reference, including the Micah citation.'}
  ]
}})
const validDb=db=>db&&typeof db.get==='function'&&Array.isArray(db.books)&&Array.isArray(db.rows)
const present=(row,edition)=>typeof row?.[edition]==='string'&&row[edition].trim().length>0
const traditional={drc:{'1Sam':'1 Kings','2Sam':'2 Kings','1Kgs':'3 Kings','2Kgs':'4 Kings','1Chr':'1 Paralipomenon','2Chr':'2 Paralipomenon',Ezra:'1 Esdras',Neh:'2 Esdras'},vul:{'1Sam':'1 Regum','2Sam':'2 Regum','1Kgs':'3 Regum','2Kgs':'4 Regum','1Chr':'1 Paralipomenon','2Chr':'2 Paralipomenon',Ezra:'1 Esdras',Neh:'2 Esdras'}}
function bookLabel(db,row,edition){const book=db.books[row.b];const name=book.code==='Ps'?'Psalm':book.name;const alias=traditional[edition]?.[book.code];return alias?`${alias} (${name})`:name}
function label(db,row,edition,end=row){return `${bookLabel(db,row,edition)} ${row.c}:${row.n}${end.id===row.id?'':'–'+end.n}`}
function testament(row){return row.b<46?'Old Testament':'New Testament'}
function verifyOccurrence(db,record,edition){
  const occurrence=record.occurrences[edition]
  if(!occurrence)return null
  const row=db.get(occurrence.verseId)
  if(!present(row,edition)||JSON.stringify(bethlehemCandidateSurfaces(row[edition]))!==JSON.stringify(occurrence.surfaces))return null
  return {id:record.id,role:record.role,roleLabel:roleLabels[record.role],verseId:row.id,label:label(db,row,edition),book:bookLabel(db,row,edition),testament:testament(row),order:row.i,surfaces:[...occurrence.surfaces],note:record.note||null,edition}
}
function verifyRange(db,range,edition){
  const a=db.get(range.start),b=db.get(range.end)
  if(!a||!b||a.ci!==b.ci||a.i>b.i||b.i-a.i>30||db.rows.slice(a.i,b.i+1).some(row=>!present(row,edition)))return null
  return {...range,startId:a.id,endId:b.id,label:label(db,a,edition,b),edition}
}
export function placeReferencesFor(db,place,edition){
  if(!validDb(db)||!Object.hasOwn(versions,edition)||typeof place!=='string'||!Object.hasOwn(placeReferenceCatalog,place))return {status:'not-audited'}
  const catalog=placeReferenceCatalog[place],groups=Object.fromEntries(Object.keys(roleLabels).map(role=>[role,[]])),gaps=[]
  for(const record of catalog.records){
    const occurrence=verifyOccurrence(db,record,edition)
    if(occurrence)groups[record.role].push(occurrence)
    else if(record.role!=='excluded'||record.occurrences[edition]){const gapRow=db.get(record.occurrences[edition]?.verseId||record.id);gaps.push({id:record.id,label:gapRow?label(db,gapRow,edition):record.id,role:record.role,note:record.occurrences[edition]?'Indexed name no longer verifies in this edition; no link.':'No reviewed name form in this edition; no substitute link.',detail:record.note||null})}
  }
  for(const list of Object.values(groups))list.sort((a,b)=>a.order-b.order)
  const featured=verifyRange(db,catalog.featured,edition),context=catalog.context.map(item=>verifyRange(db,item,edition)).filter(Boolean)
  return {status:'audited-vocabulary',label:catalog.label,aliases:catalog.aliases,scope:catalog.scope,edition,groups,gaps,featured,context,missingContext:catalog.context.length-context.length+(featured?0:1),sources:catalog.sources,dictionaryId:catalog.dictionaryId,otherDictionaryId:catalog.otherDictionaryId,counts:Object.fromEntries(Object.entries(groups).map(([role,rows])=>[role,rows.length]))}
}

// Audit/test only. Never infer a place identity from a text match at runtime.
export function bethlehemCoverage(db){
  if(!validDb(db))return null
  return Object.fromEntries(allEditions.map(edition=>{
    const scanned=db.rows.flatMap(row=>bethlehemCandidateSurfaces(row[edition]).length?[row.id]:[])
    const reviewed=placeReferenceCatalog.Bethlehem.records.flatMap(record=>record.occurrences[edition]?[record.occurrences[edition].verseId]:[])
    return [edition,{candidates:scanned.length,reviewed:reviewed.length,unreviewed:scanned.filter(id=>!reviewed.includes(id)),missing:reviewed.filter(id=>!scanned.includes(id))}]
  }))
}
