// Reviewed exact current-corpus occurrences. UTF-16 offsets match JS slice;
// fail closed if this edition's verse changes. No global name substitution.
const hamor='person-hamor-gen33-19'
const person='person-shechem-gen33-19'
const place='place-shechem-gen12-6'
export const reviewedEntities=Object.freeze({
  [hamor]:Object.freeze({
    aliases:['Hemor','Emmor'],
    description:'Father of Shechem. Genesis 33:19 names his family in the purchase of a field; Genesis 34:2 identifies his son.',
    related:[{id:person,relation:'Son (Genesis 33:19; 34:2)'}]
  }),
  [person]:Object.freeze({
    aliases:['Sichem'],
    description:'Son of Hamor, named in Genesis 33:19 and 34:2. This person is distinct from the settlement of the same name.',
    related:[{id:hamor,relation:'Father (Genesis 33:19; 34:2)'},{id:place,relation:'Distinct settlement named in Genesis 33:18'}]
  }),
  [place]:Object.freeze({
    aliases:['Sichem','Sychem'],
    description:'Settlement in Canaan named in Genesis 12:6 and 33:18. Its modern identification is Tell Balatah according to OpenBible.info. The person named in Genesis 33:19 is a different entity.',
    related:[{id:person,relation:'Distinct person named in Genesis 33:19'}]
  }),
})
const exact=(verseId,edition,entityId,surface,start,end,textLength,sourceRef)=>Object.freeze({verseId,edition,entityId,surface,start,end,textLength,sourceRef})
export const reviewedMentions=Object.freeze([
  exact('Gen.33.19','drc',hamor,'Hemor',88,93,137,'Gen.33.19'),
  exact('Gen.33.19','drc',person,'Sichem',109,115,137,'Gen.33.19'),
  exact('Gen.33.19','vul',hamor,'Hemor',58,63,91,'Gen.33.19'),
  exact('Gen.33.19','vul',person,'Sichem',71,77,91,'Gen.33.19'),
  exact('Gen.33.19','cpdv',hamor,'Hamor',87,92,139,'Gen.33.19'),
  exact('Gen.33.19','cpdv',person,'Shechem',108,115,139,'Gen.33.19'),
  exact('Gen.33.19','kjv',hamor,'Hamor',96,101,152,'Gen.33.19'),
  exact('Gen.33.19','kjv',person,'Shechem',103,110,152,'Gen.33.19'),
  exact('Gen.33.19','web',hamor,'Hamor',92,97,149,'Gen.33.19'),
  exact('Gen.33.19','web',person,'Shechem',99,106,149,'Gen.33.19'),
  exact('Gen.33.18','kjv',place,'Shechem',36,43,143,'Gen.33.18'),
  exact('Gen.33.18','web',place,'Shechem',35,42,136,'Gen.33.18')
])
// Explicit suppression: the altar name/phrase is not an ordinary personal
// mention. Acts 7:16 repeats Shechem with different translation syntax; no
// automatic name annotation until its separate occurrences are reviewed.
export const suppressVerse=new Set(['Gen.33.20','Acts.7.16'])
// DRC/CPDV use the demonym at Genesis 33:18, not a direct city name.
export function suppressEntity(verseId,edition,id){
  return verseId==='Gen.33.18'&&id===place&&edition!=='kjv'&&edition!=='web'
}
