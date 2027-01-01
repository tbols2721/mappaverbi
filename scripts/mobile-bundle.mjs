import { cpSync, existsSync, readdirSync, readFileSync, renameSync, rmSync } from 'node:fs'
import { join } from 'node:path'
const source='dist', target='mobile-dist'
if (!existsSync(join(source,'index.html'))) throw new Error('Build the web bundle first.')
rmSync(target,{recursive:true,force:true})
cpSync(source,target,{recursive:true})
rmSync(join(target,'sw.js'),{force:true})
let count=0
for(const directory of ['text','study']){
  for(const name of readdirSync(join(target,directory))){
    if(!name.endsWith('.gz')) continue
    const path=join(target,directory,name), bytes=readFileSync(path)
    if(bytes[0]!==31 || bytes[1]!==139)throw new Error('Expected gzip payload: '+name)
    const next=path.slice(0,-3)+'.bin'
    if(existsSync(next))throw new Error('Native asset collision: '+next)
    renameSync(path,next)
    count++
  }
}
if(count<19) throw new Error('Missing bundled scripture or study assets.')
console.log('Native bundle retains '+count+' compressed payloads under .bin names; website dist remains unchanged.')
