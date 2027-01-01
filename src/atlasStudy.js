// Modern regional centers are display anchors, not reconstructed ancient
// boundaries, crossing sites, or mountain identifications. No route is asserted.
export const exodusPlaces={
  'Nile Delta':[31.15,30.85,'Modern Nile Delta, shown as regional context for the setting in Egypt. The marker does not identify a departure site or settlement.','Exod.12.46'],
  'Sinai Peninsula':[33.8,29.5,'Modern geographic peninsula. Exodus names the wilderness of Sinai; the identification of Mount Sinai and the itinerary are debated. The regional marker is not a mountain site.','Exod.19.1'],
  'Canaan region':[35.2,31.55,'Regional geographic context for the promised land. This display anchor does not identify the boundaries of ancient Canaan.','Exod.3.8']
}
export const exodusLayer=['Exodus',['Nile Delta','Sinai Peninsula','Canaan region'],'Exodus 12–19 · Modern regional context only. The narrative does not establish a precise crossing site, itinerary or mountain location. No reconstructed route is drawn.']

export const exodusChapters=[
  {chapter:12,label:'Passover',title:'Passover in Egypt',verse:'Exod.12.46',place:'Nile Delta',
    note:'The Passover instructions accompany Israel’s departure from Egypt. The regional marker supplies modern geographic orientation, not a departure point.',
    uncertainty:'The exact location of the departure is not established by this map.',
    source:'https://bible.usccb.org/bible/exodus/12',
    related:[['Exod.12.46','Passover instructions'],['John.19.36','John recalls the unbroken bones']]},
  {chapter:14,label:'Crossing',title:'Crossing the sea',verse:'Exod.14.21',place:null,
    note:'Israel crosses the sea in the Exodus narrative. The text does not establish coordinates for the crossing. The map shows surrounding modern regions without locating the event.',
    uncertainty:'The crossing site and route are debated. No event marker or route is drawn.',
    source:'https://bible.usccb.org/bible/exodus/14',
    related:[['Exod.14.21','The crossing narrative'],['Exod.19.1','Arrival in the wilderness of Sinai']]},
  {chapter:19,label:'Sinai',title:'Covenant at Sinai',verse:'Exod.19.1',place:'Sinai Peninsula',
    note:'Israel enters the wilderness of Sinai and is called into covenant with God. Study the passage in its chapter context.',
    uncertainty:'The exact mountain location is debated. Treat the marker as a modern geographic region, not a confirmed site.',
    source:'https://bible.usccb.org/bible/exodus/19',
    related:[['Exod.19.5','The call into covenant'],['Exod.12.46','Return to the Passover narrative']]}
]
