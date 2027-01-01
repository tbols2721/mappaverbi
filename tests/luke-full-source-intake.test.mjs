import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {ledgerText} from '../scripts/luke-full-intake-audit.mjs'
test('Whole Luke unique guides/native anchor ledger agrees exactly with actual bundled corpus',()=>{
 assert.equal(readFileSync('docs/luke-full-native-ledger.json','utf8'),ledgerText)
 const ledger=JSON.parse(ledgerText)
 assert.equal(ledger.guideCount,1151)
 assert.equal(ledger.availableAnchors,5754)
 assert.equal(ledger.explicitUnavailable.length,1)
 assert.deepEqual(ledger.explicitUnavailable[0],{id:'luke17-36',edition:'web',ref:'Luke.17.36'})
 assert.equal(ledger.rows.length,1151)
 assert.equal(ledger.chapters.length,24)
})
