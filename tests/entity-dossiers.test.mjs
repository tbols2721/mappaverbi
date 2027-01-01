import assert from 'node:assert/strict'
import {test} from 'node:test'
import {loadCorpus} from '../cli/reader.mjs'
import {davidId,dossierFor,entityDossiers,resolveDossierReference} from '../src/entityDossiers.js'
import {hasEntityDossier} from '../src/entityDossierRegistry.js'
import {otEvents} from '../src/atlasOtEvents.js'
import {loadDictionary} from '../src/dictionary.js'
const db=loadCorpus(),dictionary=await loadDictionary(),editions=['drc','vul','cpdv','kjv','web'],d=dossierFor(davidId)
const all=d.sections.flatMap(s=>s.items)
test('The dossier extends exactly one existing reviewed identity; it is immutable, source-linked and substantively structured',()=>{
 assert.equal(Object.keys(entityDossiers).length,1);assert.ok(hasEntityDossier(davidId));assert.ok(!hasEntityDossier('person-step-c3bf99855080c4f3ec093537'));assert.equal(dossierFor(davidId),d)
 assert.equal(dictionary.entry(davidId,db,'drc').title,'David')
 assert.equal(dossierFor('person-step-c3bf99855080c4f3ec093537'),null)
 assert.equal(dossierFor('__proto__'),null);assert.equal(dossierFor(null),null)
 const check=v=>{if(v&&typeof v==='object'){assert.ok(Object.isFrozen(v));Object.values(v).forEach(check)}};check(d)
 assert.deepEqual(d.sections.map(s=>s.id),['identity','life','family','kingdom','psalms','history','reception'])
 assert.equal(new Set(d.sections.map(s=>s.id)).size,7);assert.equal(d.sections.find(s=>s.timeline).items.length,8)
 assert.equal(all.length,24);assert.ok(all.reduce((n,x)=>n+x.body.split(/\s+/).length,0)>1100)
 for(const item of all){assert.ok(item.body.length>120&&item.references.length+item.sourceIds.length>0);assert.equal(new Set(item.references.map(r=>r.label)).size,item.references.length);for(const id of item.sourceIds)assert.ok(Object.hasOwn(d.sources,id))}
 for(const source of Object.values(d.sources)){const url=new URL(source.url);assert.equal(url.protocol,'https:');assert.equal(url.username,'');assert.equal(url.password,'');assert.equal(source.rights,'Link only');assert.ok(source.locator&&source.kind)}
 assert.match(d.sections.find(s=>s.id==='history').items[0].body,/ninth century|later century/);assert.match(d.sections.find(s=>s.id==='history').items[0].body,/does not attest Goliath/)
 assert.match(d.sections.find(s=>s.id==='psalms').items[0].body,/not the same thing/)
 assert.match(d.sections.find(s=>s.id==='life').items[5].body,/no basis for blaming Bathsheba/)
 assert.match(d.sections.find(s=>s.id==='reception').items[1].body,/Maimonides.*not be presented as the only Jewish perspective/)
})
test('All five actual editions have explicit 420 study links; shifted Psalms and Samuel are semantic, not numeric guesses',()=>{
 let count=0
 for(const item of all)for(const r of item.references){assert.deepEqual(Object.keys(r.editions),editions);for(const edition of editions){const resolved=resolveDossierReference(db,r,edition);assert.ok(resolved&&db.get(resolved.id)[edition].trim(),`${r.label} ${edition}`);assert.equal(resolved.reference,db.get(resolved.id).ref);assert.equal(resolved.edition,edition);count++}}
 assert.equal(count,420)
 const exact=(label,first,last,patterns)=>{const r=all.flatMap(x=>x.references).find(x=>x.label===label);assert.equal(r.editions.drc,first);assert.equal(r.editions.kjv,last);for(const [e,pattern] of Object.entries(patterns))assert.match(db.get(r.editions[e])[e],pattern)}
 exact('Refusal to kill Saul','1Sam.24.7','1Sam.24.6',{drc:/anointed/,vul:/christo Domini/,cpdv:/Christ of the Lord/,kjv:/anointed/,web:/anointed/})
 exact('Shepherd Psalm: Latin-family 22 / English 23','Ps.22.1','Ps.23.1',{drc:/ruleth me/,vul:/regit me/,cpdv:/directs me/,kjv:/shepherd/,web:/shepherd/})
 exact('Penitential opening: Latin-family 50:3 / English 51:1','Ps.50.3','Ps.51.1',{drc:/mercy on me/,vul:/Miserere mei/,cpdv:/merciful to me/,kjv:/mercy upon me/,web:/mercy on me/})
 const r=all[0].references[0];assert.equal(resolveDossierReference(db,r,'invalid'),null);assert.equal(resolveDossierReference({get:()=>undefined},r,'drc'),null);assert.equal(resolveDossierReference({get:()=>({id:r.editions.drc,drc:''})},r,'drc'),null)
})
test('Only the existing two audited Old Testament contextual atlas events are linked; no new coordinates or routes',()=>{
 const links=all.flatMap(x=>x.atlas?[x.atlas]:[]);assert.equal(links.length,2)
 for(const link of links){const event=otEvents.find(x=>x.id===link.event);assert.ok(event?.anchors.some(x=>x.place===link.place));assert.deepEqual(Object.keys(link),['event','place','label']);assert.ok(event.uncertainty)}
})
