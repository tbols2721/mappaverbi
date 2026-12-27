// Roman biographies and council records in the reading list are witnesses, distinct from papal letters.
const essay = (name,id) => ['Catholic Encyclopedia · '+name,'https://www.newadvent.org/cathen/'+id+'.htm']
const sixth = ['Constantinople III · Acts and definition','https://www.newadvent.org/fathers/3813.htm']
const trullo = ['Council in Trullo · Canons','https://www.newadvent.org/fathers/3814.htm']
const nicaea = ['Nicaea II · Acts and definition','https://www.newadvent.org/fathers/3819.htm']
const images = essay('Iconoclasm','07620a')
const register = ['Cambridge · Register of papal letters','https://kemble.robinson.cam.ac.uk/papal-letters/']
const lives = 'https://onlinebooks.library.upenn.edu/webbin/book/lookupid?key=olbp61596'
const witness = (name,guide) => ['Liber Pontificalis · Life of '+name,lives,'Roman biography in volume I. '+guide]
const franks = 'https://www.dmgh.de/mgh_epp_3/index.htm'
const councils = 'https://www.dmgh.de/mgh_conc_2_1/index.htm'
const mission = 'https://sourcebooks.web.fordham.edu/basis/boniface-letters.asp'
const letters = (name,years) => 'https://www.documentacatholicaomnia.eu/01p/'+years+'%2C_SS_'+name+'%2C_Epistolae%2C_MLT.pdf'

