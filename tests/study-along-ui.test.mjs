import assert from 'node:assert/strict'
import {test} from 'node:test'
import {readStudyAlongProgress,writeStudyAlongProgress,studyAlongProgressKey} from '../src/studyAlongProgress.js'
import {addressFor,inPage} from '../src/routes.js'

test('Study Along local progress does not rewrite legacy study data',()=>{
  const old='{"schema":1,"notes":{"John.3.16":{"text":"synthetic"}}}',values=new Map([['versevale:1',old]])
  const storage={getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v)}
  assert.deepEqual(readStudyAlongProgress(storage),[])
  assert.equal(writeStudyAlongProgress(['chosen-s1e2','bogus','chosen-s1e2','chosen-s1e8'],storage),true)
  assert.deepEqual(readStudyAlongProgress(storage),['chosen-s1e2','chosen-s1e8'])
  assert.equal(values.get('versevale:1'),old)
  values.set(studyAlongProgressKey,'{"wrong":true}')
  assert.deepEqual(readStudyAlongProgress(storage),[])
  const blocked={getItem(){throw Error('blocked')},setItem(){throw Error('blocked')}}
  assert.deepEqual(readStudyAlongProgress(blocked),[])
  assert.equal(writeStudyAlongProgress(['chosen-s1e1'],blocked),false)
})
test('Study Along routes are bounded and do not displace old Learn links',()=>{
  const db={get:()=>null}
  for(let n=1;n<=8;n++){
    const panel={name:'studyAlong',episode:n}
    assert.deepEqual(inPage(db,'#learn/chosen/'+n),panel)
    assert.equal(addressFor([{name:'paths'},panel],'John.3.16','drc'),'#learn/chosen/'+n)
  }
  for(const n of ['0','9','8.5','script',''])assert.deepEqual(inPage(db,'#learn/chosen/'+n),{name:'studyAlong',episode:1})
  assert.deepEqual(inPage(db,'#learn/food/3'),{name:'paths',course:'food',step:2})
  assert.equal(addressFor([{name:'paths',course:'food',step:2}],'John.3.16','drc'),'#learn/food/3')
})
