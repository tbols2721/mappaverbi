import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync,readdirSync} from 'node:fs'
import {db} from '../scripts/coverage.mjs'
import {makeVerseMeaningCoverage,renderCoverage} from '../scripts/verse-meaning-coverage.mjs'
import {meaningEditions,verseMeaningAt,verseMeaningManifest,loadVerseMeaning,validMeaningStatus,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import {records as psalms,sources as psalmSources} from '../src/verseMeaning/psalms.js'
import {records as matthew,sources as matthewSources} from '../src/verseMeaning/matthew.js'
import {records as genealogy,sources as genealogySources} from '../src/verseMeaning/matthew1genealogy.js'

test('Exact verse guide anchors resolve in actual editions; Psalm numbers are not interchangeable',async()=>{
 for(const e of meaningEditions){
  const latin=['drc','vul','cpdv'].includes(e),chapter=latin?24:25
  for(const n of [14,15,16]){
   const ref='Ps.'+chapter+'.'+n
   assert.equal(verseMeaningAt(db,ref,e)?.id,'psalm25-'+n)
   assert.equal(verseMeaningAt(db,'Ps.'+(latin?25:24)+'.'+n,e),null)
  }
  assert.equal(verseMeaningAt(db,'Ps.'+chapter+'.17',e),null)
  assert.match(db.get('Ps.'+chapter+'.15')[e],e==='vul'?/Oculi.*(?:laqueo.*pedes)/:/eyes.*(?:feet.*(?:snare|net))/i)
  for(let n=1;n<=25;n++)assert.equal(verseMeaningAt(db,'Matt.1.'+n,e)?.id,'matthew1-'+n)
  assert.equal(verseMeaningAt(db,'Mark.1.1',e)?.id,'mark1-1')
  assert.equal(verseMeaningAt(db,'Luke.1.1',e)?.id,'luke1-1')
  assert.equal(verseMeaningAt(db,'John.1.1',e)?.id,'john1-1')
  assert.equal(verseMeaningAt(db,'2Macc.1.1',e),null)
 }
 for(const [ref,edition] of [['Ps.24.15','__proto__'],['Ps.24.15','Drc'],['Ps.24.15x','drc'],[null,'drc']])assert.equal(verseMeaningAt(db,ref,edition),null)
 // Every declared ledger record has exactly one corresponding data row.
 const modules=readdirSync(new URL('../src/verseMeaning/',import.meta.url)).filter(n=>/^[a-z0-9-]+\.js$/.test(n)&&n!=='common.js')
 const recordIds=[]
 for(const name of modules){const mod=await import(new URL('../src/verseMeaning/'+name,import.meta.url));recordIds.push(...Object.keys(mod.records))}
 assert.deepEqual(verseMeaningManifest.map(m=>m.id).sort(),recordIds.sort())
})
test('Source-checked records have precise cited basis, contextual limits, separate named readings and bounded text fields',async()=>{
 for(const entry of verseMeaningManifest){
  assert.ok(validMeaningStatus(entry))
  const {record:x,sources}=await loadVerseMeaning(entry)
  const expected=entry.book==='Ps'?entry.id.match(/^psalm(\d+)-(\d+)$/):entry.id.match(/^matthew(\d+)-(\d+)$/)
  if(expected){
   const alternate=entry.id==='matthew23-13'?' (WEB 23:14)':entry.id==='matthew23-14'?' (WEB 23:13)':''
   assert.equal(x.locator,(entry.book==='Ps'?'Psalm ':'Matthew ')+expected[1]+':'+expected[2]+alternate)
  }
  if(entry.book==='Mark'){
   const [,c,n]=entry.id.match(/^mark(\d+)-(\d+)$/)
   const locator=c==='8'&&n==='39'?'Mark 8:39 (DRC/VUL/CPDV); 9:1 (KJV/WEB)':c==='9'?'Mark 9:'+n+' (KJV/WEB); 9:'+(Number(n)-1)+' (DRC/VUL/CPDV)':'Mark '+c+':'+n
   assert.equal(x.locator,locator)
  }
  assert.ok(sources[x.basis]&&x.contextLocator)
  for(const k of ['summary','context','reflection','limits'])assert.ok(typeof x[k]==='string'&&x[k].length>20&&x[k].length<1100)
  assert.ok(x.phrases.length>=1&&x.phrases.length<=6&&x.phrases.every(pair=>pair.length===2&&pair.every(s=>typeof s==='string'&&s.length<=600)))
  assert.ok(x.readings.length<=6)
  assert.equal(new Set(x.readings.map(r=>r.sourceId)).size,x.readings.length)
  for(const r of x.readings){
   assert.ok(sources[r.sourceId]&&r.locator&&r.body&&r.limit&&['direct-commentary','context'].includes(r.relation))
  }
  for(const [k,s] of Object.entries(sources)){
   assert.equal(s.id,k);assert.ok(s.author&&s.title&&s.tradition&&s.edition)
   assert.match(s.url,/^https:\/\/[^/?#\\\s]+(?:[/?#]|$)/)
   assert.ok(!/[\\\s]/.test(s.url));assert.equal(new URL(s.url).username,'');assert.equal(new URL(s.url).password,'')
   assert.match(s.rights,/Link and original editorial paraphrase only/)
   assert.ok(Object.isFrozen(s))
  }
  assert.throws(()=>{x.phrases[0][1]='rewritten'},TypeError)
  assert.throws(()=>{x.readings[0].body='rewritten'},TypeError)
  assert.throws(()=>{entry.refs.drc='Ps.23.15'},TypeError)
 }
})
test('Psalm exemplar explains metaphors, preserves real named alternatives and rejects a guarantee of immediate relief',()=>{
 const p=psalms['psalm25-15']
 for(const word of ['eyes','attention','feet','snare','trust','immediately'])assert.match(p.summary,new RegExp(word,'i'))
 assert.match(p.context,/16–18/)
 assert.match(p.limits,/no timetable/)
 assert.equal(p.readings.length,4)
 assert.match(p.readings.find(r=>r.sourceId==='radak-psalm25-15').body,/sins or enemies/)
 assert.match(p.readings.find(r=>r.sourceId==='haydock-psalm24').locator,/Berthier/)
 assert.match(p.readings.find(r=>r.sourceId==='augustine-psalm25').limit,/later Christian/)
 assert.equal(psalmSources['augustine-psalm25'].url,'https://www.newadvent.org/fathers/1801025.htm')
})
test('Matthew explains actual claims without inferring guilt, forcing Jewish NT commentary or taking doctrinal sides',()=>{
 assert.match(matthew['matthew1-19'].limits,/guilt is not a fact/)
 assert.match(matthew['matthew1-20'].limits,/not make every personal dream/)
 const prophecy=matthew['matthew1-23']
 assert.equal(prophecy.readings.find(r=>r.sourceId==='rashi-isaiah7').relation,'context')
 assert.match(prophecy.readings.find(r=>r.sourceId==='rashi-isaiah7').limit,/not a statement about Matthew/)
 assert.match(prophecy.summary,/not identical/)
 assert.match(matthew['matthew1-25'].limits,/does not, by itself, prove or disprove/)
 assert.match(matthewSources['calvin-matthew1'].edition,/William Pringle/)
 for(const e of meaningEditions)assert.match(db.get('Matt.1.25')[e],e==='vul'?/primogenitum/i:/first[ -]?born/i)
})
test('Matthew genealogy has all 85 actual native anchors without erasing textual boundary and name variants',()=>{
 assert.equal(Object.keys(genealogy).length,17)
 for(let i=1;i<=17;i++){
  const x=genealogy['matthew1-'+i]
  assert.ok(validVerseMeaningRecord(x,genealogySources))
  for(const e of meaningEditions)assert.equal(verseMeaningAt(db,'Matt.1.'+i,e)?.id,'matthew1-'+i)
 }
 assert.match(db.get('Matt.1.5').vul,/David regem/)
 assert.doesNotMatch(db.get('Matt.1.6').vul,/Jesse/)
 for(const e of ['drc','cpdv','kjv','web'])assert.match(db.get('Matt.1.6')[e],/Jesse/)
 assert.match(genealogy['matthew1-5'].limits,/Latin verse boundary differs/)
 assert.match(genealogy['matthew1-6'].limits,/split across verses 5–6/)
 for(const e of meaningEditions)assert.match(db.get('Matt.1.7')[e],/Asa/)
 assert.match(genealogy['matthew1-7'].summary,/Asa/)
 assert.match(db.get('Matt.1.10').cpdv,/Amos/)
 for(const e of ['drc','vul','kjv','web'])assert.match(db.get('Matt.1.10')[e],/Amon/)
 assert.match(genealogy['matthew1-10'].limits,/do not identify that king/)
 assert.match(genealogy['matthew1-16'].readings.find(r=>r.sourceId==='calvin-matthew1-genealogy').locator,/Introductory paired genealogy discussion/)
 assert.match(genealogy['matthew1-17'].limits,/proposals/)
})
test('Matthew 2–8 integrate every exact reviewed native row and semantic Beatitudes mapping',async()=>{
 const intake=JSON.parse(readFileSync(new URL('../docs/matthew2-4-anchors.json',import.meta.url),'utf8'))
 assert.equal(intake.length,65)
 for(const x of intake)assert.deepEqual(verseMeaningManifest.find(a=>a.id===x.id)?.refs,x.refs)
 for(const [chapter,count] of [[2,23],[3,17],[4,25],[5,48],[6,34],[7,29],[8,34]]){
  const entries=verseMeaningManifest.filter(x=>x.shard==='matthew'+chapter)
  assert.equal(entries.length,count)
  for(const x of entries)for(const e of meaningEditions){
   assert.ok(db.get(x.refs[e])?.[e])
   assert.equal(verseMeaningAt(db,x.refs[e],e),x)
   assert.equal(x.status,'independently-reviewed')
   assert.equal(x.publication,null)
  }
 }
 for(const e of meaningEditions){
  const latin=['drc','vul','cpdv'].includes(e)
  const mourning=verseMeaningAt(db,'Matt.5.'+(latin?5:4),e),meek=verseMeaningAt(db,'Matt.5.'+(latin?4:5),e)
  assert.equal(mourning.id,'matthew5-4');assert.equal(meek.id,'matthew5-5')
  const a=await loadVerseMeaning(mourning),b=await loadVerseMeaning(meek)
  assert.match(a.record.summary,/mourn/i);assert.match(b.record.summary,/meek/i)
  assert.equal(a.record.locator,'Matthew 5:4');assert.equal(b.record.locator,'Matthew 5:5')
  assert.match(db.get(mourning.refs[e])[e],e==='vul'?/lugent/:/mourn/i)
  assert.match(db.get(meek.refs[e])[e],e==='vul'?/mites/:/meek|gentle/i)
 }
})
test('Matthew 9–28 exact reviewed native coverage, including combined petition and reversed woes',async()=>{
 const counts=[38,42,30,50,58,36,39,28,27,35,30,34,46,46,39,51,46,75,66,20]
 const audited=[11,12,13,17,18,19,23,24,25]
 for(const c of audited){
  const intake=JSON.parse(readFileSync(new URL('../docs/matthew'+c+'-anchors.json',import.meta.url),'utf8'))
  for(const x of intake)assert.deepEqual(verseMeaningManifest.find(a=>a.id===x.id)?.refs,x.refs)
 }
 for(const [i,count] of counts.entries()){
  const c=i+9,entries=verseMeaningManifest.filter(x=>x.shard==='matthew'+c)
  assert.equal(entries.length,count)
  for(const e of meaningEditions){
   const latin=['drc','vul','cpdv'].includes(e)
   const actual=db.books.find(b=>b.code==='Matt').chapters.find(ch=>ch.c===c).rows.filter(r=>r[e]).map(r=>r.id)
   const anchors=entries.map(x=>x.refs[e]).filter(Boolean)
   assert.deepEqual(anchors.slice().sort(),actual.slice().sort())
   for(const x of entries){
    assert.equal(x.status,'independently-reviewed');assert.equal(x.publication,null)
    if(x.refs[e]===null){assert.equal(x.id,'matthew17-15');assert.ok(latin)}
    else assert.equal(verseMeaningAt(db,x.refs[e],e),x)
   }
  }
 }
 for(const e of meaningEditions){
  const latin=['drc','vul','cpdv'].includes(e)
  const combined=verseMeaningAt(db,'Matt.17.14',e)
  assert.equal(combined.id,'matthew17-14')
  assert.equal(verseMeaningAt(db,'Matt.17.15',e).id,latin?'matthew17-16':'matthew17-15')
  assert.equal(verseMeaningAt(db,'Matt.17.'+(latin?23:24),e).id,'matthew17-24')
  assert.equal(verseMeaningAt(db,'Matt.17.'+(latin?26:27),e).id,'matthew17-27')
  if(latin)assert.equal(verseMeaningAt(db,'Matt.17.27',e),null)
  const a=verseMeaningAt(db,'Matt.23.'+(e==='web'?14:13),e),b=verseMeaningAt(db,'Matt.23.'+(e==='web'?13:14),e)
  assert.equal(a.id,'matthew23-13');assert.equal(b.id,'matthew23-14')
  assert.match((await loadVerseMeaning(a)).record.summary,/barring others from the kingdom/i)
  assert.match((await loadVerseMeaning(b)).record.summary,/widow/i)
  assert.equal(verseMeaningAt(db,'Matt.26.1',e).id,'matthew26-1')
  assert.equal(verseMeaningAt(db,'Matt.28.20',e).id,'matthew28-20')
  assert.equal(verseMeaningAt(db,'Mark.1.1',e)?.id,'mark1-1')
  assert.equal(verseMeaningAt(db,'Luke.1.1',e)?.id,'luke1-1')
  assert.equal(verseMeaningAt(db,'John.1.1',e)?.id,'john1-1')
 }
})
test('Mark complete exact native rows match independently reviewed intake and no guessed cross-chapter anchors',async()=>{
 const counts=[45,28,35,41,43,56,37,39,49,52,33,44,37,72,47,20]
 const mark=verseMeaningManifest.filter(x=>x.book==='Mark')
 assert.equal(mark.length,678)
 assert.equal(mark.reduce((n,x)=>n+Object.values(x.refs).filter(Boolean).length,0),3387)
 for(let c=1;c<=16;c++){
  const intake=JSON.parse(readFileSync(new URL('../docs/mark'+c+'-anchors.json',import.meta.url),'utf8'))
  const entries=mark.filter(x=>x.shard==='mark'+c)
  assert.equal(entries.length,counts[c-1])
  assert.deepEqual(entries.map(x=>[x.id,x.refs]),intake.map(x=>[x.id,x.refs]))
  for(const x of entries){
   assert.equal(x.status,'independently-reviewed');assert.equal(x.publication,null)
   assert.ok(validMeaningStatus(x))
   const {record}=await loadVerseMeaning(x)
   if(c===16&&Number(x.id.split('-')[1])>=9)assert.match(record.limits,/traditional longer ending.*all five bundled editions/)
  }
 }
 const rows=db.books.find(x=>x.code==='Mark').chapters.flatMap(c=>c.rows)
 let nulls=0
 for(const e of meaningEditions){
  const latin=['drc','vul','cpdv'].includes(e)
  const actual=rows.filter(r=>r[e]).map(r=>r.id).sort()
  const refs=mark.map(x=>x.refs[e]).filter(Boolean).sort()
  assert.deepEqual(refs,actual);assert.equal(refs.length,latin?677:678)
  for(const x of mark){
   if(x.refs[e]===null){nulls++;assert.equal(x.id,'mark4-41');assert.ok(latin)}
   else assert.equal(verseMeaningAt(db,x.refs[e],e),x)
  }
  assert.equal(verseMeaningAt(db,'Mark.4.40',e)?.id,'mark4-40')
  assert.equal(verseMeaningAt(db,'Mark.4.41',e)?.id??null,latin?null:'mark4-41')
  assert.equal(verseMeaningAt(db,'Mark.8.38',e)?.id,'mark8-38')
  assert.equal(verseMeaningAt(db,'Mark.8.39',e)?.id??null,latin?'mark8-39':null)
  assert.equal(verseMeaningAt(db,'Mark.9.1',e)?.id,latin?'mark9-2':'mark8-39')
  assert.equal(verseMeaningAt(db,'Mark.9.2',e)?.id,latin?'mark9-3':'mark9-2')
  assert.equal(verseMeaningAt(db,'Mark.9.'+(latin?49:50),e)?.id,'mark9-50')
  if(latin)assert.equal(verseMeaningAt(db,'Mark.9.50',e),null)
  assert.match((await loadVerseMeaning(verseMeaningAt(db,latin?'Mark.8.39':'Mark.9.1',e))).record.summary,/kingdom coming in power/)
  assert.match((await loadVerseMeaning(verseMeaningAt(db,latin?'Mark.9.1':'Mark.9.2',e))).record.summary,/transfigured/)
  assert.equal(verseMeaningAt(db,'Mark.16.20',e)?.id,'mark16-20')
 }
 assert.equal(nulls,3)
})
test('Coverage ledger is reproducible, exact native edition denominators and no inflated source-review/publication counts',()=>{
 const x=makeVerseMeaningCoverage(),onDisk=readFileSync(new URL('../docs/verse-meaning-coverage.json',import.meta.url),'utf8')
 assert.equal(renderCoverage(x),onDisk,'regenerate ledger after adding audited entries')
 assert.deepEqual(JSON.parse(onDisk),x)
 assert.deepEqual(x.availableBooks,[73,73,73,66,66])
 assert.deepEqual(x.availableChapters,[1334,1334,1334,1189,1189])
 assert.deepEqual(x.newTestamentAvailableChapters,[260,260,260,260,260])
 assert.equal(x.books.length,73);assert.equal(x.books.slice(46).length,27)
 const m=x.books.find(x=>x.book==='Matt'),mark=x.books.find(x=>x.book==='Mark'),luke=x.books.find(x=>x.book==='Luke'),john=x.books.find(x=>x.book==='John'),acts=x.books.find(x=>x.book==='Acts'),lev=x.books.find(x=>x.book==='Lev'),num=x.books.find(x=>x.book==='Num'),exod=x.books.find(x=>x.book==='Exod'),deut=x.books.find(x=>x.book==='Deut'),gen=x.books.find(x=>x.book==='Gen')
 assert.equal(john.chapterCount,21);assert.equal(acts.chapterCount,28);assert.equal(lev.chapterCount,27);assert.equal(num.chapterCount,36);assert.equal(exod.chapterCount,40);assert.equal(deut.chapterCount,34);assert.equal(gen.chapterCount,50)
 assert.equal(luke.chapterCount,24)
 assert.equal(mark.chapterCount,16)
 assert.equal(m.chapterCount,28)
 assert.equal(verseMeaningManifest.filter(v=>v.book==='Matt').length,1071)
 assert.equal(verseMeaningManifest.length,10645)
 assert.equal(verseMeaningManifest.filter(v=>v.book==='Matt').reduce((n,v)=>n+Object.values(v.refs).filter(Boolean).length,0),5352)
 assert.equal(verseMeaningManifest.reduce((n,v)=>n+Object.values(v.refs).filter(Boolean).length,0),53169)
 for(const [i,e] of meaningEditions.entries()){
  assert.equal(m.totals[i][0],i<3?1070:1071)
  assert.equal(mark.totals[i][0],i<3?677:678)
  assert.equal(mark.totals[i][6],mark.totals[i][0]);assert.equal(mark.totals[i][9],0)
  assert.equal(luke.totals[i][0],e==='web'?1150:1151)
  assert.equal(luke.totals[i][6],luke.totals[i][0]);assert.equal(luke.totals[i][9],0)
  for(const [status,col] of [['draft',4],['source-checked',5],['independently-reviewed',6],['published',7],['withdrawn',8]]){
   const rows=verseMeaningManifest.filter(v=>v.status===status&&v.refs[e]!==null)
   assert.equal(x.totals[i][col],rows.length)
   assert.equal(m.totals[i][col],rows.filter(v=>v.book==='Matt').length)
   assert.equal(mark.totals[i][col],rows.filter(v=>v.book==='Mark').length)
   assert.equal(luke.totals[i][col],rows.filter(v=>v.book==='Luke').length)
   assert.equal(john.totals[i][col],rows.filter(v=>v.book==='John').length)
   assert.equal(acts.totals[i][col],rows.filter(v=>v.book==='Acts').length)
   assert.equal(lev.totals[i][col],rows.filter(v=>v.book==='Lev').length)
   assert.equal(num.totals[i][col],rows.filter(v=>v.book==='Num').length)
   assert.equal(exod.totals[i][col],rows.filter(v=>v.book==='Exod').length)
   assert.equal(deut.totals[i][col],rows.filter(v=>v.book==='Deut').length)
   assert.equal(gen.totals[i][col],rows.filter(v=>v.book==='Gen').length)
   assert.equal(x.newTestamentTotals[i][col],rows.filter(v=>db.get(v.refs[e]).b>=46).length)
  }
  assert.equal(m.totals[i][6],i<3?1070:1071)
  assert.equal(m.totals[i][9],0)
  assert.deepEqual(john.totals[i][0],e==='cpdv'?880:879)
  assert.equal(john.totals[i][6],john.totals[i][0]);assert.equal(john.totals[i][9],0)
  assert.equal(acts.totals[i][0],e==='kjv'?1007:1004);assert.equal(acts.totals[i][6],acts.totals[i][0]);assert.equal(acts.totals[i][9],0)
  assert.equal(lev.totals[i][0],i<3?858:859);assert.equal(lev.totals[i][6],lev.totals[i][0]);assert.equal(lev.totals[i][9],0)
  assert.equal(num.totals[i][0],1288);assert.equal(num.totals[i][6],1288);assert.equal(num.totals[i][9],0)
  assert.equal(exod.totals[i][0],i<3?1211:1213);assert.equal(exod.totals[i][6],exod.totals[i][0]);assert.equal(exod.totals[i][9],0)
  assert.equal(deut.totals[i][0],959);assert.equal(deut.totals[i][6],959);assert.equal(deut.totals[i][9],0)
  assert.equal(gen.totals[i][0],i<3?1530:1533);assert.equal(gen.totals[i][6],gen.totals[i][0]);assert.equal(gen.totals[i][9],0)
  assert.equal(x.totals[i][6],[10630,10630,10631,10641,10637][i])
  assert.equal(x.totals[i][7],0)
  assert.equal(x.totals[i][9],x.totals[i][0]-x.totals[i][5]-x.totals[i][6]-x.totals[i][7])
  for(const book of x.books)for(const row of book.chapters){
   const v=row[i+1]
   assert.equal(v[0],v[5]+v[6]+v[7]+v[9])
  }
 }
 for(const row of x.anchors)for(const e of meaningEditions){
  const hash=row.witnessSHA256[e]
  if(row.refs[e]===null)assert.equal(hash,null)
  else assert.match(hash,/^[0-9a-f]{64}$/)
 }
})

test('Review and publication status cannot be inferred from a source check or release-like label',()=>{
 const previous=verseMeaningManifest[0]
 assert.ok(validMeaningStatus(previous))
 const m={...previous,status:'source-checked',reviewed:null,publication:null}
 assert.ok(validMeaningStatus(m))
 for(const status of ['draft','independently-reviewed','published','invalid'])assert.equal(validMeaningStatus({...m,status}),false)
 const review={date:'2027-01-02',artifact:'a'.repeat(40),scope:'Independent source and edition verification'}
 assert.equal(validMeaningStatus({...m,status:'independently-reviewed',reviewed:{...review,artifact:'latest'}}),false)
 assert.ok(validMeaningStatus({...m,status:'independently-reviewed',reviewed:review}))
 assert.equal(validMeaningStatus({...m,status:'published',reviewed:review}),false)
 assert.ok(validMeaningStatus({...m,status:'published',reviewed:review,publication:{date:'2027-01-03',artifact:'b'.repeat(40),release:'synthetic-release'}}))
})

test('Local source pack validation fails closed on wrong source/ambiguous URL and permits honest perspective gaps',()=>{
 const x=psalms['psalm25-15'],basis=x.basis
 assert.ok(validVerseMeaningRecord(x,psalmSources))
 assert.ok(validVerseMeaningRecord({...x,readings:[]},psalmSources))
 assert.equal(validVerseMeaningRecord({...x,readings:[{...x.readings[0],sourceId:'__proto__'}]},psalmSources),false)
 for(const url of ['http://example.invalid/','https:///example.invalid/','https://user@example.invalid/','https://example.invalid/\\other','javascript:alert(1)'])assert.equal(validVerseMeaningRecord(x,{...psalmSources,[basis]:{...psalmSources[basis],url}}),false)
})
