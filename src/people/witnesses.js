// Gospel accounts, the Church’s reception and modern interpretations have different evidentiary roles.
const bethanyDecree = 'https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2021/02/02/210202c.html'
const gospelWomen = 'https://www.eerdmans.com/9780802849991/gospel-women/'
const sisters = 'https://www.jstor.org/stable/j.ctvr43m14'
const benedict = 'https://www.vatican.va/content/benedict-xvi/en/audiences/2007/documents/hf_ben-xvi_aud_20070214.html'

export default [
  {
    id:'mary', name:'Mary, Mother of Jesus', title:'Mother of God and disciple of her Son', aliases:'Blessed Virgin Mary, Our Lady, Theotokos',
    bio:'Gabriel visits Mary in Nazareth. She asks how she will conceive, accepts his message and goes to see Elizabeth. In the Magnificat she praises God for lifting up the lowly. Luke follows her to Bethlehem and the Temple in Jerusalem. At a wedding in Cana, Mary notices that the wine has run out and directs the servants to Jesus. John places her beside the cross. In Acts she prays with the disciples as they wait for the Holy Spirit.',
    context:'Mary’s family observed the law of Moses. Luke describes the offering of birds at the presentation of Jesus and the family’s annual Passover journey. Read those scenes alongside the Magnificat. Mary speaks as a daughter of Israel who understands the events of her life in light of God’s promises to Abraham.',
    tradition:'Around AD 180, Irenaeus compared Mary’s obedience with Eve’s disobedience. In 431 the Council of Ephesus upheld the title Theotokos, meaning God-bearer. The title answers a question about Jesus. The child Mary bore is the eternal Son who took human flesh. Catholic teaching does not say that his divinity began with Mary.',
    places:[
      ['Nazareth','Scripture','Gabriel brings the announcement to Mary in this Galilean town.','Luke.1.26'],
      ['Bethlehem','Scripture','Here Mary gives birth, wraps Jesus in cloths and lays him in a manger.','Luke.2.7'],
      ['Cana','Scripture','At a wedding Mary draws Jesus’ attention to the shortage of wine, then asks the servants to follow his instructions.','John.2.5'],
      ['Jerusalem','Scripture','Mary stands near the cross. Acts later places her in the community at prayer.','John.19.25'],
      ['Ephesus','Tradition','The council here upheld her title Mother of God in 431. The pin marks the council, without making a claim about her residence.',null]
    ],
    refs:['Luke.1.26','Luke.1.38','Luke.1.46','Luke.2.7','Luke.2.22','John.2.5','John.19.25','Acts.1.14'],
    sources:[
      ['Church','Catechism of the Catholic Church, §§484–511','https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_two/artcile_3/paragraph_2_conceived_by_the_power_of_the_holy_spirit_and_born_of_the_virgin_mary.html','Read §495 on divine motherhood and §494 on Mary’s free consent.'],
      ['Church','Benedict XVI, Mary, Mother of God (2008)','https://www.vatican.va/content/benedict-xvi/en/audiences/2008/documents/hf_ben-xvi_aud_20080102.html','Why the Council of Ephesus defended the title Theotokos.'],
      ['Document','Irenaeus, Against Heresies V.19 (second century)','https://www.newadvent.org/fathers/0103519.htm','An early Christian comparison of the responses of Eve and Mary.'],
      ['Book','Stephen J. Shoemaker, Mary in Early Christian Faith and Devotion (2016)','https://academic.oup.com/yale-scholarship-online/book/35723','Compare chapter 1 on the first two centuries with chapter 6 on Ephesus.'],
      ['Paper','Juraj Feník and Róbert Lapko, Annunciations to Mary in Luke 1–2 (2015)','https://doi.org/10.2143/BIB.96.4.3183435','The authors ask what the shepherds, Simeon and Jesus each reveal to Mary after Gabriel’s visit.']
    ]
  },
  {
    id:'magdalene', name:'Mary Magdalene', title:'Witness to the risen Christ', aliases:'Mary Magdalen, Mary of Magdala, Apostle of the Apostles',
    bio:'Luke introduces Mary after seven demons have left her. She travels with Jesus and helps support his ministry. Mark names her among those watching the crucifixion and records that she saw where Jesus was laid. John tells how she found the tomb open, alerted Peter and the other disciple, then stayed behind in tears. She mistook Jesus for the gardener until he spoke her name. He sent her to his brothers, and she told the disciples she had seen the Lord.',
    context:'The Gospels identify several women named Mary. The familiar name Mary of Magdala associates this disciple with a town on the Sea of Galilee. Scholars debate how early that association arose. Luke names her in chapter 8 but leaves the woman who anoints Jesus in chapter 7 unnamed. Luke gives no basis for assigning Mary a sexual history.',
    tradition:'Thomas Aquinas called her Apostle of the Apostles because she carried the news of the Resurrection to them. This title describes her mission on Easter morning. The lists of the Twelve form a separate group. In 2016 Pope Francis raised her observance on July 22 to a feast. The Roman calendar commemorates Mary of Bethany with her siblings on July 29.',
    places:[
      ['Galilee','Scripture','Mark recalls that Mary followed Jesus and helped provide for him in this region.','Mark.15.41'],
      ['Magdala','Tradition','A traditional association with her name. The Gospels never identify her birthplace.',null],
      ['Jerusalem','Scripture','Mary recognizes the risen Jesus when he calls her by name near the tomb.','John.20.16']
    ],
    refs:['Luke.8.2','Mark.15.40','Mark.15.41','Mark.15.47','John.20.1','John.20.16','John.20.17','John.20.18'],
    sources:[
      ['Church','Holy See, Feast of St. Mary Magdalene (2016)','https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2016/06/10/160610b.html','The official announcement of the change in liturgical rank.'],
      ['Church','Benedict XVI, Women at the Service of the Gospel (2007)',benedict,'Explains the title that Thomas Aquinas gave the first herald of Easter.'],
      ['Church','Congregation for Divine Worship, The Bethany memorial (2021)',bethanyDecree,'Addresses the long history of uncertainty over the identities of three women.'],
      ['Document','Augustine, Tractate 121 on John (early fifth century)','https://www.newadvent.org/fathers/1701121.htm','Follow Augustine’s reading of Mary’s tears and her recognition of Jesus.'],
      ['Book','Philip C. Almond, Mary Magdalene (2022)','https://doi.org/10.1017/9781009221702','Chapter 1 examines her identity before tracing later stories about her.'],
      ['Paper','Elizabeth Schrader and Joan E. Taylor, The Meaning of “Magdalene” (2021)','https://doi.org/10.15699/jbl.1404.2021.6','The authors review ancient evidence for several interpretations of her name.']
    ]
  },
  {
    id:'bethany', name:'Mary of Bethany', title:'Sister of Martha and Lazarus', aliases:'Mary of Bethania, sister of Lazarus',
    bio:'John introduces Mary as a sister of Lazarus and Martha. When Lazarus falls ill, the sisters send word to Jesus. By the time he arrives, Lazarus has died. Martha calls Mary, who goes to Jesus and falls at his feet. Her tears move him deeply. At a supper after Lazarus has been raised, Mary pours precious nard on Jesus’ feet and wipes them with her hair. Jesus connects the gift to his approaching burial.',
    context:'John locates Bethany about fifteen stadia, roughly three kilometres, from Jerusalem. Mourners come to console the sisters. The Gospel dates Jesus’ return to Bethany six days before Passover. Notice how a family meal after one man has left his tomb becomes the setting for a sign of another man’s coming burial.',
    tradition:'Catholic worship associates this Mary with the sister who listens to Jesus in Luke 10. Luke leaves the village unnamed. Augustine read her anointing of Jesus as an invitation to care for the poor. In 2021 the Roman calendar placed her alongside Martha and Lazarus on July 29, distinct from Mary Magdalene’s feast.',
    places:[
      ['Bethany','Scripture','John names the village and describes the fragrance that fills the house when Mary anoints Jesus.','John.12.3'],
      ['Jerusalem','Context','John measures the distance to the sisters’ home from Jerusalem. The city is the next setting of Jesus’ public entry.',null]
    ],
    refs:['Luke.10.39','Luke.10.42','John.11.1','John.11.18','John.11.32','John.12.1','John.12.3','John.12.7'],
    sources:[
      ['Church','Congregation for Divine Worship, Saints Martha, Mary and Lazarus (2021)',bethanyDecree,'The decree explains why the Roman calendar celebrates the siblings together.'],
      ['Document','Augustine, Tractate 50 on John (early fifth century)','https://www.newadvent.org/fathers/1701050.htm','In §§5–6 Augustine moves from the supper in Bethany to care for Christ’s poor.'],
      ['Book','Jennifer S. Wyant, Beyond Mary or Martha (2019)',sisters,'Traces how interpreters understood Mary’s listening as an act of discipleship.'],
      ['Paper','Francis J. Moloney, Can Everyone Be Wrong? (2003)','https://doi.org/10.1017/S0028688503000274','A close reading of John 11–12 asks how the anointing changes our reading of Mary’s grief.']
    ]
  },
  {
    id:'martha', name:'Martha of Bethany', title:'Host and witness to the resurrection of Lazarus', aliases:'Martha of Bethania, sister of Mary and Lazarus',
    bio:'In Luke, Martha welcomes Jesus into her home and asks him to tell her sister to help with the work. Jesus calls Martha by name twice and addresses her worries. John gives her a long conversation with Jesus after Lazarus dies. She goes out to meet him, speaks openly of her loss and confesses him as the Christ, the Son of God. At the tomb she raises a practical objection to moving the stone. Later she serves at a supper with Lazarus alive at the table.',
    context:'John sets Martha’s exchange with Jesus amid the visits of mourners. She speaks first of the resurrection on the last day. Jesus then asks her to respond to his claim that he himself is the resurrection and the life. Read her answer before the miracle. Martha makes her confession while her brother is still in the tomb.',
    tradition:'In the early fifth century Augustine examined the order of Martha’s questions and her confession. Later Christians often read the sisters as figures of service and contemplation. The Roman decree of 2021 honors both forms of discipleship, retaining July 29 as the date of Martha’s memorial while including Mary and Lazarus.',
    places:[
      ['Bethany','Scripture','Martha goes out to meet Jesus before he enters the village. She tells him what she believes about his identity.','John.11.27'],
      ['Jerusalem','Context','Jerusalem was a short walk from the village. John describes many visitors coming to comfort the bereaved sisters.',null]
    ],
    refs:['Luke.10.38','Luke.10.40','Luke.10.41','John.11.21','John.11.25','John.11.27','John.11.39','John.12.2'],
    sources:[
      ['Church','Congregation for Divine Worship, Saints Martha, Mary and Lazarus (2021)',bethanyDecree,'Read the Church’s account of friendship and hospitality in Bethany.'],
      ['Document','Augustine, Tractate 49 on John (early fifth century)','https://www.newadvent.org/fathers/1701049.htm','Begin at §13 for the conversation between Martha and Jesus.'],
      ['Book','Jennifer S. Wyant, Beyond Mary or Martha (2019)',sisters,'Explores the history of Christian arguments about service and contemplation.'],
      ['Paper','Amber M. Dillon, Martha’s Lament in the Gospel of John (online 2026)','https://doi.org/10.1017/S0028688524000468','Compares the conversation in John 11 with Israel’s poetry of lament.']
    ]
  },
  {
    id:'joanna', name:'Joanna', title:'Supporter of Jesus and witness at the tomb', aliases:'Joanna, wife of Chuza (Chusa)',
    bio:'Luke names Joanna twice. She first appears beside Mary Magdalene and Susanna among women who travel with Jesus and the Twelve. They use their own resources to meet the needs of the mission. Luke identifies her husband, Chuza, as Herod’s steward. Joanna reappears on the morning of the Resurrection. She is among the women who bring the apostles the news of the empty tomb and the message they heard there. The apostles initially dismiss the report.',
    context:'Herod Antipas governed Galilee and Peraea under Roman authority. The Jewish historian Josephus records how he fortified Sepphoris and later built Tiberias. Chuza’s position links Joanna’s household to this ruler. Luke gives neither her address nor the details of her finances. Her ability to contribute to the group is clearer than her precise social rank.',
    tradition:'In the second century Tatian included Joanna by name in his retelling of the four Gospels. His account draws on Luke. In 2007 Benedict XVI highlighted her material support for the mission. Some modern writers identify her with Junia in Romans 16. The proposal remains unconfirmed, and neither text supplies both names.',
    places:[
      ['Galilee','Scripture','Luke includes Joanna among the women traveling with Jesus. The Easter messengers later recall what he told them in Galilee.','Luke.24.6'],
      ['Sepphoris','Context','Josephus describes a center of power for the ruler whose steward was Joanna’s husband. Her residence is unknown.',null],
      ['Jerusalem','Scripture','Joanna is named among the women who bring the news from the tomb to the apostles.','Luke.24.10']
    ],
    refs:['Luke.3.1','Luke.8.1','Luke.8.3','Luke.24.6','Luke.24.9','Luke.24.10','Luke.24.11'],
    sources:[
      ['Church','Benedict XVI, Women at the Service of the Gospel (2007)',benedict,'Places Joanna among the women whose contributions sustained the mission.'],
      ['Document','Josephus, Jewish Antiquities XVIII.27 and 36–38 (first century)','https://www.biblical.ie/page.php?fl=josephus/Antiquities/AJE18','A Jewish historian describes the cities of Antipas. He gives political background without naming Joanna.'],
      ['Document','Tatian, Diatessaron XVI.19–21 (second century)','https://www.newadvent.org/fathers/100216.htm','An early Gospel harmony preserves the list of women who supported Jesus.'],
      ['Book','Richard Bauckham, Gospel Women (2002)',gospelWomen,'The chapter on Joanna explores the proposed connection to Junia. Read it as a hypothesis.'],
      ['Paper','Piotr Blajer, The Women Who Followed Jesus (2026)','https://doi.org/10.15633/pch.16101','Examines why Luke introduces Joanna, Mary and Susanna during the public ministry.']
    ]
  },
  {
    id:'salome', name:'Salome', title:'Galilean disciple at the cross and tomb', aliases:'Salome of Mark’s Gospel',
    bio:'Mark names Salome among the women watching the crucifixion from a distance. He looks back to their time in Galilee, where they followed Jesus and cared for him. After the Sabbath, Salome joins Mary Magdalene and Mary the mother of James in buying spices to anoint his body. As they approach the tomb, they wonder who can move the stone. Inside, a young man announces the Resurrection and tells them to take the news to the disciples and Peter.',
    context:'Mark gives a precise sequence. He names Salome at the cross and on the morning after the Sabbath. When he describes the burial itself, he names two Marys as witnesses. Reading the three lists separately helps explain how we know who saw where the body was laid and who later brought spices.',
    tradition:'Matthew names the mother of the sons of Zebedee where Mark names Salome. Comparing the two lists led many readers to identify Salome as the mother of James and John. Neither Gospel makes the identification explicit. Augustine compared the accounts around AD 400. A few early manuscripts also differ over the names at the tomb.',
    places:[
      ['Galilee','Scripture','Mark recalls the women’s discipleship in Galilee as he introduces them at the cross.','Mark.15.41'],
      ['Capernaum','Context','Mark places the visit to Capernaum just after the call of Zebedee’s sons. The text gives no home address for Salome.',null],
      ['Jerusalem','Scripture','Salome and the two Marys buy spices after the Sabbath and visit the tomb early the next morning.','Mark.16.1']
    ],
    refs:['Mark.15.40','Mark.15.41','Mark.15.47','Mark.16.1','Mark.16.2','Mark.16.6','Mark.16.7','Matt.27.56'],
    sources:[
      ['Church','Benedict XVI, Women at the Service of the Gospel (2007)',benedict,'Follow the references to Mark and Matthew on the women who stayed through the Passion.'],
      ['Document','Augustine, Harmony of the Gospels III.21 (around AD 400)','https://www.newadvent.org/fathers/1602321.htm','Presents the lists of witnesses at the cross side by side.'],
      ['Document','James F. Driscoll, Salome, Catholic Encyclopedia (1912)','https://www.newadvent.org/cathen/13403a.htm','An example of the traditional argument for identifying her with the mother of Zebedee’s sons.'],
      ['Book','Richard Bauckham, Gospel Women (2002)',gospelWomen,'The study of Salome examines her place in early traditions.'],
      ['Paper','Elizabeth Schrader Polczer, Was Salome at the Markan Tomb? (2022)','https://www.fdr.uni-hamburg.de/record/12443','An open-access examination of witnesses to the text of Mark 16:1 that omit Salome’s name.']
    ]
  },
  {
    id:'lydia', name:'Lydia of Thyatira', title:'Merchant and host of the church at Philippi', aliases:'Lydia of Philippi, seller of purple',
    bio:'On the Sabbath, Paul and his companions meet a group of women gathered for prayer beside a river outside Philippi. Lydia, a dealer in purple goods from Thyatira, listens. Acts says the Lord opens her heart to Paul’s words. After she and her household receive baptism, she insists that the visitors stay in her home. When Paul and Silas leave prison, they return there, encourage the believers and depart.',
    context:'Thyatira lay in western Asia Minor. Philippi was a Roman colony in Macedonia, across the Aegean. Lydia’s story connects these two regions through commerce and faith. A merchant able to host travelers had resources, but Acts leaves open the size of her business, the source of her dyes and the composition of her household.',
    tradition:'Around AD 400 John Chrysostom distinguished what God did in opening Lydia’s heart from what she did in listening and welcoming the missionaries. Pope Francis returned to her example in 2019. He saw a pattern in the story. Once Lydia receives the Gospel, she opens her home to others.',
    places:[
      ['Thyatira','Scripture','Acts names this city in Asia Minor as Lydia’s place of origin.','Acts.16.14'],
      ['Philippi','Scripture','Here Lydia receives baptism with her household. Her home later welcomes believers after Paul and Silas leave prison.','Acts.16.15'],
      ['Rome','Context','Philippi was a Roman colony. Paul invokes his Roman citizenship before returning to Lydia’s house. Acts records no journey to Rome by Lydia.',null]
    ],
    refs:['Acts.16.12','Acts.16.13','Acts.16.14','Acts.16.15','Acts.16.37','Acts.16.40'],
    sources:[
      ['Church','Francis, General Audience on Acts 16 (2019)','https://www.vatican.va/content/francesco/en/audiences/2019/documents/papa-francesco_20191030_udienza-generale.html','Read the reflection on baptism and the welcome Lydia offers the apostles.'],
      ['Document','John Chrysostom, Homily 35 on Acts (around AD 400)','https://www.newadvent.org/fathers/210135.htm','A preacher reads Acts 16 through the relationship between divine grace and human response.'],
      ['Book','Richard S. Ascough, Lydia, Paul’s Cosmopolitan Hostess (2009)','https://books.google.com/books/about/Lydia.html?id=rFzI3wTyNNkC','Explores possible homes, work and social connections in Philippi.'],
      ['Paper','J. Isaak, Lydia’s Story (2005)','https://doi.org/10.26443/arc.v33i.689','A theological reading of conversion and hospitality in Acts 16:11–15.']
    ]
  }
]
