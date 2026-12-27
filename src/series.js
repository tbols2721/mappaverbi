import {units as law} from './readingUnits.js'
import {units as kings} from './readingKings.js'
import {units as prophets} from './readingProphets.js'

// Close readings of recurring lists. The chapter supplies the order of the names.
// Only the specified ranges use a shared explanation of the repeated formula.
const tribes=['Judah','Issachar','Zebulun','Reuben','Simeon','Gad','Ephraim','Manasseh','Benjamin','Dan','Asher','Naphtali']
const chiefs=['Nahasson','Nathanael','Eliab','Elisur','Salamiel','Eliasaph','Elisama','Gamaliel','Abidan','Ahiezer','Phegiel','Ahira']
const gifts=[
 ['The leader acts on behalf of his whole tribe. Giving each tribe its own day makes each community visible, even though the gifts are equal.','Num.7.84','The final tally gathers the twelve individual offerings into one dedication.'],
 ['The silver vessels hold flour mixed with oil. The sanctuary shekel fixes the weight of each vessel, so the contribution can be compared across tribes.','Num.7.85','The totals here let you check the arithmetic of the two silver vessels contributed by each tribe.'],
 ['The small gold vessel contains incense. In this translation a “sicle” is a shekel, a unit of weight. The incense and its container have different roles in worship.','Num.7.86','The twelve gold containers together weigh 120 sanctuary shekels.'],
 ['The older word “holocaust” here means a burnt offering. The bull, ram and yearling lamb belong together in that one category of sacrifice.','Lev.1.9','Leviticus describes the burning of the offering on the altar.'],
 ['The single goat is set apart for a sin offering. The brief line distinguishes purification from both the burnt offering before it and the peace offerings that follow.','Lev.4.23','Leviticus also specifies a male goat for the sin offering of a leader.'],
 ['Peace offerings conclude this tribe’s gifts. Their large number makes more sense when you remember that worshippers could share a sacrificial meal.','Lev.7.15','The rule about eating the flesh on the day of the sacrifice shows how this offering involved a meal.']
]
export const dedication=Object.fromEntries(Array.from({length:72},(_,i)=>{
  const day=Math.floor(i/6),[body,ref,reason]=gifts[i%6]
  return ['Num.7.'+(i+12),['On day '+(day+1)+' of the altar dedication, '+chiefs[day]+' represents '+tribes[day]+'. '+body,ref,reason,
    'Numbers 7 · The twelve offerings','https://drbo.org/chapter/04007.htm']]
}))

export const units=[
 ...law,...kings,...prophets,
 ['Gen',5,5,'A genealogy with a refrain','Follow the verbs for living, fathering and dying. The repeated ending makes the exception of Enoch, who walks with God, stand out. The next generation carries the family line toward Noah.','Gen.5.24'],
 ['Gen',10,10,'Reading the table of nations','The genealogy arranges peoples and territories as branches of one human family after the flood. A name here may refer to a people as well as an ancestor. Look for the repeated references to languages, lands and clans.','Gen.10.32'],
 ['Gen',36,36,'Esau and the territory of Edom','Names of chiefs, families and territories overlap in this chapter. It locates Esau’s descendants in Seir before the narrative turns to Jacob’s household and Joseph.','Gen.36.8'],
 ['Exod',25,31,'A sanctuary in the wilderness','The sequence moves through furnishings, fabrics, priestly clothing and consecration. The central question is how God will dwell among a people still on the move. Chapters 35–40 describe the community carrying out these instructions.','Exod.25.8'],
 ['Exod',35,40,'How instructions became worship','These materials and tasks correspond to the earlier instructions on Sinai. After the crisis of the golden calf, the people now give their skill and property to build the dwelling where God has promised to meet them.','Exod.40.32'],
 ['Lev',1,7,'Which offering is this?','Watch who brings the gift, which part goes on the altar and who may eat the rest. These distinctions help identify the purpose of an offering. Chapters 6 and 7 return to many of the same rites from the priests’ point of view.','Lev.7.37'],
 ['Lev',11,15,'Reading purity laws','Clean and unclean describe ritual status and the conditions for entering sacred space. Ordinary events could make someone unclean. Watch who inspects the condition, how long it lasts and what restores a person to the community.','Lev.15.31'],
 ['Num',1,2,'The camp as an ordered community','The first census identifies those available for military service. The arrangement of the tribes around the sanctuary gives each group a place both in camp and on the march. The Levites have a separate responsibility.','Num.1.50'],
 ['Num',3,4,'Who carries the sanctuary?','The clans of Levi divide the work of caring for and transporting the sanctuary. Lists of people correspond to lists of objects. Who may touch each object and when it must be covered are important distinctions.','Num.4.15'],
 ['Num',26,26,'A new generation at the border','This census on the plains of Moab is linked to the coming division of the land. Compare the family totals with the instructions for larger and smaller inheritances at the end of the count.','Num.26.54'],
 ['Num',28,29,'A calendar of offerings','The lists move from daily worship through sabbaths, new moons and annual festivals. Notice which sacrifices are additional. The regular offering continues even on a festival.','Num.28.10'],
 ['Num',33,33,'A journey remembered in stages','The repeated sequence of departure and encampment gives the wilderness journey a structure. The names let a later generation trace a shared past from Egypt to the plains of Moab. Many locations remain uncertain.','Num.33.2'],
 ['Num',34,35,'Boundaries and obligations','The text moves from the borders of the land and the leaders responsible for allotments to towns for Levites and places of refuge. The distribution creates obligations toward others within each tribe’s inheritance.','Num.35.8'],
 ['Josh',13,19,'How to read an allotment','Follow the boundary markers and the towns within them separately. This account of inheritance also records places where possession was incomplete. A named boundary alone cannot establish who controlled a town at a particular time.','Josh.15.63'],
 ['Josh',21,21,'Towns for the Levites','Each group of towns identifies both a contributing tribe and a family of Levites. The pastureland attached to each town matters because these communities need a living as well as a place to worship.','Num.35.2'],
 ['1Chr',1,9,'Why the names matter','A community shaped by exile traces its connections to ancestors, land and worship. Read the nearest family heading before treating each name as a new subject. The genealogies lead to people who again live in Jerusalem.','1Chr.9.2'],
 ['1Chr',23,27,'Work in the service of the Temple','The divisions organize duties across families and generations. Look for the task assigned to each group. Music, access to gates, custody of goods and service at the sanctuary all require people to take responsibility in turn.','1Chr.23.28'],
 ['Ezra',2,2,'Who returned from exile?','The list identifies people through households, home towns and service in worship. A surviving record could establish a family’s claim to a particular role. At the end some claims to priestly descent remain unresolved.','Ezra.2.62'],
 ['Neh',7,7,'Rebuilding a community','After the city walls are secured, Nehemiah turns to a record of the first returnees. Read the names alongside Ezra 2. The lists preserve both shared memory and differences in detail.','Ezra.2.1'],
 ['Ezek',40,46,'A temple seen in a vision','The prophet describes a sanctuary after the loss of Jerusalem. Measurements, entrances and duties show how worship and access to holy space are ordered. The guide asks Ezekiel to observe closely and report what he sees.','Ezek.40.4'],
 ['Ezek',47,48,'Water, land and restored Israel','A river flows from the sanctuary and brings life. The boundary descriptions and tribal allotments then picture a restored people. The vision even provides an inheritance for resident foreigners.','Ezek.47.22']
]
export function series(row){
  if(!row)return
  const code=row.id.split('.')[0]
  return units.find(([k,a,b])=>code===k&&a<=row.c&&row.c<=b)
}
