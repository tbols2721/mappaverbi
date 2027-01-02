// Exact, small routing manifest. No commentary text or network is loaded in Read.
// Entries are manually audited against the bundled native edition rows. Never
// infer exact editorial coverage from db.parallel(), which is a reading aid.
export const meaningEditions=Object.freeze(['drc','vul','cpdv','kjv','web'])
export const reviewStatuses=Object.freeze(['draft','source-checked','independently-reviewed','published','withdrawn'])
const frozen=x=>{if(x&&typeof x==='object'){Object.values(x).forEach(frozen);Object.freeze(x)}return x}
const ps=n=>({id:'psalm25-'+n,book:'Ps',shard:'psalm25',refs:{drc:'Ps.24.'+n,vul:'Ps.24.'+n,cpdv:'Ps.24.'+n,kjv:'Ps.25.'+n,web:'Ps.25.'+n}})
const mt=n=>({id:'matthew1-'+n,book:'Matt',shard:n<=17?'matthew1genealogy':'matthew1',refs:Object.fromEntries(meaningEditions.map(e=>[e,'Matt.1.'+n]))})
// Publication and independent review are separate evidence events, never
// silently promoted by a source check or by rendering in a development build.
const firstReview={date:'2027-01-01',artifact:'d95fa42f605b648eb5acf75b6ae6954012974fcc',scope:'Independent agent source, actual native-edition anchor and interface regression review; not human scholarly or owner review.'}
const reviewedEntry=x=>({...x,status:'independently-reviewed',revision:'1',checked:'2027-01-01',reviewed:firstReview,publication:null})
const genealogyReview={date:'2027-01-01',artifact:'52482365e2cb060c867bbf2c8d0eefa13dffff34',scope:'Independent agent source and locator checks, actual edition anchors and integrated mobile/Research verification; not human scholarly or owner review.'}
const genealogyEntry=x=>({...x,status:'independently-reviewed',revision:'1',checked:'2027-01-01',reviewed:genealogyReview,publication:null})
const latinEditions=new Set(['drc','vul','cpdv'])
const chapterReview=(artifact,scope)=>({date:'2027-01-01',artifact,scope:scope+' Independently checked by an agent, not human scholarly or owner review.'})
const earlyNarrativeReview=chapterReview('4fc529f13e4740c900aa956da499c0a1c52e5d0c','Matthew 2–4 source locators, original wording and exact native edition rows.')
const sermonReview=chapterReview('a64c57d056b497b6e0942c13b8f51b06e1d0aa4a','Matthew 5–7 source locators, historical contexts, textual variants and semantic Beatitudes alignment.')
const chapter8Review=chapterReview('8c80b0d51b508909119c398a219c1b495da53e4d','Matthew 8 source locators, native edition rows, historical polemic boundaries and medical-claim limits.')
const missionReview=chapterReview('1e868ff7f3918b9a16d9e46414ae9f9165a06bcf','Matthew 9–10 actual source locators, edition distinctions and medical/polemic boundaries.')
const parableReview=chapterReview('f7b46d0334f35cb946bd210230102ed3d906094a','Matthew 11–13 corrected source locators, exact anchors and historical context.')
const authorityReview=chapterReview('ab9583958b67325aa1bc1797872a7ca82a0c3da1','Matthew 14–16 source fidelity, exact native slots, distinct historical, Jewish and Christian authority readings.')
const discipleshipReview=chapterReview('dd4dacec4bcd136b9a997709c97d7619f3a715c1','Matthew 17–19 corrected source claims and semantic edition mappings, safeguards on medical and coercive readings.')
const jerusalemReview=chapterReview('1f75712ad1b9f14db8253d6b11d88cebbf35b6cb','Matthew 20–22 exact native rows, source fidelity, historical and legal boundaries.')
const discourseReview=chapterReview('4be7e69851fcd3d2f3b1b56a0756eeef65f49fee','Matthew 23–25 precise source locators, native mappings and historical/theological limits.')
const passionReview=chapterReview('fa0430b9e190008ede08f5c451b642a3d8947cad','Matthew 26–28 exact reviewed source locators, textual distinctions, historical limits and named reception.')
// Chapter counts and all same-number native mappings were checked against
// the actual bundled rows and the source-specific editorial audit.
// In Matthew 5 the Latin-family order of mourning and meekness is reversed.
// Do not assign a guide by matching its source-locator numeral alone.
const laterChapter=(chapter,length,reviewed)=>Array.from({length},(_,i)=>{
 const n=i+1
 return {id:'matthew'+chapter+'-'+n,book:'Matt',shard:'matthew'+chapter,
 refs:Object.fromEntries(meaningEditions.map(e=>{
  // Matthew 17:14 combines the approach and petition in the Latin family;
  // the distinct petition record has no separate native anchor there.
  if(chapter===17&&latinEditions.has(e)&&n===15)return [e,null]
  let native=n
  if(chapter===5&&latinEditions.has(e)&&(n===4||n===5))native=9-n
  if(chapter===17&&latinEditions.has(e)&&n>=16)native=n-1
  if(chapter===23&&e==='web'&&(n===13||n===14))native=27-n
  return [e,'Matt.'+chapter+'.'+native]
 })),status:'independently-reviewed',revision:'1',checked:'2027-01-01',reviewed,publication:null}
})
// Mark semantic units and their explicit native-edition differences.
// The reviewed intake manifests (docs/markN-anchors.json) are the test oracle:
// compare every ref, not just the aggregate count or a same-number lookup.
const markLengths=[45,28,35,41,43,56,37,39,49,52,33,44,37,72,47,20]
const markReviews=[
 '1f38725e3b64162fde5ffbd711458fe258f6911d','1f38725e3b64162fde5ffbd711458fe258f6911d','1f38725e3b64162fde5ffbd711458fe258f6911d','1f38725e3b64162fde5ffbd711458fe258f6911d',
 'fed43bad747fc71fdef5ca3bd75546cf0226992c','d803bd6c4592b8821dbc4c9379825f222c686e27','45dfa7a68decc91fbf1351243fbf77dcd16cf54b','45dfa7a68decc91fbf1351243fbf77dcd16cf54b',
 'ee23c860a8848490736b9dd37e87b745ca6aa174','66d6c9ce09ac302fb333916b1979d3b14575b9c5','d90ec9daa98248fff9e4566ebbcbba568d77afff','4c56ecc14569d879534c89114117d32e3959bb6f',
 'a95c874d20d212a12ac2b685054b5687a66f80a9','850461bf4a89ae4a5f9d51f6fe33bd758ff3b434','ba0dd5221816298b84eb213ee83fc4178ed79f8d','0416bb7120f51592e61b31ac1589664987c612ec'
]
const markChapter=(chapter,length,artifact)=>{
 const reviewed=chapterReview(artifact,'Mark '+chapter+' exact source locators, original editorial claims, native edition mapping and interpretation limits.')
 return Array.from({length},(_,i)=>{
  const n=i+1+(chapter===9?1:0)
  return {id:'mark'+chapter+'-'+n,book:'Mark',shard:'mark'+chapter,
   refs:Object.fromEntries(meaningEditions.map(e=>{
    const latin=latinEditions.has(e)
    // Mark4:40 combines two semantic clauses in the Latin family.
    if(chapter===4&&n===41&&latin)return [e,null]
    // The kingdom saying ends Latin chapter8 but opens English chapter9.
    if(chapter===8&&n===39&&!latin)return [e,'Mark.9.1']
    if(chapter===9&&latin)return [e,'Mark.9.'+(n-1)]
    return [e,'Mark.'+chapter+'.'+n]
   })),status:'independently-reviewed',revision:'1',checked:'2027-01-01',reviewed,publication:null}
 })
}
// Exact Luke intake witness: docs/luke-full-native-ledger.json. All
// selectable native rows match their chapter and verse, except the single
// unavailable WEB 17:36. Do not borrow another edition or adjacent row.
const lukeLengths=[80,52,38,44,39,49,50,56,62,42,54,59,35,35,32,31,37,43,48,47,38,71,56,53]
const lukeReview=chapterReview('04d358cd056978fe263582971b5ce37d8b2211cd','Luke 1–24 source locators, textual variants, original editorial explanations, exact native witness hashes and explicitly unavailable WEB Luke 17:36.')
const lukeChapter=(chapter,length)=>Array.from({length},(_,i)=>{
 const n=i+1
 return {id:'luke'+chapter+'-'+n,book:'Luke',shard:'luke'+chapter,
 refs:Object.fromEntries(meaningEditions.map(e=>[e,chapter===17&&n===36&&e==='web'?null:'Luke.'+chapter+'.'+n])),
 status:'independently-reviewed',revision:'1',checked:'2027-01-01',reviewed:lukeReview,publication:null}
})
// Exact John source review witness; the two split/merged boundaries below
// preserve one guide per selectable native row rather than guessing same numbers.
const johnLengths=[51,25,36,54,47,72,53,59,41,42,57,50,38,31,27,33,26,40,42,31,25]
const johnReview=chapterReview('d9f8ca61ec984cc65ea59d660fbd8aef32e2db9b','John 1–21 source-specific locators, original editorial meanings, semantic edition mapping and exact native row coverage with four explicit null mappings.')
const johnChapter=(chapter,length)=>Array.from({length},(_,i)=>{
 const n=i+1
 return {id:'john'+chapter+'-'+n,book:'John',shard:'john'+chapter,
 refs:Object.fromEntries(meaningEditions.map(e=>{
  const latin=latinEditions.has(e)
  // KJV/WEB 6:51 includes the separate Latin-family 6:52 promise.
  if(chapter===6&&n===52&&!latin)return [e,null]
  if(chapter===6&&n>=53&&!latin)return [e,'John.6.'+(n-1)]
  // DRC/VUL end chapter 11 at 56, with both question and command.
  if(chapter===11&&n===57&&(e==='drc'||e==='vul'))return [e,null]
  return [e,'John.'+chapter+'.'+n]
 })),status:'independently-reviewed',revision:'1',checked:'2027-01-01',reviewed:johnReview,publication:null}
})
// Acts intake maps each selectable native row to its exact semantic guide.
// docs/actsN-anchors.json are independent explicit crosswalk oracles;
// the compact rules below are tested against every anchor and source witness.
const actsLengths=[26,47,26,37,42,15,60,40,43,48,30,25,52,28,41,40,34,28,41,38,40,30,35,27,27,32,44,31]
const actsReviewArtifacts=[
 '307ae6bec0506a8b2e1bb355391a9f59e6231966','8e28e42686531ad242e71db5cc2d7e3f7014e890','8e28e42686531ad242e71db5cc2d7e3f7014e890',
 ...Array(9).fill('1ba18456b4904c7956ba2d00cdc51c771368acb4'),
 'a974bcbf0a87526cad5dc90769e06b615199ad4d','b7082cec8b4a5a324cbedf0e151e34d8687cfc47',
 '0c8979daa50cdc2066d2fc57feac2dcc5b588d62','0c8979daa50cdc2066d2fc57feac2dcc5b588d62',
 'b7082cec8b4a5a324cbedf0e151e34d8687cfc47','b7082cec8b4a5a324cbedf0e151e34d8687cfc47','b7082cec8b4a5a324cbedf0e151e34d8687cfc47',
 '293ae8109e0f6316c839fa7ac4f7cae813dd3ca4','293ae8109e0f6316c839fa7ac4f7cae813dd3ca4',
 ...Array(7).fill('c7da8bfd8cbe8ba4c3784b53feae306eaee21fed')
]
const actsChapter=(chapter,length)=>{
 const checked=chapter<=4?'2027-01-01':'2027-01-02'
 // This date is the consolidated independent receipt readback, not a
 // claimed earlier human review or publication date.
 const reviewed={date:'2027-01-02',artifact:actsReviewArtifacts[chapter-1],scope:'Acts '+chapter+' source and exact native-edition review receipt, including reviewed corrective postimages. Independent agent review; not human scholarly or owner review.'}
 const suffixes=Array.from({length},(_,i)=>i+1)
 if(chapter===8)suffixes.splice(7,0,'7-heal')
 return suffixes.map(n=>({id:'acts'+chapter+'-'+n,book:'Acts',shard:'acts'+chapter,refs:Object.fromEntries(meaningEditions.map(e=>{
  const latin=latinEditions.has(e)
  if(chapter===8&&n==='7-heal')return [e,e==='drc'||e==='cpdv'?'Acts.8.8':null]
  if(chapter===8&&n===8&&(e==='drc'||e==='cpdv'))return [e,null]
  if((chapter===8&&n===37||chapter===15&&n===34||chapter===24&&n===7)&&e==='web')return [e,null]
  if(latin&&(chapter===7&&n===56||chapter===14&&n===7||chapter===19&&n===41))return [e,null]
  const v=latin&&(chapter===7&&n>56||chapter===14&&n>7)?n-1:n
  return [e,'Acts.'+chapter+'.'+v]
 })),status:'independently-reviewed',revision:'1',checked,reviewed,publication:null}))
}
// Leviticus describes each actual bundled native row, not an inferred
// universal semantic equivalence. The reviewed raw inventory is the oracle.
const leviticusLengths=[17,16,17,35,19,30,38,36,24,20,47,8,59,57,33,34,16,30,37,27,24,33,44,23,55,46,34]
const leviticusReviewArtifacts=[
 ...Array(10).fill('49047a1093cc8916315eed709a85641b0b852070'),
 'caa92f45c8a6ef7f00b798ccf18a44805b62adce',
 ...Array(5).fill('94f4e769f207c8f7bf0d32829f0ff024ec3d0836'),
 ...Array(3).fill('8e16c60f84b497711a75002bf7d569d6f6445ffc'),
 ...Array(2).fill('590782eade3a4b1bb70cc829002d6fa9a1cc1105'),
 '26f020f9d3aaaed7ab7f1ba2e3238256dc4cf863','1bb027c10e8656e924aa21673dbde770e544d82b',
 ...Array(4).fill('8c0f56e73c29603ba3d83b2d51dd3e028f33a226')
]
const leviticusChapter=(chapter,length)=>{
 const reviewed={date:'2027-01-02',artifact:leviticusReviewArtifacts[chapter-1],scope:'Leviticus '+chapter+' source and exact native row review, including independent corrective postimages. Independent agent review; not human scholarly or owner review.'}
 return Array.from({length},(_,i)=>{
  const n=i+1
  return {id:'leviticus'+chapter+'-'+n,book:'Lev',shard:'leviticus'+chapter,
   refs:Object.fromEntries(meaningEditions.map(e=>[e,chapter===26&&n===46&&latinEditions.has(e)?null:'Lev.'+chapter+'.'+n])),
   status:'independently-reviewed',revision:'1',checked:'2027-01-02',reviewed,publication:null}
 })
}
// Numbers compact native crosswalk, exhaustively checked against the independent
// full ledger: no guessed alignment. English = KJV/WEB for these boundaries.
const numbersLengths=[54,34,51,49,31,27,89,26,23,36,35,15,34,45,41,50,13,32,22,30,35,41,30,25,18,65,23,31,39,17,54,42,56,29,34,13]
const numbersReviewArtifacts=[
 ...Array(8).fill('0cab53fef778926ee400fc3b0d7527469d6fe832'),
 '035dfa4a936003940b7f35dc52349aac01c0f568','f928991fa2182e7324aa10809b50bb90618cd1ae',
 ...Array(4).fill('5e731172fae562b69551fac728a366346e398da0'),
 ...Array(5).fill('0cab53fef778926ee400fc3b0d7527469d6fe832'),
 ...Array(3).fill('5c61edb16a479490816c3ec87f148732f96ef600'),
 ...Array(2).fill('19cbb662efb8d0423753c1fb7944b5303f3b1365'),
 ...Array(3).fill('e1173469aee859afb9b6eb43478d0d50b2678f95'),
 '4c53f93354b2c3f011e3a2d0f9197b3ec18995f9','5f5017ceabbda66d4746358e50301a014bfab348','4c53f93354b2c3f011e3a2d0f9197b3ec18995f9',
 ...Array(6).fill('f4b6228d4a928b254b38dd75f869a087759b5fdb')
]
const numbersChapter=(chapter,length)=>{
 const reviewed={date:'2027-01-02',artifact:numbersReviewArtifacts[chapter-1],scope:'Numbers '+chapter+' exact source receipt and native crosswalk review, including independently reviewed corrective postimages. Independent agent, not human scholarly or owner review.'}
 const suffixes=Array.from({length},(_,i)=>i+1)
 if(chapter===27)suffixes.splice(7,0,'8a')
 return suffixes.map(n=>({id:'numbers'+chapter+'-'+n,book:'Num',shard:'numbers'+chapter,
  refs:Object.fromEntries(meaningEditions.map(e=>{
   const latin=latinEditions.has(e)
   if(chapter===11&&n===35&&latin||chapter===20&&n===29&&!latin||chapter===27&&n===4&&latin)return [e,null]
   if(chapter===27&&n==='8a')return [e,latin?'Num.27.7':null]
   if(!latin&&chapter===13)return [e,n===1?'Num.12.16':'Num.13.'+(n-1)]
   if(!latin&&chapter===30)return [e,n===1?'Num.29.40':'Num.30.'+(n-1)]
   const v=!latin&&chapter===20&&n===30||latin&&chapter===27&&n>=5&&n<=7?n-1:n
   return [e,'Num.'+chapter+'.'+v]
  })),status:'independently-reviewed',revision:'1',checked:'2027-01-02',reviewed,publication:null}))
}
// Exodus compact exact native crosswalk, verified against all source ledger rows.
// Chapter40 Latin-family combines KJV/WEB 13–15 into its native verse13.
const exodusLengths=[22,25,22,31,23,30,25,32,35,29,10,51,22,31,27,36,16,27,25,26,36,31,33,18,40,37,21,43,46,38,18,35,23,35,35,38,29,31,43,38]
const exodusReview={date:'2027-01-02',artifact:'90a1cc8954adbb7d001d1dd85e044e624fcadc27',scope:'Final consolidated independent agent review of Exodus source locators, interpretation boundaries and all native crosswalk rows, including corrected source postimages; not human scholarly or owner review.'}
const exodusChapter=(chapter,length)=>Array.from({length},(_,i)=>{
 const n=i+1
 return {id:'exodus'+chapter+'-'+n,book:'Exod',shard:'exodus'+chapter,
 refs:Object.fromEntries(meaningEditions.map(e=>{
  const latin=latinEditions.has(e)
  if(chapter===40&&latin&&(n===14||n===15))return [e,null]
  return [e,'Exod.'+chapter+'.'+(chapter===40&&latin&&n>=16?n-2:n)]
 })),status:'independently-reviewed',revision:'1',checked:'2027-01-02',reviewed:exodusReview,publication:null}
})
// Deuteronomy's five bundled editions have identical native-number slots,
// verified against the independent native inventory. External Hebrew/NABRE
// citations have separate numbering; never use them as app-native mappings.
const deuteronomyLengths=[46,37,29,49,33,25,26,20,29,22,32,32,18,29,23,22,20,22,21,20,23,30,25,22,19,19,26,68,29,20,30,52,29,12]
const deuteronomyReview={date:'2027-01-02',artifact:'412f52c69d8ca0dbcbea082e644280f3fbcdee6e',scope:'Final consolidated independent agent source review, exact native witness inventory and corrected source postimages; not human scholarly or owner review.'}
const deuteronomyChapter=(chapter,length)=>Array.from({length},(_,i)=>{
 const n=i+1
 return {id:'deuteronomy'+chapter+'-'+n,book:'Deut',shard:'deuteronomy'+chapter,
 refs:Object.fromEntries(meaningEditions.map(e=>[e,'Deut.'+chapter+'.'+n])),
 status:'independently-reviewed',revision:'1',checked:'2027-01-02',reviewed:deuteronomyReview,publication:null}
})
// Genesis compact native crosswalk checked against the exact source anchors.
// KJV/WEB retain three distinct clauses absent separately in the Latin family.
const genesisLengths=[31,25,24,26,32,22,24,22,29,32,32,20,18,24,21,16,27,33,38,18,34,24,20,67,34,35,46,22,35,43,55,32,20,31,29,43,36,30,23,23,57,38,34,34,28,34,31,22,33,26]
const genesisReview={date:'2027-01-02',artifact:'6bb19885f91ff5923be5f6a65c7d5bbc1bbd169f',scope:'Final consolidated independent agent review of original Genesis explanations, source metadata, exact edition-native witnesses and corrected source postimages; not human scholarly or owner review.'}
const genesisChapter=(chapter,length)=>Array.from({length},(_,i)=>{
 const n=i+1
 return {id:'genesis'+chapter+'-'+n,book:'Gen',shard:'genesis'+chapter,
 refs:Object.fromEntries(meaningEditions.map(e=>{
  const latin=latinEditions.has(e)
  if(latin&&(chapter===5&&n===32||chapter===49&&n===32||chapter===50&&n===23))return [e,null]
  return [e,'Gen.'+chapter+'.'+(latin&&(chapter===49&&n===33||chapter===50&&n>=24)?n-1:n)]
 })),status:'independently-reviewed',revision:'1',checked:'2027-01-02',reviewed:genesisReview,publication:null}
})
export const verseMeaningManifest=frozen([
 ...[14,15,16].map(ps).map(reviewedEntry),
 ...Array.from({length:17},(_,i)=>mt(i+1)).map(genealogyEntry),
 ...[18,19,20,21,22,23,24,25].map(mt).map(reviewedEntry),
 ...laterChapter(2,23,earlyNarrativeReview),...laterChapter(3,17,earlyNarrativeReview),...laterChapter(4,25,earlyNarrativeReview),
 ...laterChapter(5,48,sermonReview),...laterChapter(6,34,sermonReview),...laterChapter(7,29,sermonReview),...laterChapter(8,34,chapter8Review),
 ...laterChapter(9,38,missionReview),...laterChapter(10,42,missionReview),
 ...laterChapter(11,30,parableReview),...laterChapter(12,50,parableReview),...laterChapter(13,58,parableReview),
 ...laterChapter(14,36,authorityReview),...laterChapter(15,39,authorityReview),...laterChapter(16,28,authorityReview),
 ...laterChapter(17,27,discipleshipReview),...laterChapter(18,35,discipleshipReview),...laterChapter(19,30,discipleshipReview),
 ...laterChapter(20,34,jerusalemReview),...laterChapter(21,46,jerusalemReview),...laterChapter(22,46,jerusalemReview),
 ...laterChapter(23,39,discourseReview),...laterChapter(24,51,discourseReview),...laterChapter(25,46,discourseReview),
 ...laterChapter(26,75,passionReview),...laterChapter(27,66,passionReview),...laterChapter(28,20,passionReview),
 ...markLengths.flatMap((length,i)=>markChapter(i+1,length,markReviews[i])),
 ...lukeLengths.flatMap((length,i)=>lukeChapter(i+1,length)),
 ...johnLengths.flatMap((length,i)=>johnChapter(i+1,length)),
 ...actsLengths.flatMap((length,i)=>actsChapter(i+1,length)),
 ...leviticusLengths.flatMap((length,i)=>leviticusChapter(i+1,length)),
 ...numbersLengths.flatMap((length,i)=>numbersChapter(i+1,length)),
 ...exodusLengths.flatMap((length,i)=>exodusChapter(i+1,length)),
 ...deuteronomyLengths.flatMap((length,i)=>deuteronomyChapter(i+1,length)),
 ...genesisLengths.flatMap((length,i)=>genesisChapter(i+1,length))
])
const date=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x
const artifact=x=>typeof x==='string'&&/^[a-f0-9]{40}(?:[a-f0-9]{24})?$/.test(x)
export function validMeaningStatus(entry){
 if(!reviewStatuses.includes(entry.status)||typeof entry.revision!=='string'||!entry.revision)return false
 const review=entry.reviewed,publication=entry.publication
 const reviewed=review&&date(review.date)&&artifact(review.artifact)&&typeof review.scope==='string'&&review.scope.trim().length>0
 const published=publication&&date(publication.date)&&artifact(publication.artifact)&&typeof publication.release==='string'&&publication.release.trim().length>0
 if(entry.status==='draft')return entry.checked===null&&review===null&&publication===null
 if(entry.status==='source-checked')return date(entry.checked)&&review===null&&publication===null
 if(entry.status==='independently-reviewed')return date(entry.checked)&&!!reviewed&&publication===null
 if(entry.status==='published')return date(entry.checked)&&!!reviewed&&!!published
 return (entry.checked===null||date(entry.checked))&&(review===null||!!reviewed)&&(publication===null||!!published)
}
const byRef=new Map()
for(const entry of verseMeaningManifest){
 if(!validMeaningStatus(entry))throw Error('Missing verse guide review evidence')
 for(const e of meaningEditions){
 const id=entry.refs[e]
 if(id===null)continue
 const key=e+':'+id
 if(byRef.has(key))throw Error('Duplicate verse-meaning anchor')
 byRef.set(key,entry)
 }
}
export function verseMeaningAt(db,verse,edition){
 if(!meaningEditions.includes(edition)||typeof verse!=='string'||!db.get(verse)?.[edition])return null
 const entry=byRef.get(edition+':'+verse)
 return entry&&['source-checked','independently-reviewed','published'].includes(entry.status)?entry:null
}
// Explicit ordered lazy imports, with stable shard keys derived once.
const chapterLoaders=(prefix,entries)=>Object.fromEntries(entries.map((load,index)=>[prefix+(index+1),load]))
const loaders={psalm25:()=>import('./verseMeaning/psalms.js'),matthew1:()=>import('./verseMeaning/matthew.js'),matthew1genealogy:()=>import('./verseMeaning/matthew1genealogy.js'),
 matthew2:()=>import('./verseMeaning/matthew2.js'),matthew3:()=>import('./verseMeaning/matthew3.js'),matthew4:()=>import('./verseMeaning/matthew4.js'),
 matthew5:()=>import('./verseMeaning/matthew5.js'),matthew6:()=>import('./verseMeaning/matthew6.js'),matthew7:()=>import('./verseMeaning/matthew7.js'),matthew8:()=>import('./verseMeaning/matthew8.js'),
 matthew9:()=>import('./verseMeaning/matthew9.js'),matthew10:()=>import('./verseMeaning/matthew10.js'),matthew11:()=>import('./verseMeaning/matthew11.js'),
 matthew12:()=>import('./verseMeaning/matthew12.js'),matthew13:()=>import('./verseMeaning/matthew13.js'),matthew14:()=>import('./verseMeaning/matthew14.js'),
 matthew15:()=>import('./verseMeaning/matthew15.js'),matthew16:()=>import('./verseMeaning/matthew16.js'),matthew17:()=>import('./verseMeaning/matthew17.js'),
 matthew18:()=>import('./verseMeaning/matthew18.js'),matthew19:()=>import('./verseMeaning/matthew19.js'),matthew20:()=>import('./verseMeaning/matthew20.js'),
 matthew21:()=>import('./verseMeaning/matthew21.js'),matthew22:()=>import('./verseMeaning/matthew22.js'),matthew23:()=>import('./verseMeaning/matthew23.js'),
 matthew24:()=>import('./verseMeaning/matthew24.js'),matthew25:()=>import('./verseMeaning/matthew25.js'),
 matthew26:()=>import('./verseMeaning/matthew26.js'),matthew27:()=>import('./verseMeaning/matthew27.js'),matthew28:()=>import('./verseMeaning/matthew28.js'),
 mark1:()=>import('./verseMeaning/mark1.js'),mark2:()=>import('./verseMeaning/mark2.js'),mark3:()=>import('./verseMeaning/mark3.js'),mark4:()=>import('./verseMeaning/mark4.js'),
 mark5:()=>import('./verseMeaning/mark5.js'),mark6:()=>import('./verseMeaning/mark6.js'),mark7:()=>import('./verseMeaning/mark7.js'),mark8:()=>import('./verseMeaning/mark8.js'),
 mark9:()=>import('./verseMeaning/mark9.js'),mark10:()=>import('./verseMeaning/mark10.js'),mark11:()=>import('./verseMeaning/mark11.js'),mark12:()=>import('./verseMeaning/mark12.js'),
 mark13:()=>import('./verseMeaning/mark13.js'),mark14:()=>import('./verseMeaning/mark14.js'),mark15:()=>import('./verseMeaning/mark15.js'),mark16:()=>import('./verseMeaning/mark16.js'),
 luke1:()=>import('./verseMeaning/luke1.js'),luke2:()=>import('./verseMeaning/luke2.js'),luke3:()=>import('./verseMeaning/luke3.js'),luke4:()=>import('./verseMeaning/luke4.js'),
 luke5:()=>import('./verseMeaning/luke5.js'),luke6:()=>import('./verseMeaning/luke6.js'),luke7:()=>import('./verseMeaning/luke7.js'),luke8:()=>import('./verseMeaning/luke8.js'),
 luke9:()=>import('./verseMeaning/luke9.js'),luke10:()=>import('./verseMeaning/luke10.js'),luke11:()=>import('./verseMeaning/luke11.js'),luke12:()=>import('./verseMeaning/luke12.js'),
 luke13:()=>import('./verseMeaning/luke13.js'),luke14:()=>import('./verseMeaning/luke14.js'),luke15:()=>import('./verseMeaning/luke15.js'),luke16:()=>import('./verseMeaning/luke16.js'),
 luke17:()=>import('./verseMeaning/luke17.js'),luke18:()=>import('./verseMeaning/luke18.js'),luke19:()=>import('./verseMeaning/luke19.js'),luke20:()=>import('./verseMeaning/luke20.js'),
 luke21:()=>import('./verseMeaning/luke21.js'),luke22:()=>import('./verseMeaning/luke22.js'),luke23:()=>import('./verseMeaning/luke23.js'),luke24:()=>import('./verseMeaning/luke24.js'),
 john1:()=>import('./verseMeaning/john1.js'),john2:()=>import('./verseMeaning/john2.js'),john3:()=>import('./verseMeaning/john3.js'),john4:()=>import('./verseMeaning/john4.js'),
 john5:()=>import('./verseMeaning/john5.js'),john6:()=>import('./verseMeaning/john6.js'),john7:()=>import('./verseMeaning/john7.js'),john8:()=>import('./verseMeaning/john8.js'),
 john9:()=>import('./verseMeaning/john9.js'),john10:()=>import('./verseMeaning/john10.js'),john11:()=>import('./verseMeaning/john11.js'),john12:()=>import('./verseMeaning/john12.js'),
 john13:()=>import('./verseMeaning/john13.js'),john14:()=>import('./verseMeaning/john14.js'),john15:()=>import('./verseMeaning/john15.js'),john16:()=>import('./verseMeaning/john16.js'),
 john17:()=>import('./verseMeaning/john17.js'),john18:()=>import('./verseMeaning/john18.js'),john19:()=>import('./verseMeaning/john19.js'),john20:()=>import('./verseMeaning/john20.js'),
 john21:()=>import('./verseMeaning/john21.js'),
 ...chapterLoaders('acts',[
  ()=>import('./verseMeaning/acts1.js'),()=>import('./verseMeaning/acts2.js'),()=>import('./verseMeaning/acts3.js'),()=>import('./verseMeaning/acts4.js'),()=>import('./verseMeaning/acts5.js'),
  ()=>import('./verseMeaning/acts6.js'),()=>import('./verseMeaning/acts7.js'),()=>import('./verseMeaning/acts8.js'),()=>import('./verseMeaning/acts9.js'),()=>import('./verseMeaning/acts10.js'),
  ()=>import('./verseMeaning/acts11.js'),()=>import('./verseMeaning/acts12.js'),()=>import('./verseMeaning/acts13.js'),()=>import('./verseMeaning/acts14.js'),()=>import('./verseMeaning/acts15.js'),
  ()=>import('./verseMeaning/acts16.js'),()=>import('./verseMeaning/acts17.js'),()=>import('./verseMeaning/acts18.js'),()=>import('./verseMeaning/acts19.js'),()=>import('./verseMeaning/acts20.js'),
  ()=>import('./verseMeaning/acts21.js'),()=>import('./verseMeaning/acts22.js'),()=>import('./verseMeaning/acts23.js'),()=>import('./verseMeaning/acts24.js'),()=>import('./verseMeaning/acts25.js'),
  ()=>import('./verseMeaning/acts26.js'),()=>import('./verseMeaning/acts27.js'),()=>import('./verseMeaning/acts28.js')
 ]),
 ...chapterLoaders('leviticus',[
  ()=>import('./verseMeaning/leviticus1.js'),()=>import('./verseMeaning/leviticus2.js'),()=>import('./verseMeaning/leviticus3.js'),()=>import('./verseMeaning/leviticus4.js'),()=>import('./verseMeaning/leviticus5.js'),
  ()=>import('./verseMeaning/leviticus6.js'),()=>import('./verseMeaning/leviticus7.js'),()=>import('./verseMeaning/leviticus8.js'),()=>import('./verseMeaning/leviticus9.js'),()=>import('./verseMeaning/leviticus10.js'),
  ()=>import('./verseMeaning/leviticus11.js'),()=>import('./verseMeaning/leviticus12.js'),()=>import('./verseMeaning/leviticus13.js'),()=>import('./verseMeaning/leviticus14.js'),()=>import('./verseMeaning/leviticus15.js'),
  ()=>import('./verseMeaning/leviticus16.js'),()=>import('./verseMeaning/leviticus17.js'),()=>import('./verseMeaning/leviticus18.js'),()=>import('./verseMeaning/leviticus19.js'),()=>import('./verseMeaning/leviticus20.js'),
  ()=>import('./verseMeaning/leviticus21.js'),()=>import('./verseMeaning/leviticus22.js'),()=>import('./verseMeaning/leviticus23.js'),()=>import('./verseMeaning/leviticus24.js'),()=>import('./verseMeaning/leviticus25.js'),
  ()=>import('./verseMeaning/leviticus26.js'),()=>import('./verseMeaning/leviticus27.js')
 ]),
 ...chapterLoaders('numbers',[
  ()=>import('./verseMeaning/numbers1.js'),()=>import('./verseMeaning/numbers2.js'),()=>import('./verseMeaning/numbers3.js'),()=>import('./verseMeaning/numbers4.js'),()=>import('./verseMeaning/numbers5.js'),
  ()=>import('./verseMeaning/numbers6.js'),()=>import('./verseMeaning/numbers7.js'),()=>import('./verseMeaning/numbers8.js'),()=>import('./verseMeaning/numbers9.js'),()=>import('./verseMeaning/numbers10.js'),
  ()=>import('./verseMeaning/numbers11.js'),()=>import('./verseMeaning/numbers12.js'),()=>import('./verseMeaning/numbers13.js'),()=>import('./verseMeaning/numbers14.js'),()=>import('./verseMeaning/numbers15.js'),
  ()=>import('./verseMeaning/numbers16.js'),()=>import('./verseMeaning/numbers17.js'),()=>import('./verseMeaning/numbers18.js'),()=>import('./verseMeaning/numbers19.js'),()=>import('./verseMeaning/numbers20.js'),
  ()=>import('./verseMeaning/numbers21.js'),()=>import('./verseMeaning/numbers22.js'),()=>import('./verseMeaning/numbers23.js'),()=>import('./verseMeaning/numbers24.js'),()=>import('./verseMeaning/numbers25.js'),
  ()=>import('./verseMeaning/numbers26.js'),()=>import('./verseMeaning/numbers27.js'),()=>import('./verseMeaning/numbers28.js'),()=>import('./verseMeaning/numbers29.js'),()=>import('./verseMeaning/numbers30.js'),
  ()=>import('./verseMeaning/numbers31.js'),()=>import('./verseMeaning/numbers32.js'),()=>import('./verseMeaning/numbers33.js'),()=>import('./verseMeaning/numbers34.js'),()=>import('./verseMeaning/numbers35.js'),
  ()=>import('./verseMeaning/numbers36.js')
 ]),
 ...chapterLoaders('exodus',[
  ()=>import('./verseMeaning/exodus1.js'),()=>import('./verseMeaning/exodus2.js'),()=>import('./verseMeaning/exodus3.js'),()=>import('./verseMeaning/exodus4.js'),()=>import('./verseMeaning/exodus5.js'),
  ()=>import('./verseMeaning/exodus6.js'),()=>import('./verseMeaning/exodus7.js'),()=>import('./verseMeaning/exodus8.js'),()=>import('./verseMeaning/exodus9.js'),()=>import('./verseMeaning/exodus10.js'),
  ()=>import('./verseMeaning/exodus11.js'),()=>import('./verseMeaning/exodus12.js'),()=>import('./verseMeaning/exodus13.js'),()=>import('./verseMeaning/exodus14.js'),()=>import('./verseMeaning/exodus15.js'),
  ()=>import('./verseMeaning/exodus16.js'),()=>import('./verseMeaning/exodus17.js'),()=>import('./verseMeaning/exodus18.js'),()=>import('./verseMeaning/exodus19.js'),()=>import('./verseMeaning/exodus20.js'),
  ()=>import('./verseMeaning/exodus21.js'),()=>import('./verseMeaning/exodus22.js'),()=>import('./verseMeaning/exodus23.js'),()=>import('./verseMeaning/exodus24.js'),()=>import('./verseMeaning/exodus25.js'),
  ()=>import('./verseMeaning/exodus26.js'),()=>import('./verseMeaning/exodus27.js'),()=>import('./verseMeaning/exodus28.js'),()=>import('./verseMeaning/exodus29.js'),()=>import('./verseMeaning/exodus30.js'),
  ()=>import('./verseMeaning/exodus31.js'),()=>import('./verseMeaning/exodus32.js'),()=>import('./verseMeaning/exodus33.js'),()=>import('./verseMeaning/exodus34.js'),()=>import('./verseMeaning/exodus35.js'),
  ()=>import('./verseMeaning/exodus36.js'),()=>import('./verseMeaning/exodus37.js'),()=>import('./verseMeaning/exodus38.js'),()=>import('./verseMeaning/exodus39.js'),()=>import('./verseMeaning/exodus40.js')
 ]),
 ...chapterLoaders('deuteronomy',[
  ()=>import('./verseMeaning/deuteronomy1.js'),()=>import('./verseMeaning/deuteronomy2.js'),()=>import('./verseMeaning/deuteronomy3.js'),()=>import('./verseMeaning/deuteronomy4.js'),()=>import('./verseMeaning/deuteronomy5.js'),
  ()=>import('./verseMeaning/deuteronomy6.js'),()=>import('./verseMeaning/deuteronomy7.js'),()=>import('./verseMeaning/deuteronomy8.js'),()=>import('./verseMeaning/deuteronomy9.js'),()=>import('./verseMeaning/deuteronomy10.js'),
  ()=>import('./verseMeaning/deuteronomy11.js'),()=>import('./verseMeaning/deuteronomy12.js'),()=>import('./verseMeaning/deuteronomy13.js'),()=>import('./verseMeaning/deuteronomy14.js'),()=>import('./verseMeaning/deuteronomy15.js'),
  ()=>import('./verseMeaning/deuteronomy16.js'),()=>import('./verseMeaning/deuteronomy17.js'),()=>import('./verseMeaning/deuteronomy18.js'),()=>import('./verseMeaning/deuteronomy19.js'),()=>import('./verseMeaning/deuteronomy20.js'),
  ()=>import('./verseMeaning/deuteronomy21.js'),()=>import('./verseMeaning/deuteronomy22.js'),()=>import('./verseMeaning/deuteronomy23.js'),()=>import('./verseMeaning/deuteronomy24.js'),()=>import('./verseMeaning/deuteronomy25.js'),
  ()=>import('./verseMeaning/deuteronomy26.js'),()=>import('./verseMeaning/deuteronomy27.js'),()=>import('./verseMeaning/deuteronomy28.js'),()=>import('./verseMeaning/deuteronomy29.js'),()=>import('./verseMeaning/deuteronomy30.js'),
  ()=>import('./verseMeaning/deuteronomy31.js'),()=>import('./verseMeaning/deuteronomy32.js'),()=>import('./verseMeaning/deuteronomy33.js'),()=>import('./verseMeaning/deuteronomy34.js')
 ]),
 ...chapterLoaders('genesis',[
  ()=>import('./verseMeaning/genesis1.js'),()=>import('./verseMeaning/genesis2.js'),()=>import('./verseMeaning/genesis3.js'),()=>import('./verseMeaning/genesis4.js'),()=>import('./verseMeaning/genesis5.js'),
  ()=>import('./verseMeaning/genesis6.js'),()=>import('./verseMeaning/genesis7.js'),()=>import('./verseMeaning/genesis8.js'),()=>import('./verseMeaning/genesis9.js'),()=>import('./verseMeaning/genesis10.js'),
  ()=>import('./verseMeaning/genesis11.js'),()=>import('./verseMeaning/genesis12.js'),()=>import('./verseMeaning/genesis13.js'),()=>import('./verseMeaning/genesis14.js'),()=>import('./verseMeaning/genesis15.js'),
  ()=>import('./verseMeaning/genesis16.js'),()=>import('./verseMeaning/genesis17.js'),()=>import('./verseMeaning/genesis18.js'),()=>import('./verseMeaning/genesis19.js'),()=>import('./verseMeaning/genesis20.js'),
  ()=>import('./verseMeaning/genesis21.js'),()=>import('./verseMeaning/genesis22.js'),()=>import('./verseMeaning/genesis23.js'),()=>import('./verseMeaning/genesis24.js'),()=>import('./verseMeaning/genesis25.js'),
  ()=>import('./verseMeaning/genesis26.js'),()=>import('./verseMeaning/genesis27.js'),()=>import('./verseMeaning/genesis28.js'),()=>import('./verseMeaning/genesis29.js'),()=>import('./verseMeaning/genesis30.js'),
  ()=>import('./verseMeaning/genesis31.js'),()=>import('./verseMeaning/genesis32.js'),()=>import('./verseMeaning/genesis33.js'),()=>import('./verseMeaning/genesis34.js'),()=>import('./verseMeaning/genesis35.js'),
  ()=>import('./verseMeaning/genesis36.js'),()=>import('./verseMeaning/genesis37.js'),()=>import('./verseMeaning/genesis38.js'),()=>import('./verseMeaning/genesis39.js'),()=>import('./verseMeaning/genesis40.js'),
  ()=>import('./verseMeaning/genesis41.js'),()=>import('./verseMeaning/genesis42.js'),()=>import('./verseMeaning/genesis43.js'),()=>import('./verseMeaning/genesis44.js'),()=>import('./verseMeaning/genesis45.js'),
  ()=>import('./verseMeaning/genesis46.js'),()=>import('./verseMeaning/genesis47.js'),()=>import('./verseMeaning/genesis48.js'),()=>import('./verseMeaning/genesis49.js'),()=>import('./verseMeaning/genesis50.js')
 ])}
