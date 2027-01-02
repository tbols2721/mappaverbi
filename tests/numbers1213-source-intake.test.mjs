import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as twelve from '../src/verseMeaning/numbers12.js'
import * as thirteen from '../src/verseMeaning/numbers13.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters
 test('Numbers 12–13 cross-chapter native witnesses exactly equal full union for each edition',()=>{
 const seen=new Set();assert.equal(Object.keys(twelve.records).length,15);assert.equal(Object.keys(thirteen.records).length,34)
 for(const [chapter,count,module] of [[12,15,twelve],[13,34,thirteen]])for(let n=1;n<=count;n++){
  const id=`numbers${chapter}-${n}`;assert.ok(validVerseMeaningRecord(module.records[id],module.sources));
  for(const [i,e] of meaningEditions.entries()){
   const expected=chapter===13&&i>=3?(n===1?'Num.12.16':`Num.13.${n-1}`):`Num.${chapter}.${n}`
   assert.equal(module.nativeAnchors[id][e],expected);const [,c,v]=expected.split('.');assert.ok(raw[Number(c)-1][Number(v)-1][i]?.trim());seen.add(e+':'+expected)
  }
 }
 const expected=new Set();for(const c of [12,13])for(const [v,r] of raw[c-1].entries())for(const [i,e] of meaningEditions.entries())if(r[i])expected.add(e+`:Num.${c}.${v+1}`)
 assert.equal(seen.size,245);assert.deepEqual(seen,expected)
 assert.equal(thirteen.records['numbers13-1'].basis,'numbers1114-nab12');assert.match(thirteen.records['numbers13-1'].locator,/12:16/);assert.match(thirteen.records['numbers13-34'].locator,/13:33/)
 assert.match(raw[12][0][0],/Haseroth/);assert.match(raw[11][15][4],/Hazeroth/);assert.match(raw[12][0][4],/spoke to Moses/)
 assert.match(raw[12][16][0],/Osee.*Josue/);assert.match(raw[12][15][4],/Hoshea.*Joshua/)
 assert.match(raw[12][33][0],/locusts/);assert.match(raw[12][32][4],/in their sight/)
 assert.match(twelve.records['numbers12-1'].limits,/No certainty/);assert.match(twelve.records['numbers12-10'].limits,/No diagnosis/)
 assert.match(thirteen.records['numbers13-34'].limits,/No claim of monstrous or inferior ancestry/)
})
