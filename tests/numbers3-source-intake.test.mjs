import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import {records,sources,nativeAnchors,figures} from '../src/verseMeaning/numbers3.js'
const raw=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[2]
test('Numbers 3 native verses, variant arithmetic and source distinctions',()=>{
 const seen=new Set()
 assert.equal(Object.keys(records).length,51)
 assert.equal(raw.filter(r=>r.some(Boolean)).length,51)
 for(let n=1;n<=51;n++){
  const id='numbers3-'+n,r=records[id]
  assert.ok(validVerseMeaningRecord(r,sources))
  for(const [i,e] of meaningEditions.entries()){
   assert.ok(raw[n-1][i]?.trim())
   assert.equal(nativeAnchors[id][e],'Num.3.'+n)
   seen.add(e+':'+nativeAnchors[id][e])
  }
 }
 assert.equal(seen.size,255)
 assert.equal(figures.native.reduce((a,b)=>a+b,0),22300)
 assert.equal(figures.nab.reduce((a,b)=>a+b,0),22000)
 assert.equal(figures.firstborn-figures.stated,273)
 assert.equal((figures.firstborn-figures.stated)*figures.perPerson,figures.paid)
 assert.match(raw[27][0],/eight thousand six hundred/)
 assert.match(raw[27][1],/octo millia sexcenti/)
 assert.match(raw[27][2],/eight thousand six hundred/)
 assert.match(raw[27][3],/eight thousand and six hundred/)
 assert.match(raw[27][4],/eight thousand six hundred/)
 assert.match(raw[2][2],/hands were filled/)
 assert.match(raw[37][0],/their sons/)
 assert.match(raw[37][3],/Aaron and his sons/)
 assert.match(raw[46][0],/every bead/)
 assert.match(raw[46][1],/capita/)
 assert.match(records['numbers3-28'].summary,/8,300/)
 assert.match(records['numbers3-28'].summary,/responsibility for the sanctuary/)
 assert.equal(records['numbers3-39'].readings[0].locator,'Commentary on 3:39')
 assert.match(records['numbers3-39'].readings[0].body,/Bekhorot 5a/)
 assert.equal(records['numbers3-25'].locator,'Numbers 3:25–26')
 assert.match(records['numbers3-47'].summary,/text error for head/)
})
