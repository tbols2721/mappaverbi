import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { buildIndex, parts } from '../src/scripture.js'
import { exodusPlaces,exodusLayer,exodusChapters } from '../src/atlasStudy.js'
const db=buildIndex(Array.from({length:parts},(_,i)=>JSON.parse(gunzipSync(readFileSync('public/text/'+i+'.gz')))).flat())
test('all proposed regional atlas anchors have actual verse references and explicit geographic limits',()=>{
  assert.deepEqual(exodusLayer[1],Object.keys(exodusPlaces))
  for(const [lon,lat,note,id] of Object.values(exodusPlaces)){
    assert.ok(lon>=-180&&lon<=180&&lat>=-90&&lat<=90)
    assert.match(note,/region|peninsula/i)
    assert.ok(db.get(id)?.drc)
  }
  assert.match(exodusLayer[2],/No reconstructed route/)
})
test('Exodus study stops use existing texts and the crossing does not claim a location',()=>{
  assert.deepEqual(exodusChapters.map(c=>c.chapter),[12,14,19])
  for(const c of exodusChapters){
    assert.ok(db.get(c.verse)?.drc)
    assert.equal(c.source,'https://bible.usccb.org/bible/exodus/'+c.chapter)
    if(c.place)assert.ok(exodusPlaces[c.place])
    for(const [id,label] of c.related){assert.ok(db.get(id)?.drc);assert.ok(label)}
    assert.match(c.uncertainty,/not|debated/)
  }
  assert.equal(exodusChapters[1].place,null)
})
