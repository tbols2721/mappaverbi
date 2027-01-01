// Original study notes, not copied translations or composite biographies.
// Source identity and evidence classes distinguish ancient witness from reception.
const checked='2027-01-01'
const sources={}
const profiles={}
const src=(id,label,url,kind)=>{
  if(Object.hasOwn(sources,id))throw new Error('Duplicate Father study source '+id)
  sources[id]={label,url,kind,checked}
  return id
}
const ancient=(id,label,page)=>src(id,label,'https://www.newadvent.org/fathers/'+page+'.htm','primary-text')
const audience=(id,label,date)=>src(id,'Benedict XVI · '+label+' ('+date.slice(0,4)+')','https://www.vatican.va/content/benedict-xvi/en/audiences/'+date.slice(0,4)+'/documents/hf_ben-xvi_aud_'+date+'.html','church-reception')
const study=(id,label,url)=>src(id,label,url,'scholarly-study')
const modern=(id,label,url)=>src(id,label,url,'church-reception')
const h=(id,date,title,body,confidence,...sourceIds)=>({id,date,title,body,confidence,sourceIds})
const w=(id,title,recipient,locator,body,question,...sourceIds)=>({id,title,recipient,locator,body,question,sourceIds})
const t=(id,title,body,question,...sourceIds)=>({id,title,body,question,sourceIds})
const p=(id,name,atlasKey,relation,detail,...sourceIds)=>({id,name,atlasKey,relation,detail,sourceIds})
const b=(id,verseIds,relation,detail,...sourceIds)=>({id,verseIds,relation,detail,sourceIds})
const r=(id,title,body,...sourceIds)=>({id,title,body,sourceIds})
function profile(id,summary,chronology,writings,themes,places,scripture,imperial,reception){
  const pref=(section,list)=>list.map(x=>({...x,id:id+'-'+section+'-'+x.id}))
  const summarySourceIds=[...new Set([...chronology,...writings,...themes].flatMap(x=>x.sourceIds))]
  profiles[id]={summary,summarySourceIds,chronology:pref('life',chronology),writings:pref('work',writings),themes:pref('theme',themes),
    places:pref('place',places),scripture:pref('scripture',scripture),imperial:pref('empire',imperial),reception:pref('reception',reception)}
}

const euseb3=ancient('eusebius-3','Eusebius · Church History book III','250103')
const euseb5=ancient('eusebius-5','Eusebius · Church History book V','250105')
const euseb6=ancient('eusebius-6','Eusebius · Church History book VI','250106')
const pliny=src('pliny','Pliny and Trajan · Letters 10.96–97','https://sourcebooks.web.fordham.edu/source/pliny1.asp','primary-text')
const ignE=ancient('ign-eph','Ignatius · Letter to the Ephesians','0104')
const ignM=ancient('ign-mag','Ignatius · Letter to the Magnesians','0105')
const ignT=ancient('ign-trall','Ignatius · Letter to the Trallians','0106')
const ignR=ancient('ign-rom','Ignatius · Letter to the Romans','0107')
const ignP=ancient('ign-phil','Ignatius · Letter to the Philadelphians','0108')
const ignS=ancient('ign-smyr','Ignatius · Letter to the Smyrnaeans','0109')
const ignPol=ancient('ign-poly','Ignatius · Letter to Polycarp','0110')
const poly=ancient('poly-phil','Polycarp · Letter to the Philippians','0136')
const ir5=ancient('ir-v28','Irenaeus · Against Heresies V.28','0103528')
const ignAud=audience('ign-audience','Ignatius of Antioch','20070314')
const ignStudy=study('ign-date','Jonathon Lookadoo · Date and authenticity of the Ignatian letters (2020)','https://doi.org/10.1177/1476993X20914798')
const ignCam=study('ign-companion','Jonathon Lookadoo · The Letters of Ignatius (2021)','https://www.cambridge.org/core/books/abs/cambridge-companion-to-the-apostolic-fathers/letters-of-ignatius/6FB485A37750C9927A5F00A0010EF936')
const ignDel=study('ign-christology','Mark DelCogliano · Ignatius of Antioch, Letters (Selections) (2022)','https://doi.org/10.1017/9781107449640.005')
const ccc1331=modern('ccc-1331','Catechism §1331 · Holy Communion','https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_one/article_3/ii_what_is_this_sacrament_called.html')
const na=modern('nostra-aetate','Vatican II · Nostra aetate §4','https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_decl_19651028_nostra-aetate_en.html')
profile('ignatius',
  'Ignatius writes as a prisoner to churches whose delegates come to meet him. His letters connect the reality of Christ’s human life, the Eucharist and the unity of the local Christian community. We can recover parts of his journey and relationships from those letters, but not a complete biography or confirmed death date.',
  [
    h('antioch','Late first or early second century (uncertain)','Ministry in Antioch','Ignatius speaks of the Christian community in Syria as his own and asks other churches to pray for it. He calls himself Theophorus in his salutations. The later account of Eusebius identifies him as a bishop; the letters do not give childhood, birth date, ordination date or proof of a personal meeting with an apostle.','textual-witness',ignR,ignS,euseb3),
    h('smyrna','Early second century, traditional dating','Writing from Smyrna','The letter to Ephesus identifies Smyrna as the place of composition. Delegations from Ephesus, Magnesia and Tralles came to express their solidarity. Ignatius mentions bishops Onesimus, Damas and Polybius. The letter to Rome also names Smyrna and gives a day of the Roman calendar, but no year.','textual-witness',ignE,ignM,ignT,ignR),
    h('philadelphia','During the journey; relative chronology','A visit recalled in correspondence','Writing to the Philadelphians, Ignatius recalls exhorting them in person. He responds to disagreements over community life and Scripture. The letter is evidence of contact there, not enough information to reconstruct roads or the chronological duration of a stop.','textual-witness',ignP,ignCam),
    h('troas','After Smyrna in the conventional reconstruction','News from Syria at Troas','From Troas he sends greetings to Smyrna and asks a messenger to congratulate Antioch on reported peace. The letter to Polycarp also says that a departure for Neapolis is imminent. This is the last directly reported stage of his correspondence, not proof of his arrival in Neapolis.','textual-witness',ignS,ignPol,ignP,ignCam),
    h('rome','Traditionally during Trajan’s reign, 98–117 CE','The intended destination and later memory','The Roman letter anticipates his death and asks the recipients not to intervene on his behalf. Eusebius, writing centuries later, places his martyrdom in Rome under Trajan. Irenaeus transmits an anonymous saying associated with the Roman letter. There is no independent contemporary record that fixes the execution date or proves each detail of the journey.','later-testimony',ignR,ir5,euseb3,ignDel,ignStudy),
    h('afterlife','Second century and later','The letters circulate','Polycarp’s letter to Philippi describes sending a collection of Ignatius’s letters and asks for further information about him. Its transmission is important evidence of early reception, although some aspects of the text’s composition and dating remain debated.','disputed',poly,ignStudy,euseb3)
  ],
  [
    w('ephesians','Letter to the Ephesians','Church in Ephesus','1–5, 7, 18–21','He thanks a delegation led by Onesimus. Unity is connected to common worship, faithful teaching, Christ’s humanity and divinity, and sharing Eucharistic bread. Chapter 21 explicitly identifies Smyrna as the writing place.','How does Ignatius connect a shared Eucharist to a community’s common confession?',ignE),
    w('magnesians','Letter to the Magnesians','Church in Magnesia on the Maeander','2–7, 8–13','He names Damas and exhorts the community to respect its bishop despite his youth. He discusses prayer, communal harmony, the new life of Christians and differences with Jewish observance. The polemical language needs its ancient setting, not application against Jewish people.','What does common prayer contribute to the unity he seeks?',ignM,na),
    w('trallians','Letter to the Trallians','Church in Tralles','1–3, 6–12','Polybius brings news and comfort. Ignatius relates the officers of a local church to its shared life and rejects accounts in which Jesus did not truly suffer. His own experience as a prisoner becomes part of his argument about the seriousness of Christ’s suffering.','Why is Christ’s actual humanity necessary to the hope Ignatius describes?',ignT),
    w('romans','Letter to the Romans','Church in Rome','Preface, 1–3, 6–10','Unlike the other letters, its immediate concern is the author’s expected death. He asks the church not to prevent the outcome he anticipates and requests prayer for Syria. Its language reflects his own circumstances and religious convictions, not a command to seek death or harm oneself.','How do his concern for Syria and his request to Rome differ?',ignR),
    w('philadelphians','Letter to the Philadelphians','Church in Philadelphia, Asia Minor','1–5, 7–9, 10–11','He recalls speaking to the congregation, urges reconciliation and associates a shared Eucharist with the unity of Christ and the bishop. He discusses prophets, Gospel and the authority of scriptural testimony during disagreement.','When disagreement arises, what forms of unity does Ignatius ask readers to preserve?',ignP),
    w('smyrnaeans','Letter to the Smyrnaeans','Church in Smyrna','1–3, 6–8, 11–13','Christ’s actual birth, suffering and resurrection are central. Ignatius connects rejection of Christ’s flesh with withdrawal from the Eucharist and failure to care for vulnerable people. He describes worship under the bishop’s responsibility and reports news about Antioch.','How do the sections on doctrine, care for others and Eucharist fit together?',ignS),
    w('polycarp','Letter to Polycarp','Polycarp, bishop of Smyrna','1–5, 7–8','Personal advice to a fellow leader ranges from attention to the whole community and patience to practical arrangements for communication with Syria. The closing passage records the impending voyage from Troas toward Neapolis.','What concrete pastoral tasks does Ignatius give Polycarp?',ignPol)
  ],
  [
    t('incarnation','Christ truly lived a human life','Ignatius insists that Jesus was born, ate and drank, suffered and was raised. The reality of these events, rather than a merely apparent body, grounds his understanding of salvation. The label Docetism describes a position he opposes; his letters do not let us identify every opponent as one organized sect.','Why does the bodily reality of Jesus matter in the letters?',ignS,ignT,ignDel),
    t('eucharist','Communion in the Eucharist','Smyrnaeans 7 associates the Eucharist with Christ’s actual humanity and resurrection. Ephesians 20 links common bread with life in Christ; Philadelphians 4 joins shared Eucharist to church unity. The modern Catholic Catechism uses Ignatius’s Eucharistic imagery, but its later doctrinal formulations are not quotations of his complete theology.','Compare these three letters: is Eucharistic unity only social agreement?',ignS,ignE,ignP,ccc1331),
    t('bishops','Bishop, presbyters and deacons','These roles recur in the letters to communities in western Asia. Ignatius treats communal order as part of fidelity to Christ, not merely administration. His evidence is particularly valuable for local church organization. It does not establish an identical arrangement in every contemporary Christian community.','How does his language of common prayer connect leadership to service?',ignM,ignT,ignS),
    t('catholic','Catholic Church and communion','Smyrnaeans 8 connects the gathering around its bishop and the presence of Christ in the universal Church. This is an early attested use of the term Catholic Church. The term is significant to later Catholic reception, but the passage does not state all later institutional or jurisdictional definitions.','What distinguishes a local gathering from the wider communion in this passage?',ignS,ignAud),
    t('mercy','Truth and care for others','Smyrnaeans 6 names vulnerable members of the community as people who need attention; the letter to Polycarp discusses patience, marriage and care. These are practical aspects of his theological concerns, not optional additions to a doctrinal outline.','What does the way people are treated reveal about their confession of faith?',ignS,ignPol)
  ],
  [
    p('antioch','Antioch on the Orontes','Antioch','community','The letters identify the church in Syria and ask for messengers to Antioch; the city is his episcopal connection, not a verified birthplace.',ignS,ignPol,euseb3),
    p('philadelphia','Philadelphia in Asia Minor',null,'recalled visit','He recalls speaking in the community. No exact route or meeting site is established.',ignP),
    p('smyrna','Smyrna','Smyrna','writing place','Ephesians 21 and Romans 10 identify the city; delegates met Ignatius here.',ignE,ignR),
    p('ephesus','Ephesus','Ephesus','recipient only','One letter addresses the Ephesian community. Its delegation came to Smyrna, not proof that Ignatius visited Ephesus on this journey.',ignE),
    p('magnesia','Magnesia on the Maeander',null,'recipient only','A letter and delegation establish contact, not a documented stop.',ignM),
    p('tralles','Tralles',null,'recipient only','A letter and visiting bishop establish contact, not a confirmed stop.',ignT),
    p('troas','Troas',null,'writing place','Smyrnaeans 12 gives Troas as the writing place; Polycarp 8 records an intended departure.',ignS,ignPol),
    p('neapolis','Neapolis',null,'intended destination','Polycarp 8 names the planned crossing toward Neapolis. The surviving correspondence does not independently establish his arrival.',ignPol),
    p('rome','Rome','Rome','intended destination and later testimony','The Roman letter addresses the church there; tradition places his death there. Neither a route line nor the precise execution site can be established by these sources.',ignR,euseb3,ignDel)
  ],
  [
    b('jesus','Rom.1.3 Matt.3.15'.split(' '),'explicit-allusion','Smyrnaeans 1 employs Davidic descent language and the baptismal statement about fulfilling righteousness. The linked edition identifies these scriptural parallels.',ignS),
    b('resurrection','Luke.24.39 1John.4.2'.split(' '),'editorial-comparison','Read the risen Jesus’s bodily appearance and the confession of flesh beside Smyrnaeans 1–3. The parallel illuminates the author’s argument, not a verified explicit quotation of both passages.',ignS),
    b('bread','1Cor.10.16 1Cor.10.17'.split(' '),'editorial-comparison','Paul connects participation at the meal with the unity of believers. Compare Philadelphians 4 and Ephesians 20, without assuming the precise quotation source.',ignP,ignE),
    b('cross','1Cor.1.18 1Cor.1.20'.split(' '),'explicit-allusion','Ephesians 18 invokes Paul’s language about the cross and wisdom. Read the biblical verses in their own context first.',ignE),
    b('humility','1Cor.15.8 1Cor.15.9'.split(' '),'explicit-allusion','Romans 9 echoes Paul’s language of an untimely birth and his unworthiness, in a request for prayer for Syria.',ignR),
    b('wind','John.3.8'.split(' '),'explicit-allusion','Philadelphians 7 alludes to the language of the wind and Spirit while explaining his claim about how he addressed the community.',ignP)
  ],
  [
    r('pilate','The Gospel-era past in Ignatius','Smyrnaeans 1 and Trallians 9 name Pilate while confessing Christ’s historical suffering. This belongs to Jesus’s period, under Tiberius, not to Ignatius’s own second-century custody. The letters record early Christian conviction rather than a contemporary account of the Passion.',ignS,ignT),
    r('trajan','Roman administration under Trajan','Eusebius assigns Ignatius to Trajan’s reign. Pliny’s correspondence from Bithynia around 112 CE separately shows a governor seeking imperial direction about allegations against Christians. It is evidence of Roman administration in a distinct province, not a document of Ignatius’s case or a uniform empire-wide policy.',euseb3,pliny,ignStudy),
    r('case','What is not recorded','His letters describe custody and an intended destination; they do not preserve an indictment, verdict, citizenship status, date of arrest, responsible governor or complete judicial record. Read the traditional martyrdom narrative as later testimony, not recovered court minutes.',ignR,ignPol,euseb3,ignDel)
  ],
  [
    r('collection','The seven-letter collection','The seven letters above belong to the Middle Recension, widely accepted as the earliest recoverable collection. Expanded long and abbreviated Syriac versions also circulated. Date, transmission and some authenticity questions are debated; the collection is not treated as seven unimpeachable contemporary autographs.',ignStudy,ignCam),
    r('witnesses','Polycarp, Irenaeus and Eusebius','Polycarp’s letter indicates exchange and circulation. Irenaeus preserves an anonymous statement associated with the Roman letter. Eusebius lists seven letters and provides the traditional biography. These texts belong to different dates and are not three independent eyewitness accounts.',poly,ir5,euseb3),
    r('church','Later Catholic reception','Benedict XVI reads Ignatius’s Christology and church unity as complementary. Catechism §1331 draws on early Eucharistic language. Later theological teaching should be presented alongside the historical letters, not projected backward as their complete original terminology.',ignAud,ccc1331),
    r('polemic','Reading polemical texts responsibly','Magnesians and Philadelphians include sharp language about Jewish practices. Read their ancient local controversies and recognize their genre. They are not grounds for hostility toward Jews or Jewish worship; Nostra aetate §4 expressly rejects collective blame.',ignM,ignP,na)
  ])

