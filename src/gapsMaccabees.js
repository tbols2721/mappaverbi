// References in the guide use Douay–Rheims numbering. The USCCB links open whole chapters because verse divisions can differ.
const guides = {}
function scene(chapter, companion, reason, notes) {
  const label = `USCCB · 1 Maccabees ${chapter} and notes`
  const source = `https://bible.usccb.org/bible/1maccabees/${chapter}`
  for (const [verse, note] of Object.entries(notes)) {
    guides[`1Macc.${chapter}.${verse}`] = [note, companion, reason, label, source]
  }
}
export default guides

scene(1, '1Macc.1.11', 'Antiochus belongs to one of the royal houses that arose after Alexander’s conquests.', {
  5: 'Tribute means regular payments to the conqueror. Even princes who kept their titles now owed Alexander part of their wealth.',
  9: 'Each former servant takes a crown in his own territory. This division explains how neighboring kingdoms can share Greek origins.',
})

scene(1, '1Macc.1.43', 'The royal decree later makes uniformity compulsory. Here some Israelites actively seek permission to adopt foreign customs.', {
  13: 'The proposal appeals to people who blame their troubles on separation from their neighbors. The narrator has already questioned that diagnosis.',
  14: 'The delegation treats the king as someone who can release Israelites from obligations their ancestors accepted before God.',
})

scene(1, '1Macc.1.17', 'The wish to rule two kingdoms explains the scale of the expedition against Egypt.', {
  18: 'Ships join cavalry and elephants in the inventory. Antiochus can threaten Egypt by sea as well as by land.',
  19: 'Ptolemee is Egypt’s king Ptolemy. His own escape stands beside the mortal wounds suffered by many of his men.',
  20: 'Fortresses give the victor control of territory. The second half of the verse counts what he can carry away.',
})

scene(1, '1Macc.1.23', 'The inventory of sacred furnishings shows what the king’s campaign cost Jerusalem’s worshippers.', {
  21: 'The year belongs to the Greek era introduced above. The returning army now turns against Israel after plundering Egypt.',
  22: 'Jerusalem faces the force of an army that has just taken fortified Egyptian cities. The next destination is the sanctuary.',
  24: 'Even concealed reserves are emptied. The king takes Jerusalem’s wealth home, leaving worshippers without the vessels they used together.',
  25: 'The king’s boasting supplies the last sound of the raid. The voices that answer it belong to the bereaved.',
})

scene(1, '1Macc.2.7', 'Mathathias gives this national lament an individual voice when he asks why he lived to see Jerusalem fall.', {
  26: 'Grief reaches Israelites wherever they live. The loss of one sanctuary binds together people scattered across many places.',
  27: 'The lament moves from leaders to young people. Grief shows in weakened limbs and changed faces across generations.',
  28: 'Wedding songs would ordinarily celebrate a household’s beginning. Here both partners grieve even in the privacy of their room.',
  29: 'The poet imagines the soil itself trembling with its inhabitants. Jacob’s household means Israel as one extended family.',
})

scene(1, '1Macc.1.30', 'The king sent a tribute collector with troops. His office helps explain why Jerusalem listened to a promise of peace.', {
  31: 'The narrator reveals the deceit before describing the people’s trust. Readers know the danger the listeners cannot yet see.',
  32: 'The sudden attack shows what the promises achieved. The city had little warning that negotiations would end in slaughter.',
  34: 'The list of captives includes cattle alongside families. The raid takes away both members of households and their means of support.',
})

scene(1, '1Macc.1.35', 'The fortified City of David gives the occupying force a permanent position inside Jerusalem.', {
  36: 'Stolen provisions and weapons now sustain the garrison. The city has been forced to supply its own occupation.',
  37: 'A snare is a concealed trap. The danger remains after the raid because soldiers can operate from their stocked fortress.',
  39: 'The setting compounds the crime. Blood shed unjustly beside the sanctuary makes the place itself unfit for worship.',
})

scene(1, '1Macc.4.58', 'The rededication brings rejoicing back to the sanctuary and removes the disgrace that Jerusalem mourns here.', {
  41: 'The loss can be measured week by week. Every Sabbath now exposes worshippers to disgrace, and festivals renew their grief.',
  42: 'Jerusalem appears as a woman whose former splendor measures her present humiliation. The greater the honor, the sharper the grief.',
})

scene(1, '1Macc.2.19', 'Mathathias later grants the argument about universal compliance for the sake of answering it.', {
  44: 'The sweeping claim of agreement makes resistance seem impossible. The next verse narrows the wording to many in Israel.',
  46: 'Messengers take the demand beyond the capital. Written orders put the same pressure on towns throughout Juda.',
})

scene(1, '1Macc.4.54', 'The restored altar will receive a burnt offering on the anniversary of its desecration.', {
  47: 'A holocaust here means an offering burned whole. The order also blocks the sacrifices through which Israel seeks atonement.',
  48: 'The ban reaches the calendar. Weekly rest and annual celebrations both keep the memory of God’s deeds alive.',
  50: 'To immolate means to sacrifice. Worshippers must now offer animals their own law classifies as unclean.',
})

scene(1, '1Macc.2.46', 'The rebels later restore circumcision across the territory in direct response to the royal ban.', {
  51: 'Circumcision passes the covenant from parents to children. The edict aims at a generation that will forget its obligations.',
  52: 'The decree treats loyalty to the ancestral law as a capital offense. This explains the danger of each later refusal.',
  53: 'Officials give the written command local force. A family can now face someone charged specifically with compelling obedience.',
})

scene(1, '1Macc.2.15', 'The arrival of officials in Modin shows how the order to sacrifice affected a particular community.', {
  54: 'A broad demand for conformity becomes a visible public test. Officials can see who comes forward to sacrifice.',
  55: 'Those who have already abandoned the law attract others. Local support helps the king’s campaign spread among neighbors.',
  56: 'Hiding places replace homes for the faithful. This displacement sets the scene for the families later discovered in the wilderness.',
})

scene(1, '2Macc.6.10', 'The second book relates the fate of two mothers and their children under the circumcision ban.', {
  60: 'A book in the house can now serve as evidence. The decree punishes both keeping the text and practicing its commands.',
  63: 'The mothers die for ensuring that their children bear the covenant sign. Their action gives the earlier prohibition a human face.',
  64: 'The public humiliation of the families extends to those who performed the rite. The penalty reaches everyone who helped.',
})

scene(1, '2Macc.6.30', 'Eleazar gives personal testimony to the choice to endure death for fidelity to God’s law.', {
  66: 'The decision about food in the preceding line ends in execution. The narrator calls the law holy even as the king criminalizes it.',
})

scene(2, '1Macc.1.23', 'The king’s inventory of plunder becomes a priest’s lament for the sanctuary.', {
  6: 'The five sons appear together as witnesses before any takes command. Their father’s lament names what they have seen.',
  8: 'A temple can suffer disgrace like a person. The priest grieves over who now has authority inside it.',
  9: 'Even vessels go into captivity in this lament. The priest speaks of sacred objects as companions of the city’s slain.',
  10: 'The question pictures invaders as heirs dividing an estate. Jerusalem seems to have become the property of everyone except her children.',
})

scene(2, '1Macc.1.28', 'The mourning bride helps explain why Mathathias describes Jerusalem’s losses in the language of a woman’s life.', {
  11: 'Stripped of her ornaments, Jerusalem appears as a woman sold into slavery. Military defeat has taken her freedom.',
  12: 'The repeated word “our” draws the listeners into the loss. A whole people once recognized its glory in this place.',
  13: 'The priest’s question about living without a sanctuary comes before his decision to risk his life defending the covenant.',
})

scene(2, '1Macc.2.18', 'The officials offer rank and presents to the family if its head will lead the town in obedience.', {
  15: 'The king’s agents reach even those who fled to Modin. Incense at a local altar becomes a test of allegiance.',
  16: 'Consent has a visible form as neighbors approach the officials. The family stands apart before Mathathias speaks.',
  17: 'The agents flatter a father surrounded by relatives. They hope the example of a prominent household will carry the town.',
})

scene(2, '1Macc.1.43', 'The king wants one people under one command. Mathathias answers by naming an older allegiance.', {
  19: 'Speaking loudly makes the response public. Mathathias concedes that every other nation might obey and still reserves his answer.',
  20: 'He repeats the family titles the officials used to flatter him. His sons and brothers will keep their fathers’ law.',
})

scene(2, '1Macc.2.24', 'The killing at Modin is the central action that the narrator interprets through the earlier story of priestly zeal.', {
  23: 'An unnamed neighbor steps forward as the speech ends. Two opposed choices now stand before the same crowd.',
  25: 'Killing the royal agent and destroying the altar turn one violent confrontation into open revolt against the king.',
  26: 'Phinees is Phinehas. The narrator uses a priestly precedent to explain how he judges the bloodshed at Modin.',
})

scene(2, '1Macc.2.41', 'The survivors eventually decide how to defend the community when the Sabbath itself becomes a weapon against them.', {
  27: 'The invitation rests on loyalty to the covenant. People outside the priest’s family can now join its cause.',
  28: 'The first cost of following the call is visible in Modin. The family leaves all its possessions behind.',
  30: 'Children and livestock accompany the fugitives. These hiding places must support entire households through an indefinite exile.',
  31: 'News reaches the garrison in Jerusalem. The report describes people seeking justice as offenders against the king.',
  32: 'An immediate pursuit brings soldiers to the families on their day of rest. Sabbath observance now carries a mortal risk.',
})

scene(2, '1Macc.2.37', 'The fugitives appeal to heaven and earth as witnesses to their innocence in the face of attack.', {
  33: 'The soldiers make survival conditional on coming out and obeying. Their offer leaves no room for conscientious refusal.',
  35: 'The attackers hurry to battle as soon as they hear the refusal. No further negotiation interrupts the account.',
  36: 'The fugitives neither throw stones nor block the entrances. Even the simplest means of defense go unused.',
  38: 'The list of victims repeats the earlier inventory of the camp. Entire households perish together on the Sabbath.',
})

scene(2, '1Macc.2.34', 'The first group refused to leave hiding on the Sabbath. Their deaths force the survivors to reconsider defense.', {
  39: 'Mourning comes before deliberation. The survivors honor the dead even as they prepare to choose a different course.',
  40: 'Each neighbor imagines the consequence if everyone follows the same example. The continued existence of the community is at stake.',
})

