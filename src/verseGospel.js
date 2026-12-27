// Verse IDs and comparison verses follow the bundled Douay-Rheims.
// Source labels use the cited edition’s numbering, especially in John 6.
const catechism={
  "merit": "https://www.vatican.va/content/catechism/en/part_three/section_one/chapter_three/article_2/iii_merit.html",
  "faith": "https://www.vatican.va/content/catechism/en/part_three/section_one/chapter_one/article_7/ii_the_theological_virtues.index.html",
  "providence": "https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_one/article_1/paragraph_4_the_creator.index.html",
  "mary": "https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_two/artcile_3/paragraph_2_conceived_by_the_power_of_the_holy_spirit_and_born_of_the_virgin_mary.html",
  "baptism": "https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_one/article_1/i_what_is_this_sacrament_called.html",
  "communion": "https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_one/article_3/vi_the_paschal_banquet.html",
  "offering": "https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_one/article_3/v_the_sacramental_sacrifice_thanksgiving_memorial_presence.index.html",
  "judgment": "https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_two/article_7/ii_to_judge_the_living_and_the_dead.html",
  "jesus": "https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_two/article_2/i_jesus.index.html",
  "christ": "https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_two/article_2/ii_christ.html",
  "son": "https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_two/article_2/iii_the_only_son_of_god.html"
}
const ccc=(page,paragraphs)=>['Catechism of the Catholic Church · '+paragraphs,catechism[page]]
const augustine=n=>['St Augustine · Tractate '+n+' on John','https://www.newadvent.org/fathers/1701'+String(n).padStart(3,'0')+'.htm']
const bishops=(book,chapter,verses)=>['USCCB · '+book+' '+chapter+':'+verses,'https://bible.usccb.org/bible/'+book.toLowerCase()+'/'+chapter]
const john=(chapter,verses)=>bishops('John',chapter,verses)
const matthew=verses=>bishops('Matthew',16,verses)
const luke=verses=>bishops('Luke',1,verses)

const romans=verses=>bishops('Romans',8,verses)
const phil=verses=>bishops('Philippians',4,verses)
const james=verses=>bishops('James',2,verses)

