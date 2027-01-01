#!/usr/bin/env node
import { parseArgs } from 'node:util'
import { createInterface } from 'node:readline'
import { createReader, editionCode, searchLimit, ReaderError, safeRecord } from './reader.mjs'

const HELP = `MappaVerbi — offline terminal reader

Usage: node cli/mappaverbi.mjs [--edition CODE] [--limit N] [--json] COMMAND [REFERENCE|QUERY]

Commands:
  read John 3:16           read verse, chapter, or within-chapter range
  chapter John 3          read chapter
  search good shepherd    search selected edition, up to 20 results by default
  refs John 3:16          cross-references and separate word matches
  guide John 3:16         available editorial and historical notes with sources
  editions                list editions (drc, vul, cpdv, kjv, web)
  sources                 display bundled attribution and license notices
  interactive             keyboard-driven reader (TTY only)
  help                    show commands

Interactive shortcuts (press Enter after command):
  g REFERENCE / read REF  go to a passage
  n / j, p / k            next / previous verse
  nc, pc                  next / previous chapter
  c                       current chapter
  e CODE                  switch edition at mapped verse
  /QUERY                  search
  x / refs, s / guide     current verse references or guide
  h / ?, q                help / quit

No accounts, network requests, saved reading positions, shell commands or web/mobile state changes.`

function render(result) {
  if(result.kind==='sources')return result.text
  if(result.kind==='editions')return result.editions.map(({code,name})=>code+'  '+name).join('\n')
  const title=result.edition_name ? result.edition_name+' ['+result.edition+']' : ''
  const rowText=row=>row.reference+'  '+(row.text??'[not present in this edition]')
  if(result.kind==='reading')return [title,result.reference,'',...result.rows.map(rowText),'',result.notice].join('\n')
  if(result.kind==='edition')return title+' · '+result.reference
  if(result.kind==='search')return [title,'Matches: '+result.total+'; showing '+result.rows.length,'',
    ...result.rows.map(rowText)].join('\n')
  if(result.kind==='references')return [title,result.reference,'','Ranked cross-references:',
    ...(result.ranked.length?result.ranked.map(rowText):['None available in this edition.']),
    '', 'Word matches (Douay–Rheims):', ...(result.words.length?result.words.map(rowText):['None.']),
    '',result.source,result.notice].join('\n')
  if(result.kind==='guide')return [title,result.reference,'',
    'Traditional reference: '+(result.mappings.traditional??'not mapped')+
      ' · Modern reference: '+(result.mappings.modern??'not mapped'),'',
    ...(result.items.length?result.items.flatMap(item=>[
      item.kind+' · '+item.anchor, item.phrase?item.phrase:'', item.rendering?item.rendering:'',item.text,
      'Source: '+item.source+(item.url?' — '+item.url:''),item.license?'License: '+item.license:'',
      item.related_reference?'Related: '+item.related_reference+(item.related_reason?' — '+item.related_reason:''):'',''
    ].filter(Boolean).concat('')):['No local explanatory note found.']),result.notice].join('\n')
  return ''
}

function publish(result,json=false) {
  const safe=safeRecord(result)
  process.stdout.write((json?JSON.stringify(safe,null,2):render(safe))+'\n')
}
function error(err) {
  process.stderr.write((err instanceof ReaderError ? err.message : 'Unable to read bundled Scripture or study data.')+'\n')
}
const aliases={g:'read',n:'next',j:'next',p:'prev',k:'prev',nc:'next-chapter',pc:'prev-chapter',
  c:'chapter',e:'edition',x:'refs',s:'guide',h:'help','?':'help',q:'quit',exit:'quit'}

async function interactive(reader) {
  if (!process.stdin.isTTY || !process.stdout.isTTY) throw new ReaderError('Interactive mode requires a terminal. Use the scriptable commands for pipes.')
  const rl=createInterface({input:process.stdin,output:process.stdout,terminal:true,historySize:0})
  const run=async line=>{
    if(line.length>512 || /[\p{Cc}\p{Cf}\p{Cs}]/u.test(line))throw new ReaderError('Invalid command or command too long.')
    let command,arg
    const clean=line.trim()
    if(!clean)command='next',arg=''
    else if(clean.startsWith('/'))command='search',arg=clean.slice(1)
    else {
      const match=clean.match(/^(\S+)(?:\s+(.*))?$/)
      command=match[1].toLowerCase();arg=match[2]||''
      if(Object.hasOwn(aliases,command))command=aliases[command]
    }
    if(command==='quit')return false
    if(command==='help'){process.stdout.write(HELP+'\n');return true}
    publish(await reader.execute(command,arg))
    return true
  }
  try {
    process.stdout.write('MappaVerbi — offline terminal reader. Press h for help, q to quit.\n')
    publish(await reader.execute('read'))
    rl.setPrompt('mappaverbi> ')
    rl.prompt()
    rl.on('SIGINT',()=>rl.close())
    for await(const line of rl){
      try{if(!await run(line))break}catch(err){error(err)}
      rl.prompt()
    }
  } finally {rl.close()}
}

async function main() {
  let args
  try {
    args=parseArgs({options:{edition:{type:'string'},limit:{type:'string'},json:{type:'boolean'},help:{type:'boolean'}},
      allowPositionals:true,strict:true})
  }catch{throw new ReaderError('Invalid arguments. Use --help.')}
  const {values,positionals}=args
  const [command,...rest]=positionals
  if(values.help||command==='help'||(!command&&!process.stdin.isTTY)){
    process.stdout.write(HELP+'\n');return
  }
  const edition=editionCode(values.edition??'drc'),limit=searchLimit(values.limit??'20')
  const action=command||'interactive'
  if(action==='interactive'&&(rest.length||values.json))throw new ReaderError('Interactive mode accepts no reference or JSON output.')
  if(!['read','chapter','search','refs','guide','editions','sources','interactive'].includes(action))
    throw new ReaderError('Unknown command. Use --help.')
  if(['read','chapter','search','refs','guide'].includes(action)&&!rest.length)
    throw new ReaderError('Supply a reference or query. Use --help.')
  const reader=createReader(edition,limit)
  if(action==='interactive')await interactive(reader)
  else publish(await reader.execute(action,rest.join(' ')),values.json)
}

process.stdout.on('error',err=>{if(err.code==='EPIPE')process.exit(0);else process.exit(1)})
main().catch(err=>{error(err);process.exitCode=1})