const martPoly=ancient('poly-mart','Church of Smyrna · Martyrdom of Polycarp','0102')
profile('polycarp','Polycarp connects early apostolic memory with a second-century community. His surviving letter gives practical advice; his death is remembered in a letter from Smyrna, whose genre and dating need separate care.',
  [h('early','First to early second century','Background and ministry','Irenaeus’s later recollection describes hearing Polycarp and his memories of earlier witnesses. Eusebius preserves this account, but it does not give a reliable birth date.','later-testimony',euseb5),
   h('ignatius','Early second century, approximate','Correspondence with Ignatius','Polycarp’s letter describes the circulation of Ignatian material to Philippi. This is direct evidence for the exchange, subject to questions about the letter’s composition.','textual-witness',poly,ignPol),
   h('easter','Mid-second century','Visit to Rome','Irenaeus’s account, preserved by Eusebius, describes Polycarp and Anicetus maintaining fellowship despite different Paschal customs.','later-testimony',euseb5),
   h('death','Commonly c. 155–156; disputed','Death and community memory','The Smyrna community’s account preserves a hearing and the church’s remembrance of his death. Its chronological details have competing interpretations.','disputed',martPoly)],
  [w('letter','Letter to the Philippians','Church at Philippi','2–4, 7, 11–13','The letter integrates apostolic teaching with humility, care for families and a response to the fall of Valens. It asks fellow Christians to help those who have strayed.','How does correction differ from permanently rejecting a person?',poly),
   w('martyrdom','Martyrdom of Polycarp','Letter from Smyrna to other communities','8–12, 17–20','A community remembers its bishop, distinguishes respect for martyrs from worship of Christ and explains why it commemorates him. This is a work about Polycarp, not a letter by him.','What does the community distinguish between its witness and its worship?',martPoly)],
  [t('flesh','Christ’s humanity and accountability','Philippians 7 rejects denial of the flesh, resurrection and judgment, joining belief and ethical responsibility.','How are Christology and daily conduct related?',poly),
   t('charity','Mercy and correction','Philippians 11 urges the community to seek the restoration of Valens and his wife, not treat them as permanent enemies.','How might this help a community avoid harshness?',poly)],
  [p('smyrna','Smyrna','Smyrna','community','The place from which he writes and where the community locates his death.',poly,martPoly),p('rome','Rome','Rome','later testimony','His visit and discussion with Anicetus survive through Irenaeus and Eusebius.',euseb5)],
  [b('flesh',['1John.4.3'],'explicit-allusion','Polycarp 7 invokes the scriptural confession of Christ in flesh; compare manuscript and translation variants.',poly),b('restore',['2Thess.3.15','1Cor.12.26'],'explicit-allusion','Philippians 11 echoes Paul in discussing restoration of an erring member.',poly)],
  [r('rome','Local Roman judicial context','The martyrdom narrative describes interrogation by a proconsul. It is not a transcript of universal imperial policy, and the year is disputed.',martPoly)],
  [r('easter','Diversity in practice','The later report about his communion with Anicetus illustrates a historical example of differing local practices, not the final settlement of the Easter question.',euseb5)])