// The static source packs contain original editorial text only. Validate the
// actual local shape before handing any source URL to the UI.
const plain=(x,max=1200)=>typeof x==='string'&&x.trim().length>0&&x.length<=max&&!/[\p{Cc}\p{Cf}\p{Cs}]/u.test(x)
const safeURL=x=>{
 if(!plain(x,2048)||!/^https:\/\/[^/?#\\\s]+(?:[/?#]|$)/.test(x)||/[\\\s]/.test(x))return false
 try{const u=new URL(x);return u.protocol==='https:'&&!!u.hostname&&!u.username&&!u.password&&!/^https:\/\/[^/?#]*@/.test(x)}catch{return false}
}
export function validVerseMeaningRecord(x,sources){
 if(!x||!sources||!Object.hasOwn(sources,x.basis))return false
 for(const k of ['locator','contextLocator','summary','context','reflection','limits'])if(!plain(x[k]))return false
 if(!Array.isArray(x.phrases)||x.phrases.length<1||x.phrases.length>6||x.phrases.some(p=>!Array.isArray(p)||p.length!==2||p.some(v=>!plain(v,600))))return false
 if(!Array.isArray(x.readings)||x.readings.length>6||x.readings.some(r=>!r||!Object.hasOwn(sources,r.sourceId)||!['direct-commentary','context'].includes(r.relation)||!['locator','body','limit'].every(k=>plain(r[k]))))return false
 if(new Set(x.readings.map(r=>r.sourceId)).size!==x.readings.length)return false
 for(const k of new Set([x.basis,...x.readings.map(r=>r.sourceId)])){
  const a=sources[k]
  if(a?.id!==k||!['author','title','tradition','edition','rights'].every(p=>plain(a[p]))||!safeURL(a.url))return false
 }
 return true
}
export async function loadVerseMeaning(entry){
 if(!verseMeaningManifest.includes(entry)||!Object.hasOwn(loaders,entry.shard))throw Error('Unrecognized verse-meaning anchor')
 const {records,sources}=await loaders[entry.shard]()
 const record=Object.hasOwn(records,entry.id)?records[entry.id]:null
 if(!validVerseMeaningRecord(record,sources))throw Error('Local explanation unavailable')
 return {entry,record,sources}
}
export {frozen as freezeMeaning}
