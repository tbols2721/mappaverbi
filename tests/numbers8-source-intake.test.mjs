import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import {records,sources,nativeAnchors} from '../src/verseMeaning/numbers8.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters
 test('Numbers 8 exact 26 records and five edition native slot and service context',()=>{
 const r=raw[7];assert.equal(Object.keys(records).length,26);assert.equal(r.filter(x=>x.some(Boolean)).length,26)
 const seen=new Set();for(let n=1;n<=26;n++){const id='numbers8-'+n;assert.ok(validVerseMeaningRecord(records[id],sources));for(const [i,e] of meaningEditions.entries()){assert.ok(r[n-1][i]?.trim());assert.equal(nativeAnchors[id][e],`Num.8.${n}`);seen.add(e+':'+nativeAnchors[id][e])}}assert.equal(seen.size,130)
 assert.match(r[1][0],/south side.*north/);assert.doesNotMatch(r[1][4],/south|north/)
 assert.match(r[10][0],/gift/);assert.match(r[10][3],/offering/);assert.match(r[10][4],/wave offering/)
 assert.match(r[14][0],/gift/);assert.match(r[15][4],/wholly given/)
 assert.match(r[18][2],/pray/);assert.match(r[18][4],/atonement/)
 assert.match(r[23][0],/twenty-five/);assert.match(raw[3][2][0],/thirty/)
 assert.match(records['numbers8-24'].readings[0].body,/five years of study/)
 assert.match(records['numbers8-26'].summary,/assisting/)
})
