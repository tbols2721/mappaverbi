// Pass the ccel_fathers_complete/downloads directory of the pinned ThML archive.
// https://github.com/kyle-mirich/church-fathers-schaff-set/tree/7297825d520102f640c86b5798282e7570456c68
import {readFileSync,writeFileSync} from 'node:fs'
import {db} from './coverage.mjs'

function scan(x){

 let stack=[], obj={}
 for(let m of x.matchAll(/<div(\d)\b[^>]+>|<scripRef\b[^>]*osisRef="Bible:([\w.:-]+)"[^>]*>/g)){
   if(m[1]){
    stack.length=+m[1]-1
    stack.push([m[0].match(/\bid="([^"]+)"/)?.[1],m[0].match(/\stitle="([^"]+)"/)?.[1]||m[0].match(/\bshorttitle="([^"]+)"/)?.[1]||''])
   }else if(m[2]&&stack.at(-1)?.[0]&&/\.\d+\.\d+/.test(m[2])){
    let id=stack.at(-1)[0]
    let row=obj[id]??=[stack.map(x=>x?.[1]),[]]
    row[1].push(m[2])
   }
 }

 return obj
}
function heading(v,parts){
 const volume=Number(v.slice(-2))
 const titles={ANF03:'Tertullian',NPNF2_04:'Athanasius',NPNF2_05:'Gregory of Nyssa',NPNF2_06:'Jerome',NPNF2_08:'Basil',NPNF2_10:'Ambrose',NPNF2_14:'Council records'}
 const lead=titles[v]||(v.startsWith('NPNF1')?(volume<9?'Augustine':'Chrysostom'):'')
 const short=part=>part.replace(/&amp;/g,'and').replace(/&quot;/g,'"').replace(/\s+/g,' ').trim()
  .replace(/^(Chapter|Chap\.|Book|Homily|Letter|Sermon|Tractate|Part|Oration) ([IVXLCDM]+|\d+)\b[. —].*$/i,'$1 $2')
  .replace(/^The Homilies of St. John Chrysostom,? (?:Archbishop of Constantinople,? )?on (?:the )?/i,'Homilies on ')
  .replace(/[.\s]+$/g,'')
 const labels=parts.filter(Boolean).map(short)
 if(/^(Preface|Introduct|Prolegomen|Index|Comparative|Table |Bibliograph)/i.test(labels[0])||
   labels.some(s=>/^(Introductory|Editor.s|Translator.s|Elucidations|Spurious|Pseudo-|Apocrypha|The Decretals|Appendix|Textual Notes|Excursus)/i.test(s)))return
 if(v==='NPNF2_09'&&labels[0]==='Title Page')labels[0]='Hilary of Poitiers'
 if(lead)labels.unshift(lead)
 return labels.filter(Boolean).map(x=>x.length>70?x.slice(0,68).replace(/\s+\S*$/,'')+'…':x).join(' · ')
}
function compile(books,read,valid){
 const sections=[], refs={}
 for(const v of books){
  const data=read(v)
  const volume=v.toLowerCase().replace('_','')
  for(const [part,[parts,numbers]] of Object.entries(data)){
   if(!/^[a-z0-9_.-]+$/i.test(part))continue
   const title=heading(v,parts)
   if(!title)continue
   const hits=new Set()
   for(const number of numbers){
    const [id,last]=number.split('-')
    const match=id.match(/^(\w+\.\d+\.)(\d+)$/)
    if(!match||!valid(id)||last&&(!last.startsWith(match[1])||!valid(last)))continue
    const end=Number((last||id).split('.')[2])
    if(end>180)continue
    for(let n=+match[2];n<=end;n++)if(valid(match[1]+n))hits.add(match[1]+n)
   }
   if(!hits.size)continue
   const key=sections.push([volume,part,title])-1
   for(const id of hits)(refs[id]??=[]).push(key)
  }
 }
 return {sections,refs}
}
const books=["ANF01","ANF02","ANF03","ANF04","ANF05","ANF06","ANF07","ANF08","ANF09","NPNF1_01","NPNF1_02","NPNF1_03","NPNF1_04","NPNF1_05","NPNF1_06","NPNF1_07","NPNF1_08","NPNF1_09","NPNF1_10","NPNF1_11","NPNF1_12","NPNF1_13","NPNF1_14","NPNF2_01","NPNF2_02","NPNF2_03","NPNF2_04","NPNF2_05","NPNF2_06","NPNF2_07","NPNF2_08","NPNF2_09","NPNF2_10","NPNF2_11","NPNF2_12","NPNF2_13","NPNF2_14"]
const result=compile(books,v=>scan(readFileSync(process.argv[2]+'/'+v+'/'+v+'.xml','utf8')),id=>{
 const row=db.get(id)
 return row?.drc||row?.kjv
})
writeFileSync('data/patristic.json',JSON.stringify(result))
