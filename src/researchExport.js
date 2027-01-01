// Research export fields are untrusted text even when coming from local
// rendering. Preserve visible note wording but make it inert Markdown.
export function markdownText(value){
  return String(value).replace(/[\u0000-\u001f\u007f\u2028\u2029]/g,' ')
    .replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
    .replaceAll('\\','\\\\').replace(/[`*_{}\[\]()#+.!|~-]/g,m=>'\\'+m)
}
export function literalNote(value){
  return String(value).replace(/\r\n?|\u2028|\u2029/g,'\n').split('\n').map(line=>'    '+line).join('\n')
}
export function citationUrl(value){
  if(typeof value!=='string'||value.length>2048||/[\u0000-\u001f\u007f]/.test(value))return null
  try{
    const url=new URL(value)
    return url.protocol==='https:'&&!url.username&&!url.password&&url.href.length<=2048?url.href:null
  }catch{return null}
}
export function sourceCitation(title,value){
  const url=citationUrl(value)
  return url?'- '+markdownText(title)+': <'+url.replace(/[<>]/g,ch=>encodeURIComponent(ch))+'>':null
}
