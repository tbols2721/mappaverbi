// Early writers and Fathers. Dates refer to lives, not episcopates.
// Reading prompts are editorial. The cited editions preserve older translations.
const text = page => 'https://www.newadvent.org/fathers/' + page + '.htm'
const work = (label,page,note) => [label,text(page),note]
const document = (label,page) => [label,text(page)]
const encyclopedia = (label,page) => ['Catholic Encyclopedia · ' + label,'https://www.newadvent.org/cathen/' + page + '.htm']
const audience = (date,subject) => [
  'Benedict XVI · ' + subject + ' (' + date.slice(0,4) + ')',
  'https://www.vatican.va/content/benedict-xvi/en/audiences/' + date.slice(0,4) + '/documents/hf_ben-xvi_aud_' + date + '.html'
]
const constantinople = document('Constantinople I · Creed and canons','3808')
const ephesus = document('Ephesus · Letters and proceedings','3810')
const pliny = ['Pliny and Trajan · Letters 10.96–97','https://faculty.georgetown.edu/jod/texts/pliny.html']

export default [
  {
    id:'ignatius', name:'Ignatius of Antioch', dates:'Died in the early second century', place:'Antioch',
    bio:'Soldiers escorted the bishop of Antioch through Asia Minor toward execution in Rome. Along the way, delegates from local churches met him. Seven surviving letters carry his replies and requests. In the one addressed to Rome, Ignatius pleads with believers there to let him face martyrdom.',
    debate:'Some teachers said that Jesus only seemed to suffer. This position is called Docetism. Ignatius asks why he himself should suffer in chains for a mere appearance. He also connects the reality of Christ’s body with what the Church receives in the Eucharist.',
    council:'Ignatius lived before the first ecumenical council. His letters show bishops, presbyters and deacons serving particular communities long before Nicaea in 325.',
    empire:'Eusebius places the journey under Trajan, although its precise date is uncertain. In nearby Bithynia, the governor Pliny asked Trajan how to handle accusations against Christians. Their correspondence illustrates how a governor dealt with such charges. It does not describe Ignatius’s trial.',
    refs:['John.1.14','Luke.24.39','1John.4.2','1Cor.10.16'],
    works:[
      work('Letter to the Smyrnaeans · 1–8','0109','Follow the argument from Jesus’ wounds to the Eucharist and the unity of the local church.'),
      work('Letter to the Romans · 4–6','0107','What sort of help does this prisoner fear his readers might offer?')
    ],
    sources:[audience('20070314','Ignatius of Antioch'),document('Eusebius · Church History III.36','250103'),pliny]
  },
  {
    id:'polycarp', name:'Polycarp of Smyrna', dates:'First century to c. 155–156, date disputed', place:'Smyrna',
    bio:'The bishop of Smyrna knew Ignatius and helped circulate his letters. When the church at Philippi asked for advice, Polycarp drew together sayings of Jesus and passages from apostolic letters. Irenaeus later remembered hearing Polycarp speak about people who had known the Lord.',
    debate:'Polycarp challenges anyone who denies that Christ came in the flesh or rejects the resurrection and judgment. His response joins doctrine to the treatment of people. In the same letter he asks the Philippians to help a fallen presbyter and his wife return to the community.',
    council:'Before the ecumenical councils, Polycarp visited Anicetus in Rome. They kept different Easter customs and remained in communion. Irenaeus later cited their example during another dispute over the date.',
    empire:'The church at Smyrna describes a Roman proconsul asking Polycarp to swear by Caesar’s fortune and renounce Christ. The account places the hearing in a crowded stadium. Scholars debate the year of his execution, so the scene supplies firmer evidence than an exact imperial chronology.',
    refs:['1John.4.2','Phil.2.3','1Pet.2.21','Rev.2.10'],
    works:[work('Letter to the Philippians · 7, 11 and 13','0136','Compare the warning about false teachers with his instructions about Valens, then look for the request for letters.')],
    sources:[document('Church of Smyrna · Martyrdom of Polycarp, 8–12','0102'),document('Eusebius · Church History V.20 and 24','250105'),encyclopedia('Polycarp','12219b')]
  },
  {
    id:'justin', name:'Justin Martyr', dates:'c. 100–c. 165', place:'Rome',
    bio:'Born near ancient Shechem in Samaria, Justin tried several schools of Greek philosophy. In his account of conversion, a conversation with an elderly man led him to Israel’s prophets. He taught in Rome and addressed educated outsiders who had heard disturbing rumors about Christian worship.',
    debate:'Justin challenged Marcion’s separation of the Creator from the Father proclaimed by Jesus. Read the opening of the First Apology alongside Justin’s descriptions of baptism and the Eucharist. The same God who made the world receives the prayers of the baptized.',
    council:'Justin wrote before the ecumenical councils. His description of Sunday worship gives an early witness to readings, preaching, common prayer, the Eucharist and care for people in need.',
    empire:'Justin addressed his First Apology to Antoninus Pius and other Roman authorities. He asked magistrates to examine conduct before punishing a person for bearing the Christian name. Under Marcus Aurelius, the prefect Rusticus questioned Justin and his companions about sacrifice and sentenced them to death.',
    refs:['John.1.9','Acts.17.24','Acts.20.7','1Cor.11.23'],
    works:[work('First Apology · 1–4, 26, 58 and 65–67','0126','Begin with the appeal for a fair hearing. Then see how Justin names Marcion and explains Sunday practice to an outsider.')],
    sources:[audience('20070321','Justin the philosopher'),document('Martyrdom of Justin and companions','0133'),encyclopedia('Justin Martyr','08580c')]
  },
  {
    id:'irenaeus', name:'Irenaeus of Lyon', dates:'c. 130–c. 202', place:'Lyon',
    bio:'As a boy in Asia Minor, Irenaeus listened to Polycarp. He later served the Greek-speaking Christians of Lyon in Roman Gaul. He became their bishop after a violent persecution. In his writings he follows the story of salvation from creation to Christ, who gathers humanity into a new beginning.',
    debate:'Some Gnostic teachers claimed access to secret apostolic teaching and treated the material world as the work of an inferior maker. Irenaeus asks what the churches publicly taught and whom the apostles entrusted with that teaching. He also asks why Christ gives us bread and wine if our bodies have no future.',
    council:'Regional synods considered the Easter date in the late second century. Irenaeus favored Sunday observance but urged Bishop Victor of Rome to preserve communion with churches in Asia that followed a different calendar.',
    empire:'In 177, during the reign of Marcus Aurelius, Christians in Lyon and Vienne faced public hostility, imprisonment and executions. The elderly bishop Pothinus died in custody. Irenaeus had traveled to Rome to deliver a letter from the community. His return brought responsibility for the survivors.',
    refs:['Eph.1.10','Rom.5.19','2Tim.2.2','1Cor.15.42'],
    works:[
      work('Against Heresies · III.3','0103303','Why does Irenaeus give the succession of bishops at Rome and then turn to Polycarp?'),
      work('Against Heresies · V.2','0103502','Trace the connection between grain, the Eucharist and the resurrection of the body.')
    ],
    sources:[audience('20070328','Irenaeus of Lyon'),document('Eusebius · Church History V.1–4, 20 and 23–24','250105')]
  },
  {
    id:'tertullian', name:'Tertullian', dates:'c. 155–after 220', place:'Carthage',
    bio:'An early Christian writer from Roman Africa, Tertullian brought the language of courtroom argument into Latin theology. He defended Christians before public authorities and wrote about baptism, prayer and moral discipline. His later allegiance to the prophetic movement called Montanism makes his relationship to the wider Church complicated.',
    debate:'Against Praxeas confronts a view often called modalism. If Father and Son were simply different names for the same person, how could the Son pray to the Father? Tertullian helped develop the Latin vocabulary for distinguishing three persons while affirming one divine substance.',
    council:'He wrote before Nicaea. Later councils used terms that overlap with his vocabulary, but the exact distinctions those councils made took generations to develop.',
    empire:'In 197, during the reign of Septimius Severus, Tertullian challenged the treatment of Christians by Roman authorities. In his Apology he describes praying for the emperor while refusing divine honors to him. His argument shows how Christians could understand civic loyalty differently from their neighbors.',
    refs:['John.14.16','John.17.1','Matt.28.19','1Tim.2.2'],
    works:[
      work('Against Praxeas · 2 and 9–12','0317','What distinction does Tertullian draw between the unity of God and the relationship of Father and Son?'),
      work('Apology · 2 and 30–33','0301','Compare his objection to legal procedure with his explanation of prayer for the emperor.')
    ],
    sources:[audience('20070530','Tertullian'),encyclopedia('Tertullian','14520c'),pliny]
  },
  {
    id:'origen', name:'Origen of Alexandria', dates:'c. 185–c. 253/254', place:'Caesarea',
    bio:'Origen taught Scripture in Alexandria and later in Caesarea on the Palestinian coast. This early Christian scholar arranged Hebrew and several Greek forms of the Old Testament in parallel columns in the Hexapla. He also preached to congregations, asking how the events they heard could shape their lives.',
    debate:'The philosopher Celsus accused Christians of irrational belief and disregard for civic duty. Origen answered his arguments one by one. Later Christians also disputed ideas associated with Origen himself, including the pre-existence of souls. His methods of reading Scripture and his speculative proposals need separate consideration.',
    council:'In the third century, bishops invited Origen into a discussion with Beryllus of Bostra about whether the Son existed distinctly before the Incarnation. Eusebius reports that the meeting ended in agreement. This was a local gathering before Nicaea.',
    empire:'His father Leonides died in the persecution at Alexandria under Septimius Severus. Almost half a century later, the emperor Decius required public sacrifice. Origen endured imprisonment and torture during that crisis. He survived his captivity but died within a few years.',
    refs:['Luke.24.27','John.1.1','1Pet.3.15','1Tim.2.1'],
    works:[
      work('Against Celsus · Book I, preface and 1–4','04161','Why does a Christian defender hesitate to answer a critic when Jesus himself remained silent before his accusers?'),
      work('Against Celsus · Book VIII, 73–75','04168','How does Origen understand prayer as service to the political community?')
    ],
    sources:[audience('20070425','Origen and Scripture'),audience('20070502','Origen and prayer'),document('Eusebius · Church History VI.16, 33 and 39','250106')]
  },
  {
    id:'cyprian', name:'Cyprian of Carthage', dates:'c. 200–258', place:'Carthage',
    bio:'An accomplished speaker who became a Christian as an adult, Cyprian soon became bishop of Carthage. During persecution he directed the community through letters from hiding. When he returned, he faced a painful question. How could the Church welcome back people who had abandoned the faith under pressure?',
    debate:'Cyprian opposed the rigorism associated with Novatian, whose followers refused reconciliation to Christians who had apostatized. He also resisted pressure to readmit everyone immediately. He called for repentance, pastoral judgment and communion among bishops. The argument concerned both the seriousness of the act and the possibility of forgiveness.',
    council:'A local council at Carthage in 251 considered the return of the lapsed. At a later council in 256, Cyprian defended baptizing converts from heretical groups, a position disputed by Stephen of Rome. These were separate controversies.',
    empire:'The sacrificial requirements of Decius in 250 divided families and communities. Some offered sacrifice, others obtained certificates and others refused. Under Valerian, Roman authorities targeted Christian leaders. Cyprian was exiled and then executed outside Carthage in 258.',
    refs:['Matt.16.18','John.17.21','2Cor.2.7','Eph.4.5'],
    works:[
      work('On the Lapsed','050703','Compare Cyprian’s descriptions of fear and coercion with his concerns about hasty reconciliation.'),
      work('On the Unity of the Church · 4–6','050701','Why does he describe many rays of sunlight and many branches on a tree?')
    ],
    sources:[audience('20070606','Cyprian of Carthage'),encyclopedia('Cyprian and the African councils','04583b'),document('Carthage · Opinions of the bishops on baptism','0508'),document('Pontius · Life and Passion of Cyprian','0505')]
  },
  {
    id:'athanasius', name:'Athanasius of Alexandria', dates:'c. 295–373', place:'Alexandria',
    bio:'Athanasius served Alexander, bishop of Alexandria, as a deacon and secretary. He accompanied him to Nicaea and succeeded him in 328. Long absences from his city made correspondence a vital part of his ministry. His account of the monk Antony also brought Egyptian monastic life to distant readers.',
    debate:'Arius taught that the Son came into being by the Father’s will. Athanasius asks how a creature could restore creation and bring human beings into the life of God. For him, the Word who took a human body is the very Word through whom all things came to be.',
    council:'At Nicaea in 325, Athanasius assisted Alexander as a deacon. Later he defended the council’s term homoousios. It affirms that the Son shares the very being of the Father.',
    empire:'Constantine called the bishops together at Nicaea, then later sent Athanasius into exile at Trier. Under Constantius II, pressure on the bishop resumed. Across several reigns Athanasius endured five exiles. A creed agreed by bishops did not guarantee their security under the next emperor.',
    refs:['John.1.3','John.1.14','Col.1.16','Heb.1.3'],
    works:[
      work('On the Incarnation · 6–10','2802','What dilemma does Athanasius see when a good Creator watches human beings fall into corruption?'),
      work('Defence of the Nicene Definition','2809','Find the reasons the council used a technical word when both sides already appealed to Scripture.')
    ],
    sources:[audience('20070620','Athanasius of Alexandria'),document('Nicaea I · Creed and canons','3801'),encyclopedia('Athanasius and the imperial court','02035a')]
  },
  {
    id:'ephrem', name:'Ephrem the Syrian', dates:'c. 306–373', place:'Edessa',
    bio:'Ephrem taught in Syriac, a form of Aramaic. A deacon and poet from Nisibis, he spent the last decade of his life in Edessa. His hymns allow a congregation to approach the same biblical mystery through a series of images. In one cycle a single pearl becomes his teacher.',
    debate:'At Edessa, Ephrem challenged followers of Bardaisan and other rival teachers. He used the memorable form of a hymn to teach Christian doctrine. His Nativity hymns return to a paradox. The child Mary holds and feeds is the one who sustains the world.',
    council:'Ephrem worked between Nicaea in 325 and Constantinople in 381. His Syriac reflections on Christ’s divinity and humanity also predate the debate about Mary’s title at Ephesus in 431.',
    empire:'Nisibis stood on Rome’s frontier with the Sasanian Persian Empire. After Julian died during his Persian campaign in 363, his successor Jovian surrendered the city in the peace settlement. Ephrem left with the displaced population and continued teaching in Roman Edessa.',
    refs:['John.1.14','Luke.2.7','Matt.13.46'],
    works:[
      work('Hymns on the Nativity','3703','List the contrasts between the child’s smallness and the power attributed to him.'),
      work('The Pearl · Seven Hymns on Faith','3705','Watch what the poet can learn by turning a pearl over in his hand, and where the comparison breaks down.')
    ],
    sources:[audience('20071128','Ephrem the Syrian'),encyclopedia('Ephrem, Nisibis and Edessa','05498a')]
  },
  {
    id:'cyril-jerusalem', name:'Cyril of Jerusalem', dates:'c. 315–386', place:'Jerusalem',
    bio:'Cyril taught adults who were preparing for baptism in Jerusalem. He helped them learn the local creed one article at a time. When teaching about the cross and the resurrection, he could point to places his listeners knew. He eventually became bishop of the city and endured repeated exile.',
    debate:'The bishop who consecrated Cyril, Acacius of Caesarea, favored opponents of Nicaea. That connection raised doubts about Cyril himself. His lectures teach that the Son is eternally begotten of the Father. Read them before assuming that every conflict between these two bishops concerned doctrine alone.',
    council:'Cyril participated in Constantinople I in 381. The bishops who met again in 382 affirmed his lawful ordination and recalled the suffering he endured in disputes with Arian opponents.',
    empire:'Cyril lost his see three times. The longest exile began under Valens in 367. After the emperor died in 378, Cyril could return permanently to Jerusalem. The shifts in imperial patronage affected who taught, baptized and presided over the city’s worship.',
    refs:['John.1.18','1Cor.15.20','Rom.6.4'],
    works:[
      work('Catechetical Lecture 11 · The only-begotten Son','310111','Notice how Cyril limits comparisons with human birth when explaining the Son’s relation to the Father.'),
      work('Catechetical Lecture 18 · Resurrection and the Church','310118','Which objections to bodily resurrection does Cyril expect from his students?')
    ],
    sources:[audience('20070627','Cyril of Jerusalem'),document('Synod of Constantinople · Letter of 382','3809'),constantinople]
  },
  {
    id:'basil', name:'Basil the Great', dates:'c. 330–379', place:'Caesarea in Cappadocia',
    bio:'Basil studied in Athens with Gregory of Nazianzus. He organized a common life of prayer and service before becoming bishop of Caesarea in Cappadocia, in modern Türkiye. Near the city he developed a complex where travelers, people living in poverty and the sick could find shelter and care.',
    debate:'Some Christians honored the Son but denied that the Holy Spirit deserved equal glory. A dispute over the wording of a prayer gave Basil an opening. In On the Holy Spirit he asks how baptism can unite us with Father, Son and Spirit if the Spirit belongs among creatures.',
    council:'Basil defended Nicaea against Eunomius and helped Eastern bishops find a shared vocabulary for the Trinity. He died before Constantinople I in 381, where the creed confessed that the Spirit is worshipped and glorified with the Father and the Son.',
    empire:'Valens backed a rival confession of faith in the East. Gregory’s funeral oration describes an imperial prefect threatening Basil with loss of property and exile. Read it as the tribute of a friend who wants listeners to see how the bishop understood the limits of imperial authority.',
    refs:['Matt.28.19','John.14.26','1Cor.12.11','Rom.8.15'],
    works:[
      work('On the Holy Spirit · 1 and 10–12','3203','Begin with the words used in public prayer, then follow the appeal to the baptismal command.'),
      work('Letter 52 · To the Canonicae','3202052','How does Basil explain why the Nicene language about the Son matters?')
    ],
    sources:[audience('20070704','Basil the Great'),document('Gregory of Nazianzus · Oration 43, 48–51','310243'),constantinople]
  },
  {
    id:'gregory-nazianzus', name:'Gregory of Nazianzus', dates:'c. 329–390', place:'Constantinople',
    bio:'Gregory loved study and solitude but repeatedly found himself called into public ministry. In Constantinople he preached to a small congregation that maintained the faith of Nicaea. Five speeches from this period became known as the Theological Orations. His farewell speech records the personal cost of leading a divided church.',
    debate:'Eunomian teachers argued that the Son could not share the nature of the unbegotten Father. Others disputed the divinity of the Holy Spirit. Gregory distinguishes the relations of the three persons and asks how the Spirit could give us new life in baptism without being divine.',
    council:'Gregory briefly presided at Constantinople I in 381 after the death of Meletius of Antioch. A dispute about his transfer from another see complicated the council. He resigned the capital’s bishopric and left the assembly.',
    empire:'After years of imperial support for opponents of Nicaea, Theodosius I backed the Nicene community in Constantinople. Its members gained access to the major churches of the capital. Imperial backing changed where Gregory could preach, but bishops still contested his appointment.',
    refs:['John.3.5','John.15.26','Acts.5.3','Acts.5.4'],
    works:[
      work('Oration 31 · The Holy Spirit','310231','Look for the sequence connecting the Spirit’s work in baptism, the worship of the Spirit and his divinity.'),
      work('Oration 42 · Farewell to the bishops','310242','Which achievements does Gregory defend, and what does he hope his departure will accomplish?')
    ],
    sources:[audience('20070808','Gregory of Nazianzus'),document('Socrates · Church History V.6–8','26015'),constantinople]
  },
  {
    id:'gregory-nyssa', name:'Gregory of Nyssa', dates:'c. 335–after 394', place:'Nyssa',
    bio:'Gregory grew up in the same family as Basil the Great and Macrina. He became bishop of Nyssa in Cappadocia. When Basil died, Gregory brought his own grief and his philosophical questions to Macrina. His dialogue on the soul presents his sister as the teacher who guides their conversation.',
    debate:'Gregory opposed Eunomius and those who denied the Spirit’s divinity. Another objection came from a Christian reader named Ablabius. If three humans share one human nature and remain three humans, why do Christians speak of one God? Gregory answers by tracing the inseparable action of Father, Son and Spirit.',
    council:'At Constantinople I in 381 Gregory helped defend the Nicene faith. He also delivered the funeral oration for Meletius of Antioch, the bishop who died while presiding at the council.',
    empire:'Under Valens, opponents accused Gregory of mishandling church funds and he lost his see for a time. The political climate changed under Theodosius I. Gregory later undertook assignments for the emperor and delivered funeral addresses for members of the imperial family.',
    refs:['John.5.19','1Cor.12.6','Eph.4.6','John.11.25'],
    works:[
      work('To Ablabius · On Not Three Gods','2905','Compare what several human craftsmen can do separately with the way Gregory describes the work of God.'),
      work('On the Soul and the Resurrection','2915','Read the opening exchange with Macrina. Why is grief a serious starting point for a philosophical argument?')
    ],
    sources:[audience('20070829','Gregory of Nyssa'),encyclopedia('Gregory of Nyssa','07016a'),constantinople]
  },
  {
    id:'ambrose', name:'Ambrose of Milan', dates:'c. 339–397', place:'Milan',
    bio:'Ambrose governed two northern Italian provinces from Milan. When rival groups gathered to choose a bishop in 374, the governor came to keep order. The crowd called for Ambrose himself. Still a catechumen, he received baptism before his ordination. His preaching later helped Augustine learn to read the Old Testament.',
    debate:'Arian opponents appealed to passages where Jesus seems inferior to the Father. Ambrose asks readers to distinguish what a passage says about the Son’s eternal divinity from what it says about his human life. The dispute also reached the streets when rival congregations sought access to the same churches.',
    council:'At the Western council of Aquileia in 381, Ambrose took a leading role in questioning two bishops, Palladius and Secundianus, about the divinity of the Son. The assembly deposed both. Constantinople I met separately that year.',
    empire:'Milan was an imperial residence. In 386 the court of Valentinian II sought a basilica for Christians who rejected the Nicene confession. Ambrose resisted, and his congregation held vigil. His letter to his sister Marcellina describes soldiers, worried worshippers and repeated negotiations over the buildings.',
    refs:['John.10.30','John.14.28','Phil.2.7'],
    works:[
      work('On the Christian Faith · Book I','34041','The emperor Gratian requested this explanation. Which biblical passages does Ambrose use to speak about the Son’s divinity?'),
      work('Letter 20 · To Marcellina','340920','Reconstruct the dispute over the basilica from the sequence of messages and visits reported by Ambrose.')
    ],
    sources:[audience('20071024','Ambrose of Milan'),encyclopedia('Ambrose and the Council of Aquileia','01383c')]
  },
  {
    id:'jerome', name:'Jerome', dates:'c. 347–420', place:'Bethlehem',
    bio:'Jerome revised the Latin Gospels for Pope Damasus in Rome. In Bethlehem he studied Hebrew and translated much of the Old Testament. These translations became central to the collection known as the Vulgate, which also contains work by other hands. Paula and Eustochium supported his scholarship and the monastic communities around him.',
    debate:'Helvidius argued that references to Jesus’ brothers and to him as Mary’s firstborn implied that she later had other children. Jerome defended Mary’s perpetual virginity. He compared the use of kinship terms across Scripture and examined what a legal designation like firstborn actually establishes.',
    council:'Jerome returned to Rome in 382 in connection with a church gathering under Damasus. Centuries later, the Council of Trent recognized the Latin Vulgate for public use in the Church. Jerome himself compared several languages and textual traditions.',
    empire:'In 410 Alaric’s forces entered Rome. From Bethlehem, Jerome received reports of violence and displacement involving people he knew. His memorial to Marcella recounts her ordeal. Read this letter as the testimony of a friend at a distance who was trying to make sense of catastrophe.',
    refs:['Matt.1.25','Mark.6.3','Luke.2.23','2Tim.3.16'],
    works:[
      work('Against Helvidius','3007','Compare Jerome’s examples of the words “until” and “brother” with the passages his opponent cites.'),
      work('Letter 57 · On translation','3001057','When does Jerome defend translating the sense of a sentence, and what special caution does he express about Scripture?')
    ],
    sources:[audience('20071107','Jerome and the Bible'),['Francis · Scripturae sacrae affectus (2020)','https://www.vatican.va/content/francesco/en/apost_letters/documents/papa-francesco-lettera-ap_20200930_scripturae-sacrae-affectus.html'],document('Jerome · Letter 127 on Marcella and the sack of Rome','3001127')]
  },
  {
    id:'chrysostom', name:'John Chrysostom', dates:'c. 349–407', place:'Constantinople',
    bio:'John first became known as a preacher in Antioch. His later title Chrysostom means golden-mouthed. As bishop of Constantinople he simplified the episcopal household, supported the poor and challenged the behavior of the wealthy. His homilies often begin with a small detail in a Gospel scene and end with a demand for action.',
    debate:'John opposed radical Arians who claimed to know God’s essence completely and denied the Son’s equality with the Father. He stressed the limits of human understanding. His own later deposition arose from disputes over jurisdiction, his reception of Egyptian monks and tensions with the court.',
    council:'The Synod of the Oak near Chalcedon deposed John in 403. This local proceeding was distinct from the ecumenical Council of Chalcedon in 451. His first exile was brief. A second removal in 404 proved permanent.',
    empire:'When a crowd in Antioch damaged imperial statues in 387, the city feared punishment from Theodosius I. John preached while Bishop Flavian sought mercy. Later, in Constantinople under Arcadius, John’s criticism of the court alienated Empress Eudoxia. He died during a forced journey in exile.',
    refs:['Matt.14.19','Matt.25.40','John.1.18','1Cor.13.12'],
    works:[
      work('Homily 50 on Matthew','200150','How does John move from feeding a crowd to caring for someone cold and hungry outside the church?'),
      work('Homily 21 on the Statues','190121','Listen for the arguments John attributes to Flavian when the bishop appeals to the emperor for mercy.')
    ],
    sources:[audience('20070919','John in Antioch'),audience('20070926','John in Constantinople'),encyclopedia('John Chrysostom','08452b')]
  },
  {
    id:'augustine', name:'Augustine of Hippo', dates:'354–430', place:'Hippo',
    bio:'Augustine taught rhetoric in North Africa, Rome and Milan. He spent years among the Manichaeans before returning to the Catholic faith. In Milan he listened to Ambrose and received baptism in 387. Back in Africa he became a priest and then bishop of Hippo. His Confessions retell his life as a prayer.',
    debate:'Against the Donatists, Augustine argued that Christ gives a sacrament its power even when a minister is unworthy. Against Pelagius, he insisted that human beings need grace to heal their wills and to do good. For Augustine, the ability to turn toward God is itself a gift.',
    council:'African bishops condemned key Pelagian claims at Carthage in 418. They taught that grace does more than disclose what God commands. It also helps us carry out the command. This was a regional council.',
    empire:'After the sack of Rome in 410, some blamed Christianity for weakening the empire. Augustine began The City of God in response. Two decades later the Vandals besieged Hippo. Augustine died during the siege in 430, as Roman control in North Africa was collapsing.',
    refs:['Rom.13.14','John.15.5','Eph.2.8','1Cor.3.7'],
    works:[
      work('Confessions · Book VIII, 8–12','110108','What separates Augustine’s knowledge of the right choice from his ability to act on it? Read the garden scene alongside Romans 13.'),
      work('On Nature and Grace','1503','Track the difference between human nature as God created it and human nature in need of healing.')
    ],
    sources:[audience('20080109','Augustine’s life'),audience('20080116','The siege of Hippo'),encyclopedia('Pelagius and the council of 418','11604a'),document('Augustine · City of God I','120101')]
  },
  {
    id:'cyril-alexandria', name:'Cyril of Alexandria', dates:'c. 375–444', place:'Alexandria',
    bio:'Cyril succeeded his uncle Theophilus as bishop of Alexandria in 412. A commentator on Scripture and a forceful church politician, he clashed with Nestorius, bishop of Constantinople. Their exchange of letters brought a question about the way Christians spoke of Mary to the center of a dispute about Christ.',
    debate:'Cyril feared that Nestorius’s language divided Christ into two acting subjects. The title Theotokos, Mother of God, identifies the person Mary bore. For Cyril, the eternal Word himself was born and suffered in the humanity he assumed. Mary did not give the divine nature its beginning.',
    council:'Cyril presided at Ephesus in 431. The council approved his second letter to Nestorius as consistent with Nicaea and deposed Nestorius. In 433 Cyril and John of Antioch agreed on a formula of reunion. Chalcedon later appealed to Cyril’s letters.',
    empire:'The eastern emperor Theodosius II summoned bishops to Ephesus. Cyril opened proceedings before John of Antioch’s delegation arrived. Rival assemblies issued conflicting judgments. Imperial officials detained several leaders, including Cyril. The dispute shows how travel, timing and access to the court could shape a council.',
    refs:['Luke.1.43','John.1.14','Gal.4.4','Phil.2.7'],
    works:[
      work('Second Letter to Nestorius · Ephesus, session I','3810','Find the first letter from Cyril under session I. How can the same person be eternal and born in time?'),
      work('Twelve Anathemas · Attached to the third letter','3810','Continue to the twelve propositions. Compare the first, on Mary’s title, with the last, on the crucifixion.')
    ],
    sources:[audience('20071003','Cyril of Alexandria'),encyclopedia('The Council of Ephesus','05491a'),ephesus,document('Chalcedon · Proceedings and definition','3811')]
  },
  {
    id:'maximus', name:'Maximus the Confessor', dates:'c. 580–662', place:'Constantinople',
    bio:'A monk and theologian active in the eastern Mediterranean, North Africa and Rome, Maximus wrote on prayer, love and the Incarnation. He defended the full humanity of Christ in a public debate with Pyrrhus, a former patriarch of Constantinople. His title Confessor recalls the suffering he endured for that teaching.',
    debate:'Monothelitism proposed one will in Christ. Maximus argued that a complete human nature includes a human will. In Gethsemane Jesus freely embraces the Father’s purpose through a real human act of obedience. Distinguishing his human and divine wills does not divide him into two persons.',
    council:'Maximus helped the Lateran synod of 649 defend the two wills of Christ. Constantinople III in 680–681, after his death, affirmed two natural wills and two natural operations in the one Christ.',
    empire:'Constans II sought to stop disputes over the wills and actions of Christ through the edict known as the Typos. Resistance brought both Pope Martin I and Maximus into conflict with imperial authorities. Maximus suffered trials, mutilation and exile. He died in the Caucasus.',
    refs:['Luke.22.42','Heb.4.15','Phil.2.8','1John.4.20'],
    works:[
      ['Chapters on Charity · First century of sayings, selections','https://www.crossroadsinitiative.com/media/articles/charity-st-maximus-the-confessor/','Test Maximus’s account of love for God against his examples of how to treat a difficult neighbor.'],
      ['Opusculum 6 · On the prayer in Gethsemane','https://www.cambridge.org/core/books/abs/cambridge-edition-of-early-christian-writings/maximus-the-confessor-opusculum-6/634782B0AF167BA1613D86377ACA8016','Study the request that the cup pass from Jesus. Cambridge provides a summary. The full translation may require library access.']
    ],
    sources:[audience('20080625','Maximus the Confessor'),document('Constantinople III · Definition on the two wills','3813'),encyclopedia('Constantinople III and the imperial edict','04310a')]
  },
  {
    id:'john-damascus', name:'John of Damascus', dates:'c. 675–c. 749', place:'Damascus',
    bio:'John grew up in a Christian family in Damascus under Muslim rule. Tradition associates his family with government service. He became a monk near Jerusalem at the monastery of Mar Saba. He brought earlier Greek Christian teaching together in a systematic account of the faith and defended the use of sacred images.',
    debate:'Iconoclasts objected that sacred images violated the commandment against idols. John began with the Incarnation. The invisible Word took visible human flesh. John distinguished the worship owed to God alone from the honor paid to the person represented by an image. He also asked what Christians already did with material things such as the cross.',
    council:'The iconoclast assembly at Hieria in 754 condemned John after his death. Nicaea II in 787 defended the veneration of sacred images and vindicated his teaching. These assemblies reached opposite judgments.',
    empire:'Damascus was the capital of the Umayyad caliphate. John wrote outside the direct authority of the eastern Roman emperor. In Constantinople, Leo III and later Constantine V opposed sacred images. The debate crossed a political frontier that had separated many Christian communities from imperial government.',
    refs:['Exod.20.4','John.1.14','Col.1.15','Heb.1.3'],
    works:[
      ['On Holy Images · First discourse','https://www.gutenberg.org/files/49917/49917-h/49917-h.htm','How does John read the commandment about images in light of the Word becoming flesh?'],
      work('Exposition of the Orthodox Faith · IV.16','33044','Compare his examples of images with the distinction between a likeness and the person it depicts.')
    ],
    sources:[audience('20090506','John Damascene'),document('Nicaea II · Sacred images','3819'),encyclopedia('Byzantine iconoclasm','07620a')]
  }
]
