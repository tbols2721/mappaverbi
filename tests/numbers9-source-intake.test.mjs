import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import {records,sources,nativeAnchors} from '../src/verseMeaning/numbers9.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters
 test('Numbers 9 exact 23 guides and 115 actual slots, Passover and cloud wording',()=>{
 const r=raw[8], seen=new Set();assert.equal(Object.keys(records).length,23);assert.equal(r.filter(x=>x.some(Boolean)).length,23)
 for(let n=1;n<=23;n++){const id='numbers9-'+n;assert.ok(validVerseMeaningRecord(records[id],sources));for(const [i,e] of meaningEditions.entries()){assert.ok(r[n-1][i]?.trim());assert.equal(nativeAnchors[id][e],`Num.9.${n}`);seen.add(e+':'+nativeAnchors[id][e])}}
 assert.equal(seen.size,115);assert.match(r[0][0],/first month/);assert.match(raw[0][0][0],/second month/)
 assert.match(r[9][4],/generations/);assert.match(r[9][2],/nation/)
 assert.match(r[12][2],/exterminated/);assert.match(r[12][4],/cut off/)
 assert.match(r[15][0],/by day/);assert.match(r[15][3],/by day/);assert.doesNotMatch(r[15][4],/by day/)
 assert.match(r[21][0],/longer time/);assert.match(r[21][4],/a year/)
 assert.match(records['numbers9-16'].summary,/and KJV/);assert.match(records['numbers9-13'].limits,/No expulsion/)
 assert.equal(records['numbers9-14'].readings[0].sourceId,'numbers456-nab9')
})
