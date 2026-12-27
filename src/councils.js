// Popes and writers listed here include later interpreters as well as participants.
export const councils=[
  {
    id:'nicaea', name:'Nicaea I', dates:'325', place:'Nicaea', issue:'Arianism',
    bio:'If the Son made all things, can he himself be a creature? Arius taught that the Son had a beginning. The bishops used the Greek term homoousios to affirm that the Son shares the Father’s very being.',
    debate:'The creed distinguishes being begotten from being made. The Father and the Son are distinct, yet the Son is fully God. The controversy lasted for decades. Read John’s distinction between the Word who already was and everything that came to be.',
    empire:'Constantine summoned the bishops after defeating Licinius and becoming sole emperor. He wanted concord among the churches. His intervention gave exile and recall a political role in the dispute.',
    refs:['John.1.1','John.1.3','Col.1.16'], related:['sylvester','athanasius','julius','liberius'],
    page:'3801', read:'Compare the creed and its closing anathemas with Canon 6 on regional church authority.',
    source:['Leo XIV · In unitate fidei','https://www.vatican.va/content/leo-xiv/en/apost_letters/documents/20251123-in-unitate-fidei.html']
  },
  {
    id:'constantinople',name:'Constantinople I',dates:'381',place:'Constantinople',issue:'The divinity of the Holy Spirit',
    bio:'Some Christians who accepted the Son’s divinity still regarded the Holy Spirit as subordinate or created. Their opponents called them Pneumatomachi, those who fought against the Spirit.',
    debate:'The council confirmed the faith of Nicaea. The creed received under its name confesses the Spirit as Lord and giver of life, worshiped with the Father and the Son. Read the baptismal formula in Matthew alongside Paul’s teaching about the Spirit dwelling in us.',
    empire:'Theodosius I summoned eastern bishops to the imperial capital. Canon 3 linked its growing rank among churches to its status as New Rome. The dispute about rank was distinct from the council’s teaching on the Trinity.',
    refs:['Matt.28.19','1Cor.3.16','John.15.26'],related:['damasus','basil','gregory-nazianzus','gregory-nyssa','cyril-jerusalem'],
    page:'3808', read:'Read the letter to Theodosius and compare the doctrinal concerns of Canon 1 with the question of rank in Canon 3.',
    source:['John Paul II · Constantinople and Ephesus','https://www.vatican.va/content/john-paul-ii/en/apost_letters/1981/documents/hf_jp-ii_apl_25031981_a-concilio-constantinopolitano-i.html']
  },
  {
    id:'ephesus',name:'Ephesus',dates:'431',place:'Ephesus',issue:'Nestorius and the title Mother of God',
    bio:'Could Mary be called Theotokos, the one who bore God? Cyril of Alexandria argued that the answer depends on the identity of the child. The eternal Word himself was born of Mary according to his humanity.',
    debate:'The bishops rejected a division of Christ into two personal subjects. Mary does not give the divine nature its beginning. The person she bears is God the Son. Read the competing letters before assigning a later doctrinal label to every claim made by Nestorius.',
    empire:'Theodosius II summoned the council. Disagreement over when to begin led to rival assemblies. Imperial officials intervened, and a formula of reunion in 433 subsequently brought Cyril and John of Antioch into agreement.',
    refs:['Luke.1.43','John.1.14','Gal.4.4'],related:['celestine','cyril-alexandria','leo'],
    page:'3810',read:'Read Cyril’s second letter to Nestorius, then the council’s judgment. Identify who is said to be born and who suffers.',
    source:['Catechism · Christ’s person and natures, §§464–469','https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_two/artcile_3/paragraph_1.html']
  },
  {
    id:'chalcedon',name:'Chalcedon',dates:'451',place:'Chalcedon',issue:'Eutyches and the two natures',
    bio:'The dispute over Eutyches raised a question about Christ’s humanity after the union. The council compared Leo’s letter to Flavian with earlier creeds and the teaching of Cyril.',
    debate:'The same Son is fully human and fully divine. His two natures remain distinct in one person. The council rejected both confusion of the natures and division of the person. The 1973 Catholic and Coptic declaration helps explain why Eutychianism is an inadequate description of present Oriental Orthodox faith.',
    empire:'Marcian and Pulcheria supported the council across the Bosporus from Constantinople. Imperial commissioners helped direct the proceedings. Leo accepted the definition of faith but resisted Canon 28 on the rank of Constantinople.',
    refs:['John.1.14','Phil.2.7','Heb.4.15'],related:['leo','cyril-alexandria','hilarius'],
    page:'3811',read:'Compare the examination of Leo’s Tome in the second session with the final definition of faith.',
    source:['Paul VI and Shenouda III · Common declaration','https://www.vatican.va/content/paul-vi/en/speeches/1973/may/documents/hf_p-vi_spe_19730510_dichiarazione-comune.html']
  },
  {
    id:'constantinople-ii',name:'Constantinople II',dates:'553',place:'Constantinople',issue:'The Three Chapters',
    bio:'Did Chalcedon leave room to divide Christ into two subjects? The dispute focused on Theodore of Mopsuestia and his writings, certain texts by Theodoret, and a letter attributed to Ibas.',
    debate:'The council condemned the Three Chapters and interpreted Chalcedon in line with Cyril. The one who suffers in the flesh is the divine Son. The question concerns who suffers, while preserving the reality of his humanity.',
    empire:'Justinian I pressed for a settlement across an empire divided over Chalcedon. Vigilius refused to attend and resisted aspects of the proceedings. His later acceptance did not end opposition in parts of the West.',
    refs:['1Cor.2.8','John.1.14','Heb.2.14'],related:['pope-59','cyril-alexandria'],
    page:'3812',read:'Start with Justinian’s letter. Then compare the council’s sentence with its statements on the identity of Christ.',
    source:['Catechism · §468','https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_two/artcile_3/paragraph_1.html']
  },
  {
    id:'constantinople-iii',name:'Constantinople III',dates:'680–681',place:'Constantinople',issue:'Monothelitism',
    bio:'If Christ is one person, does he have only one will? Maximus the Confessor argued that a complete human nature includes a human will. Read the prayer in Gethsemane as a concrete test of this question.',
    debate:'The council affirmed two natural wills and two natural operations in the one Christ. His human will freely follows the divine will. The bishops received the letter of Agatho and condemned earlier supporters of the one-will teaching, including Pope Honorius I.',
    empire:'Constantine IV convened the bishops at the imperial palace after decades of attempts to settle the quarrel by decree. Earlier imperial policy had driven opponents such as Martin I and Maximus into exile.',
    refs:['Luke.22.42','John.6.38','Heb.5.8'],related:['maximus','honorius','martin','agatho'],
    page:'3813',read:'Compare the letter of Agatho with the definition of faith and the treatment of Honorius in the acts.',
    source:['Catechism · Christ’s human will, §475','https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_two/artcile_3/paragraph_1.html']
  },
  {
    id:'nicaea-ii',name:'Nicaea II',dates:'787',place:'Nicaea',issue:'Iconoclasm',
    bio:'Could Christians honor an image of Christ without worshiping a created thing? Defenders of icons appealed to the Incarnation. In Jesus, the invisible Word truly became visible in human flesh.',
    debate:'The bishops distinguished worship due to God alone from the honor shown through an image to the person depicted. Read the commandment against idols alongside the instructions to make cherubim for the ark.',
    empire:'Empress Irene governed for Constantine VI. The council overturned the iconoclast policy associated with the assembly at Hieria in 754. A second period of imperial iconoclasm began in 815 and ended in 843.',
    refs:['Exod.20.4','Exod.25.18','Col.1.15','John.1.14'],related:['john-damascus','pope-95'],
    page:'3819',read:'Compare the imperial summons with the council’s definition on the honor given to images.',
    source:['Metropolitan Museum · Byzantine iconoclasm','https://www.metmuseum.org/exhibitions/listings/2012/byzantium-and-islam/blog/topical-essays/posts/iconoclasm']
  }
]
