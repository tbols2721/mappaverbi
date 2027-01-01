import {test} from 'node:test'
import assert from 'node:assert/strict'
import {churchHash,churchPath,documentFor} from '../src/church.js'
import {churchDocuments} from '../src/churchDocuments.js'

test('all canonical historical document sections round-trip and preserve old Church routes',()=>{
  for(const doc of churchDocuments){
    const group=doc.ownerId==='ignatius'?'fathers':'councils'
    for(const s of doc.sections){
      const args={group,subject:doc.ownerId,tab:'writings',document:doc.id,section:s.id}
      assert.deepEqual(churchHash(churchPath(args)),{name:'church',...args})
    }
  }
  assert.deepEqual(churchHash('#church/fathers/athanasius/writings'),{name:'church',group:'fathers',subject:'athanasius',tab:'writings'})
  assert.equal(churchPath({group:'fathers',subject:'athanasius',tab:'writings'}),'#church/fathers/athanasius/writings')
})
test('document links reject cross-owner IDs and normalized unknown sections',()=>{
  assert.equal(documentFor('fathers','polycarp','father-ignatius-epistle-ephesians'),null)
  assert.equal(documentFor('councils','nicaea','council-chalcedon-tome'),null)
  assert.equal(churchHash('#church/councils/nicaea/writings/council-chalcedon-tome').document,undefined)
  assert.equal(churchHash('#church/councils/nicaea/writings/council-nicaea-canons/unknown').section,'canon-01')
  assert.equal(churchHash('#church/councils/nicaea/life/council-nicaea-canons').document,undefined)
})
