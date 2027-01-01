// Work mode is independent of appearance and the legacy Scripture/journal schema.
export const readingModeKey='mappaverbi:mode:1'
export const readingModes=Object.freeze({read:'Read',study:'Study',deep:'Deep',research:'Research'})
export const validReadingMode=value=>typeof value==='string'&&Object.hasOwn(readingModes,value)?value:'read'
export function effectiveReadingMode(value,wide,isNative=false){
  const mode=validReadingMode(value)
  return mode==='research'&&(!wide||isNative)?'study':mode
}
export function readReadingMode(storage){
  try{return validReadingMode((storage??globalThis.localStorage)?.getItem(readingModeKey))}catch{return 'read'}
}
export function writeReadingMode(value,storage){
  try{(storage??globalThis.localStorage)?.setItem(readingModeKey,validReadingMode(value));return true}catch{return false}
}
const fixedPath='mappaverbi-mode-v1.txt'
export function nativeReadingModeStore(files,directory,encoding,storage){
  const target={path:fixedPath,directory}
  let queue=Promise.resolve()
  const known=v=>v==='read'||v==='study'||v==='deep'||v==='research'
  async function readFile(){
    try{
      const stat=await files.stat(target)
      if(stat.type!=='file'||![4,5,8].includes(stat.size))return null
      const {data}=await files.readFile({...target,encoding})
      return known(data)&&data.length===stat.size?data:null
    }catch{return null}
  }
  return {
    async read(){return (await readFile())??readReadingMode(storage)},
    save(value){
      if(!known(value))return Promise.resolve(false)
      const job=queue.then(async()=>{
        try{await files.writeFile({...target,encoding,data:value});if(await readFile()!==value)return false;writeReadingMode(value,storage);return true}catch{return false}
      })
      queue=job.then(()=>undefined,()=>undefined)
      return job
    }
  }
}
export async function getNativeReadingModeStore(){
  const {Filesystem,Directory,Encoding}=await import('@capacitor/filesystem')
  return nativeReadingModeStore(Filesystem,Directory.LibraryNoCloud,Encoding.UTF8)
}
