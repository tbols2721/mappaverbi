// IDs and comparisons use the verse numbering in the bundled Douay-Rheims.
const catechism={
  "rise": "https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_two/article_5/paragraph_2_on_the_third_day_he_rose_from_the_dead.index.html",
  "cross": "https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_two/article_4/paragraph_2_jesus_died_crucified.index.html",
  "dead": "https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_two/article_5/paragraph_1_christ_descended_into_hell.index.html",
  "communion": "https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_one/article_3/vi_the_paschal_banquet.html",
  "offering": "https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_one/article_3/v_the_sacramental_sacrifice_thanksgiving_memorial_presence.index.html"
}
const ccc=(key,sections)=>['Catechism of the Catholic Church · '+(sections.includes('–')?'§§':'§')+sections,catechism[key]]
const luke=v=>['USCCB · Luke 22:'+v,'https://bible.usccb.org/bible/luke/22']
const john=v=>['USCCB · John 20:'+v,'https://bible.usccb.org/bible/john/20']
const acts=v=>['USCCB · Acts 2:'+v,'https://bible.usccb.org/bible/acts/2']
const corinthians=v=>['USCCB · 1 Corinthians 11:'+v,'https://bible.usccb.org/bible/1corinthians/11']
const augustine=n=>['St Augustine · Tractate '+n+' on John','https://www.newadvent.org/fathers/1701'+n+'.htm']
const chrysostom=n=>['St John Chrysostom · Homily '+n+' on '+(n<10?'Acts':'1 Corinthians'),
  'https://www.newadvent.org/fathers/'+(n<10?'21010':'2201')+n+'.htm']

