// Offline deterministic exact span audit from the already bundled texts.
// The manually specified sequence is verse-local, not an alias matcher.
// Generate only after inspecting each edition's actual chapter. Never use
// this table outside Matthew 1. Exact row equality guards later corpus drift.
import {loadCorpus} from '../cli/reader.mjs'
import data from '../src/dictionaryData.json' with {type:'json'}
import {dictionaryProfiles} from '../src/dictionaryProfiles.js'
import {writeFileSync,readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
const db=loadCorpus(),editions=['drc','vul','cpdv','kjv','web']
const byName=new Map(data.entries.filter(e=>Object.hasOwn(dictionaryProfiles,e.id)).map(e=>[e.name,e.id]))
// Jacob in 1:2 is the patriarch indexed as Israel. The late Jacob is separate.
const shorthand={Jesus:'Jesus',Christ:'Jesus',Emmanuel:'Jesus',David:'David',Abraham:'Abraham',Isaac:'Isaac',Israel:'Israel',Judah:'Judah',Perez:'Perez',Zerah:'Zerah',Tamar:'Tamar',Hezron:'Hezron',Ram:'Ram',Amminadab:'Amminadab',Nahshon:'Nahshon',Salmon:'Salmon',Boaz:'Boaz',Rahab:'Rahab',Obed:'Obed',Ruth:'Ruth',Jesse:'Jesse',Solomon:'Solomon',Uriah:'Uriah',Rehoboam:'Rehoboam',Abijah:'Abijah',Asa:'Asa',Jehoshaphat:'Jehoshaphat',Jehoram:'Jehoram',Uzziah:'Uzziah',Jotham:'Jotham',Ahaz:'Ahaz',Hezekiah:'Hezekiah',Manasseh:'Manasseh',Amon:'Amon',Josiah:'Josiah',Jehoiachin:'Jehoiachin',Babylon:'Babylon',Shealtiel:'Shealtiel',Zerubbabel:'Zerubbabel',Abiud:'Abiud',Eliakim:'Eliakim',Azor:'Azor',Zadok:'Zadok',Achim:'Achim',Eliud:'Eliud',Eleazar:'Eleazar',Matthan:'Matthan',Jacob:'Jacob',Joseph:'Joseph',Mary:'Mary'}
const rows = [
 ['Jesus Christ David Abraham','Jesus Christ David Abraham','Jesu Christi David Abraham','Jesus Christ David Abraham','Jesus Christ David Abraham','Jesus Christ David Abraham'],
 ['Abraham Isaac Isaac Israel Israel Judah','Abraham Isaac Isaac Jacob Jacob Judas','Abraham Isaac Isaac Jacob Jacob Judam','Abraham Isaac Isaac Jacob Jacob Judah','Abraham Isaac Isaac Jacob Jacob Judas','Abraham Isaac Isaac Jacob Jacob Judah'],
 ['Judah Perez Zerah Tamar Perez Hezron Hezron Ram','Judas Phares Zara Thamar Phares Esron Esron Aram','Judas Phares Zaram Thamar Phares Esron Esron Aram','Judah Perez Zerah Tamar Perez Hezron Hezron Ram','Judas Phares Zara Thamar Phares Esrom Esrom Aram','Judah Perez Zerah Tamar Perez Hezron Hezron Ram'],
 ['Ram Amminadab Amminadab Nahshon Nahshon Salmon','Aram Aminadab Aminadab Naasson Naasson Salmon','Aram Aminadab Aminadab Naasson Naasson Salmon','Ram Amminadab Amminadab Nahshon Nahshon Salmon','Aram Aminadab Aminadab Naasson Naasson Salmon','Ram Amminadab Amminadab Nahshon Nahshon Salmon'],
 ['Salmon Boaz Rahab Boaz Obed Ruth Obed Jesse','Salmon Booz Rahab Booz Obed Ruth Obed Jesse','Salmon Booz Rahab Booz Obed Ruth Obed Jesse Jesse David','Salmon Boaz Rahab Boaz Obed Ruth Obed Jesse','Salmon Booz Rachab Booz Obed Ruth Obed Jesse','Salmon Boaz Rahab Boaz Obed Ruth Obed Jesse'],
 ['Jesse David David Solomon Uriah','Jesse David David Solomon Urias','David Salomonem Uriæ','Jesse David David Solomon Uriah','Jesse David David Solomon Urias','Jesse David David Solomon Uriah'],
 ['Solomon Rehoboam Rehoboam Abijah Abijah Asa','Solomon Roboam Roboam Abia Abia Asa','Salomon Roboam Roboam Abiam Abias Asa','Solomon Rehoboam Rehoboam Abijah Abijah Asa','Solomon Roboam Roboam Abia Abia Asa','Solomon Rehoboam Rehoboam Abijah Abijah Asa'],
 ['Asa Jehoshaphat Jehoshaphat Jehoram Jehoram Uzziah','Asa Josaphat Josaphat Joram Joram Ozias','Asa Josophat Josophat Joram Joram Oziam','Asa Jehoshaphat Jehoshaphat Joram Joram Uzziah','Asa Josaphat Josaphat Joram Joram Ozias','Asa Jehoshaphat Jehoshaphat Joram Joram Uzziah'],
 ['Uzziah Jotham Jotham Ahaz Ahaz Hezekiah','Ozias Joatham Joatham Achaz Achaz Ezechias','Ozias Joatham Joatham Achaz Achaz Ezechiam','Uzziah Jotham Jotham Ahaz Ahaz Hezekiah','Ozias Joatham Joatham Achaz Achaz Ezekias','Uzziah Jotham Jotham Ahaz Ahaz Hezekiah'],
 ['Hezekiah Manasseh Manasseh Amon Amon Josiah','Ezechias Manasses Manasses Amon Amon Josias','Ezechias Manassen Manasses Amon Amon Josiam','Hezekiah Manasseh Manasseh Amos Amos Josiah','Ezekias Manasses Manasses Amon Amon Josias','Hezekiah Manasseh Manasseh Amon Amon Josiah'],
 ['Josiah Jehoiachin Babylon','Josias Jechonias Babylon','Josias Jechoniam Babylonis','Josiah Jechoniah Babylon','Josias Jechonias Babylon','Josiah Jechoniah Babylon'],
 ['Babylon Jehoiachin Shealtiel Shealtiel Zerubbabel','Babylon Jechonias Salathiel Salathiel Zorobabel','Babylonis Jechonias Salathiel Salathiel Zorobabel','Babylon Jechoniah Shealtiel Shealtiel Zerubbabel','Babylon Jechonias Salathiel Salathiel Zorobabel','Babylon Jechoniah Shealtiel Shealtiel Zerubbabel'],
 ['Zerubbabel Abiud Abiud Eliakim Eliakim Azor','Zorobabel Abiud Abiud Eliacim Eliacim Azor','Zorobabel Abiud Abiud Eliacim Eliacim Azor','Zerubbabel Abiud Abiud Eliakim Eliakim Azor','Zorobabel Abiud Abiud Eliakim Eliakim Azor','Zerubbabel Abiud Abiud Eliakim Eliakim Azor'],
 ['Azor Zadok Zadok Achim Achim Eliud','Azor Sadoc Sadoc Achim Achim Eliud','Azor Sadoc Sadoc Achim Achim Eliud','Azor Zadok Zadok Achim Achim Eliud','Azor Sadoc Sadoc Achim Achim Eliud','Azor Zadok Zadok Achim Achim Eliud'],
 ['Eliud Eleazar Eleazar Matthan Matthan Jacob','Eliud Eleazar Eleazar Mathan Mathan Jacob','Eliud Eleazar Eleazar Mathan Mathan Jacob','Eliud Eleazar Eleazar Matthan Matthan Jacob','Eliud Eleazar Eleazar Matthan Matthan Jacob','Eliud Eleazar Eleazar Matthan Matthan Jacob'],
 ['Jacob Joseph Mary Jesus Christ','Jacob Joseph Mary Jesus Christ','Jacob Joseph Mariæ Jesus Christus','Jacob Joseph Mary Jesus Christ','Jacob Joseph Mary Jesus Christ','Jacob Joseph Mary Jesus Christ'],
 ['Abraham David David Babylon Babylon Christ','Abraham David David Babylon Babylon Christ','Abraham David David Babylonis Babylonis Christum','Abraham David David Babylon Babylon Christ','Abraham David David Babylon Babylon Christ','Abraham David David Babylon Babylon Christ'],
 ['Christ Mary Joseph','Christ Mary Joseph','Christi Maria Joseph','Christ Mary Joseph','Jesus Christ Mary Joseph','Jesus Christ Mary Joseph'],
 ['Joseph','Joseph','Joseph','Joseph','Joseph','Joseph'],
 ['Joseph David Mary','Joseph David Mary','Joseph David Mariam','Joseph David Mary','Joseph David Mary','Joseph David Mary'],
 ['Jesus','Jesus','Jesum','JESUS','Jesus','Jesus'],
 ['','','','','',''],
 ['Emmanuel','Emmanuel','Emmanuel','Emmanuel','Emmanuel','Immanuel'],
 ['Joseph','Joseph','Joseph','Joseph','Joseph','Joseph'],
 ['Jesus','Jesus','Jesum','JESUS','Jesus','Jesus']
]
const override={'5:vul':'Salmon Boaz Rahab Boaz Obed Ruth Obed Jesse Jesse David','6:vul':'David Solomon Uriah','18:kjv':'Jesus Christ Mary Joseph','18:web':'Jesus Christ Mary Joseph'}
const word=c=>Boolean(c&&/[\p{L}\p{N}\p{M}_-]/u.test(c))
const split=s=>s?s.split(' '):[]
let total=0;const generated={}
for(let i=0;i<rows.length;i++){
 const n=i+1,verseId='Matt.1.'+n,row=db.get(verseId)
 for(let j=0;j<editions.length;j++){
  const edition=editions[j],text=row[edition],names=split(override[n+':'+edition]||rows[i][0]),forms=split(rows[i][j+1]),mentions=[]
  assert.equal(names.length,forms.length,verseId+' '+edition)
  let cursor=0
  for(let k=0;k<names.length;k++){
   const entityId=byName.get(shorthand[names[k]]),surface=forms[k]
   assert.ok(entityId, names[k])
   const start=text.indexOf(surface,cursor),end=start+surface.length
   assert.ok(start>=cursor&&!word(text[start-1])&&!word(text[end]),verseId+' '+edition+' '+surface)
   mentions.push([entityId,start,end,surface]);cursor=end
  }
  generated[verseId+'|'+edition]=[text,mentions];total+=mentions.length
 }
}
assert.equal(new Set(Object.values(generated).flatMap(r=>r[1].map(m=>m[0]))).size,48)
const content='// Generated from explicit offline audit: node scripts/build-matthew1-mentions.mjs\n// Exact text is the existing bundled corpus, solely for drift detection.\n// See docs/dictionary-profiles.md for scope and rights.\nconst freeze=v=>{if(v&&typeof v===\'object\'&&!Object.isFrozen(v)){Object.values(v).forEach(freeze);Object.freeze(v)}return v}\nexport const reviewedMatthewRows=freeze({\n'+Object.entries(generated).map(([k,v])=>' '+JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')+'\n})\n'
const output=fileURLToPath(new URL('../src/dictionaryMatthewMentions.js',import.meta.url))
if(process.argv.includes('--check'))assert.equal(readFileSync(output,'utf8'),content)
else writeFileSync(output,content,{encoding:'utf8',flag:'w'})
console.log('Matthew 1 exact audited rows:',Object.keys(generated).length,'spans:',total)
