// Short profiles covering gaps between Callistus I and Sylvester I.
// Most of these bishops left no securely attributed writings.
const fathers = id => 'https://www.newadvent.org/fathers/'+id+'.htm'
const catalogue = 'https://www.tertullian.org/fathers/chronography_of_354_13_bishops_of_rome.htm'
const calendar = 'https://www.tertullian.org/fathers/chronography_of_354_11_depositions.htm'
const poems = 'https://la.wikisource.org/wiki/Carmina_%28Damasus_I%29'
const rulers = ['Metropolitan Museum · Roman emperors','https://www.metmuseum.org/toah/hd/roru/hd_roru.htm']
const dates = ['Holy See · List of pontiffs','https://www.vatican.va/content/vatican/en/holy-father.index.html']
const sources = (name,code) => [['Catholic Encyclopedia · '+name,'https://www.newadvent.org/cathen/'+code+'.htm'],rulers,dates]
const vi = fathers('250106'), vii = fathers('250107')

export default [
  {
    id:'urban',number:17,name:'Urban I',dates:'222–230',place:'Rome',
    bio:'Urban followed Callistus in Rome. The early lists agree on his position in the succession. Later accounts associate him with Cecilia and other martyrs, but the evidence for these connections is difficult to assess.',
    debate:'The division associated with Hippolytus continued. Much of the surviving criticism addresses Callistus, so it cannot establish Urban’s own position on every question of penance and discipline.',
    council:'No council or surviving doctrinal decree can be attributed to him with confidence.',
    empire:'Severus Alexander ruled throughout Urban’s ministry. The Roman church experienced a period of relative security, even as disagreements continued within the community.',
    refs:['1Cor.1.10','Eph.4.3'],
    works:[['Liberian Catalogue · Urbanus',catalogue,'Read how the Roman list identifies his time by emperors and consuls. No securely attributed letter survives.']],
    sources:sources('Urban I','15209a')
  },
  {
    id:'pontian',number:18,name:'Pontianus',dates:'230–235',place:'Rome',
    bio:'The Roman catalogue records the deportation of Pontianus, also called Pontian, and the presbyter Hippolytus to Sardinia. It gives 28 September 235 as the day Pontian ceased to hold office, allowing the election of a successor.',
    debate:'Hippolytus had opposed earlier Roman bishops. Their shared exile provides a striking ending to that conflict. The brief record gives no details of a personal reconciliation.',
    council:'A Roman synod associated with this period reportedly supported Alexandria’s judgment against Origen. The connection with Pontian comes through later testimony.',
    empire:'Maximinus succeeded Severus Alexander in 235. Eusebius describes measures against Christian leaders. In Rome, exile removed two prominent figures from their communities at once.',
    refs:['Heb.13.3','2Tim.2.9'],
    works:[['Liberian Catalogue · Pontianus',catalogue,'Compare the two offices named in the deportation notice. The passage is a later Roman record.'],['Eusebius · Church History VI.28',vi,'Read the historian’s explanation of the change in policy under Maximinus.']],
    sources:sources('Pontian','12229b')
  },
  {
    id:'anterus',number:19,name:'Anterus',dates:'235–236',place:'Rome',
    bio:'Anterus led the Roman church for about six weeks between the exile of Pontian and the election of Fabian. He was buried in the papal crypt of the cemetery of Callistus.',
    debate:'A later biography credits him with collecting accounts of martyrs. Its claim that he died for this work lacks independent confirmation. No reliable evidence associates him with a particular heresy.',
    council:'No acts of a synod under Anterus survive. The best evidence concerns the succession itself.',
    empire:'His entire ministry fell in the first year of Maximinus’s reign. Christians in Rome had just seen their bishop deported. Evidence for persecution of leaders does not establish how Anterus died.',
    refs:['Rev.2.10','Heb.13.7'],
    works:[['Eusebius · Church History VI.28–29',vi,'The historian calls him Anteros. Notice how briefly he appears between the persecution notice and the story of Fabian.']],
    sources:[...sources('Anterus','01553a'),['Liberian Catalogue',catalogue]]
  },
  {
    id:'fabian',number:20,name:'Fabian',dates:'236–250',place:'Rome',
    bio:'Eusebius relates that a dove settled on Fabian while the community considered other candidates. The story compares his unexpected election with the baptism of Jesus. Fabian ministered for fourteen years and died during the persecution of Decius.',
    debate:'Imperial demands for sacrifice forced Christians to choose between public compliance and the risk of punishment. The dispute about restoring those who complied became especially acute after Fabian’s death.',
    council:'Eusebius reports a letter from Origen to Fabian defending his teaching. The report does not establish a formal Roman judgment by Fabian.',
    empire:'After several changes of emperor, Decius took power in 249. A general requirement to sacrifice in 250 exposed Christians who refused to participate. Rome then faced a long vacancy in its episcopal leadership.',
    refs:['Matt.3.16','Acts.5.29','Rev.2.10'],
    works:[['Eusebius · Church History VI.29, 36 and 39',vi,'Compare the election narrative, the reference to Origen’s correspondence and the brief notice of Fabian’s martyrdom.']],
    sources:[...sources('Fabian','05742d'),['Roman succession list',catalogue]]
  },
  {
    id:'lucius',number:22,name:'Lucius I',dates:'253–254',place:'Rome',
    bio:'Lucius succeeded Cornelius and soon suffered exile himself. He was able to return to Rome. A congratulatory letter from Cyprian and his fellow bishops shows the importance of the event to Christians in North Africa.',
    debate:'Lucius continued the policy of admitting repentant Christians to communion after penance. Cyprian interpreted Lucius’s suffering as testimony against the competing claims of Novatian’s party.',
    council:'The Roman decision of 251 under Cornelius remained in dispute. A letter to Lucius gives clearer evidence of this continuing division than any new synod under his name.',
    empire:'The reign of Trebonianus Gallus ended in 253. Lucius returned around the time Valerian came to power, although the exact circumstances of his release are uncertain.',
    refs:['2Cor.2.7','2Cor.2.8','Heb.10.34'],
    works:[['Cyprian to Lucius · Letter 57 in this edition',fathers('050657'),'Read how Cyprian interprets the bishop’s return. This is a letter addressed to Lucius.']],
    sources:sources('Lucius I','09411a')
  },
  {
    id:'sixtus-ii',number:24,name:'Sixtus II',dates:'257–258',place:'Rome',
    bio:'Sixtus, also called Xystus, ministered during Valerian’s persecution. Cyprian received news that the bishop and four deacons had been killed at a Roman cemetery on 6 August 258. The news quickly reached the African churches.',
    debate:'The dispute over baptism outside Catholic communion had strained relations with African and Asian bishops. Sixtus maintained contact with them while the question remained sensitive.',
    council:'The regional debate at Carthage in 256 preceded his election. Dionysius of Alexandria later wrote to Sixtus about a practical baptismal dilemma.',
    empire:'Valerian intensified his policy in 258. Cyprian reports that bishops, priests and deacons faced execution. His letter also describes different penalties for Christians according to their civil status.',
    refs:['John.15.13','Eph.4.5','2Tim.4.7'],
    works:[['Cyprian to Successus · News from Rome',fathers('050681'),'Look for Xistus in this account from 258. Cyprian distinguishes what his messengers learned from what they still expected.'],['Eusebius · Church History VII.9',vii,'Read the question about baptism sent to Sixtus by Dionysius of Alexandria.']],
    sources:sources('Sixtus II','14031c')
  },
  {
    id:'dionysius',number:25,name:'Dionysius',dates:'259–268',place:'Rome',
    bio:'Dionysius had served as a Roman presbyter during the baptismal controversy. He became bishop after a vacancy of almost a year. His correspondence with another Dionysius, bishop of Alexandria, makes it especially important to check who wrote each text.',
    debate:'Against Sabellianism, Dionysius distinguished the Father from the Son. Against the opposite error, he rejected dividing God into three separate gods. He also challenged the description of the Son as a creature.',
    council:'A Roman synod around 260 examined reports about the language used in Alexandria. The Alexandrian bishop responded with a defense of his teaching.',
    empire:'Gallienus ended his father Valerian’s persecution and allowed the recovery of places of worship. The restoration of community property was an urgent practical matter for bishops after the executions and confiscations.',
    refs:['John.1.1','John.10.30','Matt.28.19'],
    works:[['Dionysius of Rome · Against the Sabellians',fathers('0713'),'This surviving fragment rejects several incompatible ways of speaking about God. Trace where the author changes opponents.'],['Athanasius · On the Opinion of Dionysius',fathers('2810'),'A later defense of the Alexandrian bishop explains the controversy from another angle.']],
    sources:[...sources('Dionysius','05009b'),['Eusebius · Church History VII.13',vii]]
  },
  {
    id:'felix',number:26,name:'Felix I',dates:'269–274',place:'Rome',
    bio:'Felix succeeded Dionysius around the time a report from Antioch reached Rome. It concerned the removal of Paul of Samosata from episcopal office. A doctrinal letter circulated under Felix’s name in a form scholars regard as unreliable.',
    debate:'Paul’s opponents accused him of reducing Christ to a human being who received exceptional divine favor. Their account survives more fully than Paul’s own explanation. The disputed letter attributed to Felix cannot safely settle what he personally taught.',
    council:'The closing synod against Paul at Antioch around 268 addressed its report to Dionysius. Felix inherited the dispute over how to implement the decision.',
    empire:'When Paul retained possession of the church building, an appeal reached Emperor Aurelian. Eusebius says he used the judgment of the bishops of Italy and Rome to determine which group should possess it.',
    refs:['John.1.14','Col.2.9'],
    works:[['Eusebius · Church History VII.30',vii,'Compare the synodal letter with the later description of Aurelian’s property ruling. They answer different questions.']],
    sources:sources('Felix I','06029b')
  },
  {
    id:'eutychian',number:27,name:'Eutichianus',dates:'275–283',place:'Rome',
    bio:'Also called Eutychian, he was buried in the cemetery of Callistus. Fragments of his Greek epitaph identify him as bishop. The Roman calendar remembers him among bishops rather than among the martyrs.',
    debate:'Later accounts credit him with regulations for burials and blessings of produce. These attributions are uncertain. No secure source documents a doctrinal dispute he led.',
    council:'No clearly attested council supplies a record of his teaching. Comparing early lists shows how widely even the duration of a pontificate could differ.',
    empire:'Aurelian died in 275. A succession of rulers including Tacitus, Probus and Carus followed. Roman Christians experienced a comparatively quiet interval after the persecution under Valerian.',
    refs:['Rom.12.12','Heb.13.7'],
    works:[['Liberian Catalogue · Eutycianus',catalogue,'Compare the eight years in this chronicle with the much shorter interval given by Eusebius in Book VII.32.'],['Roman calendar · Commemorations of bishops',calendar,'Find the December entry for the cemetery of Callistus. This is a record of commemoration.']],
    sources:[...sources('Eutychianus','05638a'),['Eusebius · Church History VII.32',vii]]
  },
  {
    id:'caius',number:28,name:'Caius',dates:'283–296',place:'Rome',
    bio:'Caius also appears as Gaius in the Roman lists. The fourth-century calendar records his burial in the cemetery of Callistus. Eusebius places him between Eutychian and Marcellinus but gives a different length for his tenure.',
    debate:'Later collections attributed rulings to Caius, yet no securely authenticated account establishes his own intervention in a particular heresy. His records are useful for studying chronology and the transmission of names.',
    council:'No reliable conciliar acts survive from his leadership in Rome. A later writer’s use of a papal name cannot establish that a council took place.',
    empire:'Diocletian became emperor in 284. By 293 he had established a system of four rulers, the Tetrarchy. The coordinated persecution associated with Diocletian began in 303, seven years after Caius died.',
    refs:['1Tim.2.2','Rom.13.1'],
    works:[['Liberian Catalogue · Gaius',catalogue,'Compare the consul names in this entry with the dates for the emergence of the Tetrarchy.'],['Roman calendar · Commemorations of bishops',calendar,'Look for Gai in the entry dated by counting back from the beginning of May.']],
    sources:[...sources('Caius and Soter','03144c'),['Eusebius · Church History VII.32',vii]]
  },
  {
    id:'marcellinus',number:29,name:'Marcellinus',dates:'296–304',place:'Rome',
    bio:'An inscription by the deacon Severus connects Marcellinus with work at the cemetery of Callistus. During his final years, imperial orders threatened the buildings, books and clergy that held Christian communities together.',
    debate:'Later accounts accused Marcellinus of yielding under persecution. Their evidence is disputed and some documents are forgeries. The surviving record does not establish the details of his conduct.',
    council:'The supposed council at Sinuessa that judged Marcellinus appears in much later fabricated proceedings. It cannot establish a historical trial or a rule about judging popes.',
    empire:'In 303 the Tetrarchs launched the Great Persecution. Eusebius describes the destruction of churches and scriptures. Local enforcement varied, and a general account of the orders cannot tell us how an individual responded.',
    refs:['Matt.10.32','Matt.10.33','2Tim.3.15'],
    works:[['Eusebius · Church History VIII.2',fathers('250108'),'Read the description of imperial action as historical context. It is not a personal account by Marcellinus.']],
    sources:[...sources('Marcellinus','09637d'),['Roman succession list',catalogue]]
  },
  {
    id:'marcellus',number:30,name:'Marcellus I',dates:'306–309 · start disputed',place:'Rome',
    bio:'Marcellus faced the difficult task of restoring communal life after persecution. The Holy See’s list begins his tenure in 306. Another reconstruction based on the Roman catalogue places his election in 308. Even the surviving dates show the gaps in the evidence.',
    debate:'Marcellus required penance from those who had abandoned their profession of faith. Damasus later described fierce resistance to this discipline. The conflict concerned how Christians could return to communion after a public denial.',
    council:'No surviving council record explains the conflict as directly as the memorial verse composed later by Damasus.',
    empire:'Maxentius took power in Rome in 306. Relative relief from persecution allowed Christians to gather again. Disorder within the community attracted imperial intervention, and Marcellus was driven into exile.',
    refs:['Luke.22.62','2Cor.7.10'],
    works:[['Damasus · Poem XI on Marcellus, Latin',poems,'Look for the line beginning Veridicus rector. The poem presents the conflict through the eyes of a later bishop of Rome.']],
    sources:[...sources('Marcellus I','09640b'),['Liberian Catalogue · Marcellus',catalogue]]
  },
  {
    id:'eusebius',number:31,name:'Eusebius',dates:'309 · alternative date 310',place:'Rome',
    bio:'This bishop of Rome served for about four months. He was a contemporary of the historian Eusebius of Caesarea. Their shared name can cause confusion. A commemorative poem by Damasus provides evidence for the Roman bishop’s exile and death in Sicily.',
    debate:'The struggle over Christians who had fallen away continued. Eusebius supported a process of repentance and reconciliation. A faction led by Heraclius opposed him, although historians disagree about precisely what that group demanded.',
    council:'The main testimony is an epitaph. It describes a divided community and offers no transcript of a council or teaching by Eusebius himself.',
    empire:'Maxentius intervened when the dispute in Rome became violent. Both Eusebius and Heraclius went into exile. Imperial action removed the opposing leaders without resolving the question of penance.',
    refs:['2Cor.2.7','Gal.6.1'],
    works:[['Damasus · Poem XII on Eusebius, Latin',poems,'The first two lines contrast Heraclius and Eusebius. Compare them with the preceding poem about Marcellus.']],
    sources:[...sources('Eusebius','05615b'),['Liberian Catalogue · Eusebius',catalogue]]
  },
  {
    id:'miltiades',number:32,name:'Miltiades or Melchiades',dates:'311–314',place:'Rome',
    bio:'Miltiades led the Roman church during the transition from persecution to imperial support. He helped recover property and presided over a hearing about the disputed election of Caecilian as bishop of Carthage.',
    debate:'The dispute that became the Donatist schism centered on accusations that ministers had surrendered sacred books under persecution. Opponents challenged Caecilian’s consecration because of charges against one of his consecrators.',
    council:'The Roman gathering in 313 upheld Caecilian. His opponents appealed again. The Council of Arles met in 314, after Miltiades died.',
    empire:'Galerius issued an edict of toleration in 311. Constantine defeated Maxentius in 312 and agreed with Licinius on religious freedom in 313. Within a few years, a government that had confiscated Christian property was arranging episcopal hearings.',
    refs:['1Cor.1.12','1Cor.3.7','Eph.4.5'],
    works:[['Constantine to Miltiades and Marcus · Eusebius X.5.18',fathers('250110'),'Read the emperor’s instructions for hearing the North African dispute, then compare his later arrangements for the gathering at Arles.']],
    sources:[...sources('Miltiades','10318a'),['Catholic Encyclopedia · Donatists','https://www.newadvent.org/cathen/05121a.htm']]
  }
]
