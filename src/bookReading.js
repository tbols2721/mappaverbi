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
// Logical leaves are edition-native and independent of viewport. A verse is
// indivisible: exceptional long verses get their own scrollable leaf.
export function bookLeaves(book,edition){
  if(!Object.hasOwn(versions,edition)||!book)return []
  const leaves=[]
  for(const chapter of book.chapters){
    let rows=[],words=0
    function flush(){if(rows.length)leaves.push({chapter:chapter.c,label:chapter.label,rows,anchor:rows[0].id});rows=[];words=0}
    for(const row of chapter.rows){
      if(!row[edition])continue
      const count=row[edition].trim().split(/\s+/u).length
      if(rows.length&&(rows.length>=10||words+count>210))flush()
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
