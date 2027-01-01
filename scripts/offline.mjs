// Build a content-addressed cache. Only delete caches owned by this scope.
import { readdirSync,readFileSync,writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { gunzipSync } from 'node:zlib'
// Optional exact source commit supplied by trusted CI or release operator.
const supplied=process.env.MAPPAVERBI_BUILD_SOURCE
if(supplied&&!/^[a-f0-9]{40}$/.test(supplied))throw new Error('Invalid MAPPAVERBI_BUILD_SOURCE')
writeFileSync('dist/release.json',JSON.stringify({name:'Mappa Verbi',source:supplied||null})+'\n')
const files=readdirSync('dist',{recursive:true,withFileTypes:true})
  .filter(f=>f.isFile() && f.name!=='sw.js' && f.name!=='.nojekyll')
  .map(f=>(f.parentPath+'/'+f.name).replaceAll('\\','/').replace(/^dist\//,'')).sort()
const hash=createHash('sha256')
const digest=bytes=>({bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')})
const integrity=Object.fromEntries(files.map(path=>{
  const bytes=readFileSync('dist/'+path)
  hash.update(path).update(bytes)
  // Some servers set HTTP Content-Encoding: gzip on packaged .gz files.
  // Fetch exposes the decoded bytes in that case, not transport bytes.
  const variants=[digest(bytes)]
  if(path.endsWith('.gz'))variants.push(digest(gunzipSync(bytes,{maxOutputLength:16*1024*1024})))
  return [path,variants]
}))
const worker=readFileSync('scripts/worker.js','utf8')
hash.update(worker)
const version=hash.digest('hex').slice(0,16)
writeFileSync('dist/sw.js','const revision='+JSON.stringify(version)+', files='+JSON.stringify(files)+', integrity='+JSON.stringify(integrity)+'\n'+worker)
