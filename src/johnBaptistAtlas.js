// Source-only atlas of John the Baptist. No inferred routes, historical
// coordinates for unlocated texts, remote fetch, or translation fallback.
import {places} from './places.js'
import {versions} from './scripture.js'

const editions=Object.freeze(['drc','vul','cpdv','kjv','web'])
const catholicEditions=new Set(['drc','vul','cpdv'])
const source=(id,label,url,kind,extra={})=>Object.freeze({id,label,url,kind,checked:'2027-01-01',rights:'link-only',...extra})
export const baptistSources=Object.freeze({
  josephus:source('josephus','Josephus · Jewish Antiquities 18.5.2 (§§116–119)','https://lexundria.com/j_aj/18.116-18.119/wst','ancient-text',{edition:'William Whiston, historical English translation (1737); section numbering §§116–119'}),
  unesco:source('unesco','UNESCO · Baptism Site Bethany Beyond the Jordan','https://whc.unesco.org/en/list/1446/','heritage'),
  unescoMap:source('unescoMap','UNESCO · inscribed property coordinates','https://whc.unesco.org/en/list/1446/maps/','coordinate',{rights:'Factual single property coordinate, rounded; no UNESCO maps or geometry reproduced'}),
  mukawir:source('mukawir','Madaba Regional Archaeological Museum · Mukawir, Győző Vörös','https://madabamuseum.org/en/sites/Mukawir','archaeology'),
  doa:source('doa','Jordan Department of Antiquities · Machaerus excavation context, SHAJ 13 pp.321–336','https://publication.doa.gov.jo/uploads/publications/208/SHAJ_2019_13_-321-336.pdf','archaeology'),
  vici:source('vici','Vici archaeological atlas · Machairous (place 7701)','https://vici.org/vici/7701/?lang=en','coordinate',{rights:'Metadata public-domain dedication; rounded coordinates only, no annotations or images'}),
  custodia:source('custodia','Custody of the Holy Land · Ain Karem, Saint John the Baptist','https://www.custodia.org/en/sanctuaries/ain-karem-saint-john-the-baptist/','later-tradition'),
  visitation:source('visitation','Custody of the Holy Land · Ain Karem, Visitation','https://www.custodia.org/en/sanctuaries/ain-karem-visitation/','later-tradition'),
  john1:source('john1','USCCB · John 1; notes on 1:28 and 1:42','https://bible.usccb.org/bible/john/1','institutional-commentary'),
  john3:source('john3','USCCB · John 3; notes on 3:23–24, 31–36','https://bible.usccb.org/bible/john/3','institutional-commentary'),
  luke3:source('luke3','USCCB · Luke 3; notes on regnal year and narrative placement','https://bible.usccb.org/bible/luke/3','institutional-commentary'),
  matt11:source('matt11','USCCB · Matthew 11; John’s messengers and Jesus’ testimony','https://bible.usccb.org/bible/matthew/11','institutional-commentary'),
  tipnr:source('tipnr','STEP Bible · TIPNR, identity John@Mat.3.1-Act','https://github.com/STEPBible/STEPBible-Data/tree/5de0a47f35f0fc13dfe1430d104e5db8a4285f9c','identity-index',{rights:'CC BY 4.0; existing source-led dictionary index, link only here'})
})
const cite=(id,locator)=>Object.freeze({id,locator})
const point=key=>Object.freeze(places[key].slice(0,2))
const place=(id,title,atlasKey,coordinate,status,description,limit,sourceRefs=[])=>Object.freeze({id,title,atlasKey,point:coordinate,status,description,limit,sourceRefs:Object.freeze(sourceRefs)})
export const baptistPlaces=Object.freeze({
  'jerusalem':place('jerusalem','Jerusalem (Temple context)','Jerusalem',point('Jerusalem'),'context','Luke situates Zechariah’s encounter within Temple service; John 1 describes emissaries sent from Jerusalem.','This city marker situates the narrative setting and the envoys, not a documented visit or childhood residence of John.',[]),
  'hill-country':place('hill-country','Judean hill country (traditional Ein Karem)','Judean hill country',point('Judean hill country'),'traditional-site','Luke leaves the town unnamed; the existing regional marker uses Ein Karem, the later tradition associated with John’s family and the Visitation.','A church and longstanding tradition do not identify a first-century house with certainty.',[cite('custodia','Christian tradition and shrine history'),cite('visitation','Christian tradition and historical shrine accounts')]),
  'wilderness':place('wilderness','Wilderness of Judea',null,null,'unlocated','Matthew describes John preaching in the wilderness; Luke refers to the Jordan region.','The texts do not specify a point, exact route or boundaries. No invented marker.',[]),
  'jordan':place('jordan','Jordan region / river','Jordan River',point('Jordan River'),'scriptural-region','The Synoptic Gospels place John’s activity in the Jordan region and describe Jesus’ baptism there.','Existing regional marker near the lower Jordan only; not an exact point of an event.',[]),
  'bethany-text':place('bethany-text','Bethany beyond Jordan / Bethabara (textual name)',null,null,'unlocated','John 1:28 names a place across the Jordan; bundled editions preserve different name forms.','The ancient place’s exact identification is uncertain. Do not conflate it with Bethany near Jerusalem or assign the traditional property as an established event site.',[cite('john1','Note on John 1:28')]),
  'al-maghtas':place('al-maghtas','Al-Maghtas (traditional baptism site)',null,Object.freeze([35.553,31.837]),'traditional-site','UNESCO inscribes the east-bank site because of its baptismal tradition and historical remains. The point represents the inscribed property, not the baptism itself.','Roman and Byzantine material and later worship demonstrate site history; they do not establish a precise first-century baptism point.',[cite('unesco','Description and criterion vi'),cite('unescoMap','Property 1446, E35°33′10″ N31°50′14″, rounded to 0.001°')]),
  'aenon':place('aenon','Aenon near Salim',null,null,'unlocated','John 3:23 names Aenon by Salim as a place where John was baptizing.','The proposed upper Jordan valley and Samaria identifications remain uncertain; neither is asserted as a point.',[cite('john3','Note on John 3:23')]),
  'machaerus':place('machaerus','Machaerus / Mukawir',null,Object.freeze([35.624,31.567]),'historical-site','Josephus places John’s imprisonment and death at Machaerus; the archaeological site of Mukawir stands east of the Dead Sea.','The Gospels do not name this place in their account of John’s death. Archaeology identifies the site, not the precise rooms, date, circumstances or path John traveled.',[cite('josephus','Antiquities 18.119'),cite('mukawir','Site and excavation report'),cite('doa','Excavation-context paper pp.321–336'),cite('vici','Record 7701; factual coordinates rounded to 0.001°')]),
  'galilee':place('galilee','Galilee, Herod Antipas’ region',null,null,'context','The Gospels associate Herod Antipas with Galilee; Jesus’ Galilean proclamation follows John’s imprisonment in Matthew and Mark.','This is a regional political and narrative context, not a documented site of John’s arrest or residence.',[cite('luke3','Luke 3:1; Herod tetrarch of Galilee'),cite('josephus','Antiquities 18.116–119: John and Herod')])
})
// Ranges default to exact native references shared across the five bundled
// editions. An explicit Catholic/modern pair handles the Mark 9 offset.
const range=(startId,endId=startId,category='narrative',catholicRange=null)=>Object.freeze({startId,endId,category,
  ...(catholicRange?{editionRanges:Object.freeze(Object.fromEntries(editions.map(e=>[e,Object.freeze(catholicEditions.has(e)?{startId:catholicRange[0],endId:catholicRange[1]}:{startId,endId})])))}:{})})