const jusA=ancient('jus-apology','Justin · First Apology','0126')
const jusB=ancient('jus-second','Justin · Second Apology','0127')
const jusD=ancient('jus-dialogue','Justin · Dialogue with Trypho 1–9','01281')
const jusMart=ancient('jus-mart','Martyrdom of Justin and companions','0133')
const jusAud=audience('jus-aud','Justin the philosopher','20070321')
profile('justin','Justin uses philosophy, appeals to Roman officials and accounts of Christian worship to explain his faith to outsiders. His texts preserve distinct kinds of testimony: personal literary narrative, public defense and dialogue.',
  [h('origins','c. 100, approximate','Birth in Roman Samaria','The First Apology opens with Justin identifying himself as from Flavia Neapolis. The date of birth is estimated.','textual-witness',jusA,jusAud),
   h('conversion','Early or mid-second century','Seeking wisdom','Dialogue 1–8 tells how he explored philosophical approaches and encountered a different way to understand the prophets. It is a shaped literary account, not a dated diary.','textual-witness',jusD),
   h('defense','Mid-second century','Teaching and defending Christians','The First Apology addresses Antoninus Pius and those around him. The author asks to be judged by conduct and explains baptism and communal worship.','textual-witness',jusA),
   h('death','c. 165, conventional dating','Death under a Roman prefect','The martyrdom account names the prefect Rusticus and presents Justin’s interrogation. Its transmitted form is historical evidence with literary mediation.','later-testimony',jusMart,jusAud)],
  [w('first','First Apology','Roman emperor and authorities','1–4, 46, 65–67','Justin argues against punishment on the basis of a label; he also describes baptism, Eucharist, readings and care of those in need.','Which parts of his defense concern conduct rather than belief?',jusA),
   w('second','Second Apology','Roman audience','1–2, 10–13','He describes unjust accusations within family and civic life and uses the concept of the Logos to explain his engagement with philosophical insight.','How does he distinguish reasoned argument from arbitrary punishment?',jusB),
   w('dialogue','Dialogue with Trypho','A literary dialogue with a Jewish interlocutor','1–9','Justin narrates the search for philosophical and religious truth. This is an early Christian apologetic text, not a transcript or authority for judging Judaism.','Where does his account move from philosophical reasoning to testimony?',jusD,na)],
  [t('logos','The Word and reason','Justin sees truth encountered among philosophers in relation to Christ, the divine Logos. This does not mean that he regarded all philosophy as equivalent to Christian revelation.','What kind of encounter with truth does Justin describe?',jusA,jusB),
   t('worship','A Sunday gathering','First Apology 65–67 describes baptism, thanksgiving, Scripture and distribution of gifts. It presents a particular community’s practice for an outsider.','How does care for others appear alongside worship?',jusA)],
  [p('samaria','Flavia Neapolis (near ancient Shechem)',null,'birthplace testimony','Justin identifies his origin in his appeal.',jusA),p('rome','Rome','Rome','ministry and later testimony','Justin’s defense addresses Roman authorities; the martyrdom account places his hearing there.',jusA,jusMart)],
  [b('word',['John.1.9','John.1.14'],'editorial-comparison','Compare the Johannine Word with Justin’s apologetic account of the Logos, not a claim of an exact quotation.',jusA,jusB),
   b('meal',['1Cor.11.23','1Cor.11.24'],'editorial-comparison','Paul’s received meal tradition gives context for First Apology 65–67.',jusA)],
  [r('antoninus','Roman legal setting','Justin addresses Antoninus Pius asking for examination of conduct. The later martyrdom text names Rusticus; it does not establish one continuous empire-wide persecution.',jusA,jusMart)],
  [r('apologetic','Catholic reception','Benedict XVI places Justin among Christian writers who engaged Greek philosophy and articulated the faith in public argument.',jusAud)])

const ir3=ancient('ir-iii3','Irenaeus · Against Heresies III.3','0103303')
const ir11=ancient('ir-iii11','Irenaeus · Against Heresies III.11','0103311')
const irV2=ancient('ir-v2','Irenaeus · Against Heresies V.2','0103502')
const irV21=ancient('ir-v21','Irenaeus · Against Heresies V.21','0103521')
const irAud=audience('ir-aud','Irenaeus of Lyon','20070328')
profile('irenaeus','Irenaeus writes against secret-teaching claims by tracing a public tradition of faith. His account of salvation emphasizes the goodness of creation and Christ gathering human history into a restored unity.',
  [h('asia','Second century, childhood date uncertain','Asia Minor and Polycarp','Eusebius transmits a letter in which Irenaeus remembers listening to Polycarp. The reminiscence is his, preserved by a later writer.','later-testimony',euseb5),
   h('gaul','177 CE','Christian communities in Lyon and Vienne','Eusebius preserves their persecution letter; Irenaeus carries a letter to Rome and subsequently becomes bishop at Lyon.','later-testimony',euseb5,irAud),
   h('writing','Late second century','Against Heresies','His extensive work examines competing accounts of God, Christ, Scripture and redemption.','textual-witness',ir3,ir11,irV2),
   h('easter','Late second century','Appeal for communion','The account of the Paschal controversy shows Irenaeus urging Victor to preserve communion with Asian churches despite differing custom.','later-testimony',euseb5)],
  [w('succession','Against Heresies','Readers confronting rival schools','III.3','Irenaeus points to public teaching and succession, including Rome and Polycarp, as a test of claims to apostolic wisdom.','How does a public chain of transmission differ from a secret claim?',ir3),
   w('gospels','Against Heresies','Church communities','III.11','He argues for the fourfold Gospel in opposition to rival texts and interpretations. His symbolism supports the argument but is not independent evidence for each evangelist’s biography.','What does his argument reveal about late-second-century Gospel reception?',ir11),
   w('creation','Against Heresies','Church communities','V.2 and V.21','He links Eucharistic bread and wine to the reality of created matter and bodily resurrection. Christ’s recapitulation reverses the disobedience associated with Adam.','Why does a restored creation matter for his account of salvation?',irV2,irV21)],
  [t('recap','Recapitulation','Christ gathers and restores human life rather than discarding created existence. Irenaeus reads Scripture as one broad saving narrative.','How does the contrast between Adam and Christ organize this account?',irV21),
   t('tradition','Public apostolic teaching','His argument appeals to the churches’ public teaching, not merely the possession of a secret text. It documents a particular bishop’s polemical method.','What evidence does he propose for a teaching’s continuity?',ir3,ir11)],
  [p('asia','Smyrna','Smyrna','remembered teaching','Irenaeus remembers Polycarp; the record is preserved in Eusebius.',euseb5),p('lyon','Lyon','Lyon','community','His episcopal community in Roman Gaul.',euseb5),p('rome','Rome','Rome','letter and appeal','Travel to Rome and his later discussion of Roman succession are distinct evidence.',euseb5,ir3)],
  [b('adam',['Gen.3.15'],'explicit-allusion','V.21 explicitly invokes the serpent passage within Irenaeus’s argument about restoration.',irV21),b('body',['1Cor.15.42','Rom.5.19'],'editorial-comparison','Compare Paul’s account of resurrection and obedience to Irenaeus’s theology.',irV2,irV21)],
  [r('gaul','Christian communities in Roman Gaul','The 177 account comes through Eusebius’s selection of a later preserved community letter, not a complete Roman judicial archive.',euseb5)],
  [r('doctor','Later reception','Benedict XVI emphasizes the unity of Irenaeus’s theological vision and his insistence on continuity with apostolic teaching.',irAud)])

const terA=ancient('ter-apol','Tertullian · Apology','0301')
const terP=ancient('ter-prax','Tertullian · Against Praxeas','0317')
const terB=ancient('ter-bapt','Tertullian · On Baptism','0321')
const terPr=ancient('ter-pray','Tertullian · On Prayer','0322')
const terAud=audience('ter-aud','Tertullian','20070530')
profile('tertullian','Tertullian is a vigorous Latin Christian writer, whose polemical style and later religious affiliations require careful reading. His works are not all representative of later Catholic teaching.',
  [h('origins','c. 155, approximate','Roman Africa','Later church history situates Tertullian in Carthage. Exact details of his early life and profession are uncertain.','historical-context',terAud),
   h('apol','c. 197','Public defense','The Apology asks for fair treatment of Christians and describes prayers for the emperor without divine honors.','textual-witness',terA),
   h('later','Early third century','Doctrinal and disciplinary disputes','Against Praxeas articulates distinctions within the divine unity; later writings reflect involvement in the New Prophecy movement. The exact development is not reducible to one verified institutional break.','historical-context',terP,terAud)],
  [w('apology','Apology','Roman authorities and readers','2, 30–33','He contrasts accusations with proper judgment and explains Christian prayer for the emperor.','What distinction does he make between loyalty and worship?',terA),
   w('praxeas','Against Praxeas','Readers amid theological disagreement','2, 9–12','The discussion distinguishes Father, Son and Spirit without making three gods. Later technical definitions should not be projected onto every expression here.','How does he use relationship to explain divine unity?',terP),
   w('baptism','On Baptism','Christian readers','1, 4, 13','Tertullian relates water and the Spirit to new life and argues for baptism’s significance. He also expresses views on discipline requiring historical context.','What connection does he draw between material water and divine action?',terB),
   w('prayer','On Prayer','Christian learners','1–8','The work offers a sequential interpretation of the Lord’s Prayer and a discussion of prayer practices.','How does a scriptural prayer shape practical conduct?',terPr)],
  [t('trinity','Latin theological vocabulary','Against Praxeas develops language for unity and distinction that later theologians employ in different contexts.','Why is either division or collapse of persons a concern?',terP),
   t('public','Conscience and imperial loyalty','His defense distinguishes civil respect from religious worship; it is his apologetic argument, not the text of Roman law.','Where does he draw the boundary?',terA)],
  [p('carthage','Carthage','Carthage','ministry context','The Roman African literary setting of his work, not a verified house or tribunal location.',terAud,terA)],
  [b('father',['Matt.6.9','John.17.1'],'editorial-comparison','Read prayer addressed to the Father beside his discussion of personal distinctions.',terP,terPr),b('baptism',['Matt.28.19'],'editorial-comparison','The baptismal command is canonical context for the theology in On Baptism.',terB)],
  [r('severus','Imperial context','The Apology dates to the Severan period; its portrayal of accusations is an apologetic source rather than evidence of a uniform legal procedure.',terA)],
  [r('limits','Reception and limits','Benedict XVI explains the importance of Tertullian’s theological vocabulary while noting his later religious division. His arguments merit source-by-source reading.',terAud)])

