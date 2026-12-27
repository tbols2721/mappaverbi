// Ranges checked against the bundled DRC and KJV. Each row names a book, a
// traditional chapter & start/end verse and the chapter & start verse in KJV.
// Some longer verses span two references. Use a common starting verse for study.
const blocks=[
 ['Gen',49,32,32,49,33],['Gen',50,23,25,50,24],['Exod',40,14,36,40,16],
 ['Lev',26,45,45,26,46],['Num',13,1,1,12,16],['Num',13,2,34,13,1],
 ['Num',20,30,30,20,29],['Num',30,1,1,29,40],['Num',30,2,17,30,1],
 ['Josh',4,24,25,4,23],['Josh',5,15,16,5,14],['Josh',21,37,37,21,38],['Josh',21,38,43,21,40],
 ['Judg',21,24,24,21,25],['1Sam',24,1,1,23,29],['1Sam',24,2,23,24,1],
 ['1Kgs',22,44,54,22,43],['Neh',3,31,31,3,32],['Neh',12,34,46,12,35],
 ['Job',16,6,23,16,5],['Job',39,31,35,40,1],['Job',40,1,19,40,6],['Job',40,20,28,41,1],['Job',41,1,25,41,10],
 ['Eccl',4,17,17,5,1],['Eccl',5,1,19,5,2],['Eccl',7,1,1,6,12],['Eccl',7,2,30,7,1],
 ['Song',1,1,16,1,2],['Song',5,17,17,6,1],['Song',6,1,12,6,2],
 ['Isa',45,25,26,45,24],['Isa',46,12,12,46,13],['Jer',37,5,20,37,6],
 ['Dan',3,91,97,3,24],['Dan',3,98,100,4,1],['Dan',4,1,34,4,4],
 ['Hos',14,1,1,13,16],['Hos',14,2,10,14,1],['Amos',6,11,15,6,10],
 ['Jonah',2,1,1,1,17],['Jonah',2,2,11,2,1],['Mic',5,12,14,5,13],
 ['Hag',2,1,1,1,15],['Hag',2,2,24,2,1],
 ['Matt',17,15,26,17,16],['Mark',4,40,40,4,41],['Mark',8,39,39,9,1],['Mark',9,1,49,9,2],
 ['John',6,52,72,6,51],['Acts',7,56,59,7,57],['Acts',14,7,27,14,8],
 ['2Cor',13,13,13,13,14],['1Thess',4,12,17,4,13],['2Thess',2,11,16,2,12]
]
const modern=new Map(),traditional=new Map()
for(const [book,c,start,end,target,first] of blocks){
  for(let n=start;n<=end;n++){
    const key=[book,c,n].join('.'),other=[book,target,first+n-start].join('.')
    modern.set(key,other)
    if(c!==target||first>start||first===1||n>start||book==="Dan")traditional.set(other,key)
  }
}
// Some KJV verses are part of the preceding DRC verse.
for(const [a,b] of [
 ['Exod.40.14','Exod.40.13'],['Exod.40.15','Exod.40.13'],
 ['Josh.21.37','Josh.21.36'],['Josh.21.39','Josh.21.37'],
 ['1Chr.11.47','1Chr.11.46'],['Acts.19.41','Acts.19.40'],
 ['John.11.57','John.11.56'],['John.6.51','John.6.51'],['Acts.7.56','Acts.7.55'],
 ['Acts.14.7','Acts.14.6'],['2Cor.13.13','2Cor.13.12'],['Matt.17.15','Matt.17.14'],
 ['Jer.37.5','Jer.37.4'],['1Thess.4.12','1Thess.4.11'],['2Thess.2.11','2Thess.2.10']])traditional.set(a,b)
export function mappedID(id,fromCatholic){
  if(fromCatholic&&/^Dan\.3\.(2[4-9]|[3-8]\d|90)$/.test(id))return null
  if(!fromCatholic&&id==='Song.1.1')return null
  return (fromCatholic?modern:traditional).get(id)||id
}
