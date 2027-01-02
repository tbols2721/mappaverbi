import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {ledgerText} from '../scripts/numbers-full-intake-audit.mjs'
test('Whole Numbers native anchor union and source-only ledger exactly match actual editions',()=>{
 assert.equal(readFileSync('docs/numbers-full-native-ledger.json','utf8'),ledgerText)
 const ledger=JSON.parse(ledgerText)
 assert.equal(ledger.guideCount,1290);assert.equal(ledger.availableAnchors,6440)
 assert.equal(ledger.explicitUnavailable.length,10);assert.equal(ledger.uniqueSourceIds,75)
 assert.equal(ledger.rows.length,1290);assert.equal(ledger.chapters.length,36)
 for(const gap of ledger.explicitUnavailable){
  const row=ledger.rows.find(r=>r.id===gap.id)
  assert.equal(row.refs[gap.edition],null);assert.equal(row.nativeSha256[gap.edition],null)
  assert.ok(ledger.rows.some(r=>r.refs[gap.edition]===gap.combinedIn))
 }
 assert.ok(ledger.rows.every(r=>r.status==='source-checked'&&r.reviewed===null&&r.publication===null))
})