const ori1=ancient('ori-celsus1','Origen · Against Celsus I','04161')
const ori8=ancient('ori-celsus8','Origen · Against Celsus VIII','04168')
const oriDP=ancient('ori-principles','Origen · On First Principles IV','04124')
const oriAud=audience('ori-aud','Origen and Scripture','20070425')
const oriPrayer=audience('ori-prayer-aud','Origen and prayer','20070502')
profile('origen','Origen was a prolific biblical scholar, teacher and Christian apologist. Much of his writing survives through translations and later preservation; source transmission matters when interpreting debated teachings.',
  [h('alexandria','Early third century','Teaching in Alexandria','Eusebius describes his teaching and studies following the death of his father Leonides. Dates and details come largely from this later narrative.','later-testimony',euseb6),
   h('hexapla','Third century','Comparative Scripture study','Eusebius VI.16 describes his work gathering Hebrew and Greek versions. The Hexapla exemplifies careful textual comparison, not a complete extant modern edition.','later-testimony',euseb6),
   h('caesarea','c. 230s','Teaching in Caesarea','The scholarly and ecclesial center shifted to Caesarea after disputes in Alexandria. Eusebius recounts Origen’s continued work and theological discussions.','later-testimony',euseb6,oriAud),
   h('decius','c. 250 and shortly after','Imperial pressure','Eusebius records Origen’s imprisonment and suffering under Decius. The exact date and circumstances of his later death are uncertain.','later-testimony',euseb6)],
  [w('celsus1','Against Celsus','Ambrose, and readers of Celsus','I, preface and 1–4','Origen responds to criticism of Christianity and considers when a written defense is appropriate. Celsus is known substantially through Origen’s quotations and response.','Why does Origen think argument may sometimes be necessary?',ori1),
   w('celsus8','Against Celsus','Readers of the defense','VIII.73–75','He explains prayer as a contribution to civic life rather than a withdrawal from responsibility.','How does his account of service differ from that of his opponent?',ori8),
   w('principles','On First Principles','Students of Christian teaching','IV, Scripture and interpretation','He discusses the meaning of Scripture, including cases where a surface reading is inadequate. The surviving textual tradition includes Rufinus’s Latin translation and Greek fragments.','When does he ask readers to look beyond literal wording?',oriDP,oriAud)],
  [t('interpret','Scripture as a subject of study','His method joins attention to wording, context and spiritual meaning. His interpretive conclusions are not all binding doctrine.','How might comparing Scripture with Scripture avoid superficial reading?',oriDP,oriAud),
   t('prayer','Prayer and rational defense','Origen sees prayer and moral practice as significant responses to criticism. He does not treat philosophical argument alone as Christian life.','What forms of witness does he identify beyond words?',ori8,oriPrayer)],
  [p('alexandria','Alexandria','Alexandria','teaching center','His early teaching is preserved in Eusebius’s narrative.',euseb6),p('caesarea','Caesarea Maritima','Caesarea','later ministry','Distinct from Caesarea in Cappadocia; a center of his later writing.',euseb6)],
  [b('emmaus',['Luke.24.27'],'editorial-comparison','Compare the Gospel’s Scriptural explanation with Origen’s approach to interpretation.',oriDP),b('defense',['1Pet.3.15'],'editorial-comparison','Peter provides canonical context for a reasoned defense of faith.',ori1)],
  [r('decius','Imperial context','His imprisonment under Decius is described by Eusebius, a later ecclesiastical historian; the surviving account is not a trial transcript.',euseb6)],
  [r('reading','Reception and controversy','Benedict XVI stresses Origen’s Scripture and prayer. Later controversy over some ideas associated with Origen requires distinguishing original wording, translation, and subsequent interpretations.',oriAud,oriPrayer)])

const cypL=ancient('cyp-lapsed','Cyprian · On the Lapsed','050703')
const cypU=ancient('cyp-unity','Cyprian · On the Unity of the Church','050701')
const cypCoun=ancient('cyp-council','Opinions of the bishops at Carthage on baptism','0508')
const cypLife=ancient('cyp-life','Pontius · Life and Passion of Cyprian','0505')
const cypAud=audience('cyp-aud','Cyprian of Carthage','20070606')
const cypRec=study('cyp-recensions','Herbert John Bouman · Double edition of De unitate ecclesiae (1955)','https://scholar.csl.edu/bdiv/455/')
profile('cyprian','Cyprian’s pastoral letters and treatises reveal a North African church dealing with persecution, restoration of the lapsed and disagreement among bishops.',
 [h('convert','c. 240s','Conversion and episcopate','Pontius’s later account presents Cyprian’s conversion and elevation in Carthage. It is a favorable biography rather than a civil record.','later-testimony',cypLife),
  h('decius','250–251','The lapsed','Following the sacrificial requirement under Decius, some Christians had abandoned their confession. Cyprian’s treatise confronts the consequences of both coercion and hasty reconciliation.','textual-witness',cypL),
  h('baptism','256','Council on baptism','The collected opinions of bishops illustrate disagreement over baptism administered outside the church, distinct from the earlier restoration dispute.','textual-witness',cypCoun),
  h('death','258','Final years','Pontius relates exile, return and death during Valerian’s administration. This is a Christian narrative, not the entire Roman court file.','later-testimony',cypLife)],
 [w('lapsed','On the Lapsed','Church after persecution','Whole treatise, especially 7–18','Cyprian balances seriousness of apostasy with the possibility of repentance, emphasizing careful pastoral judgment.','Where does he distinguish repentance from simple restoration of status?',cypL),
  w('unity','On the Unity of the Church','Divided communities','4–6','Organic images express unity and shared source. The text has a complex recension history around the Petrine language; avoid pretending every textual witness is identical.','What does a branch owe to its source?',cypU,cypRec),
  w('opinions','Opinions of the bishops','African bishops','Council of 256','An assembly records different episcopal judgments on baptism. These are historical opinions, not an ecumenical definition.','How does the record document an argument as opposed to its later resolution?',cypCoun)],
 [t('reconciliation','Repentance and restoration','The lapsed raised practical questions for communities recovering under pressure. Cyprian’s position is neither instant readmission nor permanent exclusion.','What kind of repair does he seek?',cypL),
  t('communion','Unity among churches','Cyprian stresses episcopal communion; his disagreement over baptism shows that episcopal solidarity did not eliminate serious disputes.','Why does unity require more than identical preferences?',cypU,cypCoun)],
 [p('carthage','Carthage','Carthage','episcopal context','His church and regional council setting.',cypLife,cypCoun)],
 [b('restore',['2Cor.2.7'],'editorial-comparison','Paul’s counsel about forgiveness offers a biblical comparison to the restoration controversy.',cypL),b('unity',['John.17.21','Eph.4.5'],'editorial-comparison','Compare the prayer for unity and confession of one baptism to distinct Cyprianic debates.',cypU,cypCoun)],
 [r('persecutions','Decius and Valerian','The two crises prompted different kinds of Christian response and Roman administrative action. The sources provide particular accounts, not a universal case history.',cypL,cypLife)],
 [r('reception','Catholic reception','Benedict XVI presents Cyprian’s teaching on unity; his disputed position on baptism outside the Church should not be treated as current Catholic doctrine.',cypAud,cypCoun)])

const athI=ancient('ath-inc','Athanasius · On the Incarnation','2802')
const athN=ancient('ath-nic','Athanasius · Defence of the Nicene Definition','2809')
const athA=ancient('ath-antony','Athanasius · Life of Antony','2811')
const athF=ancient('ath-letter39','Athanasius · Festal Letter 39','2806039')
const athAud=audience('ath-aud','Athanasius of Alexandria','20070620')
const nic=ancient('council-nicaea','Nicaea I · Creed and canons','3801')
profile('athanasius','Athanasius’s career joins the Nicene confession, struggles over episcopal authority, the Word’s restoration of creation and the reception of Scripture.',
 [h('nicaea','325','Nicaea','Athanasius assisted Bishop Alexander as a deacon. He later defends the council’s language, which should be read separately from the surviving creed.','historical-context',nic,athN,athAud),
  h('bishop','328','Bishop of Alexandria','He succeeded Alexander and subsequently spent periods away from Alexandria amid changing imperial policies and competing bishops.','historical-context',athAud),
  h('letters','367','Festal Letter 39','Athanasius lists the twenty-seven books of the New Testament found in later Catholic Bibles and distinguishes other books for reading. His categories are not identical to every later canon.','textual-witness',athF),
  h('death','373','Death in Alexandria','After repeated interruptions to his episcopate, his ministry and writings became important to later Nicene reception.','historical-context',athAud)],
 [w('incarnation','On the Incarnation','Christian readers','6–10, 20','The death and restoration of humanity set the problem; the Word who made creation assumes human existence to restore it.','Why does the identity of the creator matter to the remedy?',athI),
  w('decrees','Defence of the Nicene Definition','Readers evaluating Nicaea','Opening discussion, 19–24','He explains why a disputed term can clarify the confession when opposing parties use the same Scriptural language.','What distinction does he seek to protect by the council’s vocabulary?',athN),
  w('antony','Life of Antony','Readers interested in monastic life','1–3 and conclusion','Athanasius portrays a monk’s disciplined response to Scripture. It is a literary portrait with theological purpose, distinct from a complete historical record.','How does reading Scripture lead Antony to change his life?',athA),
  w('canon','Festal Letter 39','Church of Alexandria','Sections on books of Scripture','The dated list is a significant canon witness, but its designation of books must be read in its own century.','What difference does the letter make between canonical books and books permitted for reading?',athF)],
 [t('word','Creation and Incarnation','On the Incarnation links the Word’s action in creation with restoration of a corrupted humanity.','Why would a merely created savior not answer Athanasius’s question?',athI),
  t('nicaea','Divinity of the Son','The Defence contrasts the claim that the Son is made with the Nicene confession that he shares the Father’s being. The council’s term has a specific historical purpose.','What does the term protect against a contrary interpretation?',athN,nic)],
 [p('alexandria','Alexandria','Alexandria','community','His see and a center of controversy.',athAud),p('nicaea','Nicaea','Nicaea','council','The 325 gathering; not a continuous residence.',nic,athAud)],
 [b('word',['John.1.3','John.1.14'],'editorial-comparison','Compare the Word as creator and Word made flesh with On the Incarnation.',athI),b('canon',['Luke.1.1'],'explicit-allusion','Festal Letter 39 explicitly adopts Luke’s introductory pattern in explaining its purpose.',athF)],
 [r('emperors','Competition and exile','Constantinian and later imperial intervention shaped his repeated exiles. Changing imperial support shows that a council’s adoption did not end controversy.',athAud,athN)],
 [r('list','A dated canon witness','The Festal Letter is a fourth-century witness to canonical reception, not a single universal canon decree.',athF)])

