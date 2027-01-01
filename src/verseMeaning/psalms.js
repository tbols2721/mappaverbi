import {source,reading,freezeMeaning} from './common.js'
const notes='usccb-psalm25',h='haydock-psalm24',c='calvin-psalm25-12-15',c16='calvin-psalm25-16-22',a='augustine-psalm25',rad='radak-psalm25-14',rad15='radak-psalm25-15',r='rashi-psalm25'
export const sources=freezeMeaning(Object.fromEntries([
 source(notes,'USCCB','Psalm 25 and notes','Catholic modern editorial','NABRE online text and notes; modern edition','https://bible.usccb.org/bible/psalms/25'),
 source(h,'George Leo Haydock (compiler), including Guillaume-François Berthier','Psalm 24','Catholic historical commentary','Haydock commentary, nineteenth-century compilation; online transcription','https://haydockcommentary.com/psalm-24'),
 source(c,'John Calvin','Commentary on Psalms 25:12–15','Reformed Protestant','Commentary on the Psalms, vol. 1; James Anderson translation; CCEL presentation','https://www.ccel.org/ccel/calvin/calcom08.xxxi.iv.html'),
 source(c16,'John Calvin','Commentary on Psalms 25:16–22','Reformed Protestant','Commentary on the Psalms, vol. 1; James Anderson translation; CCEL presentation','https://www.ccel.org/ccel/calvin/calcom08.xxxi.v.html'),
 source(a,'Augustine of Hippo','Exposition on Psalm 25','Early Christian reception','NPNF first series vol. 8, 1888, anonymous translator, Philip Schaff editor; New Advent revised presentation','https://www.newadvent.org/fathers/1801025.htm'),
 source(rad,'David Kimhi (Radak)','Radak on Psalm 25:14','Medieval Jewish commentary','Mikraot Gedolot HaKeter, Bar-Ilan University, Hebrew online witness; own English paraphrase','https://www.mgketer.org/tanach/27/25/14'),
 source(rad15,'David Kimhi (Radak)','Radak on Psalm 25:15','Medieval Jewish commentary','Mikraot Gedolot HaKeter, Bar-Ilan University, Hebrew online witness; own English paraphrase','https://www.mgketer.org/tanach/27/25/15'),
 source(r,'Rashi (Solomon ben Isaac)','Rashi on Tehillim 25','Medieval Jewish commentary','Judaica Press Tanach with Rashi, Chabad online bilingual presentation','https://www.chabad.org/library/bible_cdo/aid/16246/showrashi/true')
].map(x=>[x.id,x])))
const base={basis:notes,contextLocator:'Psalm 25:12–22 and introductory note'}
export const records=freezeMeaning({
 'psalm25-14':{...base,locator:'Psalm 25:14',summary:'The speaker associates reverence for God with a relationship in which God offers guidance and makes his covenant known. It is about learning how to live faithfully, not simply obtaining secret information.',
 phrases:[['Fear of the Lord','Reverent regard for God, in the context of being willing to learn his ways.'],['Firmament, secret or friendship','The Catholic traditional wording pictures God as support; KJV emphasizes confidential counsel and WEB friendship. These are differences in translation, not interchangeable words.'],['Covenant','The relationship and responsibilities God makes known to his people.']],
 context:'Verses 12–13 connect reverence and guidance. Verse 15 expresses confidence in deliverance, while verse 16 asks for mercy. The psalm combines assurance with petitions in distress.',
 reflection:'What is the difference between knowing something about faith and allowing it to shape the choices you make?',
 limits:'The text presents a prayer about covenant relationship; it does not specify a private revelation or promise access to every hidden fact.',
 readings:[
 reading(h,'Psalm 24:14','Haydock’s compilation explains the Latin-based support image and also notes the Hebrew sense of confidential counsel. Berthier finds value in both readings.','A historical Catholic lexical and spiritual reading, not a modern textual-critical verdict.'),
 reading(rad,'Psalm 25:14, Radak commentary','Radak connects divine counsel with reverence, moral character and the soul’s understanding. He reads the covenant in relation to the soul’s intellectual and spiritual illumination.','Own paraphrase from the linked Hebrew witness, not a universal Jewish interpretation.'),
 reading(c,'Psalm 25:14','Calvin connects genuine reverence and understanding of the covenant through the Spirit. He also argues against withholding Scripture from ordinary believers.','A Reformed theological reading, not a lexical consensus.')
 ]},
 'psalm25-15':{...base,locator:'Psalm 25:15',summary:'The psalmist is saying: when I feel caught in trouble, I keep looking to God for guidance and help because I trust that he can free me. The eyes represent attention and expectation; feet caught in a snare picture a person who cannot easily escape danger. This is confidence expressed while still struggling, not a promise that every difficulty disappears immediately.',
 phrases:[['Eyes toward the Lord','The gaze is an image of sustained attention, trust and prayer, rather than a command to look physically upward.'],['Feet','Feet are what let a person move forward. Caught feet picture a person whose freedom of movement is obstructed.'],['Snare or net','A trap holds what it catches. Here it pictures trouble or danger from which the speaker needs rescue; later interpreters also apply it to sin or harmful desires.'],['He frees me','The person looks to God as the source of rescue, rather than claiming to have already escaped by personal effort.']],
 context:'The poem is an alphabetic lament and prayer for teaching, forgiveness and help. Verse 14 speaks about covenant; verses 16–18 immediately ask for mercy, relief and forgiveness; verses 19–22 name enemies and seek rescue for the speaker and Israel. The nearby distress explains why trust and trouble can coexist.',
 reflection:'What feels like a trap in your life, and what would it mean to keep your attention on what you trust while seeking wise help and taking practical steps?',
 limits:'The prayer gives no timetable for rescue and does not identify every hardship as punishment or failed prayer. The spiritual application to harmful desires is a later reading, not the only referent of the metaphor.',
 readings:[
 reading(h,'Psalm 24:15, Berthier note','Berthier applies the image to persistent, humble prayer and the danger of being trapped by one’s own disordered desires.','His explanation is one spiritual application; unanswered prayer must not be treated as proof of insufficient faith.'),
 reading(rad15,'Psalm 25:15, Radak commentary','Radak says the gaze rests on God as the source of hope. He offers two readings of the net: sins or enemies who mean to catch the speaker. He also connects the latter danger to the people of Israel.','Own paraphrase from the Hebrew commentary. Alternatives belong to Radak, not a unanimous Jewish view.'),
 reading(c,'Psalm 25:15','Calvin reads the gaze as persevering faith and prayer. He emphasizes reliance on God rather than the speaker’s ability to devise his own deliverance.','A Reformed devotional interpretation, not a promise of immediate relief.'),
 reading(a,'Exposition §15, citing Psalm 24:15','Augustine presents the voice as Christ speaking in the person of the Church; he contrasts earthly dangers with attention directed to God.','A later Christian ecclesial reading, not the psalm’s only original historical meaning.')
 ]},
 'psalm25-16':{...base,locator:'Psalm 25:16',summary:'After expressing confidence in rescue, the speaker admits isolation and suffering and asks God to notice him with compassion. The prayer does not hide vulnerability: trust and loneliness can appear in the same breath.',
 phrases:[['Look upon me','A request to be attended to, not a statement about a physical turn of the eyes.'],['Mercy','The speaker asks for compassionate help rather than claiming to deserve relief.'],['Alone and poor, or desolate and afflicted','The different editions describe a person without adequate relief or support; the immediate subject is distress.']],
 context:'Verse 15 voices hope; verses 16–20 describe trouble, sin and hostile people and ask for aid. Verse 22 widens the prayer to Israel as a whole.',
 reflection:'What would honest prayer or reflection look like if you felt no need to conceal your distress?',
 limits:'The text is a lament, not a rule that poverty, isolation or hardship is a person’s fault.',
 readings:[
 reading(h,'Psalm 24:16','Haydock glosses the speaker’s solitude as a lack of help. Worthington applies that isolation spiritually to the human need for divine grace.','The spiritual application does not diagnose the cause of anyone’s suffering.'),
 reading(r,'Psalm 25:16','Rashi sees the speaker as one person bearing responsibility in relation to the community, praying for the deliverance of Israel.','Named medieval Jewish reading; it extends the personal lament into collective concern.'),
 reading(c16,'Psalm 25:16','Calvin treats the appeal for God’s regard as a plea for compassion. He stresses the speaker’s sense of being deserted and in need of help.','Reformed pastoral reading, not a universal claim about every case of suffering.'),
 reading(a,'Exposition §16, citing Psalm 24:16','Augustine reads the single, poor speaker as the united and humble Church.','Early Christian collective interpretation; the original poem also speaks in a personal voice.')
 ]}
})
