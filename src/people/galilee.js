// Locations describe the evidence for each association. A pin is not an itinerary.
const benedict = (date, name, note) => [
  'Church', 'Benedict XVI · ' + name + ' (2006)',
  'https://www.vatican.va/content/benedict-xvi/en/audiences/2006/documents/hf_ben-xvi_aud_2006' + date + '.html', note
]
const eusebius = (book, section, note) => [
  'Document', 'Eusebius · Church History ' + section + ' (early 4th century)',
  'https://www.newadvent.org/fathers/25010' + book + '.htm', note
]
const fate = (chapter, note) => [
  'Book', 'Sean McDowell · The Fate of the Apostles, 2nd ed., ch. ' + chapter + ' (2025)',
  'https://doi.org/10.4324/9781003442301', note
]
const beutler = note => [
  'Paper', 'Johannes Beutler, SJ · Die Berufung des Andreas und des Philippus nach dem Johannesevangelium (2019)',
  'https://doi.org/10.1017/S0028688519000146', note
]

export default [
  {
    id:'peter', name:'Peter', title:'Fisherman entrusted with the keys', aliases:'Simon, Simon Peter, Cephas',
    bio:'Andrew brings his brother Simon to Jesus, who gives him the name Cephas. By the Sea of Galilee the brothers leave their nets to follow him. Near Caesarea Philippi, Simon confesses Jesus as the Christ. Jesus calls him Peter and promises him the keys of the kingdom. Peter later denies knowing him three times. On the lakeshore the risen Jesus asks three times whether Peter loves him. Each answer brings a charge to care for the flock.',
    context:'At Pentecost, Peter addresses pilgrims in Jerusalem. In Caesarea he enters the home of Cornelius, a Roman centurion. When the Holy Spirit comes upon these Gentiles, Peter orders their baptism. Acts returns to this visit twice, first when Peter explains himself in Jerusalem and later when the apostles debate what to require of Gentile converts.',
    tradition:'Catholics see Peter’s commission as the foundation of the pastoral office exercised by the bishop of Rome. Around the end of the first century, the Roman church’s letter to Corinth recalls Peter’s suffering without naming his place of death. Eusebius later cites Origen for the tradition that Peter was crucified upside down in Rome.',
    places:[
      ['Capernaum','Scripture','Jesus enters the home of Simon and Andrew after leaving the synagogue. Here he heals Simon’s mother-in-law.','Mark.1.29'],
      ['Caesarea Philippi','Scripture','Jesus asks who the disciples believe he is. Peter’s confession comes just before the promise of the keys.','Matt.16.16'],
      ['Jerusalem','Scripture','Peter stands with the Eleven and addresses the crowd at Pentecost.','Acts.2.14'],
      ['Caesarea','Scripture','Cornelius gathers relatives and friends to hear Peter in this coastal city. Caesarea Philippi is a different place.','Acts.10.24'],
      ['Rome','Tradition','The Roman church remembers Peter as a martyr here. The marker identifies the city.',null]
    ],
    refs:['John.1.42','Matt.16.16','Matt.16.18','Matt.16.19','Luke.22.61','John.21.17','Acts.2.14','Acts.10.48'],
    sources:[
      benedict('0607','Peter, the rock','Read how the keys, the charge to strengthen the brethren and the care of the flock belong together.'),
      ['Church','USCCB · Acts 10, notes on Cornelius','https://bible.usccb.org/bible/acts/10','Follow Peter’s account of the visit into Acts 11 and 15.'],
      ['Document','Church of Rome · 1 Clement 5 (late 1st century)','https://www.newadvent.org/fathers/1010.htm','The letter invokes Peter and Paul as recent examples of endurance.'],
      eusebius(3,'III.1','Compare Origen’s account of the crucifixion with the earlier letter from Rome.'),
      fate(5,'Examine the testimony for Peter’s death and the dates of the sources.'),
      ['Paper','Markus Bockmuehl · Peter’s death in Rome? Back to front and upside down (2007)','https://doi.org/10.1017/S0036930606002638','An argument for the historical value of Roman memories preserved in 1 Clement and Jerome.']
    ]
  },
  {
    id:'andrew', name:'Andrew', title:'Fisherman who introduced Simon to Jesus', aliases:'Andreas, the First-Called',
    bio:'Andrew first appears in John as a disciple of John the Baptist. After spending time with Jesus, he seeks out Simon and brings him to meet the man he believes to be the Messiah. Later, when a crowd needs food, Andrew notices a boy with five barley loaves and two fish. He wonders aloud how that could feed so many. In Jerusalem, Andrew and Philip take a request from visiting pilgrims to Jesus.',
    context:'John names Bethsaida as Andrew’s hometown. Mark places him with Simon in a house in Capernaum. The two details give us a view of family life around the lake. Andrew and Philip both bear Greek names. Some scholars suggest that they could interpret for the Greek visitors at the feast. John records no conversation in a particular language.',
    tradition:'The Eastern churches honor Andrew as the First-Called. In the early fourth century, Eusebius records a tradition that assigned him a mission in Scythia. Other accounts remember his crucifixion at Patras. The familiar diagonal cross belongs to later devotion. The New Testament gives no account of his death.',
    places:[
      ['Bethsaida','Scripture','John names this town as the home of Andrew, Peter and Philip. The precise site remains disputed.','John.1.44'],
      ['Capernaum','Scripture','Mark names Andrew as well as Simon when he describes the brothers’ house.','Mark.1.29'],
      ['Mount of Olives','Scripture','Andrew joins Peter, James and John to question Jesus privately about the Temple.','Mark.13.3'],
      ['Jerusalem','Scripture','At the feast, Andrew and Philip tell Jesus that visitors have asked to meet him.','John.12.22'],
      ['Patras','Tradition','Christians in Patras commemorate Andrew’s martyrdom. In 1964 Paul VI returned a relic to the Orthodox Church here.',null]
    ],
    refs:['Mark.1.16','John.1.40','John.1.41','John.1.42','John.6.9','Mark.13.3','John.12.22','Acts.1.13'],
    sources:[
      benedict('0614','Andrew, the Protoclete','Trace Andrew’s call and the history of his veneration at Patras.'),
      ['Church','USCCB · John 12, notes on verses 20–22','https://bible.usccb.org/bible/john/12','Compare the wording “Greeks” here with “Gentiles” in the Douay–Rheims.'],
      eusebius(3,'III.1','Read the short report assigning Scythia to Andrew. It gives no route.'),
      fate(10,'Compare accounts of Andrew’s preaching and his death at Patras.'),
      beutler('The author considers why Andrew introduces others to Jesus in John 1 and 12. In German with an English abstract.')
    ]
  },
  {
    id:'james', name:'James the Greater', title:'Son of Zebedee and brother of John', aliases:'James son of Zebedee, Boanerges with John',
    bio:'James is mending nets with his brother John when Jesus calls them. They leave Zebedee in the boat with hired workers. Jesus takes James, John and Peter into the room of Jairus’s daughter, up the mountain of the Transfiguration and into Gethsemane. When the brothers ask for places of honor, Jesus asks whether they can drink his cup. Acts later records that King Herod had James killed by the sword.',
    context:'The king in Acts 12 was Herod Agrippa I, a grandson of Herod the Great. Emperor Claudius added Judea and Samaria to his realm. Agrippa ruled Judea from AD 41 to 44. Josephus describes this transfer of power. Acts supplies the separate account of James’s execution and Peter’s arrest.',
    tradition:'Around AD 200, Clement of Alexandria told how the man who brought James to trial confessed his own faith and received James’s forgiveness. Eusebius preserves that account. Centuries later, traditions linked James with Spain. His preaching there and the transfer of his remains to Compostela are distinct claims. Neither appears in Acts.',
    places:[
      ['Sea of Galilee','Scripture','Jesus calls James and John while they repair nets with their father.','Mark.1.19'],
      ['Capernaum','Scripture','James and John accompany Jesus to the house of Simon and Andrew.','Mark.1.29'],
      ['Mount of Olives','Scripture','James joins three companions to ask when the events Jesus predicts will take place.','Mark.13.3'],
      ['Jerusalem','Scripture','Acts places the killing of James in the persecution of the Jerusalem church. The verse does not identify the execution site.','Acts.12.2']
    ],
    refs:['Mark.1.19','Mark.3.17','Mark.5.37','Mark.9.1','Mark.10.37','Mark.10.39','Mark.14.33','Acts.12.2'],
    sources:[
      benedict('0621','James, the Greater','See how the Transfiguration and Gethsemane illuminate one another in James’s life.'),
      ['Church','USCCB · Acts 12, notes on verses 1–2','https://bible.usccb.org/bible/acts/12','Identify Agrippa I and the approximate date of the execution.'],
      ['Document','Flavius Josephus · Jewish Antiquities XIX.274–275 (AD 93–94)','https://lexundria.com/j_aj/19.274-19.291/wst','A first-century account of the agreement between Claudius and Agrippa.'],
      eusebius(2,'II.9','Find the story from Clement of Alexandria immediately after the quotation from Acts.'),
      fate(8,'This chapter concerns the son of Zebedee. Chapter 7 treats James, the brother of Jesus.'),
      ['Paper','Jan van Herwaarden · The origins of the cult of St James of Compostela (1980)','https://doi.org/10.1016/0304-4181(80)90026-3','A critical history of the traditions about James in Spain and their medieval development.']
    ]
  },
  {
    id:'john', name:'John', title:'Son of Zebedee and companion of Peter', aliases:'John the Apostle, John the Evangelist in tradition',
    bio:'Jesus gives John and his brother James the name Boanerges, which Mark explains as sons of thunder. When a Samaritan village refuses hospitality, the brothers want to call down fire. Jesus rebukes them. Luke later pairs John with Peter to prepare the Passover. In Acts the same pair go to the Temple to pray. When Samaria receives the word of God, the apostles in Jerusalem send Peter and John there.',
    context:'The Jerusalem community kept hours of prayer at the Temple. Acts places John and Peter there at the ninth hour, about three in the afternoon. Their encounter with a man unable to walk brings them before the council. Paul independently names John, Cephas and James as leaders who recognized his mission to the Gentiles.',
    tradition:'Catholic tradition identifies John with the beloved disciple who stood beside Mary at the cross. The Fourth Gospel leaves this disciple unnamed. Around AD 180, Irenaeus associated the disciple who reclined beside Jesus with a Gospel published in Ephesus. Scholars still debate how the eyewitness, the son of Zebedee and the final writer are related.',
    places:[
      ['Sea of Galilee','Scripture','Jesus finds John repairing nets in the boat with James.','Mark.1.19'],
      ['Capernaum','Scripture','John is present when Jesus visits the home of Andrew and Simon.','Mark.1.29'],
      ['Jerusalem','Scripture','John and Peter go to the Temple at the hour of prayer.','Acts.3.1'],
      ['Ephesus','Tradition','Irenaeus connects the publication of John’s Gospel with this city in Roman Asia.',null]
    ],
    refs:['Mark.3.17','Luke.9.54','Luke.22.8','John.19.26','John.21.24','Acts.3.1','Acts.8.14','Gal.2.9'],
    sources:[
      benedict('0705','John, son of Zebedee','Benedict discusses both the traditional identification of the beloved disciple and the question scholars raise.'),
      ['Document','Irenaeus · Against Heresies III.1.1 (c. AD 180)','https://www.newadvent.org/fathers/0103301.htm','A second-century account of John and the four Gospels.'],
      eusebius(3,'III.31','Polycrates of Ephesus describes the local memory of John in a letter to Victor of Rome.'),
      fate(9,'Assess the competing accounts of the end of John’s life.'),
      ['Book','Ismo Dunderberg · The Beloved Disciple in Conflict? (2006)','https://academic.oup.com/book/32896','Part two develops a literary interpretation of the beloved disciple. Compare the author’s proposal with Irenaeus.'],
      ['Paper','Molly Kluever · “What is that to you?” The Johannine Community’s Beloved Disciple (2020)','https://digitalcommons.csbsju.edu/obsculta/vol13/iss1/16/','A study of the unnamed disciple’s role in the community that received the Fourth Gospel.']
    ]
  },
  {
    id:'philip', name:'Philip', title:'The disciple who invited Nathanael', aliases:'Philip of Bethsaida, Philip the Apostle',
    bio:'Jesus finds Philip as he prepares to leave for Galilee. Philip soon finds Nathanael and tells him that the one promised by Moses and the prophets has come from Nazareth. When Nathanael objects, Philip invites him to see for himself. Later Jesus asks Philip where the disciples can buy bread for a crowd. Philip calculates the cost. At the Last Supper his request to see the Father draws a reply about who Jesus is.',
    context:'At Passover, pilgrims from the Greek world ask Philip to arrange a meeting with Jesus. Philip first consults Andrew, a fellow native of Bethsaida. John names the two men in the same order at the feeding of the crowd. Their Greek names may have made them approachable to the visitors. The Gospel leaves the reason open.',
    tradition:'In the late second century, Polycrates of Ephesus wrote that Philip of the Twelve lay buried at Hierapolis. His mention of Philip’s daughters raises a problem. Acts 21 describes daughters of Philip the evangelist, one of the Seven. Readers should keep the two Philips distinct when tracing the journeys of the early Church.',
    places:[
      ['Bethsaida','Scripture','John places Philip in the same hometown as Andrew and Peter.','John.1.44'],
      ['Sea of Galilee','Scripture','Across the lake Jesus asks Philip how to feed the approaching crowd.','John.6.5'],
      ['Jerusalem','Scripture','At the festival, pilgrims approach Philip to ask for an audience with Jesus.','John.12.21'],
      ['Hierapolis','Tradition','Polycrates names this city in Roman Asia as Philip’s resting place. The identity of the Philip remembered here is debated.',null]
    ],
    refs:['John.1.43','John.1.46','John.6.5','John.6.7','John.12.21','John.14.8','John.14.9','Acts.1.13'],
    sources:[
      benedict('0906','Philip, the Apostle','Consider the sequence of Philip’s questions and the answers Jesus gives him.'),
      ['Church','USCCB · John 12, notes on verses 20–22','https://bible.usccb.org/bible/john/12','The notes explain why the names and hometown of Philip and Andrew matter.'],
      eusebius(3,'III.31.2–5','Compare the letter from Polycrates about Philip of the Twelve with the reference to Philip the evangelist in Acts 21.'),
      fate(11,'Examine how the testimony for Philip’s death developed.'),
      beutler('This article explores Philip’s invitation to Nathanael and his role at the feast. In German with an English abstract.')
    ]
  },
  {
    id:'bartholomew', name:'Bartholomew', title:'One of the Twelve named beside Philip', aliases:'Bartholomaios, traditionally identified with Nathanael',
    bio:'Matthew, Mark and Luke name Bartholomew among the Twelve. Matthew includes him in the group Jesus sends to proclaim the kingdom and heal the sick. After the Ascension, Acts names him among the apostles who return to Jerusalem. He joins the women, Mary and the other disciples in prayer. These lists tell us where Bartholomew belonged in the earliest Christian community. The writers record no speech under his name.',
    context:'Bartholomew is a patronymic, a name that identifies a person through his father. The Synoptic Gospels place Bartholomew next to Philip. John tells how Philip introduced Nathanael of Cana to Jesus. Readers have used that shared connection to link the two names. No Gospel explicitly makes the identification.',
    tradition:'In the early fourth century Eusebius passed on a report that Bartholomew had left a text of Matthew in a land called India. The account reaches us through a story about the later teacher Pantaenus. It gives too little detail to reconstruct a route. In Rome a church on Tiber Island venerates relics attributed to Bartholomew.',
    places:[
      ['Jerusalem','Scripture','Acts names Bartholomew among the apostles gathered in an upper room after the Ascension.','Acts.1.13'],
      ['Cana','Tradition','John 21 names Cana as Nathanael’s hometown. Its link to Bartholomew depends on the traditional identification.',null],
      ['Rome','Tradition','The church of San Bartolomeo on Tiber Island preserves a medieval tradition about the apostle’s relics.',null]
    ],
    refs:['Matt.10.3','Mark.3.18','Luke.6.14','Acts.1.13','John.1.45','John.1.49','John.21.2'],
    sources:[
      benedict('1004','Bartholomew','Compare the name lists with John’s story of Nathanael, then read about the relics in Rome.'),
      eusebius(5,'V.10.3','Read the report about Pantaenus and the text of Matthew attributed to Bartholomew’s mission.'),
      fate(12,'This chapter reviews reports of Bartholomew’s final mission and death.'),
      ['Paper','Cecilia Antonelli · L’identificazione Bartolomeo-Natanaele (2021)','https://www.rivisteweb.it/doi/10.69071/109357','A study of the ancient identifications of Nathanael and their modern reception. In Italian with an English abstract.']
    ]
  },
  {
    id:'matthew', name:'Matthew', title:'Tax collector called from his post', aliases:'Matthew the publican, traditionally identified with Levi',
    bio:'In Matthew’s Gospel, Jesus sees Matthew sitting at a customs post. He calls him and Matthew gets up to follow. The next scene brings Jesus and his disciples to a meal with tax collectors and others regarded as sinners. When critics question the company he keeps, Jesus asks them to learn what mercy means. The list of the Twelve preserves Matthew’s occupation. Acts names him again among those who gather in Jerusalem after the Ascension.',
    context:'The setting of Matthew 9 points to Capernaum, a town on the shore of the Sea of Galilee. The passage leaves the goods and tolls unspecified. Mark and Luke name the man at the tax post Levi. Christian readers have often taken these as two names for one person. The Gospels leave the difference unexplained.',
    tradition:'Around AD 130, Papias of Hierapolis associated Matthew with a collection of sayings in a Hebrew form of speech. Eusebius preserves the fragment. The Church received the first Gospel under Matthew’s name. Scholars debate what Papias meant by the sayings and how they relate to the complete Gospel in Greek.',
    places:[
      ['Capernaum','Context','The preceding healing takes place in the town Jesus made his home. This places the call near Capernaum by inference.',null],
      ['Jerusalem','Scripture','Matthew joins the apostles who gather in prayer before Pentecost.','Acts.1.13'],
      ['Hierapolis','Context','Papias, bishop of this city in Asia Minor, is an early witness to the tradition of Matthew’s writing. This marker locates the witness.',null]
    ],
    refs:['Matt.9.9','Matt.9.10','Matt.9.13','Matt.10.3','Mark.2.14','Luke.5.27','Acts.1.13'],
    sources:[
      benedict('0830','Matthew, the tax collector','Follow Benedict’s reading of the call, the meal and Matthew’s association with the first Gospel.'),
      ['Church','USCCB · Matthew 9, notes on verses 1 and 9','https://bible.usccb.org/bible/matthew/9','Compare the setting and the names Matthew and Levi in the parallel stories.'],
      ['Church','USCCB · Introduction to Matthew','https://bible.usccb.org/bible/matthew/0','Read the account of the Greek Gospel’s sources, date and authorship.'],
      eusebius(3,'III.39.16','Read the fragment from Papias about Matthew directly after his discussion of Mark.'),
      fate(13,'Assess how much the accounts of Matthew’s death tell us about his later life.'),
      ['Paper','Michael J. Kok · The Patristic Traditions about the Evangelist Matthew (2020)','https://bibleinterp.arizona.edu/articles/patristic-traditions-about-evangelist-matthew','A scholarly essay with a bibliography on Matthew, Levi and the transmission of Papias’s testimony.']
    ]
  }
]
