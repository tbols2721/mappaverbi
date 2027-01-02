import shape from './tanakhShape.json' with {type:'json'}

export const nativeEditions=Object.freeze([{id:'jps1917',label:'JPS 1917 · The Jewish Bible (Tanakh)',language:'English',bookCount:24,componentCount:39,referenceSystem:'JPS-native',direction:'ltr'}])
export const nativeEdition=id=>nativeEditions.find(e=>e.id===id)||null
export const tanakhGroups=Object.freeze(shape.groups.map(g=>Object.freeze({name:g.name,books:Object.freeze(g.books.map(b=>Object.freeze({name:b.name,components:Object.freeze([...b.components])})))})))
export const tanakhBooks=Object.freeze(Object.keys(shape.books))
export const tanakhBook=code=>Object.hasOwn(shape.books,code)?shape.books[code]:null
export const firstTanakhId='Gen.1.1'
export function validTanakhId(id){
 if(typeof id!=='string'||id.length>24)return false
 const m=/^([1-3]?[A-Za-z]+)\.([1-9]\d{0,2})\.([1-9]\d{0,2})$/.exec(id)
 if(!m)return false
 const book=tanakhBook(m[1]),chapter=Number(m[2]),verse=Number(m[3]);return !!book&&chapter<=book.chapters.length&&verse<=book.chapters[chapter-1]
}
export function parseTanakhRoute(hash){
 if(typeof hash!=='string'||!hash.startsWith('#tanakh/'))return null
 const segments=hash.slice(1).split('/')
 if(!nativeEdition(segments[1]))return null
 if(segments.length===2)return {name:'tanakhReader',tanakhEdition:segments[1]}
 if(segments.length===3&&validTanakhId(segments[2]))return {name:'tanakhReader',tanakhEdition:segments[1],tanakhAnchor:segments[2]}
 return {name:'tanakhReader',tanakhEdition:segments[1],tanakhInvalid:true}
}
export function tanakhAddress(panel){
 const id=nativeEdition(panel?.tanakhEdition)?.id||'jps1917'
 return '#tanakh/'+id+(validTanakhId(panel?.tanakhAnchor)?'/'+panel.tanakhAnchor:'')
}
