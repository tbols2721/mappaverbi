import test from 'node:test'
import assert from 'node:assert/strict'
import {readingModeKey,readReadingMode,writeReadingMode,validReadingMode,effectiveReadingMode,nativeReadingModeStore} from '../src/readingMode.js'
import {addResearchPane,initialResearch,readResearch,reference,removeResearchPane,resizeResearchPair,researchKey,validateResearch,writeResearch} from '../src/researchLayout.js'
const db={get:id=>id==='John.3.16'?{drc:'text',kjv:'text'}:id==='2Macc.12.46'?{drc:'text'}:null}
const storage=()=>{const values=new Map();return {getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),values}}
test('valid mode and narrow/native fallback preserve independent preferences',()=>{
 const store=storage();store.setItem('versevale:1','legacy');store.setItem('mappaverbi:interface:1','crimson')
 assert.equal(readReadingMode(store),'read')
 assert.equal(validReadingMode('__proto__'),'read')
 assert.equal(validReadingMode('deep'),'deep')
 assert.equal(effectiveReadingMode('deep',false,true),'deep')
 assert.equal(writeReadingMode('research',store),true)
 assert.equal(readReadingMode(store),'research')
 assert.equal(effectiveReadingMode('research',false,false),'study')
 assert.equal(effectiveReadingMode('research',true,true),'study')
 assert.equal(effectiveReadingMode('research',true,false),'research')
 assert.equal(store.getItem('versevale:1'),'legacy')
 assert.equal(store.getItem('mappaverbi:interface:1'),'crimson')
 assert.equal(store.getItem(readingModeKey),'research')
})
test('native mode receipt is fixed, bounded, and verified before reporting success',async()=>{
 const store=storage(),data=new Map(),paths=[]
 const files={stat:async x=>({type:'file',size:data.get(x.path)?.length||0}),readFile:async x=>({data:data.get(x.path)}),writeFile:async x=>{paths.push(x.path);data.set(x.path,x.data)}}
 const mode=nativeReadingModeStore(files,'LIBRARY_NO_CLOUD','utf8',store)
 assert.equal(await mode.read(),'read')
 assert.equal(await mode.save('study'),true)
 assert.equal(await mode.read(),'study')
 assert.equal(await mode.save('../other'),false)
 assert.equal(await mode.save('deep'),true)
 assert.equal(await mode.read(),'deep')
 await Promise.all([mode.save('read'),mode.save('study'),mode.save('deep')])
 assert.equal(await mode.read(),'deep')
 assert.ok(paths.every(path=>path==='mappaverbi-mode-v1.txt'))
 data.set(paths[0],'not-valid-content')
 assert.equal(await mode.read(),'deep') // local fallback
 files.writeFile=async()=>{}
 assert.equal(await mode.save('read'),false)
 assert.equal(store.getItem(readingModeKey),'deep')
})
test('bounded Research panes, exact available references, safe reset',()=>{
 const store=storage()
 let layout=initialResearch()
 layout=addResearchPane(addResearchPane(layout,'compare'),'notes')
 assert.equal(layout.panes.length,4)
 assert.equal(addResearchPane(layout,'search'),layout)
 assert.equal(addResearchPane(initialResearch(),'unknown').panes.length,2)
 assert.equal(removeResearchPane(layout,1).panes.length,4)
 layout=resizeResearchPair(layout,0,1000)
 assert.ok(layout.panes[0].weight<=85&&layout.panes[1].weight>=15)
 assert.equal(reference(db,'2Macc.12.46','kjv'),null)
 const invalid={panes:[{id:1,type:'bible',follow:true,weight:50},{id:1,type:'resource',follow:true,weight:50}]}
 assert.deepEqual(validateResearch(invalid,db),initialResearch())
 layout.panes[1]={...layout.panes[1],follow:false,anchor:{id:'2Macc.12.46',edition:'kjv'}}
 assert.equal(validateResearch(layout,db).panes[1].follow,true)
 layout.panes[1].anchor={id:'John.3.16',edition:'drc'}
 assert.equal(writeResearch(layout,db,store),true)
 assert.equal(readResearch(db,store).panes[1].anchor.id,'John.3.16')
 store.setItem(researchKey,'x'.repeat(8193));assert.deepEqual(readResearch(db,store),initialResearch())
})
