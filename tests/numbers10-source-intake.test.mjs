import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import {records,sources,nativeAnchors} from '../src/verseMeaning/numbers10.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[9]
test('Numbers 10 all 36 guide and actual native slots, invitation and prayer distinctions',()=>{
 const seen=new Set();assert.equal(Object.keys(records).length,36);assert.equal(raw.filter(x=>x.some(Boolean)).length,36)
 for(let n=1;n<=36;n++){const id='numbers10-'+n;assert.ok(validVerseMeaningRecord(records[id],sources));for(const [i,e] of meaningEditions.entries()){assert.ok(raw[n-1][i]?.trim());assert.equal(nativeAnchors[id][e],`Num.10.${n}`);seen.add(e+':'+nativeAnchors[id][e])}}
 assert.equal(seen.size,180)
 assert.match(raw[8][2],/from your land/);assert.match(raw[8][4],/in your land/)
 assert.match(raw[19][0],/Duel/);assert.match(raw[19][2],/Reuel/);assert.match(raw[19][4],/Deuel/)
 assert.match(raw[28][0],/kinsman/);assert.match(raw[28][4],/father-in-law/)
 assert.match(raw[30][2],/guide/);assert.match(raw[30][4],/eyes/)
 assert.match(raw[31][0],/best of the riches/);assert.match(raw[31][4],/whatever good/)
 assert.match(raw[35][0],/multitude/);assert.match(raw[35][4],/thousands/)
 assert.deepEqual(records['numbers10-29'].readings.map(r=>r.sourceId),['numbers456-nab10','numbers456-judges1','numbers456-r10'])
 assert.match(records['numbers10-29'].readings[0].body,/father-in-law/)
 assert.match(records['numbers10-29'].readings[1].body,/brother-in-law and Reuel as father-in-law/)
 assert.match(records['numbers10-29'].summary,/grammatical attachment.*ambiguous/)
 assert.match(records['numbers10-32'].limits,/no final answer/i)
 assert.match(records['numbers10-35'].limits,/No approval of modern violence/)
})
