// Keys and companion passages follow the reader's Douay–Rheims numbering.
// For passages with a different arrangement the source label gives the parallel in the NABRE.
const bible = 'https://bible.usccb.org/bible/'
const dr = 'https://drbo.org/chapter/'
const ccc = 'https://www.vatican.va/content/catechism/en/'
const raphael = ['USCCB · Tobit 12 and notes',bible+'tobit/12']
const tobias = ['Douay–Rheims · Tobias 12',dr+'17012.htm']
const angels = ['Catechism §§328–336 · Angels',ccc+'part_one/section_two/chapter_one/article_1/paragraph_5_heaven_and_earth.html']
const penance = ['Catechism §§1434–1435 · Works of penance',ccc+'part_two/section_two/chapter_two/article_4/v_the_many_forms_of_penance_in_christian_life.html']
const sage = ['USCCB · Introduction to Ben Sira',bible+'sirach/0']
const sirach = ref => ['USCCB · Sirach 2, '+ref,bible+'sirach/2']
const ecclesiasticus = ['Douay–Rheims · Ecclesiasticus 2',dr+'26002.htm']
const wisdom = ['USCCB · Baruch 3 and notes',bible+'baruch/3']
const judith = ['Douay–Rheims · Judith 13',dr+'18013.htm']
const bethulia = ['USCCB · Judith 13, verses 12–20 and notes',bible+'judith/13']
const canticle = ['St. John Paul II · Judith’s canticle, 29 August 2001','https://www.vatican.va/content/john-paul-ii/en/audiences/2001/documents/hf_jp-ii_aud_20010829.html']
const dedication = ['USCCB · 1 Maccabees 4, verses 36–61 and notes',bible+'1maccabees/4']
const desecration = ['USCCB · 1 Maccabees 1 and notes',bible+'1maccabees/1']
const festival = ['USCCB · 2 Maccabees 10, verses 1–8',bible+'2maccabees/10']

