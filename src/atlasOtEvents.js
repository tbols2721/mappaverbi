// Original, concise study contexts. These are event readings, not battle plans,
// reconstructed journeys, ancient boundaries, or claims of archaeological proof.
const checked='2027-01-01'
const source=(label,url,kind)=>({label,url,kind,checked})
const bible=(label,path)=>source('USCCB · '+label,'https://bible.usccb.org/bible/'+path,'scripture')
const maps=source('UNESCO · Biblical Tels, geographic data','https://whc.unesco.org/en/list/1108/maps/','geography')
const megiddo=source('UNESCO · Biblical Tels of Megiddo, Hazor and Beer Sheba','https://whc.unesco.org/en/list/1108/','archaeology')
const azekah=source('Levantine Ceramics Project · Tel Azekah','https://www.levantineceramics.org/sites/1239-tel-azekah','geography')
const samaria=source('UNESCO · Sebastia, archaeological site','https://whc.unesco.org/en/list/1809/','archaeology')
const samariaMap=source('UNESCO · Sebastia, geographic data','https://whc.unesco.org/en/list/1809/maps/','geography')
const lachish=source('Levantine Ceramics Project · Lachish','https://www.levantineceramics.org/sites/1523-lachish','geography')

// Coordinates are rounded display anchors for publicly documented archaeological
// sites; format: longitude, latitude. They are not event positions or boundaries.
export const otEventPlaces={
  'Tel Megiddo':[35.184,32.585,'Ancient settlement in the Jezreel Valley. The site is a geographic reference for the Song of Deborah, not a battlefield coordinate.','Judg.5.19'],
  'Tel Azekah':[34.936,31.700,'Ancient site beside the Shephelah and Elah Valley. This is regional context, not the location of a duel.','1Sam.17.2'],
  'Samaria / Sebastia':[35.189,32.276,'Archaeological site widely identified with ancient Samaria; the marker represents the city, not an event perimeter.','2Kgs.17.6'],
  'Tel Lachish':[34.849,31.566,'Archaeological mound identified with ancient Lachish; the marker represents the city, not a battle position.','2Kgs.18.14'],
}

