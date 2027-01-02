import {chapter,R} from '../numbers123EditorialSources.js'
const S={
 opening:['1–2','After the census, the narrative describes the community gathered by ancestral divisions in relation to the sacred tent.'],
 east:['3–9','The first group around Judah consists of three named tribes. The accompanying census figures repeat the previous chapter.'],
 south:['10–16','Three further named tribes are grouped with Reuben. Their individual census entries and combined subtotal are reported.'],
 center:['17','The account distinguishes the sacred tent and its Levitical attendants from the surrounding groups.'],
 west:['18–24','The group associated with Ephraim includes Manasseh and Benjamin. The names and census figures repeat their distinct registrations.'],
 north:['25–31','The final group is associated with Dan, Asher and Naphtali. The repeated figures complete the chapter’s enumeration.'],
 total:['32–34','The final summary gives the same enrollment total as chapter 1, again excluding Levi. It states that the people followed the arrangements.']
}
const camp=[
 {k:'east',lead:'Judah',total:186400,finish:9,order:'first',tribes:[
 [3,'Judah','Nahshon son of Amminadab','Nahasson son of Aminadab',74600],
 [5,'Issachar','Nethaneel son of Zuar','Nathanael son of Suar',54400],
 [7,'Zebulun','Eliab son of Helon','Eliab son of Helon',57400]]},
 {k:'south',lead:'Reuben',total:151450,finish:16,order:'second',tribes:[
 [10,'Reuben','Elizur son of Shedeur','Elisur son of Sedeur',46500],
 [12,'Simeon','Shelumiel son of Zurishaddai','Salamiel son of Surisaddai',59300],
 [14,'Gad','Eliasaph son of Reuel','Eliasaph son of Duel',45650]]},
 {k:'west',lead:'Ephraim',total:108100,finish:24,order:'third',tribes:[
 [18,'Ephraim','Elishama son of Ammihud','Elisama son of Ammiud',40500],
 [20,'Manasseh','Gamaliel son of Pedahzur','Gamaliel son of Phadassur',32200],
 [22,'Benjamin','Abidan son of Gideoni','Abidan son of Gedeon',35400]]},
 {k:'north',lead:'Dan',total:157600,finish:31,order:'last',tribes:[
 [25,'Dan','Ahiezer son of Ammishaddai','Ahiezar son of Ammisaddai',62700],
 [27,'Asher','Pagiel son of Ocran','Phegiel son of Ochran',41500],
 [29,'Naphtali','Ahira son of Enan','Ahira son of Enan',53400]]}
]
const generate=g=>[
 ...g.tribes.flatMap(([n,t,a,b,total])=>[
  [n,g.k,t+' is named in the grouping identified with '+g.lead+'; its representative is '+a+(a===b?'.':' (DRC: '+b+').')+(n===14?' CPDV/KJV/WEB have Reuel here. KJV/WEB use Deuel in chapter 1; CPDV has Reuel in both.':''),a.split(' son of ')[0],t+' appears with its own previously named representative.','How does '+t+' retain its distinct identity within the larger ancestral grouping?','The arrangement is textual and ancient, not an exact archaeological reconstruction or contemporary tactical plan.'],
  [n+1,g.k,'The narrative assigns '+total.toLocaleString('en-US')+' enrolled to '+t+', the same figure as its previous census entry.',t+' number','This number is one component of the '+g.lead+' group’s subtotal.','How does the repeated number for '+t+' connect the arrangement with the previous census?','A reported enrollment figure, not independent historical evidence or a total population estimate.']
 ]),
 [g.finish,g.k,'The '+g.lead+' grouping is assigned '+g.total.toLocaleString('en-US')+' enrolled, the sum of its three individual entries. The text also places it '+g.order+' in the narrative order of departure.',g.lead+' subtotal','The figure combines three separately registered ancestral groups.','How does '+g.lead+'’s subtotal connect the individual figures to the eventual chapter total?','Textual arithmetic and narrative sequence only; no historical route, precise campsite or current tactical application.']
]
const rows=[
 [1,'opening','The new instructions are addressed jointly to Moses and Aaron.','Shared address','The two leaders from the previous census receive the next instruction.','How does their continued involvement connect the two chapters?','No additional events or date are supplied here.'],
 [2,'opening','The people are assigned by ancestral divisions and associated signs around the sacred tent. KJV/WEB explicitly indicate some distance; the Latin family describes encampment around the tent without stating that distance.','Standards and signs','Visible markers distinguish ancestral divisions in the narrative.','How does the sacred center relate to the identity of each group?','No precise distance or modern layout established; no original flag artifacts confirmed.',[R(2,'Commentary on 2:2','Rashi presents a tradition connecting differently colored banners to the priestly breastpiece’s stones, and an alternative interpretation linking the groups to Jacob’s burial procession. These are later interpretations, not independently verified flag designs.')]],
 ...generate(camp[0]),...generate(camp[1]),
 [17,'center','The sacred tent is associated with the Levites during movement. KJV/WEB expressly describe their central position; the Latin family emphasizes their role carrying and setting up the tent.','Sacred center','The text distinguishes the holy place and its attendants from the tribal enrollments.','Why is a separate account of the sacred tent important between the group lists?','No precise route, transport procedure or modern tactical reconstruction.'],
 ...generate(camp[2]),...generate(camp[3]),
 [32,'total','The chapter’s reported overall enrollment is 603,550, which equals the sum of its four subtotals and the figure in Numbers 1:46.','Total enrollment','The described groups account for the same restricted census as before.','Why distinguish internal agreement of the repeated figures from independent historical verification?','Arithmetic within the text, not proof of the entire ancient population.'],
 [33,'total','The Levites are again excluded from this count by the instruction described in the earlier chapter.','Separate enrollment','A distinct service role explains the census distinction in the text.','How does this return to the closing explanation in chapter 1?','No inference about a group’s worth or broader ethnic exclusion.'],
 [34,'total','The narrator says the people followed the assigned divisions in camp and during travel.','According to ancestral houses','The closing formula connects the named structure with stated obedience.','How does the account’s conclusion relate to the command at its beginning?','No reconstructed itinerary, factual map evidence or modern movement advice.']
]
export const {records,sources,nativeAnchors}=chapter(2,S,rows)
export const campNumbers=Object.freeze(camp.map(g=>Object.freeze({total:g.total,components:Object.freeze(g.tribes.map(t=>t[4]))})))