const ephN=ancient('eph-nativity','Ephrem · Hymns on the Nativity','3703')
const ephP=ancient('eph-pearl','Ephrem · The Pearl, Seven Hymns on Faith','3705')
const ephAud=audience('eph-aud','Ephrem the Syrian','20071128')
profile('ephrem','Ephrem teaches through Syriac poetry, biblical images and layered symbols. The surviving hymns show a kind of theological reasoning distinct from later systematic treatises.',
 [h('nisibis','c. 306–363','Nisibis','Ephrem’s background and early ministry are associated with the city on the Roman-Persian frontier. Precise biographical details are limited.','historical-context',ephAud),
  h('edessa','363','Move to Edessa','The cession of Nisibis after the Persian campaign of Julian and the treaty under Jovian led to a changed setting; Ephrem’s later ministry was in Edessa.','historical-context',ephAud),
  h('writing','Fourth century','Syriac teaching','His poetry uses biblical imagery to explore faith. Authorship of every work transmitted under his name is not assumed.','textual-witness',ephN,ephP)],
 [w('nativity','Hymns on the Nativity','Worshippers and learners','Selected hymns','The hymn collection connects the incarnation with images of light, human weakness and divine mystery. Its literary images are not biographical details.','Why might poetry convey theological paradox differently from an argument?',ephN),
  w('pearl','The Pearl · Hymns on Faith','Readers and worshippers','Hymns 1–7','Ephrem explores a material pearl as a symbol through which to reflect on divine mystery, without identifying the object with God.','How do ordinary things become keys to a deeper reading?',ephP)],
 [t('images','Symbol and mystery','The images in his hymns illuminate biblical themes while acknowledging the limits of understanding.','Where does one image give way to another?',ephP),
  t('incarnation','Creation and mystery','Nativity hymns set the lowliness of Christ’s birth beside the majesty of the one who is born.','How does Ephrem bring together apparently contrasting realities?',ephN)],
 [p('nisibis','Nisibis',null,'early ministry','A frontier city associated with his early work.',ephAud),p('edessa','Edessa','Edessa','later community','His later ministry is associated with Edessa after the frontier shift.',ephAud)],
 [b('nativity',['John.1.14','Luke.2.7'],'editorial-comparison','Read the Gospel accounts alongside the hymns, not as the source for every line.',ephN),b('pearl',['Matt.13.45','Matt.13.46'],'editorial-comparison','Compare the Gospel’s pearl image with Ephrem’s extended use of symbolism.',ephP)],
 [r('frontier','Roman-Persian frontier','The 363 settlement changed Nisibis’s political status and helps explain Ephrem’s displacement. The hymns are not a map of Roman frontier administration.',ephAud)],
 [r('doctor','Reception','His recognition as a Doctor of the Church reflects later Catholic appreciation of Syriac theological poetry.',ephAud)])

const cjPro=ancient('cj-pro','Cyril of Jerusalem · Procatechesis','310100')
const cj11=ancient('cj-11','Cyril of Jerusalem · Catechetical Lecture 11','310111')
const cj18=ancient('cj-18','Cyril of Jerusalem · Catechetical Lecture 18','310118')
const cj22=ancient('cj-22','Catechetical Lecture 22 · On the Eucharist','310122')
const cjAud=audience('cj-aud','Cyril of Jerusalem','20070627')
const cjAuth=study('cj-authorship','Alexis Doval · Cyril of Jerusalem, Mystagogue: The Authorship of the Mystagogic Catecheses (2001)','https://digitalcommons.stmarys-ca.edu/school-liberal-arts-faculty-works/1114/')
const const1=ancient('council-constantinople','Constantinople I · Creed and canons','3808')
const syn382=ancient('synod-382','Synod of Constantinople · Letter of 382','3809')
profile('cyril-jerusalem','Cyril’s catecheses offer a fourth-century view of preparation for baptism and the explanation of Christian belief. The so-called Mystagogical Catecheses have debated attribution and should be labeled accordingly.',
 [h('formation','Mid-fourth century','Catechesis in Jerusalem','The introductory lecture addresses candidates preparing for initiation and stresses serious preparation. It records teaching in a particular church setting.','textual-witness',cjPro),
  h('bishop','c. 350 onwards','Episcopate and exile','Cyril’s episcopal career was interrupted by doctrinal and jurisdictional disputes. The later synodal letter calls him a bishop of Jerusalem who struggled against Arianism.','later-testimony',syn382,cjAud),
  h('council','381','Constantinople I','The council belongs to the later phase of his ministry, and its definitions remain distinct from the catechetical lectures.','historical-context',const1,syn382)],
 [w('pro','Procatechesis','Candidates for baptism','Introductory lecture','Preparation involves intention, repentance and sustained attention to instruction.','How does Cyril explain preparation as more than attendance?',cjPro),
  w('son','Catechetical Lecture 11','Candidates learning the creed','Lecture 11','The catechesis unfolds the confession of the Son’s identity and generation.','Where does he distinguish sonship from the creation of other beings?',cj11),
  w('resurrection','Catechetical Lecture 18','Candidates learning the creed','Lecture 18','The lesson discusses bodily resurrection and the Church.','What does he ask readers to believe about the body?',cj18),
  w('eucharist','Mystagogical Catechesis 4 (Lecture 22)','Newly initiated Christians','Lecture 22','The Jerusalem mystagogical teaching interprets the bread and cup. Whether these final lectures are all by Cyril or a successor remains debated.','How is the meal interpreted for those who have just received initiation?',cj22,cjAud,cjAuth)],
 [t('catechesis','Learning in stages','The lecture cycle is structured around preparation and profession of faith, rather than a single summary of doctrine.','What changes when instruction becomes personal preparation?',cjPro,cj11),
  t('sacraments','Initiation and reception','The later Jerusalem mystagogical lectures explain the meaning of sacraments after their celebration, with authorship qualified.','Why might explanation follow the rite itself?',cj22,cjAud)],
 [p('jerusalem','Jerusalem','Jerusalem','community','The catechetical setting and see of Cyril.',cjPro,syn382),p('constantinople','Constantinople','Constantinople','council context','The 381 council and subsequent synodal letter.',const1,syn382)],
 [b('baptism',['Eph.4.5'],'explicit-allusion','The Procatechesis draws on the confession of one faith and baptism.',cjPro),b('meal',['1Cor.11.23','1Cor.11.24'],'explicit-allusion','Lecture 22 begins with the Pauline account of the meal.',cj22)],
 [r('bishops','Imperial and episcopal disputes','Cyril experienced disputes during the changing imperial religious policy of the later fourth century. The 382 synodal testimony is later than the original disputes.',syn382,cjAud)],
 [r('reception','Teaching and historical attribution','The catecheses remain a major source for Jerusalem’s initiation practice. The attribution and date of the mystagogical portion must be kept distinct from the standard catechetical lectures.',cjAud,cj22,cjAuth)])

const basS=ancient('bas-spirit','Basil · On the Holy Spirit','3203')
const bas52=ancient('bas-letter52','Basil · Letter 52','3202052')
const bas94=ancient('bas-letter94','Basil · Letter 94','3202094')
const basOr=ancient('greg-or43','Gregory of Nazianzus · Oration 43','310243')
const basAud=audience('bas-aud','Basil the Great','20070704')
profile('basil','Basil’s works bring together theological argument, community life and concrete service of the sick and poor. His understanding of the Holy Spirit develops in a disputed fourth-century setting.',
 [h('education','c. 330–350s','Education and ascetic life','Gregory’s later funeral oration recalls their education and friendship. Its commemorative character should be considered when reading the portrait.','later-testimony',basOr),
  h('bishop','370','Bishop of Caesarea','Basil took responsibility for a disputed episcopal region. His correspondence documents interactions with officials and other churches.','historical-context',basAud,bas94),
  h('spirit','c. 375','The Holy Spirit','The treatise addresses the theological meaning of the words used in worship, especially the relationship of Father, Son and Spirit.','textual-witness',basS),
  h('death','379','Death before Constantinople I','Basil died before the 381 council. His contribution to the debate is not personal participation at that council.','historical-context',basAud,const1)],
 [w('spirit','On the Holy Spirit','Amphilochius and Christian readers','1, 10–12, 27','Basil relates baptism, praise and inherited worship practice to the divinity of the Spirit.','Why does wording in a prayer matter for his theological argument?',basS),
  w('letter52','Letter 52','Canonicae','Whole letter','A short doctrinal and pastoral communication concerned with confessing the Nicene faith.','How does he communicate the faith to a specific community?',bas52),
  w('letter94','Letter 94','Elias the governor','Whole letter','Basil describes buildings and facilities for hospitality and care while defending his work to a civic official.','How does the letter combine public responsibility and service?',bas94)],
 [t('spirit','Worship and the Holy Spirit','The treatise asks what it means for the Spirit to be named alongside Father and Son in worship.','What can a community’s worship reveal about its confession?',basS),
  t('care','Service and civic responsibility','Letter 94 documents a concrete institutional project for hospitality and care, not merely a moral exhortation.','Why might practical service become a public issue?',bas94)],
 [p('caesarea','Caesarea in Cappadocia','Caesarea in Cappadocia','episcopal context','The city distinct from the Palestinian coastal port.',basAud,bas94),p('athens','Athens',null,'remembered education','Gregory’s oration describes their student years.',basOr)],
 [b('baptism',['Matt.28.19'],'editorial-comparison','Compare the threefold baptismal formula with the argument about worship in On the Holy Spirit.',basS),b('hospitality',['Matt.25.35','Matt.25.40'],'editorial-comparison','Read the Gospel’s care for strangers beside Basil’s actual institutional work.',bas94)],
 [r('valens','Imperial context','Gregory’s eulogy portrays Basil’s encounter with the Arian-supporting Valens. The account is a memorial interpretation, not an official transcript.',basOr)],
 [r('council','Reception at Constantinople','Basil’s theological work precedes the 381 council; its later confession of the Spirit should be compared, not identified with personal participation.',basS,const1,basAud)])

