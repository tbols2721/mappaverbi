import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
const file=new URL('../public/text/12.gz',import.meta.url)
const bytes=readFileSync(file)
const book=JSON.parse(gunzipSync(bytes)).find(b=>b.code==='Acts')
if(!book||book.chapters.length!==28)throw Error('Unexpected Acts corpus')
const editions=['drc','vul','cpdv','kjv','web']
const chapters=book.chapters.map((rows,i)=>({chapter:i+1,slots:rows.length,available:Object.fromEntries(editions.map((e,j)=>[e,rows.filter(r=>typeof r[j]==='string'&&r[j].trim()).length])),missing:Object.fromEntries(editions.map((e,j)=>[e,rows.flatMap((r,k)=>typeof r[j]==='string'&&r[j].trim()?[]:[k+1])]))}))
console.log(JSON.stringify({book:'Acts',sourcePath:'public/text/12.gz',sourceSHA256:createHash('sha256').update(bytes).digest('hex'),chapters},null,2))