export const otEventGroups=[
  {id:'beginnings',label:'Patriarchs and Exodus'},
  {id:'judges',label:'Joshua and Judges'},
  {id:'monarchy',label:'Early monarchy'},
  {id:'empires',label:'Empires and exile'},
  {id:'maccabees',label:'Maccabean period'},
]
const at=(place,kind,note)=>({place,kind,note})
const catholic=(verse)=>({drc:verse,vul:verse,cpdv:verse,kjv:null,web:null})
const all=(verse)=>({drc:verse,vul:verse,cpdv:verse,kjv:verse,web:verse})
const event=(id,group,period,title,verse,evidence,anchors,summary,uncertainty,sources,catholicOnly=false)=>({
  id,group,period,title,verse,evidence,anchors,summary,uncertainty,sources,
  editions:catholicOnly?catholic(verse):all(verse),
})
export const otEvents=[
  event('abram-canaan','beginnings','Patriarchal narrative; date not established','Abram enters Canaan','Gen.12.5','biblical-narrative',[
    at('Canaan region','region','Regional anchor only, not an ancient boundary.')],
    'Genesis describes Abram entering Canaan with his household after receiving a divine promise.',
    'The text does not establish a dated itinerary or independently confirmed historical journey.',
    [bible('Genesis 12','genesis/12')]),
  event('passover-egypt','beginnings','Exodus narrative; date debated','Passover in Egypt','Exod.12.46','biblical-narrative',[
    at('Nile Delta','context','Modern regional orientation, not a departure site.')],
    'Exodus presents Passover as remembrance of deliverance from Egypt and gives instructions for its observance.',
    'The precise location of the first Passover or departure is not established.',
    [bible('Exodus 12','exodus/12'),bible('Introduction to Exodus','exodus/0')]),
  event('sea-crossing','beginnings','Exodus narrative; date debated','Crossing the sea','Exod.14.21','biblical-narrative',[
    at('Nile Delta','context','Egyptian regional context.'),at('Sinai Peninsula','context','Modern geographical context to the east.')],
    'The Exodus account describes deliverance through the sea.',
    'The site of the crossing and route are disputed. Neither marker identifies the event; no crossing pin or route is supplied.',
    [bible('Exodus 14','exodus/14')]),
  event('sinai-covenant','beginnings','Exodus narrative; date debated','Covenant at Sinai','Exod.19.5','biblical-narrative',[
    at('Sinai Peninsula','region','Modern peninsula; not a confirmed mountain site.')],
    'Exodus locates the covenant narrative in the wilderness of Sinai.',
    'The identification of Mount Sinai and the itinerary are debated; the regional marker does not settle either.',
    [bible('Exodus 19','exodus/19'),bible('Introduction to Exodus','exodus/0')]),
  event('jordan-crossing','judges','Joshua narrative; date debated','Crossing the Jordan','Josh.3.17','biblical-narrative',[
    at('Plains of Moab','region','East of the lower Jordan.'),at('Jericho','context','Named town opposite the crossing.')],
    'Joshua places the crossing of the Jordan opposite Jericho.',
    'The modern contextual anchors do not locate the crossing or independently verify the event.',
    [bible('Joshua 3','joshua/3'),bible('Introduction to Joshua','joshua/0')]),
  event('jericho','judges','Joshua narrative; date and historicity debated','Jericho in Joshua','Josh.6.20','biblical-narrative',[
    at('Jericho','context','Modern town near the ancient Tell es-Sultan.')],
    'Joshua recounts the fall of Jericho. The ancient settlement nearby has a long archaeological record.',
    'The occupation and destruction history does not by itself verify the specific biblical conquest. The marker is geographic context only.',
    [bible('Joshua 6','joshua/6'),bible('Introduction to Joshua','joshua/0'),source('UNESCO · Ancient Jericho / Tell es-Sultan','https://whc.unesco.org/en/list/1687/','archaeology')]),
  event('deborah-barak','judges','Period of the Judges; date not established','Deborah and Barak','Judg.5.19','biblical-narrative',[
    at('Tel Megiddo','context','Named geographic reference near the Jezreel Valley.')],
    'The Song of Deborah remembers a conflict near Taanach and the waters of Megiddo.',
    'The ancient settlement is documented, but does not establish the date or exact location of the biblical conflict.',
    [bible('Judges 5','judges/5'),megiddo,maps]),
  event('david-goliath','monarchy','Early monarchy narrative; precise date unknown','David and Goliath','1Sam.17.2','biblical-narrative',[
    at('Tel Azekah','context','Ancient site near the valley named in the narrative.')],
    'First Samuel places the encounter between David and Goliath in the Elah Valley setting.',
    'The archaeological site at Azekah identifies a regional setting, not an independently verified duel or its exact location.',
    [bible('1 Samuel 17','1samuel/17'),azekah]),
  event('david-jerusalem','monarchy','Early monarchy narrative; traditionally 10th century BCE','Jerusalem becomes David’s city','2Sam.5.9','biblical-narrative',[
    at('Jerusalem','site','The city location, not the location of individual actions.')],
    'Second Samuel portrays David establishing his royal seat in Jerusalem.',
    'The city is identifiable; its extent and particular events under David remain debated. The marker is not proof of the capture narrative.',
    [bible('2 Samuel 5','2samuel/5')]),
  event('samaria-fall','empires','Around 722 BCE; campaign sequence disputed','Fall of Samaria','2Kgs.17.6','external-record',[
    at('Samaria / Sebastia','site','Ancient city identified with the archaeological site.'),at('Nineveh','context','Assyrian imperial context; not a deportation endpoint.')],
    'Kings records the fall of Samaria and deportation. Sargon II’s royal inscriptions independently claim the conquest of Samaria.',
    'The sequence and attribution of campaigns are debated, and royal inscriptions are not impartial accounts. No deportation route is claimed.',
    [bible('2 Kings 17','2kings/17'),samaria,samariaMap,source('RINAP · Sargon II royal inscription Q006482','https://oracc.museum.upenn.edu/rinap/rinap2/Q006482/html','external-record'),source('Assyrian Empire Builders · Israel','https://build-oracc.museum.upenn.edu/saao/aebp/Essentials/Countries/Israel/index.html','historical-study')]),
  event('lachish-701','empires','701 BCE','Assyrian capture of Lachish','2Kgs.18.14','external-record',[
    at('Tel Lachish','site','Archaeological site identified with the ancient city.'),at('Nineveh','context','Location of the Assyrian palace relief, not the event.')],
    'Kings places Sennacherib at Lachish. Archaeology and the Assyrian relief inscription independently support the capture of the city.',
    'The palace relief presents a royal account of victory. The city marker does not reconstruct the conflict or verify every detail.',
    [bible('2 Kings 18','2kings/18'),lachish,source('RINAP · Lachish relief inscription Q003540','https://oracc.museum.upenn.edu/rinap/rinap3/Q003540/','external-record'),source('Israel Nature and Parks Authority · Tel Lachish historical site','https://en.parks.org.il/article/now-open-tel-lachish-visitor-center-exhibition/','archaeology')]),
  event('jerusalem-597','empires','597 BCE','First Babylonian capture of Jerusalem','2Kgs.24.12','external-record',[
    at('Jerusalem','site','The city named in the account.'),at('Babylon','context','Babylonian royal centre, not a mapped deportation route.')],
    'Kings describes Jehoiachin’s surrender. The Jerusalem Chronicle (ABC 5) independently records the Babylonian capture of Judah’s city and replacement of its king.',
    'The chronicle is a separate ancient witness to the earlier capture, not the later destruction. No route of exile is established.',
    [bible('2 Kings 24','2kings/24'),source('Livius · ABC 5, Jerusalem Chronicle (ancient text in translation)','https://www.livius.org/sources/content/mesopotamian-chronicles-content/ABC-5-jerusalem-chronicle','external-record')]),
  event('jerusalem-586','empires','587/586 BCE','Babylonian destruction of Jerusalem','2Kgs.25.9','material-context',[
    at('Jerusalem','site','City where destruction is recorded.'),at('Babylon','context','Capital of the empire; not every place of exile.')],
    'Kings narrates the destruction of Jerusalem and its Temple. Archaeological study of a burned elite building in Jerusalem supports the historical destruction of the city.',
    'Evidence from one excavated building does not prove every detail of the biblical text or identify the Temple’s footprint. The 597 BCE chronicle is not a record of this later event.',
    [bible('2 Kings 25','2kings/25'),source('Shalom et al. · Destruction by fire (2023), research record and DOI','https://cris.huji.ac.il/en/publications/destruction-by-fire-reconstructing-the-evidence-of-the-586-bce-ba/','archaeology')]),
  event('return-under-cyrus','empires','Persian period, after 539 BCE','Return under Cyrus','Ezra.1.3','biblical-narrative',[
    at('Babylon','context','Setting for the Persian conquest.'),at('Jerusalem','site','City named in Ezra’s return and rebuilding account.')],
    'Ezra describes permission to return and rebuild the Jerusalem Temple. The Cyrus Cylinder independently documents Persian royal policy in the setting of the conquest of Babylon.',
    'The cylinder does not name Jerusalem or the Jews and does not independently verify the decree in Ezra. No journey is reconstructed.',
    [bible('Ezra 1','ezra/1'),source('Smithsonian · The Cyrus Cylinder and Ancient Persia','https://asia-archive.si.edu/exhibition/the-cyrus-cylinder-and-ancient-persia-a-new-beginning/','material-context'),source('Livius · Cyrus Cylinder (ancient text in translation)','https://www.livius.org/sources/content/cyrus-cylinder','external-record')]),
  event('temple-rededication','maccabees','164 BCE','Rededication of the Temple','1Macc.4.52','biblical-narrative',[
    at('Jerusalem','site','City of the sanctuary; not a reconstructed Temple footprint.')],
    'First Maccabees records the rededication of the Jerusalem sanctuary, commemorated in the Jewish festival of Hanukkah.',
    'The reading establishes the account’s setting and festival tradition. It does not establish the sanctuary’s precise historical footprint.',
    [bible('1 Maccabees 4','1maccabees/4'),bible('Introduction to 1 Maccabees','1maccabees/0'),bible('2 Maccabees 10','2maccabees/10')],true),
  event('jamnia-conflict','maccabees','163 BCE (chapter chronology)','Conflict near Jamnia','1Macc.5.58','biblical-narrative',[
    at('Jamnia','context','Named town in the account; no exact battle location.')],
    'First Maccabees describes an unsuccessful encounter involving Joseph and Azariah near Jamnia.',
    'The town is a geographic reference for this literary account, not an independently verified battlefield or route.',
    [bible('1 Maccabees 5','1maccabees/5')],true),
  event('maccabean-diplomacy','maccabees','Second century BCE · Roman Republic','Maccabean embassies and Roman alliance','1Macc.8.17','biblical-narrative',[
    at('Rome','context','City named as the embassy destination. The marker is general city context, not the meeting place or an envoy’s location.'),
    at('Jerusalem','context','City named as the destination of the written reply in 8:22 and the assembly in 14:19. The marker does not identify an ancient building.')],
    'First Maccabees names Eupolemus and Jason as Judas’s envoys to Rome (8:17–22). Later correspondence names Numenius and Antipater and discusses renewing ties with Rome and Sparta (12:1–23; 14:16–24). This is the setting of the Roman Republic, before imperial rule.',
    'The narrative transmits accounts of diplomacy and copies of correspondence; these sources do not independently establish the survival of the original tablets, exact meeting place, or travel route. The two city markers are general orientation only. Sparta is named in the text but not mapped in this study.',
    [bible('1 Maccabees 8, embassy and treaty','1maccabees/8'),bible('1 Maccabees 12, correspondence','1maccabees/12'),bible('1 Maccabees 14, renewed alliance','1maccabees/14'),source('UNESCO · Historic Centre of Rome, Republican city context','https://whc.unesco.org/en/list/91/','geography'),source('UNESCO · Old City of Jerusalem, geographic orientation','https://whc.unesco.org/en/list/148/','geography')],true),
]

export const otEventEvidenceLabels={
  'biblical-narrative':'Biblical narrative',
  'external-record':'Independent ancient record',
  'material-context':'Archaeological evidence',
}
export function referenceForOtEvent(event,edition){
  return Object.hasOwn(event.editions,edition)?event.editions[edition]:null
}

// Explicit dictionary-to-atlas relation; no name matching, person coordinates,
// or fallback to a different Scripture edition.
const diplomaticAtlasPlaces=Object.freeze({
  'person-dc-eupolemus-envoy':'Rome',
  'person-dc-jason-eleazar-envoy':'Rome',
  'person-dc-numenius-antiochus-envoy':'Rome',
  'person-dc-antipater-jason-envoy':'Rome',
  'place-step-df3c546e2b748c610f4f92a3':'Rome',
  'place-step-dd9d8721dd5f0fafd19c3ef6':'Jerusalem'
})
export function maccabeanAtlasTarget(entry){
  if(!entry||!Object.hasOwn(diplomaticAtlasPlaces,entry.id)||!['drc','vul','cpdv'].includes(entry.edition))return null
  return {layer:'ot-events',otEvent:'maccabean-diplomacy',studyEdition:entry.edition,place:diplomaticAtlasPlaces[entry.id]}
}