scene(2, '1Macc.1.51', 'The earlier royal order against circumcision explains why the rebels treat its restoration as a public objective.', {
  43: 'People once scattered by flight now strengthen an organized movement. The persecuted become a source of protection for others.',
  45: 'The destruction of the altar at Modin becomes a wider campaign. Mathathias takes the struggle from town to town.',
  46: 'The narrator praises the campaign to circumcise every boy they find. His brief account leaves the families’ responses unrecorded.',
  47: '“Children of pride” identifies opponents by the arrogance the author sees in them. The phrase carries a moral judgment.',
})

scene(2, '1Macc.2.54', 'The example of Phinees connects the family’s priesthood with the zeal Mathathias asks of his sons.', {
  49: 'Mathathias faces death while the crisis continues. His sons must inherit a struggle whose outcome he will never see.',
  50: 'The dying father speaks of giving one’s life. For his sons the covenant may demand the same cost as martyrdom.',
  51: 'The promised reward is an enduring name. By recalling the faithful aloud, Mathathias demonstrates how that memory survives.',
  52: 'In this older wording, temptation means a trial. Abraham’s fidelity under pressure supplies the first example for the brothers.',
})

scene(2, '1Macc.2.55', 'Jesus here means Joshua, who led Israel into the land where Caleb received his inheritance.', {
  56: 'Caleb’s witness before the people earns him land. His courage began with speaking when the crowd doubted God’s promise.',
})

scene(2, '1Macc.2.50', 'Each example gives the sons a different picture of what fidelity under pressure can mean.', {
  58: 'Elias is Elijah. Mathathias selects the prophet’s zeal as the quality his own sons can imitate.',
  59: 'The three companions face the furnace together. Their shared trust offers a particularly fitting example for brothers.',
  60: 'Daniel’s innocence matters because punishment can look like proof of guilt. The lions cannot establish a verdict against him.',
  61: 'The list becomes an invitation to examine every generation. The sons must decide where to place their own trust.',
})

scene(2, '1Macc.1.8', 'Alexander’s brief obituary has already shown how quickly the power of even a great conqueror ends.', {
  62: 'The image of worms strips royal threats of their splendor. Even a terrifying ruler has a mortal body.',
  63: 'Today and tomorrow compress a lifetime. The ruler’s plans can disappear as quickly as the man who made them.',
  64: 'The father offers a different measure of glory to his sons. Courage in keeping the law can outlive a prince.',
})

scene(2, '1Macc.2.66', 'Judas receives military command while Simon takes responsibility for counsel within the family.', {
  65: 'Simon will fill their father’s place by advising his brothers. Listening to him becomes part of their inheritance.',
  67: 'The sons must gather allies beyond the household. Observance of the law supplies the test for joining them.',
  68: 'The charge to repay wrongs ends with a warning to heed the law. Victory cannot exhaust their obligations.',
  69: 'Joining his fathers is a way of speaking about death. Mathathias enters the company he has just recalled.',
})

scene(3, '1Macc.2.66', 'The father’s choice of Judas as commander bears fruit in this opening song of praise.', {
  2: 'The brothers and their father’s old supporters fight together. The change of leader has preserved the alliance.',
  3: 'The poet pictures an enormous warrior in armor, then identifies the people under his protection in the camp.',
  4: 'The lion’s roar adds sound to the portrait of Judas. His opponents face a hunter actively seeking prey.',
  5: 'The poet calls those pursued wicked. This is the victors’ judgment on a campaign that included death by fire.',
  6: 'Salvation here takes a concrete form. The people once forced into hiding can see their persecutors fleeing in fear.',
})

scene(3, '1Macc.3.7', 'The poem promises Judas a lasting name. Seron enters the story determined to earn one for himself.', {
  11: 'Judas goes out to meet Apollonius. The commander’s death and his soldiers’ flight end the first test of leadership quickly.',
  12: 'One sword stands out among the spoils. In every later battle Judas carries a reminder of his first victory.',
  13: 'Seron hears about a congregation of faithful people. Religious commitment has enabled Judas to gather an effective fighting force.',
  14: 'Seron speaks first of his own reputation. Punishing disobedience to the king offers him a path to promotion.',
})

scene(3, '1Macc.3.17', 'The men point to their small numbers and hunger. Judas answers both fears by asking where strength comes from.', {
  18: 'Many prisoners can fall into a few hands. Judas asks his exhausted companions to imagine the numbers reversed.',
  19: 'Heaven here refers to God. Judas grounds his confidence in the giver of strength beyond what anyone can count.',
  20: 'The speech names wives, children and possessions. Judas wants the fighters to see exactly who faces the consequences of defeat.',
  21: 'Lives and laws belong together in this short answer. Survival includes the freedom to keep the covenant.',
})

scene(3, '1Macc.3.16', 'Judas brought only a small company to Bethoron. The same road becomes the route of a large retreat.', {
  22: 'The promise gives the Lord the decisive role. The soldiers receive a command they can obey immediately by resisting fear.',
  23: 'The speech ends with a sudden charge. Judas acts on his confidence before his tired men can reconsider.',
  24: 'The pursuit runs downhill to the plain. The survivors must leave the field and seek safety in Philistine territory.',
})

scene(3, '1Macc.3.29', 'The next look at the treasury exposes the cost of the king’s ambitious response.', {
  26: 'Accounts of local battles travel all the way to court. Judas now attracts the king’s personal attention.',
  27: 'Anger prompts a call for troops from the whole kingdom. Each victory has enlarged the force Judas must face.',
  28: 'Paying a year in advance promises immediate readiness. The king will soon discover how little money remains for other commitments.',
})

scene(3, '1Macc.3.31', 'The king’s search for revenue in Persia explains why he delegates so much authority to Lysias.', {
  32: 'The two rivers mark the broad western territory entrusted to Lysias while the king travels east.',
  33: 'The prince shares his father’s name. Care of the child gives Lysias a stake in the next reign.',
  34: 'Half the army and the elephants pass to Lysias. His authority over Judea comes with substantial military resources.',
})

scene(3, '1Macc.3.41', 'Merchants expecting to buy prisoners show what the royal plans would mean for individual Israelites.', {
  35: 'The king wants even the memory of the community erased. The book itself preserves the names he wanted forgotten.',
  36: 'Dividing land by lot would install new households where Israel once lived. Forced settlement would make exile permanent.',
  39: 'The separate count of cavalry emphasizes the resources behind the order. Lysias has turned a written command into a field army.',
})

scene(3, '1Macc.3.44', 'The assembly prepares for fighting and for prayer in answer to the same threat.', {
  42: 'The brothers know both the army’s location and its orders. Retreat alone cannot preserve a people marked for destruction.',
  43: 'Neighbors urge one another to act. Their appeal puts the people and their sanctuary together as objects of defense.',
  45: 'The silence of pipe and harp makes the loss audible. An occupied fortress overlooks a city emptied of familiar life.',
})

scene(3, '1Macc.3.49', 'Priestly garments, offerings and people completing vows all require a functioning sanctuary.', {
  47: 'Fasting and torn clothing give the assembly the appearance of mourners before a single soldier has fallen in this battle.',
  50: 'The question concerns the offerings and people gathered before them. Where can they fulfill their obligations without access to the temple?',
  51: 'By calling the holy places and priests God’s own, the worshippers bring the disgrace directly before the one they serve.',
  52: 'The assembly assumes God already knows the attackers’ intentions. The prayer turns shared knowledge of danger into an appeal.',
  53: 'Earlier the soldiers asked Judas how they could stand. Now the whole community puts that question to God.',
})

scene(3, '1Macc.3.56', 'The exemptions from battle show Judas organizing his force under the law even as the enemy approaches.', {
  55: 'The descending groups end with ten people. The work of command extends from the whole assembly to small units.',
  57: 'Moving south of Emmaus brings the camp close to the royal army. The two camps will matter during the night.',
  58: 'To gird oneself means to get ready for action. Judas gives the men until morning and recalls the sanctuary at risk.',
  59: 'Judas echoes his father’s grief at surviving the ruin of sacred places. He would sooner risk death defending them.',
})

scene(4, '1Macc.4.3', 'Judas moves toward the royal camp as Gorgias sets out to surprise him.', {
  1: 'The night march takes selected cavalry away from the main camp. The surprise attack leaves an opening for Judas.',
  5: 'Gorgias reads empty tents as proof of flight. His mistaken confidence draws him farther from the camp he should protect.',
})

scene(4, '1Macc.4.6', 'The poorly equipped force of Judas has a clear view of the trained soldiers facing it.', {
  7: 'The men see armor, cavalry and disciplined troops. Each detail sharpens their awareness of what their own army lacks.',
  8: 'Judas names two distinct fears, the sight of so many troops and the prospect of their attack.',
})

scene(4, 'Exod.14.13', 'Moses also answers fear before a powerful army by directing Israel to watch for the Lord’s deliverance.', {
  9: 'The Red Sea gives the soldiers a family memory of escape when a pursuing army seemed certain to win.',
  10: 'The men must remember their ancestors’ rescue as they ask God to remember his covenant with those same ancestors.',
  11: 'Judas imagines news of the battle reaching other nations. He hopes they will recognize who protects Israel.',
})

scene(4, '1Macc.4.13', 'The trumpet signals the encounter after the royal troops come out to fight.', {
  12: 'The viewpoint shifts across the plain. The royal soldiers finally see the force Gorgias supposed was hiding in the hills.',
  14: 'The plain where the two armies faced each other becomes the escape route of the better equipped force.',
  16: 'The return from pursuit reunites Judas with his followers at the camp. A second threat remains in the hills.',
})

scene(4, '1Macc.4.23', 'The later inventory of riches shows how much self-control it took to leave the camp untouched.', {
  17: 'Looting would scatter the soldiers at the moment they need to stand together. Judas warns that the fighting may continue.',
  18: 'Judas promises a safer opportunity to collect the spoils. His immediate concern is the force still with Gorgias.',
  19: 'The first soldiers appear on the heights before Judas finishes speaking. His warning has arrived just in time.',
})

