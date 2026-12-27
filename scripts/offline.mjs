// Build a content-addressed cache. Only delete caches owned by this scope.
import { readdirSync,readFileSync,writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
const files=readdirSync('dist',{recursive:true,withFileTypes:true})
  .filter(f=>f.isFile() && f.name!=='sw.js')
  .map(f=>(f.parentPath+'/'+f.name).replaceAll('\\','/').replace(/^dist\//,'')).sort()
const hash=createHash('sha256')
for (const path of files) hash.update(path).update(readFileSync('dist/'+path))
const version=hash.digest('hex').slice(0,16)
writeFileSync('dist/sw.js','const revision='+JSON.stringify(version)+', files='+JSON.stringify(files)+'\n'+readFileSync('scripts/worker.js','utf8'))
