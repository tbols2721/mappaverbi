import test from 'node:test'
import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import * as fourteen from '../src/verseMeaning/numbers14.js'
const chapter=readdirSync('public/text').filter(f=>/^\d+\.gz$/.test(f)).flatMap(f=>JSON.parse(gunzipSync(readFileSync('public/text/'+f)))).find(b=>b.code==='Num').chapters[13]
test('Numbers 14 exactly covers 45 native rows per edition, with clause differences',()=>{
 assert.equal(Object.keys(fourteen.records).length,45)
 const seen=new Set()
 for(let n=1;n<=45;n++){
  const id='numbers14-'+n
  assert.ok(validVerseMeaningRecord(fourteen.records[id],fourteen.sources),id)
  for(let i=0;i<5;i++){
   const e=meaningEditions[i], anchor=fourteen.nativeAnchors[id][e]
   assert.equal(anchor,'Num.14.'+n);assert.ok(chapter[n-1][i].trim())
   seen.add(e+':'+anchor)
  }
 }
 assert.equal(seen.size,225)
 assert.equal(chapter.filter(row=>row.some(Boolean)).length,45)
 assert.match(chapter[1][0],/saying:$/)
 assert.match(chapter[2][0],/died in Egypt/)
 assert.match(chapter[1][4],/died in the land of Egypt/)
 assert.match(chapter[33][3],/breach of promise/)
 assert.match(chapter[33][4],/alienation/)
 assert.doesNotMatch(chapter[37][0],/alive|lived/)
 assert.match(chapter[37][1],/vixerunt/)
 assert.match(chapter[37][2],/remained alive/)
 assert.match(fourteen.records['numbers14-9'].readings[0].body,/13:32.*13:33/)
 assert.match(fourteen.records['numbers14-18'].limits,/No doctrine of inherited modern personal guilt/)
 assert.match(fourteen.records['numbers14-45'].limits,/No precise modern battlefield/)
})
