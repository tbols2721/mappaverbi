// Reconstructed source-only ledger; no previous scratch commit claimed.
import assert from 'node:assert/strict'
import {db} from './coverage.mjs'
import {meaningEditions as editions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import {createHash} from 'node:crypto'
import {writeFileSync,readdirSync} from 'node:fs'
const hash=x=>createHash('sha256').update(x,'utf8').digest('hex')
const book=db.books.find(b=>b.code==='Exod')
const nativeCounts=book.chapters.map(c=>({chapter:c.c,union:c.rows.length,available:Object.fromEntries(editions.map(e=>[e,c.rows.filter(r=>r[e]).length])),missing:c.rows.flatMap(r=>editions.filter(e=>!r[e]).map(e=>({edition:e,ref:r.id})))}))
assert.equal(book.chapters.length,40)
assert.deepEqual(nativeCounts.flatMap(x=>x.missing),[37,38].flatMap(n=>['drc','vul','cpdv'].map(e=>({edition:e,ref:'Exod.40.'+n}))))
const completed=readdirSync(new URL('../src/verseMeaning/',import.meta.url)).filter(f=>/^exodus([1-9]|[1-3][0-9]|40)\.js$/.test(f)).map(f=>Number(f.slice(6,-3))).sort((a,b)=>a-b)
assert.deepEqual(completed,Array.from({length:completed.length},(_,i)=>i+1))
const guides=[],seen=new Set()
for(const c of completed){
 const {records,sources}=await import('../src/verseMeaning/exodus'+c+'.js')
 const rows=book.chapters[c-1].rows
 assert.equal(Object.keys(records).length,rows.length)
 for(const row of rows){
  const id='exodus'+c+'-'+row.n,record=records[id]
  assert.ok(validVerseMeaningRecord(record,sources),id)
  assert.equal(record.locator,'Exodus '+c+':'+row.n)
  const refs={},nativeSha256={}
  for(const e of editions){
   const latin=c===40&&['drc','vul','cpdv'].includes(e)
   // Latin-family verse13 combines the instructions numbered 13–15 in KJV/WEB.
   // Keep one real Latin anchor, then independently align the remaining clauses.
   if(latin&&[14,15].includes(row.n)){refs[e]=null;nativeSha256[e]=null;continue}
   const native=latin&&row.n>=16?db.get('Exod.40.'+(row.n-2)):row
   const text=native[e];assert.ok(typeof text==='string'&&text.trim())
   const key=e+':'+native.id;assert.ok(!seen.has(key));seen.add(key)
   refs[e]=native.id;nativeSha256[e]=hash(text)
  }
  guides.push({id,book:'Exod',shard:'exodus'+c,refs,nativeSha256,status:'source-checked',reviewed:null,publication:null})
 }
}
const expected=book.chapters.filter(c=>completed.includes(c.c)).flatMap(c=>c.rows.flatMap(r=>editions.filter(e=>r[e]).map(e=>e+':'+r.id)))
assert.deepEqual([...seen].sort(),expected.sort())
export const intake={scope:'Reconstructed source-only native anchor mapping, not general cross-edition clause equivalence. Chapter40 uses audited native offset and explicit independent-slot nulls.',baseline:'6b7055c0a9a469f686f1e025f60c612eec8b434d',editions,nativeCounts,completed,guideCount:guides.length,availableAnchors:seen.size,guides}
export const ledgerText=JSON.stringify(intake,null,2)+'\n'
if(process.argv.includes('--write'))writeFileSync(new URL('../docs/exodus-source-native-ledger.json',import.meta.url),ledgerText)
if(process.argv.includes('--write')||process.argv[1]?.endsWith('/exodus-intake-audit.mjs'))console.log(JSON.stringify({completed,guides:guides.length,availableAnchors:seen.size,ledgerSha256:hash(ledgerText)}))