scene(4, '1Macc.4.5', 'The commander who earlier mistook absence for flight now sees unmistakable evidence of defeat.', {
  20: 'Smoke carries the news uphill without a messenger. Gorgias can see what happened to the camp he left behind.',
  21: 'Two sights break their courage together, a burning camp behind the lines and an army still ready to fight.',
  22: 'The detachment that hunted fugitives in the hills now flees itself. No second engagement is recorded.',
})

scene(4, '1Macc.4.27', 'Lysias receives the report as a failure to fulfill the king’s orders.', {
  25: '“Deliverance” answers the hope Judas expressed before battle. The hymn just sung identifies whom the people thank for survival.',
  26: 'The defeated survivors carry the story to Lysias. Their testimony connects the celebration in Israel with alarm at court.',
  28: 'A year gives Lysias time to recruit. Threescore thousand means sixty thousand selected men in addition to the cavalry.',
})

scene(4, '1Sam.14.6', 'Jonathan’s confidence that God can save through few or many explains his place in the prayer of Judas.', {
  29: 'The opposing forces remain unequal despite the growth of Judas’s army. The narrator again invites comparison before the prayer.',
  30: 'David and Saul’s son Jonathan supply two memories of victory through unlikely champions. Even the armor bearer is remembered.',
  31: 'Judas asks that cavalry become a source of confusion to its owners. The very thing Israel fears could fail its enemy.',
})

scene(4, '1Macc.4.24', 'The hymn after Emmaus provides an example of the praise Judas hopes will follow this battle.', {
  33: 'The prayer moves from swords to songs. Judas expects the fighters’ deliverance to give a wider community reason to praise.',
  34: 'The account measures the clash in losses to Lysias. The long prayer has occupied more space than the battle itself.',
  35: 'Lysias recognizes the resolve of his opponents but returns to recruit more troops. His retreat gives Jerusalem a temporary opening.',
})

scene(4, '1Macc.4.38', 'Burned gates and overgrown courts explain the urgency of protecting the newly restored sanctuary.', {
  60: 'Towers and walls extend the work of dedication. The builders want future worshippers to enter without fear of another occupation.',
})

scene(5, '1Macc.5.11', 'The refugees identify Timotheus as the commander now threatening their fortress.', {
  2: 'Jacob’s descendants living among neighboring peoples bear the first reprisals for the restoration of worship in Jerusalem.',
  6: 'The new opponent has a name, Timotheus. His return later in the chapter connects several apparently separate battles.',
  7: '“Discomfited” means defeated. A string of victories still leaves Timotheus able to gather another army elsewhere.',
})

scene(5, '1Macc.5.13', 'The account from Tubin gives the rescuers a grim example of what delay could mean.', {
  10: 'Writing to Judas and his brothers gives besieged Israelites a voice in the story from inside the fortress.',
  12: 'The appeal moves from danger to losses already suffered. Help can still reach the survivors if the brothers act quickly.',
  14: 'Torn clothes tell the second delegation’s story before anyone speaks. Two distant communities need help at once.',
})

scene(5, '1Macc.5.23', 'Simon’s return with families from Galilee shows what the assembly meant by delivering their relatives.', {
  16: 'The whole assembly considers how to help distant families. Their claim on the community rests on kinship across borders.',
  17: 'Judas calls the Galileans Simon’s brothers while addressing his actual brother. The same family language embraces both groups.',
  18: 'Joseph and Azarias receive responsibility for those left at home. Their assignment is essential while the brothers are away.',
  19: 'The order to avoid initiating war has a time limit. The commanders need only wait for the brothers’ return.',
  20: 'The division of troops reflects simultaneous assignments. Judas takes the larger force across the Jordan while Simon heads north.',
  21: 'Simon pursues his opponents to the gate of one city named in the Galilean appeal for help.',
  22: 'The reported losses nearly equal the size of Simon’s original force. The narrator stresses the scale of his victory.',
})

scene(5, '1Macc.5.25', 'A peaceful encounter with the Nabutheans gives Judas information he can use to reach the threatened towns.', {
  27: 'A single day has been set for attacks across Galaad. That deadline explains the sudden change of route.',
  28: 'The turn toward Bosor brings destruction to its male population. The account places mass killing alongside the rescue effort.',
})

scene(5, '1Macc.5.12', 'The cry for help in the letter now has an answer from behind the besieging army.', {
  30: 'At dawn the rescuers can see ladders and siege machines. The threatened attack has already reached the fortress.',
  31: 'The sound rises like a trumpet toward heaven. Judas can distinguish the cries inside the city from the noise of combat.',
  32: 'The short order names those inside as brothers. Kinship supplies all the reason Judas gives for entering the battle.',
  33: 'Three companies strike from behind. Their trumpets and prayer answer the trumpet-like cry that Judas heard from the fortress.',
  34: 'Recognition of Judas triggers flight. The narrator credits his reputation with an effect even before giving the death toll.',
})

scene(5, '1Macc.5.36', 'The compressed list of captured towns follows a detailed account of what conquest meant at Maspha.', {
  35: 'The account repeats the sequence at Bosor, killing the men, taking possessions and burning the town. No individual survivor speaks.',
})

scene(5, '1Macc.5.41', 'Timotheus thinks hesitation at the stream will give his own army the initiative.', {
  38: 'Scouts discover that Timotheus has rebuilt his army through alliances. His earlier defeat has hardly ended the danger.',
  39: 'Hired Arab forces strengthen the camp across the water. The stream now separates two armies ready to advance.',
  40: 'Timotheus predicts his own defeat if Judas crosses first. The reader knows how much depends on the next movement.',
  42: 'The scribes become marshals at the crossing. Their task is to prevent anyone from holding back on the near bank.',
  43: 'Judas crosses first, just as Timotheus feared. Discarded weapons mark the soldiers’ change from combatants to fugitives seeking sanctuary.',
})

scene(5, '1Macc.5.46', 'The road through Ephron offers no detour for the families returning to Juda.', {
  45: 'The army now includes children and whole households. Guiding this crowd home poses a different challenge from reaching the fortress.',
  47: 'The residents reinforce their gates with stones. Judas still attempts to secure passage through negotiation before ordering an attack.',
  48: 'Judas promises a peaceful crossing on foot and names home as his destination. The closed gates give the answer.',
  49: 'Everyone must attack from the position already occupied. The blocked journey has turned the traveling camp into a besieging force.',
  50: 'The assault lasts through daylight and darkness. The city that controlled the only road finally falls to the travelers.',
  51: 'The march over the dead makes the cost of passage explicit. The promise of safety has given way to slaughter.',
})

scene(5, '1Macc.5.19', 'The order to guard Judea and avoid new battles explains the narrator’s verdict on the expedition to Jamnia.', {
  55: 'The story turns back in time. The brothers are still away when events at home take a dangerous turn.',
  57: 'The captains speak of making a name for themselves. The original expeditions began instead with pleas from endangered families.',
  59: 'Gorgias comes out to meet the unauthorized expedition. The two commanders have drawn a seasoned opponent into open battle.',
  60: 'Pursuit carries the commanders back toward the territory they should have guarded. Their search for honor costs about two thousand lives.',
  61: 'The narrator distinguishes a wish to act bravely from obedience. Good intentions leave the commanders answerable for ignoring their orders.',
})

scene(5, '1Macc.5.63', 'The acclaim of the crowd makes visible the standing of Judas and his brothers after their return.', {
  64: 'The people confer freely the recognition that Joseph and Azarias tried to win for themselves by taking the offensive.',
  68: 'At Azotus the targets include altars and divine images. The account ends with the victors carrying plunder home to Juda.',
})

scene(6, '1Macc.3.31', 'A shortage in the royal treasury prompted the eastern journey in search of fresh revenue.', {
  2: 'Reports of Alexander’s gifts add the prestige of a famous conqueror to the attraction of the temple’s gold.',
  3: 'Advance warning saves the city from being taken by surprise. Antiochus has to face residents who know his purpose.',
})

scene(6, '1Macc.4.23', 'The valuables found at Emmaus help explain how defeat in Judea depleted the king’s resources twice over.', {
  6: 'Lost equipment has armed the king’s opponents. The report shows how each defeat can make the next campaign harder.',
  7: 'Fortified walls around the restored sanctuary make the reversal visible. Even Bethsura, which the king claimed, now protects his opponents.',
})

scene(6, '1Macc.6.12', 'Antiochus finally names what he did in Jerusalem after first describing his own pain.', {
  8: 'The movement from royal campaign to sickbed follows news from Jerusalem. The narrator connects the illness with disappointed expectations.',
  9: 'Each day of illness deepens the king’s grief. Fear of losing control of Judea gives way to expectation of death.',
  10: 'The ruler summons his court yet can command neither sleep nor peace. His own voice now describes his decline.',
  11: 'Antiochus remembers himself as beloved when powerful. His flattering memory makes the admission that follows all the more striking.',
  13: 'The king himself interprets death abroad as a consequence of violence in Jerusalem. The confession comes from the invader.',
})

scene(6, '1Macc.6.14', 'Philip’s appointment as regent explains why Lysias will soon face a rival for control of the kingdom.', {
  15: 'Crown, robe and ring give Philip visible signs of authority. He is to prepare the young prince to rule.',
  17: 'Lysias already has the prince in his care. He installs him as Antiochus Eupator before Philip can exercise his commission.',
})

scene(6, '1Macc.4.41', 'Judas previously needed troops to protect the cleansing of the sanctuary from this same garrison.', {
  18: 'The restored temple remains vulnerable because a hostile force still occupies the nearby fortress. Worshippers face continuing harassment.',
  19: 'Judas calls the people together to besiege the source of repeated attacks. Control of the sanctuary alone has proved insufficient.',
  21: 'Some men escape the siege and gain Israelite allies. The narrator identifies his judgment of those allies before they speak.',
})

scene(6, '1Macc.6.59', 'Lysias will eventually acknowledge that interference with Jewish law helped provoke the very resistance these petitioners condemn.', {
  22: 'The petitioners present themselves as victims awaiting justice. Their opening question pressures the new king to prove himself quickly.',
  23: 'Loyalty to the young king’s father becomes the basis of their claim. They expect royal protection to survive a change of reign.',
  24: 'The speakers describe fellow Israelites as estranged relatives. Obedience to the same king has divided neighbors over lives and property.',
  25: 'The appeal widens from personal losses to danger along the borders. A local grievance now concerns the whole kingdom.',
  26: 'The petition joins two strategic sites. Taking the Jerusalem fortress while holding Bethsura would strengthen resistance inside and outside the capital.',
  27: 'The speakers warn that delay will cost the king his power to intervene. Fear of future losses completes their argument.',
})

