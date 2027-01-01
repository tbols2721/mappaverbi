// Original, bounded documentary-context cards. Each source is a link only.
// These records supplement, not replace, the Roman chronology and material catalogs.
import {romanContextSources} from './romanContextData.js'
const checked='2027-01-01'
const prefix='roman-source-'
const source=(label,url,kind,edition,sourceDate)=>Object.freeze({label,url,kind,edition,sourceDate,checked,rights:'link-only'})
export const romanSourceContextSources=Object.freeze({
  [prefix+'abila']:source('PHI Greek Inscriptions · CIG 4521 = OGIS 606','https://epigraphy.packhum.org/text/306514','artifact','Catalogue PH306514; recorded at Abila; Rev. Bibl. 9 (1912), pp. 536–537, B','Roman imperial period; precise date disputed'),
  [prefix+'temple-boundary']:source('Israel Museum / Israel Antiquities Authority · Temple warning inscription','https://artsandculture.google.com/asset/no-foreigner-shall-enter-greek-inscription-forbidding-entry-to-the-temple-unknown/KAG6mO4plErdgw?hl=en','artifact','Jerusalem limestone fragment, Israel Museum exhibit record','Herodian period; catalogue assigns first century BCE'),
  [prefix+'war-boundary']:source('Josephus · Jewish War 5.193–194','https://lexundria.com/j_bj/5.193-5.194/wst','ancient-text','William Whiston translation (1737); Lexundria section numbering','Approximately AD 77; describes the pre-AD 70 sanctuary'),
  [prefix+'philo-rome']:source('Philo · Embassy to Gaius §§155–158','https://www.earlychristianwritings.com/yonge/book40.html','ancient-text','C. D. Yonge translation (1854–55), web transcription of later reprint','Around AD 40; retrospective account of the Augustan era'),
  [prefix+'diaspora-decrees']:source('Josephus · Jewish Antiquities 16.160–178','https://lexundria.com/j_aj/16.160-16.178/wst','ancient-text','William Whiston translation (1737); Lexundria section numbering','Approximately AD 93–94; purported earlier imperial and local documents'),
  [prefix+'recommendation-papyrus']:source('Papyri.info · P.Oxy. II 292','https://papyri.info/editions/p.oxy/2/292','artifact','Grenfell and Hunt, Oxyrhynchus Papyri II (1899), no. 292; TM20563','Approximately AD 25'),
  [prefix+'recommendation-reading']:source('Select Papyri I.106 · Letter of recommendation','https://www.attalus.org/docs/select1/p106.html','ancient-text','Select Papyri I.106, hosted English reading; translation linked only','Approximately AD 25; date assigned in reading'),
  [prefix+'erastus-pavement']:source('American School of Classical Studies at Athens · History of Corinth','https://www.ascsa.edu.gr/excavations/ancient-corinth/about-the-excavations-1/history-timeline','institutional','Roman Corinth section; Kent, Corinth VIII.3 (1966), no. 232, pp. 99–100, plate 21','Roman Corinth; specific pavement date disputed'),
  [prefix+'erastus-office']:source('John K. Goodrich · Erastus, Quaestor of Corinth','https://doi.org/10.1017/S0028688509990142','scholarship','New Testament Studies 56 (2010), pp. 90–115; publisher abstract and note 26','Modern study of office terminology; not a primary witness'),
  [prefix+'erastus-debate']:source('Paul Trebilco · Epigraphy and the Study of Polis and Ekklesia','https://www.sbl-site.org/wp-content/uploads/2024/11/9781628371024-opt.pdf#page=110','scholarship','The First Urban Churches 1 (2015), pp. 97–99; discussion and notes on Gill, Meggitt, Friesen and Goodrich','Modern scholarly comparison; not a primary witness'),
  [prefix+'salutaris-base']:source('PHI Greek Inscriptions · IEph 34','https://epigraphy.packhum.org/text/248545','artifact','Ephesos 829; FiE II no. 28b; bilingual statue-base dedication','AD 104'),
  [prefix+'salutaris-decree']:source('PHI Greek Inscriptions · IEph 27A','https://epigraphy.packhum.org/text/247821','artifact','Ephesos 115; civic decree concerning Salutaris','AD 104'),
  [prefix+'aretas-coin']:source('Münster University · Aretas IV and Shaqilat coin M6047','https://archaeologie.uni-muenster.de/ikmk/object?id=ID3750&lang=en','artifact','Archaeological Museum inventory M 6047, object ID3750; mint Petra','Approximately AD 20–40'),
  [prefix+'nabataea']:source('Metropolitan Museum of Art · Nabataean Kingdom and Petra','https://www.metmuseum.org/essays/nabataean-kingdom-and-petra','institutional','Heilbrunn Timeline of Art History; Aretas IV and Nabataean chronology','Roman-period context; modern institutional overview')
})
const cite=(id,locator)=>Object.freeze({id:prefix+id,locator})
const books={Luke:'Luke',Acts:'Acts',Eph:'Ephesians',Rom:'Romans','2Cor':'2 Corinthians',Gal:'Galatians'}
const editions=['drc','vul','cpdv','kjv','web']
function native(startId,endId=startId){
  const [book,chapter,verse]=startId.split('.')
  return Object.freeze({label:books[book]+' '+chapter+':'+verse+(startId===endId?'':'–'+endId.split('.').at(-1)),startId,endId})
}
// All five edition keys are explicit. Alternate endpoints are editorially
// reviewed semantic ranges, not automatically inferred number offsets.
function ref(startId,endId=startId,otherStart=startId,otherEnd=endId){
  const catholic=native(startId,endId),protestant=native(otherStart,otherEnd)
  return Object.freeze({...catholic,editionRanges:Object.freeze(Object.fromEntries(editions.map(e=>[e,e==='kjv'||e==='web'?protestant:catholic])))})
}
function card(id,category,title,period,confidence,evidenceType,body,limit,references,sourceRefs){
  return Object.freeze({id:prefix+id,category,title,period,confidence,evidenceType,body,limit,references:Object.freeze(references),sourceRefs:Object.freeze(sourceRefs)})
}
const A='attested-context',D='debated',L='later-context'
export const romanSourceContextCards=Object.freeze([
  card('abila-lysanias','administration','A tetrarch named Lysanias in an Abila inscription','Roman imperial period; date and identification uncertain',D,'disputed-inscription',
    'A Greek dedication catalogued at Abila identifies Nymphaeus as a freedman of a tetrarch named Lysanias. Its opening refers to imperial rulers in the plural. Luke names a tetrarch of Abilene in its account of the start of John’s ministry. The inscription provides an independent local attestation of the name and title.',
    'The precise date of the dedication depends on interpreting the imperial titles. A former slave could retain his patron’s title after the patron’s death. The inscription does not prove that the Lysanias named in Luke is this patron or establish his tenure.',
    [ref('Luke.3.1','Luke.3.2')],[cite('abila','CIG 4521 = OGIS 606, lines 1–4; restoration and local find context')]),
  card('temple-boundary','second-temple','A warning inscription at the Temple boundary','Herodian period; Josephus writes after AD 70',A,'artifact-and-later-literary-witness',
    'An inscribed limestone fragment from Jerusalem records a restriction on who could enter the sanctuary precinct. Josephus later describes a surrounding partition with warnings in Greek and Latin lettering. The two sources illuminate a physical boundary and access rule at the sanctuary, separate from the wider Temple enclosure.',
    'Acts describes an accusation concerning entry; the inscription cannot establish that Paul crossed the boundary. Ephesians uses a barrier as imagery, but neither artifact nor Josephus establishes which physical structure, if any, the author intended.',
    [ref('Acts.21.27','Acts.21.29'),ref('Eph.2.14','Eph.2.18')],[cite('temple-boundary','Museum limestone fragment; Herodian date, find location, restricted access'),cite('war-boundary','Jewish War 5.193–194; character and language of signs')]),
  card('rome-diaspora-philo','religion','Jewish communities in Rome before Claudius','Augustan era described around AD 40',A,'near-contemporary-literary-witness',
    'Writing near the end of Gaius’ reign, the Jewish Alexandrian author Philo describes Jewish residents across the Tiber at Rome. His account associates the community with emancipation, citizenship, Sabbath gatherings and the transmission of contributions to Jerusalem during Augustus’ era. It offers background for a city with enduring diaspora institutions.',
    'Philo praises Augustus as part of his argument. His account is not a census of citizenship or a description of all Roman Jewish households. It predates the Claudian circumstances of Acts 18 and does not establish who later belonged to the Christian communities named in Romans.',
    [ref('Acts.18.1','Acts.18.3'),ref('Rom.15.25','Rom.15.27'),ref('Rom.16.3','Rom.16.5')],[cite('philo-rome','Embassy to Gaius §§155–158; residence, customs, remittances and Augustan praise')]),
  card('diaspora-decrees','roman-law','Petitions and local protections for ancestral customs','Augustan era documents in a work completed around AD 93–94',A,'later-documentary-transmission',
    'Josephus preserves what he presents as imperial and municipal documents concerning Jewish communities in Asia and Cyrene. The provisions concern sacred funds, ancestral observance and the circumstances of Sabbath court appearances. The copies show how Josephus presented precedents for safeguarding local communal practices.',
    'These documents survive here through a later author, who states his own purpose in presenting them. Their scope differs by issuer and jurisdiction. They are not evidence of universal religious freedom, identical enforcement across provinces or a particular synagogue’s legal arrangements in Acts.',
    [ref('Acts.13.14','Acts.13.15'),ref('Acts.17.1','Acts.17.4'),ref('Rom.15.25','Rom.15.27')],[cite('diaspora-decrees','Antiquities 16.160–173; documents and regional jurisdictions; §§174–178, authorial framing')]),
  card('claudius-alexandrian-letter','roman-law','An imperial letter to Alexandria in AD 41','Egypt; prefectural publication order dated 10 November AD 41',A,'contemporary-documentary-witness',
    'A surviving papyrus contains a prefect’s instruction to publish a letter from Claudius responding to an Alexandrian delegation. The letter discusses civic honours and disputes, including relations between Alexandrian residents and the city’s Jewish community. It demonstrates an emperor addressing a local conflict through a document communicated by provincial administration.',
    'The letter concerns Alexandria rather than Rome. It is not the order connected with the departure of Aquila and Priscilla in Acts 18, and it says nothing about the people named in Acts 6 or Apollos. Their passages supply a separate scriptural context for the Alexandrian diaspora.',
    [ref('Acts.6.9'),ref('Acts.18.24')],[Object.freeze({id:'roman-context-claudius-letter',locator:'P.Lond. VI 1912 verso, CPJ II 153, TM16850; col. 2 publication order, cols. 3–6 letter, col. 5 line 14 onward Jewish dispute'})]),
  card('recommendation-letter','society','A papyrus letter introducing its bearer','Oxyrhynchus; approximately AD 25',A,'contemporary-documentary-analogy',
    'A surviving private letter from Theon introduces his brother Heracleides to Tyrannus, who is identified in the address by an administrative title. The sender requests favourable treatment and mentions a further letter sent to another contact. It is a concrete example of a recommendation carried by the person being introduced.',
    'The document is an analogy for the practice of recommendation in the early imperial world. It does not identify a person in Paul’s letters, demonstrate that Phoebe carried Romans, or establish that every Christian introduction followed this form.',
    [ref('2Cor.3.1','2Cor.3.3'),ref('Rom.16.1','Rom.16.2')],[cite('recommendation-papyrus','P.Oxy. II 292, recto lines 1–13; verso address line 14'),cite('recommendation-reading','Select Papyri I.106; approximate date and English reading')]),
  card('corinth-erastus','administration','Erastus and an inscribed pavement in Corinth','Roman Corinth; proposed dating ranges debated',D,'disputed-inscription',
    'An excavated pavement names an Erastus who funded paving in connection with his office as aedile. Romans 16 also names an Erastus with a Greek civic title. Both sources concern local administration, but scholarship debates whether the Greek title corresponds to aedile or another municipal position.',
    'The pavement’s date is disputed, including a proposal for the middle of the second century. The shared name and civic setting do not establish that the two men were identical. No Christian affiliation or office equivalence can be inferred from the paving inscription alone.',
    [ref('Rom.16.23')],[cite('erastus-pavement','Roman Corinth history, Erastus pavement; Kent no. 232'),cite('erastus-office','Publisher abstract and note 26; administrative title and identification limits'),cite('erastus-debate','Epigraphy chapter pp. 97–99; dating and alternative office interpretations')]),
  card('ephesus-salutaris','later-rome','Ephesian patronage and civic assemblies in AD 104','Ephesus; AD 104, later than the setting of Acts 19',L,'later-documentary-analogy',
    'A bilingual dedication by Gaius Vibius Salutaris records silver images including Artemis and arrangements connected with assemblies in the theatre. A companion civic decree concerns the benefaction. These inscriptions show links among civic gatherings, patronage and the local cult in early second-century Ephesus.',
    'The dated texts are substantially later than the Pauline setting of Acts 19. They illuminate local institutions without confirming the particular assembly, the persons named in Acts, or any individual workshop.',
    [ref('Acts.19.24','Acts.19.27'),ref('Acts.19.35','Acts.19.40','Acts.19.35','Acts.19.41')],[cite('salutaris-base','IEph 34, Ephesos 829, lines 1–12 Latin and 13–26 Greek'),cite('salutaris-decree','IEph 27A, Ephesos 115; civic decree, AD 104')]),
  card('aretas-shaqilat-coin','rulers','A Nabataean coin names Aretas IV and Shaqilat','Petra; approximately AD 20–40',A,'contemporary-material-witness',
    'The Münster collection catalogues a bronze issue from Petra naming Aretas IV and Shaqilat in Nabataean script. It dates the coin to roughly AD 20–40, within the reign of Aretas IV. Paul names Aretas in his account of events associated with Damascus, making the coin useful for identifying the contemporary ruler and political world.',
    'A coin from Petra names a ruler but establishes neither the jurisdiction of his official in Damascus nor the circumstances of Paul’s account. It cannot supply a route for Paul’s journey or prove a particular arrangement between Rome and Nabataea.',
    [ref('2Cor.11.32','2Cor.11.33'),ref('Gal.1.17')],[cite('aretas-coin','Inventory M6047, ID3750; date, ruler, script and mint catalogue'),cite('nabataea','Nabataean political chronology; reign of Aretas IV')])
])
// Reuse the existing source identity for Claudius; do not create a duplicate URL record.
export const romanSourceContextCatalog=Object.freeze({cards:romanSourceContextCards,sources:Object.freeze({...romanSourceContextSources,'roman-context-claudius-letter':romanContextSources['roman-context-claudius-letter']})})
