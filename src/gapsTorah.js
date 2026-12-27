// Verse numbers and names follow the bundled Douay–Rheims. Within a passage
// each entry has its own observation and shares a related reading.
const guides = {}
export function book(code, name, number, entries) {
  return (chapter, companion, why, lines) => {
    const ref = typeof companion === 'number' ? [code, chapter, companion].join('.') : companion
    const source = 'Douay–Rheims · ' + name + ' ' + chapter
    const url = 'https://drbo.org/chapter/' + number + String(chapter).padStart(3,'0') + '.htm'
    for (const [verse, note] of Object.entries(lines)) {
      entries[[code, chapter, verse].join('.')] = [note, ref, why, source, url]
    }
  }
}

const ex = book('Exod', 'Exodus', '02', guides)
ex(1, 1, 'Each name stands for a whole household that came to Egypt with Jacob.', {
  2: 'Levi appears quietly among his brothers. His family will give Israel both Moses and Aaron.',
  4: 'These four names complete the roll of brothers who came down to Egypt. Joseph was already there.'
})
ex(4, 17, 'God sends Moses back with the very staff he used to show him the sign.', {
  2: 'Moses has asked how anyone will believe him. God begins with something the shepherd already carries in his hand.'
})
ex(4, 'Exod.3.16', 'At the burning bush the Lord had told Moses to gather Israel’s elders first.', {
  29: 'Moses and Aaron first appear together before Israel’s elders. The brothers will face Pharaoh together only after this meeting.'
})
ex(5, 21, 'The foremen blame the brothers for putting their lives in danger.', {
  15: 'The Israelite foremen still call themselves Pharaoh’s servants. They appeal for justice to the ruler who ordered their punishment.',
  18: 'Pharaoh holds the brick quota steady while adding the work of collecting straw. The foremen cannot negotiate any relief.',
  20: 'The brothers are waiting outside. As the foremen leave Pharaoh, their anger finds a new target.'
})
ex(5, 'Exod.6.1', 'God answers Moses by promising that Pharaoh himself will drive Israel out.', {
  23: 'Moses measures his mission by what has happened to the people. So far, speaking for God has increased their suffering.'
})
ex(6, 20, 'The family record eventually reaches the birth of the two brothers sent to Pharaoh.', {
  15: 'The list follows Jacob’s sons in birth order. It pauses to record that Saul’s mother came from Chanaan.',
  17: 'Gerson’s two sons head families of their own. Moses and Aaron will come through Gerson’s brother Caath.',
  19: 'Merari completes the three branches of Levi. The record now returns to Amram to follow one household more closely.',
  21: 'Core belongs to the family of Isaar, brother of Amram. His later challenge to Moses comes from within the family.',
  22: 'Mizael and Elizaphan are relatives of Aaron. In Leviticus 10 they will carry away the bodies of his sons.'
})
ex(6, 30, 'Moses still doubts that Pharaoh will listen to a man who speaks as he does.', {
  29: 'After the family record, God renews the commission. Moses must deliver the whole message, even to a king.'
})
ex(7, 4, 'God has warned the brothers that Pharaoh will refuse to listen.', {
  6: 'The doubled statement of obedience answers Moses’ earlier objections. The brothers act before they see any change in Pharaoh.'
})
ex(7, 'Exod.8.1', 'The next demand for release comes after this full week.', {
  25: 'A week passes between the blow against the river and the next warning. Pharaoh has time to reconsider.'
})
ex(8, 32, 'Even after the flies disappear, Pharaoh again refuses to let the people go.', {
  25: 'Pharaoh now allows sacrifice on one condition. Keeping worship inside Egypt would leave the people under his control.',
  27: 'The three days of travel explain why local worship cannot settle the dispute. Moses insists that God determines the journey.',
  30: 'Moses keeps his side of the agreement by praying for relief before Pharaoh has released anyone.'
})
ex(9, 29, 'Moses explains what the end of the storm will show about the Lord’s authority over the earth.', {
  23: 'The staff points to heaven, but the lightning reaches the ground. The storm brings danger to everything left in the fields.',
  26: 'The storm stops short of Gessen, where Israel lives. The account draws a precise boundary around the damage.'
})
ex(10, 20, 'Pharaoh’s refusal to release Israel follows the removal of the locusts.', {
  16: 'Pharaoh admits he has wronged both God and the brothers. The locusts have brought him to this admission with unusual speed.'
})
ex(10, 23, 'Egyptians cannot see one another, while Israel’s homes have light.', {
  22: 'For three days darkness brings Egypt to a standstill. The next verse measures the darkness by what people cannot do.'
})
ex(10, 26, 'Moses explains why the people must bring every animal with them.', {
  24: 'Pharaoh now allows the children to leave. Holding back the flocks would still give him control over Israel’s sacrifice.'
})
ex(12, 11, 'The diners dress for departure and eat in haste on the night of the Lord’s passage.', {
  10: 'The lamb belongs to the meal of this single night. No household may save part of it for breakfast.',
  21: '“Phase” means Passover. Moses gives the elders a task that each family must carry out in its own home.'
})
ex(12, 17, 'The feast marks the very day on which God brought Israel out of Egypt.', {
  20: 'The rule follows people into every home. What a family eats for a week will help it remember the exodus.'
})
ex(12, 27, 'The answer tells how God spared the homes of Israel when he struck Egypt.', {
  26: 'The ritual makes room for a child’s question. Parents will have to explain the rescue that gives these actions meaning.'
})
ex(12, 36, 'The narrator attributes the Egyptians’ willingness to give to the Lord’s favor.', {
  35: 'The former brickmakers now ask the Egyptians for valuables and clothing. Israel leaves with more than the clothes it wears.'
})
ex(12, 48, 'A newcomer can celebrate Passover after the men of his household receive circumcision.', {
  38: 'A mixed crowd travels with Israel. The presence of newcomers helps explain the coming question of who may share Passover.',
  43: 'The first rule draws a boundary around the Passover table. A later clause explains how a foreign household can enter.',
  45: 'Working for an Israelite family or lodging nearby does not by itself qualify someone to share the Passover lamb.',
  47: 'The meal takes place in separate homes, yet the obligation belongs to the whole assembly of Israel.',
  49: 'The proselyte is a newcomer who has joined the people. Birthplace gives no exemption or special privilege at Passover.',
  50: 'The account closes the instructions by naming the whole people as those who carried them out under Moses and Aaron.'
})
ex(13, 2, 'God claims the firstborn of both people and livestock as his own.', {
  1: 'A fresh word to Moses turns attention from the firstborn who died in Egypt to those who survived in Israel.'
})
ex(13, 8, 'A parent tells a child what the Lord did for “me” in bringing Israel out.', {
  6: 'Seven days of eating the same kind of bread lead up to a feast dedicated to the Lord.',
  10: '“From days to days” points to the feast’s regular return. Each generation gets its own occasion to tell the story.'
})
ex(14, 20, 'The cloud keeps the two camps apart through the night.', {
  19: 'The guide becomes a rear guard. Angel and cloud move behind Israel to face the danger coming from Egypt.'
})
ex(14, 28, 'The waters return over the very army that followed Israel into the sea.', {
  22: 'The walls of water frame a path wide enough for the people to walk through on dry ground.',
  23: 'The pursuing army takes the route opened for Israel. Horses and chariots now depend on the sea remaining open.',
  29: 'After the account of the drowning, the narrator repeats the image of two walls to bring Israel safely back into view.'
})
ex(16, 12, 'Meat in the evening and bread in the morning will identify the one who feeds Israel.', {
  6: 'Hunger has made Israel question the exodus. The evening meal will remind the people who brought them out.',
  11: 'God speaks just after the people see glory in the cloud. His first concern is the complaint about hunger.'
})
ex(16, 18, 'Measuring the gathered manna shows that each person has enough to eat.', {
  17: 'The unequal amounts gathered make sense once the portions are measured against the needs of the people eating.',
  32: 'A gomor is the measure used for a person’s ration. One day’s portion will tell future generations how Israel ate.'
})
ex(16, 29, 'God provides twice the usual amount on the sixth day so the people can rest.', {
  30: 'For a people who must gather food each morning, staying home on the seventh day requires trust in yesterday’s provision.'
})
ex(17, 6, 'Moses strikes the rock in front of the elders, and water comes out for the people.', {
  4: 'The argument over drinking water has become a threat to Moses’ life. His prayer asks how to lead people who might kill him.',
  5: 'The staff that struck the Nile will now bring drinking water. The elders go with Moses as witnesses.'
})
ex(17, 11, 'The fortunes of the battle change with the raising and lowering of Moses’ hands.', {
  13: 'Josue is Joshua. The account credits his sword after showing how much the men fighting below depend on the hill above.'
})
ex(18, 22, 'Jethro proposes local judges for ordinary disputes and reserves the difficult cases for Moses.', {
  15: 'Moses sees a search for God’s judgment in the long line of people. Jethro also sees an exhausted judge.',
  16: 'Every dispute gives Moses two jobs. He decides the immediate case and teaches the rule that applies to it.',
  24: 'The man who teaches Israel the law accepts practical instruction from his own father-in-law about sharing the work.'
})
ex(19, 9, 'God wants the people to hear him speak to Moses so they can trust their messenger.', {
  11: 'The appointed third day gives the whole camp time to prepare for a meeting that everyone will witness.',
  14: 'Moses descends so the people can prepare. Washing even their clothes gives a physical form to their readiness.',
  16: 'The morning arrives on schedule. Thunder and a trumpet reach the camp even as the cloud hides the mountain.'
})
ex(19, 21, 'The Lord sends Moses back to warn the people against crossing the boundary.', {
  17: 'Standing at the foot of Sinai lets the people meet God together while respecting the limit set on their approach.',
  20: 'The Lord descends before Moses climbs. Even at the summit, Moses comes only when the Lord calls him.',
  25: 'Moses carries the warning downhill to Israel. The next voice the people hear will be the one giving the commandments.'
})
ex(20, 'Gen.2.3', 'Genesis describes God blessing and making holy the day on which he rested.', {
  11: 'The command gives human work the rhythm of creation. Rest on the seventh day belongs to the pattern God blessed.'
})
ex(21, 5, 'The servant names his love for his wife and children when he declines release.', {
  4: 'This law of slavery can separate a man from his family. That cost weighs heavily on the choice that follows.'
})
ex(21, 10, 'The previous verse lists what the woman is still owed if another wife enters the household.', {
  11: 'Failure to meet those obligations frees the woman without payment. She owes no purchase price for her release.'
})
ex(21, 19, 'The injured man’s recovery leaves the assailant responsible for lost work and medical costs.', {
  18: 'The injury leaves a man alive but unable to work. The case asks who must bear the cost of recovery.'
})
ex(21, 24, 'The preceding examples match the response to the particular injury inflicted.', {
  25: 'The repeated word “for” measures each penalty against the harm done, placing a limit on escalation after an injury.'
})
ex(21, 26, 'Destruction of an eye likewise requires the owner to release the injured person.', {
  27: 'Even the loss of one tooth costs the owner his claim over the enslaved person, whether male or female.'
})
ex(21, 29, 'An owner who ignored warnings about a dangerous ox shares responsibility for the death it causes.', {
  31: 'The same judgment applies when the ox kills a child. Both sons and daughters receive the protection of this rule.'
})
ex(21, 34, 'The person responsible for the pit must pay the value of the animal that died.', {
  33: 'Leaving a pit uncovered creates responsibility for an accident. The law considers damage caused by failing to act.'
})
ex(22, 27, 'God hears the person who has lost the only covering available for a cold night.', {
  23: 'A widow or orphan can appeal directly to God. Their cry recalls the cry he heard from Israel in Egypt.',
  26: 'Sunset sets a deadline for the creditor. A neighbor’s need to sleep under a cloak takes priority over securing the loan.'
})
ex(22, 29, 'The command about firstborn animals follows one about the first produce of the harvest and firstborn sons.', {
  30: '“Dam” means mother. Even an animal due to the Lord remains with its mother for the first week of life.'
})
ex(23, 5, 'Helping an enemy lift a fallen animal requires the two people to work together.', {
  4: 'Finding a stray animal creates a duty even between enemies. Returning it can require approaching someone the finder would avoid.'
})
ex(23, 4, 'Returning an enemy’s lost animal is the first of two practical duties toward an adversary.', {
  5: 'The words “with him” matter. Helping the overloaded donkey brings two people who are at odds alongside each other.'
})
ex(23, 33, 'The next verse identifies the danger as being drawn into the worship of other gods.', {
  32: 'The prohibition names both the peoples and their gods. The concern behind these restrictions on alliances is Israel’s religious allegiance.'
})
ex(24, 8, 'Moses sprinkles the people with the blood reserved when he poured the first portion on the altar.', {
  6: 'Dividing the blood prepares two related actions. The altar receives its portion before the people hear and accept the covenant.'
})
ex(24, 11, 'The representatives of Israel eat and drink in God’s presence.', {
  9: 'Named leaders and seventy elders ascend together. The covenant just accepted by the whole people has witnesses from among them.'
})
ex(24, 16, 'Six days pass under the cloud before Moses hears the call on the seventh.', {
  15: 'The cloud returns as Moses ascends Sinai. It marks the place of divine presence while concealing what happens inside.'
})

