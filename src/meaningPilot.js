// Limited original editorial pilot. Sources were inspected for the named
// locators; no independent expert review is claimed. No runtime AI or fetch.
import {createResearchEvidenceIndex} from './researchEvidence.js'
const editions=['drc','vul','cpdv','kjv','web']
const checked='2027-01-01'
const source=(id,title,author,workDate,edition,editionDate,genre,tradition,authority,url)=>({id,title,author,workDate,edition,editionDate,genre,tradition,authority,url,rights:'Link and original editorial paraphrase only; no source text or images reproduced.',checked})
const sources=[
 source('usccb-gen-intro','Genesis introduction','United States Conference of Catholic Bishops','Modern','NABRE online introduction','Current web edition; date unspecified','scholarly introduction','Roman Catholic','Modern editorial notes, not a doctrinal ruling','https://bible.usccb.org/bible/genesis/0'),
 source('chabad-gen-overview','A summary of Genesis','Menachem Posner (Chabad.org)','Modern','Online educational overview','Date unspecified','educational overview','Jewish (Chabad)','Named educational presentation, not every Jewish interpretation','https://www.chabad.org/parshah/article_cdo/aid/2435871/jewish/A-Summary-of-the-Book-of-Genesis.htm'),
 source('dei-verbum','Dei Verbum','Second Vatican Council','1965','Official English web edition','Promulgated 1965-11-18','conciliar constitution','Roman Catholic','Catholic teaching on interpretation, not Genesis verse commentary','https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19651118_dei-verbum_en.html'),
 source('westminster','Westminster Confession','Westminster Assembly','1646–1647','OPC published text','Modern web presentation','confession','Presbyterian/Reformed (OPC)','Named confessional standard, not all Protestants','https://www.opc.org/wcf.html'),
 source('penn-flood','Flood tablet CBS10673','Penn Museum','Circa 1650 BCE artifact','Museum catalogue record 97591','Current record; date unspecified','artifact catalogue','None','Curatorial record of literary artifact, not proof of a worldwide flood','https://collections.penn.museum/collections/object/97591'),
 source('cdli-flood','Artifact P273210','Cuneiform Digital Library Initiative','Ancient tablet witness','CDLI digital catalogue record','Current record; date unspecified','artifact catalogue','None','Catalogue of a tablet witness, not evidence of a specific transmission route','https://cdli.earth/artifacts/273210'),
 source('gen33-usccb','Genesis 33 notes','United States Conference of Catholic Bishops','Modern','NABRE online notes','Current web edition; date unspecified','commentary','Roman Catholic','Modern study annotation, not historical witness','https://bible.usccb.org/bible/genesis/33'),
 source('rashi-gen33','Rashi on Genesis 33','Solomon ben Isaac (Rashi)','11th century','Chabad online presentation','Translation/publication date unspecified','commentary','Jewish (Rashi)','Named medieval commentary, not all Jewish readings','https://www.chabad.org/library/bible_cdo/aid/8228'),
 source('calvin-gen33','Calvin on Genesis 33','John Calvin','16th century','John King historical English translation; CCEL','1847 translation; online presentation','commentary','Reformed (Calvin)','Named commentator; editor footnotes distinct from author','https://www.ccel.org/c/calvin/comment2/v1.0/harry/comm_vol02/htm/xi.htm'),
 source('shechem-submission','Canaanite city-states nomination proposal','State of Palestine','2026','UNESCO Tentative List 6949','Submitted 2026-01-13','tentative-list submission','None','Submitted description; not World Heritage inscription or confirmation of biblical events','https://whc.unesco.org/en/tentativelists/6949/'),
 source('usccb-john-intro','John introduction','United States Conference of Catholic Bishops','Modern','NABRE online introduction','Current web edition; date unspecified','scholarly introduction','Roman Catholic','Named modern editorial model; disputed composition and authorship','https://bible.usccb.org/bible/john/0'),
 source('irenaeus-john','Against Heresies 3.1.1','Irenaeus of Lyons','Circa 180 CE','ANF vol. 1, Alexander Roberts and W.H. Rambaut translation','1885 historical edition; online presentation','patristic account','Early Christian','Later attribution of authorship, not an autograph','https://www.newadvent.org/fathers/0103301.htm'),
 source('nongbri-p52','Palaeography, precision and publicity','Brent Nongbri','2020','New Testament Studies article abstract, DOI 10.1017/S0028688520000089','2020','primary scholarly article abstract','None','Palaeographic analysis; does not establish composition date','https://www.cambridge.org/core/journals/new-testament-studies/article/abs/palaeography-precision-and-publicity-further-thoughts-on-pryliii457-p52/1D4E56BF0E9D4DDDA313D0C2754E2F28'),
 source('josephus-baptist','Antiquities XVIII','Flavius Josephus','Late first century CE','William Whiston translation; Lexundria','Historical translation; online presentation','ancient account','Jewish historian','Account of Baptist and Herod; not a Gospel dialogue transcript','https://lexundria.com/j_aj/18.116-18.119/wst'),
 source('tacitus-annals','Annals XV.44','Tacitus','Early second century CE','Alfred John Church and William Jackson Brodribb translation; Perseus','1869 translation, 1942 reprint; 2001 digital edition','ancient account','Roman historian','Reports execution under Pilate; no Gospel speech evidence','https://beta.perseus.tufts.edu/urn:cts:latinLit:phi1351.phi005.perseus-eng2:15.44/'),
 source('nostra-aetate','Nostra Aetate §4','Second Vatican Council','1965','Official English web edition','Promulgated 1965-10-28','conciliar declaration','Roman Catholic','Modern Catholic declaration, not historical account','https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_decl_19651028_nostra-aetate_en.html'),
 source('john3-usccb','John 3 notes','United States Conference of Catholic Bishops','Modern','NABRE online notes','Current web edition; date unspecified','commentary','Roman Catholic','Named editorial study notes; no historical attestation of dialogue','https://bible.usccb.org/bible/john/3'),
 source('calvin-john3','Calvin on John 3:13–18','John Calvin','1553','William Pringle historical English translation; CCEL','1847 translation; online presentation','commentary','Reformed (Calvin)','Named commentator, not universal Protestant doctrine','https://www.ccel.org/ccel/calvin/calcom34.ix.iii.html'),
 source('chrysostom-john27','Homily 27 on John','John Chrysostom','Late fourth century CE','Historical NPNF English translation','1889 historical edition; online presentation','homily','Early Christian','Shared patristic heritage, not modern denominational ruling','https://www.newadvent.org/fathers/240127.htm'),
 source('mishnah-serpent','Mishnah Rosh Hashanah 3:8','Mishnah; named sages where identified','Compiled circa 200 CE','Sefaria online presentation','Translation edition unspecified','rabbinic text','Rabbinic Jewish','Later rabbinic teaching on Torah, not exegesis of John','https://www.sefaria.org/Mishnah_Rosh_Hashanah.3.8?lang=he-en')
]
const evidence=(sourceId,locator,role='context',limits='Read the named source within its own context.')=>({sourceId,locator,role,limits})
const claim=(id,scopeId,kind,statement,limits,evidence,eventDate='Not established or not applicable')=>({id,scopeId,kind,statement,eventDate,limits,evidence,status:'source-checked',checked,revision:'pilot-1'})
const g=(id,...args)=>claim(id,'gen-book',...args)
const j=(id,...args)=>claim(id,'john-book',...args)
const claims=[
 g('gen-orientation','text-observation','Genesis opens the Torah and the Christian Old Testament. Its fifty chapters move from the world and early humanity to the ancestral family that eventually settles in Egypt.','This is the literary outline, not proof of each narrated event.',[evidence('usccb-gen-intro','Introduction and major divisions','secondary-analysis'),evidence('chabad-gen-overview','Pre-History, Patriarchs and Brothers','context')]),
 g('gen-origins','historical-evidence','The opening eleven chapters include creation, early families, flood and nations. Ancient Mesopotamian tablets preserve literary flood traditions; the Penn Museum catalogues a Sumerian witness from Nippur and CDLI catalogues an Akkadian Gilgamesh witness.','These artifacts do not prove the biblical account or a direct borrowing route.',[evidence('usccb-gen-intro','Genesis 1–11','secondary-analysis'),evidence('penn-flood','CBS10673','primary-testimony'),evidence('cdli-flood','P273210','primary-testimony')]),
 g('gen-abraham','text-observation','The narrative of Abraham and Sarah turns on migration, promised descendants and land, household tensions and covenant. Genesis 23:16 describes Abraham purchasing a burial place separately.','Literary promises and a narrated purchase are not modern property records.',[evidence('usccb-gen-intro','Ancestral history, Genesis 12–25','secondary-analysis'),evidence('chabad-gen-overview','Patriarchs')]),
 g('gen-jacob','text-observation','The family story of Isaac, Jacob and Esau develops rivalry, departure, return and reconciliation, including Jacob settling near Shechem and later conflicts.','The narrative does not establish an exact ancient itinerary or endorse every action.',[evidence('usccb-gen-intro','Ancestral history, Genesis 25–36','secondary-analysis'),evidence('gen33-usccb','Genesis 33 notes','direct-commentary')]),
 g('gen-joseph','text-observation','The Joseph narrative moves the family to Egypt through conflict, famine and reunion. Genesis 38 presents Judah and Tamar within this larger sequence. At the end of Genesis 50, Joseph anticipates the family’s departure from Egypt.','No specific pharaoh is identified by this guide; the final verses have different edition numbering.',[evidence('usccb-gen-intro','Joseph story, Genesis 37–50','secondary-analysis'),evidence('chabad-gen-overview','Brothers')]),
 g('gen-history','historical-inference','The USCCB introduction proposes an editing stage in the exilic or post-exilic period. A tentative-list submission describes Tell Balata as ancient Shechem and discusses Bronze Age remains.','Composition models remain debated. The submission does not establish Jacob’s individual purchase, altar or exact date.',[evidence('usccb-gen-intro','Composition of the Book','secondary-analysis'),evidence('shechem-submission','Tell Balata discussion','context')]),
 g('gen-reception','tradition-interpretation','Jewish Torah study, Catholic attention to literary form and ecclesial interpretation, and the Reformed Westminster account of covenant are distinct ways of engaging Genesis.','These named sources differ in purpose and authority. The Westminster framework is not Genesis’s own vocabulary or a Jewish doctrine.',[evidence('chabad-gen-overview','Pre-History, Patriarchs and Brothers','context'),evidence('dei-verbum','§12, §§14–16','normative-teaching'),evidence('westminster','Chapters 1 and 7','normative-teaching')]),
 j('john-orientation','text-observation','John 1:1–18 opens with the Word. John 20:30–31 explains the Gospel’s purpose in relation to faith and life; 21:24 invokes the beloved disciple’s testimony without identifying him by name.','A theological narrative is not a neutral chronological transcript.',[evidence('usccb-john-intro','Introduction; literary purpose','secondary-analysis')]),
 j('john-authorship','disputed','Irenaeus attributes the Gospel to John in Ephesus; modern editorial scholarship discusses composition near the end of the first century and possible earlier material. Nongbri’s P52 article abstract discusses a broad possible manuscript date range, extending into the third century.','A later attribution and a manuscript witness do not settle authorship or exact composition date.',[evidence('irenaeus-john','Against Heresies 3.1.1','primary-testimony'),evidence('usccb-john-intro','Authorship and date','secondary-analysis'),evidence('nongbri-p52','Abstract; palaeographic dating argument, including possible dates into the third century','secondary-analysis')]),
 j('john-setting','historical-evidence','Outside the Gospel, Josephus describes John the Baptist and Herod, while Tacitus reports Christus executed under Pilate.','Neither source confirms the Nicodemus conversation or other Gospel speeches.',[evidence('josephus-baptist','Antiquities XVIII.5.2, §§116–119','primary-testimony'),evidence('tacitus-annals','Annals XV.44','primary-testimony')]),
 j('john-jewish','tradition-interpretation','Jewish festivals, Scripture and diverse groups are integral to John’s narrative. The modern Catholic Nostra Aetate declaration rejects collective blame for Jesus’s death.','The declaration is Catholic teaching, not an ancient witness or a statement on behalf of Judaism.',[evidence('usccb-john-intro','Setting and festival/literary structure','secondary-analysis'),evidence('nostra-aetate','§4','normative-teaching')]),
 j('john-structure','text-observation','A common reading structure separates the prologue, public ministry, farewell, passion and resurrection, and the Galilean epilogue.','This is an editorial outline; the Gospel does not enumerate a complete list of seven signs.',[evidence('usccb-john-intro','Major divisions and signs','secondary-analysis')]),
 j('john-themes','text-observation','Life, belief, testimony, light and darkness, signs and the theme of glory recur throughout the narrative.','These are literary themes, not a replacement for each episode or a single doctrinal conclusion.',[evidence('usccb-john-intro','Themes and literary purpose','secondary-analysis')]),
 j('john-geography','text-observation','The Gospel moves among Galilee, Samaria and Judea, including Jerusalem festival settings.','The locations and movement are literary orientation; uncertain identifications and itineraries are not established by this guide.',[evidence('usccb-john-intro','Structure and settings','secondary-analysis')]),
 claim('gen33-chapter-text','gen33-chapter','text-observation','Jacob meets Esau, greets Esau and gives him a gift, separates from him, settles near Shechem and establishes an altar.','Read the actual chapter; neither the brothers’ motives nor an exact site is established.',[evidence('gen33-usccb','Genesis 33:1–20','direct-commentary')]),
 claim('gen33-chapter-rashi','gen33-chapter','tradition-interpretation','Rashi presents differing readings of Esau’s kiss and discusses the meaning of Jacob’s blessing or greeting.','Named medieval rabbinic reading of particular verses; do not generalize to every Jewish interpretation.',[evidence('rashi-gen33','33:4, 11','direct-commentary')]),
 claim('gen33-chapter-calvin','gen33-chapter','tradition-interpretation','Calvin discusses the welcome, gifts, separation and Jacob’s conduct in terms of moral responsibility and divine provision.','The commentator’s conjectures and the translator’s reservations are not narrative facts.',[evidence('calvin-gen33','33:1–20','direct-commentary')]),
 claim('gen33-19-note','gen33-19','text-observation','Jacob buys land from Hamor’s family. The text names Shechem son of Hamor, distinct from the place. The USCCB note describes qesitah as a monetary unit of unknown value.','The actual local editions differ in rendering the payment: lambs or money units. No exact modern valuation.',[evidence('gen33-usccb','33:19 note','direct-commentary')]),
 claim('gen33-19-rashi','gen33-19','tradition-interpretation','Rashi reports a rabbinic lexical tradition concerning the payment and the Targum’s rendering.','A transmitted lexical interpretation is not independently confirmed ancient purchasing power.',[evidence('rashi-gen33','33:19','direct-commentary')]),
 claim('gen33-19-calvin','gen33-19','tradition-interpretation','Calvin reads the limited purchase as accommodation rather than premature possession of the promised inheritance.','This is a theological account of motive, not economic or legal proof.',[evidence('calvin-gen33','33:17–19','direct-commentary')]),
 claim('gen33-20-note','gen33-20','text-observation','Jacob establishes an altar; the bundled editions differ between an invocation of God and an altar naming formula. The USCCB cross-reference points to Judges 6:24.','No excavated shrine or required ritual practice established.',[evidence('gen33-usccb','33:20 cross-reference to Judges 6:24','direct-commentary')]),
 claim('gen33-20-rashi','gen33-20','tradition-interpretation','Rashi explains the altar name as a memorial of help from God, and records another rabbinic interpretation separately.','Named Jewish reading, not a claim that the altar is divine.',[evidence('rashi-gen33','33:20','direct-commentary')]),
 claim('gen33-20-calvin','gen33-20','tradition-interpretation','Calvin understands the altar as public and familial worship and a memorial of divine promises.','Historic Christian reading; the printed heading 21 belongs to verse 20 per editor note 5.',[evidence('calvin-gen33','33:20 and following printed heading 21, editor note 5','direct-commentary')]),
 claim('john3-chapter-text','john3-chapter','text-observation','Jesus discusses new birth and testimony with Nicodemus, invokes Moses’ serpent, and the chapter turns to the Baptist’s testimony.','Speaker boundaries are disputed; no reconstruction of the conversation.',[evidence('john3-usccb','3:1–36 notes','direct-commentary')]),
 claim('john3-chapter-context','john3-chapter','historical-evidence','Josephus provides a separate account of John the Baptist and Herod.','This is contextual evidence only; it does not attest John 3’s dialogue.',[evidence('josephus-baptist','Antiquities XVIII.5.2, §§116–119','context')]),
 claim('john3-chapter-calvin','john3-chapter','tradition-interpretation','Calvin’s commentary on 3:13–18 distinguishes proclamation, trust and Christ’s saving work.','This source addresses that unit, not every verse in the chapter.',[evidence('calvin-john3','3:13–18','direct-commentary')]),
 claim('john3-14-note','john3-14-16','tradition-interpretation','The USCCB reads the lifting of Jesus as crucifixion and resurrection/exaltation. Its discussion of the gift in verse 16 includes incarnation and death; the passage connects belief with life.','Modern Catholic editorial notes, not independent historical testimony.',[evidence('john3-usccb','3:14–16 notes','direct-commentary')]),
 claim('john3-14-calvin','john3-14-16','tradition-interpretation','Calvin favors open Gospel proclamation rather than a direct-cross reading of the lifting phrase in verse 14, while affirming Christ’s death in his reading of verse 16.','This difference concerns the phrase’s interpretation, not denial of the cross or a verdict about Protestantism.',[evidence('calvin-john3','3:13–18, especially verses 14 and 16','direct-commentary')]),
 claim('john3-14-chrysostom','john3-14-16','tradition-interpretation','Chrysostom compares rescue in Numbers with eternal rescue through Christ’s death.','Historical Christian homily; neither modern denominational ruling nor historical proof.',[evidence('chrysostom-john27','Homily 27, discussion of 3:12–16','direct-commentary')]),
 claim('john3-serpent-context','john3-14-16','tradition-interpretation','Mishnah Rosh Hashanah 3:8 interprets the serpent episode in terms of Israel directing attention to God.','Contextual Jewish reading of Numbers, not commentary on John or evidence of all first-century Jewish practice.',[evidence('mishnah-serpent','3:8, second example','context')])
]
const sections={
 'gen-book':[['Before you read','gen-orientation'],['Origins and disorder','gen-origins'],['Abraham and Sarah','gen-abraham'],['Isaac, Jacob and Esau','gen-jacob'],['Joseph and Egypt','gen-joseph'],['Literature and historical evidence','gen-history'],['Traditions and reading methods','gen-reception']],
 'john-book':[['What kind of book?','john-orientation'],['Authorship and transmission','john-authorship'],['Roman and Jewish setting','john-setting'],['Jewish practices and relationships','john-jewish'],['Literary reading map','john-structure'],['Themes and vocabulary','john-themes'],['Geographic orientation','john-geography']],
 'gen33-chapter':[['Text and narrative','gen33-chapter-text'],['Rashi','gen33-chapter-rashi'],['Calvin','gen33-chapter-calvin']],
 'john3-chapter':[['Text and study notes','john3-chapter-text'],['Josephus · historical context','john3-chapter-context'],['Calvin · selected passage','john3-chapter-calvin']],
 'gen33-19':[['USCCB · study note','gen33-19-note'],['Rashi · Jewish commentary','gen33-19-rashi'],['Calvin · Reformed commentary','gen33-19-calvin']],
 'gen33-20':[['USCCB · study note','gen33-20-note'],['Rashi · Jewish commentary','gen33-20-rashi'],['Calvin · Reformed commentary','gen33-20-calvin']],
 'john3-14-16':[['USCCB · Catholic study note','john3-14-note'],['Calvin · Reformed commentary','john3-14-calvin'],['Chrysostom · early Christian','john3-14-chrysostom'],['Mishnah · Jewish context on Numbers','john3-serpent-context']]
}
const summary={
 'gen-book':[['Genesis follows the world and early families into the history of one ancestral household.','gen-orientation'],['Read it as literature with historical settings and distinct later interpretations, not proof of every narrated event.','gen-history','gen-reception']],
 'john-book':[['John presents testimony, signs, faith and life through a theological narrative.','john-orientation','john-themes'],['The sources for its authorship and manuscript date require distinct judgments.','john-authorship']],
 'gen33-chapter':[['Jacob and Esau meet, part and take different routes; Jacob settles near Shechem.','gen33-chapter-text'],['Later commentators differ in what the meeting and gifts mean.','gen33-chapter-rashi','gen33-chapter-calvin']],
 'john3-chapter':[['The chapter links new birth, testimony and the serpent analogy, and turns toward John the Baptist.','john3-chapter-text'],['A separate Baptist account from Josephus is contextual evidence, not proof of the conversation.','john3-chapter-context']],
 'gen33-19':[['Jacob purchases land near Shechem; the underlying payment has uncertain monetary value.','gen33-19-note'],['Rashi reports a lexical tradition, whereas Calvin emphasizes the purpose of the purchase.','gen33-19-rashi','gen33-19-calvin']],
 'gen33-20':[['After the purchase Jacob establishes an altar.','gen33-20-note'],['Rashi emphasizes remembrance of help from God; Calvin emphasizes worship and promise.','gen33-20-rashi','gen33-20-calvin']],
 'john3-14-16':[['John links the serpent analogy to belief and life. The USCCB and Calvin read the lifting phrase differently.','john3-14-note','john3-14-calvin'],['Chrysostom relates rescue to Christ’s death, while the Mishnah discusses the Torah episode in its own Jewish context.','john3-14-chrysostom','john3-serpent-context']]
}
const outlines={
 'gen33-chapter':[
  [1,4,'Meeting','Jacob approaches with his household; Esau welcomes him.','gen33-chapter-text'],
  [5,11,'Family and gifts','Jacob and Esau discuss the household and offering.','gen33-chapter-text','gen33-chapter-rashi'],
  [12,17,'Different routes','The brothers part; Jacob goes to Succoth.','gen33-chapter-text','gen33-chapter-calvin'],
  [18,20,'Settlement and worship','Jacob buys land near Shechem and establishes an altar.','gen33-chapter-text']
 ],
 'john3-chapter':[
  [1,10,'New birth','The conversation with Nicodemus turns to birth and Spirit.','john3-chapter-text'],
  [11,21,'Testimony and life','The serpent comparison appears in discussion of faith, life and response.','john3-chapter-text','john3-chapter-calvin'],
  [22,30,'Baptism and testimony','The Baptist redirects attention toward Jesus.','john3-chapter-text'],
  [31,36,'Witness from above','The closing unit concerns testimony, life and response; speaker boundaries are debated.','john3-chapter-text']
 ]
}
const link={id:'john-lifting-difference',from:{kind:'claim',id:'john3-14-note'},to:{kind:'claim',id:'john3-14-calvin'},relation:'disagrees-with',basis:[{sourceId:'john3-usccb',locator:'3:14 note'},{sourceId:'calvin-john3',locator:'3:14 commentary'}],limits:'Difference in the interpretation of lifting; not a disagreement about all saving work.',status:'source-checked',checked}
const deepFreeze=x=>{if(x&&typeof x==='object'&&!Object.isFrozen(x)){Object.values(x).forEach(deepFreeze);Object.freeze(x)}return x}
const allEditions=ids=>Object.fromEntries(editions.map(e=>[e,ids]))
const readings={
 'gen-abraham':[{label:'Abraham’s purchase',ids:allEditions(['Gen.23.16'])}],
 'gen-joseph':[{label:'Judah and Tamar',ids:allEditions(['Gen.38.1'])},{label:'Joseph’s final words and death',ids:{drc:['Gen.50.24','Gen.50.25'],vul:['Gen.50.24','Gen.50.25'],cpdv:['Gen.50.24','Gen.50.25'],kjv:['Gen.50.25','Gen.50.26'],web:['Gen.50.25','Gen.50.26']}}],
 'john-orientation':[{label:'The prologue',ids:allEditions(['John.1.1'])},{label:'Purpose of the Gospel',ids:allEditions(['John.20.30','John.20.31'])},{label:'Beloved disciple’s testimony',ids:allEditions(['John.21.24'])}]
}
for(const x of [sections,summary,outlines,readings])deepFreeze(x)
const expectedBooks={Gen:[1530,1530,1530,1533,1533],John:[879,879,880,879,879]}
function range(db,book,c,from,to){
 const chapter=db.books.find(x=>x.code===book)?.chapters[c-1]
 if(!chapter)throw Error('Pilot scope unavailable')
 const rows=chapter.rows.slice(from-1,to)
 if(rows.length!==to-from+1||rows.some((r,i)=>r.id!==book+'.'+c+'.'+(from+i)))throw Error('Pilot scope changed')
 return rows
}
function makeScope(db,id,book,level,c,from,to){
 const volume=db.books.find(x=>x.code===book)
 const rows=level==='book'?volume.chapters.flatMap(ch=>ch.rows):range(db,book,c,from,to)
 const targets=Object.fromEntries(editions.map((e,i)=>{
  const present=rows.filter(r=>r[e])
  if(level==='book'){
   if(present.length!==expectedBooks[book][i])throw Error('Pilot book count changed')
  }else if(present.length!==rows.length||rows.some(r=>db.parallel(r,'drc',e)?.id!==r.id||db.parallel(r,e,'drc')?.id!==r.id))throw Error('Pilot exact mapping changed')
  return [e,{status:'exact',ids:present.map(r=>r.id),chapterIds:level==='chapter'?[book+'.'+c]:[],limits:'Exact observed selected-edition coordinates. Book or chapter context is not verse-specific commentary.'}]
 }))
 return {id,book,level,nativeScheme:'Bundled edition coordinates; source locator distinguished',nativeLocator:level==='book'?book:book+' '+c+':'+from+'–'+to,targets}
}
let cache
export function loadMeaningPilot(db){
 if(cache?.db===db)return cache.value
 const scopes=[makeScope(db,'gen-book','Gen','book'),makeScope(db,'john-book','John','book'),
  makeScope(db,'gen33-chapter','Gen','chapter',33,1,20),makeScope(db,'john3-chapter','John','chapter',3,1,36),
  makeScope(db,'gen33-19','Gen','verse-range',33,19,19),makeScope(db,'gen33-20','Gen','verse-range',33,20,20),
  makeScope(db,'john3-14-16','John','verse-range',3,14,16)]
 const index=createResearchEvidenceIndex({schema:1,sources,scopes,claims,links:[link]},db)
 for(const links of Object.values(readings))for(const reading of links)for(const edition of editions){
  if(!reading.ids[edition].every(id=>db.get(id)?.[edition]))throw Error('Pilot contextual reading unavailable')
 }
 const value=Object.freeze({index,sections,summary,outlines,readings,coverage:'Pilot: 2 book orientations, 2 chapter guides, 5 specific verse rows in 2 passage groups. Source checked; independent editorial review not recorded.'})
 cache={db,value};return value
}
