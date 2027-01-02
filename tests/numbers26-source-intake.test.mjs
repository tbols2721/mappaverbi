import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as content from '../src/verseMeaning/numbers26.js'
const chapters=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters
test('Numbers 26 exact 65 native rows, census arithmetic and edition variants',()=>{
 const raw=chapters[25]
 const seen=new Set();assert.equal(Object.keys(content.records).length,65)
 for(let n=1;n<=65;n++){
  const id='numbers26-'+n;assert.ok(validVerseMeaningRecord(content.records[id],content.sources),id)
  for(const [i,e] of meaningEditions.entries()){
   const expected='Num.26.'+n;assert.equal(content.nativeAnchors[id][e],expected);assert.ok(raw[n-1][i]?.trim());seen.add(e+':'+expected)
  }
 }
 assert.equal(seen.size,325)
 const counts=[43730,22200,40500,76500,64300,60500,52700,32500,45600,64400,53400,45400]
 assert.equal(counts.reduce((a,b)=>a+b,0),601730)
 const first=[46500,59300,45650,74600,54400,57400,32200,40500,35400,62700,41500,53400]
 assert.equal(first.reduce((a,b)=>a+b,0),603550)
 assert.match(raw[50][4],/six hundred one thousand seven hundred thirty/)
 assert.match(raw[61][4],/twenty-three thousand, every male from a month old/)
 assert.match(chapters[0][45][4],/six hundred three thousand five hundred fifty/)
 assert.match(raw[12][2],/Sohar/);assert.match(raw[12][4],/Zerah/)
 assert.doesNotMatch(raw[57][0],/Mahli|Mooli/);assert.match(raw[57][1],/Moholi, familia Musi/)
 assert.match(raw[57][4],/Mahlites.*Mushites/)
 assert.match(raw[37][0],/sons of Joseph/);assert.match(raw[36][4],/sons of Joseph/)
 assert.match(content.records['numbers26-62'].phrases[0][1],/age one month/)
 assert.match(content.records['numbers26-53'].readings[0].body,/generation/)
})
