// Reviewed exact current-corpus occurrences. UTF-16 offsets match JS slice;
// fail closed if this edition's verse changes. No global name substitution.
const hamor='person-hamor-gen33-19'
const person='person-shechem-gen33-19'
const place='place-shechem-gen12-6'
const magdalene='person-step-1feb8c22ec8d839a29d18d5a'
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
  exact('Gen.33.18','web',place,'Shechem',35,42,136,'Gen.33.18'),
  exact('Matt.27.56','drc',magdalene,'Mary Magdalen',15,28,107,'Mat.27.56a'),
  exact('Matt.27.56','vul',magdalene,'Maria Magdalene',16,31,93,'Mat.27.56a'),
  exact('Matt.27.56','cpdv',magdalene,'Mary Magdalene',17,31,111,'Mat.27.56a'),
  exact('Matt.27.56','kjv',magdalene,'Mary Magdalene',16,30,108,'Mat.27.56a'),
  exact('Matt.27.56','web',magdalene,'Mary Magdalene',16,30,106,'Mat.27.56a'),
  exact('Matt.27.61','drc',magdalene,'Mary Magdalen',20,33,89,'Mat.27.61a'),
  exact('Matt.27.61','vul',magdalene,'Maria Magdalene',16,31,77,'Mat.27.61a'),
  exact('Matt.27.61','cpdv',magdalene,'Mary Magdalene',4,18,81,'Mat.27.61a'),
  exact('Matt.27.61','kjv',magdalene,'Mary Magdalene',14,28,85,'Mat.27.61a'),
  exact('Matt.27.61','web',magdalene,'Mary Magdalene',0,14,72,'Mat.27.61a'),
  exact('Matt.28.1','drc',magdalene,'Mary Magdalen',93,106,148,'Mat.28.1a'),
  exact('Matt.28.1','vul',magdalene,'Maria Magdalene',60,75,112,'Mat.28.1a'),
  exact('Matt.28.1','cpdv',magdalene,'Mary Magdalene',85,99,145,'Mat.28.1a'),
  exact('Matt.28.1','kjv',magdalene,'Mary Magdalene',86,100,141,'Mat.28.1a'),
  exact('Matt.28.1','web',magdalene,'Mary Magdalene',73,87,128,'Mat.28.1a')
])
// Explicit suppression: the altar name/phrase is not an ordinary personal
// mention. Acts 7:16 repeats Shechem with different translation syntax; no
// automatic name annotation until its separate occurrences are reviewed.
export const suppressVerse=new Set(['Gen.33.20','Acts.7.16'])
// DRC/CPDV use the demonym at Genesis 33:18, not a direct city name.
// Exact Matthew refs reviewed against all five native editions. These
// are known source-index collisions, not generic bans on names or aliases.
const wrongMatthewIdentity=new Map([
 ['person-step-cd45282aad98e6aca49779b9',new Set(['Matt.2.6','Matt.2.20','Matt.2.21','Matt.8.10','Matt.9.33','Matt.10.6','Matt.10.23','Matt.15.24','Matt.15.31','Matt.19.28','Matt.27.9','Matt.27.42'])],
 ['person-step-15d39b1fe4539b2876cfe3a8',new Set(['Matt.4.13','Matt.4.15'])],
 ['person-step-ef67593c8330dda091a886f4',new Set(['Matt.4.13','Matt.4.15'])],
 ['person-step-81f5b66049fd3d3ef234031b',new Set(['Matt.23.35'])],
 ['person-step-baae3855f849301d7f294a01',new Set(['Matt.23.35'])],
 ['place-step-f17ff0d0771d5dd93cf96812',new Set(['Matt.27.57'])],
 ['place-step-c5254f9600d10bde638c7d0a',new Set(['Matt.27.56','Matt.27.61','Matt.28.1'])]
])
export function suppressEntity(verseId,edition,id){
  return (verseId==='Gen.33.18'&&id===place&&edition!=='kjv'&&edition!=='web')||
    Boolean(wrongMatthewIdentity.get(id)?.has(verseId))
}