scene(6, '1Macc.6.30', 'The separate totals for infantry, cavalry and elephants convey the scale of the royal response.', {
  28: 'The king’s anger draws together court officials and military commanders. A delegation from the fortress has set an army in motion.',
  29: 'Mercenaries from overseas expand the force beyond the king’s own subjects. Their service also depends on his ability to pay.',
})

scene(6, '1Macc.6.39', 'Sunlight on the shields gives a visual counterpart to the sound of the approaching army.', {
  33: 'The king begins before daylight. Trumpets announce the transition from marching toward Judas to preparing for direct combat.',
  35: 'Each elephant forms the center of a unit. The narrator surrounds even one animal with hundreds of mounted and armored men.',
  40: 'High ground and valleys divide the advancing forces. Their orderly movement across uneven ground makes their discipline visible.',
  41: 'Rattling armor reaches people far beyond the battlefield. The narrator briefly lets the inhabitants hear the invasion coming.',
})

scene(6, '1Macc.6.43', 'Eleazar thinks the royal equipment on one elephant tells him where to find the king.', {
  45: 'Eleazar must first cut through the surrounding troops. The description of the elephant’s escort now explains his extraordinary exposure.',
})

scene(6, '1Macc.6.51', 'The king brings the same pressure to bear on the sanctuary after securing Bethsura.', {
  48: 'The royal advance reverses the siege. Judas had surrounded the fortress in Jerusalem, and now his own side faces encirclement.',
  49: 'The land’s year of rest limits fresh produce. With food exhausted inside Bethsura, the defenders accept terms and leave.',
  50: 'A royal garrison replaces the departing defenders. Taking Bethsura secures a position the petitioners had specifically warned about.',
  52: 'The defenders can match the besiegers’ machines for days. Food will prove harder to replace than weapons.',
})

scene(6, '1Macc.5.45', 'The earlier arrival of families from Galaad helps explain the increased demand on Judea’s food stores.', {
  53: 'The seventh year and the arrival of displaced households together exhaust the stores. The city has little prospect of resupply.',
  54: 'Hunger disperses people who held their ground against siege weapons. Only a few remain to protect the holy places.',
})

scene(6, '1Macc.6.63', 'The return to Antioch confirms how far Philip has advanced while Lysias was occupied in Judea.', {
  56: 'Philip returns with an army as well as a royal appointment. Lysias now has a second front to consider.',
  57: 'Lysias mentions dwindling supplies before affairs of state. He can recommend withdrawal without naming his rival before the assembled officers.',
})

scene(6, '1Macc.6.62', 'What the king does on entering Sion reveals how little protection his sworn promise affords.', {
  60: 'Agreement starts among the king and his advisers before the offer reaches the defenders. Both sides have reasons to accept.',
  61: 'The defenders leave cover only after receiving a royal oath. Their trust makes the coming breach especially serious.',
})

scene(7, '1Macc.7.1', 'Demetrius reaches the coast with few followers. The royal army’s change of allegiance makes his rapid rise possible.', {
  2: 'As Demetrius enters his ancestral palace, soldiers seize the young king and his guardian. Power has already changed hands.',
  3: 'Demetrius refuses even to see the captives. The army takes the hint without receiving an explicit order to kill.',
  4: 'The brief account places two deaths beside an enthronement. The soldiers who guarded the old regime now secure its replacement.',
})

scene(7, '1Macc.7.5', 'Alcimus came to court seeking the very office he now receives from the king.', {
  7: 'The petition asks for an investigator while assuming he will punish Judas. The accusation has already supplied the desired verdict.',
  9: 'The king gives Alcimus both the priesthood and a commission to retaliate. Those two roles will make trust dangerous.',
})

scene(7, '1Macc.7.13', 'The Assideans seek peace with the same delegation whose assurances Judas distrusts.', {
  10: 'The delegation brings friendly messages under military escort. Readers learn at once that the peaceful language conceals hostile intentions.',
  11: 'Judas and his brothers weigh visible troops against spoken promises. The size of the force settles their judgment.',
  14: 'Descent from Aaron seems to guarantee a priest’s honesty. The Assideans expect sacred ancestry to restrain political violence.',
})

scene(7, '1Macc.7.17', 'The lament over blood shed around Jerusalem gives a scriptural voice to those betrayed after accepting peace.', {
  15: 'The oath explicitly includes friends of the negotiators. Its breadth makes the coming breach harder to excuse as a misunderstanding.',
  16: 'Threescore means sixty. Their deaths in a single day immediately overturn the confidence placed in a priest’s sworn word.',
  18: 'The whole population draws a conclusion about justice. A broken oath destroys the possibility of trusting future negotiations.',
})

scene(7, '1Macc.7.25', 'Alcimus eventually returns to court because royal appointment and military support cannot secure his position.', {
  20: 'Bacchides withdraws personally but leaves troops behind. The high priest now administers the territory with armed royal support.',
  21: 'Keeping the priesthood requires continued effort. A title granted at court has failed to win acceptance at home.',
  22: 'The narrator describes the people gathering around Alcimus by the harm they do. His new authority attracts local allies.',
  23: 'Judas judges violence by fellow Israelites especially grievous. The account turns from foreign intervention toward conflict within the community.',
  24: 'Patrols through the districts keep the defectors from moving freely. “Coasts” here means the surrounding territory.',
})

scene(7, '1Macc.7.31', 'Once the plan to capture Judas fails, Nicanor openly takes the field against him.', {
  27: 'The same combination of friendly language and a large army returns. Nicanor follows the pattern set by the earlier delegation.',
  28: 'A promise to bring only a few attendants anticipates the obvious objection to meeting a commander with a large force.',
  29: 'The peaceful greeting and the preparations for seizure occur together. Judas is most exposed at the moment of apparent reconciliation.',
  30: 'Seeing one another face to face had been Nicanor’s proposal. Judas now refuses the very contact that would permit his arrest.',
})

scene(7, '1Macc.7.33', 'The priests first approach Nicanor to show him offerings made on the king’s behalf.', {
  35: 'Nicanor makes the temple’s survival depend on surrendering Judas. His hope of returning safely accompanies a threat to burn it.',
  36: 'The priests move inside and stand before the altar. They appeal to God from the very place under threat.',
  37: 'Their prayer enacts the purpose they describe. By calling on God here, they show what burning the house would destroy.',
})

scene(7, '1Macc.7.41', 'Judas recalls the blasphemy of Sennacherib’s envoys as a precedent for asking God to judge Nicanor.', {
  39: 'Reinforcements join Nicanor near Bethoron, where Judas once defeated another superior force. The narrator next counts Judas’s smaller company.',
  42: 'Judas asks for a public judgment. Survivors should understand that Nicanor’s offense concerned the sanctuary as well as the army.',
})

scene(7, '1Macc.7.49', 'The thirteenth of Adar becomes an annual commemoration of the day Nicanor fell.', {
  43: 'The man who threatened the temple dies first. The account supplies an exact date that the people will remember together.',
  44: 'The soldiers abandon their weapons when they see their commander dead. His fate determines the course of the battle.',
  48: 'A spontaneous day of rejoicing comes before the formal decision to keep its anniversary. Celebration begins among the people.',
})

scene(8, '1Macc.8.1', 'Judas hears these reports as a prospective ally weighing the benefits of Roman friendship.', {
  10: 'Captivity, lost land and ruined defenses explain the fear Rome inspires. Even this admiring report records the suffering of conquered families.',
  11: 'Islands as well as kingdoms fall within Roman reach. Distance offers little protection in the stories reaching Judas.',
  12: 'Rome’s reputation has two uses for Judas. Loyalty could protect an ally, and fear of Rome could deter an enemy.',
})

scene(8, '1Macc.8.31', 'The Roman message to Demetrius repeats the envoys’ image of a burdensome yoke.', {
  17: 'Judas entrusts two named representatives with a different kind of mission. The next advance depends on speaking before foreign officials.',
  18: 'A yoke harnesses an animal for work. Here the image describes the burden of living under Greek royal power.',
  19: 'The narrator pauses over the distance to Rome. At last the envoys enter the council chamber described in earlier reports.',
  20: 'The speakers name their authority in widening circles, from Judas through his brothers to the people. They seek formal recognition.',
})

scene(8, '1Macc.8.21', 'The senators’ favorable reception becomes a lasting written record that can be kept in Jerusalem.', {
  22: 'Engraving the reply on metal makes the terms durable. People far from the negotiations can consult the agreement themselves.',
  23: 'The treaty begins with a wish that neither party will need the military help it is about to promise.',
})

scene(8, '1Macc.8.28', 'The list of grain, weapons, money and ships shows the practical resources at stake in wartime cooperation.', {
  24: 'The first contingency includes an attack on Rome’s existing allies. The agreement could draw Judea into conflicts far from home.',
  25: 'Wholehearted aid is promised, but circumstances govern its form. The treaty leaves the size of any contribution unspecified.',
  27: 'The direction of assistance reverses. Rome accepts the same qualification about what circumstances permit when the Jewish people need help.',
})

scene(8, '1Macc.8.31', 'The general terms are followed by a specific warning about how Demetrius treats Rome’s new allies.', {
  29: 'The concluding formula identifies the Jewish people as the treaty partner. The agreement extends beyond the lifetime of its envoys.',
  30: 'A provision for amendments anticipates changing circumstances. Later additions or deletions can themselves become binding terms.',
  32: 'A renewed complaint would trigger the threatened intervention. The chapter ends with Rome warning of war on land and sea.',
})

scene(9, '1Macc.9.4', 'The count of royal infantry and cavalry explains the shock in the smaller camp.', {
  3: 'The army reaches Jerusalem in the first month. The precise date introduces the campaign that will end Judas’s leadership.',
  5: 'Three thousand picked soldiers recall the force at Emmaus. This time their number will shrink before the fighting begins.',
  6: 'Fewer than a third remain. Even handpicked men can lose confidence when they see the size of the opposing army.',
})

scene(9, '1Macc.9.10', 'Judas and his companions both invoke their brothers, yet draw opposite conclusions about whether to withdraw.', {
  8: 'The conditional wording betrays uncertainty. Judas calls the remaining men to stand without the assurance heard in earlier speeches.',
  9: 'The soldiers propose regrouping with relatives for another battle. Their argument treats survival today as a duty to tomorrow’s fighters.',
})

