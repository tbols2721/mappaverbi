import {createHash} from 'node:crypto'
import {existsSync,lstatSync,mkdirSync,readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {dirname,join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {churchDocuments,churchDocumentEditions} from '../src/churchDocuments.js'

const root=fileURLToPath(new URL('../documents/foundational/',import.meta.url))
const sourceFile=fileURLToPath(new URL('../src/churchDocuments.js',import.meta.url))
const hash=bytes=>createHash('sha256').update(bytes).digest('hex')
const groups={
  nicaea:['councils/01-nicaea','Nicaea I (325)'],
  constantinople:['councils/02-constantinople','Constantinople I (381)'],
  ephesus:['councils/03-ephesus','Ephesus (431)'],
  chalcedon:['councils/04-chalcedon','Chalcedon (451)'],
  'constantinople-ii':['councils/05-constantinople-ii','Constantinople II (553)'],
  'constantinople-iii':['councils/06-constantinople-iii','Constantinople III (680–681)'],
  'nicaea-ii':['councils/07-nicaea-ii','Nicaea II (787)'],
  ignatius:['fathers/ignatius-of-antioch','Ignatius of Antioch']
}
const sourceDigests={
  'npnf2-xiv-1900':'4ae3cb29edcb7b8e58bb9246049243c464b6839f88f6730f98b80122770b9bb4',
  'anf-i-1887':'8012ea0e35b497d2fbd783f9d4fd7b3a27d98c6dc66fd427b50d7312e6dd45af'
}
const pageInfo={
  'npnf2-xiv-1900':{url:'https://archive.org/details/sevenecumenicalc00perc',offset:41},
  'anf-i-1887':{url:'https://archive.org/details/antenicenefathers01robe',offset:17}
}
const idPattern=/^[a-z0-9]+(?:-[a-z0-9]+)*$/
const sectionLink=(edition,locator)=>{
  const page=locator.match(/^pp?\. (\d+)/)
  if(!page)throw new Error('Missing printed page')
  const {url,offset}=pageInfo[edition]
  return url+'/page/n'+(Number(page[1])+offset)+'/mode/1up'
}
function assertId(value){if(!idPattern.test(value))throw new Error('Invalid archive identifier')}
function prepare(){
  const files=new Map(), index=[], documentIDs=new Set()
  for(const doc of churchDocuments){
    assertId(doc.id)
    if(documentIDs.has(doc.id)||!Object.hasOwn(groups,doc.ownerId)||!Object.hasOwn(churchDocumentEditions,doc.editionId))throw new Error('Invalid document identity')
    documentIDs.add(doc.id)
    const [folder,group]=groups[doc.ownerId], edition=churchDocumentEditions[doc.editionId], file=folder+'/'+doc.id+'.txt'
    const status=doc.completeness==='complete'?'Complete selected historical translation body (not complete proceedings or apparatus).':doc.completeness==='excerpt'?'Excerpt: source edition abbreviates or preserves only part of the selected text.':null
    if(!status)throw new Error('Unknown document completeness')
    let text=[doc.title,'Collection: '+group,'Document ID: '+doc.id,'Edition: '+edition.title+' ('+edition.year+')','Editors: '+edition.editor,'Printed pages: '+doc.locator,
      'Rights: '+edition.rights+'; historical translation public domain in the United States.','Scope: '+status,'Editorial context: '+doc.notes,'Original scan: '+doc.sourceUrl,
      'CCEL transcription: '+edition.transcriptionUrl,'Transcription SHA-256 at extraction: '+sourceDigests[doc.editionId],
      'This edition preserves historical wording, including polemical passages. No endorsement or current legal/Church authority is implied.','',
      '================================================================',''].join('\n')+'\n'
    const sections=[], seen=new Set()
    for(const section of doc.sections){
      assertId(section.id)
      if(seen.has(section.id))throw new Error('Duplicate document section')
      seen.add(section.id)
      const scan=sectionLink(doc.editionId,section.locator)
      text+=section.title+' ['+section.id+']\nPrinted locator: '+section.locator+'\nOriginal scan: '+scan+'\n\n'
      const byteStart=Buffer.byteLength(text), body=Buffer.from(section.text,'utf8')
      text+=section.text
      const byteEnd=Buffer.byteLength(text)
      sections.push({id:section.id,title:section.title,locator:section.locator,scan,byteStart,byteEnd,sha256:hash(body)})
      text+='\n\n'
    }
    const bytes=Buffer.from(text.slice(0,-1),'utf8') // one final newline; preserve each recorded section body
    files.set(file,bytes)
    index.push({id:doc.id,ownerId:doc.ownerId,collection:group,path:file,title:doc.title,category:doc.category,completeness:doc.completeness,
      editionId:doc.editionId,locator:doc.locator,scan:doc.sourceUrl,notes:doc.notes,bytes:bytes.length,sha256:hash(bytes),sections})
  }
  const manifest={schemaVersion:1,source:'src/churchDocuments.js',sourceSha256:hash(readFileSync(sourceFile)),documentCount:index.length,
    sectionCount:index.reduce((n,d)=>n+d.sections.length,0), editions:Object.fromEntries(Object.entries(churchDocumentEditions).map(([id,e])=>[id,{...e,transcriptionSha256:sourceDigests[id]}])),documents:index}
  files.set('manifest.json',Buffer.from(JSON.stringify(manifest,null,2)+'\n'))
  const overview=['# Foundational Church documents','','The repository holds actual historical English translation texts, grouped by council and Father. They are readable without building or running Mappa Verbi.','',
    '**32 documents, 321 sections.** Each text includes edition, editor, printed page, original scan and CCEL locator. [Machine-readable manifest](manifest.json) contains exact SHA-256 checksums and byte ranges for each section.','',
    'The term **complete** applies only to the selected historical translation body, excluding apparatus and separately identified text. It does not mean that complete historical council minutes survive. **Excerpt** marks partial or abbreviated source material. Historical polemical wording is preserved as evidence, not endorsed.','',
    'These historical English translations date to 1887 and 1900 and are public domain in the United States. The repository does not redistribute modern commentary, source website annotations, the parallel longer or spurious Ignatian letters, or facsimile scans. The linked original editions permit checking the text against the printed pages.','',
    'See [archival provenance and verification](../../docs/church-documents-provenance.md) for edition rights, transcription decisions, original source checks and limitations. The [archival guide](GUIDE.md) explains regeneration and citation.','']
  for(const [folder,group] of Object.values(groups)){
    overview.push('## '+group,'')
    for(const d of index.filter(d=>d.path.startsWith(folder+'/')))overview.push('- ['+d.title+']('+d.path+') · '+d.locator+' · '+(d.completeness==='complete'?'Complete selected text':'Excerpt'))
    overview.push('')
  }
  files.set('README.md',Buffer.from(overview.join('\n')))
  return files
}
export function expectedArchive(){return prepare()}
function safeDirectories(path){
  // Refuse symlink components before creating or overwriting generated files.
  const parts=path.split('/')
  let current=root
  if(!existsSync(current))throw new Error('Archive root missing')
  if(!lstatSync(current).isDirectory()||lstatSync(current).isSymbolicLink())throw new Error('Unsafe archive root')
  for(const name of parts.slice(0,-1)){
    current=join(current,name)
    if(!existsSync(current))mkdirSync(current)
    const info=lstatSync(current)
    if(!info.isDirectory()||info.isSymbolicLink())throw new Error('Unsafe archive directory')
  }
}
function managed(path){return path==='manifest.json'||path==='README.md'||path.endsWith('.txt')}
function existingFiles(path=root,prefix=''){
  const info=lstatSync(path)
  if(info.isSymbolicLink()||!info.isDirectory())throw new Error('Unsafe archive directory')
  const result=[]
  for(const name of readdirSync(path)){
    const sub=prefix+name,actual=join(path,name),info=lstatSync(actual)
    if(info.isSymbolicLink())throw new Error('Archive contains symlink')
    if(info.isDirectory())result.push(...existingFiles(actual,sub+'/'))
    else if(info.isFile()&&managed(sub))result.push(sub)
    else if(sub!=='GUIDE.md')throw new Error('Unexpected archive entry: '+sub)
  }
  return result
}
export function checkArchive(){
  const expected=prepare(), actual=existingFiles()
  if(actual.length!==expected.size||actual.some(p=>!expected.has(p)))throw new Error('Archive file set differs from the text catalogue')
  for(const [path,bytes] of expected)if(!readFileSync(join(root,path)).equals(bytes))throw new Error('Archive bytes differ: '+path)
  return expected.size
}
function writeArchive(){
  const files=prepare()
  if(existingFiles().some(path=>!files.has(path)))throw new Error('Unrecognized managed archive file: review before regeneration')
  for(const [path,bytes] of files){
    safeDirectories(path)
    const dest=join(root,path)
    if(existsSync(dest)&&(!lstatSync(dest).isFile()||lstatSync(dest).isSymbolicLink()))throw new Error('Unsafe archive output')
    writeFileSync(dest,bytes)
  }
  return checkArchive()
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const mode=process.argv[2]||'--check'
  if(process.argv.length>3||!['--check','--write'].includes(mode))throw new Error('Use --check (default) or explicit --write')
  const count=mode==='--write'?writeArchive():checkArchive()
  console.log('Verified '+count+' foundational archive files.')
}