export default {

  // The Last Supper
  'Luke.22.14': [
    'The hour for the Passover meal has arrived. Luke calls those at table apostles, the people Jesus chose to send out. They will carry the memory of what he does here into the life of the Church.',
    'Luke.22.8', 'Peter and John prepared the meal at which Jesus now presides.',
    ...luke('14–20')
  ],
  'Luke.22.15': [
    '“Pasch” is Passover, Israel’s feast of deliverance from slavery in Egypt. The repeated word “desire” conveys how deeply Jesus wants to share this particular meal with his friends before he suffers.',
    'Exod.12.14', 'Exodus gives each generation a place in the story by requiring it to keep the feast.',
    ...luke('15')
  ],
  'Luke.22.16': [
    'Jesus looks ahead even as the meal recalls the past. He expects the work of deliverance celebrated at Passover to reach its fulfillment in God’s kingdom.',
    'Isa.25.6', 'Isaiah pictures God’s final generosity as a banquet to which all peoples are invited.',
    ...luke('15–16')
  ],
  'Luke.22.17': [
    'Luke describes a cup here and another mention of the cup after supper in verse 20. At this point Jesus asks the apostles to share what he has received with thanks. Listen for the change when he later speaks of the covenant.',
    '1Cor.10.16', 'Paul also speaks of a shared cup of blessing and makes explicit its meaning as communion in Christ’s blood.',
    ...luke('17–20')
  ],
  'Luke.22.18': [
    'The fruit of the vine is wine. Jesus speaks about drinking it again in terms of the coming kingdom, just as he spoke of eating the Passover in verse 16. His farewell holds open the prospect of another meal together.',
    'Matt.26.29', 'Matthew makes the promise of reunion explicit by including the words “with you.”',
    ...luke('18')
  ],
  'Luke.22.19': [
    'Jesus takes bread, gives thanks, breaks it and gives it to the apostles. His words identify the gift with his body offered for them. In Catholic worship this memorial makes his one sacrifice present whenever the Church celebrates the Eucharist.',
    '1Cor.11.24', 'Paul records the command to repeat this action in a letter to a community already gathering for the Lord’s Supper.',
    ...ccc('offering','1362–1367')
  ],
  'Luke.22.20': [
    '“New testament” here means a new covenant, a bond established by God with his people. At the cup after supper Jesus identifies the blood that seals it as his own. His words interpret the death about to take place.',
    'Exod.24.8', 'At Sinai Moses names the blood of the covenant as he sprinkles it over the people.',
    ...luke('20')
  ],
  'Luke.22.21': [
    'The hand on the table makes the betrayal painfully close. Jesus has just offered himself for his companions, and one of the people sharing his food is already committed to handing him over.',
    'Ps.40.10', 'The psalmist also measures the pain of betrayal by remembering bread shared with a trusted friend.',
    ...luke('21')
  ],
  'Luke.22.22': [
    'Jesus holds together God’s purpose and the betrayer’s responsibility. The warning of woe would make little sense if Judas had no moral choice. The Church teaches that God’s plan includes the free responses of human beings.',
    'Acts.2.23', 'Peter speaks of both God’s foreknowledge and the responsibility of those who carried out the crucifixion.',
    ...ccc('cross','599–600')
  ],
  'Luke.22.23': [
    'The apostles cannot tell which companion will betray Jesus. Luke follows their uncertainty with a dispute about rank. The whole table has more to learn about the kind of service Jesus has just shown.',
    'Luke.22.24', 'The next question about who is greatest exposes how quickly concern about betrayal gives way to rivalry.',
    ...luke('23–24')
  ],

  // The Resurrection
  'John.20.1': [
    'The first day of the week is Sunday. Mary Magdalene arrives in darkness and sees the stone moved from the tomb. John carefully limits her first discovery to what she can see from outside.',
    'John.19.41', 'The garden and the new tomb in the burial account establish the setting to which Mary returns.',
    ...john('1')
  ],
  'John.20.2': [
    'Mary assumes that someone has moved the body. John names her alone, though her report uses “we.” That plural may preserve a memory of other women visiting the tomb.',
    'Luke.24.10', 'Luke names Joanna and Mary the mother of James among the women who bring news to the apostles.',
    ...john('2')
  ],
  'John.20.3': [
    'Peter and the beloved disciple leave to check Mary’s report. John gives two people a chance to inspect the place where the body lay before describing an encounter with the risen Jesus.',
    'Luke.24.12', 'Luke also describes Peter going to the tomb and coming away full of questions.',
    ...john('3–10')
  ],
  'John.20.4': [
    'John distinguishes reaching the tomb first from being first to enter it. The faster runner pauses at the opening. Peter will arrive later and walk straight inside.',
    'John.21.7', 'At the lake the beloved disciple again recognizes something first while Peter is the one who plunges into action.',
    ...john('3–8')
  ],
  'John.20.5': [
    'From the entrance the disciple sees the linen left behind. John has already told readers who used those cloths and why. Their presence turns the earlier account of burial into a clue for Easter morning.',
    'John.19.40', 'Joseph and Nicodemus wrapped Jesus’ body in linen with spices according to Jewish burial custom.',
    ...john('5–8')
  ],
  'John.20.6': [
    'Peter crosses the threshold. He sees the same cloths his companion saw, and his position inside lets him inspect how the separate pieces lie. John gives the reader these details before drawing a conclusion.',
    'Luke.24.24', 'The travelers to Emmaus also report that companions checked the tomb and confirmed what the women had said.',
    ...john('6–8')
  ],
  'John.20.7': [
    'The “napkin” is the cloth that covered the head of the dead man. It lies apart from the other wrappings. John draws attention to what Jesus has left behind in the place of burial.',
    'John.11.44', 'Lazarus emerged still wrapped in his grave clothes and needed help removing them.',
    ...john('6–8')
  ],
  'John.20.8': [
    'John connects seeing the burial cloths with the beloved disciple’s first act of faith. The Catechism calls the empty tomb an essential sign while acknowledging that an absent body alone could have other explanations.',
    'John.2.22', 'John earlier describes how the resurrection enabled the disciples to believe what Jesus had said about raising the temple of his body.',
    ...ccc('rise','640')
  ],
  'John.20.9': [
    'The disciples have yet to understand how Scripture points to the resurrection. John gives no single proof text here. The meaning of what they have seen will become clearer as they reread the story of God’s promises.',
    'Luke.24.46', 'In Luke the risen Jesus himself teaches the disciples to read Scripture in light of his death and rising.',
    ...john('9')
  ],
  'John.20.10': [
    'The two disciples leave the garden and return to their lodging. John closes the account of their inspection without recording a conversation on the way home. The next scene belongs to the woman who stays.',
    'John.20.19', 'That evening the disciples are still behind closed doors when Jesus comes among them.',
    ...augustine(121)
  ],
  'John.20.11': [
    '“Without” means outside the tomb. Augustine notices that love keeps Mary at the place the other disciples have left. Still weeping, she bends down to look inside for herself.',
    'John.11.33', 'Jesus himself had stood among mourners weeping at the grave of Lazarus.',
    ...augustine(121)
  ],
  'John.20.12': [
    'Two angels mark the space where the body lay, one at each end. Their positions direct attention to the very absence that has distressed Mary. In John they begin by asking her about her tears.',
    'Luke.24.4', 'Luke also describes two figures in bright clothing appearing to the women at the tomb.',
    ...john('12')
  ],
  'John.20.13': [
    'Mary’s reply has changed since she spoke to Peter. She now calls Jesus “my Lord” and speaks in the singular. The disappearance of the body has become the loss of someone she knows and loves.',
    'John.20.2', 'Her earlier report used “we” as she described what she and others could not explain.',
    ...john('13')
  ],
  'John.20.14': [
    'Mary turns from the angels and sees the person she has been seeking. Recognition takes longer than sight. John lets the reader know who stands in the garden before Mary herself knows.',
    'Luke.24.16', 'The travelers to Emmaus likewise see the risen Jesus and walk with him before recognizing him.',
    ...john('14')
  ],
  'John.20.15': [
    'The tomb stands in a garden, so Mary takes the stranger for its keeper. Jesus asks whom she wants, and she answers by asking where the body lies. The reader can hear how close she is to the answer.',
    'John.1.38', 'Jesus’ first words to two prospective disciples also ask them to name what they seek.',
    ...john('15')
  ],
  'John.20.16': [
    'One word changes the encounter when Jesus calls Mary by name. She replies “Rabboni,” a personal way of addressing her teacher. The familiar voice enables her to recognize the living person before her.',
    'John.10.3', 'The good shepherd calls his own sheep by name and they know his voice.',
    ...john('16')
  ],
  'John.20.17': [
    'The Douay phrase “Do not touch me” can also be rendered as a request to stop holding on. Jesus gives Mary a task that requires her to leave the garden. She is to tell those he now calls brothers of his return to the Father.',
    'Matt.28.9', 'Matthew describes women clasping the risen Jesus’ feet in worship, a useful comparison for the gesture here.',
    ...john('17')
  ],
  'John.20.18': [
    'Mary’s second report rests on an encounter with the living Lord. She faithfully adds what Jesus told her to say. The Catechism honors the women as the first bearers of Easter news to the apostles themselves.',
    'Mark.16.10', 'Mark also describes Mary taking the news to companions who are still in mourning.',
    ...ccc('rise','641')
  ],
  'John.20.19': [
    'Fear has shut the doors on Easter evening. The disciples, themselves Jewish, fear those hostile to Jesus in Jerusalem. His first gift to this frightened gathering is the peace he promised before he died.',
    'John.14.27', 'Jesus had promised a peace capable of sustaining them when their hearts were troubled.',
    ...john('19')
  ],
  'John.20.20': [
    'Jesus shows his hands and the wound in his side. The disciples recognize their crucified friend in the risen Lord standing before them. Joy follows this recognition.',
    'John.19.34', 'John recorded the piercing of Jesus’ side so that readers know the history of this wound.',
    ...john('20')
  ],
  'John.20.21': [
    'Jesus repeats the greeting of peace and gives it a purpose. The disciples are to carry forward the mission the Father entrusted to him. The word apostle means someone sent on such a mission.',
    'John.17.18', 'The sending announced here was already part of Jesus’ prayer for the disciples before his arrest.',
    ...john('21')
  ],
  'John.20.22': [
    'Jesus accompanies the gift of the Holy Spirit with the act of breathing on the disciples. The gesture brings creation to mind. The community sent out into the world receives its new life from the risen Christ.',
    'Gen.2.7', 'In Genesis the human being lives when God breathes life into the body formed from earth.',
    ...john('22')
  ],
  'John.20.23': [
    'The commission to forgive or retain sins comes immediately after the gift of the Spirit. At the Council of Trent the Church identified this ministry with the sacrament of Penance. The authority exercised in absolution comes from the risen Christ.',
    'Matt.18.18', 'Matthew also records a commission to the disciples in which binding and loosing on earth have consequences in heaven.',
    ...john('23')
  ],
  'John.20.24': [
    'Didymus is the Greek word for twin. John gives no reason for Thomas’s absence. Missing that first meeting leaves him dependent on the testimony of his friends.',
    'John.11.16', 'The same disciple once urged his companions to follow Jesus toward danger even at the risk of death.',
    ...john('24')
  ],
  'John.20.25': [
    'The disciples give Thomas the same news Mary gave them. He asks to inspect the wounds that Jesus had already shown the others. His demand centers on whether the one they saw really is the man who died.',
    'John.20.18', 'Mary’s singular “I have seen” has now become the group’s “we have seen.”',
    ...john('25')
  ],
  'John.20.26': [
    'Counting both Sundays gives the interval of eight days. This time Thomas is with the others. John repeats the closed doors and the greeting of peace so the reader can see exactly what has changed.',
    'Acts.20.7', 'Acts describes a later Christian gathering on the first day of the week to break bread.',
    ...john('26')
  ],
  'John.20.27': [
    'Jesus replies to the demands Thomas had made in his absence. He offers his hands and side, then calls Thomas to faith. John records the invitation and Thomas’s answer without saying whether he actually touched the wounds.',
    'Luke.24.39', 'Luke also describes an invitation to touch the risen Jesus as evidence of his bodily presence.',
    ...john('27')
  ],
  'John.20.28': [
    'Thomas speaks directly to Jesus and addresses him as both Lord and God. The confession turns the Gospel’s opening claim about the Word into the personal prayer of a disciple. The repeated “my” makes the recognition his own.',
    'John.1.1', 'The first verse of John identifies the Word as God before the reader has even heard the name Jesus.',
    ...john('28')
  ],
  'John.20.29': [
    'Jesus turns from the experience of one eyewitness to the generations who will depend on testimony. His blessing includes readers who have never stood in that room. The following verses explain how the written Gospel can serve their faith.',
    '1Pet.1.8', 'Peter addresses believers whose love and joy have grown without seeing Jesus in person.',
    ...john('29')
  ],
  'John.20.30': [
    'John tells us that he has selected which signs to record. The disciples saw more than the book contains. Augustine points out how much this sounds like an ending even though a further encounter by the lake follows.',
    'John.21.25', 'The final verse of the next chapter returns to the impossibility of recording everything Jesus did.',
    ...augustine(122)
  ],
  'John.20.31': [
    'John finally names the reader as the reason for writing. The signs invite faith that Jesus is the Messiah and God’s Son. The intended outcome is a share in the life that he gives.',
    '1John.5.13', 'The first letter of John also links the act of writing with the reader’s faith in the Son and possession of eternal life.',
    ...john('30–31')
  ],

  // Pentecost
  'Acts.2.1': [
    'Pentecost takes its Greek name from the fiftieth day. The disciples gather during Israel’s Feast of Weeks, a harvest festival. Chrysostom sees a fitting occasion for the first great harvest of believers.',
    'Lev.23.16', 'Leviticus gives the count of fifty days and describes an offering from the new crop.',
    ...chrysostom(4)
  ],
  'Acts.2.2': [
    'The first sign reaches the ears. Luke compares the sound filling the house to a wind driven with great force. An ordinary experience of something invisible announces the presence of the Spirit.',
    'John.3.8', 'Jesus used the sound of the wind to help Nicodemus imagine how the Spirit works.',
    ...acts('2')
  ],
  'Acts.2.3': [
    'What looks like fire divides and rests on each person. Luke combines the biblical sign of God’s presence with the shape of a tongue, preparing us for the gift of speech.',
    'Exod.19.18', 'At Sinai the people also saw fire when God came among them to establish the covenant.',
    ...acts('3')
  ],
  'Acts.2.4': [
    'The Spirit fills the whole gathering and gives them words in different languages. Luke soon lets the audience explain what this means. The Church’s mission across language boundaries begins in a single room.',
    'Acts.1.8', 'Jesus had promised the Spirit would equip witnesses to carry his message from Jerusalem to the ends of the earth.',
    ...acts('4')
  ],
  'Acts.2.5': [
    'Jewish communities lived far beyond Judea. Luke introduces devout people from those scattered communities who are now in Jerusalem. They form an international audience before the apostles travel abroad.',
    'Acts.8.27', 'Acts later introduces a court official from Ethiopia who has traveled to Jerusalem to worship.',
    ...acts('5')
  ],
  'Acts.2.6': [
    'The crowd is bewildered for an unusual reason. People from different places all understand what they hear. The Spirit makes communication possible while leaving each listener’s language intact.',
    'Gen.11.7', 'At Babel people lose the ability to understand each other, which makes the shared understanding at Pentecost stand out.',
    ...acts('6')
  ],
  'Acts.2.7': [
    'The hearers identify the speakers as Galileans from northern Israel. What astonishes them is the distance between the speakers’ apparent background and the range of languages they can speak.',
    'Matt.26.73', 'During the Passion Peter’s speech had made his regional origins recognizable to bystanders.',
    ...acts('7')
  ],
  'Acts.2.8': [
    'The listeners speak of the language in which they were born. For someone far from home, praise of God now sounds familiar and personal. The audience itself testifies to the reach of this gift.',
    '1Cor.14.9', 'Paul also insists that speaking in a gathering should make meaning accessible to those listening.',
    ...acts('8')
  ],
  'Acts.2.9': [
    'The list begins east of the Roman frontier and turns toward Judea and the provinces of Asia Minor. “Asia” here names a Roman province in western Anatolia. The roll call spans more than one empire.',
    '1Pet.1.1', 'The opening of First Peter names Christians living in several of these same provinces.',
    ...acts('9')
  ],
  'Acts.2.10': [
    'The list crosses from Asia Minor to Egypt and the North African coast near Cyrene. Visitors from Rome bring the imperial capital into the scene. The news Luke will eventually follow all the way to Rome is already heard by people from there.',
    'Mark.15.21', 'Simon, who carried Jesus’ cross, also came from Cyrene.',
    ...acts('10')
  ],
  'Acts.2.11': [
    '“Proselytes” were people who had joined the Jewish faith. The crowd includes them alongside Jews by birth. At last the audience tells us what everyone has heard, praise for the mighty things God has done.',
    'Acts.10.46', 'The household of Cornelius will later praise God in tongues as the Spirit comes upon them.',
    ...acts('11')
  ],
  'Acts.2.12': [
    'The crowd has understood the words, but the meaning of the event remains open. Their question prepares the reader for Peter’s speech. Even a remarkable sign needs interpretation.',
    'Luke.2.19', 'Mary likewise ponders what she hears after the shepherds bring news of a sign.',
    ...acts('12')
  ],
  'Acts.2.13': [
    'Some observers explain the excitement by suggesting the speakers have had too much wine. Luke includes the skeptical reaction because Peter will address it directly. The crowd is divided before the preaching begins.',
    'Luke.7.34', 'Jesus also recalls an accusation about drinking used to dismiss his ministry.',
    ...acts('13')
  ],
  'Acts.2.14': [
    'Peter speaks while the other eleven stand with him. The restored group of Twelve gives public testimony through one spokesman. This speech is an early example of what Christians call the kerygma, the proclamation of Christ’s death and resurrection.',
    'Acts.1.26', 'The choice of Matthias explains how Peter can stand with eleven companions after Judas’s death.',
    ...acts('14')
  ],
  'Acts.2.15': [
    'The third hour was about nine in the morning, counting from sunrise. Peter begins with the time everyone knows before turning to prophecy. Chrysostom points out that the time is only the start of his answer.',
    'Mark.15.25', 'Mark uses the same way of reckoning hours to place the crucifixion in the morning.',
    ...chrysostom(5)
  ],
  'Acts.2.16': [
    'Peter offers a second explanation for what the crowd has heard. He introduces the prophet Joel, whose promise will give the speech its opening theme. The gift once announced for the future is happening before his listeners.',
    'Joel.2.28', 'Joel begins the promise with an outpouring of the Spirit on people of every age.',
    ...acts('16')
  ],
  'Acts.2.17': [
    'Peter places Joel’s promise in the “last days.” Both sons and daughters will speak for God. Young and old receive different images of the same generous outpouring.',
    'Acts.21.9', 'Acts later introduces Philip’s four daughters as women who exercised the gift of prophecy.',
    ...chrysostom(5)
  ],
  'Acts.2.18': [
    'The quotation reaches people at the bottom of the social order. Even male and female servants will speak as prophets. Nobody’s standing in a household determines whether God may speak through that person.',
    'Joel.2.29', 'Joel expressly names the servants who might otherwise be overlooked in the promise to all.',
    ...acts('18')
  ],
  'Acts.2.19': [
    'The prophecy widens from individual voices to signs on the scale of heaven and earth. Fire appeared in the house, but the full range of images here belongs to Joel’s vision of the day of the Lord.',
    'Joel.2.30', 'The words about blood, fire and smoke come from Joel’s prophetic poetry.',
    ...acts('19')
  ],
  'Acts.2.20': [
    'The images of a darkened sun and blood-colored moon announce a day of divine reckoning. Peter lets the language of warning stand before he reaches the invitation to call upon the Lord.',
    'Joel.2.31', 'Joel uses these startling changes in the heavens to signal the approach of the Lord’s day.',
    ...acts('20')
  ],
  'Acts.2.21': [
    'Joel’s promise ends with an invitation open to anyone who calls on the Lord. Keep that title in mind as Peter starts to speak about Jesus. At the end of his argument Peter will name the risen Jesus as Lord.',
    'Rom.10.13', 'Paul quotes the same promise while teaching about faith in Jesus across the boundary between Jew and Gentile.',
    ...acts('21')
  ],
  'Acts.2.22': [
    'Peter turns from the words of Joel to events his audience can remember. He begins with Jesus of Nazareth and the public deeds through which God showed who he was. Resurrection testimony will follow this appeal to shared knowledge.',
    'Luke.24.19', 'The travelers to Emmaus likewise remember Jesus as powerful in deed and word before God and the people.',
    ...chrysostom(6)
  ],
  'Acts.2.23': [
    'Peter names human wrongdoing alongside God’s saving purpose. He speaks to a particular audience about the crucifixion under Roman authority. The Church expressly rejects assigning collective guilt to Jewish people then or today.',
    'Luke.22.22', 'At the Last Supper Jesus held together the course of his Passion and the betrayer’s responsibility.',
    ...ccc('cross','597–600')
  ],
  'Acts.2.24': [
    'The subject of the sentence changes from the people who killed Jesus to God who raised him. The Douay phrase “sorrows of hell” describes the grip of death. God releases the one whom death could never keep.',
    'Rom.6.9', 'Paul describes the risen Christ as forever beyond death’s dominion.',
    ...acts('24')
  ],
  'Acts.2.25': [
    'Peter begins quoting a psalm attributed to David. A person standing at your right hand is close enough to help. Peter asks the crowd to listen to this prayer of confidence as words about Christ.',
    'Ps.15.8', 'The matching verse of the Douay psalm explains the speaker’s steadiness by the Lord’s constant presence.',
    ...acts('25')
  ],
  'Acts.2.26': [
    'Heart, tongue and flesh all share the hope expressed in the psalm. The last phrase matters especially for Peter’s argument. He is about to explain what hope can mean for a body laid in a grave.',
    'Ps.15.9', 'The Douay psalm preserves the same movement from inward joy to bodily rest.',
    ...acts('26')
  ],
  'Acts.2.27': [
    '“Hell” here translates Hades, the realm of the dead. The second half of the verse explains what entry into death will mean for the Holy One. His body will be spared the decay that normally follows burial.',
    'Ps.15.10', 'The psalm pairs release from the realm of the dead with the promise that the Holy One will escape corruption.',
    ...ccc('dead','632–633')
  ],
  'Acts.2.28': [
    'God’s “countenance” means his presence turned toward the person who prays. The hope Peter finds in this psalm reaches beyond escape from the grave to the joy of life with God. This line appears in Psalm 15 verse 11 in the Douay text and at the end of verse 10 in the Latin Vulgate.',
    'Ps.20.7', 'Another royal psalm also describes the joy that comes from seeing God’s face.',
    ...acts('28')
  ],
  'Acts.2.29': [
    'Peter invites his listeners to consider a local landmark, the tomb they associate with David. The king’s burial raises a problem for anyone who hears the promise of freedom from decay as a claim about David alone.',
    '1Kgs.2.10', 'The account of David’s death places his burial in the city that bore his name.',
    ...chrysostom(6)
  ],
  'Acts.2.30': [
    'Peter now calls David a prophet. The expression “fruit of his loins” means a descendant. God’s oath about the throne gives Peter grounds for hearing David speak about a king yet to come.',
    'Ps.131.11', 'The royal psalm records the oath to place one of David’s descendants on his throne.',
    ...acts('30')
  ],
  'Acts.2.31': [
    'Peter identifies the Holy One of the psalm with the risen Christ. David’s own grave remains, while the descendant he foresaw has passed through death without bodily decay. That distinction resolves the puzzle Peter raised.',
    'Acts.13.37', 'Paul later uses the same argument about freedom from decay in his sermon at Antioch in Pisidia.',
    ...acts('31')
  ],
  'Acts.2.32': [
    'The voice of the sermon changes from a quotation of David to the testimony of living witnesses. Peter points to his companions when he says “we.” The event they proclaim concerns the same Jesus whose deeds the crowd remembers.',
    'Luke.24.48', 'The risen Jesus had told the disciples that bearing witness would be their task.',
    ...acts('32')
  ],
  'Acts.2.33': [
    'Peter finally explains what the crowd can see and hear. The outpouring of the Spirit is the work of Jesus exalted at the Father’s right hand. Pentecost thus bears witness to the Resurrection.',
    'John.15.26', 'Jesus had promised to send the Spirit of truth from the Father to testify about him.',
    ...acts('33')
  ],
  'Acts.2.34': [
    'Peter introduces another psalm of David. The first Lord speaks to someone David himself calls Lord and offers him the place of honor. Peter reads this royal invitation as a word about Christ’s exaltation.',
    'Ps.109.1', 'The opening of the Douay psalm preserves both speakers’ titles and the invitation to sit at God’s right hand.',
    ...chrysostom(6)
  ],
  'Acts.2.35': [
    'A footstool under a king’s feet pictures the defeat of his enemies. The promise leaves room between Christ’s enthronement and the day when every hostile power has yielded.',
    '1Cor.15.25', 'Paul uses the same royal image when explaining how Christ will finally overcome even death.',
    ...acts('35')
  ],
  'Acts.2.36': [
    '“Christ” means Messiah, the anointed king. Peter brings the two psalms together by proclaiming the crucified Jesus as the reigning Lord. The crowd now knows whom Peter means when he invites them to call on the Lord.',
    'Phil.2.11', 'Paul also links the exaltation of Jesus to the public confession that he is Lord.',
    ...acts('36')
  ],
  'Acts.2.37': [
    '“Compunction” is the pain of recognizing a wrong that calls for a change of heart. Chrysostom notices how the listeners now address the apostles as brothers. Their question shifts from what the event means to what they must do.',
    'Luke.3.10', 'The crowd that heard John the Baptist also asked how repentance should change their conduct.',
    ...chrysostom(7)
  ],
  'Acts.2.38': [
    '“Do penance” here calls for repentance, a turning of the heart toward God. Peter joins that change to Baptism in the name of Jesus. Forgiveness and the gift of the Holy Spirit are promises for each person who responds.',
    'Acts.22.16', 'Ananias later summons Paul to Baptism, calling on the Lord’s name for the washing away of sins.',
    ...acts('38')
  ],
  'Acts.2.39': [
    'The promise extends across generations and across distance. Peter begins with the people standing before him and ends with everyone God calls. The rest of Acts will show how far that invitation reaches.',
    'Eph.2.13', 'Ephesians speaks of people once far away being brought near by Christ’s blood.',
    ...acts('39')
  ],
  'Acts.2.40': [
    'Luke tells us that he has given only part of Peter’s appeal. The call to leave behind a corrupt generation echoes the language of Moses. Peter is urging a response to the saving gift he has just announced.',
    'Deut.32.5', 'Moses also uses the phrase “perverse generation” to rebuke people who have turned from God.',
    ...acts('40')
  ],
  'Acts.2.41': [
    'Luke gives a rounded figure for those baptized after accepting Peter’s message. “Souls” here means people who have joined a community. The following verses describe the daily commitments into which they have entered.',
    'Acts.4.4', 'Acts again connects the spread of the word with the growing number of believers after Peter speaks at the Temple.',
    ...acts('41')
  ],
  'Acts.2.42': [
    'The Douay wording compresses several habits of the new community. The believers keep learning from the apostles, sharing life, breaking bread and praying. The Church recognizes in this breaking of bread the early Eucharistic gathering.',
    'Luke.24.35', 'The disciples at Emmaus recognized the risen Jesus as he broke the bread.',
    ...acts('42')
  ],
  'Acts.2.43': [
    '“Fear” describes awe at what God is doing among these people. Luke has just used the language of wonders and signs for Jesus’ ministry. Now the apostles’ actions continue that witness in Jerusalem.',
    'Acts.3.7', 'The next chapter gives a concrete example when Peter helps a man who could not walk stand up.',
    ...acts('43')
  ],
  'Acts.2.44': [
    'Common faith has consequences for the ownership and use of property. Luke first describes everything as held in common. The next verse shows how that ideal works when someone needs help.',
    'Acts.4.32', 'A later account in Acts links shared possessions to the believers’ unity of heart and soul.',
    ...acts('44')
  ],
  'Acts.2.45': [
    'Luke gives a practical rule for distribution. The community looks at what each person needs, and people with assets sell them to make help available. The account puts a cost on the fellowship named in verse 42.',
    'Deut.15.7', 'Deuteronomy also instructs those with resources to keep an open hand toward a neighbor in poverty.',
    ...acts('45')
  ],
  'Acts.2.46': [
    'The first believers continue to worship at the Jerusalem Temple and gather in homes to break bread. “Meat” is an older word for food. Luke gives the joy of shared meals a place alongside the public prayers of Israel.',
    'Acts.3.1', 'Peter and John’s visit to the Temple for afternoon prayer shows this pattern continuing.',
    ...acts('46')
  ],
  'Acts.2.47': [
    'The paragraph ends with two kinds of growth. People around the believers look on them with favor, and the Lord brings new members into the community. Luke gives God the final action in a chapter that began with a gift from heaven.',
    '1Cor.3.6', 'Paul also distinguishes the tasks of human workers from the growth that God gives.',
    ...acts('47')
  ],

  // The Lord’s Supper in Corinth
  '1Cor.11.17': [
    'Paul opens a correction by withdrawing praise. The Christians in Corinth have managed to make gathering for worship harmful to one another. The problem will come into focus when he describes who goes home hungry.',
    '1Cor.11.2', 'Paul’s praise earlier in the chapter makes his refusal to praise the way they meet especially pointed.',
    ...corinthians('17')
  ],
  '1Cor.11.18': [
    'The word “church” here means the people assembled for worship. Paul has heard reports of splits within the gathering and carefully says he believes them in part. His concern is what those divisions do to a shared table.',
    '1Cor.1.11', 'Earlier Paul names members of Chloe’s household as a source of reports about quarrels.',
    ...corinthians('18')
  ],
  '1Cor.11.19': [
    '“Heresies” here refers to factions within the congregation. A crisis can reveal who acts faithfully when the community is divided. Paul will return to this theme of testing when he calls for self-examination.',
    '1Cor.3.13', 'Paul earlier described a day when the quality of each person’s work would become visible.',
    ...corinthians('19')
  ],
  '1Cor.11.20': [
    'The Corinthians can occupy one room and still contradict the meaning of the Lord’s Supper. Paul questions whose supper it has become when people treat the gathering as a collection of private dinners.',
    '1Cor.10.17', 'The one bread should express the unity of all who share it as one body.',
    ...corinthians('20')
  ],
  '1Cor.11.21': [
    'Luke’s picture of common meals in Jerusalem finds a painful counterpart in Corinth. Each person goes ahead with a private supply of food. Hunger and drunkenness coexist at the same gathering, exposing the gulf between its members.',
    'Jas.2.3', 'James gives a similar example of a Christian assembly displaying differences of wealth through its seating arrangements.',
    ...corinthians('21')
  ],
  '1Cor.11.22': [
    'Paul asks a series of angry questions because members who have little are being publicly shamed. He describes contempt for those people as contempt for the Church of God. Private resources bring a responsibility to consider who has been left out.',
    'Prov.14.31', 'Proverbs connects the treatment of a poor person with the honor due that person’s Creator.',
    ...chrysostom(27)
  ],
  '1Cor.11.23': [
    'The earliest surviving New Testament account of the institution of the Eucharist appears inside a letter correcting a divided community. Paul uses the language of receiving and handing on a tradition. He takes the Corinthians back to what Jesus did on the night of his betrayal.',
    '1Cor.15.3', 'Paul uses the same pair of verbs when handing on the confession of Christ’s death and resurrection.',
    ...corinthians('23–25')
  ],
  '1Cor.11.24': [
    'Jesus gives thanks and breaks the bread. The words “for you” show why Paul retells the story here, among people keeping food for themselves. The command to repeat this action places Christ’s self-giving at the center of their assembly.',
    'Luke.22.19', 'Luke also records the gift of Christ’s body and the instruction to repeat what he has done.',
    ...corinthians('23–25')
  ],
  '1Cor.11.25': [
    '“Testament” in this setting means covenant. Jesus names his own blood as the seal of the new bond between God and his people. Paul repeats the command to remember Jesus over the cup as well as the bread.',
    'Jer.31.31', 'Jeremiah had promised a new covenant with the houses of Israel and Judah.',
    ...corinthians('23–25')
  ],
  '1Cor.11.26': [
    'To “shew” here means to proclaim. Each celebration looks back to the death of Jesus and forward to his return. The Church’s Eucharistic prayer holds both moments together at the altar.',
    '1Cor.16.22', 'The ancient prayer Maranatha at the end of the letter voices the longing for the Lord to come.',
    ...corinthians('26')
  ],
  '1Cor.11.27': [
    '“Unworthily” describes the way someone receives Communion. Paul takes the conduct of the Corinthians so seriously because their offense concerns the Lord’s own body and blood. His immediate example is the humiliation of people who have little to eat.',
    '1Cor.8.12', 'Paul has already explained that wounding a fellow Christian’s conscience is a sin against Christ.',
    ...corinthians('27')
  ],
  '1Cor.11.28': [
    'To “prove” oneself means to examine one’s conscience. Paul wants the believer to prepare for Communion and then approach the table. The Church teaches that a person conscious of grave sin should receive sacramental absolution before receiving Communion.',
    '2Cor.13.5', 'Paul also tells the Corinthians to test their own lives for evidence of faith in Christ.',
    ...ccc('communion','1385')
  ],
  '1Cor.11.29': [
    'To discern the body requires recognizing whom one receives in the Eucharist. It also changes how one treats the people sharing the meal. Paul’s warning has particular force in a community where the poor can leave the table hungry.',
    '1Cor.12.27', 'Paul will soon call the Corinthians themselves members of the body of Christ.',
    ...corinthians('29')
  ],
  '1Cor.11.30': [
    '“Sleep” is Paul’s way of speaking about death. He interprets sickness and deaths in this particular community as a warning about their conduct at the table. The passage gives readers no warrant to diagnose the sins of a sick neighbor.',
    'John.9.3', 'Jesus rejects the claim that a man’s blindness can be traced to his own sin or his parents’ sin.',
    ...corinthians('29–32')
  ],
  '1Cor.11.31': [
    'Paul now includes himself in the call to judgment. An honest reckoning with our conduct gives us the opportunity to change it. Chrysostom stresses how differently someone approaches Communion after making such an examination.',
    'Matt.7.5', 'Jesus also asks a would-be critic to attend first to what is wrong with his own vision.',
    ...chrysostom(28)
  ],
  '1Cor.11.32': [
    'Paul distinguishes a correction that can change a life from a final sentence of condemnation. The Lord’s discipline has a saving purpose. That explains the urgency of responding while the community still has time to change.',
    'Heb.12.6', 'Hebrews uses the relationship between a loving parent and a child to explain the purpose of discipline.',
    ...corinthians('32')
  ],
  '1Cor.11.33': [
    'After recalling the words of Jesus and warning of judgment, Paul gives an instruction everyone can carry out. Wait for the others. The person who arrives at the table hungry must have a place in the meal.',
    'Rom.15.7', 'Paul tells the Romans to make Christ’s welcome of them the model for how they receive one another.',
    ...chrysostom(28)
  ],
  '1Cor.11.34': [
    'Paul directs those intent on satisfying their own hunger to eat at home. This removes an excuse for rushing ahead of others at the common meal. His promise to address further matters in person reminds us that this letter is one part of his care for Corinth.',
    '1Cor.14.40', 'Later in the letter Paul sums up his concern for worship that proceeds with order and consideration.',
    ...corinthians('34')
  ],
}
