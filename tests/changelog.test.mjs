import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readChangelog,validateChangelog,parseCanonical,buildChangelog,renderRepository} from '../scripts/changelog.mjs'
import {readFileSync} from 'node:fs'
const config=readChangelog(),source='a'.repeat(40)
const env={MAPPAVERBI_BUILD_SOURCE:source,MAPPAVERBI_CHANGELOG_MODE:'release'}
const git=()=>({versionCode:config.current.versionCode,sourceDate:'2027-01-01'})
test('exact release, fixture and development semantics',()=>{
 const checked=buildChangelog(config,env,git)
 assert.equal(checked.mode,'release');assert.equal(checked.source,source);assert.deepEqual(checked.current,config.current);assert.equal(checked.preview,null);assert.deepEqual(checked.skippedVersions,config.skippedVersions)
 const fixture=buildChangelog(config,{...env,MAPPAVERBI_CHANGELOG_MODE:'fixture',MAPPAVERBI_CHANGELOG_FIXTURE_CODE:'1046'})
 assert.equal(fixture.versionName,'1.0.1046');assert.equal(fixture.current,null);assert.deepEqual(fixture.preview,config.current);assert.deepEqual(fixture.skippedVersions,config.skippedVersions)
 const dev=buildChangelog(config,{})
 assert.equal(dev.versionCode,null);assert.equal(dev.current,null);assert.deepEqual(dev.preview,config.current)
})
test('release requires exact version, valid source and no fixture claim',()=>{
 assert.throws(()=>buildChangelog(config,env,()=>({...git(),versionCode:config.current.versionCode+1})),/version-matched/)
 assert.throws(()=>buildChangelog(config,{...env,MAPPAVERBI_BUILD_SOURCE:'bogus'},git))
 assert.throws(()=>buildChangelog(config,{...env,MAPPAVERBI_CHANGELOG_FIXTURE_CODE:'1046'},git))
 assert.throws(()=>buildChangelog(config,{...env,MAPPAVERBI_CHANGELOG_MODE:'fixture'}))
 assert.throws(()=>buildChangelog(config,env,()=>({...git(),sourceDate:'2027-02-30'})))
})
test('plain text stops link, mentions, markup, and visual spoofing',()=>{
 const malicious=['HTTPS://example.test','www.example.test','@person','[link](url)','**bold**','_italic_','#heading','<tag>','\u202eabc','\u007fabc','a\u200bb','a\ud800b','a\u0000b','mailto:person','javascript://','example.test','a\u2028b','a\u2029b','---','1. item','- item','&commat;']
 for(const text of malicious){const bad=structuredClone(config);bad.current.changes[0].text=text;assert.throws(()=>validateChangelog(bad),text)}
 const valid=structuredClone(config);valid.current.changes[0].text="What's new & why.";assert.doesNotThrow(()=>validateChangelog(valid))
})
test('history is unique, dated, descending, exact repository notes',()=>{
 const bad=structuredClone(config);bad.history[0].versionCode--;assert.throws(()=>validateChangelog(bad))
 assert.throws(()=>parseCanonical(JSON.stringify(config).replace('{','{"schema":1,')))
 assert.throws(()=>parseCanonical(' '.repeat(130*1024)))
 const coerced=structuredClone(config);coerced.history[0].source=[coerced.history[0].source];assert.throws(()=>validateChangelog(coerced))
 assert.throws(()=>buildChangelog(config,{...env,MAPPAVERBI_BUILD_SOURCE:[source]},git))
 assert.throws(()=>buildChangelog(config,{...env,MAPPAVERBI_CHANGELOG_MODE:'fixture',MAPPAVERBI_CHANGELOG_FIXTURE_CODE:1046}))
 const duplicate=structuredClone(config);duplicate.history[1].source=duplicate.history[0].source;assert.throws(()=>validateChangelog(duplicate))
 assert.equal(renderRepository(config),readFileSync(new URL('../CHANGELOG.md',import.meta.url),'utf8'))
})

test('every unpublished version is unique, explained, and never represented as a release',()=>{
 const entry=config.skippedVersions[0]
 assert.equal(entry.versionCode,1049);assert.equal(entry.source,'55325e1702dd60885a141d5d0579195ce794bd72')
 assert.ok(config.history.every(e=>e.versionCode!==1049))
 const badCases=[
  d=>delete d.skippedVersions,d=>d.skippedVersions=[],d=>d.skippedVersions.push({...entry}),
  d=>d.skippedVersions[0].versionCode=1048,d=>d.skippedVersions[0].versionCode=1050,
  d=>d.skippedVersions[0].versionCode=1049.5,d=>d.skippedVersions[0].versionCode='1049',
  d=>d.skippedVersions[0].source=[entry.source],d=>d.skippedVersions[0].source=d.history[0].source,
  d=>d.skippedVersions[0].source='not-a-commit',d=>d.skippedVersions[0].reason='https://example.test',
  d=>d.skippedVersions[0].publishedAt='2027-01-01T00:00:00Z',d=>d.skippedVersions[0].release='fake',
  d=>d.history.splice(3,1),d=>{d.schema=1;delete d.skippedVersions}
 ]
 for(const change of badCases){const d=structuredClone(config);change(d);assert.throws(()=>validateChangelog(d))}
 const prior=structuredClone(config)
 prior.schema=1;delete prior.skippedVersions
 prior.current={...prior.current,versionCode:1048};prior.history.shift()
 assert.doesNotThrow(()=>validateChangelog(prior))
 assert.throws(()=>buildChangelog(config,{...env,MAPPAVERBI_BUILD_SOURCE:entry.source},git),/skipped source/)
 const markdown=renderRepository(config)
 assert.ok(markdown.includes('1.0.1049 — Not published.'))
 assert.ok(!markdown.includes('/releases/tag/android-v1.0.1049'))
})
