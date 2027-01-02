import {versions} from './scripture.js'

export const bookPositionKey=(code,edition)=>code+'/'+edition
export function exactBookVerse(db,code,edition,id){
  if(!Object.hasOwn(versions,edition)||typeof id!=='string')return null
  const row=db.get(id)
  return row?.[edition]&&db.books[row.b]?.code===code?row:null
}
export function bookAvailable(book,edition){
  return Object.hasOwn(versions,edition)&&!!book?.chapters.some(c=>c.rows.some(r=>r[edition]))
}
// Choose a conservative word budget for a page, while retaining full verses.
// An unusually long verse remains intact and can scroll without a page turn.
// This is a reading-layout estimate, not exact typography measurement.
export function bookLeafBudget(width,height,fontSize){
  if(![width,height,fontSize].every(v=>Number.isFinite(v)&&v>0))return {maxWords:210,maxVerses:10}
  const measure=Math.max(80,Math.min(width,740)-100)
  const lines=Math.max(1,Math.floor((height-210)/(fontSize*1.72)))
  const words=Math.floor(lines*(measure/(fontSize*.47*6))*.78)
  return {maxWords:Math.max(20,Math.min(210,words)),maxVerses:Math.max(1,Math.min(10,Math.floor(lines/2)))}
}
// Logical leaves are edition-native; optional layout budgets do not split or
// change any verse. The durable anchor is the verse ID, never a page number.
export function bookLeaves(book,edition,budget={}){
  const maxWords=Number.isSafeInteger(budget.maxWords)?Math.max(20,Math.min(210,budget.maxWords)):210
  const maxVerses=Number.isSafeInteger(budget.maxVerses)?Math.max(1,Math.min(10,budget.maxVerses)):10
  if(!Object.hasOwn(versions,edition)||!book)return []
  const leaves=[]
  for(const chapter of book.chapters){
    let rows=[],words=0
    function flush(){if(rows.length)leaves.push({chapter:chapter.c,label:chapter.label,rows,anchor:rows[0].id});rows=[];words=0}
    for(const row of chapter.rows){
      if(!row[edition])continue
      const count=row[edition].trim().split(/\s+/u).length
      if(rows.length&&(rows.length>=maxVerses||words+count>maxWords))flush()
      rows.push(row);words+=count
    }
    flush()
  }
  return leaves
}
export function leafIndex(leaves,anchor){return leaves.findIndex(p=>p.rows.some(r=>r.id===anchor))}
export function validBookPositions(db,raw){
  if(raw===undefined)return {}
  if(!raw||typeof raw!=='object'||Array.isArray(raw)||Object.keys(raw).length>db.books.length*Object.keys(versions).length)return null
  const valid={}
  for(const [key,id] of Object.entries(raw)){
    const [code,edition,extra]=key.split('/')
    if(extra!==undefined||!exactBookVerse(db,code,edition,id))return null
    valid[bookPositionKey(code,edition)]=id
  }
  return valid
}