export default {
  'Tob.12.6':[
    'Father and son have taken their guide aside to offer him half their wealth. Raphael answers their private offer with a request for public gratitude. Everyone who hears their story can share in praising God.',
    'Ps.65.16','The psalmist invites a whole assembly to hear what God has done for one person.',...raphael],
  'Tob.12.7':[
    'A courtier owes a king discretion. Raphael draws on that familiar duty to explain why he has kept his identity hidden. Once the family understands the mercy it has received, the time for silence is over.',
    'Mark.5.19','Jesus sends a healed man home to tell his friends how the Lord has shown him mercy.',...raphael],
  'Tob.12.8':[
    'The family has just recovered a large sum of money. Raphael asks what they will do with it. Catholic penitential practice joins prayer, fasting and almsgiving because conversion reaches our relations with God, ourselves and our neighbor.',
    'Matt.6.20','Jesus turns the question of where to store wealth into a question of what the heart treasures.',...penance],
  'Tob.12.9':[
    'The older Tobias risked his life to care for the dead. Raphael now links an act of mercy to life for the giver. The Church counts almsgiving among the ways a repentant heart turns back to God. Forgiveness remains a gift.',
    'Luke.19.8','Zaccheus makes his change of heart visible by giving to the poor and repaying those he cheated.',...penance],
  'Tob.12.10':[
    'Raphael reverses the usual reckoning of profit and loss. A person who keeps everything by acting unjustly can appear to prosper while doing grave harm to his own soul.',
    'Prov.8.36','Wisdom speaks of the injury sinners inflict on themselves when they reject her.',...raphael],
  'Tob.12.11':[
    'The word “secret” returns from verse 7. Raphael is about to explain the part he played in events that began long before the family hired him as a traveling companion.',
    'Tob.5.18','The guide first introduces himself to the family as Azarias. The reader can now look back on what that name concealed.',...tobias],
  'Tob.12.12':[
    'Raphael remembers even the meal Tobias left to bury a fellow Israelite. In the Catholic understanding of intercession, the angel presents to God a prayer already expressed in tears and in a work of mercy.',
    'Rev.8.3','John sees an angel at the heavenly altar offering incense with the prayers of the saints.',...raphael],
  'Tob.12.13':[
    '“Temptation” here means a trial of fidelity. Raphael says that Tobias already pleased God when the trial came. The family can let go of the suspicion that blindness proved some hidden guilt.',
    'Jas.1.13','James distinguishes the experience of being tested from an invitation to sin, which never comes from God.',...tobias],
  'Tob.12.14':[
    'What looked like two unrelated sorrows in distant households was one mission for Raphael. The older man needed his sight restored and Sara needed release from the evil that had brought grief to her marriages.',
    'Tob.3.25','The narrator disclosed the double purpose of Raphael’s journey to the reader before the family knew of it.',...raphael],
  'Tob.12.15':[
    'Only now does the family learn the guide’s name and office. Raphael belongs to the heavenly court. His ability to travel with the young Tobias shows what service before God can mean for a human family.',
    'Rev.8.2','The vision of seven angels standing before God recalls the company Raphael describes.',...angels],
  'Tob.12.16':[
    'A moment ago these two men were settling a bill. Now they lie face down before a messenger from heaven. The abrupt change in posture marks the instant they understand who has been in their house.',
    'Dan.8.17','Daniel also falls on his face when Gabriel approaches to explain a vision.',...raphael],
  'Tob.12.17':[
    'The first gift Raphael offers after revealing his name is peace. The words that follow it help father and son hear the rest of his message without fear.',
    'Luke.1.13','Gabriel calms Zachary before telling him that God has heard his prayer.',...raphael],
  'Tob.12.18':[
    'Raphael explains his presence by naming the will of the One who sent him. Catholic devotion honors the ministry of angels and joins them in worship of God.',
    'Heb.1.14','Hebrews describes angels as spirits sent to serve those who will inherit salvation.',...angels],
  'Tob.12.19':[
    'The family saw a companion at table. The Latin tradition speaks of invisible food, while the Greek text behind the NABRE calls their experience a vision. Both explain how a spiritual being could seem to share their meals.',
    'Luke.24.43','Luke uses the risen Jesus eating before his disciples as evidence of his bodily resurrection. Compare the different purpose of this meal.',...raphael],
  'Tob.12.20':[
    'Raphael’s journey has an end, but the family now has a task of its own. The Douay–Rheims asks them to make God’s deeds known. The NABRE adds a specific way to do that by writing down what happened.',
    'Mark.5.20','A man delivered from evil becomes a public witness throughout the Decapolis.',...raphael],
  'Tob.12.21':[
    'The narrator stays with the two men and tells us what they can see. Their guide has vanished. They must decide how to answer his request now that he is gone.',
    'Judg.13.20','Samson’s parents watch the messenger who visited their home ascend in the flame of the offering.',...raphael],
  'Tob.12.22':[
    'The Douay–Rheims gives their prayer a duration of three hours. Their posture is the same as in verse 16, but fear has given way to blessing. When they stand, they begin to tell the story.',
    'Luke.2.20','The shepherds also return from an encounter with angels praising God for what they heard and saw.',...tobias],

  'Sir.2.1':[
    'Ben Sira taught in Jerusalem in the early second century BC. Calling his pupil “son,” he begins with a warning about the cost of serving God. The older English “temptation” means a trial that puts fidelity to the test.',
    'Jas.1.2','James also opens his instruction by asking believers to reckon with trials from the outset.',...sage],
  'Sir.2.2':[
    'Clouds give the pupil a picture of a time when the way ahead is hard to see. The longer Latin form gives a practical instruction for that moment. Listen before making a hurried decision.',
    'Jas.1.19','James spells out the different speeds suitable for listening, speaking and getting angry.',...ecclesiasticus],
  'Sir.2.3':[
    'Clinging to God is a familiar image from Israel’s covenant. Ben Sira measures the value of that attachment over an entire lifetime, especially at the end, when the pupil can look back on the road traveled.',
    'Deut.10.20','Moses places holding fast to God alongside reverence and service.',...sirach('verse 3')],
  'Sir.2.4':[
    'The teacher names humiliation as a particularly hard trial. Patience here means keeping faith when others have lowered one’s standing. It leaves room to seek help and justice when someone does wrong.',
    'Rom.12.12','Paul connects endurance under pressure with hope and the habit of prayer.',...sirach('verse 4')],
  'Sir.2.5':[
    'A goldsmith uses heat to test metal that already has value. The image matters because the people in the furnace are already dear to God. Their hardship tells us little about their worth in his sight.',
    '1Pet.1.7','Peter uses a goldsmith’s test to explain why the faith of a suffering community is precious.',...sirach('verse 5')],
  'Sir.2.6':[
    'The pupil must trust God for help and take care over the path he walks. The Douay–Rheims adds the image of growing old in reverence, a habit practiced through ordinary decisions over many years.',
    'Prov.3.6','Proverbs brings every journey under God’s guidance by asking the traveler to remember him along the way.',...ecclesiasticus],
  'Sir.2.7':[
    'The teacher turns from a single pupil to a whole group. They share a fear of the Lord that makes them expect mercy. Their danger is wandering away while they wait.',
    'Ps.32.18','The psalm places reverence for God and hope in his mercy in the same people.',...sirach('verse 7')],
  'Sir.2.8':[
    'A second appeal to those who fear God asks for trust. The teacher has already allowed for humiliation and loss. A reward can remain secure with God even when the pupil sees no immediate result.',
    'Heb.11.6','Hebrews joins belief in God to confidence that he rewards those who seek him.',...sirach('verse 8')],
  'Sir.2.9':[
    'The repeated appeal now names the good the pupils should hope for. The delight they await comes from receiving mercy. This prepares them to hear about forgiveness in verse 13.',
    'Ps.36.4','The psalmist teaches the one who waits to find delight in the Lord himself.',...sirach('verse 9')],
  'Sir.2.10':[
    'The Latin tradition adds a fourth appeal here, joining reverence to love. A heart that loves God begins to see more clearly. In the NABRE verse 10 already begins the next appeal to the experience of past generations.',
    'Eph.1.18','Paul prays for the eyes of the heart to be enlightened so that Christians may know their hope.',...ecclesiasticus],
  'Sir.2.11':[
    'Ben Sira invites his pupils to test his advice against the memory of Israel. In a moment of distress they can draw on more than their own short experience of prayer.',
    'Ps.21.5','Even a psalm of abandonment makes room for the memory of ancestors who trusted God.',...sirach('verse 10')],
  'Sir.2.12':[
    'The teacher asks about two people. One has persevered over time, while the other can only cry out. Both questions invite the hearer to remember occasions when God answered.',
    'Ps.33.7','The psalm gives the testimony of a poor man whose cry reached the Lord.',...sirach('verse 10')],
  'Sir.2.13':[
    'The answer to the questions about Israel’s past lies in God’s character. Ben Sira includes forgiveness among the forms rescue can take. Even a pupil who has failed can turn to God again.',
    'Exod.34.6','God discloses his compassion to Moses as the covenant is renewed after the golden calf.',...sirach('verse 11')],
  'Sir.2.14':[
    'The first warning traces divided allegiance through a person’s body. A divided heart shapes speech, deeds and eventually the direction of a whole life. The image of two roads makes that division visible.',
    'Jas.1.8','James describes how a divided mind makes a person unsteady on every road.',...sirach('verse 12')],
  'Sir.2.15':[
    'The pupil who refuses to trust God has given up a place of shelter. The warning concerns that refusal. Someone who is frightened can still turn toward God for help.',
    'Mark.9.23','The father of the sick boy makes even his struggle to believe part of his appeal to Jesus.',...sirach('verse 13')],
  'Sir.2.16':[
    'The final warning returns to the road. Impatience has consequences because the traveler can leave a good path in search of a quicker one. The question in the next verse asks where the detour ends.',
    'Heb.12.13','Hebrews asks a community to make a straight path so that a limping member can heal.',...sirach('verse 14')],
  'Sir.2.17':[
    'The Douay–Rheims gives this question a verse of its own. The NABRE ends the third warning with it and calls the examination a visitation, a moment when God comes to judge what people have chosen.',
    '1Cor.4.5','Paul reserves the judgment of motives for the Lord who can bring hidden purposes to light.',...sirach('verse 14')],
  'Sir.2.18':[
    'The warnings give way to a portrait of fidelity. The two halves of the verse describe the same people first by their reverence and then by their love. Their common mark is that they act on what God says.',
    'John.14.15','Jesus also names the keeping of his commandments as an expression of love.',...sirach('verse 15')],
  'Sir.2.19':[
    'A person who loves God wants to learn what gives him pleasure. To be filled with the law suggests an appetite satisfied by Israel’s instruction, a familiar theme of Jewish prayer.',
    'Ps.1.2','The first psalm pictures a person who takes delight in returning to the law day and night.',...sirach('verse 16')],
  'Sir.2.20':[
    'The command to prepare at the beginning of the chapter comes back as a description of the faithful. The Douay–Rheims speaks of holiness before God. The NABRE brings out the humility of that same posture.',
    'Ps.50.12','The penitent asks God to form the pure heart that he longs to bring before him.',...sirach('verse 17')],
  'Sir.2.21':[
    'This longer Latin reading brings together two practices the chapter has taught separately. The faithful keep the commandments today while waiting for God to visit them in his own time.',
    'Jas.5.7','James uses a farmer waiting for rain to teach patience until the coming of the Lord.',...ecclesiasticus],
  'Sir.2.22':[
    'The Latin wording introduces a warning about penance. The Greek form in the NABRE expresses a choice to fall into God’s hands. Read both alongside David’s plea, which explains why divine judgment can still be a place of hope.',
    '2Sam.24.14','Given a choice of punishments, David trusts himself to the Lord because he knows the extent of God’s mercy.',...sirach('verse 18')],
  'Sir.2.23':[
    'Ben Sira ends by giving his pupils a measure for divine mercy. It is as great as God himself. That final comparison explains why the chapter could ask the same people to fear God, love him and trust him.',
    'Wis.11.24','Wisdom makes God’s power over all things the reason for his mercy toward all.',...sirach('verse 18')],

  'Bar.3.29':[
    'The woman sought in the clouds is Wisdom. Baruch puts a question from Moses back to Israel in exile. What human being could possibly climb to heaven to fetch the knowledge the people have lost?',
    'Deut.30.12','Moses asks the same question about the commandment and insists that God has already brought it near.',...wisdom],
  'Bar.3.30':[
    'The search turns from a climb into the sky to a voyage across the sea. A merchant might return with gold, but the poem imagines a cargo worth more than the finest metal a trader could buy.',
    'Job.28.15','Job’s poem on the limits of mining and commerce also rules out gold as a price for wisdom.',...wisdom],
  'Bar.3.31':[
    'The journey has reached a dead end. Earlier in the poem, rulers and merchants alike failed to find Wisdom. The next verse changes the question from where we should go to who can lead us.',
    'Job.28.12','Job asks where understanding can be found after describing how far people will tunnel into the earth for treasure.',...wisdom],
  'Bar.3.32':[
    'God knows the path to Wisdom because he knows the whole creation. The list begins underfoot with the land and its animals. Each part of the world that follows will show the order the Creator has given it.',
    'Job.28.23','The answer to Job’s search also begins with God’s knowledge of the way to Wisdom.',...wisdom],
  'Bar.3.33':[
    'Light becomes a messenger that sets out and returns at a word. The startling detail is its trembling. Even the swiftest thing the poet can imagine shows reverence for its Maker.',
    'Job.38.35','God asks Job if he could dispatch lightning bolts and have them report back to him.',...wisdom],
  'Bar.3.34':[
    'The stars take their places like sentries assigned a night watch. The poet gives them a human emotion as well as a task. They rejoice as they keep the order God has given them.',
    'Job.38.7','Job also pictures the morning stars singing together at the creation of the world.',...wisdom],
  'Bar.3.35':[
    'The sky becomes a roll call. Each star answers its Maker by shining. Israel, the audience of the poem, will soon hear its own summons to return to the light of God’s teaching.',
    'Isa.40.26','Isaiah invites exiles to look up at the stars and remember that their Creator calls each by name.',...wisdom],
  'Bar.3.36':[
    'The word “our” changes the scale of the poem. The one who commands the stars is the God to whom this displaced people belongs. The community can now make a profession of faith together.',
    'Deut.4.35','Moses gives the same confession of God’s uniqueness after recalling what Israel has witnessed.',...wisdom],
  'Bar.3.37':[
    'Jacob and Israel are two names for the people who receive Wisdom as a gift. The opening of chapter 4 identifies that gift with the commandments. The Church reads across this chapter break in the Easter Vigil.',
    'Sir.24.13','In the Douay–Rheims numbering, Wisdom receives a command to take root in Jacob and make Israel her home.',
    'USCCB · Easter Vigil, sixth reading',bible+'readings/032727.cfm'],
  'Bar.3.38':[
    'The Douay–Rheims reads “he,” and its note sees the Incarnation here. The NABRE reads “she,” carrying forward the poem’s personification of Wisdom. Read through Baruch 4:1 for the link to the law, then consider how Christians speak of the Word becoming flesh.',
    'John.1.14','John describes the Word sharing human life, the basis of the traditional Christian reading of this verse.',
    'Douay–Rheims · Baruch 3, note on verse 38',dr+'30003.htm'],

  'Jdt.13.17':[
    'Judith’s first request on her return to the besieged town is that everyone praise God. Earlier the leaders had set a deadline for help to arrive. The woman who challenged that deadline now invites the town to trust again.',
    'Jdt.8.13','Judith had questioned the leaders’ right to set a date for God to show mercy.',...bethulia],
  'Jdt.13.18':[
    'Judith calls herself a handmaid and remembers the mercy promised to Israel. St. John Paul II saw in her thanksgiving a pattern for Mary’s Magnificat, in which a woman’s personal story opens into the history of her people.',
    'Luke.1.54','Mary sings of God remembering his mercy when he comes to the aid of Israel.',...canticle],
  'Jdt.13.19':[
    'The head identifies the defeated commander. The canopy places Judith inside his tent. These two objects let the townspeople verify an extraordinary claim about their siege, that the general fell at the hand of a woman.',
    'Jdt.9.15','Before leaving the city, Judith had asked that this very reversal preserve the memory of God’s name.',...bethulia],
  'Jdt.13.20':[
    'In the Latin account Judith names an angel as her guardian at every stage of the journey. She tells the town how she escaped the danger in the camp and gives thanks for the safety of the people she left behind.',
    'Ps.90.11','The psalm pictures angels entrusted with the care of a traveler along the whole road.',...judith],
  'Jdt.13.21':[
    'Judith gives the people words they already know from Israel’s worship. The response about enduring mercy lets the whole town join her in thanksgiving after a night when only two women knew what had happened.',
    'Ps.135.1','This refrain returns throughout the psalm as Israel recounts the acts of God from creation to deliverance.',...judith],
  'Jdt.13.22':[
    'Notice whom the townspeople address at each moment. They worship the Lord and then speak a blessing to Judith. Catholic prayer likewise distinguishes the worship given to God from the honor shown to a faithful servant.',
    'Exod.15.21','Miriam leads the people in praise directed to the Lord who delivered them.',...judith],
  'Jdt.13.23':[
    'Ozias addresses Judith as a daughter of her people. His blessing appears in Judith 13:18 in the NABRE. Its language recalls the praise of Jahel in Judges and will sound familiar to anyone who prays the Hail Mary.',
    'Luke.1.42','Elizabeth greets Mary with a blessing among women and immediately blesses the child she carries.',...bethulia],
  'Jdt.13.24':[
    'The second blessing goes to the Creator. Ozias links the particular rescue of a small town to the God who made heaven and earth. The same twofold blessing appears much earlier when Abraham returns from battle.',
    'Gen.14.20','After blessing Abram, Melchisedech blesses God for delivering his enemies into his hands.',...bethulia],
  'Jdt.13.25':[
    'The leader explains why future generations will speak of Judith. She risked her own life when her neighbors faced ruin. Her lasting fame is tied to their continuing memory of God’s power.',
    'Esth.4.16','Esther likewise decides to endanger her own life for her people and asks them to join her in fasting.',...canticle],

  '1Macc.4.36':[
    'After the retreat of Lysias, Judas and his brothers set a new goal for the army. The sanctuary here includes the courts and surrounding buildings. Restoring worship will take more than repairing the main building.',
    '1Macc.3.51','The earlier prayer at Maspha names the desecrated holy places and the priests in mourning.',...dedication],
  '1Macc.4.37':[
    'The army’s march up Mount Sion takes the familiar direction of a pilgrimage. A force gathered for battle now follows the road along which the tribes came to Jerusalem for worship.',
    'Ps.121.4','The pilgrim’s song describes the tribes going up together to give thanks in Jerusalem.',...dedication],
  '1Macc.4.38':[
    'The burnt gates tell of an attack. The shrubs growing like a forest in the courts tell how long the ground has gone untended. The author lets the soldiers see both kinds of damage before anyone speaks.',
    'Ps.73.7','Israel already had words of lament for the burning and defilement of a sanctuary.',...dedication],
  '1Macc.4.39':[
    'The men tear their garments and put ashes on their heads. These are public signs of mourning. Victory in the field has brought them close enough to see what the community has lost.',
    '1Macc.3.47','The same gestures accompanied the fast before battle. Here they express grief at the ruined sanctuary.',...dedication],
  '1Macc.4.40':[
    'The trumpet that can summon soldiers to battle now accompanies a prayer. “Heaven” is a reverent way of naming God in this book. The people cast themselves down and call on him together.',
    'Num.10.9','Israel’s law associates the alarm of the trumpets with a plea that God remember his people in danger.',...dedication],
  '1Macc.4.41':[
    'The castle is the fortified citadel in Jerusalem. Its garrison still threatens the sanctuary, so Judas assigns some men to contain it. The celebration that follows takes place while part of the city remains in hostile hands.',
    '1Macc.13.50','The surrender of the citadel comes much later under Simon, a brother of Judas.',...dedication],
  '1Macc.4.42':[
    'Judas turns to priests whose conduct shows their devotion to the law. They will have to make difficult decisions about what may be used again in worship. Fidelity to the law is a practical qualification for the work.',
    'Mal.2.7','Malachias describes the priest as the person from whom the community should be able to seek instruction.',...dedication],
  '1Macc.4.43':[
    'The priests carry defiled stones outside the space set apart for worship. Notice the different treatment given later to the altar stones. The people still have a question about those that ordinary clearing cannot settle.',
    '2Chr.29.16','In an earlier reform, priests and Levites also carried what defiled the temple away from the sanctuary.',...dedication],
  '1Macc.4.44':[
    'The altar of holocausts was the altar for offerings consumed by fire. What should become of a sacred structure that had been used for a forbidden sacrifice? The writer pauses over the question before reporting the decision.',
    '1Macc.1.62','The Douay–Rheims account of the earlier sacrifice explains why the altar presents such a painful problem.',...desecration],
  '1Macc.4.45':[
    'The group decides to dismantle the altar. Leaving it in service would keep the memory of the desecration before every worshiper. The next verse shows that the builders still regard its stones with care.',
    '1Macc.1.57','The installation ordered under Antiochus explains the association the people now want to remove.',...dedication],
  '1Macc.4.46':[
    'The stones stay on the temple mount until a prophet can settle their use. The people know enough to resume worship, yet they leave one decision open. The book returns to this hope for prophetic guidance when it considers political authority.',
    '1Macc.14.41','The assembly later gives Simon authority with a similar reservation about the arrival of a trustworthy prophet.',...dedication],
  '1Macc.4.47':[
    '“Whole stones” means stones left uncut by tools. The builders follow an old command of the covenant and copy the former altar’s design. Even their choice of materials expresses continuity with the worship of their ancestors.',
    'Exod.20.25','The law about a stone altar explains why dressing the stones with a tool would defeat the builders’ purpose.',...dedication],
  '1Macc.4.48':[
    'The work moves from the altar to the temple interior and the surrounding courts. Consecrating the courts restores a place for the assembled people as well as a place for the ministry of the priests.',
    '2Chr.29.17','The account of King Ezechias’s reform also follows the work of cleansing through distinct parts of the temple.',...dedication],
  '1Macc.4.49':[
    'The lampstand, incense altar and table belong to the daily service inside the temple. The reader has seen these objects before, in the account of the sanctuary’s plunder. Each replacement repairs a specific loss.',
    '1Macc.1.23','The inventory of what Antiochus took includes the very furnishings being carried back in.',...desecration],
  '1Macc.4.50':[
    'The first signs that the sanctuary is in use again are fragrance and light. The priests resume two duties linked in the law, attending to the lamps and burning incense before the Lord.',
    'Exod.30.7','Aaron receives instructions to burn incense each morning as he tends the lamps.',...dedication],
  '1Macc.4.51':[
    'The loaves are the bread of the Presence, set out before God and renewed each Sabbath. Hanging the curtains marks off sacred spaces again. With these last details the temple is ready for regular worship.',
    'Lev.24.8','Leviticus ties the renewal of the bread each Sabbath to Israel’s enduring covenant.',...dedication],
  '1Macc.4.52':[
    'Casleu is the month now usually called Kislev. The author counts years by the Seleucid era. The USCCB dates this twenty-fifth day of Kislev in year 148 to December 164 BC.',
    '2Macc.10.5','The second account also singles out the twenty-fifth of Kislev as the anniversary of the defilement.',...dedication],
  '1Macc.4.53':[
    'The first offering puts the rebuilt altar to its intended use. The repeated appeal to the law joins the manner of offering to the instructions the builders followed in choosing the stones.',
    'Ezra.3.3','After the exile an earlier community also restored sacrifices on an altar while enemies still posed a threat.',...dedication],
  '1Macc.4.54':[
    'Three years after the profaning sacrifice, the same date now carries the sound of voices, strings and cymbals. The community gives a painful anniversary a new place in its worship.',
    '1Macc.1.62','The first account of the twenty-fifth day explains the significance of choosing the anniversary.',...dedication],
  '1Macc.4.55':[
    'The people again fall on their faces. In verse 40 this gesture accompanied a cry for help. Here it accompanies thanksgiving. The change in their prayer measures what has happened between the two moments.',
    '2Chr.7.3','At the dedication of Solomon’s temple the people also bend to the ground and bless God.',...dedication],
  '1Macc.4.56':[
    'Alongside burnt offerings the people bring sacrifices of thanksgiving and fellowship. The parallel account in 2 Maccabees connects the eight days with the Feast of Booths, which they had recently spent as fugitives.',
    '2Macc.10.6','The second account recalls how different the previous festival had been for people hiding in the hills.',...festival],
  '1Macc.4.57':[
    'The golden crowns and decorative shields change the face the temple presents to the city. New gates and doors also answer the first sight of burnt entrances and ruined rooms in verse 38.',
    'Neh.3.1','Nehemias remembers another group of priests rebuilding a Jerusalem gate, hanging its doors and consecrating it.',...dedication],
  '1Macc.4.58':[
    'The author names a wound shared by the people, the public humiliation of their worship. Its removal explains the scale of the rejoicing. They can gather openly again around a consecrated altar.',
    '2Chr.29.36','King Ezechias and his people also rejoice together when the temple service resumes.',...dedication],
  '1Macc.4.59':[
    'The “church of Israel” in this translation means the assembled people of Israel. Their decree turns a single celebration into the annual Jewish feast of Hanukkah. The eight days begin each year on 25 Kislev.',
    'John.10.22','John places Jesus in Jerusalem for the Feast of Dedication, the festival established here.',...dedication]
}
