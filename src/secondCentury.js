// These are witnesses to the pontificates, not reconstructed papal documents.
// Early chronologies differ. The numbering follows the Holy See’s list.
const text = page => 'https://www.newadvent.org/fathers/' + page + '.htm'
const witness = (label,page,note) => [label,text(page),note]
const history = (section,note) => witness('Eusebius · Church History ' + section,'25010' + ({III:3,IV:4,V:5})[section.split('.')[0]], note)
const essay = (subject,page) => ['Catholic Encyclopedia · ' + subject, 'https://www.newadvent.org/cathen/' + page + '.htm']
const succession = ['Irenaeus · Against Heresies III.3.3',text('0103303')]
const teachers = ['Irenaeus · Against Heresies III.4.3',text('0103304')]
const pascha = ['Irenaeus on Easter · Preserved by Eusebius, Church History V.24',text('250105')]
const antonines = ['Metropolitan Museum · The Antonine dynasty','https://www.metmuseum.org/essays/the-antonine-dynasty-138-193']
const trajan = ['World History Encyclopedia · Trajan’s Column','https://www.worldhistory.org/Trajans_Column/']
const pliny = ['Pliny to Trajan and the emperor’s response · Letters 10.96–97','https://faculty.georgetown.edu/jod/texts/pliny.html']