scene(9, '1Macc.9.12', 'The position of Bacchides on the right explains where Judas concentrates his attack.', {
  11: 'Cavalry divides while archers and slingers move forward. The description prepares readers to follow two wings acting independently.',
  13: 'The cry from Judas’s small force answers the trumpets. The armies remain engaged for an entire day despite unequal numbers.',
  14: 'Judas gathers his most determined men against the strongest wing. Success there could threaten the enemy commander himself.',
})

scene(9, '1Macc.9.15', 'Pursuit of the defeated right wing exposes Judas to attack from behind.', {
  16: 'The left wing watches its partners retreat and turns on the pursuers. The advantage changes hands in one movement.',
  17: 'Losses mount on both sides. The narrator momentarily holds their common suffering in view before naming one particular death.',
})

scene(9, '2Sam.1.19', 'David’s lament for Saul and Jonathan also asks how the mighty have fallen.', {
  20: 'Burial belongs to the brothers in Modin, but mourning extends to all Israel and lasts for days.',
  21: 'The mourners put rescue and death in the same question. The man who saved so many could himself fall.',
})

scene(9, '1Macc.9.26', 'The hunt for Judas’s friends shows how the new local authorities use their power.', {
  23: 'Opponents who had kept out of sight now raise their heads. The loss of one leader changes behavior across Israel.',
  25: 'Bacchides promotes local men the narrator condemns. He can now pursue opponents through officials who know their neighbors.',
})

scene(9, '1Macc.9.28', 'The friends of Judas gather under threat to choose someone who can take his place.', {
  29: 'The speakers first acknowledge that no one matches Judas. Their choice begins with grief over an irreplaceable brother.',
  30: 'Jonathan receives both political and military responsibility. His authority comes through the expressed choice of his brother’s companions.',
  31: 'Acceptance completes the transfer. Jonathan now stands where Judas once stood when he succeeded their father.',
  32: 'News of the appointment immediately makes Jonathan a target. His first task as leader will be keeping the group alive.',
})

scene(9, '1Macc.9.42', 'The narrator explicitly identifies vengeance for John as the purpose of the attack on the wedding party.', {
  36: 'The children of Jambri are a family group. They intercept John while he is carrying out his brother’s assignment.',
  38: 'Remembering John’s blood prompts a planned ambush. The brothers turn a report about a wedding into an opportunity for revenge.',
  39: 'Musicians and armed men accompany the bridegroom. From hiding the brothers can see a procession prepared for celebration.',
  40: 'The ambush leaves wounded people behind and sends survivors into the hills. The attackers take the procession’s possessions.',
  41: 'The same gathering that began with instruments ends in cries of grief. Vengeance has carried bereavement into another family.',
})

scene(9, '1Macc.9.48', 'The Jordan that seems to trap the men eventually provides a route of escape.', {
  43: 'Another Sabbath attack catches the family near water. Jonathan must act under circumstances that once proved fatal to other refugees.',
  45: 'The list of marshes, banks and woods traces the failed search for an exit. Every ordinary route seems closed.',
  46: 'Jonathan urges a cry to heaven when there is nowhere to turn on earth. The men enter battle immediately afterward.',
  47: 'The commanders come within striking distance. A backward movement saves Bacchides and leaves Jonathan facing the river.',
})

scene(9, '1Macc.9.50', 'The string of fortified towns shows Bacchides changing how he exercises control after the fighting at the Jordan.', {
  49: 'A thousand casualties accompany the withdrawal to Jerusalem. Bacchides still has enough power to organize an extended occupation.',
  51: 'Troops stationed in the towns turn their walls into bases for repeated operations against the surrounding population.',
  52: 'Adding food stores to the garrisons equips them for long stays. The Jerusalem fortress remains central to the network.',
})

scene(9, '1Macc.9.55', 'The high priest loses the power of speech while carrying out his order against the sanctuary wall.', {
  56: 'The account ends with Alcimus in torment. The narrator places his death immediately after the interruption of the demolition.',
  57: 'Bacchides leaves on learning of his ally’s death. Two years of quiet follow the disappearance of both men from Judea.',
})

scene(9, '1Macc.9.69', 'Bacchides will turn on the very advisers who encouraged his return.', {
  58: 'Jonathan’s peaceful life gives his opponents a reason to act. They assume men who feel secure can be captured overnight.',
  59: 'The local council carries its plan directly to Bacchides. Renewed intervention begins with an invitation from inside the country.',
  60: 'Secret letters fail because the targets learn the plan. Surprise was the indispensable element of the proposed night attack.',
})

scene(9, '1Macc.9.62', 'Repairs to the desert stronghold give the brothers a defensible position after the plot against them fails.', {
  63: 'Bacchides must gather troops and contact local allies openly. A concealed operation has become a public campaign.',
  64: 'The promised single night stretches into many days. The besiegers have to build machines against the repaired defenses.',
  65: 'Jonathan entrusts the city to Simon while he moves outside. The brothers can now resist from two directions.',
  67: 'Simon takes the defenders beyond the walls to burn the siege machines. Days of enemy construction disappear in the sortie.',
  68: 'The failed assault completes the collapse of the plan that brought Bacchides back. His anger will turn toward its authors.',
})

scene(9, '1Macc.9.73', 'The peace settlement opens a new role for Jonathan as a judge among his people.', {
  70: 'Jonathan learns that Bacchides wants to leave. He uses the opening to seek both peace and the return of captives.',
  71: 'The oath binds Bacchides for his lifetime. The man once determined to kill Jonathan now promises him personal safety.',
  72: 'Returned prisoners give immediate substance to the oath. The narrator looks ahead to confirm that Bacchides never comes back.',
})

scene(10, '1Macc.10.3', 'The unexpected letter of peace from Demetrius accompanies military preparations against a rival claimant.', {
  2: 'Alexander’s reception at Ptolemais threatens Demetrius’s throne. A dispute between kings will soon give Jonathan new influence.',
  4: 'Demetrius fears an alliance between Jonathan and Alexander. Acting first matters because yesterday’s enemy could decide tomorrow’s contest.',
  5: 'The king recognizes that Jonathan has personal and national reasons for distrust. The memory of Judas still matters at court.',
})

scene(10, '1Macc.9.53', 'Bacchides once held the sons of leading families in Jerusalem as security for their parents’ conduct.', {
  6: 'The king authorizes a former opponent to raise troops and make weapons. Releasing hostages gives the offer immediate substance.',
  7: 'Reading aloud before both citizens and garrison prevents conflicting versions of the orders. Both sides hear who now has authority.',
  9: 'Jonathan returns the hostages to their parents. Families experience the change in royal policy before any battle between the kings.',
})

scene(10, '1Macc.10.11', 'Work on the walls shows what Jonathan can now do with Jerusalem as his base.', {
  10: 'Jonathan moves from judging at Machmas to rebuilding Jerusalem. His place of residence marks a change in political authority.',
  12: 'Garrisons once installed to control the countryside abandon their posts. Jonathan’s new authority has effects far beyond the capital.',
  13: 'The soldiers go back to their own countries. Their departure reveals how much the occupation depended on troops from elsewhere.',
  14: 'Bethsura remains an exception. Israelites estranged from the law still need a fortified place where they can find protection.',
})

scene(10, '1Macc.10.20', 'Alexander offers the high priesthood and a formal place among the king’s friends.', {
  15: 'Alexander hears of the brothers’ hardships alongside their victories. Their record of resistance now recommends Jonathan to a king.',
  16: 'A question about finding Jonathan’s equal exposes his bargaining power. Two rival kings now want the same ally.',
  17: 'The narrator moves from the king’s private calculation to his official words. Jonathan will receive a carefully worded invitation.',
  19: 'Power qualifies Jonathan for royal friendship in Alexander’s eyes. The praise prepares him for an offer that includes obligations.',
})

scene(10, '1Macc.10.23', 'Demetrius admits that Alexander has beaten him to the alliance he wanted.', {
  22: 'News of Jonathan’s appointment brings grief to Demetrius. His early concessions have failed to guarantee loyalty.',
  24: 'Demetrius plans to compete through titles and gifts. The purpose emerges before the letter begins, securing military help.',
})

scene(10, '1Macc.10.29', 'The first exemptions turn a general offer of generosity into specific relief from tribute and taxes.', {
  27: 'The letter praises loyalty as an established fact. That courteous language makes continued support sound like the natural response.',
  28: 'The offer has two parts. Demetrius promises to stop collecting certain payments and to give resources from his own treasury.',
})

scene(10, '1Macc.10.34', 'The preceding list defines the sacred days and surrounding dates on which the proposed protection would apply.', {
  35: 'The broad ban on interference would protect worshippers from demands during festivals. Its scope depends on the calendar just given.',
})

scene(10, '1Macc.10.46', 'Jonathan and the people later reject these promises because of their past experience with Demetrius.', {
  38: 'The proposed transfer would bring three districts under the high priest. Religious office would carry authority over additional territory.',
  40: '“Sickles” here means shekels of silver. The proposed payment would recur annually from funds the king claims as his own.',
  44: 'Demetrius offers royal income for sanctuary repairs. The treasury that financed military intervention would now pay for restoration.',
  45: 'The offer extends to defenses across Judea. The king promises to finance walls that could also resist his own troops.',
})

scene(10, '1Macc.10.50', 'The death of Demetrius resolves the contest that gave Jonathan a choice of royal allies.', {
  47: 'The people judge Alexander by his earlier pursuit of peace. Their continued support rests on how they remember his conduct.',
  48: 'The scene shifts from competing letters to neighboring camps. Alexander now brings his army within striking distance of his rival.',
  49: 'Close pursuit denies the fleeing army time to recover. The account still leaves the fate of Demetrius himself open.',
})

scene(10, '1Macc.10.51', 'Alexander sends his account of victory to Egypt as the opening move in marriage negotiations.', {
  52: 'Alexander speaks of returning to his ancestral throne. His choice of words presents a contested succession as recovery of an inheritance.',
  53: 'The same throne belongs to Demetrius in this sentence. Defeating its occupant supplies Alexander with a second claim to rule.',
  54: 'Alexander proposes making an ally into a father-in-law. His promised gifts recognize both the king and his daughter.',
})

