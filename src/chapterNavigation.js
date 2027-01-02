// Exact edition-native adjacent chapter, following the existing corpus order.
// An unavailable chapter is skipped, never filled from another edition.
export function adjacentChapterVerse(db,row,edition,direction){
 if((direction!==-1&&direction!==1)||!row?.[edition])return null
 for(let i=row.ci+direction;i>=0&&i<db.chapters.length;i+=direction){
  const next=db.chapters[i].rows.find(candidate=>candidate[edition])
  if(next)return next
 }
 return null
}
export function chapterSwipeDirection(dx,dy,maxVertical){
 if(![dx,dy,maxVertical].every(Number.isFinite)||maxVertical<0)return 0
 const horizontal=Math.abs(dx),vertical=Math.max(Math.abs(dy),maxVertical)
 return horizontal>=80&&vertical<=48&&horizontal>vertical*1.8?(dx>0?1:-1):0
}
