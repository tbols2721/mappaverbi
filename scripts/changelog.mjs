import {readFileSync,writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {fileURLToPath,pathToFileURL} from 'node:url'
const canonical=new URL('../release/changelog.json',import.meta.url)
const markdown=new URL('../CHANGELOG.md',import.meta.url)
const categories=new Set(['App','Reading','Study','Sources','Maps','Accessibility','Privacy','Reliability','Distribution'])
const sha=/^[a-f0-9]{40}$/
const code=v=>Number.isInteger(v)&&v>1000&&v<=2100000000
const date=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&!Number.isNaN(Date.parse(v+'T00:00:00Z'))&&new Date(v+'T00:00:00Z').toISOString().slice(0,10)===v
const instant=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(v)&&!Number.isNaN(Date.parse(v))&&new Date(v).toISOString().replace('.000Z','Z')===v
function need(v,msg){if(!v)throw new Error('Changelog: '+msg)}
function keys(obj,list){return obj&&typeof obj==='object'&&!Array.isArray(obj)&&Object.keys(obj).sort().join('|')===list.split('|').sort().join('|')}
function plain(v,max){return typeof v==='string'&&v.length>0&&v.length<=max&&v.trim()===v&&!/[<>@#*_`~|\[\]\\\p{Cc}\p{Cf}\p{Cs}\p{Zl}\p{Zp}]/u.test(v)&&!/(?:\b[a-z][a-z0-9+.-]*:(?:\/\/|[^ \t])|\b(?:[a-z0-9-]+\.)+[a-z]{2,}\b|&(?:#\d+|#x[0-9a-f]+|[a-z]+);)/i.test(v)&&! /^(?:[-+]\s|\d+[.)]\s|[-=]{3,}$)/u.test(v)}
function entry(e,historical){
 need(keys(e,historical?'versionCode|source|sourceDate|publishedAt|title|changes':'versionCode|title|changes')&&code(e.versionCode)&&plain(e.title,100),'invalid entry')
 need(Array.isArray(e.changes)&&e.changes.length>=1&&e.changes.length<=8,'invalid change count')
 for(const c of e.changes)need(keys(c,'category|text')&&categories.has(c.category)&&plain(c.text,360),'invalid plain-text change')
 if(historical)need(typeof e.source==='string'&&sha.test(e.source)&&date(e.sourceDate)&&instant(e.publishedAt)&&e.sourceDate<=e.publishedAt.slice(0,10),'invalid historical provenance')
 return e
}
function validateCoverage(x){
 const latest=x.current.versionCode,earliest=x.history.at(-1).versionCode
 need(earliest<=x.introducedVersionCode,'history does not cover changelog introduction')
 const covered=new Set(x.history.map(e=>e.versionCode)),sources=new Set(x.history.map(e=>e.source))
 const skips=x.schema===2?x.skippedVersions:[]
 need(Array.isArray(skips)&&skips.length<=60,'invalid skipped version count')
 let previous=latest
 for(const e of skips){
  need(keys(e,'versionCode|source|reason')&&code(e.versionCode)&&e.versionCode<previous&&e.versionCode>earliest&&typeof e.source==='string'&&sha.test(e.source)&&plain(e.reason,360),'invalid skipped version')
  need(!covered.has(e.versionCode)&&!sources.has(e.source),'duplicate or overlapping skipped version')
  covered.add(e.versionCode);sources.add(e.source);previous=e.versionCode
 }
 // Every integer in this bounded retained interval must occur exactly once.
 // Count plus strict range and uniqueness proves completeness without looping over an attacker-supplied range.
 need(covered.size===latest-earliest,'unexplained version gap')
}
export function validateChangelog(x){
 need((keys(x,'schema|introducedVersionCode|current|history')&&x.schema===1||keys(x,'schema|introducedVersionCode|current|history|skippedVersions')&&x.schema===2)&&code(x.introducedVersionCode),'invalid schema')
 entry(x.current,false)
 need(x.current.versionCode>=x.introducedVersionCode&&Array.isArray(x.history)&&x.history.length>=1&&x.history.length<=60,'invalid version or history size')
 let previous=x.current.versionCode;const sources=new Set()
 for(const e of x.history){entry(e,true);need(e.versionCode<previous&&!sources.has(e.source),'duplicate or non-descending history');previous=e.versionCode;sources.add(e.source)}
 validateCoverage(x)
 return x
}
export function parseCanonical(raw){
 need(typeof raw==='string'&&Buffer.byteLength(raw,'utf8')<=128*1024,'oversized canonical input')
 const parsed=JSON.parse(raw)
 // Exact deterministic formatting also rejects repeated keys that JSON.parse would erase.
 need(raw===JSON.stringify(parsed,null,2)+'\n','canonical JSON must use normalized formatting and unique keys')
 return validateChangelog(parsed)
}
export const readChangelog=()=>parseCanonical(readFileSync(canonical,'utf8'))
const version=v=>'1.0.'+v
function gitInfo(source,skippedVersions=[]){
 const git=(...args)=>execFileSync('git',args,{encoding:'utf8',stdio:['ignore','pipe','pipe'],timeout:10000,cwd:fileURLToPath(new URL('../',import.meta.url))}).trim()
 need(git('rev-parse','HEAD')===source,'source is not exact checkout HEAD')
 need(git('rev-parse','--is-shallow-repository')==='false','release requires full first-parent history')
 const count=Number(git('rev-list','--first-parent','--count','HEAD'))
 if(skippedVersions.length){
  const firstParents=new Set(git('rev-list','--first-parent','HEAD').split('\n'))
  for(const e of skippedVersions)need(firstParents.has(e.source)&&1000+Number(git('rev-list','--first-parent','--count',e.source))===e.versionCode,'skipped source/version is not exact checked first-parent')
 }
 const timestamp=Number(git('show','-s','--format=%ct','HEAD'))
 need(Number.isInteger(count)&&count>=1&&Number.isInteger(timestamp)&&timestamp>0,'invalid checked source metadata')
 return {versionCode:1000+count,sourceDate:new Date(timestamp*1000).toISOString().slice(0,10)}
}
export function buildChangelog(config=readChangelog(),env=process.env,readGit=gitInfo){
 validateChangelog(config)
 const mode=env.MAPPAVERBI_CHANGELOG_MODE||'development'
 const source=env.MAPPAVERBI_BUILD_SOURCE||null
 need(source===null||(typeof source==='string'&&sha.test(source)),'invalid source marker')
 need(['development','fixture','release'].includes(mode),'invalid build mode')
 let current=null,versionCode=null,sourceDate=null
 if(mode==='release'){
  need(source!==null&&!env.MAPPAVERBI_CHANGELOG_FIXTURE_CODE,'release needs exact source and no fixture code')
  need(!(config.skippedVersions||[]).some(e=>e.source===source),'skipped source cannot be released')
  const checked=readGit(source,config.skippedVersions||[]);need(code(checked.versionCode)&&date(checked.sourceDate),'invalid checked build metadata')
  need(checked.versionCode===config.current.versionCode,'curate exactly one version-matched current entry before release')
  versionCode=checked.versionCode;sourceDate=checked.sourceDate;current=config.current
 }else if(mode==='fixture'){
  need(source!==null&&typeof env.MAPPAVERBI_CHANGELOG_FIXTURE_CODE==='string'&&/^[0-9]{4,10}$/.test(env.MAPPAVERBI_CHANGELOG_FIXTURE_CODE),'fixture needs source and actual native fixture code')
  versionCode=Number(env.MAPPAVERBI_CHANGELOG_FIXTURE_CODE);need(code(versionCode),'invalid fixture code')
 }else need(!env.MAPPAVERBI_CHANGELOG_FIXTURE_CODE,'unexpected fixture code')
 return {schema:config.schema,mode,source,sourceDate,versionCode,versionName:versionCode===null?null:version(versionCode),current,history:config.history,preview:mode==='release'?null:config.current,...(config.schema===2?{skippedVersions:config.skippedVersions}:{})}
}
export function renderRepository(config=readChangelog()){
 const heading='# Changelog\n\nGenerated from release/changelog.json. Update the canonical JSON, then run node scripts/changelog.mjs --write.\n\nCurrent entry is an unpublished candidate until the matching protected-main release succeeds. Historic dates are confirmed Android publication dates (UTC). Web and iPhone distribution are separately verified.\n\n'
 validateChangelog(config)
 const skipped=(config.skippedVersions||[]).map(e=>'- '+version(e.versionCode)+' — Not published. '+e.reason+' (Source revision: '+e.source+')').join('\n')
 const lines=e=>e.changes.map(c=>'- **'+c.category+':** '+c.text).join('\n')
 return heading+'## '+version(config.current.versionCode)+' — Unpublished candidate\n\n'+config.current.title+'\n\n'+lines(config.current)+'\n\n'+(skipped?'## Unpublished build versions\n\n'+skipped+'\n\n':'')+config.history.map(e=>'## '+version(e.versionCode)+' — '+e.publishedAt.slice(0,10)+'\n\n'+e.title+'\n\n'+lines(e)+'\n\n[Android release](https://github.com/tbols2721/mappaverbi/releases/tag/android-v'+version(e.versionCode)+') · [Source](https://github.com/tbols2721/mappaverbi/commit/'+e.source+')\n').join('\n')
}
export function changelogPlugin(){
 let payload
 const create=()=>payload??=(buildChangelog())
 return {name:'mappaverbi-changelog',resolveId(id){if(id==='virtual:mappa-changelog')return '\0mappa-changelog'},load(id){if(id==='\0mappa-changelog')return 'export default '+JSON.stringify(create())},buildStart(){this.addWatchFile(fileURLToPath(canonical));create()},generateBundle(){this.emitFile({type:'asset',fileName:'whats-new.json',source:JSON.stringify(create())+'\n'})}}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const out=renderRepository()
 if(process.argv[2]==='--write')writeFileSync(markdown,out)
 else if(process.argv[2]==='--check')need(readFileSync(markdown,'utf8')===out,'CHANGELOG.md is stale')
 else throw new Error('Use --write or --check')
}