scene(10, '1Macc.10.1', 'Ptolemais was the city that first received Alexander as king. It now hosts public recognition from Egypt.', {
  55: 'Ptolemy echoes Alexander’s language about his fathers. Acceptance of the marriage proposal begins with recognition of his son-in-law’s claim.',
  56: 'The Egyptian king specifies a face-to-face meeting. Written consent will be followed by a public transfer of the bride.',
  57: 'Cleopatra enters the story by name as she travels from Egypt with her father. The date fixes a new royal alliance.',
  58: 'The public splendor of the wedding advertises friendship between two courts. The narrator records the kings’ actions throughout.',
})

scene(10, '1Macc.10.64', 'The accusers flee when they see public evidence of the standing Jonathan enjoys with Alexander.', {
  59: 'Alexander’s invitation brings Jonathan into the company of two kings. The wedding becomes an occasion for political recognition.',
  60: 'Jonathan arrives bearing costly gifts of his own. He can now deal directly with both parties to the new alliance.',
  62: 'A change of clothing gives an unmistakable answer to the accusations. Purple marks Jonathan as a man the king honors.',
  63: 'A proclamation takes the decision beyond the courtroom. Anyone contemplating a new complaint must reckon with the king’s protection.',
})

scene(10, '1Macc.10.67', 'The arrival of the younger Demetrius from Crete interrupts the settlement reached under Alexander.', {
  66: 'Jonathan returns home in peace after his accusers flee. Jerusalem will soon feel the effects of another disputed succession.',
  68: 'Alexander heads back to Antioch in alarm. A son bearing his defeated rival’s name has come to claim the kingdom.',
})

scene(10, '1Macc.10.70', 'Apollonius complains that Jonathan has shown his strength in terrain where the general cannot easily answer him.', {
  71: 'The challenge to prove courage comes with a choice of battlefield. Apollonius wants open ground for his cavalry.',
  73: 'The missing stones and rocks matter because infantry can shelter behind them. Apollonius openly describes the advantage he expects.',
  74: 'Jonathan answers the taunt by selecting troops. Simon joins him, renewing the partnership that frustrated Bacchides.',
})

scene(10, '1Macc.10.77', 'The loss of Joppe draws Apollonius out with cavalry and a large force.', {
  75: 'The closed gates of Joppe reveal where the general already has troops. Jonathan directs his first attack against that position.',
  76: 'Fear opens the gates despite the garrison inside. Jonathan takes the city before the general can bring relief.',
})

scene(10, '1Macc.10.81', 'Jonathan’s order to stand firm exhausts the horses on which Apollonius relies.', {
  78: 'A movement resembling ordinary travel conceals the general’s purpose. He draws Jonathan onto the very plain specified in his challenge.',
  79: 'A thousand riders remain concealed behind the advancing force. Jonathan must face a threat from the rear as well.',
  82: 'Simon waits until the horses tire before attacking the infantry. The brothers’ different roles become clear at the decisive moment.',
})

scene(10, '1Macc.10.83', 'The fugitives entered Dagon’s temple expecting it to shelter them from the fighting.', {
  84: 'The sanctuary becomes a death trap when Jonathan sets it alight. The narrator explicitly includes people who had fled there.',
  85: 'The death toll combines those killed in combat with those burned after fleeing. Both groups count in the reported losses.',
  86: 'Ascalon’s residents meet Jonathan outside their walls with honors. Their welcome follows newsworthy destruction in the neighboring towns.',
})

scene(10, '1Macc.10.89', 'The king rewards Jonathan with a gold clasp associated with royalty and a territorial grant.', {
  87: 'Spoils accompany Jonathan’s army back to Jerusalem. The next reward will come separately from the king he supported.',
  88: 'Victory over a rival’s general increases Jonathan’s standing at court. Alexander’s gratitude will take both symbolic and material forms.',
})

scene(11, '1Macc.11.1', 'The narrator discloses Ptolemy’s ambition before the people welcome him as a visiting relative.', {
  2: 'Alexander’s own orders open the gates to an invader. The marriage meant to secure an alliance makes deception easier.',
  3: 'Leaving soldiers behind turns each ceremonial welcome into a lasting transfer of power. The process repeats from city to city.',
})

scene(11, '1Macc.11.4', 'The ruined temple and roadside graves supply physical evidence for the accusation against Jonathan.', {
  5: 'The narrator distinguishes the facts of the destruction from the accusers’ purpose. Ptolemy’s silence leaves his judgment uncertain.',
  6: 'The greeting at Joppe answers the attempt to discredit Jonathan. The king accepts his company despite what he has seen.',
})

scene(11, '1Macc.11.9', 'The offer of Cleopatra in marriage to Demetrius reveals how Ptolemy intends to replace his former alliance.', {
  11: 'The narrator calls the allegation of attempted murder a slander. Desire for Alexander’s kingdom explains the accusation in this account.',
  12: 'Removing Cleopatra makes the break public. The same daughter whose wedding confirmed one alliance now seals another.',
})

scene(11, '1Macc.11.18', 'Ptolemy survives his victory by only a few days, leaving the throne open to Demetrius.', {
  15: 'Alexander returns from confronting rebellion only to face his father-in-law in battle. Their wedding celebrations now seem very distant.',
  16: 'Alexander seeks safety abroad just as Ptolemy reaches his greatest power. Neither man has long to live.',
  19: 'This is the younger Demetrius. A single line announces the outcome of a struggle that cost two other kings their lives.',
})

scene(11, '1Macc.11.23', 'Jonathan leaves the siege in progress and takes elders and priests with him to meet an angry king.', {
  22: 'Demetrius issues two commands, to stop the siege and appear before him. Jonathan will obey only the summons.',
  24: 'Gifts of clothing and precious metals accompany a dangerous personal visit. The audience begins better than the summons suggested.',
  25: 'Complaints come from Jonathan’s own people. The dispute before the king concerns who can speak with authority for Judea.',
  26: 'By honoring Jonathan before his courtiers, Demetrius preserves the standing granted by kings whose claims he had opposed.',
})

scene(11, '1Macc.11.31', 'A letter within the letter allows Jonathan to see exactly what instructions the king sent his official.', {
  29: 'The king’s consent to Jonathan’s financial proposal now takes written form. The terms can be carried back to Judea.',
  30: 'Demetrius addresses Jonathan as a brother. The diplomatic greeting places a high priest alongside a king in formal correspondence.',
  32: 'The second greeting marks the beginning of the enclosed document. Its instructions now address Lasthenes directly.',
  33: 'The official explanation credits Jewish goodwill for the concessions. Readers have also heard Jonathan offer a large payment.',
})

scene(11, '1Macc.11.35', 'The list of taxes being surrendered gives specific content to the king’s sweeping promise.', {
  36: 'The promise of permanence matters because each new reign has brought fresh negotiations over privileges granted by the last king.',
  37: 'A conspicuous copy on the holy mountain would turn a private exchange of letters into evidence the public could consult.',
})

scene(11, '1Macc.11.38', 'Demetrius dismissed his inherited troops while retaining foreign soldiers. Several parties now exploit the resulting resentment.', {
  40: 'Tryphon offers the boy’s guardian evidence of discontent among soldiers. Even so, obtaining custody of a potential king takes days.',
  41: 'Jonathan asks the king to remove garrisons he previously tried to dislodge by siege. A change at court offers another route.',
  42: 'Demetrius promises greater honors when circumstances permit. That qualification leaves Jonathan without a date for the promised action.',
  43: 'The king who recently dismissed troops now asks Jonathan to supply them. The promised exchange requires immediate help from Judea.',
  44: 'Three thousand men reach Antioch before the promised garrison removals. Jonathan has delivered his part of the bargain first.',
})

scene(11, '1Macc.11.46', 'The crowd controls the streets while the king retreats into his palace.', {
  45: 'The narrator’s vast count of townspeople emphasizes the danger to a king relying on a small force from abroad.',
  47: 'The reinforcements gather around the king and then spread through Antioch. Their movement carries the conflict into the streets.',
  48: 'The report of rescue includes fire, plunder and an enormous death toll. Saving the king devastates his city.',
  49: 'Those who wanted the king dead now appeal to him. He alone appears able to restrain the troops he summoned.',
  50: 'Their short plea defines peace in immediate terms. The attacks on both residents and their city must stop.',
})

scene(11, '1Macc.11.42', 'The earlier promise of help for Jerusalem provides the standard by which the narrator judges Demetrius.', {
  51: 'The soldiers return with praise and spoils. Whether Jerusalem itself will receive the promised relief remains unanswered.',
  52: 'Quiet returns to the kingdom. The king now has the opportunity he said he needed to help Jonathan.',
  53: 'The narrator measures royal conduct against the benefit received. Jonathan’s troops saved the throne, and the king repays him with trouble.',
})

scene(11, '1Macc.11.39', 'Tryphon recognized that discontent among dismissed troops could supply an army for another claimant.', {
  55: 'The soldiers Demetrius sent home return under a rival banner. His own decision has provided the forces that rout him.',
})

scene(11, '1Macc.11.62', 'The agreement with Gaza includes the removal of local sons as hostages to Jerusalem.', {
  61: 'Gaza closes its gates after Ascalon welcomed Jonathan. People living outside the walls bear the first cost of resistance.',
})

scene(11, '1Macc.10.14', 'Bethsura had remained a place of refuge when other strongholds were abandoned.', {
  64: 'The brothers divide responsibilities again. Jonathan heads toward the threat in Galilee while Simon can act closer to home.',
  65: 'Simon surrounds Bethsura for many days. Closing the defenders in eventually brings a request for terms.',
  66: 'Peace allows the occupants to leave but transfers control to Simon. His own troops now hold the fortified city.',
})

scene(11, '1Macc.11.70', 'Only two named officers remain with Jonathan when the surprise attack scatters his force.', {
  68: 'The visible formation on the plain conceals another force in the hills. Jonathan advances toward a battle on two fronts.',
  69: 'The concealed soldiers rise and join the fighting. Their entry explains why the next line records so sudden a collapse.',
  71: 'Torn clothing and earth on the head usually mark grief. Here they accompany a prayer while the battle still hangs undecided.',
})