ex(25, 8, 'The Lord gives the purpose of the gifts. He will dwell in the middle of Israel.', {
  1: 'The conversation on Sinai turns from the covenant ceremony to making a place for God among the people.',
  3: 'The list of contributions starts with metals. Later the reader can trace these gifts into rings, sockets and vessels.'
})
ex(25, 16, 'The testimony given to Moses belongs inside the ark.', {
  20: 'The propitiatory is the cover of the ark. The faces and wings of both cherubim direct attention toward it.',
  21: 'The instructions return from the figures above the ark to its contents. The testimony gives this chest its name.',
  22: 'God will speak above the ark that holds his earlier commands. Moses must carry this word to all Israel.'
})
ex(25, 27, 'The rings below the rim take poles so the table can travel.', {
  24: 'The gold forms a raised edge around the table. The following instructions use this rim to locate the carrying rings.',
  26: 'A ring above each leg provides four points of support when Israel carries the table through the wilderness.'
})
ex(25, 31, 'The design begins with a central shaft, branches and flower shapes worked in gold.', {
  32: 'Three branches on each side frame the central stem. Count the stem too and there are places for seven lamps.',
  34: 'The central stem has four cups. The pattern of blossoms continues down the middle of the branching lampstand.',
  35: 'Each bowl marks the place where a pair of branches emerges. The gold work takes the shape of a growing plant.',
  39: 'A talent measures weight. The allowance of precious metal includes even the small tools used to tend the lamps.'
})
ex(26, 13, 'The extra length of the outer covering hangs down a cubit on either side.', {
  2: 'Twenty-eight cubits gives the length of the inner fabric. The outer curtains will need two more cubits to cover it.',
  8: 'The hair curtains match the inner ones in width. Their extra length gives the roof an overhang on both sides.',
  10: 'Fifty matching loops mark the seam where two large pieces of the roof covering will fasten together.',
  12: 'The extra half curtain has a purpose. It extends the protective covering over the back of the tent.'
})
ex(26, 25, 'Eight boards at the back require sixteen silver bases, two beneath each board.', {
  16: 'One standard width makes the following counts useful. Twenty boards side by side will span thirty cubits.',
  18: 'The twenty boards facing south establish the length of one long wall of the tent.',
  20: 'A second set of twenty boards gives the north wall the same length as the wall opposite it.',
  23: 'Adding two corner pieces to the six boards at the west brings the back wall to its full count of eight.',
  24: 'The instructions follow each corner from base to top. The boards must hold together wherever two walls meet.'
})
ex(26, 29, 'Rings on the gold-covered boards keep the bars in place and hold the structure together.', {
  27: 'Five bars support each of the three boarded sides. The remaining side will have a hanging for an entrance.',
  28: 'A bar running the whole length connects the separate upright boards into a wall that can stand together.'
})
ex(26, 'Exod.25.9', 'God introduced the whole design by promising to show Moses the pattern for the tent and its furnishings.', {
  30: 'The measurements lead back to Sinai. Moses must set up the finished structure according to what he saw there.'
})
ex(26, 36, 'The embroidered screen marks the doorway into the tent.', {
  37: 'Five pillars carry the entrance screen. Their brass bases distinguish this doorway from the inner veil with its silver bases.'
})
ex(27, 7, 'Rings hold a pole on each side when the people carry the altar.', {
  6: 'The altar must travel with Israel. Its carrying poles receive the same metal covering as the altar itself.'
})
ex(27, 18, 'The court is twice as long as it is wide, with a linen enclosure five cubits high.', {
  12: 'The west end has half the length and half the number of pillars found along the south side.',
  13: 'The east side matches the west in width. The next measurements divide that space to allow for the entrance.',
  16: 'Colored embroidery marks the way into the court. A twenty-cubit screen fills the space between two shorter linen panels.'
})
ex(28, 28, 'A violet cord through the rings keeps the breastpiece attached to the ephod.', {
  22: 'The “rational” is the priest’s breastpiece. Gold chains will secure the stones bearing Israel’s names against Aaron’s chest.',
  23: 'The first pair of rings sits at the upper ends of the breastpiece, ready for the chains leading toward the shoulders.',
  24: 'Joining chain to ring begins to connect two garments. The next attachment will take the chain to the shoulder.',
  26: 'A second pair of rings faces inward toward the ephod. This hidden fastening helps keep the breastpiece in position.'
})
ex(28, 35, 'The bells on the robe make Aaron’s movements audible as he enters and leaves.', {
  31: 'The violet robe forms the background for a border of colored pomegranates and gold bells described immediately afterward.'
})
ex(28, 42, 'The preceding command specifies the linen garment that covers the priests from waist to thigh.', {
  43: 'The rule about covering the body applies both inside the tent and at the altar, across generations of priests.'
})
ex(29, 9, 'The clothing ceremony leads into a lasting commission for Aaron and his sons.', {
  8: 'After Aaron receives his vestments, Moses clothes the sons too. The priestly service will involve a whole family.'
})
ex(29, 18, 'The next instruction specifies that the entire ram goes onto the altar.', {
  17: 'Washing the inner parts and feet prepares even these portions for reunion with the rest of the burnt offering.'
})
ex(29, 24, 'Aaron and his sons first hold the offerings in their own hands before the Lord.', {
  25: 'Moses takes the gifts from the new priests’ hands. The portion that passes through their hands now goes to the altar.'
})
ex(29, 33, 'The consecration meal is reserved for those whose hands are being set apart for service.', {
  32: 'The ordination continues with a meal. Aaron and his sons eat the ram and bread at the entrance to the tent.'
})
ex(29, 43, 'God’s own glory makes the altar holy where he meets the people.', {
  44: 'The same God consecrates the place, the altar and the people who serve there. Their holiness has a common source.',
  45: 'The detailed instructions end in a simple promise. God will make his home among the people and be their God.',
  46: 'The word “that” explains the purpose of leaving Egypt. God brought the people out so he could live among them.'
})
ex(30, 4, 'The rings below the gold rim allow the incense altar to travel with the camp.', {
  5: 'The poles are wood beneath their gold covering. They match the materials used for the altar they carry.'
})
ex(30, 12, 'Each person counted in the census must contribute a ransom for his life.', {
  11: 'A new address interrupts the directions for incense. The Lord now connects counting the people with supporting the sanctuary.'
})
ex(30, 19, 'Aaron and his sons use the basin to wash both hands and feet.', {
  17: 'The next instruction concerns water. A dedicated basin will stand on the priests’ route between tent and altar.',
  21: 'The warning about death gives weight to an ordinary act of washing. Each generation of priests inherits the obligation.'
})
ex(30, 25, 'A perfumer blends the ingredients into the sacred oil for anointing.', {
  22: 'After the water for washing comes a second preparation for service. Moses must assemble spices for oil.',
  26: 'The anointing begins with the tent and the ark inside it. The same oil will eventually touch the priests.',
  27: 'The list pairs large furnishings with their small implements. The vessels for tending the table and lamps also receive oil.',
  28: 'Read across the verse break. The list moves from the incense altar to the altar for burnt offerings and its tools.',
  30: 'Aaron and his sons receive the oil used on the sanctuary. The anointing sets them apart for work in that place.'
})
ex(31, 3, 'The Spirit of God gives the chief craftsman wisdom and practical skill.', {
  1: 'After describing what to make, God names people able to make it. The instructions now turn to the workers.',
  9: 'The builders must supply everything from the altar down to the stand beneath the washbasin. Each has a place in worship.',
  10: 'The commission includes clothing the priests. Textile workers have a direct part in preparing Aaron and his sons for service.'
})
ex(31, 13, 'God calls the Sabbath a sign that he makes Israel holy.', {
  12: 'A fresh command follows the long list of tasks. Even the work of building a sanctuary must allow for Sabbath rest.'
})
ex(33, 3, 'God still offers the land but warns that his presence could consume this stubborn people.', {
  2: 'After the golden calf, Israel still has a guide. Moses must now ask whether God himself will go with them.'
})
ex(33, 22, 'A cleft in the rock will shelter Moses as the Lord’s glory passes.', {
  21: 'Moses has asked to see God’s glory. God answers by giving him a place nearby where he can stand safely.'
})
ex(34, 1, 'God promises to write again the words of the tablets that Moses broke.', {
  4: 'This time Moses climbs Sinai carrying two blank tablets. Their familiar shape signals the renewal of the broken covenant.'
})
ex(34, 20, 'The following law distinguishes the redemption of sons from the treatment of livestock.', {
  19: 'The renewed covenant repeats God’s claim on the firstborn. Each new birth recalls the lives spared at the exodus.'
})
ex(34, 30, 'Aaron and the people had drawn back in fear at the change in Moses’ face.', {
  31: 'The familiar voice of Moses brings the leaders close again. They must overcome their fear to hear the message.',
  35: 'The Douay word “horned” describes what other translations call a radiant face. The people can see that Moses has spoken with God.'
})
guides['Exod.34.35'].splice(3, 2, 'USCCB · Exodus 34, note on verse 29', 'https://bible.usccb.org/bible/exodus/34')
ex(35, 2, 'Moses begins with the command to keep the seventh day holy.', {
  1: 'The whole assembly hears what the sanctuary will require. Moses begins by telling them when they must stop working.'
})
ex(35, 10, 'Moses invites everyone with the needed skill to take part in making the sanctuary.', {
  12: 'The ark needs poles for travel and a veil when it stands in the tent. The inventory anticipates both uses.',
  14: 'Alongside the lampstand the people must provide oil. A gift that burns away will need to be given again.'
})
ex(35, 21, 'The people return with willing hearts and gifts for the work.', {
  20: 'Leaving the assembly is the first step toward a practical response. People go home to decide what they can bring.'
})
ex(35, 31, 'Moses credits the Spirit of God with the craftsman’s knowledge and skill.', {
  30: 'Moses gives the assembly the builder’s name, family and tribe. A particular member of their community has received this calling.'
})
ex(36, 'Exod.35.10', 'Moses had invited those with skill to come and make what God commanded.', {
  2: 'Both ability and willingness matter here. Those whom God has equipped for the task have also volunteered for it.'
})
ex(36, 18, 'The fifty brass fasteners turn two sections of goats’ hair into one roof.', {
  14: 'Eleven curtains of goats’ hair form an outer covering over the ten decorated curtains already made.',
  15: 'Every outer panel has the same dimensions. The builders follow the longer measurement that provides the overhang.',
  16: 'Five panels joined together face a group of six. The unequal groups account for the extra length needed at the ends.',
  17: 'Although the two sections differ in size, their edges carry equal numbers of loops so the seam can close.'
})
ex(36, 'Exod.26.25', 'The plan for the shorter rear wall also allows two silver bases for each board.', {
  21: 'One board supplies the measurements for all the others. Uniform pieces will form the upright frame beneath the fabric.',
  26: 'Forty silver bases for twenty boards give the north wall the same double support as the south wall.'
})
ex(37, 1, 'The ark has a wooden core covered inside and out with gold.', {
  2: 'The “crown” runs around the ark. It is a raised gold border on the chest that will hold the testimony.'
})
ex(37, 26, 'Gold covers the incense altar, including its sides and projecting horns.', {
  25: 'The small incense altar stands twice as high as it is wide. Its projecting corners belong to the altar itself.',
  27: 'The gold rim sits above the rings. That placement leaves room for poles when the camp moves.'
})
ex(38, 7, 'The carrying poles slide into the sides of an altar built as a hollow frame.', {
  1: 'Five cubits on each side make the altar for burnt offerings much broader than the incense altar inside the tent.',
  3: 'Hooks, pots and pans give a picture of the work at the altar. Priests must handle both offerings and fire.',
  6: 'The carrying poles share the brass finish of the altar. Their wooden core matches the frame they will support.'
})
ex(38, 18, 'The embroidered screen fills the twenty-cubit opening and matches the height of the court enclosure.', {
  9: 'The hundred cubits of linen on the south mark the long side of the open space surrounding the sanctuary.',
  12: 'The west side spans half the length of the south. Silver details pick out the tops of its ten pillars.',
  15: 'Two sections of fifteen cubits leave twenty for the gate. The figures place the entrance in the middle of the east side.',
  16: 'Twisted linen gives the whole enclosure a common fabric. The gate will stand out through the colors woven into it.',
  19: 'Four pillars hold the entrance screen. Their silver tops and brass bases continue the pattern around the court.'
})
ex(38, 22, 'The account names Beseleel of Juda as the builder responsible for carrying out the commands.', {
  23: 'Ooliab of Dan brings woodworking and embroidery together. The account of materials pauses to credit a second craftsman by name.'
})
ex(38, 25, 'The account traces the contribution back to the men enrolled in the census.', {
  27: 'A talent measures weight. One talent per base lets the reader account for a hundred talents of silver in the structure.'
})
ex(39, 7, 'The stones on the ephod serve as a memorial of Israel before God.', {
  4: 'The joined pieces at the top of the ephod prepare the shoulders to carry the stones engraved with Israel’s names.',
  6: 'A lapidary works precious stones. Here that skill lets the priest carry the names of the people on two pieces of onyx.'
})
ex(39, 14, 'Each of the twelve stones bears the name of a particular tribe.', {
  11: 'The second row brings the count to six stones. Three different gems sit side by side on a single breastpiece.',
  12: 'The third row continues the pattern of three distinct stones. One more row will complete the number of Israel’s tribes.'
})
ex(39, 'Exod.28.35', 'The directions explain why the priest must be heard when he enters and leaves the sanctuary.', {
  23: 'Between the woven pomegranates hang bells of real gold. The hem of the robe will announce each movement of the priest.'
})
ex(39, 29, 'The engraved plate carries an inscription declaring holiness to the Lord.', {
  30: 'The violet band holds the gold plate on the priest’s headdress. Its inscription will travel with the person wearing it.'
})
ex(39, 43, 'Moses sees the finished work and gives the workers his blessing.', {
  31: 'The narrator credits all Israel with work carried out by skilled artisans. Gifts and labor have made it a common undertaking.',
  34: 'The veil and cover appear beside the ark they will conceal. Moses receives the pieces together before arranging them inside.',
  35: 'The “loaves of proposition” are bread set before God. Even the food for the table appears in the final inventory.',
  36: 'The oil completes the equipment of the lampstand. The workers bring Moses everything needed to light the tent.',
  37: 'The list gathers several fragrant preparations together. The oil will consecrate the furnishings and the incense will burn on the altar.',
  38: 'The screen at the tent doorway marks a transition in the inventory. The next items belong outside in the court.',
  39: 'From the brass altar to the surrounding fabric, the list moves outward through the area where priests offer and wash.',
  41: 'The inventory ends with the people who will use these things in view. Their garments are part of the sanctuary work.'
})
ex(40, 19, 'Moses installs the ark and hangs the veil, which gives a point of reference for the other furnishings.', {
  4: 'After the ark come the table and lampstand. Each must be ready for use as soon as it is installed.',
  5: 'The instructions move from the incense altar facing the ark to the screen that closes the outer entrance of the tent.',
  20: '“Without the veil” means outside the inner curtain. The table stands inside the tent along its north side.',
  22: 'Facing the table across the tent, the lampstand takes the south side. The reader can now picture both sides of the room.'
})
ex(40, 28, 'Moses fills the basin where it stands between the altar and the tent.', {
  7: 'The laver is a washbasin. Its place between altar and tent puts water on the priests’ route to both.',
  29: 'Moses joins Aaron and his sons in washing. Even the man who set up the sanctuary observes its requirements.',
  30: 'The washing has two occasions. It prepares the priests to enter the tent and to approach the altar outside.'
})
ex(40, 13, 'Washing leads into clothing and anointing the priests for service.', {
  9: '“Unction” means anointing. Once the tent stands, oil marks the structure and its contents as reserved for worship.',
  11: 'Even the stand under the washbasin receives oil. The consecration extends to ordinary supports as well as sacred vessels.',
  12: 'At the doorway Moses washes the future priests. Their preparation begins with receiving the service of another.'
})
ex(40, 32, 'When the work is complete, the cloud covers the tent and the Lord’s glory fills it.', {
  8: 'The instructions reach the outer boundary. The court will enclose the tent and altar while leaving a designated way in.',
  25: 'Moses puts the gold altar to use at once. Burning incense turns the work of arranging furniture into worship.',
  26: 'The entrance screen goes up after Moses burns incense inside. His next task takes him outside to the larger altar.',
  27: 'The second altar stands at the entrance. Here Moses offers sacrifices after burning incense on the gold altar within.',
  31: 'Drawing the last curtain completes the human work. The unfinished sentence invites the reader to see what happens next.'
})