const context=(a,b=a)=>range(a,b,'contextual-allusion')
const event=(id,title,phase,period,summary,limit,placeIds,passages,sourceRefs=[])=>Object.freeze({id,title,phase,period,summary,limit,placeIds:Object.freeze(placeIds),passages:Object.freeze(passages),sourceRefs:Object.freeze(sourceRefs)})
// Phase order is a reading outline, not a reconstructed itinerary or a date
// harmonization. Individual passages preserve reported narrative order.
export const baptistEvents=Object.freeze([
  event('annunciation-family','Announcement to Zechariah','birth','Herod’s reign in Luke','Luke places Zechariah in Temple service and introduces the family, promised child and role.','The town of the family in this account is not named; no journey itinerary or birth year is established.',['jerusalem','hill-country'],[range('Luke.1.5','Luke.1.25'),context('Luke.1.36','Luke.1.38')]),
  event('visitation','Visitation and the unborn child','birth','During Elizabeth’s pregnancy in Luke','Luke describes Mary’s encounter with Elizabeth and the movement of the unborn child. The larger episode includes their praise.','The city is unnamed. Location marker represents a later tradition, not an independently identified first-century home.',['hill-country'],[range('Luke.1.39','Luke.1.45'),context('Luke.1.46','Luke.1.56')],[cite('visitation','History of the shrine and tradition')]),
  event('birth-name','Birth, naming and prophecy','birth','Following the birth in Luke','Luke gives John’s birth, naming, Zechariah’s prophecy and a brief note on his childhood and wilderness years.','No exact birthday, childhood site or journey can be derived.',['hill-country','wilderness'],[range('Luke.1.57','Luke.1.80')],[cite('custodia','Shrine history and later birthplace tradition')]),
  event('precursor-texts','Earlier prophetic texts','context','Earlier written traditions; not events in John’s lifetime','The Gospel authors associate earlier prophetic texts with John’s role.','The earlier texts do not name John the Baptist. These are Gospel allusions, not independent first-century records or map locations.',[],[context('Isa.40.3','Isa.40.5'),context('Mal.3.1'),context('Mal.4.5','Mal.4.6')]),
  event('wilderness-ministry','Preaching and baptism in the wilderness','public','Luke’s fifteenth year of Tiberius; AD 27–29 depending on reckoning','Matthew, Mark and Luke introduce John’s public activity, message, baptisms and witness to one coming after him.','Luke’s regnal-year calculation is conventional, not an exact date for every event; no reconstructed route.',['wilderness','jordan'],[range('Matt.3.1','Matt.3.12'),range('Mark.1.1','Mark.1.8'),range('Luke.3.1','Luke.3.18')],[cite('luke3','Notes on Luke 3:1–2')]),
  event('baptism-jesus','Baptism of Jesus','public','During John’s ministry; no exact date','The Synoptic narratives describe Jesus’ baptism; John 1 records the Baptist’s testimony rather than recounting the same scene in the same form.','The river is named but the exact location is not established. Al-Maghtas is a traditional heritage site, not definitive proof.',['jordan','bethany-text','al-maghtas'],[range('Matt.3.13','Matt.3.17'),range('Mark.1.9','Mark.1.11'),range('Luke.3.21','Luke.3.22'),range('John.1.29','John.1.34')],[cite('unesco','Heritage site and tradition'),cite('john1','Textual place and witness')]),
  event('witness-bethany','Witness and questioning beyond Jordan','public','John 1 narrative before later Galilean scenes','The Fourth Gospel introduces John as a witness and describes the delegation from Jerusalem, his answer and the narrative of his disciples.','Do not treat Bethabara and Bethany beyond Jordan as a proved same-site archaeological identification. No place for every conversation is known.',['jerusalem','bethany-text','al-maghtas'],[range('John.1.6','John.1.8'),range('John.1.15'),range('John.1.19','John.1.28'),range('John.1.35','John.1.40'),context('John.1.41')],[cite('john1','Notes on 1:28 and 1:34')]),
  event('aenon-witness','Aenon near Salim and later witness','public','John 3:24 explicitly before imprisonment','John describes John’s activity at Aenon, his disciples’ question, his reply, and a later mention of the comparison of baptisms.','Aenon is unlocated. John 3:31–36 has disputed speaker attribution; it is listed separately as context, not asserted as John’s speech. The wider chronology is not fully harmonized.',['aenon','bethany-text'],[context('John.3.22'),range('John.3.23','John.3.30'),context('John.3.31','John.3.36'),range('John.4.1','John.4.3')],[cite('john3','Notes on John 3:23–24, 31–36')]),
  event('fasting','Question about fasting','public','Relative setting varies by Gospel','John’s disciples and their practice form the occasion of questions in the three Synoptic accounts.','These accounts do not name a site where John himself was present.',[],[range('Matt.9.14','Matt.9.17'),range('Mark.2.18','Mark.2.22'),range('Luke.5.33','Luke.5.39')]),
  event('prison','Imprisonment under Herod Antipas','imprisonment','Before later public ministry in Matthew and Mark; Luke arranges arrest before baptism narrative','The Synoptic accounts mention the arrest, and Matthew and Mark connect it to Jesus’ subsequent Galilean proclamation. Josephus identifies Machaerus and a different explanatory emphasis for Herod’s action.','Machaerus is named by Josephus, not the Gospels. No arrest location, journey, or exact date is supplied. Narrative order differs, so no single harmonized itinerary is implied.',['machaerus','galilee'],[range('Matt.4.12'),context('Matt.4.13','Matt.4.17'),range('Mark.1.14','Mark.1.15'),range('Luke.3.19','Luke.3.20')],[cite('josephus','Antiquities 18.116–119'),cite('luke3','Note on arrangement of John’s arrest')]),
  event('messengers','John’s messengers and Jesus’ testimony','imprisonment','While imprisoned in Matthew','John’s messengers ask Jesus a question; the Gospel narratives go on to record Jesus’ testimony concerning John.','The speech setting and John’s prison are distinct. The texts do not give a route taken by his messengers.',['machaerus'],[range('Matt.11.2','Matt.11.19'),range('Luke.7.18','Luke.7.35')],[cite('matt11','Matthew 11 passage and notes'),cite('josephus','Antiquities 18.119 for prison site only')]),
  event('death','Herod’s response and the death of John','imprisonment','Retrospective narrative in Matthew and Mark; no established exact date','Matthew and Mark recount Herod’s response to reports about Jesus and retrospectively describe John’s death and his disciples’ subsequent action. Luke briefly reports the question. Josephus independently describes John’s death.','The explanations and narrative details are not identical. Archaeological evidence identifies Machaerus but cannot establish the precise event location or circumstances. No invented journey.',['machaerus','galilee'],[range('Matt.14.1','Matt.14.12'),range('Mark.6.14','Mark.6.29'),range('Luke.9.7','Luke.9.9')],[cite('josephus','Antiquities 18.116–119'),cite('mukawir','Archaeological site description')]),
  event('identity-question','Reports that Jesus is John','recollections','Gospel ministry context','The disciples report views about Jesus’ identity in which John is named as one of the proposed identities.','These are reported views, not a claim John had returned, nor evidence of a site where John was present.',[],[range('Matt.16.13','Matt.16.16'),range('Mark.8.27','Mark.8.30'),range('Luke.9.18','Luke.9.20')]),
  event('elijah-allusion','Elijah and John','recollections','After the Transfiguration in Matthew and Mark','Matthew explicitly identifies John in the disciples’ understanding of the Elijah discussion. Mark’s parallel refers to Elijah without naming John.','The Mark parallel is contextual/allusion, not a direct name reference. The site of the Transfiguration is not assigned here.',[],[context('Matt.17.10','Matt.17.12'),range('Matt.17.13'),range('Mark.9.11','Mark.9.13','contextual-allusion',['Mark.9.10','Mark.9.12'])]),
  event('other-teachings','John in other Gospel sayings','recollections','Different Gospel settings; no common exact date','Jesus cites John in a saying about the Law and prophets, in discussion of prayer practice, and in the Fourth Gospel’s discourse on witness.','These passages concern John’s role or disciples; no new event location for John is asserted.',[],[range('Luke.11.1'),range('Luke.16.16'),range('John.5.31','John.5.36')]),
  event('authority','Question about John’s baptism','recollections','Temple controversy in the narrative','Matthew, Mark and Luke recall John’s baptism in a question concerning authority; Matthew extends the exchange to its response to John.','Jerusalem is the conversation setting, not proof John was present there.',['jerusalem'],[range('Matt.21.23','Matt.21.32'),range('Mark.11.27','Mark.11.33'),range('Luke.20.1','Luke.20.8')]),
  event('return-beyond-jordan','Remembrance beyond Jordan','recollections','Later scene in John 10','Jesus returns to a place associated with John’s earlier baptizing; speakers recall his witness.','The source does not establish the exact point. The name reference divides across two verses in Catholic editions.',['jordan','bethany-text','al-maghtas'],[range('John.10.40','John.10.42')],[cite('john1','Earlier uncertain location in John 1:28')]),
  event('acts-memory','John’s baptism remembered in Acts','later-witness','After Jesus’ ministry in the narrative of Acts','Acts recalls John’s baptism and witness in apostolic speeches and selection of a witness.','These passages are later narrative recollections, not new locations or movements of John himself.',[],[range('Acts.1.4','Acts.1.5'),range('Acts.1.21','Acts.1.22'),range('Acts.10.34','Acts.10.38'),range('Acts.11.15','Acts.11.17'),range('Acts.13.23','Acts.13.25')]),
  event('acts-disciples','Knowledge of John’s baptism in Acts','later-witness','Later encounters in Acts','Acts describes Apollos’ knowledge of John’s baptism and the encounter with disciples who report that baptism.','The locations belong to the later encounters. Do not map them as places John traveled or taught.',[],[range('Acts.18.24','Acts.18.28'),range('Acts.19.1','Acts.19.7')])
])
// Exact reviewed name occurrences in the current five bundled editions.
// Differences are explicit; do not substitute a different edition’s verse.
const baseNames='Matt.3.1 Matt.3.4 Matt.3.13 Matt.3.14 Matt.4.12 Matt.9.14 Matt.11.2 Matt.11.4 Matt.11.7 Matt.11.11 Matt.11.12 Matt.11.13 Matt.11.18 Matt.14.2 Matt.14.3 Matt.14.4 Matt.14.8 Matt.14.10 Matt.16.14 Matt.17.13 Matt.21.25 Matt.21.26 Matt.21.32 Mark.1.4 Mark.1.6 Mark.1.9 Mark.1.14 Mark.2.18 Mark.6.14 Mark.6.16 Mark.6.17 Mark.6.18 Mark.6.20 Mark.6.24 Mark.6.25 Mark.8.28 Mark.11.30 Mark.11.32 Luke.1.13 Luke.1.60 Luke.1.63 Luke.3.2 Luke.3.15 Luke.3.16 Luke.3.20 Luke.5.33 Luke.7.18 Luke.7.19 Luke.7.20 Luke.7.22 Luke.7.24 Luke.7.28 Luke.7.29 Luke.7.33 Luke.9.7 Luke.9.9 Luke.9.19 Luke.11.1 Luke.16.16 Luke.20.4 Luke.20.6 John.1.6 John.1.15 John.1.19 John.1.26 John.1.28 John.1.29 John.1.32 John.1.35 John.1.40 John.3.23 John.3.24 John.3.25 John.3.26 John.3.27 John.4.1 John.5.33 John.5.36 John.10.40 John.10.41 Acts.1.5 Acts.1.22 Acts.10.37 Acts.11.16 Acts.13.24 Acts.13.25 Acts.18.25 Acts.19.3 Acts.19.4'.split(' ')
const catholicNames=baseNames.map(r=>r==='Luke.9.7'?'Luke.9.8':r).concat('John.10.42')
const webNames=baseNames.filter(r=>r!=='John.1.29').concat('Mark.6.27')
export const baptistNamedRefs=Object.freeze({drc:Object.freeze(catholicNames),vul:Object.freeze([...catholicNames]),cpdv:Object.freeze([...catholicNames]),kjv:Object.freeze(baseNames),web:Object.freeze(webNames)})
// Reviewed other Johns in the actual corpus: antecedent Maccabean persons,
// apostolic John, John Mark, priestly John, Peter's father, Revelation's John.
const otherReferences='1Macc.2.1 1Macc.2.2 1Macc.8.17 1Macc.9.36 1Macc.9.38 1Macc.13.54 1Macc.16.1 1Macc.16.2 1Macc.16.9 1Macc.16.19 1Macc.16.21 1Macc.16.23 2Macc.4.11 2Macc.11.17 Matt.4.21 Matt.10.2 Matt.10.3 Matt.17.1 Mark.1.19 Mark.1.29 Mark.3.17 Mark.5.37 Mark.9.1 Mark.9.2 Mark.9.37 Mark.9.38 Mark.10.35 Mark.10.41 Mark.13.3 Mark.14.33 Luke.5.10 Luke.6.14 Luke.8.51 Luke.9.28 Luke.9.49 Luke.9.54 Luke.22.8 John.21.15 John.21.16 John.21.17 Acts.1.13 Acts.3.1 Acts.3.3 Acts.3.4 Acts.3.11 Acts.4.6 Acts.4.7 Acts.4.13 Acts.4.19 Acts.8.14 Acts.12.2 Acts.12.12 Acts.12.25 Acts.13.5 Acts.13.13 Acts.15.37 Gal.2.9 Rev.1.1 Rev.1.4 Rev.1.9 Rev.21.2 Rev.22.8'.split(' ')
export const baptistExcludedNameRefs=Object.freeze(otherReferences)
const lexicalName=/\b(?:John|[IJ]oh?ann(?:es|is|i|em|e))\b/i
const validDb=db=>db&&typeof db.get==='function'&&Array.isArray(db.rows)
export function baptistVerses(db,edition,eventId=null){
  if(!validDb(db)||!Object.hasOwn(versions,edition))return []
  const named=new Set(baptistNamedRefs[edition]),out=[]
  for(const item of baptistEvents){
    if(eventId!==null&&eventId!==item.id)continue
    for(const p of item.passages){
      const {startId,endId}=p.editionRanges?.[edition]||p
      const a=db.get(startId),b=db.get(endId)
      if(!a||!b||a.ci!==b.ci||a.i>b.i||b.i-a.i>30)continue
      for(let i=a.i;i<=b.i;i++){
        const row=db.rows[i]
        if(typeof row?.[edition]!=='string'||!row[edition])continue
        out.push({verseId:row.id,label:row.ref,category:named.has(row.id)&&lexicalName.test(row[edition])?'named':p.category,eventId:item.id,placeIds:item.placeIds})
      }
    }
  }
  return out
}
export function baptistCoverage(db){
  if(!validDb(db))return null
  return Object.fromEntries(editions.map(edition=>{
    const all=db.rows.filter(r=>lexicalName.test(r[edition]||'')).map(r=>r.id)
    const named=new Set(baptistNamedRefs[edition]),other=new Set(otherReferences)
    const linked=baptistVerses(db,edition), linkedIds=new Set(linked.filter(r=>r.category==='named').map(r=>r.verseId))
    return [edition,{nameCandidates:all.length,named:all.filter(r=>named.has(r)).length,other:all.filter(r=>other.has(r)).length,
      unresolved:all.filter(r=>!named.has(r)&&!other.has(r)),missingNamed:[...named].filter(r=>!all.includes(r)||!linkedIds.has(r)),
      uniquePassageVerses:new Set(linked.map(r=>r.verseId)).size,records:linked.length}]
  }))
}
export const baptistDictionaryIdentity='person-step-d069d5144b4de0fe7fcb0dd1'

