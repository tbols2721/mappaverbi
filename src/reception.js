// The reading plans use DRC numbering. The evidence table names the kind
// of documented use. The CCEL concordance keeps the edition’s own numbers.
import {entryByID} from './church.js'
const archive='https://www.newadvent.org/fathers/'
const context={
 son:['nicaea','Creed','The bishops confessed the Son as begotten and of the same substance as the Father. This determines how Christians speak about the Word who creates and saves.'],
 spirit:['constantinople','Creed','The creed names the Spirit as giver of life and says that he spoke through the prophets. It connects Israel’s prophets with Christian faith in the Trinity.'],
 rising:['constantinople','Creed','The creed ends with hope for the resurrection of the dead and the life to come. Compare that claim with the particular loss or deliverance in the biblical account.'],
 baptism:['constantinople','Creed','The creed joins one baptism to forgiveness of sins. Water, cleansing and deliverance became ways for Christians to explain that confession.'],
 person:['chalcedon','Definition of faith','The bishops received Leo’s letter and confessed one and the same Son in two natures. Both the human experience and the divine action belong to him.'],
 mother:['ephesus','First session · Letter of Cyril','The council accepted Cyril’s second letter to Nestorius. The title Theotokos, Mother of God, identifies the one whom Mary bore as the divine Word made flesh.'],
 orders:['nicaea','Canon 18','The bishops distinguished the duties of deacons and presbyters at the Eucharist. Compare how two different communities assign responsibility at worship.'],
 boundaries:['constantinople','Canon 2','The bishops limited intervention across diocesan borders. Roman administrative geography helped shape church government. These boundaries served a different purpose from Israel’s tribal lands.'],
 teachers:['nicaea-ii','Canon 2','A candidate for bishop had to know the Psalter and understand Scripture well enough to teach. The canon makes biblical learning a public responsibility.'],
 peace:['nicaea','Canon 5','Provincial synods had to review exclusions from communion, including decisions driven by personal quarrels. How can a community check the judgment of a leader?'],
 repent:['nicaea','Canons 11–13','The bishops set out a path back for Christians who had yielded under pressure. They took conduct during penance into account and protected access to communion at death.'],
 money:['nicaea','Canon 17','The bishops prohibited clergy from taking interest for profit. The question is what happens when a person entrusted with another’s welfare can profit from need.'],
 gifts:['chalcedon','Canon 2','The bishops condemned the sale of ordination and church offices. Notice how money can distort an office meant for service.'],
 image:['nicaea-ii','Definition on sacred images','The council distinguished honor shown to an image from worship due to God alone. The distinction matters when reading about both sacred objects and idols.'],
 power:['nicaea-ii','Canon 3','The bishops rejected appointments to church office made by secular rulers. The canon draws a limit around a ruler’s power to decide who leads a religious community.'],
 service:['nicaea','Canon 4','The bishops required several bishops and the metropolitan to take part in an appointment. Compare the public recognition of office with succession through a household.'],
 prayer:['nicaea','Canon 20','The bishops sought a common posture for Sunday and Pentecost prayers. Even the way people stood together expressed a shared rule of worship.'],
 record:['africa','Canon 24','The African bishops specified what could be read as divine Scripture in church. Their list includes the two books of Chronicles, two of Ezra, five of Solomon and both books of Maccabees. This is evidence for reception of books. The list gives no interpretation of individual verses.']
}
const africa={
 id:'africa',name:'Carthage · African Code',dates:'419',place:'Carthage',page:'3816',
 empire:'North Africa was still part of the western Roman Empire. The bishops met under Honorius and examined how appeals from African churches should be handled. The Vandal siege of Hippo lay eleven years ahead.',
 source:['Carthage · Proceedings and letters','https://www.newadvent.org/fathers/3816.htm']
}
// Title, author, work, edition, guiding question, council theme, biblical anchor.
export const readings={
 warning:['Why a threat can lose its force','cyprian','Letter to Cornelius · Epistle 54 (59), AD 252','https://ccel.org/ccel/schaff/anf05/anf05.iv.iv.liv.html','Writing to the bishop of Rome about a conflict over Church discipline, Cyprian quotes the dying Mattathias. He applies a father’s warning about the short life of a tyrant to pressure on Christian bishops.','peace','1Macc.2.63'],
 lineage:['How can we tell that Samuel was a Levite?','jerome','Against Jovinianus I.23','https://ccel.org/ccel/schaff/npnf206/npnf206.vi.vi.I.html','Jerome reverses the direction of this family tree. Starting at Levi, he traces the family down to Samuel to explain the linen garment Samuel wore. Watch for different forms of the names.','orders','1Sam.2.18'],
 fire:['What did the exiles choose to save?','ambrose','On the Duties of the Clergy III.17 §§98–101','https://ccel.org/ccel/schaff/npnf210/npnf210.iv.i.iv.xvii.html','Ambrose retells the hiding and recovery of the altar fire. He contrasts a family securing gold for its children with priests entrusting the memory of worship to their descendants.','prayer','2Macc.1.22'],
 choice:['Why ask for help if we are free?','augustine','On Perfection in Righteousness 19 §40','https://ccel.org/ccel/schaff/npnf105/npnf105.xiii.xliv.html','Augustine records an opponent’s appeal to Sirach on free choice. He asks why Jesus teaches people to pray for deliverance if a good intention is sufficient on its own. Distinguish the quoted argument from Augustine’s reply.','baptism','Rom.9.16'],
 washing:['What can undo a washing?','cyprian','Letter to Quintus concerning baptism','https://ccel.org/ccel/schaff/anf05/anf05.iv.iv.lxx.html','Cyprian uses a different reading of Sirach to argue against baptism outside the Church. Compare the Douay wording about contact with the dead. The Church did not adopt Cyprian’s general position on rebaptism.','baptism','Sir.34.31'],
 origins:['From one household to many nations','augustine','City of God XVI.3','120116','Augustine asks how the author can count nations when the list gives the names of people. Look for the point where a child’s name becomes the name of a people.','record','Gen.10.32'],
 descent:['Why preserve a family tree?','chrysostom','Homily 2 on Matthew §§6–8','200102','Chrysostom asks how Matthew establishes Jesus’ descent from David. Follow the branch the writer selects. A genealogy can make a claim about a promise as well as preserve a family record.','person','Matt.1.1'],
 promise:['A throne beyond Solomon','augustine','City of God XVII.8','120117','Augustine contrasts the limited reign of Solomon with the enduring house promised to David. Ask which hopes the next king could fulfill and which remained open.','person','2Sam.7.16'],
 samuel:['When leadership changes hands','augustine','City of God XVII.4','120117','Read Hannah’s song beside the rise of Samuel and David. Augustine sees the displacement of Eli’s family and Saul as reversals of expectations about who can lead.','service','1Sam.2.8'],
 division:['What survives a divided kingdom?','augustine','City of God XVII.21–22','120117','Augustine follows the division under Jeroboam and Rehoboam. Even when rulers corrupt worship, prophets still speak to both kingdoms. Whose word challenges the king?','spirit','1Kgs.12.28'],
 david:['Can a king be corrected?','cyril-jerusalem','Catechetical Lecture 2 §§11–12','310102','Cyril follows David from concealed wrongdoing through Nathan’s accusation to confession. Compare the power to command others with the harder task of accepting correction.','repent','2Sam.12.13'],
 peace:['How does a people stay united?','cyprian','On the Unity of the Church §§4–6','050701','Cyprian compares the Church to branches sharing a single root. Look for the commitments that keep a community together when its members clash over duties, authority or judgment.','peace','John.17.21'],
 office:['Who can buy a sacred office?','irenaeus','Against Heresies III.3','0103303','Irenaeus explains how the Church can trace its teaching through known ministers. Compare that public trust with an office gained through a ruler’s favor or a payment.','gifts','Acts.8.20'],
 officials:['Names that carry an office','irenaeus','Against Heresies III.3.1–3','0103303','Irenaeus lists bishops of Rome to make the public transmission of teaching traceable. Compare what an ordered list proves in each case. A bishop’s office passes by appointment rather than descent.','service','Acts.1.20'],
 levites:['Service at the sanctuary','ambrose','On the Duties of the Clergy I.50','34011','Ambrose reads Moses’ blessing of Levi alongside Paul’s qualifications for deacons. Follow the change from a tribe assigned to worship to the conduct expected of Christian ministers.','orders','Deut.33.10'],
 music:['A people trained to sing','basil','Letter 207 §3','3202207','Basil describes the sound of a whole people praising God together. Compare the distribution of voices and instruments with the common prayer they make possible.','prayer','1Chr.25.6'],
 objects:['What makes an image an idol?','john-damascus','Exposition of the Orthodox Faith IV.16','33044','John points to the golden cherubim and the Temple. If God ordered sacred figures to be made, the purpose and recipient of worship must matter as much as the material.','image','Exod.25.18'],
 offerings:['What does an offering give to God?','irenaeus','Against Heresies IV.17.1–5','0103417','Irenaeus reads the prophets alongside Samuel’s rebuke of Saul. He asks why God gives commands about gifts when he needs nothing. Look for the obedience and gratitude an offering expresses.','orders','1Sam.15.22'],
 feast:['A festival of dedication','augustine','Tractate 48 on John §2','1701048','Augustine explains the festival in John by recalling the renewal of the Temple. Compare the community’s act of dedication with the occasion for Jesus’ teaching in Jerusalem.','prayer','John.10.22'],
 calendar:['A shared rhythm of worship','justin','First Apology 65–67','0126','Justin explains to Roman readers what happens when Christians gather on Sunday. Compare who assembles, what is brought, what is read and how people in need receive help.','prayer','Acts.20.7'],
 water:['Crossing through water','cyril-jerusalem','Catechetical Lecture 3 §§4–6','310103','Cyril recalls the sea and the defeat of Pharaoh when teaching candidates for baptism. Israel escapes an army. Christians later use that escape to describe freedom from sin.','baptism','1Cor.10.2'],
 clean:['Ritual purity and baptism','cyril-jerusalem','Catechetical Lecture 3 §4','310103','Cyril distinguishes washing the body from the work of the Spirit. First identify the ritual boundary in the law. Bodily impurity in Israel does not by itself imply personal guilt.','baptism','Ezek.36.25'],
 territory:['Boundaries and belonging','augustine','City of God XVI.16','120116','Augustine distinguishes the promise of land to Abraham’s descendants from the blessing promised to the nations. Ask who receives each share and what makes it an inheritance.','boundaries','Gen.12.7'],
 camp:['Whose service is counted?','origen','Against Celsus VIII.73–75','04168','Celsus wants Christians to defend the ruler. Origen answers by comparing intercession with military service. Compare those counted for battle with those assigned to prayer or other work.','orders','Num.1.49'],
 violence:['When victory raises moral questions','augustine','City of God XIX.7','120119','Augustine argues that even a war judged necessary gives a wise person reason to mourn. Attend to the losses a victory report can leave at the edge of the story.','peace','Matt.5.9'],
 kings:['Can conquest establish justice?','augustine','City of God IV.4','120104','Augustine recounts a confrontation between Alexander and a pirate. Both seize what belongs to others. If the difference is only the size of the force, what makes one a rightful ruler?','power','1Macc.1.1'],
 rome:['Obedience and its limits','tertullian','Apology 30–33','0301','Tertullian defends Christians who pray for the emperor while refusing to worship him. Compare a pledge of political loyalty with a demand that would compromise worship.','power','1Tim.2.2'],
 exile:['Can exiles seek the good of their captors?','augustine','City of God XIX.26','120119','Augustine appeals to Jeremiah’s letter about the peace of Babylon. He asks how Christians can work for the peace of a state even when they disagree with its worship.','boundaries','Jer.29.7'],
 return:['Rebuilding a community from records','augustine','City of God XVIII.36','120118','Augustine places Ezra between the return from captivity and the later struggles under Greek rulers. Ask why a community rebuilding Jerusalem would preserve the names and obligations of households.','record','Ezra.2.1'],
 shepherd:['The danger of feeding oneself','gregory-nazianzus','Oration 2 §§65–69','310202','Gregory turns the prophets’ accusations against negligent shepherds into an examination of his own ministry. Who gets protection, and who benefits when a guardian fails?','service','Ezek.34.2'],
 bones:['What kind of life returns?','cyril-jerusalem','Catechetical Lecture 18','310118','Ezekiel identifies the bones with Israel in despair. Cyril begins a lesson on bodily resurrection with this vision. Read the national hope first, then consider why Christians heard another promise in it.','rising','Ezek.37.11'],
 lapse:['Fidelity under compulsion','cyprian','On the Lapsed §§7–10','050703','Cyprian distinguishes those who rushed to sacrifice from those who endured threats and torture. Compare how rulers pressure people through fear, family ties and public rituals.','repent','1Macc.2.22'],
 martyr:['The mother and her seven sons','cyprian','To Fortunatus 11','050711','Cyprian presents the mother and her sons to Christians facing persecution centuries later. Notice how their hope that God can restore life changes what the king can threaten.','rising','2Macc.7.9'],
 dead:['Why pray for those who died?','augustine','On Care for the Dead §3','1316','Augustine recalls the offering for the fallen in Maccabees and the Church’s prayer for the departed. The burial place and the prayers offered for a person are distinct questions for him.','record','2Macc.12.46'],
 macc:['Why keep this history?','augustine','City of God XVIII.36','120118','Augustine singles out the martyrs when explaining the Christian reception of Maccabees. In a story also full of military and diplomatic decisions, ask which acts he chooses to remember.','record','2Macc.7.2'],
 wisdom:['Who teaches wisdom?','augustine','City of God XVII.20','120117','Augustine distinguishes the books associated with Solomon and discusses Ecclesiasticus, another name for Sirach. Look at how the teacher makes experience into instruction that others can hand on.','record','Sir.24.32'],
 words:['The moment before speaking','ambrose','On the Duties of the Clergy I.3–4','34011','Ambrose asks how to restrain both the tongue and the anger behind it. Identify whom the speaker can harm and when remaining silent would itself be wrong.','peace','Sir.5.13'],
 friends:['What does loyalty require?','ambrose','On the Duties of the Clergy III §§125–138','34013','Ambrose tests friendship against virtue. Would a faithful friend conceal a wrong, agree to it, or risk a quarrel by offering correction?','peace','Sir.6.14'],
 alms:['Mercy and the use of wealth','cyprian','On Works and Alms §§2, 5','050708','Cyprian draws on Sirach’s images of water extinguishing fire and alms stored in a poor person’s heart. The numbering in his English edition differs from the Douay–Rheims.','money','Sir.3.33'],
 poor:['Whose needs come first?','chrysostom','Homily 50 on Matthew §§3–4','200150','Chrysostom asks what it means to honor Christ’s body with gold at the altar while overlooking someone hungry outside. Identify who bears the cost of the priorities in the passage.','money','Matt.25.40'],
 scripture:['Knowing the words one teaches','jerome','Letter 57 §§5–7','3001057','Jerome compares the wording of biblical quotations across languages. Ask how the choice of words shapes what a learner understands. Use Compare above to test another translation.','teachers','Neh.8.8'],
 spirit:['How the Spirit gives life','basil','On the Holy Spirit 10–12','3203','Basil starts with the words used at baptism. He asks what Christians confess about the Spirit when they name Father, Son and Spirit together.','spirit','Matt.28.19'],
 word:['Who is the Word?','athanasius','On the Incarnation §§6–10','2802','Athanasius connects creation and renewal. If the Word gave human beings life, what can that same Word do when human beings face corruption and death?','son','John.1.3'],
 incarnation:['Who was born of Mary?','cyril-alexandria','Second Letter to Nestorius','3810','Cyril argues that the Word made a human birth his own. The question is who enters human history when Mary gives birth, and why that matters for salvation.','mother','Luke.1.43'],
 tome:['One Christ in two natures','leo','Letter 28 to Flavian · Tome IV','3604028','Leo sets the tears of Jesus beside his command to the dead man. He sees the same Son acting in both scenes. Read how this pairing keeps grief and divine power together.','person','John.11.43'],
 eucharist:['Who gathers at the table?','ignatius','Letter to the Smyrnaeans 6–8','0109','Ignatius connects the flesh of the suffering Christ, the Eucharist and the gathered Church. What does that link ask of Christians in their treatment of one another?','orders','1Cor.10.17'],
 hope:['What becomes of the body?','irenaeus','Against Heresies V.2','0103502','Irenaeus argues from the grain and grapes of the Eucharist to the body that receives them. How could God nourish a human body and then abandon it to decay?','rising','1Cor.15.42']
}