const gn27=ancient('gn-or27','Gregory of Nazianzus · Oration 27','310227')
const gn31=ancient('gn-or31','Gregory of Nazianzus · Oration 31','310231')
const gn42=ancient('gn-or42','Gregory of Nazianzus · Oration 42','310242')
const gnAud=audience('gn-aud','Gregory of Nazianzus','20070808')
const soc5=ancient('socrates-v','Socrates Scholasticus · Church History V','26015')
profile('gregory-nazianzus','Gregory joins poetic and rhetorical skill to precise reflection on the Trinity and the limits of theological speech. His personal addresses illuminate the pressures around the see of Constantinople.',
 [h('early','c. 329–350s','Education and friendship','The eulogy of Basil recalls years of shared education, a retrospective friendship narrative rather than a contemporaneous biography.','later-testimony',basOr,gnAud),
  h('city','379–380','Teaching in Constantinople','In a difficult period for Nicene Christians, Gregory preached a set of discourses known as the Theological Orations.','historical-context',gn27,gn31,gnAud),
  h('farewell','381','Departure from the council','Oration 42 is Gregory’s own account of his retirement and farewell. The later historian Socrates gives a different kind of account of the surrounding controversy.','textual-witness',gn42,soc5)],
 [w('or27','First Theological Oration','Listeners in Constantinople','Oration 27','Gregory sets limits on theological argument, stressing preparation and the difference between serious learning and verbal contest.','How does he connect the right disposition to speaking about God?',gn27),
  w('or31','Fifth Theological Oration','Listeners in Constantinople','Oration 31','He argues for the Spirit’s divinity and distinguishes stages of theological understanding.','How does the confession of the Spirit fit his account of divine unity?',gn31),
  w('or42','Farewell Oration','Bishops and congregation','Oration 42','Gregory reflects on his ministry, church conflict and relinquishing office. This is his own rhetorical explanation.','What does he value more highly than holding office?',gn42)],
 [t('speech','The limits of theological speech','The first Oration cautions that speaking about God demands preparation, seriousness and recognition of human limits.','How does this challenge argument for its own sake?',gn27),
  t('spirit','Trinitarian confession','Oration 31 develops the Spirit’s place in the confession of God and responds to objections without collapsing distinctions.','Why is both unity and distinction important?',gn31)],
 [p('constantinople','Constantinople','Constantinople','ministry and council','The setting of preaching and his retirement.',gn42,soc5),p('athens','Athens',null,'remembered education','Gregory recounts his education with Basil retrospectively.',basOr)],
 [b('spirit',['John.15.26','Matt.28.19'],'editorial-comparison','Compare the scriptural confession of the Spirit with Oration 31.',gn31),b('humility',['Phil.2.3'],'editorial-comparison','Read Paul’s call to humility alongside the farewell address.',gn42)],
 [r('theodosius','Imperial council setting','Socrates describes the growing support for Nicene bishops under Theodosius and the council; Gregory’s own farewell provides a separate voice.',soc5,gn42)],
 [r('reception','Reception','Gregory’s designation as a theologian reflects his major role in subsequent Trinitarian reflection; it does not make every rhetorical sentence a council decree.',gnAud,const1)])

const ny3=ancient('ny-ablabius','Gregory of Nyssa · To Ablabius, On Not Three Gods','2905')
const nySoul=ancient('ny-soul','Gregory of Nyssa · On the Soul and Resurrection','2915')
const nyMan=ancient('ny-making','Gregory of Nyssa · On the Making of Man','2914')
const nyAud=audience('ny-aud','Gregory of Nyssa','20070829')
profile('gregory-nyssa','Gregory of Nyssa explores the nature of humanity, final resurrection and the confession of one God. His theological thought is distinct from that of his brother Basil, even when they address related concerns.',
 [h('family','Fourth century','A Cappadocian family','Gregory belongs to the family of Basil and Macrina. The dialogical work on resurrection places Macrina at its center; it is a crafted philosophical conversation.','historical-context',nySoul,nyAud),
  h('bishop','c. 372','Bishop of Nyssa','His episcopate fell during disputes involving Nicene bishops and changing imperial preferences. Precise local chronology is not recovered from his treatises.','historical-context',nyAud),
  h('council','381 and afterwards','Nicene reception','Gregory was active in the later Nicene period. The 381 creed and his own texts are distinct witnesses.','historical-context',nyAud,const1)],
 [w('ablabius','To Ablabius: On Not Three Gods','Ablabius','Whole treatise','Gregory explains why speaking of three persons does not imply three gods, including his account of divine activity.','How does he reason from action to unity?',ny3),
  w('soul','On the Soul and the Resurrection','Literary conversation with Macrina','Whole dialogue','The conversation considers grief, soul, death and resurrection. It is a philosophical literary work, not a verbatim bedside transcript.','How does the argument respond to grief without dismissing it?',nySoul),
  w('making','On the Making of Man','Christian readers','Opening chapters','He considers the biblical image of God and the dignity of human creation. Some natural-philosophical explanations belong to his historical setting.','What does human dignity mean in his account of creation?',nyMan)],
 [t('unity','One God and three persons','To Ablabius analyzes divine unity without treating the persons as three separate divine beings.','Why might examples about human beings be inadequate?',ny3),
  t('human','Image and resurrection','The Making of Man and the dialogue on resurrection explore the human person as created and destined for restoration.','How does the hope of resurrection relate to human dignity?',nyMan,nySoul)],
 [p('nyssa','Nyssa','Nyssa','episcopal region','Existing Atlas location is an approximate regional marker; exact ancient site is debated.',nyAud),p('constantinople','Constantinople','Constantinople','council context','Later Nicene council, not proof of every journey.',const1,nyAud)],
 [b('image',['Gen.1.26','Gen.1.27'],'explicit-allusion','On the Making of Man explicitly discusses the divine image in Genesis.',nyMan),b('resurrection',['1Cor.15.42'],'editorial-comparison','Compare Paul’s account of resurrection with Gregory’s dialogue.',nySoul)],
 [r('council','Fourth-century disputes','Gregory’s episcopate and theology took shape amid conflict over the Nicene faith; neither his treatise nor the creed directly charts imperial policy.',nyAud,const1)],
 [r('reception','Theology and interpretation','Later readers value his account of divine mystery and human dignity, while some speculative aspects of his eschatology remain matters of interpretation.',nyAud,nySoul)])

const ambF=ancient('amb-faith','Ambrose · On the Christian Faith I','34041')
const amb20=ancient('amb-letter20','Ambrose · Letter 20 to Marcellina','340920')
const ambMyst=ancient('amb-mysteries','Ambrose · On the Mysteries','3405')
const ambAud=audience('amb-aud','Ambrose of Milan','20071024')
profile('ambrose','Ambrose moved from imperial administration to episcopal leadership in Milan. His theology is inseparable from preaching, sacramental teaching and disputes over the church’s space within imperial society.',
 [h('office','374','Election in Milan','Later biographical accounts describe his election as bishop while still preparing to receive baptism. His prior administrative role helps contextualize the event.','later-testimony',ambAud),
  h('faith','c. 378–380','Defense of divine Sonship','On the Christian Faith addresses the doctrinal conflict using Scripture and theological argument in an imperial setting.','textual-witness',ambF),
  h('basilicas','386','Conflict over basilicas','The letter to Marcellina records Ambrose’s account of pressure to hand over churches and the community’s response.','textual-witness',amb20),
  h('augustine','387','Baptism of Augustine','Later testimony remembers Ambrose’s influence on Augustine’s reading of Scripture and his reception into the Church.','historical-context',ambAud)],
 [w('faith','On the Christian Faith','Emperor Gratian and readers','Book I','Ambrose argues for the Son’s divinity in a context of competing interpretations.','What does he argue follows from Christ’s being the divine Son?',ambF),
  w('letter','Letter 20','His sister Marcellina','Whole letter','He gives his own report of the conflict over ecclesiastical buildings and the people gathered for worship.','How does the letter distinguish his pastoral responsibility from imperial demands?',amb20),
  w('mysteries','On the Mysteries','Newly baptized Christians','1–9','Ambrose interprets baptism, anointing and Eucharist through biblical examples and teaching after initiation.','How does a biblical image help explain the experience of initiation?',ambMyst)],
 [t('celebration','Sacramental interpretation','On the Mysteries reads the rites against the story of salvation, not as disconnected ceremonies.','What does a baptismal or Eucharistic image reveal about the rite?',ambMyst),
  t('authority','Church and imperial power','His account of the basilicas shows an episcopal position on worship and buildings rather than a comprehensive theory of modern church-state law.','How does he explain whose responsibility worship is?',amb20)],
 [p('milan','Milan','Milan','episcopal community','His see, preaching and sacramental teaching.',ambAud,ambMyst)],
 [b('bread',['1Cor.11.23','1Cor.11.24'],'editorial-comparison','Read Paul’s meal tradition beside Ambrose’s sacramental explanation.',ambMyst),b('son',['John.1.1'],'editorial-comparison','Compare the opening of John with the debate concerning the Son in On the Faith.',ambF)],
 [r('court','Western imperial court','The basilica dispute involves imperial demands during the reign of Valentinian II. The surviving letter is Ambrose’s perspective, not a neutral record of all parties.',amb20,ambAud)],
 [r('legacy','Reception','In later Catholic reception Ambrose is remembered for preaching, sacramental instruction and influence on Augustine.',ambAud)])