export default [
  {
    id:'pope-75', number:75, name:'Eugene I', dates:'654–657', place:'Rome',
    bio:'Rome elected Eugene while his predecessor Martin I was still alive in exile. Martin died in 655. The sources leave the circumstances of this unusual succession unclear.',
    debate:'Peter, patriarch of Constantinople, sent a letter that left open whether Christ had both a divine and a human will. When it was read at St Mary Major, the clergy and people pressed Eugene to reject it.',
    council:'The Lateran synod of 649 had already rejected the teaching of one will in Christ. Constantinople III would affirm both wills in 681. Read the prayer in Gethsemane in light of Christ’s free human obedience.',
    empire:'Officials of Constans II had removed Martin from Rome. When Eugene sent his own profession of faith to the emperor, the question of communion with the patriarch still carried the risk of imperial reprisals.',
    refs:['Luke.22.42','Heb.5.8','Phil.2.8'],
    works:[witness('Eugene I','Compare the account of the public reading at St Mary Major with the later council’s precise language about Christ’s wills.')],
    sources:[essay('Eugene I','05598a'),sixth]
  },
  {
    id:'pope-76', number:76, name:'Vitalian', dates:'657–672', place:'Rome',
    bio:'Vitalian chose Theodore, a Greek monk from Tarsus, as archbishop of Canterbury. Theodore and his companion Hadrian helped train a generation of scholars in England.',
    debate:'Vitalian reopened contact with Patriarch Peter while the two churches still lacked a common public statement about Christ’s human and divine wills. An exchange of letters could restore communication before it resolved the dispute.',
    council:'Vitalian’s name returned to the lists of bishops commemorated in worship at Constantinople when the council met in 680–681. That question mattered because naming a bishop in the liturgy signaled communion with him.',
    empire:'Constans II visited Rome in 663 and worshipped with Vitalian at its basilicas. Three years later the emperor granted Ravenna independence from Roman jurisdiction, which Vitalian contested.',
    refs:['Eph.4.3','2Tim.2.2','Matt.28.19'],
    works:[['Letter to King Oswiu · Bede, Book III.29','https://www.uecf.net/books/ecclesiastical-history-bede/chapter5.html','Bede preserves this papal letter on the death of Wighard and the search for a bishop to lead the English church.']],
    sources:[essay('Vitalian','15484b'),register]
  },
  {
    id:'pope-77', number:77, name:'Adeodatus II', dates:'672–676', place:'Rome',
    bio:'Adeodatus came from the monastery of St Erasmus on Rome’s Caelian Hill. The few records associated with him include privileges for religious communities in Canterbury and Tours.',
    debate:'His biographical tradition places him among the opponents of Monothelitism, the teaching that Christ has only one will. Little survives to show how he argued the case.',
    council:'His work on monastic discipline belongs to the interval between the Lateran synod of 649 and Constantinople III. His successor Donus would be the addressee of a new imperial initiative for a settlement.',
    empire:'Constantine IV ruled from Constantinople. Rome still belonged to the Eastern Roman Empire, while the communities that sought the pope’s support included monasteries beyond its borders in Frankish Gaul and Anglo-Saxon England.',
    refs:['Acts.2.42','Acts.4.32','Heb.10.7'],
    works:[['Privilege attributed to Adeodatus · Canterbury, 673',register[1],'Find the entry for Abbot Adrian dated 23 December 673. This catalogue gives the manuscript tradition and edition reference BCS 31.']],
    sources:[essay('Adeodatus II','01142a'),sixth]
  },
  {
    id:'pope-78', number:78, name:'Donus', dates:'676–678', place:'Rome',
    bio:'The Roman biography credits Donus with paving the courtyard in front of Old St Peter’s in white marble. During his short pontificate Archbishop Reparatus of Ravenna renewed relations with Rome.',
    debate:'The same biography reports that Donus dispersed a community of Syrian monks accused of Nestorianism. The accusation concerned the unity of Christ’s person. The monks’ own explanation does not appear in this account.',
    council:'Constantine IV addressed an invitation to Donus to arrange talks on Christ’s wills. It was Agatho, his successor, who sent representatives to what became the Third Council of Constantinople.',
    empire:'Ravenna was the seat of the imperial governor in Italy. Its archbishop’s recent claim to independence from Rome had enjoyed imperial support, so reconciliation touched civil and ecclesiastical loyalties.',
    refs:['John.1.14','Col.2.9','1Cor.1.10'],
    works:[['Agatho’s letter to the emperors · Constantinople III',sixth[1],'Agatho names Donus in his account of the imperial invitation. This is the testimony of the next pope.'],witness('Donus','Look for the report about the Syrian monastery and the work on St Peter’s.')],
    sources:[essay('Donus','05133a'),essay('Constantinople III','04310a')]
  },
  {
    id:'pope-80', number:80, name:'Leo II', dates:'681 or 682 – 683', place:'Rome',
    bio:'Leo was a Sicilian chosen after Agatho died in 681. A long delay before his consecration in 682 explains the two dates given for the start of his pontificate.',
    debate:'Leo accepted the council’s censure of Pope Honorius I. In explaining the judgment to Spain, he singled out Honorius’s failure to stop error from spreading. Compare that explanation with the wording used by the council itself.',
    council:'Leo confirmed Constantinople III, which taught that the one Christ acts and wills according to each of his two natures. His human will freely follows the divine will.',
    empire:'Constantine IV had convened the bishops and then sought Roman confirmation of their judgment. The long wait for imperial approval of Leo’s own election illustrates how closely the two administrations were connected.',
    refs:['John.6.38','Luke.22.42','Heb.4.15'],
    works:[['Letters of Leo II · Latin collection',letters('Leo_II','0682-0683'),'Read the letters to Emperor Constantine and the Spanish bishops side by side. Notice how Leo explains the responsibility of a bishop for the faith he has received.']],
    sources:[essay('Leo II','09157a'),sixth]
  },
  {
    id:'pope-81', number:81, name:'Benedict II', dates:'684–685', place:'Rome',
    bio:'Benedict trained in Rome’s school of singers. His biographer recalls his knowledge of Scripture and his generosity to people in need. Nearly a year passed between Leo’s death and Benedict’s consecration.',
    debate:'Benedict tried to persuade Macarius, the deposed patriarch of Antioch, to accept the teaching on Christ’s two wills. Macarius had defended a single will at the council.',
    council:'Benedict sought formal acceptance of Constantinople III from the bishops of Spain. The time it took to collect their replies shows how a decision reached in the East came to be received in the West.',
    empire:'Constantine IV issued a decree to shorten vacancies in Rome. Historians differ on whether he waived imperial confirmation altogether or allowed the governor in Italy to give it locally.',
    refs:['2Tim.2.25','Luke.22.42','Col.3.16'],
    works:[['Letters attributed to Benedict II · Latin edition',letters('Benedictus_II','0684-0685'),'Read the note below the two letters. The editor disputes both attributions and points out that the letter to King Ervig also appears under Leo II’s name.']],
    sources:[essay('Benedict II','02427d'),sixth]
  },
  {
    id:'pope-82', number:82, name:'John V', dates:'685–686', place:'Rome',
    bio:'John was a Syrian deacon who represented Rome at Constantinople before becoming pope. He brought the official record of the council back to Rome in 682.',
    debate:'As pope, John disputed the right of the archbishop of Cagliari to consecrate another bishop on Sardinia. The issue was the extent of a metropolitan bishop’s authority on the island.',
    council:'At Constantinople III, John served in Agatho’s delegation during the examination of Monothelitism. The pope’s letter lists several men called John. His rank as deacon identifies the future pope.',
    empire:'Constantine IV reduced the taxes on papal estates in Sicily and Calabria. This relief connected the practical support of the Roman Church to the fiscal policy of the eastern court.',
    refs:['Acts.15.22','Acts.15.30','Titus.1.5'],
    works:[['Agatho’s list of envoys · Constantinople III',sixth[1],'Find John the deacon among the priests and bishops sent from Rome. The letter documents his commission before his election.']],
    sources:[essay('John V','08422c'),essay('Constantinople III','04310a')]
  },
  {
    id:'pope-83', number:83, name:'Conon', dates:'686–687', place:'Rome',
    bio:'Conon was educated in Sicily and ordained in Rome. When clergy and soldiers supported rival candidates, they agreed on this elderly priest. He died after less than a year in office.',
    debate:'The concern in his surviving story is how to safeguard the judgment against Monothelitism. If competing copies circulated, the bishops needed a trustworthy record of what they had signed.',
    council:'Justinian II informed Conon that he had secured the acts of Constantinople III and would uphold them. This was an assurance about an existing council. The Council in Trullo came five years later.',
    empire:'The governor at Ravenna received notice of Conon’s election. Justinian also remitted dues on several papal estates, a reminder of how much authority the imperial treasury still exercised in Italy.',
    refs:['Acts.15.23','Acts.16.4','2Tim.1.14'],
    works:[witness('Conon','Read the account of the rival candidates and the election. The assurance about the council came from Justinian to Conon.')],
    sources:[essay('Conon','04258a'),sixth]
  },
  {
    id:'pope-84', number:84, name:'Sergius I', dates:'687–701', place:'Rome',
    bio:'Sergius received the West Saxon king Cædwalla for baptism in Rome in 689 and gave him the name Peter. Later he consecrated Willibrord to preach among the Frisians.',
    debate:'The dispute with Constantinople concerned Church discipline. One point of difference was whether married men ordained priests or deacons could continue normal married life. The Eastern churches defended that practice.',
    council:'Sergius refused to sign the canons of the Council in Trullo of 692 as a body. Read canon 13 on clergy and marriage beside canon 55 on the Roman custom of fasting on Saturdays in Lent.',
    empire:'Justinian II sent an officer to take Sergius east. Troops from Italy rallied to defend the pope, and the officer had to seek safety with the very man he had come to arrest.',
    refs:['1Tim.3.2','1Cor.7.7','Matt.28.19'],
    works:[['Bede · Ecclesiastical History V.7 and V.11','https://www.uecf.net/books/ecclesiastical-history-bede/chapter7.html','Bede recounts how a king and a missionary each came to Rome to meet Sergius. Read both accounts for a view from England.']],
    sources:[essay('Sergius I','13728b'),trullo]
  },
  {
    id:'pope-85', number:85, name:'John VI', dates:'701–705', place:'Rome',
    bio:'John was Greek by birth. When Duke Gisulf of Benevento invaded Roman territory, John sent priests to ransom captives and persuade the Lombard duke to withdraw.',
    debate:'Wilfrid of York asked Rome to review his removal from office. His appeal raised a question of jurisdiction. How should the bishops in England act on earlier judgments from Rome?',
    council:'In 704 John heard Wilfrid and his opponents in a Roman assembly of bishops. The letters that Wilfrid carried home opened the way to a settlement in England.',
    empire:'The arrival of Theophylact, the emperor’s governor of Italy, drew armed men to Rome. They feared another move against the pope. John sent priests to calm them and protect the governor.',
    refs:['Matt.5.9','Matt.25.36','Acts.15.6'],
    works:[['Bede · The appeal of Wilfrid, Book V.19','https://www.uecf.net/books/ecclesiastical-history-bede/chapter7.html','Bede describes the hearing before John and explains how records from a much earlier Roman synod affected the case.']],
    sources:[essay('John VI','08423a'),['Duchesne · Roman papal biographies, volume I',lives]]
  },
  {
    id:'pope-86', number:86, name:'John VII', dates:'705–707', place:'Rome',
    bio:'John’s father worked on the imperial palace on the Palatine Hill. As pope, John built a residence nearby and furnished Santa Maria Antiqua with frescoes and a raised platform for the reading of Scripture.',
    debate:'The inscriptions on that platform express John’s devotion to Mary. These works document Marian devotion in Rome before the imperial dispute over sacred images broke out.',
    council:'Justinian II asked John to identify the canons of Trullo that Rome could accept. His biographer says John sent the text back unchanged. The account leaves his opinion on individual canons uncertain.',
    empire:'Justinian II regained the throne in 705 and reopened the question of the canons. In Italy, the Lombard king Aripert II returned lands in the Cottian Alps to the Roman Church.',
    refs:['Luke.1.43','Luke.1.48','John.1.14'],
    works:[witness('John VII','Compare the report about the papal building projects with the author’s assessment of John’s handling of the imperial request.')],
    sources:[essay('John VII','08423b'),trullo]
  },
  {
    id:'pope-87', number:87, name:'Sisinnius', dates:'708', place:'Rome',
    bio:'Sisinnius came from Syria. Severe gout limited his movements. In about three weeks as bishop of Rome he consecrated a bishop for Corsica and ordered lime prepared for work on the city walls.',
    debate:'His brief biography records no doctrinal dispute of his own. It gives an unusually concrete picture of the care of a city falling to its bishop.',
    council:'The question of the canons of Trullo remained open between John VII’s reply and Constantine’s journey east. No decision by Sisinnius on them is recorded.',
    empire:'Justinian II was again emperor. Rome still formed part of the empire, but the order for building supplies shows the pope taking direct responsibility for its defenses.',
    refs:['Neh.2.17','Titus.1.5'],
    works:[witness('Sisinnius','The brief entry distinguishes an order to prepare materials from the completion of the repairs. No personal writing is known.')],
    sources:[essay('Sisinnius','14028a'),essay('Constantine','04294b')]
  },
  {
    id:'pope-88', number:88, name:'Constantine', dates:'708–715', place:'Rome',
    bio:'A Syrian by birth, Constantine sailed east with a party of bishops and clergy. In 711 he met Justinian II at Nicomedia and gave him Communion. The future Gregory II traveled with him as a deacon.',
    debate:'The next emperor, Philippicus, promoted the teaching that Christ has only one will. Constantine called a Roman synod that rejected the emperor’s position.',
    council:'The meeting with Justinian concerned the canons of Trullo. Its precise terms remain unknown. Under Philippicus, Rome displayed images of the first six ecumenical councils at St Peter’s in defense of Constantinople III.',
    empire:'Justinian was overthrown soon after Constantine returned to Rome in 711. Romans resisted his successor by refusing to put Philippicus’s name on official documents and coins.',
    refs:['Acts.5.29','Luke.22.42','Heb.10.7'],
    works:[witness('Constantine','Follow the journey from Italy to the imperial court. The description of the welcome is much fuller than the account of the negotiations.'),['Canons 13 and 36 · Trullo',trullo[1],'These rules on the clergy and the rank of sees predate the visit. They illustrate the issues at stake.']],
    sources:[essay('Constantine','04294b'),sixth]
  },
  {
    id:'pope-89', number:89, name:'Gregory II', dates:'715–731', place:'Rome',
    bio:'Gregory had cared for the papal library and served as a deacon on Constantine’s mission to the East. He commissioned Boniface to preach in 719 and consecrated him bishop in 722.',
    debate:'Gregory resisted the suppression of sacred images under Leo III. Historians dispute the authenticity of two celebrated letters to Leo, so their dramatic exchanges require caution.',
    council:'As a deacon, Gregory helped discuss the Council in Trullo with Justinian II. As pope he faced the first phase of the image controversy, decades before Nicaea II distinguished veneration from divine worship.',
    empire:'Heavy imperial taxation provoked opposition in Italy. Gregory also had to negotiate with the Lombard king Liutprand, who handed over the fortress of Sutri in 728.',
    refs:['Matt.28.19','Acts.13.3','Col.1.15'],
    works:[['Letters 6, 9 and 14 · Gregory II and Boniface',mission,'Read the introductions Gregory gave the missionary, then turn to his replies to practical questions from the mission.']],
    sources:[essay('Gregory II','06787a'),images]
  },
  {
    id:'pope-90', number:90, name:'Gregory III', dates:'731–741', place:'Rome',
    bio:'Gregory, the son of a Syrian father, was acclaimed during his predecessor’s funeral procession. He built an oratory in St Peter’s to commemorate the saints and supported Boniface’s work in Bavaria.',
    debate:'Gregory opposed the destruction of images of Christ and the saints. His care for the oratory and its prayers shows how images, relics and the Church’s liturgical memory belonged together in Rome.',
    council:'A Roman synod in 731 condemned the destruction and profanation of sacred images. Its decision preceded the empire’s iconoclast council at Hieria by more than twenty years.',
    empire:'Gregory’s envoys struggled to reach Leo III. When Lombard armies threatened Rome, Gregory appealed to Charles Martel for help. The earliest letters in the Codex Carolinus preserve this turn toward the Franks.',
    refs:['John.1.14','Heb.12.1','2Thess.2.15'],
    works:[['Letter 24 · The Church in Bavaria, 739',mission,'Gregory replies to Boniface about dividing the territory among bishops and meeting together in synod.'],['Appeals to Charles Martel · Codex Carolinus',franks,'Open section VIII, page 469. The first two letters in this Latin collection ask the Frankish leader to intervene in Italy.']],
    sources:[essay('Gregory III','06789a'),images]
  },
  {
    id:'pope-91', number:91, name:'Zachary', dates:'741–752', place:'Rome',
    bio:'Zachary came from a Greek family in Calabria. He translated the Dialogues of Gregory the Great into Greek and negotiated directly with King Liutprand for the return of towns and captives.',
    debate:'A priest in Bavaria had mispronounced the Latin formula for baptism. Zachary opposed repeating the sacrament when the mistake came from ignorance of grammar and the priest had intended Christian baptism.',
    council:'Zachary held a Roman synod on Church discipline in 743. In 745 a second synod examined the teachings and conduct of Adalbert and Clement after complaints from Boniface.',
    empire:'His envoys arrived during a struggle for the throne between Constantine V and Artabasdus. In Italy the Lombards captured Ravenna in 751, ending the rule of the emperor’s governor there.',
    refs:['Eph.4.5','Matt.28.19','Acts.15.6'],
    works:[['Letter 31 · Baptism in Bavaria, 746',mission,'Read Zachary’s precise distinction between poor Latin and an intention to introduce another belief.'],['Roman synods of 743 and 745 · Latin records',councils,'Select the entries headed Conc. Romanum for those years to follow the proceedings.']],
    sources:[essay('Zachary','15743b'),essay('Stephen II','14288c')]
  },
  {
    id:'pope-92', number:92, name:'Stephen II', dates:'752–757', place:'Rome',
    bio:'Stephen crossed the Alps to ask the Frankish king Pepin for help against the Lombards. In 754 he anointed Pepin and his sons at Saint-Denis. Older histories sometimes call him Stephen III because they count a predecessor who died before consecration.',
    debate:'Who should receive the Italian cities recovered from the Lombards? Stephen claimed them on behalf of St Peter. The emperor still considered them imperial territory.',
    council:'In 754 Constantine V convened the bishops at Hieria to condemn sacred images. Rome had no representative there. Nicaea II later rejected Hieria’s claim to speak for the whole Church.',
    empire:'After Ravenna fell, Constantinople could offer little protection against Aistulf. Pepin’s campaigns of 754 and 756 placed former imperial territories under papal government and helped establish the Papal States.',
    refs:['Matt.16.18','Rom.13.7','1Pet.5.2'],
    works:[['Appeals to Pepin · Codex Carolinus',franks,'Open section VIII. In one appeal from the siege of Rome in 756, Stephen writes in the voice of the apostle Peter. Read it as a rhetorical appeal to defend the people of Rome.']],
    sources:[essay('Stephen II','14288c'),images]
  },
  {
    id:'pope-93', number:93, name:'Paul I', dates:'757–767', place:'Rome',
    bio:'Paul succeeded his brother Stephen II. He established a monastery in the family home and moved the remains of martyrs from damaged cemeteries outside Rome to churches inside the walls.',
    debate:'Paul sent envoys to Constantine V to defend the veneration of sacred images. His letters to Pepin show that the pope also feared an agreement between Constantinople and the Lombard king Desiderius.',
    council:'A Roman synod in 761 concerned Paul’s foundation at San Silvestro. The Frankish synod at Gentilly in 767 took up the veneration of images and teaching about the Trinity.',
    empire:'The emperors had lost Ravenna but retained territory in southern Italy. Officials of Constantine V negotiated with both the Lombards and the Franks as Paul tried to secure towns promised to Rome.',
    refs:['Heb.12.1','Rev.6.9','John.1.14'],
    works:[['Paul’s correspondence with Pepin · Codex Carolinus',franks,'In section VIII, find the letters of Paulus to Pippinus. Compare the family language of baptismal sponsorship with the requests for military help.'],['Roman synod of 761 · Latin text',councils,'Choose Conc. Romanum a. 761 for the written record of the monastic foundation.']],
    sources:[essay('Paul I','11577a'),images]
  },
  {
    id:'pope-94', number:94, name:'Stephen III', dates:'768–772', place:'Rome',
    bio:'Stephen, a Sicilian monk and priest, became pope after rival factions installed Constantine and then Philip. Violence against the defeated party marked the transition. Some older sources number him Stephen IV.',
    debate:'The contested election raised the question of who could become bishop of Rome. A second dispute concerned whether Christians could honor an image of the incarnate Christ.',
    council:'The Lateran synod of 769 restricted eligibility to Rome’s cardinal priests and deacons and curtailed lay participation in elections. It also defended sacred images against the ruling of Hieria.',
    empire:'Constantine V still enforced imperial opposition to icons. In Italy, King Desiderius of the Lombards pressed his influence at Rome while Pepin’s sons Charles and Carloman divided the Frankish kingdom.',
    refs:['1Tim.3.6','Acts.1.23','Col.1.15'],
    works:[['Lateran synod of 769 · Surviving records',councils,'Select Conc. Romanum a. 769, page 74. Read the surviving material as a record of a council convened by Stephen.'],['Letters to the Frankish court · Codex Carolinus',franks,'In section VIII, locate Stephen’s appeal to Charles and Carloman against a marriage alliance with the Lombard royal house.']],
    sources:[essay('Stephen III','14289a'),images]
  },
  {
    id:'pope-95', number:95, name:'Adrian I', dates:'772–795', place:'Rome',
    bio:'Adrian, also called Hadrian, was a Roman who had served under Paul I and Stephen III. He asked Charlemagne for help when Desiderius threatened Rome. Charlemagne took Pavia and assumed the Lombard crown in 774.',
    debate:'Could Christians honor an icon without worshipping a created thing? Adrian defended the practice on the ground that the Son truly became visible in human flesh. The honor given to the image passes to the person it depicts. Worship belongs to God alone.',
    council:'Adrian sent two representatives to the Second Council of Nicaea in 787. His letters were read in the second session. Compare them with the final definition, which includes images of Christ, Mary, the angels and the saints.',
    empire:'Empress Irene governed for her young son Constantine VI. Soldiers disrupted the first attempt to hold the council in Constantinople in 786. The bishops reconvened the next year at Nicaea under imperial protection.',
    refs:['Exod.20.4','Exod.25.18','John.1.14','Col.1.15'],
    works:[['Adrian to the imperial court · Nicaea II, session II',nicaea[1],'Find the extract from Pope Hadrian’s letter, then read the council’s definition. Mark the distinction between honoring a person through an image and the worship owed to God.'],['Adrian and Charlemagne · Codex Carolinus',franks,'In section VIII, look for Hadrianus writing to Carolus. The correspondence traces Rome’s dealings with the king in Italy.']],
    sources:[essay('Adrian I','01155b'),images]
  }
]