scene(11, '1Macc.11.72', 'Jonathan’s return to the fight gives his scattered companions a reason to return too.', {
  73: 'The fugitives become pursuers when they see Jonathan’s reversal of the battle. They follow the enemy to its own camp.',
  74: 'Jonathan comes back to Jerusalem after nearly losing his entire command. The final count records losses only among his opponents.',
})

scene(12, '1Macc.8.20', 'The earlier embassy named Judas. His brother now asks the same senate to renew an existing alliance.', {
  3: 'The envoys identify Jonathan by his priestly office. He represents the nation in international affairs as well as in worship.',
  4: 'Letters to officials along the route give Roman friendship an immediate practical effect, safe passage home for the delegation.',
})

scene(12, '1Macc.12.7', 'Jonathan appeals to earlier correspondence addressed to the high priest Onias as evidence of a longstanding relationship.', {
  5: 'The narrator preserves the words sent to Sparta. Readers can now compare Jonathan’s appeal with the older letter copied below.',
  8: 'Jonathan recalls both the treatment of the messenger and the written offer. Hospitality supplies evidence of an earlier welcome.',
  10: 'Time without contact threatens to turn supposed brothers into strangers. Renewal here begins simply by resuming correspondence.',
})

scene(12, '1Macc.12.11', 'Remembering the Spartans during sacrifices gives the letter’s language of brotherhood a religious expression.', {
  12: 'Sharing another people’s joy counts as a mark of kinship. The next sentence turns to Jerusalem’s own troubles.',
  14: 'The writers carefully explain their silence during wartime. They want their allies to understand it as consideration for them.',
  15: 'Help from heaven explains how the people survived without summoning their allies. The writers give God credit amid diplomatic negotiations.',
})

scene(12, '1Macc.12.2', 'The instructions to write to Sparta belong to a wider effort to renew external friendships.', {
  16: 'Naming the two envoys establishes who can speak for Jonathan. Their commission to Rome also appears in Sparta’s letter.',
  17: 'One delegation carries two messages. The Romans hear about an alliance, while the Spartans hear an appeal to brotherhood.',
  18: 'The request is modest but essential. An answer from Sparta would end the long silence that prompted the letter.',
})

scene(12, '1Macc.12.21', 'The enclosed letter claims common descent from Abraham as the basis of kinship between the two peoples.', {
  20: 'The greeting changes both sender and recipient. The reader is now hearing the older correspondence between Arius and Onias.',
  22: 'Arius asks for news of their welfare. Jonathan’s own request for a reply follows the pattern of this older letter.',
})

scene(12, '1Macc.12.29', 'Fires visible through the night persuade Jonathan’s men that an abandoned camp still holds an army.', {
  25: 'Jonathan meets the larger force outside his territory. His advance spares the people at home another invasion.',
  26: 'The scouts discover the proposed hour of attack. Their report gives Jonathan daylight in which to prepare for darkness.',
  27: 'Sunset becomes a signal to take up weapons. An outer ring of sentries guards soldiers who are themselves awake.',
  28: 'The attackers learn that surprise has failed. Fires in the camp conceal their decision to withdraw under cover of darkness.',
  30: 'One night’s delay lets the retreating army cross the river. The readiness that protected Jonathan cannot recover the lost time.',
})

scene(12, '1Macc.12.33', 'Simon’s work along the coast complements Jonathan’s movement through the territory around Damascus.', {
  32: 'Damascus marks the extent of Jonathan’s progress after the failed pursuit. The account now turns toward his brother’s movements.',
  34: 'Simon acts before the stronghold can pass to Demetrius’s supporters. A garrison secures what the report suggested might be lost.',
  35: 'The return to Jerusalem brings the elders back into deliberation. Defense of the countryside now becomes a collective building project.',
})

scene(12, '1Macc.12.40', 'Tryphon sees Jonathan as a threat to his ambitions for the crown and has already decided to remove him.', {
  41: 'Jonathan brings forty thousand selected troops to Bethsan. This show of strength initially protects him from Tryphon’s design.',
  42: 'Tryphon postpones violence at the sight of the army. The reader has reason to distrust every favor that follows.',
  43: 'Ordering his own troops to obey Jonathan makes Tryphon’s welcome seem decisive. Apparently Jonathan no longer needs separate protection.',
  44: 'Tryphon makes caution look like an unnecessary burden on the people. His question invites Jonathan to dismiss his best protection.',
  45: 'The promised gift includes the city, its officials and military power. Receiving it supposedly requires Jonathan to arrive almost alone.',
})

scene(12, '1Macc.12.49', 'Tryphon sends troops after the contingent in Galilee as soon as Jonathan is in his power.', {
  46: 'Trust takes visible form as the army goes home. The obstacle that prevented Tryphon from seizing Jonathan disappears.',
  47: 'The numbers narrow rapidly. Of the three thousand Jonathan keeps, only one thousand accompany him toward the promised city.',
  48: 'The gates close behind Jonathan rather than against him. Entry into the promised city separates him from all possible help.',
})

scene(12, '1Macc.12.50', 'The soldiers encourage one another when they hear that Jonathan and his escort have fallen.', {
  51: 'The pursuers see men ready to defend themselves and withdraw. The resolve of the survivors succeeds without a recorded battle.',
  52: 'Grief reaches Judea with the returning troops. Readers will soon discover that Jonathan himself remains alive in captivity.',
})

scene(12, '1Macc.13.2', 'Simon answers the surrounding nations’ assumption that Israel has no leader by calling the people together.', {
  53: 'Grief within the community looks like an opportunity to its neighbors. The narrator lets the opponents explain their calculation next.',
  54: 'The threat extends to Israel’s memory. The speakers assume the loss of one leader has ended the whole people’s future.',
})

scene(13, '1Macc.13.12', 'The narrator later shows Jonathan alive in custody. Simon speaks here from what the returning troops believed.', {
  2: 'Simon responds to the people’s fear before confronting Tryphon. Gathering them in Jerusalem makes a common decision possible.',
  3: 'The appeal begins with what the audience already knows. Shared memories of hardship establish Simon’s claim to be heard.',
  4: 'Simon counts himself the last brother left. His words express the extent of the loss as he understands it.',
  5: 'Being the only brother available gives Simon no special claim to safety. He takes their deaths as his example.',
  6: 'The list joins families with the sanctuary. Simon asks his listeners to recognize everyone endangered by the approaching force.',
})

scene(13, '1Macc.9.30', 'The earlier choice of Jonathan as captain supplies a precedent for the people’s recognition of Simon.', {
  7: 'Fear gives way to an answering fire of courage. The first success of Simon’s leadership occurs among the people listening.',
  8: 'Speaking together, the people give Simon the place held by both brothers. Their declaration supplies what the enemy thought Israel lacked.',
  9: 'The answer commits both parties. Simon must take the field, and the people promise to follow his instructions.',
  10: 'The newly appointed commander first turns soldiers into builders. Finishing Jerusalem’s walls has priority over seeking open battle.',
})

scene(13, '1Macc.13.19', 'Delivery of both silver and children tests Tryphon’s stated reason for detaining Jonathan.', {
  14: 'News that Simon can offer armed resistance prompts negotiation. Tryphon now tries to use one brother against the other.',
  15: 'Tryphon describes an ambush as a matter of unpaid accounts. His explanation omits the slaughter of Jonathan’s escort.',
  16: 'Money supposedly settles a debt, while two sons guarantee their father’s future conduct. The demands expose another generation to danger.',
  17: 'Simon recognizes the deception and still agrees. He fears that refusing even a doubtful rescue will cost him public trust.',
  18: 'These words voice the accusation Simon anticipates. The people have yet to make it, but it already shapes his decision.',
})

scene(13, '1Macc.13.22', 'Heavy snow interrupts Tryphon’s attempt to reach the garrison with cavalry during the night.', {
  21: 'The Jerusalem garrison asks specifically for food. Soldiers inside the fortress are becoming dependent on help from beyond the city.',
})

scene(13, '1Macc.13.23', 'Jonathan and his sons die at Bascama before Simon brings his brother home for burial.', {
  24: 'Tryphon’s departure ends the expedition abruptly. For the family left behind, the work of recovering the dead has just begun.',
  25: 'Simon brings Jonathan’s remains to Modin. Burial among their ancestors restores a family connection that captivity had broken.',
  26: 'The people mourn again now that Jonathan’s death is confirmed. A private burial draws a prolonged national response.',
})

scene(13, '1Macc.13.29', 'Carved ships and weapons make the family’s memorial visible and recall the work of those buried there.', {
  27: 'Polished stone on both faces and considerable height make the tomb a public monument. Simon intends it to be seen.',
  30: '“Unto this day” refers to the narrator’s own time. The visible tomb serves as a witness to the family’s story.',
})

scene(13, '1Macc.13.38', 'Royal recognition of Simon’s fortifications becomes part of the agreement with Demetrius.', {
  33: 'Simon stores food as carefully as he builds walls. The hungry garrison in Jerusalem has shown why both matter.',
  35: 'Demetrius answers a request for relief from royal demands. The written response will give Simon evidence of what was granted.',
  36: 'The greeting recognizes Simon as high priest. The elders and the nation also receive the terms in their own names.',
  40: 'The offer of royal service closes the letter. Cooperation with the king remains possible even as fiscal obligations fall away.',
})

scene(13, '1Macc.13.47', 'Simon spares the inhabitants but expels them. Their plea secures their lives at the cost of their homes.', {
  44: 'Men emerge from the siege machine inside the city. What had been a protective wall can no longer keep attackers outside.',
  45: 'Whole families appear on the wall in torn clothing. A defensive position becomes the place from which they plead for peace.',
  46: 'The residents concede wrongdoing and appeal to Simon’s mercy. Their argument depends on his freedom to withhold the full penalty.',
})

scene(13, '1Macc.12.36', 'The plan to separate Jerusalem’s fortress from the city aimed specifically to cut off buying and selling.', {
  49: 'The blockade achieves its intended effect through hunger. The account records deaths inside the fortress before the remaining soldiers surrender.',
})

scene(13, '1Macc.13.52', 'The anniversary preserves the joy of recovering the fortress beside the sanctuary.', {
  51: 'Palms, instruments and hymns replace the noise of siege. The precise date lets later generations remember the entry together.',
})

scene(14, '1Macc.14.1', 'Demetrius entered Media looking for reinforcements against Tryphon. His own captivity reverses the purpose of the expedition.', {
  3: 'The commander delivers a living prisoner exactly as ordered. A king who sought military help is now dependent on another ruler.',
})

