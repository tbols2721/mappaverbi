// Source-only review fixture; not registered in the runtime dictionary.
import {loadCorpus} from '../cli/reader.mjs'
import {createHash} from 'node:crypto'
const E=['drc','vul','cpdv','kjv','web']
const p=(id,label,summary,importance,refs,limits)=>({id,label,summary,importance,refs,limits})
export const profiles=[
p('person-step-c3bf99855080c4f3ec093537','Jesus Christ','The central figure of Mark, introduced as the Messiah and Son of God. He comes from Nazareth to receive John’s baptism and begins preaching in Galilee.','Mark presents him through proclamation, teaching, healing and calling followers, rather than a genealogy.',['Mark 1:1,9–11,14–17,21–45'],'These are Gospel claims; no exact birth date or archaeological proof of the narrated events is established here.'),
p('person-step-d069d5144b4de0fe7fcb0dd1','John the Baptist','A wilderness preacher who calls people to repentance and baptizes at the Jordan. He distinguishes his ministry from the coming one’s.','Mark presents John as preparatory herald; his arrest precedes Jesus’ Galilean preaching. Josephus separately describes his ethical exhortation and execution by Antipas.',['Mark 1:2–14; 6:17–29','Josephus, Antiquities 18.5.2 §§116–119 https://penelope.uchicago.edu/Josephus/ant-18.html'],'Not John son of Zebedee; Josephus does not attest Jesus’ baptism.'),
p('person-step-538c7cd892e906d4948b8a8b','Isaiah','Prophetic figure associated with the Book of Isaiah. The opening of Mark uses the road-in-the-wilderness language of Isaiah 40:3.','The Gospel frames John through earlier Scripture. The quotation also draws on other passages.',['Mark 1:2–3','Isaiah 40:1–5 https://bible.usccb.org/bible/isaiah/40'],'Only DRC/VUL/CPDV name Isaiah at Mark 1:2; KJV/WEB say prophets. Not a claim that the complete combined quotation comes from Isaiah.'),
p('person-step-85d9ea56672b7bae98facee8','Simon Peter','A Galilean fisherman and brother of Andrew, called by Jesus. Mark later identifies him by the name Peter.','One of the first followers; his household provides the domestic setting after the synagogue scene.',['Mark 1:16–18,29–31,36; 3:16'],'Do not mistake other people named Simon for Peter. No precise house site established.'),
p('person-step-40e93ea387135070cad60f5b','Andrew','Simon Peter’s brother and fellow fisherman. Jesus calls both while they are working.','He is among the first followers and is named with Simon in the household scene.',['Mark 1:16–18,29; 3:18'],'No account of his later travels or death is established in these verses.'),
p('person-step-3c5969f14e9e74d4c32a9556','James son of Zebedee','A fisherman, son of Zebedee and brother of John, called while preparing fishing nets.','He and his brother respond to Jesus immediately and are later included among the Twelve.',['Mark 1:19–20,29; 3:17'],'Distinct from James son of Alphaeus (3:18) and other people named James.'),
p('person-step-4b7891151261c239a7aadd8e','John son of Zebedee','Brother of James and son of Zebedee; one of the first followers called beside the lake.','He accompanies Jesus to Simon and Andrew’s house and is later included among the Twelve.',['Mark 1:19–20,29; 3:17'],'Not John the Baptist; Mark does not identify this John as the author of a Gospel.'),
p('person-step-73073a21ae8b70b1f57a8916','Zebedee','Father of James and John, left with hired workers in the boat when they follow Jesus.','The household and hired labor details distinguish this call from that of Simon and Andrew.',['Mark 1:19–20'],'Mark does not report his opinion about the call.'),
p('person-step-91a753e263fa8640ac8af942','Simon’s mother-in-law','An unnamed woman in Simon and Andrew’s household. Mark reports that Jesus raises her and her fever leaves.','The scene moves from the public synagogue to a particular household and its needs.',['Mark 1:29–31'],'Contextual reference only: no personal name, modern diagnosis or assumption about her motives.'),
p('person-step-c6cdfea6fdc8952d6850abf3','Moses','The lawgiver named when Jesus directs the cleansed man to the prescribed offering.','The healing narrative ends with an instruction rooted in Israel’s Torah and ritual procedure.',['Mark 1:44','Leviticus 14:2–32 https://bible.usccb.org/bible/leviticus/14'],'Not a claim that a modern diagnosis or specific surviving Temple record is established.'),
p('place-step-12c43a87ff58460a6e7955c1','Judea','A region named as the origin of people going to John’s baptism.','The opening draws people from populated areas into the Jordan wilderness.',['Mark 1:5'],'The verse does not delineate a precise political boundary or census.'),
p('place-step-14bbdaa92dc5e6dc0912a16c','Jordan River','The river named as the setting for John’s baptism of the crowds and of Jesus.','It connects John’s preparatory ministry with Jesus’ introduction.',['Mark 1:5,9'],'The narrative does not specify a verified baptism coordinate.'),
p('place-step-9f540bf1e0c1dbad5d88f8d9','Nazareth','The place in Galilee from which Jesus comes to John.','The name identifies Jesus’ origin in Mark’s opening, and the designation recurs in the synagogue confrontation.',['Mark 1:9,24'],'WEB and VUL use a Nazarene demonym in 1:24; not a separate direct place-name span.'),
p('place-step-b5a8b9e5f226d97d9a573366','Galilee','The northern regional setting of Jesus’ early ministry in Mark.','Jesus arrives from Nazareth, proclaims in Galilee and travels through its synagogues.',['Mark 1:9,14,28,39'],'Distinct from the Sea of Galilee name in 1:16; no precise regional boundary is implied.'),
p('place-step-c3fd66fb6870f43cc875e931','Sea of Galilee','The lake beside which Jesus calls his first followers in this narrative.','Fishing supplies the image of their new calling.',['Mark 1:16'],'Do not split the lake’s name into a region identity or infer an exact call location.'),
p('place-step-dd9d8721dd5f0fafd19c3ef6','Jerusalem','The city from which people go to John in the opening narrative.','The movement from Jerusalem to the Jordan situates John’s proclamation within wider Jewish life.',['Mark 1:5'],'VUL uses an inhabitant designation here, not a literal city name; no direct span in that edition.'),
p('place-step-e9e3d4ca133be6e7084667cc','Capernaum','A Galilean town named as the setting of Jesus’ synagogue teaching and authority scene.','The household and public healing episodes follow in the narrative.',['Mark 1:21–34'],'No identification of a particular extant synagogue or house is proven by the text.')
]
const [jes,bap,isa,sim,and,jam,joh,zeb,mom,mos,jud,jor,naz,gal,lake,jer,cap]=profiles.map(x=>x.id)
const names=(common,latin,over={})=>E.map(e=>over[e]??(e==='vul'?latin:common))
const S=[
[1,jes,names('Jesus','Jesu')],[2,isa,['Isaias','Isaia','Isaiah',null,null]],
[4,bap,names('John','Joannes')],[5,jud,['Judea','Judææ','Judea','Judaea','Judea']],[5,jer,['Jerusalem',null,'Jerusalem','Jerusalem','Jerusalem']],[5,jor,names('Jordan','Jordanis')],
[6,bap,names('John','Joannes')],[9,jes,names('Jesus','Jesus')],[9,naz,names('Nazareth','Nazareth')],[9,gal,names('Galilee','Galilææ')],[9,bap,names('John','Joanne')],[9,jor,names('Jordan','Jordane')],
[14,bap,names('John','Joannes')],[14,jes,names('Jesus','Jesus')],[14,gal,names('Galilee','Galilæam')],
[16,lake,['sea of Galilee','mare Galilææ','Sea of Galilee','sea of Galilee','sea of Galilee']],[16,sim,names('Simon','Simonem')],[16,and,names('Andrew','Andream')],[17,jes,names('Jesus','Jesus')],
[19,jam,names('James','Jacobum')],[19,zeb,names('Zebedee','Zebedæi')],[19,joh,names('John','Joannem')],[20,zeb,names('Zebedee','Zebedæo')],
[21,cap,['Capharnaum','Capharnaum','Capernaum','Capernaum','Capernaum']],
[24,jes,names('Jesus','Jesu')],[24,naz,['Nazareth',null,'Nazareth','Nazareth',null]],[25,jes,names('Jesus','Jesus')],
[28,gal,names('Galilee','Galilææ')],[29,sim,names('Simon','Simonis')],[29,and,names('Andrew','Andreæ')],[29,jam,names('James','Jacobo')],[29,joh,names('John','Joanne')],[30,sim,names('Simon','Simonis')],[36,sim,names('Simon','Simon')],[39,gal,names('Galilee','Galilæa')],[41,jes,['Jesus','Jesus','Jesus','Jesus',null]],[44,mos,names('Moses','Moyses')]
]
const corpus=loadCorpus()
const rows=corpus.books.find(x=>x.code==='Mark').chapters[0].rows
export const spans=S.flatMap(([v,id,surfaces])=>E.flatMap((edition,i)=>{
 const surface=surfaces[i];if(surface===null)return []
 const row=rows.find(x=>x.id==='Mark.1.'+v);const native=row[edition]
 const offsets=[];let from=0
 while(true){const start=native.indexOf(surface,from);if(start<0)break; offsets.push(start);from=start+surface.length}
 const expected=v===16&&id===sim&&edition==='web'?2:1
 if(offsets.length!==expected)throw Error('Exact manually selected occurrence mismatch '+v+' '+edition+' '+surface)
 return offsets.map(start=>({id,edition,verse:row.id,surface,start,end:start+surface.length,nativeSha256:createHash('sha256').update(native).digest('hex')}))
}))
if(process.argv[1]?.endsWith('mark1-identity-audit.mjs'))console.log(JSON.stringify({status:'source-checked',profiles,spans,contextOnly:[{id:mom,verse:'Mark.1.30',editions:E,reason:'Unnamed relationship; intentionally no named-entity span.'}]},null,2))