const lev = book('Lev', 'Leviticus', '03', guides)
lev(2, 16, 'The priest burns all the incense but only part of the grain and oil.', {
  15: 'Oil and frankincense turn the first grain of the harvest into an offering. The priest will separate a portion for the altar.'
})
lev(3, 8, 'The giver lays a hand on the lamb and Aaron’s sons handle its blood.', {
  7: 'The general rule for offerings from the flock now divides into two cases. The lamb comes first.',
  12: 'A goat is the second option from the flock. Watch which parts of the earlier ceremony stay the same.',
  13: 'The giver brings the goat to the entrance and kills it there. The priests then take charge of the blood.'
})
lev(3, 17, 'What belongs to the altar also affects what families may eat in their homes.', {
  15: 'The detailed list identifies the inner portions reserved for the altar. “Caul” refers to a covering around an organ.',
  16: 'The image of feeding the fire describes what the priest burns. The closing words explain why these portions are set aside.'
})
lev(4, 13, 'This offering addresses a wrong the entire community committed without realizing it.', {
  16: 'When Israel has sinned together, the anointed priest carries blood inside the tent on behalf of the whole people.',
  17: 'The seven sprinklings take place before the veil. The priest approaches the inner boundary of the sanctuary.'
})
lev(4, 18, 'In the communal case blood also reaches the altar inside the tent.', {
  25: 'For a ruler’s sin the priest applies blood to the projections of the outdoor altar and pours the rest at its base.',
  30: 'An ordinary Israelite receives the same treatment of blood at the altar as a ruler, though their animals differ.'
})
lev(4, 35, 'The instructions for a ewe end with the same promise of forgiveness as those for a goat.', {
  32: 'The person bringing an offering may choose a female sheep in place of the goat. The animal must still be sound.',
  33: 'Two different sacrifices share a place of slaughter. Here the person seeking forgiveness lays a hand on the ewe.'
})
lev(5, 7, 'Those unable to afford a larger animal may bring two birds with different purposes.', {
  8: 'The priest begins with the bird offered for sin. Even this less expensive gift has precise instructions for its handling.'
})
lev(6, 9, 'Aaron and his sons must keep the burnt offering on the altar through the night.', {
  8: 'A new address shifts attention from the person bringing a gift to the priests who tend the altar afterward.'
})
lev(6, 16, 'The priests eat the remaining flour as unleavened bread within the sacred court.', {
  15: 'The handful stands for the whole gift on the altar. Unlike the flour, all the frankincense goes into the fire.'
})
lev(6, 20, 'The priests’ own grain offering divides into equal portions for morning and evening.', {
  19: 'The priests have just received a portion of someone else’s grain. God now specifies what they must bring themselves.'
})
lev(6, 30, 'If the blood enters the tent for atonement, the flesh must be burned instead.', {
  29: 'The expression “holy of holies” here describes the meat’s sacred status. It limits who may eat the offering.'
})
lev(7, 6, 'The priests receive the remaining meat to eat in a holy place.', {
  3: 'The instructions for the trespass offering begin separating the portions for the altar from those reserved for the priests.',
  4: 'The kidneys and the covering of the liver appear again. Different kinds of offerings share this division of portions.',
  5: '“Them” refers to the parts just listed. The priest burns these selected portions even though some meat remains for a meal.'
})
lev(7, 'Lev.17.11', 'The later law connects blood with life and with atonement at the altar.', {
  27: 'The penalty extends the prohibition to everyone who eats blood. Respect for what belongs at the altar reaches ordinary meals.'
})
lev(8, 6, 'Moses begins by bringing Aaron and his sons forward and washing them.', {
  3: 'The congregation must witness the installation of its priests. The tent doorway becomes a public meeting place.',
  4: 'The command to gather becomes an actual assembly. The people are present before Moses performs any of the rites.',
  5: 'Moses introduces the ceremony by identifying its authority. The assembly will see the command of God carried out in actions.'
})
lev(8, 17, 'The skin and remaining flesh of the calf burn outside the camp.', {
  16: 'Moses burns the selected fat and organs on the altar. The rest of the calf has a different destination.',
  21: 'For the ram the washing allows the whole animal to go onto the altar. “Holocaust” here means a whole burnt offering.'
})
lev(8, 27, 'Aaron and his sons receive the portions in their hands and lift them before God.', {
  25: 'The right shoulder joins the usual portions of fat. Moses is preparing the special gift the new priests will hold.'
})
lev(8, 31, 'Aaron and his sons eat the consecration meal at the entrance to the tent.', {
  32: 'The restriction on leftovers applies equally to bread and meat. The consecration meal cannot become an ordinary later meal.'
})
lev(9, 7, 'Moses directs Aaron to offer first for himself and then for the people.', {
  12: 'Aaron’s sons bring him the blood while he applies it. The family now performs together the service for which Moses prepared them.',
  16: 'This brief line completes the burnt offering for the people. Aaron has already presented his own earlier in the chapter.'
})
lev(9, 21, 'Aaron raises the breasts and right shoulders before the Lord.', {
  19: 'The list gathers the portions from two animals. Read on to see which parts go into the fire.',
  20: 'The breasts temporarily support the fat. Once the fat burns, Aaron lifts the remaining portions in a separate gesture.'
})
lev(10, 10, 'The priest must distinguish the holy from the ordinary and the clean from the unclean.', {
  8: 'God now addresses Aaron directly. The rule about drink that follows concerns the judgment required of a priest on duty.'
})
lev(13, 16, 'A visible change in the affected skin prompts the new examination.', {
  17: 'The priest can reverse an earlier judgment. A person previously excluded may be declared clean after a fresh inspection.'
})
lev(13, 35, 'The mark has spread after the person was already declared clean.', {
  36: 'Spread alone now decides the case. The priest need not look for the yellow hair that mattered in the earlier examination.'
})
lev(13, 54, 'The marked fabric must be washed and kept apart for another seven days.', {
  53: 'A mark that has stopped spreading still calls for another check. Here the object under examination is cloth.'
})
lev(14, 7, 'After sprinkling the person, the priest releases the living bird into the open field.', {
  6: 'The second bird remains alive. Dipping it with the other materials connects the sacrifice already made with the release to come.'
})
lev(14, 17, 'The remaining oil goes on the person’s ear, thumb and toe where the priest has already applied blood.', {
  15: 'A sextary is a measure. The priest uses his left palm to hold oil while keeping his right hand free.',
  16: 'Seven sprinklings of oil before the Lord precede the anointing of the person returning to the community.'
})
lev(14, 21, 'The law reduces what a poor person must bring while retaining a measure of oil.', {
  26: 'For someone with limited means, the priest still pours oil into his own hand, just as in the fuller ceremony.',
  27: 'The seven sprinklings remain unchanged. A smaller gift from a poor household receives the same care from the priest.',
  30: 'A “turtle” here is a turtledove. The choice of birds makes an offering possible for someone unable to supply more sheep.'
})
lev(14, 34, 'The new case concerns a mark on a house in the land Israel will inhabit.', {
  33: 'Both Moses and Aaron hear the next instructions. The scope of inspection widens from people and clothing to buildings.',
  43: 'Removing stones and replacing plaster gives the house a second inspection. The sentence continues with what happens if the mark returns.'
})
lev(14, 53, 'The release of a bird into the field concludes the cleansing of the house.', {
  50: '“Living waters” means fresh running water. The house ceremony repeats the earthen vessel and bird used when cleansing a person.',
  52: 'The materials recall the earlier ceremony for a person. Here the priest directs the act of purification toward a dwelling.'
})
lev(14, 57, 'The summary gives the purpose of these distinctions. The priest must know when to declare something clean or unclean.', {
  55: 'The inclusion of clothes and houses shows how broadly these chapters use the word “leprosy” for visible changes on surfaces.',
  56: 'Scars, blisters and changes in color bring the summary back to skin. Different visible signs call for different judgments.'
})
lev(15, 31, 'The chapter connects temporary ritual uncleanness with approaching the sanctuary in the middle of the camp.', {
  8: 'Contact with saliva in this case calls for washing and waiting until evening. The rule assigns no personal blame.',
  21: 'The rule follows contact through common household objects. A bed or seat can temporarily pass on the same ritual status.',
  22: 'Touching the bed requires washing both clothes and body. Evening marks the end of this person’s period of uncleanness.',
  27: 'Even when a woman’s bleeding continues, the ritual status of someone who touches her bedding lasts only until evening.'
})
lev(16, 6, 'Aaron begins by praying for himself and his household.', {
  3: 'The sentence answers the warning about entering the inner sanctuary. Even Aaron needs an offering for his own sin.',
  5: 'The people supply their own animals alongside Aaron’s. The pair of goats will have different roles in one act of atonement.'
})
lev(16, 21, 'Aaron confesses Israel’s sins over the living goat before it is led away.', {
  7: 'Both goats stand before God at the same doorway before lots determine which will leave the camp alive.',
  10: '“Emissary” means one sent away. The departure of the living goat will give visible form to the removal of sins.'
})
lev(16, 26, 'The person who leads the goat away also washes before coming back.', {
  28: 'Even necessary service outside the camp has a rule for returning. The person who burns the remains washes body and clothes.'
})
lev(16, 30, 'The day is set aside for the people to be cleansed of all their sins before God.', {
  34: 'A permanent obligation takes the form of one day each year. The closing words record the first obedience to it.'
})
lev(17, 5, 'Sacrifices once made in the fields must be brought to the priest at the tent.', {
  1: 'After the annual day of atonement, God speaks about a question that arises throughout the year. Where should Israel offer sacrifice?',
  2: 'Aaron, his sons and all Israel must hear this command. Responsibility belongs both to priests and to those bringing animals.',
  6: 'The priest now handles the blood and fat at the common altar. The location gives the people a shared place of sacrifice.',
  8: 'The sentence includes residents from outside Israel. Anyone who offers a sacrifice must observe the same rule about its location.'
})
lev(18, 3, 'Israel must judge its conduct independently of customs in both Egypt and Chanaan.', {
  1: 'The new address places Israel between a country left behind and a country ahead. Both will offer examples to resist.'
})
lev(18, 12, 'The same prohibition protects the sister of one’s father.', {
  13: '“Uncover the nakedness” refers to sexual relations. The law recognizes close kinship through the mother as well as the father.'
})
lev(18, 28, 'Israel receives the same warning about losing its place in the land.', {
  27: 'The account connects the conduct of earlier inhabitants with the condition of the land. Their example becomes a warning for Israel.'
})
lev(19, 3, 'The first examples of holiness concern parents at home and the weekly Sabbath.', {
  1: 'God introduces a speech for the entire congregation. The commands that follow will reach into homes, fields and marketplaces.',
  2: 'God asks the whole people to share his holiness. The rest of the chapter gives that calling a practical shape.',
  30: 'Sabbath and sanctuary stand side by side. The command pairs respect for a time with reverence for a place.'
})
lev(19, 24, 'The fourth year’s fruit belongs to the praise of God.', {
  25: 'Only in the fifth year may the grower eat the fruit. Cultivating a tree requires patience before taking its produce.'
})
lev(19, 18, 'Earlier the command to love as oneself appeared alongside duties toward fellow citizens.', {
  33: 'The first duty toward a foreign resident concerns speech. Israel must resist using a newcomer’s origins as a reproach.',
  34: 'Israel’s own experience in Egypt gives a reason to extend love of neighbor to someone who has arrived from another land.'
})
lev(21, 22, 'A priest excluded from altar service still has a share in the sacred food.', {
  19: 'A broken hand or foot appears among the physical limits on altar service. The law distinguishes service from membership in the priestly family.'
})
lev(22, 27, 'A newborn animal stays with its mother for seven days before it can be offered.', {
  26: 'The earlier instructions concern the condition of an animal. This new command also sets a minimum age for bringing it.'
})
lev(22, 32, 'The Lord who makes Israel holy commands the people to honor his name.', {
  33: 'The speaker identifies himself by a rescue. Israel’s duty to honor God rests on what he already did in Egypt.'
})
lev(23, 2, 'The people are to proclaim the appointed feasts as holy.', {
  1: 'A new address opens Israel’s calendar. The weekly Sabbath comes before the feasts that return once a year.'
})
lev(23, 10, 'Israel must bring the first sheaves of grain to the priest after entering the land.', {
  9: 'After the fixed dates of Passover, the next instruction looks forward to an event in the fields, the first harvest.',
  12: 'A sound yearling lamb accompanies the first sheaf. The ceremony brings together the produce of field and flock.'
})
lev(23, 17, 'Two baked loaves represent the firstfruits at this later harvest feast.', {
  19: 'The offering of new bread includes both a sacrifice for sin and peace offerings. Thanksgiving and reconciliation meet at the feast.'
})
lev(23, 24, 'A trumpet calls the people to remember on the first day of the seventh month.', {
  23: 'This new speech begins a cluster of observances within one month. Listen for the first, tenth and fifteenth days.',
  25: 'The day marked by trumpets interrupts ordinary labor. The people set the time apart by resting and bringing an offering.'
})
lev(23, 27, 'The tenth day of the seventh month is reserved for atonement.', {
  26: 'The calendar stays in the seventh month but moves from the sound of trumpets to a day of penitence.',
  30: 'The severe penalty underscores the demand for a complete stop to work. Everyone must observe the day of atonement.'
})
lev(23, 43, 'The shelters recall how Israel lived after God brought the people out of Egypt.', {
  33: 'A third address introduces the month’s longest feast. The people will spend a week remembering life in temporary shelters.',
  35: 'Rest from ordinary work opens the feast. The offerings continue through all seven days of the celebration.',
  41: 'A week each year gives succeeding generations time to share the same memory of their ancestors’ journey.'
})
lev(24, 2, 'The people must supply clear olive oil to keep the lamps burning.', {
  1: 'The calendar of festivals gives way to the steady work of keeping light and bread before the Lord.'
})
lev(24, 8, 'The priests replace the bread every Sabbath as a lasting covenant duty.', {
  7: 'Frankincense serves as a memorial for the bread, recalling the fragrant part of a grain offering burned on the altar.'
})
lev(24, 12, 'The accused man remains in custody while the people wait for a ruling.', {
  13: 'The pause for judgment ends when God speaks to Moses. The response will address both this case and future ones.'
})
lev(25, 4, 'In the seventh year the land itself is to enjoy a Sabbath.', {
  1: 'The setting is still Sinai. Israel receives limits on its use of farmland before taking possession of the land.',
  3: 'Six years of sowing and pruning echo the six days of ordinary work. The field will have its own period of rest.'
})
lev(25, 23, 'God claims ownership of the land and rules out a permanent sale.', {
  15: 'The buyer counts future harvests to determine a fair price. “Fruits” here means the produce the land will yield.',
  16: 'As the jubilee approaches, the price falls because the buyer has fewer seasons left to gather crops.'
})
lev(25, 37, 'Israel must lend to an impoverished neighbor without demanding extra money or grain.', {
  38: 'A reminder of the exodus closes the rule about lending. The creditor also lives on land received as a gift.'
})
lev(25, 42, 'God claims the Israelites as his servants because he brought them out of Egypt.', {
  41: 'Release at the jubilee restores more than freedom from labor. The worker and children return to family and ancestral land.',
  46: 'This law allows hereditary slavery for foreigners while protecting fellow Israelites from oppression. The unequal treatment is explicit.',
  55: 'God’s claim on those he rescued sets a limit on another person’s claim to an Israelite’s labor.'
})
lev(26, 12, 'The promise continues with God walking among the people and calling them his own.', {
  11: 'Among the promised blessings is a dwelling for God within the community. The tent gives visible form to his acceptance.'
})
lev(26, 40, 'The later confession names the same pattern of walking against God.', {
  15: 'The warning describes a refusal to live by the covenant. Contempt for the commands becomes visible in conduct.',
  27: '“For all this” looks back over earlier warnings. The question is whether repeated hardship has brought the people back to listening.'
})
lev(27, 2, 'A vow concerning a person calls for an assessed payment.', {
  1: 'After the covenant blessings and warnings comes a practical question about voluntary promises. How should the value of a vow be set?'
})
lev(27, 18, 'The priest reduces the valuation when some of the years before the next jubilee have already passed.', {
  17: 'A field dedicated just as the jubilee cycle begins receives its full valuation because the entire period of use lies ahead.'
})
lev(27, 24, 'At the jubilee the purchased field returns to the family that originally held it.', {
  23: 'A buyer can dedicate only the value of the years still available. The vow cannot cancel the earlier owner’s right of return.'
})

