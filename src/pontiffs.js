// Numbers and date ranges follow the Holy See's chronological list. Its earliest
// dates are traditional. Where no writing survives, the reading names its witness.
const text = id => 'https://www.newadvent.org/fathers/' + id + '.htm'
const essay = (name,id) => ['Catholic Encyclopedia · '+name,'https://www.newadvent.org/cathen/'+id+'.htm']
const audience = (name,date) => ['Benedict XVI · '+name,'https://www.vatican.va/content/benedict-xvi/en/audiences/'+date.slice(0,4)+'/documents/hf_ben-xvi_aud_'+date+'.html']
const met = (name,slug) => ['Metropolitan Museum · '+name,'https://www.metmuseum.org/essays/'+slug]
const flavian = met('The Flavian dynasty','the-flavian-dynasty-69-96')
const empire = met('The Roman Empire','the-roman-empire-27-b-c-393-a-d')
const severan = met('The Severan dynasty','the-severan-dynasty-193-235')
const italy = ['Metropolitan Museum · Italy, AD 1–500','https://www.metmuseum.org/toah/ht/05/eust/']
const byzantium = met('Byzantium','byzantium-ca-330-1453')
const succession = ['Irenaeus · Against Heresies III.3.3',text('0103303')]
const sixth = ['Constantinople III · Letters and definition',text('3813')]