scene(14, '1Macc.14.12', 'The picture of families sitting safely under their fruit trees gives household meaning to the celebration of Simon’s rule.', {
  6: 'The poem praises Simon for extending the borders. The diplomatic dispute in the next chapter will question those very gains.',
  8: 'Peace lasts long enough to plant and gather crops. The praise of a commander measures his success by what farmers can do.',
  11: 'Israel’s joy follows the account of well supplied cities. Peace in this portrait includes preparation against renewed attack.',
  13: 'The poem looks from quiet fields toward defeated kings. Ordinary people can rest because powerful opponents have lost their freedom to act.',
})

scene(14, '1Macc.14.4', 'The opening claim that Simon sought his people’s good takes specific form in justice and worship.', {
  14: 'Concern for the downtrodden belongs beside attention to the law. The poet judges leadership by the treatment of vulnerable people.',
  15: 'Increasing the supply of sacred vessels reverses the plunder with which the book began. The sanctuary shares in the recovery.',
})

scene(14, '1Macc.12.1', 'Jonathan renewed the Roman alliance in his own lifetime. His death raises the question of its continuation.', {
  16: 'News of a high priest’s death travels to both foreign partners. Their grief gives the language of friendship personal weight.',
  17: 'Reports present Simon as both priest and effective ruler. Foreign partners know who can now speak for the territory.',
  18: 'Metal tablets preserve an alliance across a third change of leadership. The agreements made by the brothers remain relevant to Simon.',
  19: 'Reading the documents in assembly allows the people represented abroad to hear the reply for themselves.',
})

scene(14, '1Macc.12.16', 'Jonathan’s letter named the same two delegates now recorded by Sparta.', {
  21: 'The Spartans tell Simon how reports of prosperity reached them. The envoys carried news as well as a formal request.',
  22: 'Registration preserves the delegates’ names, fathers and purpose. Later readers can identify exactly which mission the Spartans received.',
})

scene(14, '1Macc.14.26', 'A public inscription answers the question of how to express gratitude to Simon and his family.', {
  25: 'The question includes Simon’s sons before describing their father’s achievements. Public gratitude already extends to the next generation.',
})

scene(14, '1Macc.14.27', 'The date and named gathering introduce an official record that retells events from the community’s perspective.', {
  28: 'Priests, elders, leaders and people hear a common account of the wars. Their presence gives weight to the decision that follows.',
  29: 'The record begins with the whole priestly family. Simon’s authority rests partly on dangers his brothers shared for law and sanctuary.',
  30: '“Laid to his people” records Jonathan’s death. The inscription passes quickly over his captivity to explain the need for another leader.',
  31: 'The danger to the holy places returns immediately after Jonathan’s death. The sequence explains why succession could not wait.',
})

scene(14, '1Macc.14.34', 'The list of fortified towns shows the geographic reach of Simon’s spending on defense.', {
  32: 'The inscription singles out money from Simon’s own resources. Paying and equipping soldiers becomes part of his claim to public gratitude.',
  33: 'Bethsura once held enemy weapons. Replacing its garrison turns a source of danger at the border into protection.',
})

scene(14, '1Macc.14.41', 'The decree records the people’s consent to Simon’s offices while reserving a future role for a trustworthy prophet.', {
  35: 'The people consider conduct as well as victories. The inscription names Simon’s justice and reliability among their reasons for choosing him.',
  37: 'The Jerusalem fortress now serves the city it once threatened. Its new occupants reinforce the protection offered by the walls.',
  38: 'Demetrius confirms a position the people have already granted. The record carefully distinguishes local choice from royal acknowledgment.',
  40: 'News of Roman recognition affects another king’s judgment. Honors shown to Simon’s ambassadors strengthen his position at home.',
})

scene(14, '1Macc.13.42', 'Dating public records under Simon gives a practical example of the authority described in the decree.', {
  42: 'Authority to appoint officers links the sanctuary, public works, weapons and fortresses. Simon can direct several kinds of service together.',
  43: 'Documents bearing Simon’s name and garments of purple and gold make his authority recognizable both in writing and in person.',
  44: 'The restrictions cover assemblies and even clothing. Rival leaders may neither gather independent support nor assume the visible honors of office.',
  45: 'The decree adds a penalty for setting its provisions aside. It leaves the precise punishment unspecified.',
})

scene(14, '1Macc.14.28', 'The public assembly named at the outset becomes the body whose decision authorizes Simon’s offices.', {
  46: 'The account stresses common approval before reporting Simon’s response. The people commit themselves to carrying out the terms they have heard.',
  47: 'Simon accepts responsibility for priesthood, military command and civil leadership together. His reply completes the agreement with the assembly.',
  48: 'A visible inscription in the sanctuary places the decision where worshippers can read it. Authority rests on a public text.',
  49: 'A second copy serves a different audience. The treasury preserves evidence of the settlement for Simon and his sons.',
})

scene(15, '1Macc.15.27', 'The king’s later rejection of Simon’s aid puts these early assurances in a different light.', {
  4: 'Antiochus presents his campaign as redress for ruined cities. He seeks Simon’s support before he has secured his throne.',
  7: 'The promise lets Simon retain the very weapons and strongholds that could limit royal control of Jerusalem.',
  8: 'The release covers arrears and future payments alike. The king offers lasting financial freedom while his own position remains uncertain.',
  9: 'Further honors depend explicitly on recovery of the kingdom. The promise gives Simon a reason to support the claimant now.',
})

scene(15, '1Macc.15.11', 'Tryphon retreats along the coast to Dora as support passes to Antiochus.', {
  10: 'Troops change allegiance as Antiochus enters his ancestral territory. Tryphon rapidly loses the means to defend his claim.',
  12: 'The account briefly takes Tryphon’s viewpoint. The desertion of his troops tells him why flight has become necessary.',
  13: 'The large totals for soldiers and cavalry measure how sharply the balance has turned against the fugitive inside Dora.',
  14: 'To invest a city means to surround it. Ships close the sea route that troops on land cannot block.',
})

scene(15, '1Macc.14.24', 'Simon’s costly gift to Rome reappears in the consul’s official account of the embassy.', {
  17: 'The consul identifies both Simon and the people as senders. Rome understands the embassy as renewal of an existing friendship.',
  18: 'The exact weight makes the scale of the gift part of the public record. The shield carries a diplomatic message.',
  19: 'Rome asks other rulers to withhold support even from third parties attacking Judea. Protection would extend beyond preventing direct invasion.',
  20: 'The consul formally records acceptance of the shield. The gift has completed the journey described when Simon dispatched his delegation.',
  21: 'The letter asks foreign rulers to return fugitives to Simon. The stated standard for punishment is the Jewish people’s own law.',
})

scene(15, '1Macc.15.28', 'The demand for three strategic sites explains why Antiochus no longer welcomes Simon’s help.', {
  26: 'Simon offers troops, precious metals and supplies for the siege. The older word “furniture” here refers to equipment.',
  29: 'The king describes territorial expansion as devastation of his own realm. The achievements celebrated in Jerusalem receive an opposite judgment.',
  31: 'The alternative to surrender totals a thousand talents. Half covers the towns and half the claimed damage and lost revenue.',
})

scene(15, '1Macc.15.35', 'Simon offers a smaller payment for Joppe and Gazara while maintaining his claim to the land.', {
  32: 'The envoy sees Simon’s wealth before delivering a demand for silver. The impression will travel back to court with the answer.',
  33: 'Simon changes the question from present possession to ancestral inheritance. He argues that an earlier injustice explains the disputed boundaries.',
  34: 'The opportunity is new in Simon’s account, while the right is old. This distinction supports his refusal to surrender the territory.',
  36: 'The envoy reports both Simon’s words and the wealth he witnessed. His anger becomes the king’s anger on hearing the report.',
})

scene(15, '1Macc.15.39', 'The king assigns the campaign in Judea to Cendebeus while personally pursuing Tryphon.', {
  40: 'The threatened war begins with prisoners and deaths in Judea. Building Gedor gives the raids a more permanent base.',
  41: 'Horsemen stationed at Gedor can reach roads through Judea. Travelers now face the effects of a failed negotiation between rulers.',
})

scene(16, '1Macc.16.3', 'An aging Simon entrusts his sons with the work he and his brothers have carried since youth.', {
  2: 'Simon speaks to two sons about his own brothers. A generation that fought together prepares another pair to share responsibility.',
})

scene(16, '1Macc.16.6', 'The commander crosses first when his men hesitate, giving them an example they can follow.', {
  5: 'A running stream separates the armies. Before the men can face the cavalry they must overcome their fear of crossing.',
  7: 'Simon’s sons have horsemen of their own but face many more. Their formation places mounted troops among the infantry.',
})

scene(16, '1Macc.16.15', 'A feast in a private fortress gives the ambitious commander access to Simon and two sons together.', {
  11: 'Ptolemee here is the wealthy commander at Jericho, identified by his father Abobus. A local official becomes the next threat.',
  12: 'The family relationship explains why Simon might trust his host. It also makes the coming betrayal an act against relatives.',
  13: 'The narrator traces the plot to pride. Control of one district no longer satisfies a man who wants the whole country.',
})

scene(16, '1Macc.16.17', 'The narrator judges the murder as repayment of kindness with evil. The next moves reveal the expected political reward.', {
  18: 'Ptolemee offers the king towns and tax revenue in exchange for troops. Murder alone has failed to secure the country.',
  19: 'Two messages go out with different aims. Assassins are to remove John while gifts attract the allegiance of officers.',
  20: 'The plot reaches from Jericho to Jerusalem. Control of the temple mountain matters alongside possession of the capital.',
})

scene(16, '1Macc.16.16', 'The first attack succeeded because Simon and his sons had no warning of the armed men inside.', {
  21: 'One runner reaches Gazara ahead of the killers. John learns of his family’s deaths and his own danger together.',
  22: 'Fear leads John to act quickly. Advance knowledge lets the intended victim seize the men sent to kill him.',
})

scene(16, '1Macc.16.24', 'The last verse directs readers to the record of John’s high priesthood for the continuation of his story.', {
  23: 'The closing list places construction beside military achievements. John will inherit the family’s responsibility for rebuilding as well as defending.',
})
