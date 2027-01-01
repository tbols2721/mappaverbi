import test from 'node:test'
import assert from 'node:assert/strict'
import {ledgerText} from '../scripts/luke-full-intake-audit.mjs'
import {db} from '../scripts/coverage.mjs'
import {verseMeaningManifest,verseMeaningAt,meaningEditions,loadVerseMeaning} from '../src/verseMeaningIndex.js'
import {createHash} from 'node:crypto'
test('Runtime Luke registration exactly matches independent source intake witness, never the adjacent or another edition',async()=>{
 const ledger=JSON.parse(ledgerText),entries=verseMeaningManifest.filter(m=>m.book==='Luke')
 assert.deepEqual(entries.map(x=>[x.id,x.refs]),ledger.rows.map(x=>[x.id,x.refs]))
 for(const [i,entry] of entries.entries()){
  assert.equal(entry.status,'independently-reviewed')
  assert.equal(entry.reviewed.artifact,'04d358cd056978fe263582971b5ce37d8b2211cd')
  assert.equal(entry.publication,null)
  const {record}=await loadVerseMeaning(entry)
  assert.equal(record.locator,'Luke '+entry.id.slice(4).replace('-',':'))
  for(const e of meaningEditions){
   const ref=entry.refs[e]
   if(ref===null){assert.equal(entry.id,'luke17-36');assert.equal(e,'web');assert.equal(verseMeaningAt(db,'Luke.17.36',e),null);continue}
   assert.equal(verseMeaningAt(db,ref,e),entry)
   assert.equal(createHash('sha256').update(db.get(ref)[e]).digest('hex'),ledger.rows[i].nativeSha256[e])
  }
 }
 for(const e of meaningEditions){
  assert.equal(verseMeaningAt(db,'Luke.17.35',e)?.id,'luke17-35')
  assert.equal(verseMeaningAt(db,'Luke.17.37',e)?.id,'luke17-37')
 }
})