export default [
  {
    id:'peter', number:1, name:'Peter', dates:'First century · died c. 64 or 67', place:'Rome',
    bio:'Simon was a Galilean fisherman. Jesus gave him the name Peter and entrusted him with the keys of the kingdom. After his three denials, the risen Christ called him to care for the flock. Catholics recognize Peter as the first pope and the bishop of Rome as his successor.',
    debate:'Could Gentiles join the Church without becoming Jews? Peter saw the Holy Spirit come upon the household of Cornelius before their baptism. When challenged in Jerusalem, he told the community what had happened. The dispute concerned admission to the Church and the reach of grace.',
    council:'At the meeting in Jerusalem around AD 49, Peter appealed to God’s gift of the Spirit. James proposed terms for the Gentile converts. Read Acts 15 through the joint decision of the apostles, elders and community.',
    empire:'Under Nero, a fire devastated Rome in AD 64. Tacitus later describes punishments inflicted on Christians. He does not name Peter. Early Christian testimony connects Peter with martyrdom, and later writers describe his crucifixion in Rome. The exact year is uncertain.',
    refs:['Matt.16.18','Matt.16.19','John.21.17','Acts.10.47','Acts.15.11','1Pet.5.2'],
    works:[
      ['First Letter of Peter · Chapter 5','https://bible.usccb.org/bible/1peter/5','Read the appeal to fellow elders alongside John 21. The Church receives two canonical letters under Peter’s name. Scholars debate their composition and authorship.'],
      ['Second Letter of Peter · Chapter 1','https://www.vatican.va/archive/ENG0839/_P127.HTM','Compare the testimony about the Transfiguration with Matthew 17. The USCCB introduction discusses the later date many scholars propose.'],
      ['First Clement · Chapter 5',text('1010'),'An early Roman account of Peter’s perseverance. Notice which details of his death it leaves unstated.']
    ],
    sources:[audience('Peter, the rock','20060607'),['USCCB · Introduction to 2 Peter','https://bible.usccb.org/bible/2peter/0'],['Eusebius · Church History III.1',text('250103')],['Tacitus · Annals 15.44','https://pages.uoregon.edu/sshoemak/321/texts/tacitus.htm']]
  },
  {
    id:'linus', number:2, name:'Linus', dates:'c. 68–79', place:'Rome',
    bio:'The Roman succession list preserved by Irenaeus places Linus after Peter and Paul. Irenaeus identifies him with the Linus named among those sending greetings to Timothy. The verse itself gives no office or biography. Even the exact dates of his ministry remain uncertain.',
    debate:'No surviving text establishes that Linus confronted a particular heresy. A century later, Irenaeus used the succession through Linus to challenge teachers who claimed access to secret apostolic instruction. That argument belongs to Irenaeus, who appeals to public memory.',
    council:'No council can securely be attributed to Linus. The evidence here consists of a personal greeting and later accounts of leadership in Rome.',
    empire:'Nero died in 68. Four men claimed the imperial throne in 69 before Vespasian established the Flavian dynasty. In 70 his son Titus led the capture of Jerusalem and the destruction of the Temple, a catastrophe for Jewish life throughout the empire.',
    refs:['2Tim.4.21','2Tim.2.2','Luke.21.6'],
    works:[
      [...succession,'No authenticated letter from Linus survives. Read how Irenaeus places him in a chain of teachers.'],
      ['Eusebius · Church History III.2–4',text('250103'),'Compare this later account with the greeting in 2 Timothy. The two writers are not independent eyewitnesses.']
    ],
    sources:[essay('Linus','09272b'),flavian,['USCCB · Luke 21 and notes','https://bible.usccb.org/bible/luke/21']]
  },
  {
    id:'anacletus', number:3, name:'Anacletus or Cletus', dates:'c. 80–92', place:'Rome',
    bio:'Irenaeus places Anacletus between Linus and Clement. Roman Christians also remembered him as Cletus. Some later lists counted the names separately. The Holy See’s list gives them a single entry. Little survives about his work among the Christians of Rome.',
    debate:'The main difficulty is identifying reliable testimony. Later writers attributed church regulations to early popes. No authenticated writing records Anacletus teaching on a specific doctrinal controversy. His place in the succession is better documented than the acts assigned to him.',
    council:'No securely attested synod survives from his ministry. Later decretals, letters presented as papal rulings, must be dated before they can be used as evidence.',
    empire:'Titus dedicated the Flavian Amphitheatre, now the Colosseum, in AD 80. Domitian succeeded him in 81. Their dynasty used monuments and public spectacles to proclaim stability in the capital where the Roman Christian community was still taking shape.',
    refs:['Titus.1.5','1Tim.3.1','1Thess.5.21'],
    works:[
      [...succession,'Look for the spelling Anacletus or Anencletus in different translations. The list supplies a name and sequence, without a portrait of his character.'],
      ['Eusebius · Church History V.6',text('250105'),'Eusebius quotes the succession list from Irenaeus. Trace the source of the quotation.']
    ],
    sources:[essay('Cletus','04054a'),essay('False Decretals','05773a'),flavian]
  },
  {
    id:'clement', number:4, name:'Clement I', dates:'c. 92–99', place:'Rome',
    bio:'The church in Rome wrote to Corinth when some Christians removed established presbyters from office. Early tradition associates the letter with Clement. The author speaks in the name of the Roman community and addresses the Corinthians as fellow believers responsible for restoring peace.',
    debate:'The dispute involved authority, envy and the removal of ministers. Clement uses examples from Israel, the apostles and the natural world to show how rivalry damages a community. His appeal asks those responsible to accept correction and put unity ahead of status.',
    council:'The surviving intervention is a letter between churches. Chapters 42–44 explain the appointment of ministers and the provision made for successors. No formal conciliar judgment appears in the text.',
    empire:'Clement’s traditional dates span the last years of Domitian, the reign of Nerva and the accession of Trajan in 98. The letter asks Christians to pray for rulers. Its opening reference to hardship does not identify a particular imperial action.',
    refs:['1Cor.1.10','1Cor.12.26','Titus.1.5','1Tim.2.2'],
    works:[
      ['First Clement · Chapters 42–44 and 54–57',text('1010'),'Read the argument for continuity in ministry. Then ask what sacrifice the author expects of a person whose influence is dividing the community.'],
      ['First Clement · Chapters 59–61',text('1010'),'The closing prayer moves from those in distress to those who exercise public authority.']
    ],
    sources:[audience('Clement of Rome','20070307'),succession,empire]
  },
  {
    id:'victor', number:14, name:'Victor I', dates:'186 or 189 – 197 or 201', place:'Rome',
    bio:'Victor tried to bring churches in different provinces to a common observance of Easter. His exchanges with Polycrates of Ephesus and Irenaeus of Lyon reveal how Christian leaders argued about apostolic customs across distances. The ancient sources disagree about the limits of his pontificate.',
    debate:'Some churches in Asia Minor kept the Paschal observance on the fourteenth day of Nisan regardless of weekday. Rome observed Sunday. Irenaeus urged Victor to preserve communion despite the difference. Separately, Victor rejected the teaching of Theodotus that Jesus was merely human and received divine power at baptism.',
    council:'Regional synods debated the Paschal date in the late second century. Victor gathered bishops in Rome. Eusebius preserves the Asian response and describes the objections to Victor’s attempt to exclude those churches from communion.',
    empire:'The court of Commodus could affect Christians as far away as the mines of Sardinia. The court figure Marcia helped secure releases for prisoners. After the assassination of Commodus in 192, civil war brought Septimius Severus to power.',
    refs:['1Cor.5.7','1Cor.15.4','Rom.14.5','John.1.1'],
    works:[
      ['The Easter correspondence · Eusebius V.23–25',text('250105'),'Read the excerpts from Polycrates and Irenaeus. Victor’s position is reported here through the historian and his correspondents.'],
      ['Theodotus · Eusebius V.28',text('250105'),'A later opponent of adoptionist teaching recalls Victor’s action against Theodotus. Distinguish this question about Christ from the Easter dispute.']
    ],
    sources:[essay('Victor I','15408a'),essay('Easter controversy','05228a'),severan]
  },
  {
    id:'callistus', number:16, name:'Callistus I', dates:'218–222', place:'Rome',
    bio:'A hostile account describes Callistus as a former slave who endured forced labor in Sardinia. After his release, Bishop Zephyrinus placed him in charge of a Christian cemetery in Rome. The catacombs associated with his name preserve the memory of that work.',
    debate:'Callistus faced disputes over forgiveness after grave sin and how to confess one God while distinguishing Father and Son. His critic reports that he excluded Sabellius, whose teaching blurred that distinction. The same critic accuses Callistus of doctrinal confusion. Read the charges as a participant’s argument.',
    council:'No ecumenical council met during his pontificate. The surviving conflict concerns rival claims to teach and govern the Roman community, long before Nicaea defined the Son’s relation to the Father.',
    empire:'Elagabalus ruled from 218 until his assassination in 222. His young cousin Severus Alexander then became emperor. The Roman tradition honors Callistus as a martyr, although the surviving evidence does not establish the circumstances of his death or an imperial order against him.',
    refs:['Matt.28.19','John.10.30','John.20.23','2Cor.2.7'],
    works:[
      ['Refutation of All Heresies · Book IX',text('050109'),'No undisputed text by Callistus survives. This polemic, traditionally attributed to Hippolytus, supplies both the account of his life and accusations against him.']
    ],
    sources:[essay('Callistus I','03183d'),severan]
  },
  {
    id:'cornelius', number:21, name:'Cornelius', dates:'251–253', place:'Rome',
    bio:'Cornelius became bishop of Rome after a long vacancy during persecution. His opponent Novatian received a rival episcopal ordination. In correspondence with Antioch, Cornelius describes a Roman church supporting clergy, widows and many other people in need. Cyprian of Carthage recognized his election.',
    debate:'Christians who had sacrificed under pressure wanted to return. Cornelius defended a path to reconciliation after genuine penance. Novatian’s party would withhold church reconciliation from those who had committed apostasy. The disagreement split communities over the reach of the Church’s ministry of forgiveness.',
    council:'A Roman synod in 251 rejected Novatian’s position. Eusebius reports the participation of about sixty bishops and preserves part of Cornelius’s account for Fabius of Antioch.',
    empire:'The emperor Decius required sacrifice, exposing Christians to punishment for refusing. His death in 251 did not end their insecurity. Renewed pressure under Trebonianus Gallus drove Cornelius into exile at Centumcellae, the port now called Civitavecchia.',
    refs:['John.20.23','2Cor.2.7','Gal.6.1'],
    works:[
      ['Cornelius to Fabius · Eusebius VI.43',text('250106'),'Read the extracts from Cornelius’s letters. His count of ministers and dependents gives a rare glimpse of the social obligations of the Roman church.']
    ],
    sources:[essay('Cornelius','04375c'),['Eusebius · Church History VII.1',text('250107')],empire]
  },
  {
    id:'stephen', number:23, name:'Stephen I', dates:'254–257', place:'Rome',
    bio:'Stephen’s correspondence with North Africa exposes a conflict between two bishops the Catholic Church honors as saints. Stephen and Cyprian of Carthage wanted converts received into full communion. They disagreed about what had already happened when a convert received baptism outside that communion.',
    debate:'Cyprian held that those outside the Church could not confer its baptism. Stephen appealed to Roman practice against baptizing such converts again. Later Catholic teaching distinguishes a valid baptism from an invalid rite. The identity of the minister alone does not settle the question.',
    council:'At Carthage in 256, African bishops defended their practice. Their local decision shows the strength of the disagreement. Stephen did not attend. Read their arguments alongside the rule Cyprian quotes from Rome.',
    empire:'Valerian and his son Gallienus ruled jointly. The first measures of Valerian’s persecution came in 257, the year Stephen died. His successor Sixtus II and Cyprian were executed the following year. Details of Stephen’s own death remain uncertain.',
    refs:['Matt.28.19','Eph.4.5','1Cor.1.13'],
    works:[
      ['Stephen’s reply quoted by Cyprian · Letter to Pompey',text('050673'),'Cyprian quotes the rule he opposes. Separate the short quotation from his own explanation of why he rejects it.'],
      ['Carthage · The judgments of the bishops',text('0508'),'Compare the individual votes and their appeals to Scripture with Stephen’s appeal to received practice.']
    ],
    sources:[essay('Stephen I','14288a'),['Eusebius · Baptism and persecution, VII.2–10',text('250107')],['Canon law · Baptism, canons 849 and 869','https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann834-878_en.html']]
  },
  {
    id:'sylvester', number:33, name:'Sylvester I', dates:'314–335', place:'Rome',
    bio:'Sylvester led the Roman church as public worship expanded into large basilicas under imperial patronage. Medieval stories make him the healer and baptizer of Constantine. Those stories developed much later. The emperor received baptism after Sylvester’s death.',
    debate:'Arius taught that the Son had a beginning. Nicaea confessed that the Son shares the Father’s divine being. Another dispute, the Donatist controversy in North Africa, concerned the legitimacy of ministers accused of compromising their faith during persecution.',
    council:'The Council of Arles addressed the Donatist conflict in 314. Constantine convened Nicaea in 325. Sylvester remained in Rome and sent two Roman priests. The creed belongs to the assembled bishops.',
    empire:'Constantine defeated Licinius in 324 and became sole emperor. Travel and patronage from the court helped bishops assemble at Nicaea. In 330 Constantine inaugurated his new capital at Constantinople, increasing the importance of the city that later hosted several major councils.',
    refs:['John.1.1','John.10.30','Col.1.16'],
    works:[
      ['Nicaea I · Creed and canons',text('3801'),'Look for the distinction between being begotten and being made. Read this conciliar text as evidence of the teaching received during Sylvester’s pontificate.'],
      ['Eusebius · Life of Constantine III.6–13',text('25023'),'A participant describes the gathering of bishops. Watch how his admiration for Constantine shapes the account.']
    ],
    sources:[['Leo XIV · In unitate fidei, §1','https://www.vatican.va/content/leo-xiv/en/apost_letters/documents/20251123-in-unitate-fidei.html'],essay('Sylvester I','14370a'),essay('Synods of Arles','01727b'),empire]
  },
  {
    id:'julius', number:35, name:'Julius I', dates:'337–352', place:'Rome',
    bio:'Julius received the exiled Athanasius of Alexandria and Marcellus of Ancyra. He examined the accusations brought against them and asked their eastern opponents to come to Rome. Athanasius preserved the long letter in which Julius explained the outcome.',
    debate:'The controversy after Nicaea involved both doctrine and due process. Could one set of bishops depose a colleague on contested evidence and then expect other churches to accept his replacement? Julius argued for hearing the accused and examining the record together.',
    council:'A Roman synod around 340–341 received Athanasius and Marcellus. At Sardica in the early 340s, the eastern and western groups divided. The western gathering provided a procedure for appealing a bishop’s case to Rome.',
    empire:'After Constantine died in 337, his sons divided imperial rule. Constans in the West supported the return of Athanasius. Constantius II in the East backed his opponents. A bishop could win a favorable hearing in Rome yet remain unable to return to his own city.',
    refs:['John.7.51','1Tim.5.19','John.17.21'],
    works:[
      ['Julius to the bishops at Antioch',text('28081'),'In chapter 2 of the Apology Against the Arians, read the letter preserved by Athanasius. Look for the evidence Julius says the earlier inquiry overlooked.'],
      ['Sardica · Canons 3–5',text('3815'),'Follow the procedure for deciding whether another hearing should take place. These are the assembly’s rules.']
    ],
    sources:[essay('Julius I','08561a'),essay('Council of Sardica','13473a'),empire]
  },
  {
    id:'liberius', number:36, name:'Liberius', dates:'352–366', place:'Rome',
    bio:'Liberius resisted imperial pressure to condemn Athanasius and was sent into exile at Beroea in Thrace. The authorities installed Felix in Rome. When Liberius returned, Roman Christians faced the practical consequences of competing claims to the same episcopal office.',
    debate:'The dispute over the Nicene faith turned on the Son’s relation to the Father. Ancient sources also report that Liberius yielded under pressure. Scholars dispute which formula he accepted and the authenticity of some letters attributed to him. The evidence does not permit a confident reconstruction of every concession.',
    council:'At Arles in 353 and Milan in 355, bishops came under pressure to condemn Athanasius. Liberius sought a hearing that would first settle the profession of faith. Neither gathering was an ecumenical council.',
    empire:'After the defeat of Magnentius, Constantius II ruled the empire alone. He treated agreement among bishops as a matter of imperial order. His use of exile placed a heavy personal cost on refusal and allowed rival bishops to occupy contested sees.',
    refs:['John.1.18','John.10.30','Acts.5.29'],
    works:[
      ['Liberius · Appeal to Constantius, Latin','https://la.wikisource.org/wiki/Epistolae_et_dicta_%28Liberius%29','Find the letter beginning Obsecro. Follow the request for a council where the bishops could deliberate in peace.'],
      ['Athanasius · History of the Arians, part V',text('28155'),'Read sections 35–41 for the assessment of a bishop whose own standing was at stake. Compare the reported exchange in Theodoret.']
    ],
    sources:[essay('Liberius','09217a'),['Theodoret · Ecclesiastical History II',text('27022')],empire]
  },
  {
    id:'damasus', number:37, name:'Damasus I', dates:'366–384', place:'Rome',
    bio:'A violent contest with the supporters of Ursinus marked the beginning of Damasus’s ministry. Damasus later honored Roman martyrs with verse inscriptions. He also encouraged Jerome to revise the Latin Gospels against Greek manuscripts, a contribution to the Latin biblical tradition.',
    debate:'Damasus opposed Apollinarianism. In the teaching associated with Apollinaris, the divine Word took the place of a human rational mind in Christ. The objection went to the heart of the Incarnation. If Christ lacked a human mind, had he assumed the whole of human nature?',
    council:'Constantinople I in 381 upheld the Nicene faith and rejected Apollinarian teaching. The following year, eastern bishops wrote to Damasus, Ambrose and their colleagues about doctrine and disputed episcopal appointments. The two assemblies were separate.',
    empire:'Theodosius I issued the Edict of Thessalonica in 380 in the names of the reigning emperors. It named Damasus in Rome and Peter of Alexandria as examples of the faith the rulers endorsed. Imperial law now drew boundaries around Christian orthodoxy.',
    refs:['Matt.21.9','Ps.117.25','Luke.2.52','Heb.2.17'],
    works:[
      ['Damasus to Jerome · The meaning of Hosanna, Latin','https://la.wikisource.org/wiki/Epistolae_%28Damasus_I%29','Find Hosanna in the collection. Conflicting interpretations lead Damasus to ask what the word means in Hebrew.'],
      ['Jerome to Damasus · Letter 20, summary and excerpt',text('3001020'),'Follow Jerome’s link from the entry into Jerusalem to Psalm 117 in the Vulgate numbering, Psalm 118 in many modern editions.']
    ],
    sources:[essay('Damasus I','04613a'),['Constantinople I · Canon 1',text('3808')],['Eastern synod of 382 · Letter to the West',text('3809')]]
  },
  {
    id:'siricius', number:38, name:'Siricius', dates:'384–399', place:'Rome',
    bio:'A Spanish bishop had sent questions to Damasus. His successor Siricius answered them in 385. This letter to Himerius of Tarragona is the earliest surviving complete papal decretal. Its rulings show how decisions about baptism, penance and clergy circulated between churches.',
    debate:'Siricius opposed Jovinian’s challenge to the special value Christians attached to consecrated virginity and fasting. In a separate conflict, he censured bishops who helped bring Priscillian before a secular tribunal. Rejecting a teaching and authorizing the execution of a teacher were distinct questions.',
    council:'A Roman synod in 386 addressed clerical discipline and episcopal appointments. Another Roman synod around 390 condemned Jovinian and his followers. These were local judgments whose influence spread through letters.',
    empire:'The imperial claimant Magnus Maximus established his court at Trier. His government executed Priscillian and several companions there around 385. The episode made the use of state punishment in church disputes an urgent problem for Siricius and other bishops.',
    refs:['Matt.19.12','1Cor.7.32','1Tim.3.2'],
    works:[
      ['Directa · Letter to Himerius, Latin','https://la.wikisource.org/wiki/Epistolae_et_decreta_%28Siricius%29','In Letter 1 read the opening about the unanswered inquiry. Compare the detailed answers with the instructions for circulating them.'],
      ['Directa · Closing instructions, with English translation','https://presbytersproject.ihuw.pl/index.php?SourceID=1481&id=6','Notice the role of a presbyter carrying questions and the responsibility of Himerius to notify neighboring bishops.']
    ],
    sources:[essay('Siricius','14026a'),['University of Warsaw · The Presbyters Project','https://presbytersproject.ihuw.pl/index.php?SourceID=1476&id=6'],empire]
  },
  {
    id:'innocent', number:40, name:'Innocent I', dates:'401–417', place:'Rome',
    bio:'Innocent answered questions from bishops about worship, discipline and communion. He defended John Chrysostom after his removal from Constantinople. Near the end of his life, bishops in North Africa asked him to support their judgments about the teaching of Pelagius.',
    debate:'Could human determination alone make a person righteous? In responding to the African bishops, Innocent insisted that divine assistance is necessary. The Pelagian controversy examined what the fall had done to humanity, why infants receive baptism and how grace enables a person to do good.',
    council:'The regional councils of Carthage and Milevis wrote to Rome in 416. Innocent replied in 417. The better-known canons of Carthage from 418 came after his death.',
    empire:'Alaric’s Goths besieged Rome as the western court governed from Ravenna. Innocent took part in efforts to obtain peace and was away when the Goths sacked Rome in 410. The ancient capital could no longer rely on the presence of the emperor for its defense.',
    refs:['John.15.5','Eph.2.8','Phil.2.13','Rom.5.12'],
    works:[
      ['Innocent to the bishops of Carthage · Augustine’s correspondence, Letter 181','https://romanletters.org/letters/augustine_hippo/181/?view=original','The letter appears in the collection of Augustine’s correspondence. Innocent is the sender. Trace how he connects the practice of prayer with dependence on grace.']
    ],
    sources:[essay('Innocent I','08011a'),italy]
  },
  {
    id:'celestine', number:43, name:'Celestine I', dates:'422–432', place:'Rome',
    bio:'Celestine received competing accounts of the preaching of Nestorius in Constantinople. He asked Cyril of Alexandria to convey Rome’s judgment and later sent representatives to Ephesus. Their correspondence lets readers follow a doctrinal dispute as it moved between three major cities.',
    debate:'Could Christians call Mary Theotokos, the Mother of God? Celestine and Cyril defended the title because the one she bore is the divine Son made human. Nestorius feared confusion about divinity and humanity. The council judged that his way of distinguishing them compromised the unity of Christ.',
    council:'A Roman synod in 430 condemned the teaching brought before it. Ephesus in 431 deposed Nestorius before the Roman legates arrived. The legates later presented Celestine’s letter and endorsed the earlier proceedings.',
    empire:'Theodosius II governed from Constantinople and called the bishops to Ephesus. Rival meetings and competing reports forced decisions about which proceedings the court would recognize. In the West, Galla Placidia exercised power for her young son Valentinian III.',
    refs:['Luke.1.43','John.1.14','Gal.4.4'],
    works:[
      ['Celestine · Letter to the Synod of Ephesus',text('3810'),'Find the letter under the spelling Cœlestine in the proceedings of the second session. Compare what the bishop of Rome asks with what the assembly has already done.']
    ],
    sources:[essay('Celestine I','03477c'),audience('Mary, Mother of God','20080102'),['The synod and its correspondence',text('3810')]]
  },
  {
    id:'leo', number:45, name:'Leo I the Great', dates:'440–461', place:'Rome',
    bio:'Leo preached to the people of Rome, answered bishops across the Mediterranean and took part in diplomatic missions. His sermons connect the identity of Christ to the choices of ordinary Christians. In 449 he wrote his best-known doctrinal letter to Flavian of Constantinople.',
    debate:'Eutyches spoke of one nature after the union. Leo answered that the one Son remains fully divine and fully human. In the Tome he places the hunger and suffering of Jesus alongside his miracles. The same person acts through each nature without erasing the properties of either.',
    council:'The assembly at Ephesus in 449 did not give the Tome a hearing. Chalcedon in 451 received it after comparison with earlier teaching. Leo accepted the doctrinal definition but opposed canon 28, which elevated the privileges of Constantinople.',
    empire:'Marcian and Pulcheria supported the gathering at Chalcedon in the East. In the West, Leo joined an embassy to Attila in 452. The Huns withdrew for reasons historians still debate. In 455 the Vandals under Gaiseric entered and plundered Rome.',
    refs:['John.1.14','Matt.4.2','John.11.35','John.11.43','Phil.2.7'],
    works:[
      ['Letter 28 to Flavian · The Tome',text('3604028'),'Read section IV for paired Gospel scenes. Which actions reveal Christ’s humanity, and which reveal his divinity?'],
      ['Sermon 21 · On the Nativity',text('360321'),'Follow the movement from the birth of Christ to the dignity and obligations of the baptized.'],
      ['Letter 104 to Marcian',text('3604104'),'Compare Leo’s support for the council’s teaching with his opposition to the claims of Constantinople.']
    ],
    sources:[audience('Leo the Great','20080305'),['Chalcedon · Proceedings, definition and canons',text('3811')],essay('Leo I','09154b')]
  },
  {
    id:'gelasius', number:49, name:'Gelasius I', dates:'492–496', place:'Rome',
    bio:'Gelasius governed Rome when the city and the imperial court belonged to different political systems. His letter to the emperor Anastasius asks who can judge matters of faith. He distinguishes the responsibilities of priests and rulers while placing both under divine judgment.',
    debate:'The Acacian schism separated Rome and Constantinople after an imperial attempt to reconcile Christians divided over Chalcedon. Gelasius opposed restoring communion while Acacius, the late patriarch involved in that policy, was still commemorated in the liturgy. For him, public remembrance signaled doctrinal agreement.',
    council:'The central issue was the authority of Chalcedon in 451. Gelasius defended its teaching about Christ and opposed attempts to bypass that judgment. The churches remained divided until 519.',
    empire:'In 493 Theodoric overthrew Odoacer in Italy and established Ostrogothic rule. The Roman emperor Anastasius ruled from Constantinople. Gelasius therefore lived under a Gothic king while addressing an emperor who still claimed a decisive voice in the church of the East.',
    refs:['Matt.22.21','Rom.13.1','Acts.5.29'],
    works:[
      ['Gelasius to Anastasius · The two powers, 494','https://sourcebooks.web.fordham.edu/source/gelasius1.asp','Read what Gelasius expects of a ruler receiving the sacraments, then what he asks of clergy under civil law. He assumes a Christian political order.']
    ],
    sources:[essay('Gelasius I','06406a'),essay('Euphemius of Constantinople','05606a'),italy]
  },
  {
    id:'gregory', number:64, name:'Gregory I the Great', dates:'590–604', place:'Rome',
    bio:'Gregory served as a Roman civil official, became a monk and represented the pope in Constantinople. As bishop of Rome he organized relief for the poor, negotiated during invasions and sent Augustine and other monks to preach in England. His letters reveal the daily work behind each undertaking.',
    debate:'Gregory protested when the patriarch of Constantinople used a title translated in Latin as universal bishop. He feared it diminished the office of other bishops. His correspondence combines a strong claim for the authority of Peter’s see with a warning against turning ministry into personal rank.',
    council:'Gregory held a synod in Rome in 595 on practical questions of ministry. His letters also show the continuing effects of disputes over the Three Chapters condemned at Constantinople II in 553.',
    empire:'Rome remained under the eastern Roman emperor, whose governor in Ravenna directed the defense of Italy. Lombard armies controlled much of the peninsula. Gregory sought local truces and supplies even when imperial officials disagreed with his negotiations.',
    refs:['John.21.17','Mark.10.44','1Pet.5.3'],
    works:[
      ['Pastoral Rule · Book IV',text('36014'),'Gregory ends a manual for teachers by asking how a successful teacher can recognize pride. Compare his answer with 1 Peter 5.'],
      ['Gregory to Emperor Maurice · Book V, Letter 20',text('360205020'),'Follow his objection to the episcopal title through his examples of humility and service.']
    ],
    sources:[audience('Gregory the Great, part I','20080528'),audience('Gregory the Great, part II','20080604'),essay('Gregory I','06780a')]
  },
  {
    id:'honorius', number:70, name:'Honorius I', dates:'625–638', place:'Rome',
    bio:'Honorius exchanged letters with Sergius, patriarch of Constantinople, about how to describe Christ’s action. Hoping to quiet the dispute, he urged restraint over terminology. Those letters became central evidence decades later when a council examined the teaching of earlier bishops.',
    debate:'Monothelitism taught that Christ has only one will. Honorius used language of one will in explaining that Jesus had no sinful inner conflict. His precise intention remains disputed. Catholic doctrine distinguishes the harmony of Christ’s human and divine wills from denying a human will altogether.',
    council:'Constantinople III in 680–681 condemned Honorius by name after his death. Leo II confirmed the condemnation. Catholic theology distinguishes the disputed correspondence with Sergius from a definitive teaching addressed to the entire Church.',
    empire:'Heraclius fought a prolonged war against the Persian empire and recovered eastern territories before Arab armies won major victories in the 630s. Imperial efforts to reconcile churches divided over Chalcedon formed the political setting of the correspondence with Sergius.',
    refs:['Luke.22.42','John.6.38','Heb.4.15'],
    works:[
      ['Honorius to Sergius · Latin correspondence','https://la.wikisource.org/wiki/Epistolae_%28Honorius_I%29','Find Epistola IV and the phrase unam voluntatem. Examine how Honorius links the language of will to Christ’s freedom from sin.'],
      ['Constantinople III · Judgment and definition',text('3813'),'Read the council’s assessment of the letters and compare its two-wills formula with Honorius’s language.']
    ],
    sources:[essay('Honorius I','07452b'),essay('Third Council of Constantinople','04310a'),['Metropolitan Museum · Heraclius','https://www.metmuseum.org/exhibitions/listings/2012/byzantium-and-islam/blog/characters/posts/heraclius']]
  },
  {
    id:'martin', number:74, name:'Martin I', dates:'649–655', place:'Rome',
    bio:'Martin had served as a papal representative in Constantinople. He became bishop of Rome without waiting for imperial confirmation. Imperial officers arrested him in 653. After prosecution in Constantinople, he was sent to Cherson in Crimea. His final letters describe illness, isolation and longing for news.',
    debate:'Martin opposed both the claim that Christ has a single will and the claim that he has only one natural activity. He held that the Word took a fully human nature, including the ability to will and act as man. He also resisted a state ban on debating these questions.',
    council:'The Lateran synod of 649 rejected the imperial Ecthesis and Typos. Its twenty canons defended the two natural wills and activities of the one Christ. This Roman synod preceded the medieval ecumenical councils held at the Lateran.',
    empire:'Constans II sought religious peace by prohibiting further dispute about the number of wills and activities in Christ. The emperor’s governor in Italy enforced imperial policy in Rome. The proceedings against Martin included political charges, and his exile demonstrated how far imperial authority still reached.',
    refs:['Matt.26.39','Luke.22.42','Heb.5.8'],
    works:[
      ['Martin · Letter from exile, English excerpt','https://liturgies.net/saints/martini/readings.htm','Scroll to the second reading. Martin’s concern for the Church in Rome persists alongside his distress over the lack of support.'],
      ['Letters of Martin I · Latin collection','https://la.wikisource.org/wiki/Epistolae_%28Martinus_I%29','Compare the language of official correspondence with the personal voice of the letters from exile.']
    ],
    sources:[essay('Martin I','09723c'),essay('Third Council of Constantinople','04310a'),byzantium]
  },
  {
    id:'agatho', number:79, name:'Agatho', dates:'678–681', place:'Rome',
    bio:'Agatho consulted western bishops when Emperor Constantine IV invited Rome to take part in a new examination of Christ’s wills and activities. Agatho sent representatives and doctrinal letters. He died in January 681 while the bishops were still meeting in Constantinople.',
    debate:'Agatho defended two natural wills and two natural activities in the one person of Christ. Consider Gethsemane. The human will of Jesus freely follows the divine will. His obedience has meaning precisely because the Incarnation includes a real human capacity to choose.',
    council:'The Roman synod of 680 prepared a joint letter. Constantinople III examined the letters, rejected Monothelitism and defined the teaching on two wills in 681. Leo II, Agatho’s successor, confirmed the council.',
    empire:'Constantine IV changed the approach his father Constans II had taken. Instead of prohibiting discussion, he brought representatives of Rome and the eastern patriarchates together in the imperial palace. He presided at several sessions as the bishops examined earlier records and testimony.',
    refs:['Luke.22.42','Phil.2.8','John.6.38'],
    works:[
      ['Agatho · Letter to the emperor',text('3813'),'Find the Letter of Agatho in the proceedings. Trace the move from the two natures of Christ to the natural activity proper to each.'],
      ['Agatho and the bishops of the Roman synod · Joint letter',text('3813'),'Compare the collective witness of the western bishops with the doctrinal definition adopted in Constantinople.']
    ],
    sources:[essay('Agatho','01204c'),essay('Third Council of Constantinople','04310a'),sixth,byzantium]
  }
]
