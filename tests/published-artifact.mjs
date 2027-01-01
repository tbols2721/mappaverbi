import assert from 'node:assert/strict'
import {readFile,readdir} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {resolve} from 'node:path'

// Both the real post-deployment check and isolated two-path migration test
// use this exact artifact verification. The public URL is chosen by the
// caller; every requested asset is a fixed member of the local build.
export async function verifyPublishedArtifact(request,url,source,dist='dist'){
  assert.match(source||'',/^[a-f0-9]{40}$/,'Published verification requires exact expected source SHA')
  const root=resolve(dist)
  const marker=JSON.parse(await readFile(resolve(root,'release.json'),'utf8'))
  assert.equal(marker.source,source,'Build the expected source before checking the published artifact')
  async function getPublished(path){
    const href=new URL(path.split('/').map(encodeURIComponent).join('/'),url).href
    const response=await request.get(href,{headers:{'Cache-Control':'no-cache'},timeout:20000})
    assert.ok(response.ok(),'Canonical published asset unavailable: '+path)
    assert.equal(response.url(),href,'Unexpected published redirect: '+path)
    return response
  }
  const release=await getPublished('release.json')
  assert.deepEqual(await release.json(),marker,'Published source marker mismatch')
  // Verify actual bytes, not just the worker's embedded revision. A stale
  // asset beside a correct release marker must still fail verification.
  const digest=bytes=>createHash('sha256').update(bytes).digest('hex')
  async function compareAsset(path){
    const response=await getPublished(path)
    assert.equal(digest(await response.body()),digest(await readFile(resolve(root,path))),'Published asset differs: '+path)
  }
  await compareAsset('sw.js')
  const assets=(await readdir(root,{recursive:true,withFileTypes:true}))
    .filter(entry=>entry.isFile()&&!['.nojekyll','sw.js','release.json'].includes(entry.name))
    .map(entry=>resolve(entry.parentPath,entry.name).slice(root.length+1)).sort()
  for(let i=0;i<assets.length;i+=4)await Promise.all(assets.slice(i,i+4).map(compareAsset))
  console.log('Published exact source marker, worker and '+assets.length+' static assets verified.')
}
