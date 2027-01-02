import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as twentyTwo from '../src/verseMeaning/numbers22.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[21]
test('Numbers 22 all native anchors, variant clauses and separated epigraphic evidence',()=>{
 assert.equal(Object.keys(twentyTwo.records).length,41);const seen=new Set()
 for(let n=1;n<=41;n++){
  const id='numbers22-'+n;assert.ok(validVerseMeaningRecord(twentyTwo.records[id],twentyTwo.sources),id)
  for(const [i,e] of meaningEditions.entries()){
   const expected='Num.22.'+n;assert.equal(twentyTwo.nativeAnchors[id][e],expected);assert.ok(raw[n-1][i]?.trim());seen.add(e+':'+expected)
  }
 }
 assert.equal(seen.size,205);assert.equal(raw.filter(r=>r.some(Boolean)).length,41)
 assert.match(raw[4][0],/Ammon/);assert.match(raw[4][4],/Pethor/)
 assert.match(raw[7][0],/God came/);assert.doesNotMatch(raw[7][4],/God came/);assert.match(raw[8][4],/God came/)
 assert.doesNotMatch(raw[21][0],/because he went/);assert.match(raw[21][4],/because he went/)
 assert.match(raw[38][4],/Kiriath Huzoth/)
 assert.match(twentyTwo.records['numbers22-5'].limits,/No certain site.*proof/)
 assert.equal(twentyTwo.records['numbers22-5'].readings[1].sourceId,'numbers2024-puech')
 assert.match(twentyTwo.records['numbers22-22'].readings[0].body,/possibility/)
})