export default [
  {
    id:'evaristus',number:5,name:'Evaristus',dates:'99 or 96 – 108',place:'Rome',
    bio:'Irenaeus places Evaristus between Clement and Alexander. Eusebius calls him Evarestus and counts him fourth after the apostles. The modern list counts Peter first. Later stories credit him with dividing Rome into districts for deacons, but that arrangement cannot securely be dated to his leadership.',
    debate:'Irenaeus appeals to this succession to counter claims that the apostles entrusted their true message only to a secret circle. He does not describe a personal confrontation between Evaristus and a named teacher.',
    council:'No council under Evaristus is securely documented. The two decrees later attributed to him are forgeries. Neither can establish how he governed the Roman community.',
    empire:'Under Trajan, Roman armies fought two campaigns against Dacia, in 101–102 and 105–106. The column that later celebrated those victories in Rome shows soldiers constructing roads, bridges and camps. Its images present the conqueror’s view of the war.',
    refs:['2Tim.2.2','Titus.1.5'],
    works:[
      [...succession,'No authenticated writing of Evaristus survives. Find him between Clement and Alexander in this later account.'],
      history('III.34','Compare how Eusebius counts the bishops and relates Clement’s death to the reign of Trajan.')
    ],
    sources:[essay('Evaristus','05646a'),trajan]
  },
  {
    id:'alexander',number:6,name:'Alexander I',dates:'108 or 109 – 116 or 119',place:'Rome',
    bio:'Alexander led the Roman church after Evaristus and before Sixtus. Early lists tell us considerably less than later accounts of his life. Even the identification of the bishop with a martyr named Alexander buried along the Via Nomentana remains uncertain.',
    debate:'Later tradition credits Alexander with changes to the Eucharistic prayer and the blessing of water. The early witnesses do not establish these attributions or describe a specific heresy that he confronted.',
    council:'No contemporary council record or reliable collection of decisions by Alexander survives. To study the period, compare the short episcopal notice with the unusually detailed Roman correspondence from Bithynia.',
    empire:'Around 112 the governor Pliny asked Trajan how to treat people accused of Christianity. The emperor discouraged searches for Christians and rejected anonymous accusations, yet allowed punishment of those who persisted when charged. This was a reply to a provincial governor, not a transcript of events in Rome.',
    refs:['1Pet.3.15','1Pet.4.16'],
    works:[
      history('IV.1 and 4','The notices recording Alexander’s accession and death give a chronology but preserve none of his writings.'),
      [...pliny,'Compare the governor’s uncertainty about Christian practice with Trajan’s instructions on evidence.']
    ],
    sources:[essay('Alexander I','01285c'),succession,trajan]
  },
  {
    id:'sixtus',number:7,name:'Sixtus I',dates:'117 or 119 – 126 or 128',place:'Rome',
    bio:'Sixtus appears as Xystus in several early texts. When Irenaeus wanted to show how Christians once lived together despite differences about Easter, he named Sixtus among the Roman leaders who kept their own custom while receiving visitors who observed a different one.',
    debate:'The disagreement concerned the date of the annual celebration of Christ’s death and resurrection. It involved the calendar and communion between churches. Irenaeus gives no indication that Sixtus treated those visitors as people who denied the Resurrection.',
    council:'This recollection predates the regional synods held under Victor I. A later letter about Sixtus’s pastoral practice should not be read as a council decree by Sixtus himself.',
    empire:'Hadrian succeeded Trajan in 117. From 122 the Roman army built a wall across northern Britain to mark and control a frontier. The work involved forts and gates as well as the wall. This imperial project was already under way during the traditional dates of Sixtus’s ministry.',
    refs:['Rom.14.5','Rom.14.6','1Cor.5.7'],
    works:[
      [...pascha,'Look for Xystus in the letter to Victor. What did the Roman leaders share with people who kept another calendar? No authenticated letter from Sixtus survives.'],
      history('IV.4–5','Locate the transition from Alexander to Xystus and from Xystus to Telesphorus.')
    ],
    sources:[essay('Sixtus I','14031b'),succession,['English Heritage · Hadrian’s Wall','https://www.english-heritage.org.uk/faqs-hadrians-wall']]
  },
  {
    id:'telesphorus',number:8,name:'Telesphorus',dates:'127 or 128 – 137 or 138',place:'Rome',
    bio:'Irenaeus singles out Telesphorus for martyrdom, an unusually specific detail in a brief list of bishops. Eusebius later repeated that testimony. These two passages ultimately depend on the same writer. Neither gives us the charges, the trial proceedings or an account of his final words.',
    debate:'Irenaeus also remembers Telesphorus among the Roman bishops who maintained fellowship across differences in Easter observance. Later claims about liturgical rules do not establish a particular doctrinal campaign during his ministry.',
    council:'No council convened by Telesphorus is securely attested. The testimony about Easter survives because Irenaeus appealed to earlier custom when a later generation faced a threat of division.',
    empire:'In Judaea the revolt led by Bar Kokhba in 132–135 ended in Roman reconquest under Hadrian. Jerusalem became the Roman colony Aelia Capitolina. Eusebius describes the consequences for its Christian leadership. The events in Judaea do not explain the circumstances of Telesphorus’s death in Rome.',
    refs:['Rev.2.10','Rom.8.35','1Cor.15.20'],
    works:[
      [...succession,'The witness is Irenaeus. Find the brief statement about the martyrdom, where this translation spells the name Telephorus.'],
      history('IV.6 and 10','Read the notices about Jerusalem and Rome as separate events. No personal writing from Telesphorus survives.')
    ],
    sources:[essay('Telesphorus','14477b'),pascha]
  },
  {
    id:'hyginus',number:9,name:'Hyginus',dates:'138 – 142 or 149',place:'Rome',
    bio:'Hyginus succeeded Telesphorus. Christians from the eastern Mediterranean brought different interpretations of the Gospel to Rome. Irenaeus dates the arrival of two influential teachers, Valentinus and Cerdo, by naming the bishop who led the Roman community at the time.',
    debate:'Cerdo distinguished the God of Israel’s Scriptures from the Father proclaimed by Christ. Irenaeus describes repeated professions of repentance and renewed controversy. The chronology is too loose to assign every disciplinary decision about Cerdo to Hyginus personally.',
    council:'No surviving acts establish that Hyginus convened a council against these teachers. The account of their arrival comes from an opponent writing decades afterward.',
    empire:'Hadrian died in 138, leaving his adopted son Antoninus Pius as emperor. Antoninus had in turn adopted the future Marcus Aurelius and Lucius Verus. Rome’s political elite was planning two transfers of power ahead. Ecclesiastical writers used a different succession, that of the bishops, to date events.',
    refs:['Gen.1.1','John.1.3','Acts.17.24'],
    works:[
      [...teachers,'This is Irenaeus’s retrospective account. Notice the difference between a teacher arriving under one bishop and remaining active under his successors.'],
      history('IV.10–11','Eusebius quotes Irenaeus. The quotation is a second transmission of testimony, not another letter by Hyginus.')
    ],
    sources:[essay('Hyginus','07593a'),essay('Marcionites and Cerdo','09645c'),antonines]
  },
  {
    id:'pius',number:10,name:'Pius I',dates:'142 or 146 – 157 or 161',place:'Rome',
    bio:'Pius led the Roman community between Hyginus and Anicetus. An early book list known as the Muratorian Fragment calls Hermas, the author of The Shepherd, his brother. This report links the bishop with an important early Christian book without making Pius its author.',
    debate:'Valentinus taught in Rome in this period. Marcion also broke with the Roman church, traditionally around 144. He rejected the Old Testament and distinguished its Creator from the Father of Jesus. Uncertain dates for Pius’s accession make his personal role in this break difficult to establish.',
    council:'Ancient reports of a rupture with Marcion do not supply authenticated minutes of a council chaired by Pius. Justin’s account gives the perspective of another Christian then active in Rome.',
    empire:'The emperor Antoninus Pius and the bishop Pius were different men. During the 140s the emperor’s army constructed a new frontier barrier in what is now Scotland. Antoninus governed from Rome while imperial officers directed the northern campaign.',
    refs:['Luke.24.27','Matt.5.17','2Tim.3.16'],
    works:[
      [...teachers,'Irenaeus locates the active teaching of Valentinus under Pius. No authenticated treatise by the bishop survives.'],
      witness('Justin · First Apology 26 and 58','0126','Read a contemporary Roman Christian’s description of Marcion alongside the later account by Irenaeus.')
    ],
    sources:[essay('Pius I and Hermas','12126b'),essay('Marcionites','09645c'),antonines,['Historic Environment Scotland · The Antonine Wall','https://www.historicenvironment.scot/protect-and-care/protected-historic-places/world-heritage-sites/antonine-wall/']]
  },
  {
    id:'anicetus',number:11,name:'Anicetus',dates:'Mid-second century · dates disputed',place:'Rome',
    bio:'When the elderly Polycarp of Smyrna visited Rome, he and Anicetus compared the customs they had received. The two bishops disagreed about the celebration of Easter. Irenaeus recalls that Anicetus invited his visitor to preside at the Eucharist and that they parted in peace.',
    debate:'Polycarp’s community observed the annual Paschal celebration on the fourteenth day of the Jewish month of Nisan. Rome followed a Sunday observance. Each bishop appealed to an inherited practice. Their disagreement gives an example of a difference in discipline that did not break communion.',
    council:'The visit was a meeting of two bishops. Years later Irenaeus described it when churches gathered in regional synods over the same dispute. No decree from Anicetus settled the question.',
    empire:'The succession from Antoninus Pius to Marcus Aurelius in 161 changed how the empire was governed. Marcus shared imperial power with Lucius Verus, who directed war against Parthia in the East. The chronology of Anicetus is less certain than the dates of these emperors.',
    refs:['1Cor.5.7','1Cor.10.17','Rom.14.5'],
    works:[
      [...pascha,'No authentic letter by Anicetus survives. Read how Irenaeus uses Polycarp’s visit to argue for patience.'],
      history('IV.22','Find the recollection of Hegesippus, who visited Rome and names Eleutherius as deacon under Anicetus.')
    ],
    sources:[essay('Polycarp and the Easter question','12219b'),succession,antonines]
  },
  {
    id:'soter',number:12,name:'Soterus',dates:'162 or 168 – 170 or 177',place:'Rome',
    bio:'Soterus, often called Soter, appears in a letter from Dionysius of Corinth. The Corinthians thanked Rome for assistance sent across the Mediterranean. Dionysius singled out the bishop’s generosity toward visitors and described support for Christians enduring forced labor in the mines.',
    debate:'The best evidence concerns practical care and communication among churches. Later attempts to assign a particular treatise to Soter are disputed. Dionysius gives us a specific act of leadership without identifying a campaign by the bishop against a particular heresy.',
    council:'No authenticated council proceedings survive from Soter. Dionysius describes a letter from Rome being read aloud on the Lord’s Day at Corinth, an example of how churches communicated before the ecumenical councils.',
    empire:'War along the upper Danube occupied Marcus Aurelius during much of this period. The campaigns strained imperial revenues. At the same time, the correspondence between Corinth and Rome reveals a much smaller network moving money and supplies toward communities in need.',
    refs:['Rom.15.26','2Cor.8.14','Heb.13.3'],
    works:[
      history('IV.23.9–11','Read Dionysius’s reply to Soter. The surviving passage gives the recipient’s testimony about Roman aid and the reading of letters.'),
      history('IV.19 and 22','Compare the sequence of Roman bishops with the recollection of Hegesippus. No text can confidently be assigned to Soter himself.')
    ],
    sources:[essay('Caius and Soter','03144c'),succession,antonines]
  },
  {
    id:'eleutherius',number:13,name:'Eleutherius',dates:'171 or 177 – 185 or 193',place:'Rome',
    bio:'Hegesippus remembered Eleutherius as a deacon under Anicetus. By the time Irenaeus recorded the Roman succession he could name Eleutherius as the bishop then in office. This is one of the points where the second-century list reaches the writer’s own lifetime.',
    debate:'Reports about Montanus and other prophets in Phrygia divided Christians over how to test claims of inspiration. Prisoners in Gaul sent a letter to Eleutherius seeking peace. Their surviving recommendation of Irenaeus tells us who carried the message, but it does not preserve the bishop’s reply.',
    council:'Eusebius describes meetings in Asia Minor to examine the new prophecy. Those reports should be distinguished from the letters sent to Rome. No surviving decision establishes that Eleutherius personally presided over the Asian meetings.',
    empire:'In 177, during the reign of Marcus Aurelius, Christians in Lyon and Vienne were imprisoned and killed. Some of those awaiting judgment still corresponded with distant churches. In 180 the emperor died and his son Commodus brought the northern military campaign to an end.',
    refs:['1Thess.5.20','1Thess.5.21','1John.4.1'],
    works:[
      history('V.3–4 and 16','Read the prisoners’ recommendation of Irenaeus alongside the account of meetings in Asia. No complete papal response survives.'),
      [...succession,'At the end of his list Irenaeus identifies his contemporary Eleutherius, also spelled Eleutherus.']
    ],
    sources:[essay('Eleutherius','05378a'),['Hegesippus in Eusebius · Church History IV.22',text('250104')],antonines]
  },
  {
    id:'zephyrinus',number:15,name:'Zephyrinus',dates:'198 – 217 or 218',place:'Rome',
    bio:'Zephyrinus followed Victor I and relied on Callistus, the future bishop, for practical administration. One early account describes a man named Natalius seeking reconciliation before Zephyrinus, the clergy and the people. Another comes from an outspoken opponent of the bishop, so the accounts need careful comparison.',
    debate:'Some teachers treated Jesus as a merely human figure elevated by God. Others defended the unity of God in a way that blurred the distinction between Father and Son. The author traditionally identified as Hippolytus attacked Zephyrinus’s handling of the second dispute. His hostility limits what we can infer about the bishop’s own teaching.',
    council:'The debates took place more than a century before Nicaea. No surviving conciliar definition by Zephyrinus settles them. The episode of Natalius instead shows the community considering a request for readmission.',
    empire:'Septimius Severus celebrated victories over Parthia with a monumental arch in Rome. Under his son Caracalla, an edict in 212 extended Roman citizenship to nearly all free inhabitants of the empire. This expansion of legal membership did not give Christianity official recognition.',
    refs:['John.1.1','John.17.5','Heb.1.3'],
    works:[
      history('V.28','Find the account of Natalius. Eusebius transmits an earlier polemical source rather than a personal statement by Zephyrinus.'),
      witness('Refutation of All Heresies · Book IX, 2','050109','Read this hostile portrait alongside the account of Natalius. Where does the author move from reporting conduct to alleging motives?')
    ],
    sources:[essay('Zephyrinus','15756c'),['Metropolitan Museum · The Severan dynasty','https://www.metmuseum.org/essays/the-severan-dynasty-193-235']]
  }
]