const evidence={
 '1Macc.2.62':['warning','Quotation · Cyprian quotes these two consecutive verses in his letter to Cornelius.'],
 '1Macc.2.63':['warning','Quotation · The warning about tomorrow follows the same order in Cyprian’s letter.'],
 'Sir.34.30':['washing','Textual variant · Cyprian’s edition cites Sirach 34:25. Read this version beside his wording.'],
 '2Macc.7.14':['martyr','Quotation · Cyprian repeats the fourth brother’s answer to the king about resurrection.'],
 '2Macc.7.18':['martyr','Narrative reference · Cyprian draws attention to the humility of the sixth brother.'],
 '2Macc.7.19':['martyr','Narrative reference · Cyprian considers the sixth brother’s warning about judgment.'],
 'Sir.3.33':['alms','Quotation · The water and fire saying appears as Sirach 3:30 in the linked translation, §2.'],
 'Sir.29.15':['alms','Quotation · In §5 the edition labels the saying about storing alms as Sirach 29:12.'],
 'Exod.25.18':['objects','Explicit reference · John points to the command to make the two cherubim.'],
 '1Sam.15.22':['offerings','Quotation · Irenaeus quotes Samuel on obedience and sacrifice.'],
 'Jer.29.7':['exile','Explicit reference · Augustine recalls Jeremiah’s instruction to seek the city’s peace.'],
 'Ezek.37.1':['bones','Lecture text · Cyril opens with the valley of bones.'],
 'Ezek.33.2':['shepherd','Explicit reference · Gregory recalls the watchman’s duty in §65.'],
 'John.10.22':['feast','Gospel commentary · Augustine explains the name of this feast.'],
 'John.11.35':['tome','Narrative allusion · Leo describes Jesus weeping for his friend.'],
 'John.11.43':['tome','Narrative allusion · Leo describes the command that raises Lazarus.'],
 '2Macc.12.43':['dead','Narrative reference · Augustine recalls the offering for the dead in this passage.'],
 '2Macc.12.46':['dead','Passage reference · Augustine appeals to the episode in 2 Maccabees 12.']
}
for(let n=34;n<=38;n++)evidence['1Chr.6.'+n]=['lineage','Passage reference · Jerome reconstructs the family in 1 Chronicles 6:34–38. His list has variant names.']
for(let n=14;n<=18;n++)evidence['Sir.15.'+n]=['choice','Quoted passage · Augustine preserves another writer’s use of Sirach before responding to him.']
for(let n=19;n<=22;n++)evidence['2Macc.1.'+n]=['fire','Narrative reference · Ambrose recounts the episode of the altar fire.']
const groups={
 descent:'Ruth',return:'Ezra',alms:'Tob',lapse:'Esth Jdt Dan Rev',
 hope:'Job 1Thess 2Thess',music:'Ps',wisdom:'Prov Eccl Wis',friends:'Song Phlm',
 spirit:'Isa Joel Zech Gal Eph',exile:'Lam Bar',shepherd:'Hos Amos Mic Hab Zeph 1Pet',
 kings:'Obad Nah',david:'Jonah',offerings:'Hag Mal Heb',
 word:'Col 1John',tome:'Phil',rome:'Rom',poor:'2Cor Jas',
 officials:'1Tim 2Tim Titus 2Pet 2John 3John Jude'
}
const base=Object.fromEntries(Object.entries(groups).flatMap(([key,list])=>list.split(' ').map(code=>[code,key])))
function plan(code,c,n){
 switch(code){
  case 'Gen':return c<3?'word':c<=11?'origins':c<=24?'territory':'descent'
  case 'Exod':return c===40&&n>=12&&n<=15?'levites':c<=11?'lapse':c<=15?'water':c<=18?'camp':c<=24?'peace':c===32?'lapse':[28,29,39].includes(c)?'levites':c===34?'scripture':'objects'
  case 'Lev':return c<=7?'offerings':c<=10?'levites':c<=17?'clean':c<=20?'peace':c<=22?'levites':c<=24?'calendar':c===25?'alms':'offerings'
  case 'Num':return [3,4,8,16,17,18].includes(c)?'levites':[7,15,28,29].includes(c)?'offerings':c===9?'calendar':c===19?'clean':c===31?'violence':c>=32?'territory':c>=22&&c<26?'words':c===27?'officials':'camp'
  case 'Deut':return c===14&&n<=21?'clean':c===14||c===15||c===24?'alms':c>=27?'scripture':c<=4?'territory':c<12?'lapse':'peace'
  case 'Josh':return c===3||c===4?'water':c<=12?'violence':c===21?'levites':c>=22?'peace':'territory'
  case 'Judg':return c===17||c===18?'objects':'violence'
  case '1Sam':return c===15?'offerings':c===18||c===20?'friends':c>=17?'violence':'samuel'
  case '2Sam':return c===6?'levites':c===7?'promise':c>=11&&c<=13||c===24?'david':c===22?'music':'violence'
  case '1Kgs':return c<=2?'promise':c===3?'wisdom':c<=5?'officials':c<=8?'objects':c<=11?'kings':'division'
  case '2Kgs':return c===5?'clean':c>=24?'exile':c===22||c===23?'scripture':c<=8?'spirit':'division'
  case '1Chr':return c===11&&n<10?'promise':c===6&&n>=55?'territory':c===1?'origins':c===6||c===15||c===23||c===24||c===26?'levites':c<=9?'descent':c<=12||c===21||c===27?'camp':c===16||c===25?'music':c===17?'promise':c>=22?'objects':'samuel'
  case '2Chr':return c===1?'wisdom':c<=5?'objects':c<=7?'feast':c<=9?'kings':c===19?'peace':c===20?'music':c===23||c===29||c===31?'levites':c===30||c===35?'calendar':c===33?'david':c===34?'scripture':c===36?'exile':'division'
  case 'Neh':return c===8||c===9?'scripture':c===12?'music':'return'
  case 'Sir':
    if(c===15)return 'choice'
    if([4,12,13,14,29,31,34,35].includes(c)||c===3&&n>=30)return 'alms'
    if([5,8,19,20,21,23,27,28,32].includes(c))return 'words'
    if([6,9,22,25,26,37].includes(c))return 'friends'
    if([10,11,33].includes(c))return 'kings'
    if([16,17,18].includes(c))return 'david'
    if([38,40,41].includes(c))return 'hope'
    if(c===45||c===50)return 'levites'
    if(c>=44&&c<=49)return 'descent'
    return 'wisdom'
  case 'Jer':return c===23?'shepherd':c===31?'spirit':c===34?'poor':c===36||c===45?'scripture':c>=46?'kings':c<=20?'david':'exile'
  case 'Ezek':return [13,14,22,33,34].includes(c)?'shepherd':c===18?'david':c===36||c===47?'clean':c===37?'bones':c===48?'territory':c>=40?'objects':c>=25&&c<=32?'kings':c===38||c===39?'violence':'exile'
  case '1Macc':return c===2&&n>=49?'warning':c===1&&n<=10?'kings':c<=2?'lapse':c===4&&n>=36?'feast':c===8||c===12||c===15?'rome':c===10||c===14?'office':c<=7?'violence':'macc'
  case '2Macc':return c===1&&n>=18?'fire':c<=2||c===10&&n<=8?'feast':c===3?'objects':c===4?'office':c===6||c===7?'martyr':c===12&&n>=38?'dead':c===11?'rome':c===5||c===9?'kings':'macc'
  case 'Acts':return c===19?'rome':c===14?'lapse':c===1?'officials':'spirit'
  case 'Matt':return c===1?'descent':c<=4?'incarnation':c===16?'officials':c===25?'poor':c===26?'eucharist':'tome'
  case 'Mark':return c===1?'water':c===14?'eucharist':'tome'
  case 'Luke':return c<=2?'incarnation':c===3?'descent':c===15?'david':c===16?'alms':c===22?'eucharist':'tome'
  case 'John':return c===6?'eucharist':c===10?'shepherd':c===11?'tome':c===3?'water':c>=14&&c<=16?'spirit':c>=20?'hope':'word'
  case '1Cor':return c===10||c===11?'eucharist':c>=12&&c<=14?'spirit':'hope'
 }
 return base[code]
}
export function receptionFor(row){
 const [code]=row.id.split('.')
 const [key,proof]=evidence[row.id]||[plan(code,row.c,row.n)]
 const [title,id,work,page,reading,subject,anchor]=readings[key]
 const [council,canon,decision]=context[subject]
 return {key,title,proof,work,url:page.startsWith('https:')?page:archive+page+'.htm',reading,anchor,canon,decision,
   author:entryByID.get(id).entry,council:council==='africa'?africa:entryByID.get(council).entry}
}
