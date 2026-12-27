// Distinguish named appearances from scenes about the group and later local memories.
const audience = day => 'https://www.vatican.va/content/benedict-xvi/en/audiences/' + day.slice(0,4) + '/documents/hf_ben-xvi_aud_' + day + '.html'
const eusebius = 'https://www.newadvent.org/fathers/250101.htm'
const luke = 'https://bible.usccb.org/bible/luke/6'
const acts = 'https://bible.usccb.org/bible/acts/1'
const martyrdom = (chapter, note) => ['Book', 'Sean McDowell · The Fate of the Apostles, 2nd ed. (2025), ch. ' + chapter, 'https://doi.org/10.4324/9781003442301', note]

export default [
  {
    id: 'thomas', name: 'Thomas', title: 'The disciple who asked to see the wounds', aliases: 'Didymus, the Twin',
    bio: 'When Jesus decides to return to Judea after Lazarus dies, Thomas urges the disciples to go with him, even if they die there. At supper he asks how they can know the way if they do not know the destination. He misses the first appearance of the risen Jesus to the gathered disciples. Eight days later Jesus invites Thomas to examine his wounds. Thomas answers by confessing Jesus as his Lord and God. John leaves open whether Thomas touched the wounds.',
    context: 'The risks of returning to Judea give Thomas’s courage a setting. Earlier in John, opponents in Jerusalem had picked up stones against Jesus. Bethany, the home of Lazarus, stood close to that city. Read the warning in John 11 alongside Thomas’s reply. His willingness to go comes before his better-known questions.',
    tradition: 'India’s Saint Thomas Christians trace their beginnings to this apostle. The third-century Acts of Thomas tells of a mission to India. Eusebius, writing in the early fourth century, preserves a tradition about Parthia. These sources show how different communities remembered Thomas. They cannot establish a precise itinerary or arrival date.',
    places: [
      ['Bethany','Scripture','This is the destination of the journey Thomas urges his friends to make. John does not locate the conversation in the village.','John.11.16'],
      ['Jerusalem','Scripture','Acts names Thomas among the apostles gathered in the upper room after the Ascension.','Acts.1.13'],
      ['Sea of Galilee','Scripture','John names Thomas among the seven disciples at the lake, which he calls the Sea of Tiberias.','John.21.2'],
      ['Edessa','Tradition','In the account Eusebius preserves, Thomas sends Thaddeus to Edessa. The story places the messenger here and gives Thomas the role of sender.',null]
    ],
    refs: ['John.11.8','John.11.16','John.14.5','John.20.24','John.20.27','John.20.28','John.20.29','John.21.2'],
    sources: [
      ['Church','Benedict XVI · Thomas, the Twin (2006)',audience('20060927'),'Read the three conversations in John together, from the journey to Bethany to the confession of faith.'],
      ['Document','Acts of Judas Thomas, first act (third century)','https://earlychristianwritings.com/fathers/apocryphal_acts_07_judas_thomas.html','This noncanonical account imagines how Thomas came to travel to India. The link opens an English translation from 1871.'],
      ['Document','Eusebius · Church History I.13 (early fourth century)',eusebius,'Follow the story of King Abgar and the messenger whom Thomas sends to Edessa.'],
      ['Document','Eusebius · Church History III.1 (early fourth century)','https://www.newadvent.org/fathers/250103.htm','The opening chapter names Parthia as Thomas’s traditional mission field.'],
      ['Book','Robert Eric Frykenberg · Christianity in India (2008)','https://academic.oup.com/book/25579','Chapter 4 examines the Thomas Christians and their traditions of origin.'],
      ['Paper','Frank Bosman · To Touch or to Be Touched (2022)','https://doi.org/10.2478/perc-2022-0021','Compare how artists and writers answer the question that John leaves open about touching the wounds.']
    ]
  },
  {
    id: 'james-alphaeus', name: 'James son of Alphaeus', title: 'One of two men named James among the Twelve', aliases: 'James of Alphaeus, James the Lesser in Catholic tradition',
    bio: 'Matthew, Mark and Luke all name James by his father, Alphaeus. This distinguishes him from James, the son of Zebedee. Mark describes the work Jesus gave the Twelve. They traveled in pairs, called people to repentance and anointed the sick with oil. Mark leaves the pairs unnamed. After the Ascension, Acts again names James son of Alphaeus among the apostles who gather in Jerusalem and pray with Mary and the other disciples.',
    context: 'Names recur in the families and villages of first-century Galilee. A father’s name could distinguish one James from another. Mark also mentions a Mary whose son he calls James the Less at the Crucifixion. He gives no father’s name there. Compare the names in Mark 3 and Mark 15 before connecting the two passages.',
    tradition: 'Around 383, Jerome argued that James the Less was the son of Alphaeus while defending Mary’s perpetual virginity. Some traditions also identify the apostle with James, the leader in Jerusalem whom Paul calls the Lord’s brother. Benedict XVI acknowledges the dispute. The role of that James at the council in Acts 15 cannot be assigned to this apostle with certainty.',
    places: [
      ['Capernaum','Scripture','Mark places the Twelve in a house where Jesus explains that leadership means serving everyone. James belongs to this group.','Mark.9.34'],
      ['Mount of Olives','Scripture','Acts describes the apostles returning from this hill and lists James son of Alphaeus among them in the next verse.','Acts.1.12'],
      ['Jerusalem','Scripture','The upper-room list names both Jameses. Read the names slowly and notice where Luke adds a father’s name.','Acts.1.13']
    ],
    refs: ['Matt.10.3','Mark.3.18','Mark.6.7','Mark.6.13','Luke.6.15','Mark.15.40','Acts.1.13','Acts.1.14'],
    sources: [
      ['Church','Benedict XVI · James, the Lesser (2006)',audience('20060628'),'The Pope explains the difficulty of identifying the apostle with the leader in Jerusalem.'],
      ['Document','Jerome · Against Helvidius (c. 383)','https://www.newadvent.org/fathers/3007.htm','Find the discussion of Mary of Clopas and the sons of Zebedee and Alphaeus to follow Jerome’s argument.'],
      ['Document','John Chrysostom · Homily 32 on Matthew (late fourth century)','https://www.newadvent.org/fathers/200132.htm','The preacher notices how Matthew distinguishes disciples who share the same name.'],
      martyrdom(15,'Compare the evidence for the death of James son of Alphaeus with the separate treatments of the other men named James in chapters 7 and 8.'),
      ['Paper','Mark A. Chancey · Galilean Names in the First Century CE (2005)','https://doi.org/10.1017/CBO9780511487910.011','This research appendix to Greco-Roman Culture and the Galilee of Jesus lists the names in Jesus’s family and among his disciples separately.']
    ]
  },
  {
    id: 'jude', name: 'Jude Thaddaeus', title: 'The apostle who asked about the world', aliases: 'Thaddeus, Judas of James, Jude',
    bio: 'At the Last Supper, a disciple named Judas asks why Jesus will reveal himself to the disciples and not to the world. John takes care to distinguish him from Judas Iscariot. Jesus replies by describing a home that he and the Father will make with the person who loves him and keeps his word. Catholic tradition identifies this disciple as Jude. Acts lists Judas of James among the apostles praying in Jerusalem after the Ascension.',
    context: 'Matthew and Mark list Thaddaeus. Luke lists Judas of James. Even English Bibles differ in how they express the family relationship in Luke 6:16. The Douay–Rheims reads “brother of James” and the New American Bible reads “son of James.” The way each translator supplies the relationship matters when comparing men with similar names.',
    tradition: 'The tradition of Jude Thaddaeus brings two apostolic names together. The early fourth-century historian Eusebius also tells of a Thaddeus who went to Edessa, but places him among the seventy disciples. A separate question concerns the Letter of Jude. Its author calls himself James’s brother. The US bishops’ introduction favors a relative of Jesus over the apostle.',
    places: [
      ['Jerusalem','Scripture','At the farewell meal, Judas asks about Jesus revealing himself. John explicitly rules out Iscariot.','John.14.22'],
      ['Mount of Olives','Scripture','Luke describes the disciples following Jesus here after supper. He names the apostles as a group at the meal.','Luke.22.39'],
      ['Capernaum','Scripture','The Twelve, including Thaddaeus in Mark’s list, learn about receiving a child in Jesus’s name.','Mark.9.35'],
      ['Edessa','Tradition','The Thaddeus in the story of King Abgar belongs to the seventy in Eusebius. This pin marks a related tradition whose identification with Jude is uncertain.',null]
    ],
    refs: ['Matt.10.3','Mark.3.18','Luke.6.16','John.14.22','John.14.23','Acts.1.13','Acts.1.14'],
    sources: [
      ['Church','Benedict XVI · Simon and Jude (2006)',audience('20061011'),'Read how Catholic tradition connects the name Thaddaeus with the question at supper.'],
      ['Church','USCCB · Luke 6',luke,'Compare the family relationship in verse 16 with the Douay–Rheims reading.'],
      ['Church','USCCB · Introduction to the Letter of Jude','https://bible.usccb.org/bible/jude/0','The editors weigh the evidence for who is meant by the description of Jude as James’s brother.'],
      ['Document','Eusebius · Church History I.12–13 (early fourth century)',eusebius,'Read the transition between the list of the seventy and the story of the mission to Edessa.'],
      martyrdom(16,'The chapter on Thaddeus assesses accounts of his later life and death.'),
      ['Paper','William H. P. Hatch · The Apostles in the New Testament and in the Ecclesiastical Tradition of Egypt (1928)','https://doi.org/10.1017/S0017816000033034','This historical study begins with the differences among the four biblical lists of apostles.']
    ]
  },
  {
    id: 'simon', name: 'Simon the Zealot', title: 'The other Simon among the Twelve', aliases: 'Simon Zelotes, Simon the Cananaean',
    bio: 'Luke places Simon beside James son of Alphaeus when Jesus chooses the Twelve after a night of prayer. Simon shares in their commission to announce the kingdom of God and heal the sick. His name appears again in the upper room in Jerusalem alongside Peter, the other Simon. The Gospels record no speech by Simon the Zealot. His presence in these lists is the firmest evidence for his life.',
    context: 'The Cananaean in Matthew and Mark and the Zealot in Luke are two ways of expressing zeal. The name alone cannot tell us whether Simon belonged to a political faction. The Zealots became prominent in the Jewish revolt against Rome beginning in AD 66. Scholars debate whether that organized group already existed during Jesus’s ministry.',
    tradition: 'The second-century Gospel harmony known as the Diatessaron preserves the designation Zealot in its list. Later Christians proposed several different mission fields for Simon. A Latin account pairs his ministry with Jude in Persia. Other accounts place him near the Black Sea or in Egypt. No reliable sequence of journeys unites these stories.',
    places: [
      ['Capernaum','Scripture','In this lakeside town Jesus asks the Twelve whether they too will leave. Peter speaks for the group that includes the other Simon.','John.6.68'],
      ['Mount of Olives','Scripture','The opening of Acts places the apostolic group on the return journey from this hill. The next verse identifies both Simons.','Acts.1.12'],
      ['Jerusalem','Scripture','Luke names Simon Zelotes among those gathered in the upper room. The group perseveres together in prayer.','Acts.1.13']
    ],
    refs: ['Matt.10.4','Mark.3.18','Luke.6.13','Luke.6.15','Luke.9.2','Luke.9.6','Acts.1.13','Acts.1.14'],
    sources: [
      ['Church','Benedict XVI · Simon and Jude (2006)',audience('20061011'),'Consider what Simon and Matthew the tax collector might have had to learn about each other.'],
      ['Church','USCCB · Luke 6, note on verse 15',luke,'The note explains the historical problem with assuming membership in a later political movement.'],
      ['Document','Tatian · Diatessaron §8 (second century)','https://www.newadvent.org/fathers/100208.htm','This early work combines Gospel passages into one narrative. Compare its apostolic list with Matthew’s.'],
      ['Document','John Chrysostom · Homily 32 on Matthew (late fourth century)','https://www.newadvent.org/fathers/200132.htm','See how the preacher distinguishes Simon Peter from the second Simon in Matthew 10.'],
      martyrdom(17,'This chapter examines the traditions about Simon’s death and the strength of their evidence.'),
      ['Book','Klemens Löffler · St. Simon the Apostle, The Catholic Encyclopedia (1912)','https://www.newadvent.org/cathen/13796b.htm','This older reference entry catalogs conflicting traditions about his mission.'],
      ['Paper','Kirsopp Lake · Simon Zelotes (1917)','https://doi.org/10.1017/S0017816000000584','Lake tests the political interpretation of Simon’s name against the chronology in Josephus.']
    ]
  },
  {
    id: 'judas', name: 'Judas Iscariot', title: 'The member of the Twelve who betrayed Jesus', aliases: 'Judas, son of Simon Iscariot',
    bio: 'The Gospels include Judas in the Twelve from the start. John says he kept the common purse and objected when Mary anointed Jesus at Bethany. Matthew tells how Judas agreed to hand Jesus over for thirty pieces of silver. At Gethsemane he identified him to the arresting party with a kiss. When he saw that Jesus had been condemned, Judas returned the money and admitted that he had betrayed innocent blood. Matthew then recounts his death.',
    context: 'The Passover crowds made a public arrest difficult. Luke says that Judas looked for a moment away from the crowd. In Matthew, the chief priests use the returned silver to buy a burial place for strangers. Acts also connects Judas with a field near Jerusalem. Compare how each author explains the name Field of Blood and the death of Judas.',
    tradition: 'Around AD 180, Irenaeus criticized a work called the Gospel of Judas that gave the betrayal a different meaning. Scholars also study a surviving Coptic text with that title. These sources illuminate later disputes over Judas. They supply no eyewitness testimony from him. Benedict XVI reflects on freedom, betrayal and the possibility of repentance.',
    places: [
      ['Bethany','Scripture','At a meal in the village of Lazarus, Judas challenges the cost of the perfume Mary uses to anoint Jesus.','John.12.4'],
      ['Jerusalem','Scripture','Matthew describes Judas returning the silver and throwing it into the Temple.','Matt.27.5'],
      ['Gethsemane','Scripture','Judas arrives with an armed group and greets Jesus with the agreed signal.','Matt.26.49']
    ],
    refs: ['Matt.10.4','John.12.6','Matt.26.15','Luke.22.6','John.13.30','Matt.26.49','Matt.27.3','Acts.1.18'],
    sources: [
      ['Church','Benedict XVI · Judas and Matthias (2006)',audience('20061018'),'The Pope weighs proposed motives and reflects on the response to a grave failure.'],
      ['Church','USCCB · Matthew 27 and notes','https://bible.usccb.org/bible/matthew/27','Read verses 3–10 on the silver and the purchase of the field.'],
      ['Church','USCCB · Acts 1 and notes',acts,'The note on verses 18–19 considers the other account of Judas’s death.'],
      ['Document','Irenaeus · Against Heresies I.31.1 (c. 180)','https://www.newadvent.org/fathers/0103131.htm','Irenaeus gives an early, critical report of a text circulating under Judas’s name.'],
      ['Book','David Brakke · The Gospel of Judas (2022)','https://yalebooks.yale.edu/book/9780300173260/the-gospel-of-judas/','This critical translation and commentary examines the later, noncanonical Coptic text.'],
      ['Paper','Fergus J. King · Betrayal or Blasphemy? (2019)','https://doi.org/10.1177/0146107919877641','King examines the language of handing Jesus over across the Gospel accounts.']
    ]
  },
  {
    id: 'matthias', name: 'Matthias', title: 'Chosen to complete the Twelve', aliases: 'Matthias the Apostle',
    bio: 'Matthias first appears by name when Peter asks the community to fill the place left by Judas. The candidate must have accompanied Jesus’s followers from John’s baptism through the Ascension and must join them as a witness to the Resurrection. The community proposes Matthias and Joseph Barsabbas, also called Justus. They pray for the Lord to reveal his choice, then cast lots. The lot falls to Matthias, and he joins the eleven before Pentecost.',
    context: 'Why restore the number twelve? At the Last Supper Jesus connects the apostles with Israel’s twelve tribes. In Jerusalem Peter appeals to the Psalms to explain the vacant office. The community first identifies qualified witnesses and prays. Only then does it cast lots, a practice with precedents in Israel’s Scriptures.',
    tradition: 'In the early fourth century Eusebius reports a tradition that both candidates had belonged to the seventy disciples. Acts gives neither man that title. In Germany, the Benedictine abbey in Trier records local devotion to Matthias since the eleventh century. Its shrine belongs to the history of his veneration. His later missionary journeys remain uncertain.',
    places: [
      ['Jerusalem','Scripture','After the apostles return to Jerusalem, Matthias and Joseph are put forward as candidates. Acts describes the choice without identifying a specific building.','Acts.1.23'],
      ['Mount of Olives','Context','The apostles return from this hill before the election. Peter gives the Ascension as the endpoint of the period a candidate must have witnessed.',null],
      ['Trier','Tradition','The Benedictine abbey preserves a medieval tradition of venerating Matthias’s relics. The tradition concerns his relics and leaves his own travel route open.',null]
    ],
    refs: ['Luke.22.30','Acts.1.20','Acts.1.21','Acts.1.22','Acts.1.23','Acts.1.24','Acts.1.26','Acts.2.14'],
    sources: [
      ['Church','Benedict XVI · Judas and Matthias (2006)',audience('20061018'),'The concluding paragraphs address the election and the significance of Matthias’s fidelity.'],
      ['Church','USCCB · Luke 6, note on verse 13',luke,'The note connects the choice of the Twelve, the twelve tribes and the replacement of Judas.'],
      ['Document','Eusebius · Church History I.12.3 (early fourth century)',eusebius,'Eusebius records a tradition about both candidates and the seventy disciples.'],
      ['Church','Benedictine Abbey of St. Matthias, Trier','https://abteistmatthias.de/matthiasverehrung/','The community explains its local history of devotion to Matthias in German.'],
      martyrdom(18,'This chapter considers the competing accounts of Matthias’s fate after the events in Acts.'),
      ['Paper','David G. Monaco · The Choice of Matthias in Acts 1:15–26 (2017)','https://doi.org/10.14712/23363398.2017.24','Monaco examines who the community addresses in prayer and the biblical background to casting lots.']
    ]
  },
  {
    id: 'paul', name: 'Paul', title: 'Apostle to the Gentiles', aliases: 'Saul of Tarsus, Paul of Tarsus',
    bio: 'Paul describes himself as a Jew from Tarsus who persecuted the Church. As he approaches Damascus, the risen Jesus calls him by name. Ananias comes to him in the city, and Saul receives baptism. Barnabas later seeks him out for the work in Antioch. Paul travels, works at his trade and writes to Christian communities. He grounds his apostleship in the risen Christ’s appearance to him and his call to preach among the Gentiles. He joined the mission after the original Twelve had begun their work.',
    context: 'Paul worked across the Jewish, Greek and Roman worlds of the first century. Acts introduces his two names together during the mission to Cyprus. At Corinth his trade brings him into the household of Aquila and Priscilla, who had left Italy under Claudius. The workshop helps explain why Paul’s letters discuss manual labor and financial support.',
    tradition: 'Acts ends with Paul teaching under guard in Rome. Near the end of the first century, the Roman church’s letter to Corinth recalls his suffering and death. Eusebius, writing in the early fourth century, records the tradition of his beheading in Rome under Nero. The sources leave the exact year of his death uncertain.',
    places: [
      ['Tarsus','Scripture','In a speech in Jerusalem, Paul identifies Tarsus in Cilicia as his birthplace.','Acts.22.3'],
      ['Damascus','Scripture','Ananias visits Saul in the city, lays hands on him and calls him brother.','Acts.9.17'],
      ['Antioch','Scripture','Barnabas and Saul teach here for a year. Acts places the first use of the name Christians in this city.','Acts.11.26'],
      ['Corinth','Scripture','Paul shares the trade of Aquila and Priscilla and stays with them.','Acts.18.3'],
      ['Rome','Scripture','Paul receives visitors in rented quarters for two years. The book of Acts ends with his preaching.','Acts.28.30']
    ],
    refs: ['Acts.9.3','Acts.9.18','Acts.13.9','Gal.1.16','1Cor.15.8','Acts.18.3','Acts.28.16','Acts.28.31'],
    sources: [
      ['Church','Benedict XVI · Life of Saint Paul Before and After Damascus (2008)',audience('20080827'),'Trace Paul’s movements between Mediterranean cities and the cultures he encountered.'],
      ['Church','Benedict XVI · St Paul’s Conversion (2008)',audience('20080903'),'Compare the narratives in Acts with Paul’s recollections in his own letters.'],
      ['Church','Benedict XVI · St Paul’s Martyrdom and Heritage (2009)',audience('20090204'),'This audience reviews the evidence for Paul’s death and the later Roman traditions.'],
      ['Document','First Clement, chapter 5 (late first century)','https://www.newadvent.org/fathers/1010.htm','Read how the Roman church remembers the endurance of Peter and Paul in a letter addressed to Corinth.'],
      ['Document','Eusebius · Church History II.25 (early fourth century)','https://www.newadvent.org/fathers/250102.htm','Section 5 preserves the Roman tradition about Paul’s execution.'],
      ['Book','Paula Fredriksen · Paul – The Pagans’ Apostle (2017)','https://yalebooks.yale.edu/book/9780300231366/paul/','Fredriksen interprets Paul’s mission among Gentiles in the setting of first-century Judaism.'],
      ['Paper','Joel N. Lohr · He Identified with the Lowly and Became a Slave to All (2007)','https://scholarlycommons.pacific.edu/ed-facarticles/24/','This article examines the relationship between tentmaking and Paul’s missionary work in Corinth.']
    ]
  }
]