export default {
  // The prologue
  'John.1.1': [
    'John borrows the opening words of Genesis. At the moment creation begins, the Word already exists. The Greek term Logos recalls the way God speaks things into being. John distinguishes the Word from the Father and says that the Word is God.',
    'Gen.1.1', 'Genesis tells us what God created at the beginning, while John asks who was already there.',
    ...john(1,'1–3')
  ],
  'John.1.2': [
    'Why repeat the opening line? “The same” gathers the claims of verse 1 around one person. The Son who enters history as Jesus already shared life with the Father before history began.',
    'John.17.5', 'On the eve of his death, Jesus speaks to his Father about the glory they shared before creation.',
    ...john(1,'1–2')
  ],
  'John.1.3': [
    'John makes the same point twice, first about everything and then about even the smallest exception. Augustine asks how the Word could belong to the things he made. This is why the Church can confess that the Son is uncreated.',
    'Col.1.16', 'Paul includes even invisible powers among the things that owe their existence to Christ.',
    ...augustine(1)
  ],
  'John.1.4': [
    'The poem moves from the life of all creation to a light that human beings can recognize. To receive life from the Word is also to gain a way of seeing. The next lines ask what happens when people resist that light.',
    'Ps.35.10', 'The psalm joins the spring of life to the light by which we see, two images John brings together in the Word.',
    ...john(1,'1–5')
  ],
  'John.1.5': [
    'The Douay word “comprehend” can suggest a failure to understand. The Greek verb can also mean to seize or overpower. John will tell of people who fail to recognize Christ and of a darkness that cannot extinguish his light.',
    'Wis.7.30', 'Wisdom outlasts the daily return of night and withstands the power of evil.',
    ...john(1,'5')
  ],
  'John.1.6': [
    'The first human name in this Gospel belongs to John the Baptist. The poem about creation pauses to introduce a man with a commission from God. His arrival brings the story of the eternal Word into the world of Israel’s prophets.',
    'Mal.3.1', 'Malachi describes a messenger sent ahead to prepare for the Lord’s arrival.',
    ...john(1,'6')
  ],
  'John.1.7': [
    'A witness speaks about something he can attest. John introduces language familiar from a trial because his Gospel will invite readers to weigh testimony about Jesus. The Baptist succeeds when people who hear him put their faith in Christ.',
    'John.4.39', 'The Samaritan woman later brings her neighbors to faith by telling them what Jesus did.',
    ...john(1,'7')
  ],
  'John.1.8': [
    'How can Jesus later call John a shining light? Augustine compares the Baptist to a lamp lit so people can find their way before daybreak. The lamp has to receive the light it gives.',
    'John.5.35', 'Jesus praises the brightness of John’s witness while recalling how briefly some listeners welcomed it.',
    ...augustine(2)
  ],
  'John.1.9': [
    'After the account of one witness, the horizon widens to every human being. John calls Christ the true light because all who see by his light depend on him. The following verses show how differently people respond to the same gift.',
    'John.8.12', 'Jesus identifies himself as the light of the world and describes following him as a way of walking.',
    ...augustine(2)
  ],
  'John.1.10': [
    'John repeats “world” three times. The word first names the place where Christ is present, then the creation he made, then the people who fail to recognize him. The tragedy lies in how close the maker has come to his creatures.',
    '1Cor.2.8', 'Paul sees the cost of that failure in the rulers who crucified the Lord of glory.',
    ...john(1,'9–11')
  ],
  'John.1.11': [
    'The two uses of “his own” differ in Greek. The first suggests coming home and the second speaks of the people there. The pain of rejection belongs within Israel’s story, which also gives us the first Jewish disciples who welcome Jesus.',
    'John.1.45', 'Philip recognizes Jesus through the writings of Moses and the prophets and invites Nathanael to meet him.',
    ...john(1,'11')
  ],
  'John.1.12': [
    'To receive the Word means to trust the person whose name one professes. The “power” given here is the privilege of belonging to God’s family. Augustine pictures an only Son who gladly shares his inheritance with adopted brothers and sisters.',
    'Rom.8.17', 'Paul explains what belonging to the family entails by joining our inheritance with Christ to sharing in his sufferings.',
    ...augustine(2)
  ],
  'John.1.13': [
    'The people born here are the believers of the previous verse. John names ancestry, bodily desire and human intention in turn. None can confer the life of a child of God, which begins with God’s own initiative.',
    'Jas.1.18', 'James places the decision to give us new birth with God and names his word as the means.',
    ...john(1,'13')
  ],
  'John.1.14': [
    '“Flesh” means the Word took on our full human life, including its vulnerability. The Greek verb for “dwelt” evokes pitching a tent. Israel once met God’s glory in the tent of worship, and now the witnesses see that glory in Jesus. The Church calls this mystery the Incarnation.',
    'Exod.25.8', 'God asks Israel to build a sanctuary so he can live among them, the promise behind John’s image of a dwelling.',
    ...john(1,'14')
  ],
  'John.1.15': [
    'The Baptist speaks of two different kinds of priority. Jesus appears on the public scene after John, yet John gives him first place because he already existed. The witness takes us back to the Word who was there at the beginning.',
    'John.8.58', 'Jesus makes an even greater claim about time when he speaks of his existence before Abraham.',
    ...john(1,'15')
  ],
  'John.1.16': [
    'The witnesses who saw glory in verse 14 now describe what they received. “Grace for grace” can suggest gift following gift or a new gift taking the place of an earlier one. The next verse invites us to consider what God gave through Moses and then through Jesus.',
    'Eph.1.7', 'Paul gives a concrete example of this abundance when he describes the forgiveness of sins.',
    ...john(1,'16')
  ],
  'John.1.17': [
    'For the first time in the prologue the Word has a human name, Jesus Christ. Augustine stresses that the same God gave Israel the Law through Moses and came among us in the Son. The one who teaches us what goodness requires also gives us the grace to live it.',
    'Matt.5.17', 'Jesus describes his relation to the Law and the prophets in terms of fulfillment.',
    ...augustine(3)
  ],
  'John.1.18': [
    'The “bosom” of the Father is an image of intimacy. Augustine hears in it the Son’s access to the Father’s innermost life. The prologue ends by telling us why the words and actions of Jesus can make the unseen God known.',
    'John.13.23', 'At supper the beloved disciple rests close to Jesus, giving the reader a human picture of this intimacy.',
    ...augustine(3)
  ],

  // Nicodemus visits Jesus at night
  'John.3.1': [
    'Nicodemus belongs to the Pharisees, a Jewish movement devoted to observing the Law. The title “ruler” suggests a place on the Sanhedrin, the Jewish council. John lets us hear an individual member of that group seek out Jesus for himself.',
    'John.7.51', 'Nicodemus later asks his colleagues to give Jesus the hearing their own law requires.',
    ...john(3,'1')
  ],
  'John.3.2': [
    '“Rabbi” means teacher. Nicodemus has seen enough signs to recognize God at work in Jesus. John leaves his reason for coming at night unstated, but by the end of this conversation the reader will have to ask what it means to come to the light.',
    'John.2.23', 'The previous scene describes other Passover visitors in Jerusalem whose faith also began with signs.',
    ...john(3,'1–2, 19–21')
  ],
  'John.3.3': [
    'The Greek word anōthen can mean both “again” and “from above.” The Douay translation lets us hear the sense Nicodemus hears. Jesus will explain where this new life comes from when he speaks about the Spirit.',
    'John.3.31', 'The same Greek word marks the heavenly origin of the one who comes from above.',
    ...john(3,'3')
  ],
  'John.3.4': [
    'Nicodemus pictures an elderly person returning to the womb. His question exposes the limits of taking “again” in a purely physical sense. John often lets a listener’s misunderstanding prompt Jesus to explain a gift in greater depth.',
    'John.4.15', 'The woman at the well likewise imagines that living water might spare her the daily work of drawing water.',
    ...john(3,'3–5')
  ],
  'John.3.5': [
    'Jesus brings water and the Holy Spirit together in one birth. The Church reads this verse at the heart of her teaching on Baptism. In the washing with water, the Spirit gives the new life that the outward action signifies.',
    'Titus.3.5', 'The “laver” is a washing that Paul connects with new birth, the Spirit and God’s mercy.',
    ...ccc('baptism','§§1214–1215')
  ],
  'John.3.6': [
    'In this exchange “flesh” means the human life parents pass on to a child. That life is good, as the Word himself took flesh. Only the Holy Spirit can give us a share in God’s own life.',
    'Gal.4.6', 'Paul describes one effect of this gift when the Spirit enables us to address God as Father.',
    ...augustine(12)
  ],
  'John.3.7': [
    'Watch the change from “thee” to “you” in the Douay text. Jesus addresses one visitor and then speaks in the plural. Even a respected teacher shares the need for new birth with the people he teaches.',
    '1Pet.1.23', 'Peter addresses a whole community as people who have received new birth through God’s enduring word.',
    ...john(3,'6–8')
  ],
  'John.3.8': [
    'The Greek word pneuma can mean wind or spirit. The Douay phrase “the Spirit breatheth” keeps the sound of moving air in the sentence. A person can hear the wind without directing its course, just as the work of the Spirit can be recognized without being controlled.',
    'Eccl.11.5', 'Ecclesiastes also pairs the mystery of the wind or spirit with the growth of a child in the womb.',
    ...john(3,'8')
  ],
  'John.3.9': [
    'Nicodemus began by saying “we know.” His last words in this conversation are a question. John leaves the reader to follow what happens to this hesitant visitor over the rest of the Gospel.',
    'John.19.39', 'At the burial Nicodemus brings a large quantity of spices, and John deliberately recalls the earlier night visit.',
    ...john(3,'1–12')
  ],
  'John.3.10': [
    'The visitor who called Jesus a teacher now hears his own title turned into a question. Israel’s prophets had already spoken of God renewing the human heart. Augustine sees an invitation here for a learned man to become a humble student.',
    'Ezek.36.26', 'Ezekiel promises a new heart and a new spirit to a people who cannot make that change for themselves.',
    ...augustine(12)
  ],
  'John.3.11': [
    'Jesus takes up the visitor’s opening phrase, “we know.” Nicodemus drew conclusions from signs, and now he is asked to receive the testimony of someone who has seen. The issue becomes whether he will trust the witness before him.',
    '1John.1.1', 'The letter grounds its testimony about the Word of life in what witnesses heard, saw and touched.',
    ...john(3,'2, 11')
  ],
  'John.3.12': [
    'Birth and wind belong to the world Nicodemus knows. Jesus asks how a hearer who struggles with such familiar images will receive what comes next. The conversation is about to turn to the Son’s origin in heaven.',
    'Wis.9.16', 'Wisdom also asks how people who barely grasp earthly events could discover heavenly things on their own.',
    ...john(3,'12–13')
  ],
  'John.3.13': [
    'Jesus explains why the Son of Man can speak with authority about heaven. He comes from the place about which he speaks. Augustine draws out a promise for believers here, since those united to Christ can share in his return to the Father.',
    'Eph.4.10', 'Paul insists that the one who descended and the one exalted above the heavens are the same person.',
    ...augustine(12)
  ],
  'John.3.14': [
    'In the desert, wounded Israelites looked up at a bronze serpent and lived. Jesus uses that memory to prepare Nicodemus for the cross. “Lifted up” carries two meanings in John, the physical raising of a condemned man and the revelation of his glory.',
    'Num.21.9', 'The Israelites’ healing after a deadly bite helps explain why Jesus joins the sight of his cross to the gift of life.',
    ...john(3,'14')
  ],
  'John.3.15': [
    'This is the first appearance of “life everlasting” in John. The promise completes the thought about the serpent in the desert. What begins with a look toward the raised sign in Moses’ story becomes a personal act of trust in the Son.',
    'John.17.3', 'In prayer Jesus explains eternal life as knowing the Father and the Son whom he sent.',
    ...john(3,'14–15')
  ],
  'John.3.16': [
    'John has already described the world as a place that failed to recognize its maker. This is the world God loves. The gift of his only Son includes both his coming among us in the flesh and his being handed over to death on the cross.',
    'Rom.8.32', 'Paul sees God’s willingness to give his own Son for us as the strongest reason to trust his generosity.',
    ...john(3,'16')
  ],
  'John.3.17': [
    'Here “judge” carries the force of condemning someone. The purpose of the Son’s mission is rescue. The verses that follow show how the very offer of rescue can bring a person’s choices into the open.',
    'Luke.19.10', 'The mission to save the world takes personal form when Jesus seeks out Zacchaeus, a despised tax collector.',
    ...john(3,'17–19')
  ],
  'John.3.18': [
    'The striking word is “already.” John sees a present consequence in refusing the Son through whom God offers life. The Catechism holds this responsibility together with Christ’s authority to make the final judgment of each heart.',
    'John.12.48', 'Jesus links the response people give his word today with the judgment of the last day.',
    ...ccc('judgment','§679')
  ],
  'John.3.19': [
    'Night was the setting when Nicodemus arrived. Now darkness has become something people can choose because it conceals their conduct. John asks readers to consider what they love enough to want to keep hidden.',
    'Gen.3.8', 'The first couple’s attempt to hide among the trees gives an early picture of fear after wrongdoing.',
    ...john(3,'19')
  ],
  'John.3.20': [
    'The word “reproved” means having a wrong exposed for what it is. Augustine describes a turning point when someone stops defending a cherished sin and admits it. This is why coming into the light can begin with confession.',
    '1John.1.9', 'The letter promises forgiveness and cleansing to the person who brings sin into the open.',
    ...augustine(12)
  ],
  'John.3.21': [
    'John says a person can “do” the truth. Conduct can bear witness as surely as words. The person who welcomes the light lets others see what God has accomplished in a human life.',
    'Eph.2.10', 'Paul describes good works as the path God prepares for those he creates anew in Christ.',
    ...john(3,'20–21')
  ],

  // The bread of life
  'John.6.48': [
    'The people came looking for the man who had fed them with loaves. Jesus now repeats a claim he made earlier in the conversation. The giver of the bread is himself the food the crowd needs.',
    'John.6.35', 'The earlier saying joins coming to Jesus and believing in him to the end of hunger and thirst.',
    ...john(6,'35–50')
  ],
  'John.6.49': [
    'Manna was the food Israel received during the journey out of Egypt. It sustained a generation that still faced death. Augustine cautions against taking this as a verdict against faithful people like Moses who ate that bread.',
    'Exod.16.15', 'The Israelites first ask what the strange food is, and Moses identifies it as a gift of the Lord.',
    ...augustine(26)
  ],
  'John.6.50': [
    'Jesus has just recalled that the people who ate manna died. What kind of death can this new bread prevent? The promise to raise the dead later in this speech shows that a believer can face bodily death and still possess the life Christ gives.',
    'John.11.25', 'At the tomb of Lazarus, Jesus tells Martha how faith in him reaches through death to life.',
    ...augustine(26)
  ],
  'John.6.51': [
    '“Living” gives the image of bread a new force. This bread comes from heaven as a person who lives and can share his life. In the Douay text the next verse completes this saying by identifying the gift with Jesus’ flesh.',
    'John.1.14', 'The Word who became flesh at the start of the Gospel now describes his coming among us as bread from heaven.',
    ...john(6,'51')
  ],
  'John.6.52': [
    'Listen for the future tense, “I will give.” The bread is the very flesh Jesus will give for the world on the cross. At Mass the Church receives this gift in the Eucharist, which makes his one sacrifice present to us.',
    'Luke.22.19', 'At the Last Supper Jesus takes bread and speaks of his body given for his disciples.',
    ...ccc('offering','§§1365–1367')
  ],
  'John.6.53': [
    'A dispute breaks out among the people listening in Capernaum. Their question is about how Jesus could give his own flesh as food. Augustine finds the key to their question in the unity of the Church, where many people share a single bread and become one body.',
    '1Cor.10.17', 'Paul sees the many who share the one bread becoming one body in Christ.',
    ...augustine(26)
  ],
  'John.6.54': [
    'Jesus adds drinking his blood to eating his flesh. The Church hears an urgent invitation to Holy Communion here. Since the whole Christ is present under each form, a person who receives the consecrated host alone also receives his blood.',
    '1Cor.10.16', 'Paul describes the blessed cup and broken bread as a sharing in Christ’s blood and body.',
    ...ccc('communion','§§1384, 1390')
  ],
  'John.6.55': [
    'Notice the two tenses. A person who receives Christ has eternal life now, and Jesus promises to raise that person in the future. Augustine sees here a pledge that the body too will share in the life God gives.',
    '1Cor.15.42', 'Paul compares the burial and resurrection of the body to sowing what can decay and reaping what endures.',
    ...augustine(26)
  ],
  'John.6.56': [
    'The older English word “meat” means food. Catholics call the gift described here the Real Presence. After consecration the appearances of bread and wine remain, and Christ is truly present, body, blood, soul and divinity.',
    '1Cor.11.27', 'Paul’s warning about an unworthy reception connects conduct at the Lord’s table with reverence for his body and blood.',
    ...ccc('offering','§§1374–1377')
  ],
  'John.6.57': [
    'To “abide” means to stay or make a home. The promise runs in both directions as the communicant remains in Christ and Christ remains in the communicant. The Catechism calls this growing union the chief fruit of Holy Communion.',
    'John.15.4', 'The vine and branches show how the same mutual dwelling makes a life of good works possible.',
    ...ccc('communion','§1391')
  ],
  'John.6.58': [
    'Jesus traces the gift back to the living Father who sent him. He then describes eating the bread in a strikingly personal way, as eating “me.” In Communion the Son enables the person who receives him to live from his own life.',
    'Gal.2.20', 'Paul gives voice to this dependence when he speaks of Christ living in him.',
    ...ccc('communion','§§1391–1392')
  ],
  'John.6.59': [
    'The teaching ends where the crowd’s question began, with the manna of the desert. This time Jesus ends the comparison with a promise that reaches beyond death. John leaves the listeners to decide whether they will trust the one offering this bread.',
    'Rev.2.17', 'In the letter to Pergamum, hidden manna becomes an image of the gift Christ promises to those who persevere.',
    ...john(6,'31, 58–59')
  ],

  // The disciples respond
  'John.6.60': [
    'Only now does John tell us where Jesus has been speaking. Capharnaum is Capernaum, a town on the Sea of Galilee. The debate about bread from heaven has taken place in a synagogue where the community gathers to hear Scripture.',
    'Mark.1.21', 'Mark describes Jesus teaching in the synagogue of this same town on the Sabbath.',
    ...john(6,'59')
  ],
  'John.6.61': [
    'The objection now comes from people who have already become disciples. They ask who can bear to listen to such a teaching. Augustine hears in their reaction a failure to imagine how Jesus could give his flesh without tearing his body apart.',
    'Mark.10.22', 'Mark describes another listener who goes away sorrowful when the cost of following Jesus becomes clear.',
    ...augustine(27)
  ],
  'John.6.62': [
    'Here “scandalize” means to put an obstacle in someone’s path of faith. The disciples begin to murmur just as Israel did in the wilderness. A conversation about manna has drawn the listeners into the very story they remember.',
    'Exod.16.2', 'Israel complained against Moses and Aaron shortly before God promised bread in the wilderness.',
    ...john(6,'43, 60–61')
  ],
  'John.6.63': [
    'Jesus leaves a question hanging. If his hearers struggle with his claim to have come down from heaven, how will they respond to his return there? The unfinished sentence points beyond this meal and this crowd to his Ascension.',
    'John.20.17', 'The risen Jesus sends Mary Magdalene to tell the disciples he is ascending to the Father.',
    ...john(6,'62')
  ],
  'John.6.64': [
    'To “quicken” is to give life. Augustine asks how the flesh can be useless when Jesus has just promised his flesh for the world. He locates the problem in trying to grasp the gift by human powers alone, apart from the Spirit who gives life.',
    '2Cor.3.6', 'Paul uses the same verb for the work of the Spirit in the new covenant.',
    ...augustine(27)
  ],
  'John.6.65': [
    'John lets readers see a danger hidden from the other disciples. Some people will express their doubts by leaving, but the person who will betray Jesus stays. Physical closeness to the Lord can conceal a divided heart.',
    'John.13.11', 'At the washing of the feet, John again tells us that Jesus knows who will betray him.',
    ...augustine(27)
  ],
  'John.6.66': [
    'Jesus returns to something he said earlier about coming to him. The ability to answer his invitation is itself a gift from the Father. The next few lines show people making real choices in response to that gift.',
    'John.6.44', 'The earlier promise joins the Father drawing a person to Jesus with the Son raising that person on the last day.',
    ...augustine(27)
  ],
  'John.6.67': [
    'John describes a break in discipleship in the language of a journey. The people who had walked with Jesus turn back and leave his company. Their departure sets up the question he will put to the Twelve.',
    'John.1.38', 'The earlier scene of two people following Jesus and hearing him turn to ask what they seek shows how discipleship began.',
    ...john(6,'66–67')
  ],
  'John.6.68': [
    'Jesus addresses the Twelve as a group after many others have left. His question gives them room to say why they stay. The answer will come from Peter, though the narrator will soon disclose that one member of the group intends betrayal.',
    'Deut.30.19', 'Moses also calls people who have already traveled together to choose the way of life.',
    ...john(6,'67–71')
  ],
  'John.6.69': [
    'Peter answers a question with a question. He asks whom he could turn to if he left Jesus. His reason for staying echoes Jesus’ claim that his words give life, even while much in the teaching remains difficult.',
    'Acts.4.12', 'Peter later tells the council in Jerusalem why he looks to Jesus alone for salvation.',
    ...john(6,'68')
  ],
  'John.6.70': [
    'Peter speaks for the group in the plural. The Douay version records his confession as “the Christ, the Son of God.” Readers comparing the USCCB text will find “the Holy One of God” in verse 69, another form of the confession that closes Peter’s reply.',
    'Matt.16.16', 'The words of Peter at Caesarea Philippi closely match the form of his confession in the Douay text here.',
    ...john(6,'69')
  ],
  'John.6.71': [
    'Jesus answers Peter’s confident “we” with a warning about one of the Twelve. Augustine asks how someone personally chosen as an apostle could turn against Christ. The gravity of the betrayal lies in the trust Judas received.',
    'Luke.6.13', 'Luke distinguishes the larger group of disciples from the twelve whom Jesus personally selects and names apostles.',
    ...augustine(27)
  ],
  'John.6.72': [
    'The narrator supplies the name the other disciples have yet to learn. This is the first appearance of Judas Iscariot by name in John. The chapter that opened with Jesus distributing bread ends by identifying the disciple who will betray him.',
    'John.13.26', 'At supper a piece of bread handed to Judas answers the question of the betrayer’s identity.',
    ...john(6,'70–71')
  ],

  // At the tomb of Lazarus
  'John.11.32': [
    'Mary falls at Jesus’ feet and tells him what she believes his presence could have changed. Martha has already spoken the same words. John lets each sister voice the love and the hurt behind the question of why Jesus came so late.',
    'John.11.21', 'Martha’s identical greeting leads to a conversation about resurrection, while Mary’s brings Jesus into the family’s grief.',
    ...john(11,'21–33')
  ],
  'John.11.33': [
    'Jesus sees Mary weeping and the other mourners weeping with her. The Greek word rendered “groaned” can express indignation as well as intense distress. Some readers hear in it the force of Jesus’ response to death itself.',
    'Heb.5.7', 'Hebrews also describes Jesus confronting death with cries and tears in prayer.',
    ...john(11,'33')
  ],
  'John.11.34': [
    'Jesus asks those who buried Lazarus to show him the grave. “Come and see” is a familiar invitation in this Gospel. This time it comes from the mourners, who lead Jesus toward the loss they want him to understand.',
    'John.1.39', 'Earlier Jesus used these words to invite his first disciples to see where he lived.',
    ...john(11,'32–35')
  ],
  'John.11.35': [
    'Jesus has already told Martha that her brother will rise. Yet standing with those who mourn Lazarus, he weeps. The Gospel gives grief a place even in the presence of certain hope.',
    'Heb.4.15', 'The tears at Bethany show in human terms how Christ can share the weakness of those he serves as high priest.',
    ...john(11,'23–26, 32–36')
  ],
  'John.11.36': [
    'The mourners read Jesus’ tears as a sign of friendship. His love for Lazarus is now visible even to those who did not hear the sisters’ earlier message. John gives the crowd a moment to voice what the reader already knows.',
    'John.11.5', 'The narrator names all three people Jesus loves, Martha, Mary and Lazarus.',
    ...john(11,'3–5, 36')
  ],
  'John.11.37': [
    'Some witnesses remember a man born blind who received sight. If Jesus could do that, why did he let his friend die? Augustine notices that these speakers can imagine a cure while the possibility of calling a dead man back to life still escapes them.',
    'John.9.32', 'The healed man himself insists that opening the eyes of someone blind from birth was unheard of.',
    ...augustine(49)
  ],
  'John.11.38': [
    'John brings us to a cave closed by a stone. Jesus groans again as the tomb comes into view. The reader now knows exactly what stands between the grieving family and the body of Lazarus.',
    'Matt.27.60', 'The stone across the entrance to Jesus’ own rock tomb recalls the scene he faced at Bethany.',
    ...john(11,'38–39')
  ],
  'John.11.39': [
    'Martha responds to the order to open the tomb with a practical objection about the smell. Four days after burial, she expects decay. Her earlier confession of faith makes this very human hesitation especially easy to recognize.',
    'John.11.17', 'On Jesus’ arrival the narrator had already established the length of the burial that now troubles Martha.',
    ...john(11,'17, 27, 39')
  ],
  'John.11.40': [
    'Jesus invites Martha to look again at the grave in light of what he has promised. The “glory of God” is what his action will reveal about the Father. Martha must decide whether to trust him while the stone is still in place.',
    'John.2.11', 'At Cana another sign revealed Jesus’ glory and deepened his disciples’ faith.',
    ...john(11,'4, 40')
  ],
  'John.11.41': [
    'The mourners move the stone, and Jesus lifts his eyes. Before Lazarus appears, Jesus thanks the Father for hearing him. His public prayer lets the people at the tomb listen to the Son speaking to his Father.',
    'John.17.1', 'The same gesture opens Jesus’ prayer for his disciples on the eve of his Passion.',
    ...john(11,'41–42')
  ],
  'John.11.42': [
    'Jesus explains why he has prayed aloud. The people standing there need to understand who sent him. The sign will have reached its purpose when the witnesses recognize the Father at work in the Son.',
    'John.20.21', 'After the resurrection Jesus makes his own mission from the Father the pattern for sending the disciples.',
    ...john(11,'42, 45')
  ],
  'John.11.43': [
    'The prayer addressed to the Father gives way to a loud command addressed to Lazarus by name. John has already told readers that the dead will hear the Son’s voice. At Bethany one man hears that call in advance of the general resurrection.',
    'John.5.28', 'The promise that everyone in the tombs will hear the Son gives this single restoration of life a wider meaning.',
    ...john(11,'43')
  ],
  'John.11.44': [
    'Lazarus comes out alive, still wrapped in burial cloths. Jesus gives the bystanders the task of setting him free. Augustine also reads this scene as a picture of forgiveness, with Christ restoring life and entrusting the ministry of release to his Church.',
    'Matt.18.18', 'Jesus’ words about loosing on earth and in heaven explain why Augustine connects the unbinding of Lazarus with reconciliation.',
    ...augustine(49)
  ],

  // Peter’s profession of faith
  'Matt.16.13': [
    '“Quarters” means the district around Caesarea Philippi. Here Jesus asks the disciples to describe his public reputation before he asks for their own judgment. His title “Son of Man” will take on a sharper meaning when he predicts his suffering.',
    'Mark.8.27', 'Mark places the question on the road through the surrounding villages and uses the direct phrase “who I am.”',
    ...matthew('13–16, 21–28')
  ],
  'Matt.16.14': [
    'Elias and Jeremias are the names Elijah and Jeremiah in the Douay translation. Each answer places Jesus among Israel’s prophets. Even the startling suggestion that the executed Baptist has returned has already been heard in a royal household.',
    'Matt.14.2', 'Herod explains the mighty deeds of Jesus by claiming John the Baptist has risen from the dead.',
    ...matthew('14')
  ],
  'Matt.16.15': [
    'The question moves from public opinion to the people who have followed Jesus. The “you” is plural. Peter is about to answer for companions who have already seen Jesus act in ways that made them worship him.',
    'Matt.14.33', 'After the storm the disciples in the boat together call Jesus the Son of God.',
    ...matthew('13–17')
  ],
  'Matt.16.16': [
    '“Christ” is a title meaning the anointed one, the Messiah Israel awaited. Peter joins it to a second confession about the living God and his Son. For the Church, faith in this relationship stands at the center of the apostles’ preaching.',
    'John.20.31', 'John names the two claims Peter makes here as the very purpose for which he wrote his Gospel.',
    ...ccc('son','§§441–442')
  ],
  'Matt.16.17': [
    '“Bar-Jona” means son of Jonah. Jesus addresses Simon by his human ancestry just as he explains the heavenly origin of Simon’s faith. “Flesh and blood” is an expression for what human beings can provide on their own.',
    'Gal.1.16', 'Paul likewise attributes his recognition of the Son to God’s revelation and uses the same expression about flesh and blood.',
    ...ccc('son','§442')
  ],
  'Matt.16.18': [
    'Peter has just named Jesus, and now Jesus gives Peter’s own name its force. Christ is the builder and Peter is the rock on which he builds his Church. The gates of the realm of the dead picture death’s power. Pope Leo the Great understood Peter’s service to this enduring Church to continue in his successors.',
    'John.1.42', 'John preserves the Aramaic name Cephas, meaning rock, and gives Peter as its equivalent.',
    'St Leo the Great · Sermon 3, sections II–III','https://www.newadvent.org/fathers/360303.htm'
  ],
  'Matt.16.19': [
    'A key belonged to the steward who managed a king’s household. Jesus entrusts the keys to Peter personally. Binding and loosing describe real decisions about teaching and discipline, a responsibility Jesus also shares with the disciples in Matthew 18.',
    'Isa.22.22', 'Eliakim receives the key of David’s house and authority to open and close on behalf of the king.',
    ...matthew('19')
  ],
  'Matt.16.20': [
    'Why silence the disciples just after Peter has given the right answer? Jesus is about to teach them that the Messiah must suffer, and Peter himself will object. Their understanding of the title has to pass through the cross and resurrection.',
    'Acts.2.36', 'At Pentecost Peter can finally announce in public that the crucified Jesus is Lord and Christ.',
    ...ccc('christ','§440')
  ],

  // The Annunciation
  'Luke.1.26': [
    'The sixth month measures Elizabeth’s pregnancy. The same messenger who appeared to a priest in the Jerusalem Temple now travels to Nazareth in Galilee. Luke binds the stories of John and Jesus together before either child is born.',
    'Luke.1.11', 'Gabriel’s earlier appearance beside the altar of incense throws the change of setting into relief.',
    ...luke('26–38')
  ],
  'Luke.1.27': [
    '“Espoused” means betrothed. Mary and Joseph already have a binding commitment before they begin life together. The mention of Joseph’s family prepares us for Gabriel’s promise about the throne of King David.',
    'Matt.1.20', 'The angel addresses Joseph as a son of David and calls Mary his wife before he takes her into his home.',
    ...bishops('Matthew',1,'18–20')
  ],
  'Luke.1.28': [
    'Gabriel greets Mary as “full of grace” before she has said a word. The Church sees God’s grace preparing Mary for the free assent she will give. Catholics take the opening words of the Hail Mary from this greeting.',
    'Luke.1.42', 'Elizabeth’s blessing of Mary and the child in her womb supplies the next words of the prayer.',
    ...ccc('mary','§§490–493')
  ],
  'Luke.1.29': [
    'Luke tells us what troubles Mary, the meaning of this unusual greeting. She turns it over in her mind before answering. This is the first of several occasions when Luke draws attention to the way Mary listens.',
    'Luke.2.19', 'After hearing the shepherds, Mary again takes time to ponder the meaning of what she has heard.',
    ...luke('28–30')
  ],
  'Luke.1.30': [
    'Gabriel now calls Mary by name. “Fear not” is the reassurance often given in Scripture to someone receiving a divine message. God’s favor comes first, before the angel asks Mary to take on the responsibilities of motherhood.',
    'Luke.1.13', 'The same angel reassures Zechariah by name before telling him about the birth of John.',
    ...luke('13, 30')
  ],
  'Luke.1.31': [
    'The announcement gives Mary a task she can picture, naming her son. The Hebrew name behind Jesus means “God saves.” The child’s name tells Mary and the reader what God will do through him.',
    'Matt.1.21', 'Matthew explains the name to Joseph by specifying what Jesus will save his people from, their sins.',
    ...ccc('jesus','§430')
  ],
  'Luke.1.32': [
    'The child has two titles of descent. Gabriel calls him Son of the Most High, a name for God, and speaks of David as his father in the sense of royal ancestor. Luke places Jesus within Israel’s history while disclosing his unique relationship with God.',
    '2Sam.7.12', 'God’s promise to establish the kingdom of David’s descendant explains why a throne enters the conversation in Nazareth.',
    ...luke('32')
  ],
  'Luke.1.33': [
    'Every human king must eventually leave his throne to another. Gabriel promises a reign that will never reach that point. This short verse gives the Church the language she uses in the Nicene Creed to confess the permanence of Christ’s kingdom.',
    'Dan.7.14', 'Daniel’s vision describes an everlasting dominion in which people of every language serve the one who receives it.',
    ...luke('32–33')
  ],
  'Luke.1.34': [
    '“I know not man” is a biblical way of saying that Mary has had no sexual relations. She asks how the promised conception will take place. Her question lets Gabriel explain the work of the Holy Spirit.',
    'Luke.1.45', 'Elizabeth praises Mary’s faith, showing how a sincere question can belong to an act of belief.',
    ...luke('34–35, 45')
  ],
  'Luke.1.35': [
    'The word “overshadow” evokes the cloud of God’s presence over Israel’s sanctuary. By the Holy Spirit the eternal Son receives his humanity from Mary. This verse concerns the virginal conception of Jesus, while the Immaculate Conception means God preserved Mary from original sin from the first moment of her own existence.',
    'Exod.40.32', 'The cloud covering the tent and the glory filling it give a biblical picture of what it means for God to dwell among his people.',
    ...ccc('mary','§§484–486, 491')
  ],
  'Luke.1.36': [
    'Gabriel offers a sign Mary can visit in person. Elizabeth, the relative called her “cousin” in the Douay version, is already six months pregnant. What first sounded like a date in verse 26 has become evidence of God’s action in the family.',
    'Gen.21.2', 'Sarah also bears a son in old age at the time God had promised.',
    ...luke('36–37')
  ],
  'Luke.1.37': [
    'The Douay wording keeps “word” in the sentence. Gabriel is assuring Mary that God can bring his promise to fulfillment. The very next verse shows Mary taking up this word in her reply.',
    'Gen.18.14', 'The Lord asks Abraham whether anything is too difficult for God when Sarah doubts the promise of a son.',
    ...luke('36–38')
  ],
  'Luke.1.38': [
    'Mary calls herself the Lord’s handmaid, a servant ready to act on his word. The Latin translation of her answer gives us the term fiat, meaning “let it be done.” The Church honors this free act of trust as Mary’s consent to become the mother of Jesus.',
    'Luke.11.28', 'Jesus later pronounces a blessing on those who hear God’s word and keep it, the very response Mary gives here.',
    ...ccc('mary','§494')
  ],

  // The Spirit’s prayer and the love of God
  'Rom.8.26': [
    'Paul includes himself among those who sometimes cannot find the right prayer. The Spirit comes to help precisely there, in the gap between human need and the words available for it. The groaning of creation and of believers now has an unexpected companion.',
    'Rom.8.22', 'Paul first pictures the whole creation groaning like a mother in labor as it waits for freedom.',
    ...romans('22–26')
  ],
  'Rom.8.27': [
    'The one who searches hearts is God. He knows the Spirit’s intention even when the person praying cannot express it. The “saints” here are the people who belong to God and for whom the Spirit intercedes.',
    'Jer.17.10', 'Jeremiah identifies the Lord as the one able to search a person’s hidden motives.',
    ...romans('26–27')
  ],
  'Rom.8.28': [
    'Paul makes this promise in a passage full of suffering. The Catechism explains that God can draw good even from an evil that remains wrong. The next verse identifies the good toward which God leads his people, a growing likeness to his Son.',
    'Gen.50.20', 'Joseph names the evil his brothers intended and the lives God saved through the course of events that followed.',
    ...ccc('providence','§§311–314')
  ],
  'Rom.8.29': [
    'What does Paul say God has destined people for? His answer is a family resemblance to Christ. Calling Jesus the firstborn gives him the place of honor among the many brothers and sisters whom God renews in his image.',
    'Col.3.10', 'The letter to the Colossians describes renewal in the Creator’s image as putting on a new self.',
    ...romans('28–30')
  ],
  'Rom.8.30': [
    'Each verb picks up the people named by the one before it. God calls them, makes them right with him and shares his glory with them. Paul speaks of even that final glory in the past tense to express his confidence in God’s purpose.',
    '2Cor.3.18', 'Paul describes the Spirit already transforming believers into the likeness of the Lord whose glory they contemplate.',
    ...romans('28–30')
  ],
  'Rom.8.31': [
    'A series of questions begins here. Paul will soon name very real enemies, including persecution and the sword. His challenge is to identify any opponent powerful enough to overturn what God has done in Christ.',
    'Ps.117.6', 'The psalmist draws courage in the face of human threats from knowing who stands beside him.',
    ...romans('31–39')
  ],
  'Rom.8.32': [
    'Paul reasons from the greater gift to the lesser. If God has already given his Son for us, we can trust him with everything needed to reach the glory he promises. The hardships named below show why this cannot be a promise of material comfort.',
    'Gen.22.12', 'The language of a father sparing his beloved son recalls the moment when God stops Abraham from sacrificing Isaac.',
    ...romans('31–35')
  ],
  'Rom.8.33': [
    'Paul takes us into a courtroom. The “elect” are those God has chosen, and the one authorized to judge has himself acted to put them right with him. The question challenges anyone who would claim a higher authority to accuse them.',
    'Isa.50.8', 'Isaiah’s servant also invites an accuser to step forward because the one who vindicates him is near.',
    ...romans('33–34')
  ],
  'Rom.8.34': [
    'The answer to the threat of condemnation is the story of Jesus. He died, rose and now occupies the place of honor beside the Father. The one who gave his life for us continues to speak on our behalf.',
    'Heb.7.25', 'Hebrews connects Christ’s continuing intercession with his permanent priesthood.',
    ...romans('34')
  ],
  'Rom.8.35': [
    'The question of separation becomes painfully concrete as Paul lists hunger, exposure and violence. Many of these dangers marked his own missionary journeys. He asks whether any of them can force Christ to stop loving us.',
    '2Cor.11.27', 'In a personal account of his travels Paul remembers going hungry, cold and without adequate clothing.',
    ...romans('35–37')
  ],
  'Rom.8.36': [
    'Paul interrupts his argument with a lament from Israel’s prayer book. The speakers are endangered precisely because they remain faithful to God. Their words give suffering Christians a prayer they can use without disguising what has happened.',
    'Ps.43.22', 'The Douay psalm puts the image of sheep awaiting slaughter beside a plea to the God who knows what is in the heart.',
    ...romans('36')
  ],
  'Rom.8.37': [
    'The important word is “in.” Paul locates victory in the very circumstances that appeared to prove defeat. He credits the endurance of the community to the love Christ has already shown them.',
    '1John.5.4', 'The letter identifies faith born of God as the means by which believers overcome the world.',
    ...romans('35–37')
  ],
  'Rom.8.38': [
    'The list widens from human dangers to death itself, spiritual powers and the unknown future. “Principalities” is a term for powers thought to govern the unseen world. Even forces people once feared might determine their fate fall within Paul’s declaration of trust.',
    'Col.2.15', 'The same language of principalities and powers appears in a description of Christ’s triumph over them.',
    ...romans('38–39')
  ],
  'Rom.8.39': [
    'Height and depth take the reader to the farthest reaches of creation. Paul then includes every other created thing, leaving no corner of the universe outside his claim. He ends by naming where the love of God has become known to us, in Jesus Christ.',
    'John.10.28', 'Jesus gives the same assurance in a shepherd’s image of sheep whom no one can snatch from his hand.',
    ...romans('39')
  ],

  // A letter from prison
  'Phil.4.4': [
    'Paul repeats his invitation to rejoice just after asking two members of the community to settle a disagreement. He writes from prison, so his circumstances give weight to “always.” The source of the joy he commends is the Lord they share.',
    'Phil.1.18', 'Even when rival preachers cause trouble, Paul finds a reason for joy in the fact that people hear about Christ.',
    ...phil('2–5, 10–14')
  ],
  'Phil.4.5': [
    '“Modesty” here means considerate restraint, the readiness to treat other people fairly and gently. Everyone should be able to see it. Paul links the way Christians handle their differences with their expectation of the Lord’s return.',
    'Phil.3.20', 'Paul has just reminded the community that they await their Savior from heaven.',
    ...phil('5')
  ],
  'Phil.4.6': [
    'The older word “solicitous” refers here to anxious worry. Paul gives his readers something to do with their concerns. They can bring specific needs to God in prayer and name what they have already received with thanks.',
    '1Pet.5.7', 'Peter grounds the invitation to hand our cares to God in the assurance that God cares for us.',
    ...phil('6–7')
  ],
  'Phil.4.7': [
    'The verb translated “keep” means to stand guard. Paul pictures God’s peace protecting both the heart and the thoughts of a person who prays. He leaves open how or when the particular request will be answered.',
    'John.14.27', 'Jesus offers his disciples peace while preparing them for the distress of his departure.',
    ...phil('6–7')
  ],
  'Phil.4.8': [
    'Several words in this list of virtues would have sounded familiar to readers of Roman Stoic philosophy. Paul asks Christians to notice what deserves praise wherever they encounter it. His instruction concerns the things they repeatedly give their attention to.',
    'Wis.8.7', 'The Book of Wisdom also commends virtues known across cultures, including prudence, justice and courage.',
    ...phil('8')
  ],
  'Phil.4.9': [
    'Paul moves from what the Philippians think about to what they practice. They learned from his conduct as well as his words. A promise about the peace of God in verse 7 becomes a promise of the company of the God of peace.',
    '1Cor.11.1', 'Paul explains that his own example has authority insofar as he follows Christ.',
    ...phil('7–9')
  ],
  'Phil.4.10': [
    'Paul describes the community’s concern for him as a plant flowering again. His friends have managed to send support to him in prison. He quickly acknowledges that they cared about him even when they lacked the opportunity to act.',
    'Phil.4.18', 'Paul names Epaphroditus as the bearer of their gift and describes their generosity as worship offered to God.',
    ...phil('10–20')
  ],
  'Phil.4.11': [
    'Paul wants his friends to know that his thanks are sincere and carry no demand for another payment. Contentment is something he says he learned. His willingness to accept help sits alongside the freedom to live with less.',
    '1Tim.6.8', 'The letter to Timothy uses the ordinary needs of food and covering to describe what it can mean to have enough.',
    ...phil('10–14')
  ],
  'Phil.4.12': [
    'Paul names two situations that require training, having too little and having plenty. The detail about hunger keeps his lesson grounded in bodily experience. Abundance can test a person’s reliance on God as surely as need can.',
    'Prov.30.8', 'The prayer in Proverbs asks for daily necessities because both poverty and riches carry temptations.',
    ...phil('12')
  ],
  'Phil.4.13': [
    'The words “all things” reach back to hunger and a full stomach, poverty and plenty. Paul credits Christ with the strength to remain faithful in each of those circumstances. His next sentence thanks the Philippians for helping him through hardship.',
    '2Cor.12.9', 'Paul learns the same lesson when he discovers Christ’s power at work in a weakness he had asked to have removed.',
    ...phil('11–14')
  ],

  // The gift of salvation
  'Eph.2.8': [
    'The letter has just pictured people dead in sin being brought to life with Christ. Grace names God’s free initiative, and faith is how we receive the gift. The Church teaches that no one can earn the first grace of forgiveness.',
    'Rom.3.24', 'Romans describes being put right with God as a free gift made possible by Christ’s redeeming work.',
    ...ccc('merit','§2010')
  ],
  'Eph.2.9': [
    'In the Douay language “glory” here means boast. If we could make God owe us salvation through our achievements, we could claim credit for rescuing ourselves. Paul has just placed Jews and Gentiles alike in need of the same mercy.',
    '1Cor.4.7', 'Paul asks the Corinthians how they can boast about something they first had to receive.',
    ...bishops('Ephesians',2,'1–10')
  ],
  'Eph.2.10': [
    'The first work in this verse is God’s work of making us new in Christ. Then come the good works that give shape to a new way of walking through life. Catholic teaching calls this a real cooperation with the grace God gives first.',
    '2Cor.5.17', 'The image of a new creation helps explain why a changed way of life follows union with Christ.',
    ...ccc('merit','§§2008–2010')
  ],

  // Faith and works
  'Jas.2.14': [
    'Notice the word “say.” James begins with someone who claims to have faith while doing nothing for others. The question is whether a profession of faith left in that condition can save the speaker.',
    'Matt.7.21', 'Jesus also asks what calling him Lord amounts to when the speaker ignores the Father’s will.',
    ...james('14–17')
  ],
  'Jas.2.15': [
    'James puts a brother or sister in front of the reader. “Want daily food” means they lack enough to eat today. Their membership in the same community makes it hard to treat the question about faith as an abstract debate.',
    'Matt.25.35', 'Jesus identifies himself with the hungry person who receives something to eat.',
    ...james('15–16')
  ],
  'Jas.2.16': [
    'A blessing of peace would ordinarily be an act of kindness. Here the speaker sends someone away still cold and hungry. James repeats the question about profit from verse 14 and lets the person who needed a meal supply the answer.',
    '1John.3.17', 'The letter of John asks how God’s love can remain in someone who has the means to help and closes his heart.',
    ...james('14–16')
  ],
  'Jas.2.17': [
    'The person outside still needs food, and the person inside has a faith James calls dead. The Catechism uses this verse to explain how belief can remain while a lack of hope and love leaves someone without full union with Christ.',
    'Gal.5.6', 'Paul describes living faith through its activity in love.',
    ...ccc('faith','§1815')
  ],
  'Jas.2.18': [
    'James stages a debate with an imagined speaker who would divide faith and deeds between two people. The challenge is to show another person a faith that has no visible effect. The previous scene suggests where one could start, with food and clothing.',
    'Matt.7.16', 'Jesus’ image of a tree identified by its fruit explains how an unseen commitment becomes recognizable.',
    ...james('18')
  ],
  'Jas.2.19': [
    'Belief in one God is at the center of Israel’s daily confession of faith. James gives a deliberately unsettling example of its limits. Even demons can recognize a truth about God and tremble while continuing to oppose him.',
    'Deut.6.4', 'The declaration that begins the prayer known as the Shema supplies the confession James assumes his readers share.',
    ...james('19')
  ],
  'Jas.2.20': [
    'James turns back to his imagined opponent and asks whether he wants evidence. The sharp address “vain man” marks a change in the argument. James will now test his claim with the lives of two people his readers know from Scripture.',
    'Jas.1.22', 'Earlier James warned that hearing God’s word without acting on it can become a form of self-deception.',
    ...james('20–25')
  ],
  'Jas.2.21': [
    'James calls Abraham “our father” and points to the testing of his trust in God. Genesis tells how Abraham prepared the altar and how God stopped him from killing Isaac. James asks what Abraham’s faith meant when obedience cost him the prospect of his promised future.',
    'Gen.22.9', 'The account of Abraham arranging the wood and binding Isaac shows how far the test proceeded before God intervened.',
    ...james('21–23')
  ],
  'Jas.2.22': [
    'Faith is an active partner in Abraham’s obedience. When James says faith was “made perfect,” he describes trust reaching its intended fulfillment in action. The two belong together in the same person and the same decision.',
    'Heb.11.17', 'Hebrews introduces the very deed James describes as an example of what Abraham did by faith.',
    ...james('22')
  ],
  'Jas.2.23': [
    'James looks back from the testing of Isaac to an earlier day when Abraham trusted God’s promise of descendants. “Reputed to him to justice” means God counted that trust as righteousness. The later act brings the earlier trust to fulfillment.',
    'Gen.15.6', 'Genesis records Abraham’s belief in the promise years before the test involving his son.',
    ...james('23')
  ],
  'Jas.2.24': [
    'James rejects the idea that an isolated profession of faith can put a person right with God. Catholic teaching holds together the free gift of initial justification and the real cooperation that grace makes possible. The urgent question in this chapter is what becomes of faith when a hungry neighbor leaves empty-handed.',
    'Rom.3.28', 'Paul rejects reliance on works of the Law to secure justification, while James challenges a claim to faith that produces no mercy.',
    ...ccc('merit','§§2008–2010')
  ],
  'Jas.2.25': [
    'James pairs Israel’s patriarch with Rahab, a woman in Jericho who sheltered Israelite scouts. The two stand far apart in social position. Her willingness to protect the messengers at personal risk makes her trust visible too.',
    'Josh.2.15', 'The cord lowered from Rahab’s window shows the practical means by which she helped the scouts escape.',
    ...james('25')
  ],
  'Jas.2.26': [
    'James ends with the difference between a living person and a corpse. A body can retain its shape after its breath is gone. In the same way, a person can keep the outward form of belief after the life of charity has disappeared.',
    'Gen.2.7', 'The creation story pictures the breath of life turning a body formed from earth into a living person.',
    ...ccc('faith','§1815')
  ],
}
