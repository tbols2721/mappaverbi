import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {loadCorpus} from '../cli/reader.mjs'
import {indexTanakh,tanakhParallel} from '../src/tanakhData.js'
import {tanakhGroups,tanakhBooks,tanakhBook,validTanakhId,parseTanakhRoute,tanakhAddress} from '../src/tanakhRoutes.js'
import {emptyTanakh,parseTanakhState,webTanakhStore,nativeTanakhStore,tanakhKey} from '../src/tanakhState.js'
import {restore,defaults,key} from '../src/storage.js'
import {inPage,addressFor} from '../src/routes.js'
const raw=gunzipSync(readFileSync('public/text/jps1917.gz'))
const data=JSON.parse(raw),db=indexTanakh(data),legacy=loadCorpus()
const sha=bytes=>createHash('sha256').update(bytes).digest('hex')
const clone=structuredClone
const memory=()=>{const map=new Map();return {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),map}}

test('exact pinned native corpus and 24-group order, no missing/duplicated/synthesized rows',()=>{
 assert.equal(sha(raw),'a30bce31ac90d7e1040a1f0401499bbac14b4da9a37cfec7f34174f57a449875')
 const lock=JSON.parse(readFileSync('docs/tanakh-import/source-lock.json'))
 assert.equal(tanakhGroups.reduce((n,g)=>n+g.books.length,0),24)
 assert.equal(tanakhBooks.length,39);assert.equal(db.rows.length,23206)
 assert.equal(new Set(db.rows.map(r=>r.id)).size,23206)
 assert.deepEqual(db.books.map(b=>b.code),tanakhBooks)
 for(const book of db.books){assert.deepEqual(book.chapters.map(c=>c.length),lock[book.code].chapterCounts);assert.deepEqual(tanakhBook(book.code).chapters,lock[book.code].chapterCounts)}
 assert.equal(db.adjacentChapter('Deut.34.1',1).id,'Josh.1.1')
 assert.equal(db.adjacentChapter('Mal.3.1',1).id,'Ps.1.1')
 assert.equal(db.step('Mal.3.24',1).id,'Ps.1.1')
 assert.equal(db.step(db.rows.at(-1).id,1),null);assert.equal(db.adjacentChapter('2Chr.36.1',1),null)
 assert.equal(db.step('Gen.1.1',-1),null);assert.equal(db.get('Matt.1.1'),null)
 assert.deepEqual(db.rows.filter(r=>r.closingRepetition).map(r=>r.id).sort(),['Eccl.12.14','Lam.5.22','Mal.3.24'])
 assert.equal(db.search('Moses').total,705);assert.equal(db.search('Moses').rows.length,50);assert.notEqual(db.search('Moses').rows[0].id,db.search('Moses','all',50).rows[0].id)
 assert.equal(db.search('Moses','constructor').total,0)
})
test('data and route fail-closed; exact native references, no prototype keys or NT fallback',()=>{
 for(const id of ['Mal.4.1','Matt.1.1','Ps.3.0001','Gen.01.1','__proto__.1.1','Gen.51.1'])assert.equal(validTanakhId(id),false,id)
 assert.equal(validTanakhId('Mal.3.19'),true);assert.equal(validTanakhId('Joel.4.21'),true)
 const native=inPage(legacy,'#tanakh/jps1917/Mal.3.19');assert.equal(native.tanakhAnchor,'Mal.3.19');assert.equal(addressFor([native],'Gen.1.1','drc'),'#tanakh/jps1917/Mal.3.19')
 assert.deepEqual(parseTanakhRoute('#tanakh/jps1917/Matt.1.1'),{name:'tanakhReader',tanakhEdition:'jps1917',tanakhInvalid:true})
 assert.equal(tanakhAddress({tanakhEdition:'bad',tanakhAnchor:'__proto__'}),'#tanakh/jps1917')
 const altered=clone(data);altered.books[0].chapters[0][0].id='Gen.1.2';assert.throws(()=>indexTanakh(altered))
 const unsafe=clone(data);unsafe.books[0].chapters[0][0].text='<script>x</script>';assert.throws(()=>indexTanakh(unsafe))
})
test('only explicit KJV witness links; headings and other edition offsets remain unavailable',()=>{
 for(const [from,to] of Object.entries({'Gen.1.1':'Gen.1.1','Gen.32.1':'Gen.31.55','Exod.3.14':'Exod.3.14','Exod.12.1':'Exod.12.1','Exod.21.37':'Exod.22.1','Joel.3.1':'Joel.2.28','Mal.3.24':'Mal.4.6'})){
  assert.ok(db.get(from)?.text&&legacy.get(to)?.kjv)
  assert.equal(tanakhParallel(from,'kjv',legacy).id,to)
  for(const e of ['drc','vul','cpdv','web'])assert.equal(tanakhParallel(from,e,legacy),null)
 }
 for(const id of ['Ps.3.1','Mal.3.19','Gen.1.2','Matt.1.1'])assert.equal(tanakhParallel(id,'kjv',legacy),null)
 assert.match(db.get('Gen.32.1').text,/Laban arose/);assert.match(legacy.get('Gen.31.55').kjv,/Laban rose/)
 assert.match(db.get('Ps.3.1').text,/Psalm of David/);assert.match(legacy.get('Ps.3.1').kjv,/Lord, how/)
})
test('old→new→old legacy journal byte identity and new native exception note independent',async()=>{
 const storage=memory(),legacyState={...defaults,id:'Ruth.1.1',lang:'drc',saved:[{id:'Mal.4.1',lang:'kjv'}],notes:{'Mal.4.1':{lang:'kjv',text:'Synthetic old note',at:1}},completed:[legacy.get('Ruth.1.1').ci],bookPositions:{'Ruth/drc':'Ruth.1.1'}}
 const saved=JSON.stringify(legacyState);storage.setItem(key,saved)
 const oldExport=JSON.stringify(restore(saved,legacy));assert.equal(legacy.chapters[legacyState.completed[0]].label,'Ruth 1')
 const store=webTanakhStore(storage);assert.equal((await store.read()).status,'ready')
 await store.change({kind:'position',id:'Mal.3.19'});await store.change({kind:'note',id:'Mal.3.19',text:'Synthetic native note'});await store.change({kind:'bookmark',id:'Mal.3.19'})
 assert.equal(storage.getItem(key),saved);assert.equal(JSON.stringify(restore(storage.getItem(key),legacy)),oldExport)
 const reopened=await webTanakhStore(storage).read();assert.equal(reopened.state.position,'Mal.3.19');assert.equal(reopened.state.notes['Mal.3.19'],'Synthetic native note');assert.deepEqual(reopened.state.saved,['Mal.3.19'])
 assert.equal(restore(storage.getItem(key),legacy).notes['Mal.4.1'].text,'Synthetic old note');assert.throws(()=>restore(storage.getItem(tanakhKey),legacy))
 // Old version knows only legacy key, and does not rewrite the independent record.
 assert.equal(JSON.stringify(restore(storage.getItem(key),legacy)),oldExport)
 const forward=await webTanakhStore(storage).read();assert.deepEqual(forward.state,reopened.state)
})
test('strict separate backup, corrupt state and competing browser save refuse overwrite',async()=>{
 const x=emptyTanakh();assert.deepEqual(parseTanakhState(JSON.stringify(x)),x)
 assert.throws(()=>parseTanakhState(JSON.stringify({...x,position:'Matt.1.1'})))
 assert.throws(()=>parseTanakhState(JSON.stringify(x).replace('"schema":1','"schema":1,"schema":1')))
 const storage=memory(),a=webTanakhStore(storage),b=webTanakhStore(storage);await a.read();await b.read();assert.ok(await a.change({kind:'position',id:'Mal.3.19'}));const bytes=storage.getItem(tanakhKey);assert.equal(await b.change({kind:'note',id:'Gen.1.1',text:'stale'}),null);assert.equal(storage.getItem(tanakhKey),bytes)
 storage.setItem(tanakhKey,'{bad');assert.equal((await a.read()).status,'blocked');assert.equal(await a.change({kind:'position',id:'Gen.1.1'}),null);assert.equal(storage.getItem(tanakhKey),'{bad')
})
function fakeNative(){const files=new Map();let torn=false,deny=false;return {files,setTorn:()=>{torn=true},deny:()=>{deny=true},api:{async stat({path}){if(deny)throw {code:'OS-PLUG-FILE-0013'};if(!files.has(path))throw {code:'OS-PLUG-FILE-0008'};return {type:'file',size:Buffer.byteLength(files.get(path))}},async readFile({path}){return {data:files.get(path)}},async writeFile({path,data}){files.set(path,torn?'partial':data);torn=false}}}}
test('native two-slot receipt verifies exact committed note and recovers only with approval',async()=>{
 const f=fakeNative(),a=nativeTanakhStore(f.api,'private','utf8');assert.equal((await a.read()).status,'ready')
 assert.ok(await a.change({kind:'position',id:'Mal.3.19'}));assert.ok(await a.change({kind:'note',id:'Mal.3.19',text:'Native preserved note'}));
 const b=nativeTanakhStore(f.api,'private','utf8');const initial=await b.read();assert.equal(initial.state.notes['Mal.3.19'],'Native preserved note')
 f.setTorn();assert.equal(await b.change({kind:'bookmark',id:'Mal.3.19'}),null)
 const c=nativeTanakhStore(f.api,'private','utf8');const recovered=await c.read();assert.equal(recovered.status,'recovery');assert.equal(recovered.state.notes['Mal.3.19'],'Native preserved note');assert.equal(await c.change({kind:'position',id:'Gen.1.1'}),null)
 // Reopen and explicitly approve the recovered copy; verify a subsequent save.
 const d=nativeTanakhStore(f.api,'private','utf8');assert.equal((await d.read()).status,'recovery');assert.ok(d.acknowledgeRecovery());assert.ok(await d.change({kind:'bookmark',id:'Mal.3.19'}));assert.deepEqual((await nativeTanakhStore(f.api,'private','utf8').read()).state.saved,['Mal.3.19'])
 const denied=fakeNative();denied.deny();const bad=nativeTanakhStore(denied.api,'private','utf8');assert.equal((await bad.read()).status,'blocked');assert.equal(await bad.change({kind:'position',id:'Gen.1.1'}),null);assert.equal(denied.files.size,0)
})
test('native distinct inactive same/lower revision mutation blocks before any overwrite',async()=>{
 for(const revision of ['same','lower']){
  const f=fakeNative(),a=nativeTanakhStore(f.api,'private','utf8')
  await a.read()
  assert.ok(await a.change({kind:'position',id:'Mal.3.19'}))
  assert.ok(await a.change({kind:'note',id:'Mal.3.19',text:'Active original'}))
  const inactive='mappaverbi-tanakh-v1-a.json',active='mappaverbi-tanakh-v1-b.json'
  const current=JSON.parse(f.files.get(active)),prior=JSON.parse(f.files.get(inactive))
  f.files.set(inactive,JSON.stringify({...prior,revision:revision==='same'?current.revision:prior.revision,notes:{'Gen.1.1':'Independent inactive note'}}))
  const mutated=new Map(f.files)
  assert.equal(await a.change({kind:'bookmark',id:'Mal.3.19'}),null)
  assert.deepEqual(f.files,mutated)
  if(revision==='same')assert.equal((await nativeTanakhStore(f.api,'private','utf8').read()).status,'blocked')
 }
})
test('native approved corrupt-slot recovery cannot overwrite new valid slot',async()=>{
 const f=fakeNative(),a=nativeTanakhStore(f.api,'private','utf8');await a.read()
 assert.ok(await a.change({kind:'position',id:'Gen.1.1'}))
 const inactive='mappaverbi-tanakh-v1-b.json';f.files.set(inactive,'partial')
 const b=nativeTanakhStore(f.api,'private','utf8');assert.equal((await b.read()).status,'recovery');assert.equal(b.acknowledgeRecovery(),true)
 f.files.set(inactive,JSON.stringify({...emptyTanakh(),notes:{'Gen.1.1':'Unexpected valid note'}}))
 const mutated=new Map(f.files);assert.equal(await b.change({kind:'bookmark',id:'Gen.1.1'}),null);assert.deepEqual(f.files,mutated)
})
