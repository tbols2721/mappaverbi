import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import {records,sources,nativeAnchors} from '../src/verseMeaning/numbers11.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[10]
test('Numbers 11 exact 35 guides, 172 native anchors and three explicit combined unavailable slots',()=>{
 const seen=new Set();assert.equal(Object.keys(records).length,35)
 for(let n=1;n<=35;n++){const id='numbers11-'+n;assert.ok(validVerseMeaningRecord(records[id],sources));for(const [i,e] of meaningEditions.entries()){if(n===35&&i<3){assert.equal(raw[n-1][i],null);assert.equal(nativeAnchors[id][e],null)}else{assert.ok(raw[n-1][i]?.trim());assert.equal(nativeAnchors[id][e],`Num.11.${n}`);seen.add(e+':'+nativeAnchors[id][e])}}}
 assert.equal(seen.size,172);assert.match(raw[24][0],/nor did they cease/);assert.match(raw[24][3],/did not cease/);assert.match(raw[24][4],/did so no more/)
 assert.match(records['numbers11-25'].summary,/and KJV/);assert.match(records['numbers11-25'].readings[1].body,/Sifrei.*Onkelos/)
 for(const i of [0,1,2])assert.match(raw[33][i],/Haseroth|Hazeroth/)
 for(const i of [3,4]){assert.doesNotMatch(raw[33][i],/Hazeroth/);assert.match(raw[34][i],/Hazeroth/)}
 assert.match(records['numbers11-15'].limits,/Never treat this lament as encouragement/);assert.match(records['numbers11-33'].limits,/not an independently established cause/)
})