const num = book('Num', 'Numbers', '04', guides)
num(1, 16, 'The family representatives who help with the count also lead Israel’s forces.', {
  10: 'Joseph supplies two leaders through his sons Ephraim and Manasses. This keeps twelve representatives when Levi receives a separate assignment.',
  11: 'Abidan stands for Benjamin at the count. Later he will lead Benjamin alongside the two branches of Joseph’s family.',
  12: 'Ahiezer first appears as the man who helps count Dan. His tribe will lead the last group on the march.',
  13: 'Phegiel represents Aser here. His name appears again when the count becomes a plan for pitching tents beside Dan.'
})
num(1, 3, 'The count includes men of at least twenty years who are fit for military service.', {
  19: 'Sinai is both the place where Moses heard the order and the place where families first register for the march.',
  25: 'Gad supplies 45,650 men. The final fifty accounts for the unusual ending of the total for all Israel.',
  27: 'Juda has the largest count of any single tribe. Its camp will take the first place on the march.',
  28: 'Issachar follows Juda here as it will on the march. Each fighting man is registered within his own family.',
  29: 'Issachar contributes 54,400 men to the eastern camp. It is the smallest of the three tribes in that group.',
  30: 'Zabulon completes the trio that will camp on the east. Its soldiers are recorded by name within their households.',
  31: 'Zabulon contributes exactly three thousand more men than Issachar, the tribe that will march directly before it.',
  32: 'The count for Joseph starts with Ephraim. The reader must wait for Manasses before adding up Joseph’s whole family.',
  33: 'Ephraim’s 40,500 will form the largest of the three contingents on the west side of the sanctuary.',
  35: 'Manasses has the smallest fighting force in this census. With Ephraim it brings Joseph’s combined count to 72,700.',
  36: 'Benjamin follows both branches of Joseph here. The same three family groups will share one side of the camp.',
  37: 'Benjamin’s 35,400 men fall between Manasses and Ephraim in number. All three will march under Ephraim’s standard.',
  38: 'Dan begins the last group of three in the roll. These same families will form the rear of the procession.',
  39: 'Only Juda has more men than Dan. The two largest tribes will lead the first and last divisions.',
  40: 'Aser stands between Dan and Nephtali in the roll. All three will camp together to the north.',
  41: 'Aser supplies 41,500 men, the smallest contingent on the north. Its tribe still has its own leader and position.',
  43: 'Nephtali’s 53,400 complete the twelve military counts. The next lines gather the separate family records into one total.'
})
num(1, 50, 'The Levites must care for the sanctuary and carry it whenever the people move.', {
  49: 'Levi’s absence from the military total has a purpose. The tribe will guard the tent at the center of the camp.'
})
num(2, 9, 'Juda’s camp totals 186,400 and moves first.', {
  6: 'The pronoun refers to Nathanael of Issachar. His men join Juda’s force on the eastern side of the tent.',
  8: 'Zabulon’s count completes the eastern camp. Adding its men to Juda and Issachar gives the largest of the four divisions.'
})
num(2, 16, 'Ruben’s southern camp totals 151,450 men and moves second.', {
  11: 'Ruben gives this camp its name. Its own 46,500 men form only one part of the southern division.',
  13: 'Simeon has more fighting men than Ruben, though Ruben leads the group. Rank does not simply follow numbers.',
  15: 'Gad’s men complete the southern group. The final fifty in their count reappears in the total for Ruben’s camp.'
})
num(2, 24, 'Ephraim’s camp totals 108,100 and marches in third place.', {
  19: 'The western division takes its name from Ephraim. Its 40,500 men are joined by two smaller groups.',
  21: 'Manasses camps beside Ephraim. The two sons of Joseph have separate counts but take the road in one division.'
})
num(2, 31, 'Dan’s northern camp totals 157,600 men and travels last.', {
  26: 'Dan supplies the largest single force on the north. The last division has a sizable contingent at its head.',
  28: 'Phegiel’s men from Aser contribute 41,500 to the rear division, between Dan and Nephtali in the order of march.',
  30: 'Nephtali closes the northern roll. Its men bring the last division above the size of both middle divisions.'
})
num(2, 'Num.1.46', 'The original census gives the same total before the men are assigned to camps.', {
  32: 'Adding the four camps reproduces the earlier total. Every fighting man has a place in the order of travel.'
})
num(3, 4, 'Two sons die without children, leaving Eleazar and Ithamar to serve alongside Aaron.', {
  2: 'The order of birth matters. The priesthood will continue through the two younger brothers in this list of four.'
})
num(3, 12, 'The Lord takes the Levites in place of the firstborn of Israel.', {
  11: 'The account has described what the Levites do for Aaron. God now explains why they belong to him.',
  14: 'A new count begins at Sinai. Since the Levites stand for the firstborn, even infants will enter this register.',
  44: 'The two totals leave 273 firstborn without a Levite to stand for them. God now tells Moses how to account for them.'
})
num(3, 26, 'Gerson’s descendants care for the coverings, screens, curtains and cords.', {
  18: 'Lebni and Semei give their names to the two families that will share responsibility for the fabric of the tent.',
  23: 'The families of Gerson camp behind the sanctuary. The word “west” helps the reader locate the entrance on the opposite side.',
  24: 'Eliasaph son of Lael oversees the families of Gerson. His father’s name distinguishes him from the leader of Gad.'
})
num(3, 31, 'These Levites have charge of the ark, lampstand, altars and other sacred furnishings.', {
  29: 'The descendants of Caath camp immediately south of the sanctuary. Their watch is closer to the tent than Ruben’s outer camp.',
  30: 'Elisaphan belongs to the branch of Oziel, one of four families of Caath. He leads the entire group.'
})
num(3, 36, 'Merari’s descendants care for the boards, bars, pillars and bases.', {
  35: 'Suriel leads the northern group of Levites. From that side of the tent they look after its supporting frame.'
})
num(4, 19, 'Aaron and his sons must assign the loads carefully to protect the carriers from death.', {
  17: 'The instructions about packing sacred objects pause for a warning. Moses and Aaron share responsibility for the safety of the carriers.'
})
num(4, 25, 'The descendants of Gerson carry the fabric and coverings of the tent.', {
  21: 'After the rules for carrying sacred furnishings, God turns to the families responsible for moving the tent itself.',
  38: 'The second count by households identifies the workers of Gerson. Their loads differ from those assigned to Caath.',
  39: 'From thirty to fifty, the curtain carriers serve during the same years as those who bear the sacred furnishings.'
})
num(4, 49, 'The final line links each name in the register with a particular duty and load.', {
  35: 'The count of Caath’s workers begins at thirty. The earlier count of all male Levites began at one month.',
  42: 'Merari comes last in this count of workers. Its families will move the boards and supports on which the fabric hangs.',
  43: 'Those entrusted with the heavy frame have the same age range as the other groups. Their work too counts as sanctuary service.',
  45: 'This closing formula completes the last family count. Moses and Aaron can now combine three different groups of workers.'
})
num(5, 7, 'Confession leads to repayment of the loss plus one fifth to the person wronged.', {
  5: 'A fresh speech turns from keeping the camp clean to repairing an injury between people. Both concern the community before God.'
})
num(5, 14, 'The text allows for the possibility that a husband’s suspicion is false.', {
  11: 'The previous case assumes a wrong that can be confessed and repaid. The next begins with an accusation without proof.'
})
num(6, 23, 'Aaron and his sons receive words to speak over Israel.', {
  22: 'After instructions for people who freely take a special vow, God gives a blessing intended for the whole people.'
})
num(7, 8, 'Merari receives four wagons and eight oxen for the work assigned to that family.', {
  6: 'The leaders’ gifts now become transport for the sanctuary. Moses distributes the wagons according to what each family carries.'
})
num(8, 6, 'Moses must separate the Levites from the people and purify them.', {
  5: 'The directions about tending lamps give way to preparing the people who will assist the priests in the sanctuary.'
})
num(8, 26, 'Older Levites may still help their brothers guard what is entrusted to them.', {
  23: 'After the Levites begin serving, God sets limits on the years of labor and leaves a place for older helpers.'
})
num(9, 10, 'Those delayed by contact with the dead or by distant travel may still celebrate Passover.', {
  9: 'Moses asked the men who missed Passover to wait. The answer to their difficulty becomes a standing rule for others.'
})
num(10, 17, 'The families carrying the tent set out after the three tribes of the eastern camp.', {
  15: 'Nathanael now leads Issachar on the road. The place beside Juda assigned at the census becomes second place on the march.',
  16: 'Eliab’s tribe of Zabulon closes the first group. The tent carriers can follow once these three tribes have left.'
})
num(10, 21, 'The carriers of the sacred furnishings follow the southern division.', {
  19: 'Salamiel’s tribe follows Ruben. Simeon travels between the people carrying the tent and those carrying its contents.',
  20: 'Eliasaph of Gad brings the southern group to a close. The next travelers have sacred objects in their care.'
})
num(10, 22, 'Ephraim leads the division that sets out after the sacred furnishings.', {
  23: 'Gamaliel leads Manasses immediately after Ephraim. The two branches of Joseph travel side by side in the list.',
  24: 'Abidan leads Benjamin at the end of the western group. Dan’s rear guard will follow his tribe.'
})
num(10, 25, 'Dan leads the last division of the march.', {
  26: 'Phegiel brings Aser behind Dan. The neighbors in the northern camp remain together even when their tents are down.',
  27: 'Ahira of Nephtali is the last leader named. With his tribe on the road, all four camps are moving.'
})
num(13, 3, 'Moses is to send one leader from each tribe to inspect the land.', {
  7: 'Caleb first appears as Juda’s representative. His later appeal for courage carries the weight of someone who has seen the land.',
  8: 'Joseph here is the father of Igal from Issachar. Later in the list the same name identifies an entire tribal line.',
  10: 'Phalti follows Osee in the roll. Benjamin has its own observer even though it travels in the same division as Ephraim.',
  11: 'Geddiel represents Zabulon. All three tribes of Juda’s marching division now have a voice in the inspection.',
  13: 'Ammiel begins the sequence of scouts from Dan, Aser and Nephtali, the tribes that form the rear guard.',
  14: 'Sthur goes for Aser in place of the tribe’s usual leader Phegiel. This mission has its own set of representatives.',
  15: 'Nahabi represents Nephtali, the last tribe in the marching order. One more name here shows the lists follow different orders.',
  16: 'Guel of Gad completes the twelve. Even the tribe that later asks for land east of the Jordan sends a scout across.'
})
num(14, 27, 'God says he has heard the people’s complaints against him.', {
  26: 'After answering Moses’ personal plea, the Lord addresses both brothers. They must tell the people the consequences of their refusal.'
})
num(15, 19, 'When the people eat bread grown in their new land, they must set aside a first portion for God.', {
  17: 'Moses must address the people about bread they will eat in the land. The promise of settlement still stands.'
})
num(15, 39, 'The fringes on clothing are meant to bring God’s commands to mind.', {
  41: 'The instructions about remembering end with a memory of God’s own action. He brought Israel out of Egypt.'
})
num(16, 22, 'Moses and Aaron ask whether the whole assembly should suffer for one man’s sin.', {
  20: 'God speaks to the two men whose authority has been challenged. Their reply will be a plea for the challengers’ community.',
  23: 'God’s answer to the brothers’ prayer changes who must move away. The people can now separate themselves from the rebels.'
})
num(16, 37, 'Eleazar must recover the censers from the fire because the vessels have been consecrated.', {
  36: 'The fire has consumed the men who brought incense. A new command concerns what to do with the objects left behind.'
})
num(16, 45, 'Once again God warns of destruction and the brothers fall to the ground.', {
  44: 'The renewed complaint brings a second warning to Moses. The pattern of judgment followed by urgent intercession begins again.'
})
num(18, 26, 'The Levites must give one tenth of the tenth that they receive from Israel.', {
  28: 'Receiving a tithe also creates an obligation to give. The Levites place their own offering in the hands of Aaron.'
})
num(20, 8, 'God instructs Moses to take the staff and speak to the rock before the people.', {
  7: 'The complaint about thirst has driven the brothers to the tent. Listen for the precise instruction before watching what Moses does.'
})
num(20, 26, 'God directs Moses to transfer the priestly clothing before Aaron dies.', {
  25: 'Father and son must climb together. The journey up Mount Hor prepares for a succession that will take place before Moses.',
  28: 'The same vestments pass from Aaron to Eleazar. The change of clothing makes the continuation of the priestly office visible.'
})
num(21, 24, 'The earlier account describes the limits of the land taken from the Amorite king.', {
  31: 'Israel had asked for passage through this territory. The short closing line records how a route became a place to live.'
})
num(22, 13, 'Balaam had told the messengers that God forbade him to go.', {
  14: 'The messengers report only Balaam’s unwillingness. Leaving out God’s prohibition helps explain why the king tries a more impressive embassy.'
})
num(22, 38, 'Balaam repeats the restriction to Balac as soon as they meet.', {
  35: 'Permission to travel comes with a limit on speech. The king can secure Balaam’s presence without securing the curse he wants.'
})
num(23, 16, 'The Lord gives Balaam the words he must take back to the king.', {
  15: 'Balac remains with the sacrifice while Balaam goes to listen. Their separate positions show who can give the desired answer.'
})
num(23, 27, 'Balac hopes that a change of location will make a curse possible.', {
  29: 'The place changes, but Balaam orders the same seven altars. The repetition shows how little progress the king has made.',
  30: 'Balac supplies every animal requested. His exact compliance still gives him no power to decide what Balaam will say.'
})
num(24, 16, 'The next line describes a man who falls and sees with eyes opened.', {
  15: 'The strange description of a closed eye leads into a claim of vision. Balaam introduces himself as someone who receives what he sees.'
})

