import {writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
import {privacyContent,supportContent,reviewedDate} from '../src/privacyContent.js'
const escape=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
export function renderPolicy(title,sections){
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Mappa Verbi · ${escape(title)}</title>
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; base-uri 'none'; form-action 'none'">
<link rel="stylesheet" href="./policy.css">
</head>
<body><main><nav aria-label="Policy navigation"><a href="./">Mappa Verbi</a><a href="./privacy.html">Privacy</a><a href="./support.html">Support and rights</a><a href="./NOTICES.txt">Sources and licenses</a></nav>
<h1>${escape(title)}</h1><p>Current implementation · reviewed ${reviewedDate}</p>
${sections.map(section=>`<section><h2>${escape(section.title)}</h2>\n${section.body.map(p=>'<p>'+escape(p)+'</p>').join('\n')}\n${section.links?.length?'<ul>'+section.links.map(([label,href])=>'<li><a href="'+escape(href)+'" rel="noopener noreferrer">'+escape(label)+'</a></li>').join('')+'</ul>':''}</section>`).join('\n')}
</main></body></html>
`
}
export const policyFiles=[
  ['privacy.html','Privacy notice',privacyContent],
  ['support.html','Support and rights',supportContent]
]
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  for(const [name,title,sections] of policyFiles)writeFileSync(new URL('../public/'+name,import.meta.url),renderPolicy(title,sections))
}
