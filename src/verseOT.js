// Keys and companion references use the bundled Douay–Rheims numbering.
// Source links retain the numbering of the cited edition.
const bible = 'https://bible.usccb.org/bible/'
const catechism = 'https://www.vatican.va/content/catechism/en/part_one/section_two/'
const creation = ['USCCB · Genesis 1 and notes',bible+'genesis/1']
const creator = ['Catechism §§290–299 · The Creator',catechism+'chapter_one/article_1/paragraph_4_the_creator.html']
const heavens = ['Catechism §§337–349 · Heaven and earth',catechism+'chapter_one/article_1/paragraph_5_heaven_and_earth.html']
const humanity = ['Catechism §§355–373 · The human person',catechism+'chapter_one/article_1/paragraph_6_man.html']
const plants = ['St. Basil · Hexaemeron V','https://www.newadvent.org/fathers/32015.htm']
const lights = ['St. Basil · Hexaemeron VI','https://www.newadvent.org/fathers/32016.htm']
const waters = ['St. Basil · Hexaemeron VII','https://www.newadvent.org/fathers/32017.htm']
const brothers = ['USCCB · Genesis 4 and notes',bible+'genesis/4']
const life = ['St. John Paul II · Evangelium Vitae §§7–9','https://www.vatican.va/content/john-paul-ii/en/encyclicals/documents/hf_jp-ii_enc_25031995_evangelium-vitae.html']
const shepherd = ['Benedict XVI · Psalm 23, 5 October 2011','https://www.vatican.va/content/benedict-xvi/en/audiences/2011/documents/hf_ben-xvi_aud_20111005.html']
const augustine = ['St. Augustine · Exposition on Psalm 23','https://www.newadvent.org/fathers/1801023.htm']
const maccabees = ['USCCB · 2 Maccabees 12 and notes',bible+'2maccabees/12']
const purification = ['Catechism §§1030–1032 · Final purification',catechism+'chapter_three/article_12/iii_the_final_purification%2C_or_purgatory.html']
const servant = ['USCCB · Isaiah 53 and notes',bible+'isaiah/53']
const cross = ['Catechism §§608–623 · The sacrifice of Christ',catechism+'chapter_two/article_4/paragraph_2_jesus_died_crucified.html']
const wisdom = ['USCCB · Wisdom 3 and notes',bible+'wisdom/3']
const letter = ['USCCB · Jeremiah 29, letter to the exiles',bible+'jeremiah/29']
const audience = 'https://www.vatican.va/content/john-paul-ii/en/audiences/'
const miserere = ['St. John Paul II · The Miserere, 8 May 2002',audience+'2002/documents/hf_jp-ii_aud_20020508.html']
const repent = ['St. Augustine · Exposition on Psalm 51','https://www.newadvent.org/fathers/1801051.htm']
const hymn = ['St. John Paul II · Daniel 3, 19 February 2003',audience+'2003/documents/hf_jp-ii_aud_20030219.html']
const youths = ['St. John Paul II · Daniel 3, 12 December 2001',audience+'2001/documents/hf_jp-ii_aud_20011212.html']
const proverbs = ['New American Bible · Proverbs 3 and notes','https://www.biblegateway.com/passage/?search=Proverbs+3&version=NABRE']