num(26, 9, 'The record pauses over two descendants of Ruben who joined Core’s revolt.', {
  6: 'Hesron and Charmi complete the four branches of Ruben. The census next singles out one branch for a painful memory.',
  8: 'Eliab links Phallu to Dathan and Abiron. This short line explains where the two rebels belong in Israel’s family.'
})
num(26, 54, 'The number of people will affect the size of a family’s share of land.', {
  13: 'Zare and Saul complete Simeon’s five families. Their combined count will fall far below Simeon’s earlier total at Sinai.',
  15: 'The first three names under Gad begin a register that will matter when Gad asks for pasture beyond the Jordan.',
  16: 'Ozni and Her name two separate groups within Gad. The census preserves distinctions hidden by the single tribal total.',
  17: 'Arod and Ariel bring Gad’s list to seven families. Their members will enter one total for the tribe.',
  20: 'After recalling two sons who died, the roll turns to Juda’s continuing families. One of these will divide again.',
  21: 'The line of Phares extends to Juda’s grandsons. The family name Hesron also appeared under Ruben, so ancestry matters.',
  24: 'Jasub and Semran complete four named lines of Issachar. Together the four supply nearly ten thousand more men than at Sinai.',
  26: 'Zabulon has only three family names in the register, yet its count will exceed sixty thousand men.'
})
num(26, 33, 'The record names five daughters in a household without a son, preparing the inheritance question of the next chapter.', {
  31: 'Asriel and Sechem continue the list of Galaad’s sons. The census follows several generations within Manasses before reaching these branches.',
  32: 'The last name, Hepher, connects the register of Manasses to the family whose daughters will ask Moses for land.'
})
num(26, 37, 'The figure of 32,500 brings together all the branches of Ephraim.', {
  35: 'Ephraim follows Manasses in this census, reversing their order at Sinai. Joseph still has two separate tribal inheritances.',
  36: 'Heran appears one generation below the preceding names. His descendants form a recognized group within the family of Suthala.'
})
num(26, 41, 'Benjamin’s branches together account for 45,600 fighting men.', {
  39: 'Supham and Hupham complete the names of Benjamin’s sons here. The list then doubles back to follow the eldest branch named.',
  40: 'Hered and Noeman are sons of Bela. Their place in the register shows how one branch of Benjamin divides into two.'
})
num(26, 43, 'The one family of Dan accounts for 64,400 men.', {
  42: 'Dan has only one family name in this register. The short entry gives little hint of the tribe’s large population.'
})
num(26, 47, 'The count gathers Aser’s several branches into a single tribal figure.', {
  44: 'Three sons begin the register of Aser. Watch the last name, Brie, because the next two families come through him.',
  45: 'Heber and Melchiel carry the line of Brie another generation. Both grandsons give their names to families within Aser.',
  46: 'Sara has a place in Aser’s family memory even in a census whose numerical total concerns men eligible for war.'
})
num(26, 51, 'The total reaches 601,730 before the separate register of Levi.', {
  48: 'Jesiel and Guni begin the last tribal register before the total. Nephtali also stood last in the count at Sinai.',
  49: 'Jeser and Sellem close Nephtali’s four families. The next two figures move from this single tribe to the whole army.'
})
num(26, 53, 'The land is to be apportioned according to the names recorded in this count.', {
  52: 'Just as the reader reaches the army total, God gives the census a second use. These families will receive land.'
})
num(27, 8, 'The first ruling gives a daughter the inheritance when her father leaves no son.', {
  10: 'Paternal uncles enter the order of succession only after the deceased man’s children and brothers have been considered.'
})
num(27, 17, 'Moses fears that the people might find themselves like sheep without a shepherd.', {
  12: 'Moses will see the land from Abarim. The promise that Israel will receive it raises the question of who will lead them.',
  15: 'Told of his approaching death, Moses begins his answer with a request for the future of the people.'
})
num(27, 18, 'God names Josue as a man who already has the Spirit and directs Moses to lay a hand on him.', {
  22: 'The choice made known to Moses now becomes public. Priest and people see the man who will succeed him.'
})
num(28, 11, 'The monthly burnt offering includes two calves, one ram and seven lambs.', {
  12: 'The flour is measured for each animal. Two calves therefore require twice the portion named for a single calf.'
})
num(28, 26, 'The day of firstfruits marks the completion of the weeks and the offering of new produce.', {
  28: 'At the harvest feast the flour follows the same proportions as at the new moon. The larger animals receive larger portions.',
  29: 'Each of the seven lambs has a separate measure of flour. The goat at the end introduces the offering for atonement.'
})
num(29, 7, 'On the tenth day the people humble themselves and put aside ordinary work.', {
  8: 'The burnt offering for this day of penitence matches the animals listed for the opening day of the month.',
  9: 'The calf receives more flour than the ram. The same measured portions apply even on a day of self-denial.',
  10: 'Each lamb has its own portion of grain. The smaller measure is repeated seven times for the seven animals.'
})
num(29, 17, 'The second day has one fewer calf than the first, with the same number of rams and lambs.', {
  13: 'Thirteen calves begin a descending sequence. Each day of the seven-day feast will reduce that number by one.',
  14: 'The measure of flour is for each calf individually. Thirteen equal portions are needed before counting those for the two rams.',
  15: 'Fourteen lambs require fourteen portions of flour. The opening day doubles the number of lambs offered earlier in the month.',
  16: 'The word “besides” keeps the ordinary daily offering in view even on the day with the largest festival sacrifice.',
  20: 'Eleven calves mark the third step down from thirteen. The two rams and fourteen lambs remain constant.',
  21: 'The third day gives no fresh measurements. The earlier instructions supply the amount of grain and drink for each animal.',
  22: 'By the third day the number of calves has fallen twice. There is still exactly one goat offered for sin.'
})
num(29, 12, 'The feast lasts seven days beginning on the fifteenth day of the month.', {
  23: 'Ten calves mark the middle day. Three days with larger offerings precede it and three with smaller ones follow.',
  24: 'At the midpoint, the offerings of grain and drink must still match each animal. Only the number of calves changes.',
  25: 'The fourth day closes like the first three. A separate goat for sin accompanies the continuing daily service.',
  26: 'On day five the calf count reaches nine. It has fallen below ten while the lambs still number fourteen.',
  27: 'Nine calves now call for nine portions of grain and drink. The amount per animal stays fixed as the total decreases.',
  28: 'The goat offered for sin stands alongside the daily burnt offering. By the fifth day both have appeared five times.',
  29: 'Eight calves leave just one more step in the seven-day sequence. The accompanying two rams still match the opening day.',
  30: 'On the sixth day the short phrase “according to the rite” carries forward all the earlier measurements for the offerings.',
  31: 'Even near the end of the week, festival sacrifices leave the daily offering and its accompanying drink in place.',
  32: 'Seven calves on day seven bring the total for the week to seventy. The fourteen lambs now outnumber the calves two to one.',
  33: 'The final day still calls for grain and drink with every animal. Seven days have changed the quantities while preserving the pattern.',
  34: 'The seventh goat completes the week of offerings for sin. The next line sets the eighth day apart.'
})
num(29, 35, 'An eighth day of solemn assembly follows the seven days of the feast.', {
  36: 'The eighth day breaks the descending sequence. One calf, one ram and seven lambs recall the opening of the month.',
  37: 'The smaller group of animals still receives the prescribed accompaniments. The new day changes the count without changing the rite.',
  38: 'The extra day has its own goat for sin. The ordinary daily offering continues even as the festival concludes.'
})
num(30, 'Num.29.39', 'The festival calendar ends by distinguishing required offerings from vows and voluntary gifts.', {
  1: 'This line closes the preceding instructions. Moses passes the calendar on to Israel before speaking to tribal leaders about vows.'
})
num(30, 9, 'The following case considers the effect of an immediate objection by the husband.', {
  8: '“Gainsay” means object. Under this household rule, the husband’s silence on the day he hears the promise lets it stand.'
})
num(31, 2, 'The order concerning Madian comes with notice that Moses will soon die.', {
  1: 'God’s next words give Moses a final military task. The approaching end of his leadership frames the account of war.'
})
num(31, 5, 'A thousand men from each tribe produce a force of twelve thousand.', {
  4: 'The levy takes the same number from every tribe. Smaller tribes therefore send a larger proportion of their fighting men.'
})
num(31, 9, 'The account turns immediately from the killing of men to the captivity of women and children.', {
  7: 'The terse account of victory includes the killing of all the men. The following inventory reveals the toll on surviving families.'
})
num(31, 23, 'Objects able to withstand fire receive different treatment from those that would burn.', {
  21: 'Eleazar addresses the returning soldiers in his role as priest. Victory does not release the army from requirements for purification.',
  22: 'The six metals share a practical property in these instructions. They can pass through fire during the purification of objects.',
  24: 'After the treatment of objects comes the soldiers’ final washing. They must wait until the seventh day to reenter the camp.'
})
num(31, 27, 'Half goes to those who fought and half to the rest of the community.', {
  25: 'After the rules for returning to camp, a new command calls for counting the captives and animals taken in war.',
  31: 'Moses and Eleazar share responsibility for the distribution. The following figures let the reader follow how they applied the rule.',
  33: 'The 72,000 cattle are still the whole herd. The later figure of 36,000 represents one of the two equal shares.',
  34: 'The inventory counts 61,000 donkeys before division. That explains why 30,500 appear twice in the account that follows.'
})
num(31, 28, 'The soldiers must set aside one out of every five hundred from their half.', {
  37: 'The 675 sheep come from the soldiers’ 337,500. Applying the levy to the whole flock would double the figure.',
  38: 'The soldiers receive half the captured cattle. Their payment of seventy-two comes from this reduced herd of thirty-six thousand.',
  39: 'The sixty-one donkeys come from the soldiers’ half alone. That distinction explains why the original herd numbered sixty-one thousand.',
  40: 'The same calculation now reaches human captives. Thirty-two women or girls are counted out of the soldiers’ share.'
})
num(31, 30, 'The rest of the community owes one in fifty to the Levites, ten times the rate on the soldiers’ portion.', {
  43: 'The repeated figure for sheep introduces the community’s half. The new rate gives the Levites 6,750 sheep.',
  44: 'The community starts with as many cattle as the soldiers. Its different rate yields 720 cattle for the Levites.',
  45: 'The second half of the donkeys yields 610 for the Levites, compared with sixty-one from the soldiers for the priest.',
  46: 'The figure of 16,000 refers to the remaining female captives. The account divides these people without recording their names or wishes.',
  47: 'Moses hands the larger levy to the Levites who guard the tent. Eleazar received the smaller levy from the fighting men.'
})
num(31, 49, 'The commanders report that every soldier under their command is accounted for.', {
  48: 'The officers now bring Moses a different count. After listing what the army took, they report whom it brought home.',
  52: 'The weight of gold measures a separate gift from the officers. They bring it after reporting that no soldier is missing.'
})
num(32, 5, 'The tribes ask to receive land without having to cross the Jordan.', {
  2: 'Ruben and Gad address priest and tribal leaders alongside Moses. Their request for pasture affects the inheritance of everyone.'
})
num(32, 32, 'The tribes distinguish the place where they will fight from the place where they will live.', {
  18: 'The promise sets a condition for returning home. Their own families must wait until the other tribes have land too.',
  27: 'The speakers commit their fighting men to cross the river while their households remain on the eastern side.',
  28: 'Moses repeats the agreement to those who will administer it after him. The promise must outlast the present leadership.',
  29: 'The word “if” makes possession of Galaad conditional. The eastern tribes must help the others secure their land.',
  31: 'Gad and Ruben publicly accept the terms. They now speak of the obligation as something the Lord has required.'
})
num(32, 38, 'The account continues with additional towns and mentions changes of name.', {
  37: 'Hesebon, once the city of an Amorite king, appears among Ruben’s building projects. The military agreement leads to settlement.'
})
num(33, 14, 'At Raphidim the people find themselves without drinking water.', {
  13: 'Alus is the last stop before Raphidim. The next line interrupts the steady list of names to recall a crisis.',
  15: 'The arrival at Sinai takes one line here. Much of Exodus and Leviticus unfolds during the stay this list passes over.'
})
num(33, 2, 'Moses records the places where Israel camped as it moved at the Lord’s command.', {
  18: 'After Haseroth the account names Rethma. The route now moves through a long stretch of camps without recording any speeches.',
  20: '“Thence” points back to Remmomphares. Lebna appears first as a destination and then as the starting point for Ressa.',
  23: 'After several bare place names, Mount Sepher gives a feature of the landscape by which to remember this camp.',
  25: 'Arada is the starting point left unnamed in this line. Maceloth is the first stop after it on the route from Mount Sepher.',
  26: 'Maceloth becomes the point of departure for Thahath. The two actions of leaving and camping give the itinerary its rhythm.',
  27: 'Thahath and Thare sound similar here, but the verbs distinguish them. Israel leaves the first and stays at the second.',
  28: 'The tents come into view again at Methca. Each short line of the route represents the work of moving a whole camp.',
  29: 'Hesmona stands between Methca and Moseroth. The list preserves the sequence of these journeys without saying how long they took.'
})
num(33, 'Deut.10.7', 'Deuteronomy also pairs Gadgad with Jetebatha and remembers its streams of water.', {
  31: 'Benejaacan is the stop just before Mount Gadgad. The next mountain and the water beyond it also appear in Deuteronomy.',
  33: '“Thence” means from Mount Gadgad. The bare name Jetebatha gains a detail in Deuteronomy, where the travelers find abundant water.'
})
num(33, 'Num.20.28', 'The earlier account shows Moses transferring Aaron’s vestments to Eleazar on this mountain.', {
  38: 'The itinerary pauses to date Aaron’s death precisely. Forty years after the exodus, one of its two leaders leaves the story.'
})
num(33, 'Num.21.11', 'The earlier travel account places the camp after Oboth facing Moab toward the east.', {
  42: 'Phunon is the second stop after Mount Hor. The short entries resume as the people travel on without Aaron.',
  43: 'Oboth connects this long list with the shorter route in chapter 21. Both accounts next take the travelers toward Moab.',
  44: 'The mention of Moab’s border gives the reader a new landmark. The final camps will approach the Jordan.'
})
num(33, 47, 'The mountains of Abarim face Nabo on the approach to the river.', {
  46: 'Helmondeblathaim is the last camp named before the mountains. The next stop will put Nabo in view.',
  48: 'The move from mountains to plains brings the people opposite Jericho. The river still separates the camp from the city.'
})
num(33, 51, 'The instructions now look ahead to the crossing of the Jordan.', {
  50: '“Where” refers to the plains of Moab. At the last recorded camp the account changes from remembering departures to anticipating entry.',
  56: 'The warning turns back on Israel. Possessing the land gives the newcomers no immunity from the judgment described for its inhabitants.'
})
num(34, 2, 'The land to be divided by lot has a defined outer boundary.', {
  1: 'After the long route from Egypt, God gives Moses a different kind of geographical record. It traces the limits of settlement.',
  10: 'Enan does double duty as the end of the northern line and the starting point for the eastern one.',
  12: 'The Jordan leads the boundary back to the salt sea named near the start. The circuit of the land closes here.'
})
num(34, 17, 'Eleazar and Josue have the leading roles in the distribution of land.', {
  16: 'Now that Moses has described the borders, God identifies the people who will divide the territory within them.',
  19: 'Caleb once inspected the land as Juda’s scout. He now represents that same tribe in distributing it.',
  20: 'Samuel represents Simeon separately from Juda. Joshua will describe Simeon receiving towns within the larger share allotted to Juda.',
  21: 'Elidad speaks for Benjamin. His tribe will receive a strip of land between the territories of Juda and Joseph.',
  22: 'Bocci gives Dan a voice in the division. The later account of Dan’s difficulties makes this initial assignment worth remembering.',
  23: 'Hanniel represents Manasses because part of that tribe still needs land west of the Jordan. The other part already has its share.',
  24: 'Camuel follows Hanniel. The two branches of Joseph each have their own representative when the land is divided.',
  25: 'Elisaphan represents Zabulon. The first census named Eliab for the same tribe, a reminder that a new generation now leads.',
  26: 'Phaltiel represents Issachar, whose earlier leader was Nathanael. The family name of Ozan identifies the man entrusted with this assignment.',
  27: 'Ahiud speaks for Aser, one of the tribes formerly stationed on the north side of the wilderness camp.',
  28: 'Phedael of Nephtali completes ten names. Nine full tribes and the western half of Manasses each have a representative.'
})
num(35, 6, 'Of the forty-eight towns assigned to Levi, six will also serve as places of refuge.', {
  1: 'Israel still camps opposite Jericho. Plans for the land now address the tribe that will receive towns throughout other tribes’ territories.',
  9: 'The first speech gave the number of towns. This second speech explains the special purpose of six of them.',
  10: 'Crossing the Jordan will bring a new obligation. The people must provide places of safety as they settle the land.'
})
num(35, 15, 'Both Israelites and newcomers can seek protection after an unintended killing.', {
  13: 'The sentence continues into the next verse. The six towns set aside for refuge will be divided into two equal groups.',
  14: 'Three towns on either side make refuge available even to the tribes whose homes lie east of the Jordan.'
})
num(35, 22, 'The law next considers an accidental collision without prior hatred.', {
  20: 'The same outward action can have different causes. Hatred or a deliberate aim to harm changes the judgment after a death.'
})
num(35, 25, 'The assembly protects the person found innocent of murder and sends that person back to the city of refuge.', {
  28: 'The death of the high priest sets a public end to the exile. Until then the city offers protection within its limits.',
  29: 'The instructions become a standing rule for every settlement. A killing requires more than a private decision by grieving relatives.'
})
num(36, 11, 'The five daughters marry within their father’s extended family.', {
  10: 'The daughters who asked for an inheritance now act on the ruling that keeps their land within the tribe.'
})

export default guides