// Separate non-Biblical evidence cards. Historical writing, site evidence and
// later religious tradition are not collapsed into one confidence label.
export const baptistExternalEvidence=Object.freeze([
  Object.freeze({id:'josephus-john',title:'Josephus on John the Baptist',kind:'ancient-literary-testimony',period:'Jewish Antiquities, late first century AD',placeIds:Object.freeze(['machaerus']),eventIds:Object.freeze(['wilderness-ministry','prison','death']),
    summary:'Josephus describes John as a respected teacher of virtue and baptism. He explains washing in relation to moral conduct, reports Herod’s concern about John’s influence over crowds, and locates the imprisonment and death at Machaerus. He also records a popular explanation of Herod’s later defeat.',
    limit:'This is a later ancient literary report, not an eyewitness deposition or independent proof of every Gospel detail. It does not report Jesus’ baptism or establish John’s exact date of death; the explanations for Herod’s action differ across accounts.',
    sourceRefs:Object.freeze([cite('josephus','Antiquities 18.5.2, §§116–119')])}),
  Object.freeze({id:'machaerus-archaeology',title:'Machaerus archaeological site',kind:'material-site-context',period:'Ancient site; modern excavations',placeIds:Object.freeze(['machaerus']),eventIds:Object.freeze(['prison','death']),
    summary:'The archaeology and museum record identify the fortified settlement of Machaerus at modern Mukawir. The textual association with John comes from Josephus.',
    limit:'Excavation of the site does not locate John’s individual cell or reconstruct his movements, the precise event, or the reason for his death.',
    sourceRefs:Object.freeze([cite('mukawir','Site and excavation history'),cite('doa','SHAJ 13 pp.321–336'),cite('josephus','18.119')])}),
  Object.freeze({id:'baptism-heritage',title:'Al-Maghtas baptismal heritage',kind:'material-and-later-tradition',period:'Roman and Byzantine remains; modern heritage designation',placeIds:Object.freeze(['al-maghtas','jordan','bethany-text']),eventIds:Object.freeze(['baptism-jesus','witness-bethany','return-beyond-jordan']),
    summary:'UNESCO records later religious architecture, baptismal installations and an enduring Christian association with the Jordan baptismal tradition.',
    limit:'Heritage recognition identifies a historical property and continuing tradition, not the exact spot of a first-century event or a settled identification of the ancient place name.',
    sourceRefs:Object.freeze([cite('unesco','Description and criterion vi'),cite('unescoMap','Inscribed property 1446 coordinates'),cite('john1','Note on 1:28')])}),
  Object.freeze({id:'ein-karem-tradition',title:'Ein Karem family-site tradition',kind:'later-tradition',period:'Later Christian commemorative tradition',placeIds:Object.freeze(['hill-country']),eventIds:Object.freeze(['annunciation-family','visitation','birth-name']),
    summary:'The Custody of the Holy Land documents longstanding commemorative shrines connected in Christian tradition to the Visitation and John’s birth.',
    limit:'Luke leaves the town unnamed. Later shrines and devotional accounts are not proof of the location of a first-century family dwelling.',
    sourceRefs:Object.freeze([cite('custodia','Shrine history and Christian tradition'),cite('visitation','Historical tradition and shrine')])})
])
