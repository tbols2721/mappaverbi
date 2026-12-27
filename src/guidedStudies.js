// Passage ranges and links follow the Douay–Rheims. A place can be a
// reception-history connection. The accompanying sentence states which.
const catechism='https://www.vatican.va/content/catechism/en/'
const faith=catechism+'part_one/section_two/'
const worship=catechism+'part_two/section_two/chapter_one/'
const incarnation=faith+'chapter_two/artcile_3/paragraph_1.html'
const food=faith+'chapter_two/article_4/paragraph_1_jesus_and_israel.html'
const purgatory=faith+'chapter_three/article_12/iii_the_final_purification%2C_or_purgatory.index.html'
const baptism=worship+'article_1/ii_baptism_in_the_economy_of_salvation.html'
const mass=worship+'article_3/v_the_sacramental_sacrifice_thanksgiving_memorial_presence.index.html'
const augustine='https://www.newadvent.org/fathers/1801023.htm'
const leo='https://www.newadvent.org/fathers/3604028.htm'
const scripture=chapter=>['USCCB · Chapter and notes','https://bible.usccb.org/bible/'+chapter]
const ccc=(paragraph,url)=>['Catechism · '+paragraph,url]
const paths=[
 {
 id:'food', topic:'Covenant and law',title:'Why were some birds unclean?',
 summary:'Read a list of birds alongside the dilemma Peter faced at a Roman officer’s door.',
 steps:[
 ['Deut.14.12',11,20,'What is a “grype”?',
 'Read verse 11 first. It allows clean birds. Verse 12 starts a list of exceptions. The Douay translators used “grype” here and “griffon” in Leviticus 11:13. One possible identification is the bearded vulture. Compare the modern English readings. Several ancient bird names are hard to identify. The uncertainty concerns the species, while the instruction to Israel is clear.',
 'Moses’ farewell','Plains of Moab','Deuteronomy sets Moses’ address east of the Jordan, opposite the land Israel is about to enter. This is the setting of the story. It does not date the book’s final editing.',scripture('deuteronomy/14')],
 ['Deut.14.2',1,8,'Who is being addressed?',
 '“Peculiar” means specially chosen here. The speaker addresses a people who belong to the Lord. Mourning, food and the use of harvests all fall within that relationship. Calling an animal unclean for this purpose gives no reason to think the animal has done wrong.',
 'The covenant','Plains of Moab','The setting explains the repeated emphasis on how households will live after crossing the river. Compare Deuteronomy 1:5.',scripture('deuteronomy/14')],
 ['2Macc.6.28',18,31,'Why would anyone die over a meal?',
 'An elderly scribe named Eleazar is offered a way to appear compliant while eating permitted meat. His refusal turns on what younger people might learn from his apparent surrender. A rule once learned at home has become a public test under coercion.',
 'Second century BC','Jerusalem','The account belongs to the persecution under the Seleucid king Antiochus IV. Jerusalem’s sanctuary is a focus of the conflict. The text does not name the precise site of Eleazar’s death.',scripture('2maccabees/6')],
 ['Mark.7.19',14,23,'Where does moral defilement begin?',
 'A dispute over handwashing leads Jesus to distinguish what passes through the stomach from what proceeds from the heart. Read his list of harms in verses 21–23. Catholics understand this teaching as the fulfillment of the dietary law. Jewish communities continue to observe their own dietary tradition.',
 'Jesus’ ministry','Galilee','Mark places this dispute after the crossing to Gennesaret. Scribes and Pharisees come from Jerusalem. The exact location of this conversation is unstated.',ccc('§582',food)],
 ['Acts.10.15',9,23,'What puzzles Peter?',
 'In a vision Peter is told to kill and eat. His refusal shows how deeply he has learned the distinction in the Torah. The narrator leaves him puzzling over the vision just as strangers arrive at the gate. Let the next scene answer his question.',
 'The apostolic Church','Joppa','Peter is lodging with Simon the tanner on the coast. Messengers from Cornelius have come south from Caesarea to ask Peter to visit.',scripture('acts/10')],
 ['Acts.10.28',24,35,'Whose threshold does he cross?',
 'Inside the house of Cornelius, Peter says what he has learned. He must not call any person unclean. The vision uses food, and Peter applies it to people. Later the Holy Spirit comes upon this Gentile household and Peter orders that they be baptized.',
 'The apostolic Church','Caesarea','Cornelius serves in the Roman army in the coastal city. This Caesarea is distinct from Caesarea Philippi, where Peter confessed Jesus as the Messiah.',scripture('acts/10')],
 ['Acts.15.29',22,31,'What did Jerusalem decide?',
 'Believers disagree about requiring Gentile converts to accept circumcision and the law of Moses. The apostles and elders send a letter with a limited set of requirements, including restrictions on food. Read verse 28 with verse 29. The decision protects fellowship while declining to impose the entire law.',
 'The Jerusalem meeting','Jerusalem','Judas and Silas travel with Paul and Barnabas to deliver the letter to Antioch. The recipients include Gentile believers in Syria and Cilicia.',scripture('acts/15')]
 ],
 conclusion:'The Torah forms Israel through daily practices. Mark asks what corrupts a human heart. Acts asks who may be received into the Church. The distinction between these questions explains how Christians can honor Deuteronomy without taking its list as a Catholic menu.',
 source:ccc('§§577–582',food),further:['Meet St. Peter','apostles',{person:'peter'}],
 quiz:['What conclusion does Peter state in the house of Cornelius?',['Every bird has the same name in every translation.','He must not call any person unclean.','He may enter only after Cornelius is circumcised.'],1,'Peter says it in Acts 10:28. The Spirit comes upon the household before Peter orders baptism.']
 },
 {
 id:'shepherd',topic:'Prayer and the Psalms',title:'Why does the shepherd set a table?',
 summary:'Follow the change of voice in Psalm 22, numbered 23 in many English Bibles.',
 steps:[
 ['Ps.22.2',1,3,'Start with the water',
 'The Douay opening says the Lord rules the speaker. The pasture, water, rod and staff show what kind of rule this is. Someone knows where a vulnerable flock can feed and rest. Compare the KJV opening, which names the shepherd immediately.',
 'A psalm of trust','Bethlehem','The heading associates the song with David. Bethlehem is where 1 Samuel 16:11 places David tending sheep. The psalm does not locate its pasture.',scripture('psalms/23')],
 ['Ps.22.4',3,5,'Watch the pronouns',
 'In the pasture, the singer talks about God. In the valley, the singer talks to God. The danger has not vanished, yet the prayer becomes more direct at the very moment the path turns dark.',
 'A prayer in danger','Bethlehem','The valley is an image in a prayer. The pin recalls David’s story and does not identify a particular ravine.',scripture('psalms/23')],
 ['Ps.22.5',4,6,'The shepherd becomes a host',
 'A table, oil and a cup replace the tools of a shepherd. The guest receives welcome and protection in sight of enemies. Augustine later reads the water in baptismal terms. That Christian reading builds on the ordinary experience of being cared for.',
 'Early Christian interpretation','Hippo','Augustine, bishop of Hippo in Roman North Africa, left an exposition of this psalm. The map marks his community, not the place of composition.',['Augustine · Exposition on Psalm 23',augustine]],
 ['Ezek.34.11',7,16,'When the shepherds have failed',
 'Ezekiel accuses leaders who have fed themselves while their flock scattered. Against that background “I myself” carries a promise. God will perform the work neglected by those who held responsibility.',
 'Exile in the sixth century BC','Babylon','Ezekiel addresses a displaced community in Babylonia. The city marks the region of exile. Ezekiel 1 places him by the river Chebar.',scripture('ezekiel/34')],
 ['John.10.11',7,18,'What does a good shepherd risk?',
 'The hired hand can save himself by abandoning the sheep. Jesus identifies his own work by what he is willing to lose for them. Read to verse 18. He describes his death as an act of freedom and looks beyond it to taking up his life again.',
 'Jesus’ ministry','Jerusalem','John’s discourse follows the healing of a blind man in Jerusalem. Later in the chapter the setting is the Temple at the feast of Dedication.',scripture('john/10')]
 ],
 conclusion:'The psalm describes what divine care feels like. Ezekiel asks who will take responsibility when leaders fail. In John, Jesus answers that question with his own life.',
 source:['Augustine · The shepherd and the waters',augustine],further:['Read about St. Augustine','church',{group:'fathers',subject:'augustine'}],
 quiz:['What changes when the singer enters the valley?',['The singer begins speaking directly to God.','The valley disappears.','A hired guard takes over.'],0,'Compare “He hath brought me” in verse 2 with “thou art with me” in verse 4.']
 },
 {
 id:'peter',topic:'The papacy',title:'Why does Jesus give Peter keys?',
 summary:'Compare a royal household in Isaiah with a confession, a failure and a commission.',
 steps:[
 ['Isa.22.22',15,25,'A key on a shoulder',
 'One official is dismissed and another receives responsibility for a royal household. A key conveys power to admit and exclude on the king’s behalf. The office helps explain Matthew’s image. Isaiah is speaking first about Eliakim.',
 'The royal household of Judah','Jerusalem','Isaiah addresses an official who has cut himself a prestigious tomb. The transfer of authority is a judgment on how he used his office.',scripture('isaiah/22')],
 ['Matt.16.18',13,20,'Two declarations of identity',
 'Simon names Jesus as the Christ. Jesus then addresses Simon as Peter and speaks of building his Church. Notice the builder and the possessive word “my.” Authority in the next verse belongs to Christ to give.',
 'Jesus’ ministry','Caesarea Philippi','Matthew specifies the district of Caesarea Philippi, inland near the sources of the Jordan. The coastal port of Caesarea is a different city.',scripture('matthew/16')],
 ['Matt.16.19',17,23,'A steward can be corrected',
 'The keys accompany the language of binding and loosing. Within a few verses Peter resists the idea of a suffering Messiah and Jesus rebukes him. The narrative lets the commission and the correction stand side by side.',
 'Jesus’ ministry','Caesarea Philippi','The next movement of the Gospel looks toward Jerusalem, where Jesus says he will suffer. Peter objects to that journey.',scripture('matthew/16')],
 ['Luke.22.32',28,34,'What happens after failure?',
 'Jesus speaks of Simon’s return before predicting the denial. The task of strengthening others will belong to someone who has needed prayer and forgiveness himself. This is a command to serve people who can also fail.',
 'The night of the arrest','Jerusalem','The conversation takes place at the supper, just after a dispute among the disciples about which of them was greatest.',scripture('luke/22')],
 ['John.21.17',15,19,'The flock still belongs to Christ',
 'Three questions about love recall Peter’s three denials. Jesus entrusts him with the care of his sheep. Centuries later Leo reads the pastoral responsibility of Peter as continuing in the service of his successors.',
 'Easter and its reception','Sea of Galilee','The Gospel places the breakfast on the shore of the Sea of Tiberias. Leo develops his reading much later as bishop of Rome.',['Leo the Great · Sermon 3, II–III','https://www.newadvent.org/fathers/360303.htm']]
 ],
 conclusion:'Catholics read the keys, the prayer for Peter and the care of the flock together. The Gospel narrates a commission. Leo shows how an early pope understood its continuation in his own ministry.',
 source:['Benedict XVI · Peter, the rock','https://www.vatican.va/content/benedict-xvi/en/audiences/2006/documents/hf_ben-xvi_aud_20060607.html'],further:['Explore Peter’s pontificate','church',{group:'popes',subject:'peter'}],
 quiz:['What does Isaiah add to the image of the keys?',['Eliakim became king.','The official owned the palace.','A steward acts with entrusted authority.'],2,'Eliakim receives the key of David’s household. The key is a sign of responsibility given to him.']
 },
 {
 id:'eucharist',topic:'Sacraments',title:'What does Jesus mean by “my body”?',
 summary:'Move from the bread of life to the supper and a divided congregation in Corinth.',
 steps:[
 ['John.6.35',30,40,'What is the crowd asking for?',
 'People who have eaten the loaves recall manna in the wilderness. Jesus turns their attention from Moses to the Father who gives bread from heaven, then identifies himself as that bread. Coming and believing name a response to him.',
 'Jesus’ ministry','Capernaum','The crowd crosses the lake to find Jesus. The chapter locates his teaching in the synagogue at Capernaum.',scripture('john/6')],
 ['John.6.55',52,59,'A promise about the last day',
 'Now the language includes flesh and blood. Notice the two times in the promise. The believer has life now, and Jesus will raise that person on the last day. The Douay verse here corresponds to John 6:54 in many modern Bibles.',
 'Jesus’ ministry','Capernaum','John sets this discussion near Passover. The memory of food given during the Exodus is already in the conversation.',scripture('john/6')],
 ['Luke.22.19',14,20,'Who gives the gift?',
 'Jesus takes bread, gives thanks, breaks and gives it. He speaks of his body given for others and commands remembrance. Catholic worship retains this sequence and reads the gift in the light of his approaching death.',
 'The Last Supper','Jerusalem','Luke places the meal during Passover preparations. His account of the supper continues with an argument about greatness and service.',scripture('luke/22')],
 ['1Cor.10.16',14,22,'What does communion mean?',
 'Paul appeals to a practice his readers already know. Sharing the cup and bread means participating in Christ. In the next line the single loaf also tells these many people something about their unity as a body.',
 'First century AD','Corinth','In this Roman colony, Paul’s immediate concern is whether a Christian can join in cult meals offered to other gods.',scripture('1corinthians/10')],
 ['1Cor.11.29',17,34,'When the poor go hungry',
 'Some eat well while others are humiliated. Paul retells the institution of the supper inside that dispute. His instruction to examine oneself leads to a concrete order to wait for one another. Reverence has consequences for the way people at the table are treated.',
 'First century AD','Corinth','This is the community receiving the letter. The address marks the audience, not the location where Paul wrote it.',scripture('1corinthians/11')]
 ],
 conclusion:'The Church confesses that the whole Christ is truly and substantially present under the appearances of bread and wine. Paul also asks what sharing one loaf demands of those who receive it.',
 source:ccc('§§1373–1377',mass),further:['Read St. Justin on Christian worship','church',{group:'fathers',subject:'justin',tab:'writings'}],
 quiz:['Why does Paul retell the Last Supper in 1 Corinthians 11?',['To identify the species of grain.','To correct a gathering that humiliates the poor.','To give the dimensions of the room.'],1,'Verses 17–22 describe the divisions. Verse 33 tells the community to wait for one another.']
 },
 {
 id:'mary',topic:'Mary and the Church',title:'Why call Mary the Mother of God?',
 summary:'Hear the words of Gabriel and Elizabeth before returning to the debate at Ephesus.',
 steps:[
 ['Luke.1.35',26,38,'A question in Nazareth',
 'Mary asks how she can bear a child. The angel’s answer speaks of the Holy Spirit and identifies the child as the Son of God. Watch who acts, who answers and what is said about the child before he is born.',
 'The Annunciation','Nazareth','Luke moves from Zechariah’s encounter in the Jerusalem sanctuary to a town in Galilee and a young woman named Mary.',scripture('luke/1')],
 ['Luke.1.43',39,45,'Elizabeth recognizes her visitor',
 'Two mothers meet. Elizabeth, filled with the Holy Spirit, calls Mary the mother of her Lord. These words are a greeting within a family. Their importance for Christian theology comes from the identity of that Lord.',
 'The Visitation','Judean hill country','Luke gives a region and leaves the town unnamed. The marker represents the hill country. Tradition associates the visit with Ein Karem.',scripture('luke/1')],
 ['John.2.5',1,11,'Whose word should the servants trust?',
 'At the wedding Mary notices a need and brings it to Jesus. Then she directs the servants to him. John calls the result a sign because it discloses Jesus’ glory and the disciples begin to believe in him.',
 'Jesus’ ministry','Cana','The exact site of Cana is debated. The map gives a traditional location in Galilee. The account makes a wedding the setting for the first sign.',scripture('john/2')],
 ['Acts.1.14',12,15,'Where is Mary after the Ascension?',
 'Luke names Mary among those who wait and pray together. The list broadens from the eleven apostles to the women, Mary and Jesus’ relatives. Here the mother of Jesus shares the expectation of the whole community.',
 'Before Pentecost','Jerusalem','The group has returned from the Mount of Olives. Acts gives a city and an upper room, without enough detail to establish the precise building.',scripture('acts/1')],
 ['John.1.14',1,14,'The question the council had to answer',
 'John’s opening identifies the Word as divine. Verse 14 says that this Word became flesh. In 431 the bishops at Ephesus defended the title Theotokos, God-bearer. A mother bears a person. The person Mary bore is the divine Son who took human nature from her.',
 'Council of Ephesus · AD 431','Ephesus','The map marks the council that defended the title. It makes no claim about where Mary spent her final years.',ccc('§466',incarnation)]
 ],
 conclusion:'The title identifies Jesus. Mary is his mother according to his humanity. The eternal Son already existed before his human birth, and Mary is not the origin of his divinity.',
 source:ccc('§§464–469',incarnation),further:['Open the Council of Ephesus','church',{group:'councils',subject:'ephesus'}],
 quiz:['What does the title Mother of God safeguard?',['That Mary gave the Son his divine nature.','That Mary was born in Ephesus.','That the child Mary bore is the eternal Son made human.'],2,'At Ephesus the central question concerned the identity of the child. John 1:14 keeps the Word as the subject of the sentence.']
 },
 {
 id:'leo',topic:'St. Leo and the Tome',title:'How can Jesus weep and raise Lazarus?',
 summary:'Read the episode in Bethany with St. Leo, then follow his letter to Chalcedon.',
 steps:[
 ['John.11.35',32,37,'Jesus weeps with the mourners',
 'Jesus sees Mary and the people with her weeping. He asks where Lazarus has been laid and weeps himself. Some see love in the tears. Others wonder why the healer did not prevent this death. John allows the question to stand.',
 'The Gospel scene','Bethany','Bethany is near Jerusalem. Mourners from the city are present with Martha and Mary. This Mary is the sister of Lazarus.',scripture('john/11')],
 ['John.11.43',38,44,'Listen for the change of voice',
 'The one who asked where the body lay now calls the dead man out. The stone has to be removed and the burial cloths untied. John puts a command that restores life among very ordinary physical actions.',
 'The same encounter','Bethany','John says Lazarus has been in the tomb four days. The conversation with Martha makes the condition of the body part of the scene.',scripture('john/11')],
 ['John.1.14',1,14,'How Leo reads the pair',
 'In section IV of his Tome, Leo connects the opening of John with the tears and the command at the grave. Tears show real human feeling. Giving life shows divine power. The subject of both actions is the same Son. Open the letter below to follow his argument.',
 'Letter 28 · AD 449','Rome','Leo wrote as bishop of Rome to Flavian, bishop of Constantinople, amid the dispute about Eutyches and Christ’s humanity.',['Leo the Great · Tome, section IV',leo]],
 ['Luke.24.39',36,43,'The risen Christ still has a body',
 'The disciples think they are seeing a spirit. Jesus invites them to look and touch, then eats in front of them. Leo appeals to these encounters in section V. The bodily reality of the resurrection matters for what Christians confess about the Incarnation.',
 'The recipient of the Tome · AD 449','Constantinople','The pin marks Flavian’s see. Luke places the encounter in Jerusalem. The distance on this map belongs to the debate over how to read that encounter.',['Leo the Great · Tome, section V',leo]],
 ['Heb.2.14',14,18,'What the council protected',
 'Hebrews says the Son shared the flesh and blood of those he came to save. At Chalcedon the bishops confessed one and the same Christ, fully divine and fully human. The distinction of the natures remains within the unity of the person.',
 'Council of Chalcedon · AD 451','Chalcedon','The council met across the Bosporus from Constantinople during the reign of Marcian. The bishops heard Leo’s letter and examined its agreement with the faith they had received.',ccc('§§467–469',incarnation)]
 ],
 conclusion:'Ask “Who acts?” and then “What does this action reveal?” One Son weeps in his humanity and gives life by divine power. Leo’s distinction lets the reader take both parts of the scene seriously.',
 source:['Benedict XVI · Leo and Chalcedon','https://www.vatican.va/content/benedict-xvi/en/audiences/2008/documents/hf_ben-xvi_aud_20080305.html'],further:['Read the Tome, section IV','lesson',{index:3}],
 quiz:['Why does Leo put the tears and the command together?',['They show two independent persons acting.','They disclose two natures in the one Son.','They show the tears were only an appearance.'],1,'At the grave the same Christ who is moved by grief commands Lazarus to come out. Read section IV of the Tome.']
 },
 {
 id:'departed',topic:'Hope and the last things',title:'Why pray for the dead?',
 summary:'Distinguish the account in Maccabees from later theological explanations.',
 steps:[
 ['Wis.3.1',1,9,'Two ways of seeing death',
 'Bystanders see disaster. The writer says that the just remain in God’s care. Watch how the first four verses move from the appearance of defeat to the hope of immortality. They give a reason for hope without describing an entire afterlife.',
 'Jewish wisdom in Greek','Alexandria','Many scholars place this work in the Greek-speaking Jewish community of Alexandria. That is a proposed setting for the writing, rather than the scene of a narrated death.',scripture('wisdom/3')],
 ['2Macc.12.40',38,42,'A discovery after battle',
 'The survivors return to bury the fallen and discover forbidden objects associated with the idols of Jamnia. Grief now includes a question about sin. They praise God’s justice in verse 41 and then pray in verse 42 for the sin to be forgiven.',
 'Second century BC','Jamnia','The text identifies the origin of the objects with Jamnia. This pin marks that connection. The men had fallen in the campaign against Gorgias.',scripture('2maccabees/12')],
 ['2Macc.12.46',42,46,'Why send an offering?',
 'Judas sends a collection to Jerusalem. The narrator explicitly asks what sense prayer for the dead would make without resurrection. Read the reasoning of verses 43–45 before the conclusion about prayer. The claim is about the possibility of mercy beyond death.',
 'Second century BC','Jerusalem','The offering is sent to Jerusalem for sacrifice. The Temple is central to the action even though the soldiers were buried elsewhere.',scripture('2maccabees/12')],
 ['2Tim.1.18',15,18,'What can we infer about Onesiphorus?',
 'The writer asks for mercy on the household, then for mercy for Onesiphorus on the day of judgment. Some interpreters infer that he has died. The letter does not explicitly say so. This is a possible parallel with Maccabees, with a different degree of certainty.',
 'An early Christian letter','Rome','The letter remembers Onesiphorus seeking out Paul in Rome and serving in Ephesus. The account of his kindness grounds the prayer for him.',scripture('2timothy/1')],
 ['1Cor.3.15',10,17,'What does the fire test?',
 'Paul compares the work of those building up the community with materials in a building. The work can be lost while the builder is saved. Catholics have read this image alongside other texts on purification. Paul’s immediate subject is responsibility for the Church.',
 'First century AD','Corinth','Rival groups in Corinth appeal to different leaders. Paul identifies Christ as the one foundation on which all the workers must build.',scripture('1corinthians/3')]
 ],
 conclusion:'Catholic teaching calls the final purification of those who die in God’s friendship purgatory. Their salvation is assured. The Church prays for the departed and offers the Eucharist for them. The Catechism cites 2 Maccabees directly.',
 source:ccc('§§1030–1032',purgatory),further:['Study the offering in full','study',{verse:'2Macc.12.46',edition:'drc',view:'reading',from:38,to:46}],
 quiz:['Which text explicitly ties prayer for the dead to resurrection?',['2 Maccabees 12','2 Timothy 1','1 Corinthians 3'],0,'The reasoning appears in 2 Maccabees 12:43–46. The other readings raise related questions.']
 },
 {
 id:'baptism',topic:'Sacraments',title:'What does water have to do with new life?',
 summary:'Follow a promise to exiles, the Jordan, Pentecost and Paul’s image of burial.',
 steps:[
 ['Ezek.36.25',22,28,'Water, heart and spirit',
 'The promise addresses a scattered people. God will gather them, cleanse them and give them a new heart. Notice the verbs in the first person. The one who promises restoration also promises the power to live differently.',
 'The Babylonian exile','Babylon','The displaced audience has lost land and sanctuary. The city marks the empire of exile. The prophet speaks of restoration to Israel’s own land.',scripture('ezekiel/36')],
 ['Mark.1.9',9,13,'Who is named at the Jordan?',
 'Jesus comes from Nazareth to be baptized. The Spirit descends and the voice identifies him as the beloved Son. Mark leads directly into the wilderness. Naming and mission come together before Jesus proclaims the kingdom.',
 'Jesus’ ministry','Jordan River','The marker is near the traditional baptismal site on the lower Jordan. Mark names the river without giving an exact crossing.',scripture('mark/1')],
 ['Matt.28.19',16,20,'Who can receive baptism?',
 'On a mountain in Galilee, the risen Christ commissions the eleven to make disciples of all nations. Baptizing and teaching are held together. Ask what name is spoken and what lifelong task follows the act of baptism.',
 'After the Resurrection','Galilee','Matthew gives the region and identifies a mountain without naming the peak. The pin represents the larger region.',scripture('matthew/28')],
 ['Acts.2.38',36,42,'What should we do?',
 'Peter’s hearers ask for a response to the news of the crucified and risen Jesus. Peter connects repentance, baptism, forgiveness and the gift of the Spirit. Verse 42 describes the shared life that follows.',
 'Pentecost','Jerusalem','Acts has gathered pilgrims from many regions for the feast. Their question leads to teaching, fellowship, breaking bread and prayer.',scripture('acts/2')],
 ['Rom.6.4',1,11,'Why speak of burial?',
 'Paul answers a provocative suggestion that more sin might bring more grace. He recalls baptism as sharing Christ’s death and resurrection. The aim of the comparison is a new manner of life that begins now.',
 'First century AD','Rome','Rome is the destination of the letter. The Roman believers’ common baptism gives Paul a starting point for his argument.',scripture('romans/6')]
 ],
 conclusion:'The Catholic baptismal liturgy recalls the waters of creation, deliverance and the Jordan. Paul supplies the central connection to Christ. The baptized share his death and are called to walk in the life of his resurrection.',
 source:ccc('§§1217–1228',baptism),further:['Study baptism at Pentecost','study',{verse:'Acts.2.38',edition:'drc',from:36,to:42}],
 quiz:['What does Paul ask baptized people to do in Romans 6?',['Return to the Jordan every year.','Continue in sin to receive more grace.','Walk in newness of life.'],2,'Verse 4 connects Christ’s resurrection to a change in conduct. The opening verses reject the proposal to continue in sin.']
 }
]
export const courses=paths.map(p=>({...p,steps:p.steps.map(([verse,from,to,title,body,period,place,context,source])=>
 ({verse,from,to,title,body,period,place,context,source}))}))
export const courseById=new Map(courses.map(p=>[p.id,p]))
export function pathsFor(v){
 if(!v)return []
 const key=v.id.slice(0,v.id.lastIndexOf('.')+1)
 if(key==='Lev.11.'||(key==='Tob.1.'&&[11,12].includes(v.n)))return [courseById.get('food')]
 return courses.filter(p=>p.steps.some(s=>s.verse.startsWith(key)&&s.from<=v.n&&s.to>=v.n))
}