const jerPref=ancient('jer-prefaces','Jerome · Biblical prefaces','3002')
const jer57=ancient('jer-letter57','Jerome · Letter 57','3001057')
const jer108=ancient('jer-letter108','Jerome · Letter 108','3001108')
const jerHel=ancient('jer-helvidius','Jerome · Against Helvidius','3007')
const jerAud=audience('jer-aud','Jerome and the Bible','20071107')
const jerFran=modern('jer-francis','Francis · Scripturae sacrae affectus (2020)','https://www.vatican.va/content/francesco/en/apost_letters/documents/papa-francesco-lettera-ap_20200930_scripturae-sacrae-affectus.html')
profile('jerome','Jerome’s scholarship combines work on biblical languages, pastoral correspondence and contentious theological writing. His own translations and later Vulgate editions must remain distinct.',
 [h('rome','382–384','Revision requested by Damasus','Jerome’s Gospel preface explains a revision of existing Latin Gospel text against Greek witnesses. This does not establish that he personally translated every book later printed in the Vulgate.','textual-witness',jerPref),
  h('bethlehem','Late 380s onward','Study in Bethlehem','After his Roman period he settled in Bethlehem and worked with a community including Paula and Eustochium. Letter 108 is his later memorial of Paula.','textual-witness',jer108,jerAud),
  h('translation','c. 395','Explaining translation choices','Letter 57 explains translation principles within a controversy, including special care when rendering Scripture. It is not a universal recipe independent of genre.','textual-witness',jer57),
  h('death','420','End of his life','He died in Bethlehem; later biblical reception joined his works with other Latin translation traditions.','historical-context',jerAud,jerFran)],
 [w('prefaces','Biblical prefaces','Damasus and readers of Latin Scripture','Preface to the four Gospels','Jerome explains the need to compare Latin Gospel manuscripts with their Greek witnesses.','Why can correcting an familiar text be controversial?',jerPref),
  w('translation','Letter 57','Pammachius','Whole letter','He distinguishes translation choices attentive to meaning and the particular care he claims for Scripture, in defense of his work.','What factors determine whether a literal rendering is appropriate?',jer57),
  w('paula','Letter 108','Eustochium','Whole letter','The memorial of Paula describes her pilgrimage, communal life and study in Bethlehem; its devotional purpose shapes the portrayal.','What kinds of learning and work does he remember in Paula’s life?',jer108),
  w('helvidius','Against Helvidius','Readers in a controversy about Mary','Whole treatise','Jerome argues for Mary’s perpetual virginity using readings of familial terms and Gospel narrative. His polemic is a particular historical defense, not all of Mariology.','How does he reason from words for kinship in Scripture?',jerHel)],
 [t('languages','Text and translation','Jerome worked across Greek, Hebrew and Latin traditions. The Vulgate’s transmission incorporates other translators and later editorial decisions.','Why should a reader distinguish translator, manuscript and edition?',jerPref,jer57,jerFran),
  t('study','Study in community','Letter 108 presents learning and shared Christian practice together, including Paula’s contributions.','What forms of learning are visible beyond the translator himself?',jer108)],
 [p('rome','Rome','Rome','translation and correspondence','Setting for early Gospel revision and correspondence.',jerPref),p('bethlehem','Bethlehem','Bethlehem','later community','The later scholarly and ascetic community.',jer108,jerAud)],
 [b('word',['John.1.1'],'editorial-comparison','Compare the Latin and English editions of John’s opening while considering his translation work.',jerPref),b('mary',['Matt.1.25'],'editorial-comparison','Read the Gospel in its context before comparing Jerome’s interpretation.',jerHel)],
 [r('western','Late Roman context','Jerome lived during political instability in the West and scholarly networks in the East; his correspondence conveys individual experience, not an imperial chronicle.',jer108,jerAud)],
 [r('legacy','Later Vulgate reception','Francis’s 2020 letter emphasizes Jerome’s approach to Scripture. The Clementine Vulgate in this app is a later printed tradition, not his autograph.',jerFran,jerPref)])

const chr50=ancient('chr-matt50','Chrysostom · Homily 50 on Matthew','200150')
const chr82=ancient('chr-matt82','Chrysostom · Homily 82 on Matthew','200182')
const chrSt=ancient('chr-statues21','Chrysostom · Homily 21 on the Statues','190121')
const chrAud=audience('chr-aud','John Chrysostom in Antioch','20070919')
const chrAud2=audience('chr-aud2','John Chrysostom in Constantinople','20070926')
profile('chrysostom','John Chrysostom’s homilies connect sustained reading of Scripture with the congregation’s concrete duties. His preaching and later conflict at the imperial capital must be understood in their historical contexts.',
 [h('antioch','c. 386–398','Preaching at Antioch','The homiletic collections preserve preaching to a diverse audience and engagement with city events. The Statues sermons belong to a crisis in Antioch in 387.','historical-context',chrSt,chrAud),
  h('bishop','398','Bishop of Constantinople','His later ministry brought him into disputes over church discipline, wealth and relationships with court officials.','historical-context',chrAud2),
  h('exile','403–407','Exile and death','Later church history records successive removal from office and his death in exile in 407. The controversies involve multiple political and ecclesial factors, not a single cause.','historical-context',chrAud2)],
 [w('matt50','Homily 50 on Matthew','Congregation hearing Matthew','Homily 50, closing section','Expounding Christ’s actions and teaching, John compares worship and care for poor people instead of treating them as unrelated duties.','What inconsistency does he identify in honoring Christ?',chr50),
  w('matt82','Homily 82 on Matthew','Congregation hearing Matthew','Homily 82','He expounds the Last Supper and relates communion to union with Christ.','How does the explanation move beyond a merely external gesture?',chr82),
  w('statues','Homily 21 on the Statues','Antioch’s congregation','Homily 21','The sermon responds to the city’s fear and the outcome of an appeal, offering a pastoral reading of events.','How does the sermon respond to civic anxiety?',chrSt)],
 [t('poor','Worship and neighbor','The conclusion of Homily 50 ties reverence for Christ to care for a poor person. It is a concrete moral demand rather than a modern social policy.','What does he ask the worshipper to do beyond the church?',chr50),
  t('communion','Eucharistic participation','Homily 82 relates the meal to the communion of believers with Christ, with attention to reverence and conduct.','How does he understand the significance of reception?',chr82)],
 [p('antioch','Antioch','Antioch','preaching context','The setting of the 387 sermons.',chrSt,chrAud),p('constantinople','Constantinople','Constantinople','episcopal community','His later office and conflict at the capital.',chrAud2)],
 [b('poor',['Matt.25.40','Matt.25.45'],'explicit-allusion','Homily 50 invokes the Gospel language of caring for the least.',chr50),b('meal',['Matt.26.26','Matt.26.28'],'editorial-comparison','Read the Last Supper as the subject of Homily 82.',chr82)],
 [r('court','Imperial capital and conflict','Disagreement in Constantinople involved court access, episcopal reform and competing leadership; the survival of his own sermons is distinct from later accounts of exile.',chrAud2)],
 [r('reception','The preacher’s legacy','Benedict XVI’s accounts distinguish his Antiochene teaching and later ministry. His polemical homilies about Jews require critical historical context, never imitation of prejudice.',chrAud,chrAud2,na)])

const aug8=ancient('aug-conf8','Augustine · Confessions VIII','110108')
const aug9=ancient('aug-conf9','Augustine · Confessions IX','110109')
const augGrace=ancient('aug-grace','Augustine · On Nature and Grace','1503')
const augCity=ancient('aug-city','Augustine · City of God I','120101')
const augAud=audience('aug-aud','Augustine’s life','20080109')
const augAud2=audience('aug-aud2','The siege of Hippo','20080116')
profile('augustine','Augustine’s conversion, episcopal ministry and writings on grace, human desire and the earthly and heavenly cities reveal a complex thinker engaged in pastoral work and controversy.',
 [h('birth','354','North African origins','Later biographical accounts locate his birth at Thagaste. His retrospective Confessions emphasizes his education, family and long search for truth.','historical-context',augAud),
  h('conversion','386–387','Conversion and baptism in Milan','Confessions VIII narrates a crisis of will and a reading from Romans. Book IX describes baptism and the later journey with Monica. The work is a reflective narrative addressed to God, not a journal written at the time.','textual-witness',aug8,aug9),
  h('bishop','395/396 onwards','Bishop of Hippo','His later ministry involved preaching, disputes about grace and church unity and writing for communities in Roman Africa.','historical-context',augAud,augGrace),
  h('death','430','Death during the siege of Hippo','Later biographical tradition situates his final illness in the city under siege. The event is distinct from the earlier sack of Rome that informs the City of God.','later-testimony',augAud2,augCity)],
 [w('confessions','Confessions','God, with human readers','VIII.8–12 and IX','Augustine examines resistance to change, reading Scripture and the formation of desire; Book IX remembers Monica.','What is the difference between knowing a good course and being willing to take it?',aug8,aug9),
  w('grace','On Nature and Grace','Readers responding to Pelagius','Opening chapters and source argument','Augustine distinguishes the goodness of created nature from humanity’s need for healing grace. The work reflects a specific dispute rather than every later framework of grace.','How does he distinguish created nature from its condition?',augGrace),
  w('city','City of God','Readers after Rome’s sack','I, preface and opening chapters','He challenges accusations blaming Christianity for Roman disaster and distinguishes earthly political security from ultimate human hope.','Why does worldly disaster not settle his theological account of human destiny?',augCity)],
 [t('will','Will and healing','Confessions VIII shows a person struggling with a divided will; On Nature and Grace speaks of the need for divine help.','How do the two sources approach change from different perspectives?',aug8,augGrace),
  t('cities','Political order and ultimate hope','The City of God responds to historical upheaval, but its conceptual distinction of cities is not a map dividing Roman society into two geographical territories.','Why is political security not his ultimate good?',augCity)],
 [p('milan','Milan','Milan','conversion and baptism','The community associated with Ambrose and Augustine’s baptism.',aug9,augAud),p('ostia','Ostia','Ostia','remembered encounter','Confessions IX remembers a conversation with Monica, not a precisely mapped room.',aug9),p('hippo','Hippo Regius','Hippo','episcopal community','The center of his later ministry and place of final illness.',augAud2)],
 [b('conversion',['Rom.13.13','Rom.13.14'],'explicit-allusion','Confessions VIII.12 identifies the passage read at the turning point.',aug8),b('grace',['Eph.2.8','Eph.2.9'],'editorial-comparison','Read the scriptural account of grace alongside On Nature and Grace.',augGrace)],
 [r('rome','Western Roman crisis','The City of God responds to the 410 sack of Rome. The siege of Hippo, where Augustine died, is a later distinct event.',augCity,augAud2)],
 [r('legacy','Reception','Later Catholic theology draws extensively on Augustine; his writings retain their distinct contexts and should not be reduced to a single slogan about grace.',augAud,augGrace)])

