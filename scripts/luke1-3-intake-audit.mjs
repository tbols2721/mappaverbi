// Source-only review intake, not imported by the app. Generate offline from
// the exact current corpus and dictionary; no remote access or user data.
import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {db} from './coverage.mjs'
import {meaningEditions} from '../src/verseMeaningIndex.js'
import {annotationsForVerse,dictionaryEntities} from '../src/dictionary.js'
import {allDictionaryProfiles} from '../src/dictionaryProfiles.js'
const base='437c19fe7828a5af01711ba4ec7f6408c0673ad7'
const bounds=[80,52,38]
const anchors=[]
for(let c=1;c<=3;c++){
 for(let n=1;n<=bounds[c-1];n++){
  const id='Luke.'+c+'.'+n
  const row=db.get(id)
  assert.ok(row&&meaningEditions.every(e=>typeof row[e]==='string'&&row[e].trim()))
  anchors.push({id:'luke'+c+'-'+n,book:'Luke',shard:'luke'+c,refs:Object.fromEntries(meaningEditions.map(e=>[e,id])),status:'source-checked',revision:'1',checked:'2027-01-01',reviewed:null,publication:null})
 }
}
const entities=new Map((await dictionaryEntities()).map(x=>[x.id,x]))
const observed={}
const counts={}
for(let c=1;c<=3;c++){
 counts[c]={}
 for(const edition of meaningEditions){
  let verses=0,mentions=0,profiled=0
  for(let n=1;n<=bounds[c-1];n++){
   const id='Luke.'+c+'.'+n
   const row=db.get(id)
   const annotations=await annotationsForVerse(db,id,edition)
   if(annotations.length)verses++
   mentions+=annotations.length
   profiled+=annotations.filter(a=>Object.hasOwn(allDictionaryProfiles,a.entityId)).length
   ;(observed[id]??={})[edition]={textSha256:createHash('sha256').update(row[edition]).digest('hex'),textLength:row[edition].length,mentions:annotations.map(a=>{
      assert.equal(row[edition].slice(a.start,a.end),a.surface)
      const entity=entities.get(a.entityId);assert.ok(entity,a.entityId)
      return {id:a.entityId,surface:a.surface,start:a.start,end:a.end,kind:entity.kind,anchor:entity.anchor,hasProfile:Object.hasOwn(allDictionaryProfiles,a.entityId)}
   })}
  }
  counts[c][edition]={nativeVerseRows:bounds[c-1],annotatedRows:verses,mentions,mentionsWithAnyExistingProfile:profiled}
 }
}
const selectedRefs=['Luke.1.3','Luke.1.5','Luke.1.12','Luke.1.13','Luke.1.18','Luke.1.19','Luke.1.21','Luke.1.22','Luke.1.26','Luke.1.27','Luke.1.36','Luke.1.39','Luke.1.40','Luke.1.54','Luke.1.59','Luke.1.60','Luke.1.67','Luke.1.68','Luke.1.69','Luke.1.76','Luke.2.1','Luke.2.2','Luke.2.4','Luke.2.5','Luke.2.21','Luke.2.25','Luke.2.32','Luke.2.36','Luke.2.38','Luke.2.39','Luke.3.1','Luke.3.2','Luke.3.3','Luke.3.19','Luke.3.23','Luke.3.24','Luke.3.25','Luke.3.26','Luke.3.27','Luke.3.28','Luke.3.29','Luke.3.30','Luke.3.31','Luke.3.32','Luke.3.33','Luke.3.34','Luke.3.35','Luke.3.36','Luke.3.37','Luke.3.38']
const detail=Object.fromEntries(selectedRefs.map(id=>[id,observed[id]]))
function proposal(verseId,action,id,surfaces,reason){
 if(id)assert.ok(entities.has(id),id)
 const refs={}
 for(const edition of meaningEditions){
  const row=db.get(verseId)[edition], terms=surfaces[edition]??[]
  refs[edition]=terms.flatMap(term=>{
   const spans=[];let i=-1
   const letter=c=>!!c&&/[\p{L}\p{M}\p{N}_'-]/u.test(c)
   while((i=row.indexOf(term,i+1))>=0)if(!letter(row[i-1])&&!letter(row[i+term.length]))spans.push({surface:term,start:i,end:i+term.length,textLength:row.length})
   assert.ok(spans.length,`${verseId} ${edition} ${term}`)
   return spans
  })
 }
 return {verseId,action,id,reason,refs}
}
const all=s=>Object.fromEntries(meaningEditions.map(e=>[e,[s]]))
const changes=[
 proposal('Luke.3.1','replace-title-and-name-together','person-step-8b45f35fb293b74ebeb7e4c3',{...all('Tiberius Caesar'),vul:['Tiberii Cæsaris']},'Caesar is an imperial title here referring to Tiberius, not Augustus; current DRC/CPDV/WEB attach Caesar to Augustus. Exact local span only.'),
 proposal('Luke.3.1','replace-title-and-name-together','person-step-1afbb0367f659f42c583fa96',{...all('Pontius Pilate'),vul:['Pontio Pilato']},'Two adjacent links currently select the same person; one exact full-name span is clearer. Rome-era title prefect attested by inscription.'),
 proposal('Luke.1.39','suppress-individual-context',null,{drc:['Juda'],vul:['Juda'],cpdv:['Judah'],kjv:['Juda'],web:['Judah']},'This is a town in Judean hill country, not the patriarch Judah. No exact named town can be recovered.'),
 proposal('Luke.3.1','hold-uncertain-source-place',null,{drc:['Iturea'],vul:['Iturææ'],cpdv:['Ituraea'],kjv:['Ituraea'],web:['Ituraea']},'STEP links the Roman-period region to Jetur (1Chr5:19 place record); that association is not an exact identity or boundary. Investigate separately.'),
 proposal('Luke.1.5','context-only-not-person-occurrence','person-step-80f7da23443010595a749183',{drc:['Abia'],vul:['Abia'],cpdv:['Abijah'],kjv:['Abia'],web:['Abijah']},'Contextual eponym of the priestly division (1Chr24:10), not royal Abijah. Refer to the division only; do not present this as a direct named-person occurrence or generic personal biography.'),
 proposal('Luke.2.36','context-only-not-person-occurrence','person-step-cbba67db87e2a809316bc47a',{drc:['Aser'],vul:['Aser'],cpdv:['Asher'],kjv:['Aser'],web:['Asher']},'The tribe of Asher, not the ancestor personally present. Context-only relationship; do not present this as a direct named-person occurrence or generic personal biography.'),
 proposal('Luke.1.5','exact-alias-and-profile','person-step-c4eb8974034076d144c11106',{drc:['Zachary'],vul:['Zacharias'],cpdv:['Zechariah'],kjv:['Zacharias'],web:['Zacharias']},'Priest and father of John, not another Zechariah; exact local variant currently missing in DRC.'),
 proposal('Luke.2.2','exact-alias-and-profile','person-step-490843cb93a83ad1002bdfbd',{drc:['Cyrinus'],vul:['Cyrino'],cpdv:['Quirinius'],kjv:['Cyrenius'],web:['Quirinius']},'Same Roman administrator, with chronology uncertainty. DRC/VUL currently missing.'),
 proposal('Luke.3.2','exact-alias-and-profile','person-step-42b019599137f3f5235063f2',{drc:['Anna'],vul:['Anna'],cpdv:['Annas'],kjv:['Annas'],web:['Annas']},'Former high priest Annas, not Anna the prophetess of Luke2:36.'),
 proposal('Luke.3.2','exact-alias-and-profile','person-step-09b448e96366dbf123e2d6da',{drc:['Caiphas'],vul:['Caipha'],cpdv:['Caiaphas'],kjv:['Caiaphas'],web:['Caiaphas']},'High priest Caiaphas; Josephus 18.35. Missing in DRC/VUL.'),
 proposal('Luke.3.2','exact-alias-and-profile','person-step-c4eb8974034076d144c11106',{drc:['Zachary'],vul:['Zachariæ'],cpdv:['Zechariah'],kjv:['Zacharias'],web:['Zacharias']},'John’s father from Luke1:5; exact local alias.'),
 proposal('Luke.3.19','exact-alias-and-profile','person-step-5a003569932ab8a7baf5072a',{drc:['Herod'],vul:['Herodes'],cpdv:['Herod'],kjv:['Herod'],web:['Herod']},'Antipas, not Herod the Great; two occurrences in this verse currently not annotated.'),
 proposal('Luke.3.23','boundary-exact-anchor','person-step-32e013c5f99ee2171c950fd4',{drc:['Mathat'],vul:['Mathat'],cpdv:['Matthat']},'This Matthat appears in Latin-family verse 23, not 24; no use of modern KJV/WEB offsets.'),
 proposal('Luke.3.24','boundary-exact-anchor','person-step-32e013c5f99ee2171c950fd4',{kjv:['Matthat'],web:['Matthat']},'Same Matthat in KJV/WEB verse24; distinct from Matthat in 3:29.'),
 proposal('Luke.3.29','exact-alias-and-profile','person-step-e17e4c5233f5a6b67a897055',{drc:['Jesus'],vul:['Jesu'],cpdv:['Joshua'],kjv:['Jose'],web:['Jose']},'Ancestor Joshua/Jose in this list, not Jesus of Nazareth and not Joshua son of Nun.'),
 ...['Luke.1.54','Luke.1.68','Luke.2.25','Luke.2.32'].map(id=>proposal(id,'suppress-individual-context',null,{drc:['Israel'],vul:['Israël'],cpdv:['Israel'],kjv:['Israel'],web:['Israel']},'Israel is the people/community addressed, not patriarch Jacob as an individual. Separate contextual identity needed.'))
]
const output={schemaVersion:1,baseline:base,scope:'Luke 1–3. Observed annotations at exact prior source, not a global linking proposal. Draft intake; no runtime modification. Spans are UTF-16, exact native row text.',counts,selectedRefs:detail,proposals:changes,gaps:[
 {refs:['Luke.1.19','Luke.1.26'],name:'Gabriel',reason:'No corresponding person/place identity in the current dictionary. A named angel should not be forced into a person/place category; audit an explicit source-native category before adding.'},
 {refs:['Luke.2.25','Luke.2.36'],name:'Simeon, Anna and Phanuel',reason:'Distinct STEP identities, but contextual profile entries must not assert Simeon’s occupation, Anna’s exact age or unsupported biographies.'},
 {refs:['Luke.3.1'],name:'Lysanias, Abilene',reason:'Named STEP identities exist; uncertain historical identity of ruler and bounded regional context, no invented coordinates.'}
]}
if(process.argv.includes('--write')){
 writeFileSync('docs/luke1-3-anchors.json',JSON.stringify(anchors,null,2)+'\n')
 writeFileSync('docs/luke1-3-identity-audit.json',JSON.stringify(output,null,2)+'\n')
}else console.log(JSON.stringify({anchors:anchors.length,nativeRows:anchors.length*meaningEditions.length,selectedRefs:selectedRefs.length,proposals:changes.length,counts},null,2))
