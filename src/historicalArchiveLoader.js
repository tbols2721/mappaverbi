import {archiveById,verifyArchiveBytes} from './historicalArchiveData.js'

// Fixed static URLs; the text files become individual hashed assets, never
// JavaScript text in the entry bundle. No user input is used in a request path.
const paths=import.meta.glob(['../documents/historical/*/*.txt','../documents/jewish-historical/*.txt'],{query:'?url&no-inline',import:'default',eager:true})
export async function loadArchiveDocument(id,signal){
  const doc=archiveById(id)
  if(!doc)throw new Error('Unknown historical archive document')
  const prefix=doc.kind==='historical'?'historical':'jewish-historical'
  const asset=paths['../documents/'+prefix+'/'+doc.path]
  if(typeof asset!=='string')throw new Error('Archive text missing')
  const url=new URL(asset,location.href),here=new URL(location.href)
  if(url.protocol!==here.protocol||url.host!==here.host||url.username||url.password)throw new Error('Archive source must be bundled')
  const response=await fetch(url.href,{signal,redirect:'error',credentials:'same-origin'})
  if(!response.ok||!response.body)throw new Error('Archive text unavailable')
  const reader=response.body.getReader(),bytes=new Uint8Array(doc.bytes)
  let offset=0
  try{
    while(true){
      const {done,value}=await reader.read()
      if(done)break
      if(!(value instanceof Uint8Array)||value.length>bytes.length-offset)throw new Error('Archive text exceeds expected size')
      bytes.set(value,offset);offset+=value.length
    }
  }finally{await reader.cancel().catch(()=>{});reader.releaseLock()}
  if(offset!==bytes.length)throw new Error('Archive text incomplete')
  return verifyArchiveBytes(doc,bytes)
}
