import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {writeFileSync} from 'node:fs'
import {db} from './coverage.mjs'
import {meaningEditions,validVerseMeaningRecord} from '../src/verseMeaningIndex.js'
import {loadDictionary} from '../src/dictionary.js'
import * as four from '../src/verseMeaning/luke4.js'
import * as five from '../src/verseMeaning/luke5.js'
import * as six from '../src/verseMeaning/luke6.js'
const dictionary=await loadDictionary(), anchors=[], counts={};const sources=new Set();let readings=0,contextual=0
const selectedIds=new Set(['Luke.4.16','Luke.4.17','Luke.4.22','Luke.4.23','Luke.4.25','Luke.4.26','Luke.4.27','Luke.4.31','Luke.5.1','Luke.5.8','Luke.5.10','Luke.5.27','Luke.6.3','Luke.6.14','Luke.6.15','Luke.6.16','Luke.6.17']);const selected={}
for(const [chapter,last,pack] of [[4,44,four],[5,39,five],[6,49,six]]){
 const {records, sources:local}=pack;counts[chapter]={}
 for(const id of Object.keys(local))sources.add(id)
 for(let n=1;n<=last;n++){
  const ref=`Luke.${chapter}.${n}`, id=`luke${chapter}-${n}`, row=db.get(ref),r=records[id];assert.ok(validVerseMeaningRecord(r,local),id)
  readings+=r.readings.length;contextual+=r.readings.filter(x=>x.relation==='context').length
  anchors.push({id,book:'Luke',shard:`luke${chapter}`,refs:Object.fromEntries(meaningEditions.map(e=>[e,ref])),status:'source-checked',revision:'1',checked:'2027-01-01',reviewed:null,publication:null})
  for(const e of meaningEditions){assert.ok(row[e]?.trim());const hits=dictionary.annotationsForVerse(db,ref,e);const c=counts[chapter][e]??={rows:0,annotatedRows:0,mentions:0};c.rows++;c.annotatedRows+=Number(hits.length>0);c.mentions+=hits.length
   if(selectedIds.has(ref)){selected[ref]??={};selected[ref][e]={textSha256:createHash('sha256').update(row[e]).digest('hex'),textLength:row[e].length,mentions:hits.map(h=>{assert.equal(row[e].slice(h.start,h.end),h.surface);return {id:h.entityId,surface:h.surface,start:h.start,end:h.end}})}}
  }
 }
}
const report={schemaVersion:1,baseline:'437c19fe7828a5af01711ba4ec7f6408c0673ad7',editorialParent:'ef691a8a232a5b918046ed62bdcc190f03762898',scope:'Source-only observation of exact native annotation rows; no global linking proposals, no runtime changes.',counts,selected}
if(process.argv.includes('--write')){writeFileSync('docs/luke4-6-anchors.json',JSON.stringify(anchors,null,2)+'\n');writeFileSync('docs/luke4-6-identity-audit.json',JSON.stringify(report,null,2)+'\n')}
console.log(JSON.stringify({records:anchors.length,nativeRows:anchors.length*meaningEditions.length,sources:sources.size,readings,contextual,selected:Object.keys(selected).length,counts},null,2))
