// Primary documents are distinguished from editorial collections and later testimony.
const essay=(name,id)=>['Catholic Encyclopedia · '+name,'https://www.newadvent.org/cathen/'+id+'.htm']
const text=id=>'https://www.newadvent.org/fathers/'+id+'.htm'
const archive=id=>'https://www.documentacatholicaomnia.eu/01p/'+id+'%2C_MLT.pdf'
const honorius=essay('Emperor Honorius','07460a')
const grace=essay('The Pelagian controversy','11604a')
const chalcedon=['Council of Chalcedon · Definition and proceedings',text('3811')]

export default [
  {
    id:'mark', number:34, name:'Mark', dates:'336', place:'Rome',
    bio:'Mark succeeded Sylvester in January and died in October of the same year. A Roman calendar records his burial in the cemetery of Balbina. A later biography associates him with two churches, including the predecessor of San Marco in Rome.',
    debate:'Arian teaching about the Son continued to divide Christians, but there is no secure record of Mark’s own intervention. A letter attributed to him and addressed to Athanasius is a later forgery.',
    council:'Constantine addressed the summons for a Roman hearing on the Donatist dispute in 313 to Miltiades and a man named Marcus. His identification with the future pope is possible but uncertain. Nicaea took place in 325, before Mark’s election.',
    empire:'Constantine had dedicated Constantinople in 330. As the emperor developed a new center of power in the East, his patronage also helped Christian communities establish public places of worship in Rome. He died the year after Mark.',
    refs:['John.1.1','John.1.3','1Thess.5.21'],
    works:[
      ['Chronography of 354 · Commemorations of Roman bishops','https://tertullian.org/fathers/chronography_of_354_11_depositions.htm','No authentic work by Mark survives. Look for the entry Marci, in Balbinae in this early Latin witness to his burial.'],
      ['Constantine’s letter in Eusebius · Church History X.5.18–20',text('250110'),'Read the names of the recipients. The emperor describes the Carthaginian dispute but gives Marcus no title.']
    ],
    sources:[essay('Mark','09674a'),essay('Constantine the Great','04295c')]
  },
  {
    id:'anastasius', number:39, name:'Anastasius I', dates:'399–401', place:'Rome',
    bio:'Anastasius heard a dispute that had traveled from the Greek-speaking East to Latin readers in Italy. Eusebius of Cremona brought him a Latin version of Origen’s On First Principles. A letter preserved with Jerome’s correspondence explains what Anastasius did next.',
    debate:'Rufinus had translated Origen’s treatise almost two centuries after its author lived. Anastasius condemned teachings he found unacceptable in the material presented to him. The controversy also concerned how faithfully translators preserved Origen’s original arguments.',
    council:'Theophilus of Alexandria condemned writings of Origen at a local council in 400. In his own letter to the bishop of Milan, Anastasius supported Theophilus. This exchange took place long before the later controversies over Origenism in the sixth century.',
    empire:'After Theodosius I died in 395, his sons ruled from separate courts. Honorius governed the West with the military support of Stilicho, while Arcadius ruled in Constantinople. Rivalry between the courts complicated their response to Alaric and his Gothic forces.',
    refs:['1Thess.5.21','2Tim.1.14','1John.4.1'],
    works:[
      ['Anastasius to Simplicianus of Milan · AD 400',text('3001095'),'Letter 95 in the collection of Jerome’s letters is by Anastasius. Notice how the pope describes the translation and the person who put it in his hands.'],
      ['Rufinus · Prefaces',text('2712'),'Compare the translator’s own explanation of his method with the concerns raised against his work.']
    ],
    sources:[essay('Anastasius I','01454c'),essay('Origen and Origenism','11306b'),honorius]
  },
  {
    id:'zosimus', number:41, name:'Zosimus', dates:'417–418', place:'Rome',
    bio:'Zosimus took office after Innocent I. During a short pontificate he dealt with the claims of the bishop of Arles in Gaul, the appeal of an African priest named Apiarius and the arguments over grace that divided Latin Christians.',
    debate:'Zosimus initially gave a favorable hearing to statements by Caelestius and Pelagius. African bishops pressed him to examine what those statements implied about original sin and the need for grace. In 418 his Tractoria condemned their teaching. Only fragments of that letter survive.',
    council:'The African council at Carthage in May 418 defended infant baptism for the remission of sins and taught that grace enables people to do good. Read the African decisions alongside the subsequent Roman judgment.',
    empire:'On 30 April 418 the western emperor Honorius issued an order from Ravenna directing the expulsion of Pelagians from Italian cities. The order shows imperial coercion operating alongside the bishops’ debate about doctrine.',
    refs:['Rom.5.12','John.15.5','Eph.2.8','Titus.3.5'],
    works:[
      ['Zosimus · Letters and decrees',archive('0417-0418%2C_SS_Zosimus%2C_Epistolae_Et_Decreta'),'Latin collection with editorial material. Distinguish individual letters from the fragments of the Tractoria.'],
      ['Augustine · On the Grace of Christ and Original Sin II.2',text('15062'),'Augustine quotes the statement Caelestius presented to Zosimus. Ask what is being claimed about infants and the sin of Adam.']
    ],
    sources:[essay('Zosimus','15764c'),grace,honorius]
  },
  {
    id:'boniface', number:42, name:'Boniface I', dates:'418–422', place:'Rome',
    bio:'Two groups of clergy elected different bishops after Zosimus died. One supported Eulalius, the other Boniface, an elderly Roman priest. The struggle over who would preside at Easter ended when the imperial government recognized Boniface in 419.',
    debate:'Boniface sent Augustine two letters that challenged the Church’s teaching on grace and criticized Augustine personally. Augustine dedicated his response to Boniface and explained how human freedom can coexist with the need for God’s help.',
    council:'In 419 the bishops at Carthage asked for verification of rules cited by Roman representatives in a dispute over appeals. The rules had been presented as Nicene but came from Sardica. The exchange shows why the origin of a council’s canons matters.',
    empire:'Honorius summoned bishops to Ravenna to consider the disputed election. Eulalius returned to Rome against imperial instructions, and soldiers removed him from the Lateran. In 420 Boniface asked the emperor to make provision for future contested elections.',
    refs:['1Cor.1.10','Phil.2.13','1Cor.15.10'],
    works:[
      ['Boniface I · Correspondence and decrees',archive('0418-0422%2C_SS_Bonifacius_I%2C_Epistolae_Et_Decreta'),'Latin dossier. The opening petition is from Roman priests supporting Boniface. Compare the senders and recipients before attributing a document to the pope.'],
      ['Augustine · Against Two Letters of the Pelagians I',text('15091'),'The opening address to Boniface explains how the two disputed letters reached Augustine.']
    ],
    sources:[essay('Boniface I','02658a'),grace,honorius]
  },
  {
    id:'sixtus-iii', number:44, name:'Sixtus III', dates:'432–440', place:'Rome',
    bio:'Sixtus, also called Xystus, had corresponded with Augustine before becoming bishop of Rome. His work on Roman basilicas included the church now known as Saint Mary Major. His election came just one year after the Council of Ephesus.',
    debate:'Sixtus supported the recognition of Mary as Mother of God because the child she bore is the divine Son made flesh. He also resisted the effort of Julian of Eclanum, a leading defender of Pelagian teaching, to return to communion.',
    council:'Sixtus accepted the acts of Ephesus and encouraged peace between Cyril of Alexandria and John of Antioch. Their agreement of 433 confessed one Christ, fully divine and fully human. The correspondence shows how reconciliation continued after the bishops left the council.',
    empire:'Theodosius II ruled in the East and Valentinian III in the West. In 439 the Vandals under Gaiseric took Carthage and made it their capital. The capture deprived the western government of control of a major North African port.',
    refs:['Luke.1.43','John.1.14','Gal.4.4'],
    works:[
      ['Sixtus III · Letters and decrees','https://web.documentacatholicaomnia.eu/01p/0432-0440%2C_SS_Sixtus_III%2C_Epistolae_Ed_Decreta%2C_MLT.pdf','This Latin collection uses the spelling Xystus. Follow the correspondence with the Eastern churches after Ephesus.'],
      ['Cyril to John of Antioch · AD 433','https://scholarly.romanletters.org/letters/cyril_alexandria/4/','Read the statement of faith in this exchange between the two bishops whose reconciliation Sixtus supported.']
    ],
    sources:[essay('Sixtus III','14032a'),['Council of Ephesus · Proceedings',text('3810')],essay('Vandals','15268b')]
  },
  {
    id:'hilarius', number:46, name:'Hilarius', dates:'461–468', place:'Rome',
    bio:'Before succeeding Leo the Great, Hilarius served as his representative at Ephesus in 449. He escaped the hostile assembly and reported to Rome. As pope he devoted particular attention to disputes between bishops in Gaul and Spain.',
    debate:'At Ephesus Hilarius opposed the condemnation of Flavian of Constantinople, who had challenged Eutyches over the humanity of Christ. Leo’s letter to Pulcheria gives a near-contemporary account of the danger faced by his deacon.',
    council:'Distinguish the contested assembly of 449 from the ecumenical Council of Ephesus in 431. As pope, Hilarius presided over a Roman synod in 465 that examined irregular ordinations in Spain and a disputed succession at Barcelona.',
    empire:'The West went without a recognized emperor for a prolonged interval after Libius Severus died in 465. In 467 the eastern emperor Leo I sent Anthemius to take up the western throne. This emperor Leo and Pope Leo the Great were different men.',
    refs:['John.1.14','Heb.2.17','1Tim.5.22'],
    works:[
      ['Hilarius · Letter to the bishops of Gaul','https://scholarly.romanletters.org/letters/pope_hilary/18/','In the Latin transcription, look for the call for annual councils and the role assigned to the bishop of Arles. The digital text contains transcription errors.'],
      ['Leo the Great · Letter 45 to Pulcheria',text('3604045'),'Leo names Hilary, his deacon, when explaining how news of the assembly of 449 reached Rome.']
    ],
    sources:[essay('Hilarius','07348b'),chalcedon,['De Imperatoribus Romanis · Anthemius','https://roman-emperors.sites.luc.edu/anthemiu.htm']]
  },
  {
    id:'simplicius', number:47, name:'Simplicius', dates:'468–483', place:'Rome',
    bio:'Simplicius came from Tivoli and governed the Roman church during the end of imperial rule in Italy. His letters follow events far beyond Rome, particularly the rival claims to the episcopal office in Alexandria and the intervention of the imperial court.',
    debate:'Simplicius resisted attempts by the emperor Basiliscus to set aside Chalcedon. Acacius of Constantinople initially helped him defend the council. Their cooperation later broke down over the recognition of Peter Mongus as bishop of Alexandria.',
    council:'Chalcedon had confessed one Christ in two natures in 451. In 482 Emperor Zeno issued a formula of union called the Henotikon to reconcile divided churches. Its treatment of Chalcedon left unresolved whether all sides accepted the council’s definition.',
    empire:'In 476 Odoacer deposed Romulus Augustulus in Ravenna. Many Roman offices continued to operate in Italy, and the eastern empire survived. The disputes reaching Simplicius from Constantinople show how much imperial power still shaped church affairs.',
    refs:['John.1.14','Phil.2.7','Heb.4.15'],
    works:[
      ['Simplicius · Letters',archive('0468-0483%2C_SS_Simplicius%2C_Epistolae'),'Latin collection. Compare the addresses to the emperor and to Acacius as the dispute over Chalcedon develops.'],
      ['Simplicius to Acacius · On Alexandria','https://scholarly.romanletters.org/letters/simplicius_pope/14/','This digital edition labels its English translation as AI-assisted. Check the Latin before quoting. Notice why Simplicius opposes a new assembly.']
    ],
    sources:[essay('Simplicius','14002a'),chalcedon,['World History Encyclopedia · Odoacer','https://www.worldhistory.org/timeline/Odoacer/']]
  },
  {
    id:'felix-iii', number:48, name:'Felix III', dates:'483–492', place:'Rome',
    bio:'Felix came from a Roman senatorial family. Soon after his election he sent representatives to Constantinople to challenge the recognition of Peter Mongus in Alexandria. The resulting break in communion between Rome and Constantinople outlasted Felix himself.',
    debate:'Emperor Zeno’s Henotikon sought agreement among Christians divided over Chalcedon. Felix regarded the acceptance of Peter Mongus by Acacius, bishop of Constantinople, as a breach of the faith defined at the council. The dispute joined doctrine to the question of who could share the Eucharist.',
    council:'A Roman synod in 484 excommunicated Acacius, beginning the Acacian schism. In 487 another synod addressed the return of Christians in North Africa who had undergone a second baptism under pressure during Vandal rule.',
    empire:'While Odoacer ruled Italy, Zeno encouraged the Ostrogothic king Theodoric to move against him. The invasion reached Italy in 489. Felix died before Theodoric secured Ravenna in 493.',
    refs:['Eph.4.5','1Cor.10.17','John.17.21'],
    works:[
      ['Felix III · Letters and decrees',archive('0483-0492%2C_SS_Felix_III%2C_Epistolae_Et_Decreta'),'Latin collection. Look for Acacius and the correspondence with the imperial court over communion with Alexandria.'],
      ['Roman synod under Felix to Emperor Zeno','https://scholarly.romanletters.org/letters/pope_felix_iii/15/','The bishops explain why they summoned Acacius. The digital edition labels the English translation as AI-assisted, so check it against the Latin before quoting.']
    ],
    sources:[essay('Felix III','06030b'),essay('Schism · Acacius','13529a'),essay('Theodoric the Great','14576a'),chalcedon]
  }
]