export default {
  'Gen.1.1':[
    'Heaven and earth name the two extremes of everything we know. By naming both, the opening line gathers the entire universe into a single act of God. The Church teaches that even the matter from which things are made owes its existence to God.',
    '2Macc.7.28','A mother facing the death of her son appeals to creation from nothing as a reason to trust God with his life.',...creator],
  'Gen.1.2':[
    'The storyteller gives us darkness, deep water and land still hidden from view. The Hebrew word ruach can mean wind, breath or spirit. The Douay–Rheims reads “spirit of God” where some translations picture a wind sweeping across the water.',
    'Gen.8.1','After the flood, a wind passes over the waters as God prepares the earth for life again.',...creation],
  'Gen.1.3':[
    'The first words God speaks in Scripture call for light. The reply to the command is the appearance of light itself. This close match between speech and event shows what it means here for God to speak.',
    '2Cor.4.6','Paul recalls this first command to explain how God enables a person to recognize his glory in Christ.',...creation],
  'Gen.1.4':[
    'The first thing called good is light. God then gives it a boundary, leaving room for darkness and the coming night. The Catechism draws on this repeated verdict to teach that each creature has a goodness of its own.',
    'Gen.1.18','The heavenly lights later receive the task of maintaining this first distinction.',...heavens],
  'Gen.1.5':[
    'Day first means the hours of light. By the end of the sentence it also names a complete cycle of evening and morning. The order of those words reflects Israel’s practice of reckoning a new day from sunset.',
    'Lev.23.32','The instructions for the Day of Atonement make the evening-to-evening reckoning explicit.',...creation],
  'Gen.1.6':[
    'Firmament comes through the Latin firmamentum, a support. The ancient picture is of a great vault between two bodies of water. The point of the division becomes clearer when birds fly through the open space below it.',
    'Gen.1.20','The birds on the fifth day occupy the space opened on the second.',...creation],
  'Gen.1.7':[
    'An ancient hearer could picture the sea below and a store of water above the sky. In this picture a world fit for life depends on God keeping the waters apart. The flood story will describe what happens when those boundaries give way.',
    'Gen.7.11','The flood begins from two directions when the depths break open and the gates of heaven open above.',...creation],
  'Gen.1.8':[
    'Heaven here is the visible sky, the vault just named. At the opening of the chapter, heaven and earth together meant the whole created order. The word takes its sense from what God is doing in each scene.',
    'Ps.18.2','The psalm puts heavens and firmament side by side as witnesses to the work of God.',...creation],
  'Gen.1.9':[
    'God gathers the water so that land can appear. The dry ground was out of sight beneath the deep at the beginning of the story. Israel will hear a similar description when a path opens through the sea.',
    'Exod.14.21','At the Exodus the dividing of water and the appearance of dry ground make escape possible for Israel.',...creation],
  'Gen.1.10':[
    'Earth now names the ground on which a person can stand. Even the seas, which can threaten human life, receive a name and a place in the work God calls good. Neither land nor sea has to displace the other.',
    'Job.38.11','In God’s reply to Job, the shoreline becomes a limit set even for the highest waves.',...creation],
  'Gen.1.11':[
    'For the first time God commands the earth itself to bring something forth. A tree also carries in its fruit the means for more trees to grow. St. Basil invites his hearers to recognize that first command in the ordinary persistence of plant life.',
    'Mark.4.28','Jesus uses the stages of growth from blade to grain to teach how the kingdom grows beyond the farmer’s control.',...plants],
  'Gen.1.12':[
    'The report of what grew repeats the command almost word for word. The phrase “after its kind” draws attention to the way a seed produces a recognizable plant. A familiar fact of farming becomes a sign of the reliability of God’s word.',
    '1Cor.15.38','Paul draws on the distinctive body of each kind of seed when he explains bodily resurrection.',...plants],
  'Gen.1.13':[
    'The third evening closes the first half of the six working days. Light and darkness, sky and waters, land and vegetation are now in place. The next three days revisit these settings in the same order.',
    'Gen.1.29','On the sixth day the seed-bearing plants of the third day become food for human beings.',...creation],
  'Gen.1.14':[
    'The lights in the sky will help a community keep time. The word translated “seasons” can include appointed times, such as occasions for worship. Israel could look to the sky to reckon when a feast should begin.',
    'Ps.103.19','The psalm gives the moon a particular part in marking the appointed seasons.',...creation],
  'Gen.1.15':[
    'The lamps of heaven have a purpose down on earth. St. Basil noticed that Genesis has already described plants growing before it introduces the sun. In his reading the order guards against treating the sun as the source of all life.',
    'Gen.1.11','Vegetation appears at God’s command a day before the sun receives its task.',...lights],
  'Gen.1.16':[
    'Genesis calls the sun and moon simply the greater and lesser lights. In a world where people worshiped heavenly bodies, the plain description matters. Even the stars enter the account as things God made.',
    'Deut.4.19','Moses warns Israel how easily wonder at the sky can turn into worship of its lights.',...lights],
  'Gen.1.17':[
    'The storyteller pauses over the act of setting the lights in place, like lamps hung where they can serve a household. Their position high above the earth makes their light available below. St. Basil sees the night sky as an invitation to contemplate its maker.',
    'Ps.8.4','The psalmist imagines the moon and stars set in place by the fingers of God.',...lights],
  'Gen.1.18':[
    'To rule here means to carry out an assigned task. Sun and moon mark the limits of day and night within the order God established. This is the chapter’s first picture of creatures exercising authority on God’s behalf.',
    'Gen.1.28','Human beings also receive authority within a world whose order and goodness God has already declared.',...creation],
  'Gen.1.19':[
    'The fourth evening returns the reader to the first. The cycle of day and night was already under way before the story introduced its visible timekeepers. That pairing helps explain the literary arrangement of the week.',
    'Gen.1.5','The first evening and morning establish the pattern to which the fourth day gives visible markers.',...creation],
  'Gen.1.20':[
    'The older English “creeping creature” can sound like an animal on land. Here it describes the teeming movement of life in water. St. Basil asks listeners to imagine everything from creatures that skim the surface to those that swim deep below it.',
    'Gen.1.7','The waters and the space beneath the vault are now ready for swimmers and birds.',...waters],
  'Gen.1.21':[
    'The “great whales” of this translation include the immense sea creatures other editions call sea monsters. The storyteller singles them out alongside the smallest moving things. Even what a sailor might fear belongs to the creation God calls good.',
    'Ps.103.26','The psalm imagines a formidable sea dragon at play in the very waters where ships travel.',...creation],
  'Gen.1.22':[
    'Here the word blessing appears for the first time in Genesis. God addresses the creatures and gives them a future beyond a single generation. The abundance of fish and birds is itself part of the gift.',
    'Gen.9.1','After the flood, God gives Noah and his family the same charge to multiply and fill their world.',...creation],
  'Gen.1.23':[
    'The fifth day ends with the waters and sky alive. By pairing this day with the second, the author lets readers see the purpose of the earlier separation. What looked like empty space has become a home.',
    'Gen.1.8','The sky named on the second day is the setting for the flight of birds on the fifth.',...creation],
  'Gen.1.24':[
    'The old farming vocabulary groups land animals by how a person encounters them. There are domestic herds, creatures close to the ground and wild beasts. All come from the same earth that has already brought forth plants.',
    'Gen.2.19','The garden account also connects the animals with the soil, then brings them to Adam to receive names.',...creation],
  'Gen.1.25':[
    'God sees the land animals as good before any human being is present to put them to use. Catholic teaching draws a practical conclusion from this order. People must respect the good proper to other creatures.',
    'Wis.11.25','Wisdom grounds the worth of created things in God’s love for everything he has made.',...heavens],
  'Gen.1.26':[
    'The shift to “let us” marks a pause before the creation of humanity. One ancient background is the image of a king addressing his heavenly court. The next verse gives the act of creating to God alone. Christians read the passage in light of Christ, who reveals what it means to bear God’s image.',
    'Col.1.15','Paul calls Christ the image of the invisible God, giving Christians a person in whom to see that likeness.',...creation],
  'Gen.1.27':[
    'The verse moves from humanity in the singular to male and female in the plural. Both bear God’s image. The Catechism locates their equal personal dignity in this gift, which precedes any difference of work or social standing.',
    'Gal.3.28','Paul draws out the unity of men and women who belong to Christ through baptism.',...humanity],
  'Gen.1.28':[
    'The command to exercise rule comes as a blessing addressed to both the man and the woman. Their authority belongs to them as images of the Creator who called other creatures good. The Church describes that responsibility as stewardship.',
    'Gen.2.15','The garden story gives stewardship two concrete tasks, cultivating the garden and guarding it.',...humanity],
  'Gen.1.29':[
    'In this older English, “meat” means food. God points to the seed-bearing plants and fruit trees already described on the third day. The first human menu in Genesis consists of plants.',
    'Gen.9.3','After the flood God explicitly extends the earlier gift of green plants to include animal food.',...creation],
  'Gen.1.30':[
    'God also provides food for wild animals, birds and creatures that move close to the ground. The account pictures many lives depending on the same green earth. The Catechism calls attention to this mutual dependence within creation.',
    'Ps.103.14','The psalm joins the grass that feeds cattle to the crops from which people make bread.',...heavens],
  'Gen.1.31':[
    'For the first time the verdict is “very good.” God looks at everything together, including the relations between living things and what sustains them. The chapter ends here, but the story of the week still has its most sacred day ahead.',
    'Gen.2.3','The blessing of the seventh day completes the creation story with time set apart for God.',...heavens],

  'Gen.2.1':[
    '“Furniture” is an older word for the full array of things that equip or fill a place. Here it includes stars, plants, animals and human beings. The opening words of Genesis return, but the heaven and earth that once seemed empty now teem with life.',
    'Gen.1.1','Reading the two lines together shows how the repeated pair of heaven and earth frames the six days of work.',...creation],
  'Gen.2.2':[
    'The seventh day belongs to the account of creation even though no new creature appears. God rests because the work has reached its goal. The pattern will give Israel a reason to interrupt its own work each week.',
    'Exod.20.11','The commandment to observe the Sabbath grounds a weekly human practice in the Creator’s rest.',...heavens],
  'Gen.2.3':[
    'God has blessed animals and human beings. Now he blesses a span of time and makes it holy. The Catechism sees this seventh day as a sign that the whole work of creation is directed toward worship.',
    'Exod.20.10','The weekly rest reaches servants, strangers and working animals, so a household must make room for others to rest.',...heavens],

  'Gen.4.1':[
    'Here “knew” is a biblical way to describe marital intimacy. Eve’s words about getting a child play on the sound of Cain’s Hebrew name, Qayin. The first birth outside Eden prompts her to acknowledge God’s help.',
    'Gen.4.25','When Eve names Seth, she again speaks of God’s gift, this time through the grief of losing Abel.',...brothers],
  'Gen.4.2':[
    'A husbandman is a farmer. Before we learn the occupations of these two men, Abel is introduced as Cain’s brother. That word recurs seven times in the story, keeping the bond between them in view even as it breaks.',
    'Gen.2.15','God gave the first man work in a garden, so farming itself cannot explain why Cain’s gift meets with disfavor.',...brothers],
  'Gen.4.3':[
    'Cain is the first person in this account to bring an offering. He presents produce from the ground he works. Nothing in this verse says the produce was spoiled or that God had required an animal instead.',
    'Lev.2.1','Israel’s later law explicitly provides for an offering of flour with oil and incense.',...brothers],
  'Gen.4.4':[
    'The firstlings are the firstborn of the flock. The fat was a prized portion used in sacrifice. Genesis names Abel himself before his gifts and leaves the reason for God’s favor unstated.',
    'Heb.11.4','Hebrews interprets Abel’s gift through the faith of the man who offered it.',...brothers],
  'Gen.4.5':[
    'A fallen countenance is a downcast face. What began as a difference in the reception of two gifts is now visible in Cain’s expression. St. John Paul II follows the growth of envy here because it threatens a life before any blow is struck.',
    'Jas.1.20','James explains why human anger is an unreliable guide to what God considers just.',...life],
  'Gen.4.6':[
    'God asks about Cain’s anger and then about his face. The questions give Cain a chance to put words to the injury he feels. God is still speaking to the man whose offering he declined.',
    'Gen.3.9','The question addressed to Adam opens a conversation after disobedience, while Cain receives a warning before the murder.',...brothers],
  'Gen.4.7':[
    'Sin appears as a predator crouching at the door. “Lust” here means its desire to take possession of Cain. St. John Paul II sees God’s warning as an appeal to Cain’s freedom while he can still choose how to respond.',
    'Rom.6.12','Paul also pictures sin as a power that seeks to reign over a person and command obedience.',...life],
  'Gen.4.8':[
    '“Go forth abroad” means to go out into the open country. A familiar invitation takes Abel away from protection. The narrator calls him Cain’s brother twice in this one verse, even as Cain turns against him.',
    '1John.3.12','John reads Cain’s violence as a warning about resentment of another person’s goodness.',...life],
  'Gen.4.9':[
    'Abel kept sheep. Cain now asks whether he must keep watch over Abel. St. John Paul II hears in this reply an enduring excuse for refusing responsibility when another person’s life is in danger.',
    'Luke.10.36','Jesus asks which traveler acted as a neighbor, turning attention to the choices of the person who could help.',...life],
  'Gen.4.10':[
    'Abel has no recorded speech in the story. Now his blood speaks from the very soil on which he was killed. The cry reaches God even though the victim can no longer bring an accusation.',
    'Heb.12.24','Hebrews takes up the image of speaking blood to describe the surpassing power of Christ’s mediation.',...life],
  'Gen.4.11':[
    'The soil opens its mouth to receive what Cain’s hand has poured out. The land that once received seed from the farmer now holds his brother’s blood. This reversal prepares us for the loss of Cain’s livelihood.',
    'Gen.3.17','Adam must work cursed ground with difficulty, while Cain himself comes under a curse tied to the ground.',...brothers],
  'Gen.4.12':[
    'A farmer needs to stay in one place long enough to plant and harvest. The ground’s refusal to yield makes Cain a wanderer. His violence has broken both a family bond and the connection that gave him a place to live.',
    'Gen.4.2','The short description of Cain’s occupation at the start now reveals the full cost of exile.',...life],
  'Gen.4.13':[
    'The Douay–Rheims gives voice to Cain’s fear that his guilt exceeds the possibility of pardon. The USCCB translation emphasizes a punishment too great to bear. Read both against the next verse, where Cain describes what he fears will happen to him.',
    'Ps.50.3','The penitent psalmist also faces grave guilt but appeals directly to the greatness of God’s mercy.',...brothers],
  'Gen.4.14':[
    'Cain fears losing both familiar ground and the presence of God. He also expects a stranger to do to him what he did to Abel. The possibility of another killing now shadows every future encounter.',
    'Gen.4.8','The isolated field where Cain attacked his brother helps explain his new fear of being found alone.',...life],
  'Gen.4.15':[
    'The story tells us the purpose of the mark without describing its appearance. It protects Cain from being killed in revenge. St. John Paul II sees here that mercy requires us to respect even the life of a murderer.',
    'Gen.4.24','Lamech later takes the sevenfold warning meant to restrain vengeance and turns it into a boast of retaliation.',...life],
  'Gen.4.16':[
    'Some translations call Cain’s destination the land of Nod. Its Hebrew name echoes a verb meaning to wander, which the Douay–Rheims conveys by calling him a fugitive. The place east of Eden tells us something about the man who lives there.',
    'Gen.3.24','Cain’s departure repeats the earlier movement of his parents away from the garden and the tree of life.',...brothers],

  'Ps.22.1':[
    'This is Psalm 22 in the Douay–Rheims and Psalm 23 in Hebrew numbering. “Ruleth me” describes the care of a shepherd, as the pasture and water soon make clear. The speaker trusts the one who leads the flock to supply what it needs.',
    'John.10.11','Jesus identifies himself as the good shepherd and measures that care by his willingness to give his life.',...shepherd],
  'Ps.22.2':[
    'A flock in dry country needs someone who knows where grass grows and water can be reached safely. St. Augustine hears the Church praying these words. He sees in the refreshing water a picture of Baptism giving new life.',
    'Titus.3.5','The image of a washing that renews by the Holy Spirit helps explain Augustine’s baptismal reading.',...augustine],
  'Ps.22.3':[
    '“Converted my soul” can suggest both restoring a weary life and turning a person back toward God. The paths are safe tracks for sheep and right conduct for a human being. God guides for the sake of his name, a sign of his faithfulness.',
    'Ezek.36.22','God also promises to restore exiled Israel for the sake of his holy name.','USCCB · Psalm 23, note on verse 3',bible+'psalms/23'],
  'Ps.22.4':[
    'At the darkest point the prayer changes from speaking about God to speaking directly to him. The flock still walks through danger. Benedict XVI imagines the familiar sound of the shepherd’s staff striking the ground when the sheep can barely see.',
    'Matt.28.20','Christ’s final promise in Matthew gives the disciples the same ground for courage, his enduring presence.',...shepherd],
  'Ps.22.5':[
    'The shepherd now becomes a host. A meal, scented oil and a generous cup publicly honor the guest while enemies look on. The old phrase about a chalice that inebriates expresses the joy of such abundance. Christians have also heard an echo of the Eucharistic table.',
    'Luke.7.46','Jesus names oil for a guest’s head among the signs of welcome his host omitted.',...shepherd],
  'Ps.22.6':[
    'Where an enemy might have followed the traveler, mercy now follows instead. The house of the Lord evokes the sanctuary to which a worshiper longs to return. Benedict XVI draws together the two hopes of returning there and remaining with God.',
    'John.14.2','Jesus speaks of making a place for his disciples in his Father’s house.',...shepherd],

  '2Macc.12.38':[
    'Odollam is the town called Adullam in many modern Bibles. After the battle with Gorgias, Judas Maccabeus gathers his troops there for ritual purification and the Sabbath. The day of rest explains why the burial party sets out the next day.',
    'Exod.20.10','The commandment identifies the seventh day as time set apart for the Lord.',...maccabees],
  '2Macc.12.39':[
    'The soldiers return for the bodies so that the dead can lie with their families in ancestral tombs. This act of loyalty leads to a discovery that tests how far that loyalty will go. In Catholic practice, burying the dead is a corporal work of mercy.',
    'Tob.1.20','Tobias places burial of those killed alongside feeding the hungry and clothing the naked.',...maccabees],
  '2Macc.12.40':[
    '“Donaries” are objects dedicated to a deity. The USCCB translation identifies these as amulets associated with the idols of Jamnia. The soldiers understand the deaths in light of that breach of the Law. Their judgment about this battle gives us no warrant to assign guilt to people who suffer.',
    'Deut.7.25','The Law warns Israel against keeping even the precious metal taken from an idol.',...maccabees],
  '2Macc.12.41':[
    'The hidden objects have come to light only because the survivors took the trouble to bury their comrades. The men praise God as a just judge even though the discovery brings shame on their own company. Their next act will be to ask this same judge for mercy.',
    '1Cor.4.5','Paul also links divine judgment with the disclosure of hidden things and cautions people against judging too soon.',...maccabees],
  '2Macc.12.42':[
    'The prayer that the sin be forgotten asks God to forgive it. Judas draws a second lesson for the survivors and warns them about their own conduct. The community can pray for the dead while taking their wrongdoing seriously.',
    'Jas.5.16','James connects honest acknowledgment of sin with the duty to pray for one another.',...maccabees],
  '2Macc.12.43':[
    'Judas collects silver to provide a sacrifice for sin at the Temple in Jerusalem. The Douay–Rheims gives twelve thousand drachmas and the USCCB translation gives two thousand. In both accounts the soldiers contribute together, and the author praises the hope of resurrection behind their gift.',
    'Lev.4.35','Leviticus describes a priest offering sacrifice and praying for forgiveness, the practice behind the collection.',...maccabees],
  '2Macc.12.44':[
    'The author interrupts the account of the collection to explain its logic. If death ended the soldiers’ existence, prayer could do them no good. The act of praying thus becomes evidence of what Judas hopes God will do for the dead.',
    '2Macc.7.9','An earlier martyr in this book states the hope of bodily resurrection that the author sees in Judas’s actions.',...maccabees],
  '2Macc.12.45':[
    'Sleep is a familiar biblical image for death that leaves room for awakening. The men’s offense has just come to light, yet the author still speaks of a reward for those who die faithful to God. That tension explains why the survivors seek forgiveness for them.',
    '1Thess.4.13','Paul uses the same language of sleep and grounds hope for the dead in the death and resurrection of Jesus.',...maccabees],
  '2Macc.12.46':[
    'The narrator endorses prayer for the dead. The Catechism cites this passage when explaining why Catholics offer prayers and especially the Mass for the departed. It calls the final cleansing of those who die in God’s friendship purgatory. Such souls are already assured of salvation.',
    '2Tim.1.18','Paul asks for mercy for Onesiphorus on the day of judgment, although the letter leaves open whether he had died.',...purification],

  'Isa.53.1':[
    'The song began at the end of the previous chapter with God promising to exalt his servant. Now a group of speakers looks back in astonishment. The Lord’s arm represents saving power, yet the servant in whom they discover it looked powerless.',
    'John.12.38','John quotes both questions when he considers why so many people could see Jesus’s signs and still withhold belief.','USCCB · Isaiah 52, note on the fourth servant song',bible+'isaiah/52'],
  'Isa.53.2':[
    'A shoot pushing through dry soil is easy to overlook and unlikely to flourish. The speakers admit that outward appearance shaped their first judgment of the servant. “Comeliness” means the sort of beauty that would have drawn their attention.',
    'Isa.11.1','The new shoot from Jesse’s root gives another picture of hope appearing where growth seems unlikely.',...servant],
  'Isa.53.3':[
    'The speakers move from describing the servant’s suffering to admitting their part in it. They counted him as someone of no importance. The final “we” makes the verse a confession by the people who looked away.',
    'Mark.15.29','The people who pass the cross turn their contempt for Jesus into a public spectacle.',...servant],
  'Isa.53.4':[
    'The word “our” overturns the onlookers’ first impression. They assumed the servant’s suffering showed that God had punished him for his own wrongdoing. Now they recognize that he carries burdens belonging to them. The comparison to a leper describes their judgment of him.',
    'Matt.8.17','Matthew quotes this verse after Jesus heals the sick, giving the language of bearing infirmities a concrete setting.',...servant],
  'Isa.53.5':[
    'The speakers set his wounds beside their own sins, and his punishment beside the peace they receive. Peace here includes the restoration of a broken relationship. Catholics understand the saving power of Christ’s Passion to come from the love with which he gives himself.',
    '1Pet.2.24','Peter connects the servant’s wounds with Christ’s death on the cross and the new possibility of living justly.',...cross],
  'Isa.53.6':[
    'First the speakers describe the whole flock straying. Then each person has to admit to choosing a private path. The closing line brings the scattered people together again through the burden the servant bears for all of them.',
    '1Pet.2.25','Peter finishes the picture by describing the wandering sheep returning to the shepherd who watches over them.',...servant],
  'Isa.53.7':[
    'The two sheep images stress the servant’s silence in the hands of others. The Douay–Rheims also makes his willingness explicit. Christians see this freedom in Jesus’s decision to give himself. His choice gives no one permission to silence a victim of abuse.',
    'Acts.8.32','The Ethiopian official is reading these lines about the silent lamb when Philip joins him on the road.',...cross],
  'Isa.53.8':[
    'The language of judgment points to the abrupt end of the servant’s life. The difficult question about his generation can be heard as a lament over a future lost. In Acts, a reader of this very passage asks whom the prophet means.',
    'Acts.8.35','Philip begins with the servant’s death and proclaims Jesus to the official who asked about the passage.',...servant],
  'Isa.53.9':[
    'The servant receives a burial associated with the guilty, yet the speakers can point to neither violence nor deceit in him. The line about the rich varies across translations. Readers of the Douay–Rheims may hear a connection with the man who provided Jesus’s tomb.',
    'Matt.27.57','Matthew introduces Joseph of Arimathea as both a rich man and a disciple just before he requests Jesus’s body.',...servant],
  'Isa.53.10':[
    'The Hebrew term asham refers to an offering made to repair an offense. That sacrificial language gives a purpose to the servant’s gift of his life. The promise of descendants after his death overturns the expectation that his work has ended.',
    'Heb.9.14','Hebrews describes Christ freely offering himself to God so that others can serve God with a cleansed conscience.',...servant],
  'Isa.53.11':[
    'God now calls the servant just and says that through him many will be justified. To justify here is to put others right before God. The remarkable turn is that the innocent servant bears the very guilt from which they need release.',
    'Rom.5.19','Paul likewise explains how the obedience of one person can make many people just.',...servant],
  'Isa.53.12':[
    'Dividing spoils is the language of a military victory. The servant receives that honor after surrendering his life and praying for those who did wrong. The ending returns to the exaltation promised at the start of the song.',
    'Luke.22.37','At the Last Supper Jesus explicitly applies the line about being counted among wrongdoers to himself.',...cross],

  'Wis.3.1':[
    'The people who plotted against the just man in the previous chapter thought they held his life in their hands. Wisdom opens its reply by showing whose hand actually holds him. This promise of safekeeping helps explain why Catholics hear the passage at Mass on All Souls’ Day.',
    'John.10.28','Jesus uses the same image of a hand from which no one can take those who belong to him.','USCCB · All Souls’ Day, Wisdom 3','https://bible.usccb.org/bible/readings/110226.cfm'],
  'Wis.3.2':[
    'The words “in the sight” identify whose judgment we are hearing. The observers see a death and conclude that a faithful life has ended in disaster. Wisdom challenges their confidence that they can tell the whole story from what they see.',
    'Wis.5.4','The critics later admit that they once mistook a just life for madness and its end for disgrace.',...wisdom],
  'Wis.3.3':[
    'The little phrase “from us” acknowledges the loss felt by those left behind. The four words “they are in peace” then shift the focus to those who have died. Both the absence felt by mourners and the peace of the departed can be real.',
    'Phil.1.23','Paul describes the departure he anticipates as an opportunity to be with Christ.',...wisdom],
  'Wis.3.4':[
    'The suffering visible to witnesses and the hope of those suffering appear side by side. Immortality here means a life with God that the persecutor cannot take away. Christian faith also looks forward to the resurrection of the body.',
    '1Cor.15.53','Paul describes the mortal body itself putting on immortality at the resurrection.',...wisdom],
  'Wis.3.5':[
    'The comparison between little and much measures suffering against the good that lies ahead. The ordeal has revealed fidelity where onlookers assumed guilt. This helps overturn the idea that hardship by itself proves God’s displeasure.',
    '2Cor.4.17','Paul also weighs present distress against the lasting glory he expects from God.',...wisdom],
  'Wis.3.6':[
    'Two images of fire meet here. A furnace tests the quality of gold, and an altar receives an offering. In this older translation “holocaust” means a sacrifice wholly consumed by fire. God accepts the lives of the faithful as a gift.',
    '1Pet.1.7','Peter compares faith tried in adversity with gold tested by fire and judges faith more precious.',...wisdom],
  'Wis.3.7':[
    'The image shifts from gold inside a furnace to sparks racing through dry stalks. Those whose lives seemed extinguished are now the source of light and movement. Their public vindication reverses the verdict pronounced at their death.',
    'Matt.13.43','Jesus concludes his explanation of the wheat and weeds with the just shining in their Father’s kingdom.',...wisdom],
  'Wis.3.8':[
    'Those once condemned by powerful people will share in judgment themselves. The final line names the Lord as the one who reigns forever. The authority of the just depends on his rule.',
    '1Cor.6.2','Paul reminds Christians of their future role in judgment when urging them to settle ordinary disputes wisely.',...wisdom],
  'Wis.3.9':[
    'The passage ends by joining trust, understanding and steadfast love. The wise person can recognize a truth the onlookers missed because trust in God reaches beyond appearances. The final words describe peace as a gift of grace.',
    '1John.4.16','John also brings knowledge and trust together in describing what it means to live in God’s love.',...wisdom],

  'Jer.29.10':[
    'Jeremiah writes from Jerusalem to Judeans deported to Babylon. Other voices held out hope of a quick return. Seventy years puts the promise on the scale of generations, which explains why the letter has already urged families to build houses and plant gardens.',
    'Jer.25.11','The earlier prophecy ties the seventy years to Babylon’s rule over several nations.',...letter],
  'Jer.29.11':[
    'The “you” is a whole community living in exile. The older phrase “an end and patience” looks toward an outcome worth waiting for, rendered in the USCCB edition as a future of hope. The promise leaves the exiles with years of ordinary work still to do.',
    'Jer.29.7','The exiles must seek peace for the very city that holds them, because their own welfare is bound up with its welfare.',...letter],
  'Jer.29.12':[
    'The letter moves from what God intends to what the exiles can do. They can call on him and expect a hearing even far from the Temple. Their life of prayer can begin before their journey home.',
    'Dan.9.3','After reading Jeremiah’s prophecy of seventy years, Daniel responds by praying and fasting.',...letter],
  'Jer.29.13':[
    'To seek God with the whole heart involves a person’s will and choices as well as feelings. Jeremiah uses language familiar from Israel’s covenant. In the middle of an unfamiliar country the exiles can still live out that covenant.',
    'Deut.4.29','Moses had already spoken of finding God through wholehearted seeking after Israel was scattered.',...letter],
  'Jer.29.14':[
    'After promising that the people will find him, God describes what he will do. He will gather a scattered people and restore them to a place they can call home. The repetition of “I will” places the burden of making return possible on God.',
    'Deut.30.3','The earlier covenant promise likewise joins mercy to a gathering of exiles from many nations.',...letter],

  'Ps.50.1':[
    'This heading introduces Psalm 50 in the Douay–Rheims, Psalm 51 in Hebrew numbering. Catholics often call it the Miserere, from the Latin opening plea for mercy. In the Liturgy of the Hours the Church returns to this prayer on Friday mornings.',
    '2Sam.12.13','David’s brief admission to Nathan gives the psalm’s long prayer of repentance its traditional setting.',...miserere],
  'Ps.50.2':[
    'Bethsabee is Bathsheba, the wife of Uriah. The heading recalls the prophet who confronted David after the king took her and arranged for Uriah to die in battle. The prayer now comes from the lips of a ruler who must answer for how he used his power.',
    '2Sam.12.7','Nathan turns the king’s judgment of a rich man in a parable back on David himself.','Pope Francis · Mercy and Psalm 51','https://www.vatican.va/content/francesco/en/audiences/2016/documents/papa-francesco_20160330_udienza-generale.html'],
  'Ps.50.3':[
    'The first words of prayer appeal to God’s character. The speaker asks that the measure of pardon be the abundance of God’s compassion. Only after naming mercy twice does the speaker name the offense.',
    'Luke.18.13','The tax collector in Jesus’s parable entrusts himself to God with the same short plea for mercy.',...miserere],
  'Ps.50.4':[
    'The plea to erase a record gives way to the image of washing a stain from fabric. The speaker wants a cleansing that reaches the person who acted. The words “yet more” convey how thorough that work must be.',
    'Isa.1.16','Isaiah explains the demand to wash by calling people to stop doing evil.',...miserere],
  'Ps.50.5':[
    'The speaker stops asking for a moment and acknowledges what is in plain view. St. John Paul II sees here the work of conscience, which helps a person take responsibility for a particular wrong. The next step is to bring it before God.',
    '1John.1.9','John places the confession of sin alongside God’s promise of forgiveness and cleansing.',...miserere],
  'Ps.50.6':[
    'The word “only” can sound startling after the harm done to Bathsheba and Uriah. The speaker is addressing God as the ultimate judge of that harm. By admitting the wrong, the penitent accepts the truth of God’s verdict.',
    'Rom.3.4','Paul quotes the second half of this verse to defend God’s truthfulness in the face of human failure.',...miserere],
  'Ps.50.7':[
    'The speaker traces the human need for mercy back to the beginning of life. Catholic teaching distinguishes original sin, a condition inherited by humanity, from a personal act of wrongdoing. This verse gives no reason to blame the mother for conceiving her child.',
    'Rom.5.12','Paul looks back to Adam when explaining how sin and death came to affect the whole human family.','Catechism §§404–405 · Original sin',catechism+'chapter_one/article_1/paragraph_7_the_fall.html'],
  'Ps.50.8':[
    'The older phrase “uncertain and hidden things” speaks of wisdom beyond the speaker’s grasp until God discloses it. God desires truth in the very place where a person can hide a wrong from everyone else. Repentance includes learning to see oneself truthfully.',
    'Jer.31.33','Jeremiah describes a covenant in which God writes his teaching within the human heart.','USCCB · Psalm 51 and notes',bible+'psalms/51'],
  'Ps.50.9':[
    'Hyssop was a plant used to sprinkle water in rites of purification. The prayer takes that familiar gesture and asks for a cleansing deeper than the visible ritual. St. Augustine sees the lowly plant as a reminder of the humility of Christ.',
    'Num.19.18','The instructions for cleansing after contact with death show how a sprig of hyssop was used.',...repent],
  'Ps.50.10':[
    'The prayer makes remorse physical. Even the bones seem crushed under its weight. St. Augustine notices that joy reaches the penitent through hearing, as someone who has stopped defending himself becomes ready to listen.',
    'Ps.31.3','Another penitential psalm describes aching bones while the speaker remains silent about sin.',...repent],
  'Ps.50.11':[
    'The plea concerns where God looks. The speaker asks God to turn away from the sins while continuing to care for the sinner. The image of blotting out a record returns from the opening plea for mercy.',
    'Isa.43.25','In Isaiah, God answers this kind of prayer by promising to erase offenses and remember them no more.',...repent],
  'Ps.50.12':[
    'The verb “create” asks God to bring about something the penitent cannot produce alone. A clean heart means a renewed center of decision and desire. “Within my bowels” is an older way to speak of the deepest part of a person.',
    'Ezek.36.26','Ezekiel presents the new heart and new spirit that the psalm requests as gifts God promises his people.','St. John Paul II · Psalm 50, 24 October 2001',audience+'2001/documents/hf_jp-ii_aud_20011024.html'],

  'Dan.3.51':[
    'Azariah prayed alone earlier in the furnace. Now all three young men sing with one voice while they are still inside it. This canticle comes from the Greek form of Daniel, which explains why some Bibles place it separately or pass directly to the king’s reaction.',
    'Dan.3.50','The preceding verse describes the cool, dew-bearing breeze that makes singing possible inside the furnace.',...youths],
  'Dan.3.52':[
    'In Babylon the singers call on the God their ancestors knew. Blessing God means answering his gifts with praise. St. John Paul II invites us to hear the repeated words as a response that a whole assembly could sing after a leader.',
    'Exod.3.15','At the burning bush God also joins the revelation of his lasting name to the memory of Abraham, Isaac and Jacob.',...youths],
  'Dan.3.53':[
    'The song moves from God’s name to his holy Temple. The singers are captives far from Jerusalem, yet they can direct their praise toward the place where God dwells among his people. Their prayer reaches beyond the walls of the furnace.',
    '1Kgs.8.48','At the Temple’s dedication Solomon already imagines captives praying toward Jerusalem from a foreign land.',...hymn],
  'Dan.3.54':[
    'The throne is a pointed image in a story about a king who ordered his subjects to bow to a statue. The three men have refused that order. Their song declares whom they recognize as sovereign even while the king can punish them.',
    'Dan.3.5','The royal decree uses music to demand worship of an image, while the prisoners sing freely to God.',...youths],
  'Dan.3.55':[
    'The cherubim recall the winged figures above the ark of the covenant in Israel’s sanctuary. The God enthroned above them can see into the lowest depths. The contrast brings together divine majesty and attention to places hidden from human sight.',
    'Exod.25.22','God promises to speak to Moses from between the cherubim above the ark.',...hymn],
  'Dan.3.56':[
    'The firmament is the great vault of sky in the biblical picture of the world. The singers have moved from the Temple and throne to the whole sweep of heaven. The refrain stays the same as the field of vision widens.',
    'Gen.1.8','The creation account identifies the firmament by the name Heaven.',...hymn],
  'Dan.3.57':[
    'The singers turn from addressing God to inviting every creature to bless him. What follows is a long procession of voices, from angels and heavenly lights to rain, cold, heat and living things. The Church sings this canticle in Morning Prayer.',
    'Ps.148.3','The psalm likewise calls on the sun, moon and stars to join a common act of praise.','St. John Paul II · Canticle of creation, 10 July 2002',audience+'2002/documents/hf_jp-ii_aud_20020710.html'],

  'Prov.3.1':[
    'A teacher speaks as a parent to a child. “My law” means the teaching entrusted to the pupil. The heart in biblical language is where a person remembers, weighs a choice and decides what to do.',
    'Deut.6.6','Moses also asks that the words of instruction find a home in the heart.',...proverbs],
  'Prov.3.2':[
    'This is the first of several pairs in which advice is followed by its expected benefit. Long life appears alongside peace, so the teacher cares how the years are lived. The closing lesson about correction will complicate any simple equation of comfort with divine favor.',
    'Prov.10.27','Another proverb uses length of days to express the ordinary benefit of reverence for God.',...proverbs],
  'Prov.3.3':[
    'The old word “tables” means writing tablets. Mercy and truth should be as visible as an ornament worn around the neck and as permanent as writing engraved within. The two images join public conduct to private conviction.',
    '2Cor.3.3','Paul describes the Spirit writing on human hearts and making a community into a letter others can read.',...proverbs],
  'Prov.3.4':[
    'Here “grace” has the sense of favor or esteem. The teacher expects a person who keeps faith and shows mercy to earn the confidence of others. The phrase about God and people gives that character two audiences.',
    'Luke.2.52','Luke uses a similar pairing to describe Jesus growing in wisdom and favor as a young man.',...proverbs],
  'Prov.3.5':[
    'The image of leaning asks what can bear a person’s full weight. A book devoted to teaching wisdom also warns pupils about relying entirely on their own judgment. Trust in God makes it possible to admit how much remains to learn.',
    'Jas.1.5','James urges anyone who recognizes a lack of wisdom to ask God for it.',...proverbs],
  'Prov.3.6':[
    'Ways and steps picture daily decisions as a journey. Remembering God in all one’s ways brings small choices within the scope of faith. The promise of direction makes sense alongside the teacher’s demand for trust.',
    'Ps.118.105','The psalm compares God’s word to a lamp that lets a traveler see where to place a foot.',...proverbs],
  'Prov.3.7':[
    '“Wise in thy own conceit” means being satisfied with one’s own estimate of one’s wisdom. Reverence for God provides a test of that self-assessment. The result should be a willingness to turn away from evil.',
    'Rom.12.16','Paul applies the same warning to the way Christians treat people of low social standing.',...proverbs],
  'Prov.3.8':[
    'The navel and bones stand for the body from its center to its supporting frame. In the poetry of Proverbs dry bones suggest a person drained of strength. The teacher uses the opposite picture to describe the vigor of a life grounded in reverence.',
    'Prov.17.22','The contrast between a joyful mind and a spirit that dries the bones helps explain the earlier image of moisture.',...proverbs],
  'Prov.3.9':[
    '“Substance” here means what a person owns. Offering the first part of a harvest gives thanks before the farmer knows how much the entire crop will yield. Trust becomes visible in what the household chooses to set aside first.',
    'Exod.23.19','Israel’s law directs farmers to take their first produce to the house of the Lord.',...proverbs],
  'Prov.3.10':[
    'Barns hold grain and presses collect the juice of grapes. A household that gives away its first produce can still hope to have enough for the year. The next two verses guard against reading this picture of plenty as a guarantee of wealth for every faithful person.',
    'Luke.12.18','Jesus tells of a man planning larger barns whose abundance has made him forget his dependence on God.',...proverbs],
  'Prov.3.11':[
    '“My son” opens the final pair of sayings just as it opened the first. A pupil who receives correction might dismiss it or lose heart. A person can acknowledge a fault and remain hopeful about change.',
    'Heb.12.5','Hebrews quotes this appeal as encouragement for a community growing weary under pressure.',...proverbs],
  'Prov.3.12':[
    'The reason to accept correction is the care of a father who delights in his child. The lesson ends with a relationship where the reader might have expected one more material reward. Prosperity alone cannot tell us how much God loves someone.',
    'Heb.12.6','Hebrews draws on this saying to explain why the experience of discipline need not mean rejection by God.',...proverbs]
}