const ephesus=ancient('council-ephesus','Ephesus · surviving letters and proceedings','3810')
const chal=ancient('council-chalcedon','Chalcedon · definition and proceedings','3811')
const cyrAud=audience('cyr-aud','Cyril of Alexandria','20071003')
const cccChrist=modern('ccc-christ','Catechism §§464–469 · True God and true man','https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_two/artcile_3/paragraph_1.html')
profile('cyril-alexandria','Cyril’s exchange with Nestorius and the Council of Ephesus made the identity of the one born of Mary central to fifth-century Christology. His own statements, rival arguments and later doctrinal reception deserve separate reading.',
 [h('bishop','412','Bishop of Alexandria','Cyril succeeded his uncle Theophilus. His ministry combined scriptural interpretation and ecclesial politics within a diverse city.','historical-context',cyrAud),
  h('letters','429–430','Exchange with Nestorius','The preserved letters address how to speak of the unity of the incarnate Word, the title Theotokos and Christ’s suffering.','textual-witness',ephesus),
  h('council','431','Council of Ephesus','Rival assemblies formed during a disputed opening and Cyril’s second letter was received as consistent with Nicaea. The surviving proceedings are not a neutral audio record.','historical-context',ephesus),
  h('reunion','433','Formula of reunion','Cyril and John of Antioch agreed on a formula of reunion after the council. Continued reception and later disagreements show that 431 did not eliminate the controversy.','historical-context',cyrAud),
  h('legacy','444 and 451','Death and reception','Cyril died before Chalcedon, which later read his letters in its account of Christ.','historical-context',cyrAud,chal)],
 [w('second','Second Letter to Nestorius','Nestorius, bishop of Constantinople','Ephesus, first session','Cyril explains how the eternal Word personally assumes human existence without changing divinity into flesh.','Why does the identity of the person matter in his argument?',ephesus),
  w('third','Third Letter and Twelve Anathemas','Nestorius and the churches','Attached propositions','The propositions test language concerning Christ’s unity and Mary’s title. Their place in the proceedings and reception must be studied separately from the second letter.','What claims about division of the acting subject are ruled out?',ephesus),
  w('council','Ephesus proceedings','Council participants and later readers','First session and judgment','The surviving letters and decisions reveal the complicated institutional dispute. This is a documentary collection including multiple authors, not Cyril’s single authored book.','How can a theological judgment and a procedural controversy be studied separately?',ephesus)],
 [t('person','One subject of the incarnation','Cyril argues that the incarnate Word is the one subject of divine and human actions. Language about suffering needs this distinction without attributing change to divinity.','How does his account preserve both the incarnation and divine identity?',ephesus),
  t('mary','Theotokos and Christ','The title identifies the one born of Mary, not the origin of divinity. The later Catechism summarizes Catholic reception with terminology that developed across councils.','Why is the debate about Christ as much as Mary?',ephesus,cccChrist)],
 [p('alexandria','Alexandria','Alexandria','episcopal community','His see and center of interpretation.',cyrAud),p('ephesus','Ephesus','Ephesus','council','The city where the disputed 431 proceedings occurred.',ephesus)],
 [b('mother',['Luke.1.43','Gal.4.4'],'editorial-comparison','Read the identity of the Lord and the one sent and born alongside Cyril’s argument.',ephesus),b('flesh',['John.1.14'],'editorial-comparison','Compare the Gospel statement about the Word and flesh with the second letter.',ephesus)],
 [r('court','Imperial intervention','Theodosius II summoned bishops and officials intervened during the rival proceedings. The documentary record and Cyril’s role should not be collapsed into a simple two-party story.',ephesus,cyrAud)],
 [r('reception','Later reception','Chalcedon’s definition read earlier Cyril texts alongside other authorities; it is a later stage, not a document he wrote or personally approved.',chal,cyrAud)])

const maxLove=src('max-love','Maximus · Chapters on Charity (selections)','https://www.crossroadsinitiative.com/media/articles/charity-st-maximus-the-confessor/','primary-text')
const maxOp=study('max-op6','Maximus · Opusculum 6, Cambridge edition','https://www.cambridge.org/core/books/abs/cambridge-edition-of-early-christian-writings/maximus-the-confessor-opusculum-6/634782B0AF167BA1613D86377ACA8016')
const maxAud=audience('max-aud','Maximus the Confessor','20080625')
const maxHist=study('max-historical','Oxford Handbook of Maximus the Confessor · Historical setting (2015)','https://academic.oup.com/edited-volume/38661')
const c3=ancient('council-constantinople3','Constantinople III · definition','3813')
profile('maximus','Maximus joins ascetic reflection on love and prayer with defense of Christ’s complete human nature. His theological dispute over the wills of Christ also involved changing imperial policies.',
 [h('early','c. 580, approximate birth','Early monastic setting','The biography of Maximus has differing traditions about his origins; he later lived and wrote as a monk. The precise birth location should not be asserted as certain.','disputed',maxAud,maxHist),
  h('debate','645','Disputation with Pyrrhus','The controversy concerned the activity and wills of Christ. The public debate in Roman North Africa was part of a larger conflict.','historical-context',maxAud),
  h('rome','649','Lateran synod','Maximus was active in the theological defense of two wills associated with the Roman synod. This local synod precedes the later ecumenical council.','historical-context',maxAud,maxHist,c3),
  h('death','662','Exile and death','His resistance to imperial theological policy led to trials and exile. He died outside Constantinople; the exact details are preserved through later accounts.','later-testimony',maxAud)],
 [w('charity','Chapters on Charity','Monastic and Christian readers','First century of sayings, selected passages','Maximus considers love, passions and human relationships. The linked selection is not a complete edition of his ascetic writings.','How does his account of love become practical in a difficult relationship?',maxLove),
  w('gethsemane','Opusculum 6','Readers of the theological dispute','On prayer in Gethsemane','The work studies Jesus’s human willing in the prayer before his arrest. The cited publication is a scholarly edition/summary; full reading may require access.','What would a real human act of obedience require?',maxOp)],
 [t('wills','Christ’s human and divine will','The defense of complete humanity includes the capacity to will as human. The distinction does not divide Christ into two persons. The later conciliar definition articulates reception.','How can obedience be real without opposition between two persons?',maxOp,c3),
  t('love','Prayer and practical love','The ascetic chapters connect prayer with the purification of thoughts and relationships. This gives a complementary entry into his thought, separate from a conciliar controversy.','What does loving a difficult person reveal about interior discipline?',maxLove)],
 [p('rome','Rome','Rome','synod context','His association with resistance and the Lateran synod; not a mapped itinerary.',maxAud),p('constantinople','Constantinople','Constantinople','imperial and later council context','The controversy and later ecumenical council belong here; he did not attend the council after his death.',maxAud,c3)],
 [b('garden',['Luke.22.42','Matt.26.39'],'editorial-comparison','Read the garden petitions before considering Opusculum 6.',maxOp),b('love',['1John.4.20'],'editorial-comparison','Compare love of God and neighbor with the Chapters on Charity.',maxLove)],
 [r('constans','Imperial policy','Constans II’s Typos attempted to suppress the dispute. Maximus resisted and faced legal consequences; this is not proof that every participant understood the policy alike.',maxAud)],
 [r('council','Council after his death','Constantinople III in 680–681 affirms the two natural wills and operations. Its text is a later doctrinal development, not Maximus’s own work.',c3,maxAud)])

const jdImg=src('jd-images','John of Damascus · On Holy Images (historical translation)','https://www.gutenberg.org/files/49917/49917-h/49917-h.htm','primary-text')
const jdFaith=ancient('jd-faith','John of Damascus · Exposition of the Orthodox Faith IV.16','33044')
const jdAud=audience('jd-aud','John Damascene','20090506')
const n2=ancient('council-nicaea2','Nicaea II · surviving acts and definition','3819')
profile('john-damascus','John of Damascus wrote in a Christian community outside the direct jurisdiction of the eastern Roman emperor. His defense of images and synthesis of doctrine connect the Incarnation with the meaning of visible material objects.',
 [h('damascus','c. 675, approximate','Family and Damascus','Later biographies associate his family with administration under Muslim rule. Precise details of his early career are not independently settled.','later-testimony',jdAud),
  h('monk','Early eighth century','Monastic life near Jerusalem','Tradition places his monastic life at Mar Saba. The writings are firmer evidence for his intellectual and religious concerns than a full chronology of his movements.','later-testimony',jdAud),
  h('images','Eighth-century controversy','Defense of images','John defends the distinction between veneration and worship. His arguments come from the icon controversy, where the political frontier influenced the conditions of debate.','textual-witness',jdImg,jdFaith),
  h('reception','787, after his death','Nicaea II','The council later vindicated the defense of sacred images. John’s theological argument and the conciliar definition are different documents.','later-testimony',n2,jdAud)],
 [w('images','On Holy Images','Christian readers amid icon controversy','First discourse','John answers objections to visual images by emphasizing that the Word became visible in human flesh, distinguishing honor from divine worship.','How does his position depend on the Incarnation?',jdImg),
  w('faith','Exposition of the Orthodox Faith','Christian readers seeking a systematic account','IV.16, on images','John considers the object represented and the honor shown to it. The structured theological account is broader than a single defense of particular objects.','Why is an image not identical with the person represented?',jdFaith)],
 [t('incarnation','The visible and invisible','The Incarnation grounds John’s defense of representation. It does not mean divine nature in itself can be represented or captured by a material object.','What exactly became visible according to the argument?',jdImg),
  t('honor','Veneration and worship','He distinguishes honor toward a represented person from worship due to God. Nicaea II later makes its own teaching distinction.','How does the distinction answer the objection about idols?',jdFaith,n2)],
 [p('damascus','Damascus','Damascus','early context','City associated with his family and early life, under Umayyad rule.',jdAud),p('mar-saba','Mar Saba near Jerusalem',null,'later tradition','The traditional monastic association, not an exact documented itinerary.',jdAud),p('nicaea','Nicaea','Nicaea','later reception','The council occurred after John’s death.',n2)],
 [b('command',['Exod.20.4','John.1.14'],'editorial-comparison','Read the command against idols and incarnation language in their contexts before comparing John’s defense.',jdImg),b('image',['Col.1.15'],'editorial-comparison','Compare Paul’s description of Christ with John’s account of visible representation.',jdFaith)],
 [r('frontier','Distinct political settings','Damascus belonged to the Umayyad caliphate; the imperial controversy over icons centered on the eastern Roman Empire. John’s location outside that empire mattered to his circumstances.',jdAud)],
 [r('council','Later Catholic reception','Nicaea II’s distinction between veneration and worship belongs to its own 787 conciliar context; John is a preceding theologian rather than a council delegate.',n2,jdAud)])

// Stable cross-layer keys for a separate verified historic-text anthology.
// They do not assert that a document is bundled; the UI must resolve an exact ID.
for(const item of profiles.ignatius.writings){
  item.documentKey='father-ignatius-epistle-'+item.id.slice('ignatius-work-'.length)
}
export const fatherStudies=profiles
export const fatherStudySources=sources
