// The reader and companion links follow the Douay–Rheims. USCCB links use NABRE.
// The two animal lists have different orders. Compare the words, not just the verse numbers.
const usccb='https://bible.usccb.org/bible/'
const deut=(chapter,detail='')=>['USCCB · Deuteronomy '+chapter+detail,usccb+'deuteronomy/'+chapter]
const lev=['USCCB · Leviticus 11 and notes',usccb+'leviticus/11']
const birds=deut(14,' and note on 12–18')
const kosher=['Chabad · Which Animals Are Kosher?','https://www.chabad.org/library/article_cdo/aid/133726/jewish/Which-Animals-Are-Kosher.htm']
const fowl=['Chabad · What Are the Signs of a Kosher Bird?','https://www.chabad.org/library/article_cdo/aid/3649755/jewish/What-Are-the-Signs-of-a-Kosher-Bird.htm']
const griffon=['Catholic Encyclopedia · Animals in the Bible, “Griffon”','https://www.newadvent.org/cathen/01517a.htm']
const diet=['Catechism §582 · Jesus and the dietary law','https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_two/article_4/paragraph_1_jesus_and_israel.html']
const d=(body,id,why,source=deut(14))=>[body,id,why,...source]
const l=(body,id,why,source=lev)=>[body,id,why,...source]

export default {
  'Deut.14.1':d(
    'The opening words give a reason before a rule. Because Israel belongs to God as his children, even mourning a death is to express that relationship. The ban concerns two particular ways of marking the body in grief.',
    'Lev.19.28','Leviticus also names cutting the body in mourning and ends with a reminder of who is speaking.'),
  'Deut.14.2':d(
    'In the Douay wording, “peculiar” means belonging especially to someone. This is a claim about God’s choice of Israel. It explains why a chapter on holiness can turn immediately to the household table.',
    'Exod.19.5','At Sinai God uses the same language of a treasured possession while claiming the whole earth as his.'),
  'Deut.14.3':d(
    'This sentence introduces the food rules in verses 4–21. “Unclean” here describes what Israel must leave off the table. The chapter does not say that an animal is evil or explain the list as a set of health precautions.',
    'Lev.20.25','The command to distinguish animals appears beside the statement that God has set Israel apart.'),
  'Deut.14.4':d(
    'An ox, a sheep and a goat would be familiar to a herding household. The list starts with these domestic animals before moving to wild game and then, in verse 6, to the features the animals share.',
    'Deut.12.21','A household far from the sanctuary can slaughter animals from its own herds or flocks for a local meal.'),
  'Deut.14.5':d(
    'A “hart” is a male deer. Other names in this list of wild game vary widely between translations. Compare the final animal in the Douay text with the mountain sheep in the NABRE. The names are harder to match than the rule that follows.',
    'Lev.17.13','Leviticus addresses the hunter who has caught permissible game and still has a duty concerning its blood.'),
  'Deut.14.6':d(
    'The word “and” carries the rule. The hoof must split into two and the animal must chew the cud, bringing food back up to chew again. These two signs still figure in Jewish observance of kashrut, the laws governing food.',
    'Lev.11.3','Leviticus gives the two tests before working through animals that meet only one of them.',kosher),
  'Deut.14.7':d(
    'The “cherogril” is usually identified with the rock hyrax. The hare and hyrax can look as though they are chewing cud. Ancient observers grouped them by that appearance. Neither has the split hoof required here.',
    'Lev.11.5','The parallel law considers the hyrax separately. The next verse turns to the hare.',lev),
  'Deut.14.8':d(
    'The pig reverses the examples in verse 7. It has a divided hoof but fails the other test. Centuries later, the demand to eat pork under threat of death made an ordinary act of eating a public test of religious allegiance.',
    '2Macc.6.18','Eleazar, an elderly Jewish scribe, faces precisely this demand. His refusal carries the food law into a story of martyrdom.'),
  'Deut.14.9':d(
    'As the list moves from land to water the test changes from feet and feeding to fins and scales. A reader can now apply the rule to creatures never named in this chapter.',
    'Lev.11.9','The parallel includes both salt and fresh water. Habitat alone does not decide what can be eaten.'),
  'Deut.14.10':d(
    'The signs in verse 9 work together. This helps explain why observant Jewish households may serve salmon while excluding shellfish. Both come from the water, but only one meets the rule.',
    'Lev.11.12','The closing line of the water section in Leviticus repeats the two identifying features.',kosher),
  'Deut.14.11':d(
    'How does a household recognize a clean bird? The next verses list exceptions without giving a physical test like the one for fish. In traditional Jewish practice a community’s established custom of eating a particular bird helps answer that question.',
    'Deut.14.20','The permission returns at the end of the list. Read the intervening names as exceptions within that frame.',fowl),
  'Deut.14.12':d(
    'What is a “grype”? The Douay–Rheims uses this old name for a large bird of prey, probably the bearded vulture. The Hebrew word peres suggests a breaker. Some identifications in this list remain uncertain. Verse 11 permits clean birds, and this verse begins the exceptions. The rule concerns what Israel may eat as a people set apart for God.',
    'Lev.11.13','Compare the second bird in each list. The Douay calls it a “griffon” here. Both passages use the same Hebrew word, and the Latin Vulgate has gryphem in both.',griffon),
  'Deut.14.13':d(
    'The Douay names a “ringtail,” while the NABRE groups kites and falcons here. Ancient bird names do not always correspond to one modern species. “According to their kind” extends the list beyond a single specimen.',
    'Lev.11.14','The companion list in Leviticus is shorter at this point, but it too speaks of kinds of birds.',birds),
  'Deut.14.14':d(
    'The raven family is excluded from Israel’s food. Yet in the story of Elijah these very birds carry food to a prophet. Keeping a bird off the table says nothing about whether God can use it for good.',
    '1Kgs.17.6','The ravens bring Elijah bread and meat by the stream each morning and evening.'),
  'Deut.14.15':d(
    '“Larus” in the Douay is close to the Latin word larum in the Vulgate. The Catholic Public Domain Version renders it “gull.” The NABRE proposes a different set of birds here. The four names continue the exceptions to verse 11.',
    'Lev.11.16','This is one line where the Douay repeats the same four names in the same order in both books.',birds),
  'Deut.14.16':d(
    'The Douay names three water birds here. The NABRE names three owls. This striking difference shows why it is risky to build a religious explanation on the habits of one proposed species.',
    'Lev.11.17','Compare the nearby group of three birds in Leviticus. Even within the Douay the two lists do not match line for line.',birds),
  'Deut.14.17':d(
    'The difficult “porphirion” is the middle bird in this line. The Catholic Public Domain Version calls it a marsh hen. The NABRE places the cormorant last. Focus first on the instruction that governs the whole list.',
    'Deut.14.12','The opening prohibition still governs this verse, which contains only names.',birds),
  'Deut.14.18':d(
    'The “houp” is the hoopoe. Why is a bat beside it? The ancient list groups creatures by how they move. Flight connects them here even though a bat is a mammal in modern biology.',
    'Lev.11.19','The same pair closes this list in Leviticus, just before the discussion of winged insects.',lev),
  'Deut.14.19':d(
    'The description now fits winged insects that also crawl. Read this compact rule with the next line and with Leviticus, which gives more detail about insects that leap.',
    'Lev.11.21','The law singles out the structure of the legs and the ability to jump. The next verse names examples.',deut(14,' and note on 19–20')),
  'Deut.14.20':d(
    'This permission closes the section about winged creatures. In a Catholic reading, Jesus later draws attention to what comes from a person’s heart. Catholics read these distinctions as part of Israel’s training in holiness and do not keep this list as a dietary code.',
    'Mark.7.19','Jesus distinguishes the route food takes through the body from the heart, where he locates the source of sinful choices.',diet),
  'Deut.14.21':d(
    'Two rules meet here. An animal that dies on its own is excluded from Israel’s table, with different provisions for outsiders. A “kid” is a young goat and its “dam” is its mother. The reason for the second rule remains uncertain. The text gives no account of a ceremony behind it.',
    'Exod.23.19','Exodus puts the same ban on cooking a young goat beside an instruction about the first produce of the land.',deut(14,' and note on verse 21')),
  'Deut.14.22':d(
    'A tithe is a tenth. The subject now shifts from which foods a household may eat to how it will share the harvest. Setting aside produce each year prepares for the meal described next.',
    'Lev.27.30','Leviticus describes the claim God has on a share of both grain and fruit.'),
  'Deut.14.23':d(
    'The giver eats at this feast. Bringing the harvest before God teaches reverence through a repeated experience of dependence and gratitude. The chosen place gathers many households around the same act of worship.',
    'Deut.12.7','The earlier instruction also brings eating, rejoicing and the work of a household together in God’s presence.'),
  'Deut.14.24':d(
    'A large harvest can make obedience harder. How can a family carry a tenth of its produce over a long distance? The next two verses answer that practical question without cancelling the journey.',
    'Deut.12.21','Distance from the sanctuary also raises a practical question about ordinary meals. Compare the different solution given there.'),
  'Deut.14.25':d(
    'Money makes the harvest portable. Follow the sequence through verse 26. The family sells produce at home, carries its value to the sanctuary and spends it on a shared meal.',
    'Deut.14.26','The next instruction shows why the money goes with the family and what it is for.'),
  'Deut.14.26':d(
    'At the destination the family can choose food and drink for a celebration. The freedom of choice serves a shared purpose, rejoicing in God’s presence. Verse 27 immediately asks who else needs a place at that table.',
    'Deut.16.14','The guest list at the harvest festival includes servants and neighbors who might otherwise miss the celebration.'),
  'Deut.14.27':d(
    'A family can forget its neighbor while thanking God for a harvest. The Levite has no comparable tribal allotment to farm. That difference in access to land is the reason given for including him.',
    'Deut.18.1','The law governing Levi’s tribe explains how its members share in offerings in place of a landed inheritance.'),
  'Deut.14.28':d(
    'The important change is location. In the third year food is stored “within thy gates,” in the local community. People who lack their own harvest can reach it there.',
    'Deut.26.12','The later declaration about the third year identifies the very people who should receive this produce.'),
  'Deut.14.29':d(
    'The chapter began with what should stay off the table. It ends by asking who must have enough to eat. A Levite, an immigrant, an orphan and a widow can all lack a reliable share in the harvest. Their hunger is the measure of whether the community has shared enough.',
    'Deut.24.21','Leaving grapes behind for others to gather gives the same concern a second practical form.'),

  'Lev.11.1':l(
    'Moses and Aaron both receive this instruction. Aaron has just heard what priests must teach. The next chapter gives them a concrete subject that will matter to families at home as well as to priests at the sanctuary.',
    'Lev.10.10','Aaron’s charge includes the very distinction between clean and unclean that closes chapter 11.'),
  'Lev.11.2':l(
    'The priests are to teach all Israel. The opening question is practical. Among the living things on land, which may the people eat? Verses 9 and 13 move the same question to the water and the air.',
    'Deut.14.4','The second account starts by naming three familiar animals a family may eat.'),
  'Lev.11.3':l(
    'A person can check the shape of a hoof and watch how an animal feeds. Both signs are necessary. Verses 4–7 deliberately choose cases in which one sign on its own would lead to a wrong answer.',
    'Deut.14.6','Deuteronomy spells out what a divided hoof looks like and retains the second test of chewing the cud.'),
  'Lev.11.4':l(
    'The camel is the first difficult case. It chews the cud, yet its foot does not meet the description of a split hoof in verse 3. The law therefore excludes camel meat.',
    'Lev.11.7','The pig presents the reverse case. Its hoof meets the test while its feeding does not.'),
  'Lev.11.5':l(
    '“Cherogrillus” is an older name for the animal usually identified as a rock hyrax. Its jaw movements can resemble chewing cud. The passage uses visible features to place it among the animals without a qualifying hoof.',
    'Deut.14.7','The shorter word “cherogril” in the Douay text of Deuteronomy refers to the same animal.'),
  'Lev.11.6':l(
    'A hare can appear to be chewing cud, although it is not a ruminant in modern zoology. The law groups it by visible behavior. The absence of the required hoof settles the question of eating it.',
    'Lev.11.3','The general rule requires both features, so an observer need only see the hare’s feet to rule it out.'),
  'Lev.11.7':l(
    '“Swine” means pigs. The pig’s hoof makes it a useful final test case. A split hoof alone would admit it, yet it does not chew the cud. Both signs still matter for determining which land animals are kosher.',
    '2Macc.7.1','The brothers and their mother face a ruler who tries to make them break this particular food law.',kosher),
  'Lev.11.8':l(
    'Two actions are distinguished. The first concerns eating meat. The second concerns handling a dead animal. The word “carcasses” matters when deciding whether this passage says anything about touching a living animal.',
    'Lev.11.24','The later instructions give a time limit for the ritual effect of touching a carcass.'),
  'Lev.11.9':l(
    'For creatures in water the signs are fins and scales. The same test applies in fresh water and salt water. A person does not need a separate list for each river, lake or sea.',
    'Deut.14.9','Deuteronomy compresses the rule into a single phrase covering all that lives in water.'),
  'Lev.11.10':l(
    'Verse 9 told the reader what to look for. This sentence deals with everything that fails that test, including moving creatures in water that are very different from fish.',
    'Deut.14.10','The parallel gives the consequence in plain terms. These creatures are excluded from the meal.'),
  'Lev.11.11':l(
    'The sentence begins in verse 10. The strong word “detestable” is followed by two instructions about practice. Avoid their flesh as food and avoid their dead bodies.',
    'Lev.11.8','The paragraph on land animals ends with the same pairing of eating and contact.'),
  'Lev.11.12':l(
    'The repetition closes the section on water creatures. In Jewish food practice this explains the different treatment of fish such as carp and animals such as crabs, even if people catch both in the same waters.',
    'Lev.11.9','Return to the opening line to see the positive form of the rule that ends here.',kosher),
  'Lev.11.13':l(
    'With birds, a list of names replaces the two physical tests used for other animals. The Douay’s “griffon” probably means a bearded vulture here. The name refers to a real bird of prey, despite its resemblance to the name of a mythical creature.',
    'Deut.14.12','The same three birds open the Douay list in Deuteronomy, where the second one is called a “grype.”',griffon),
  'Lev.11.14':l(
    'Here “kite” names a bird of prey. The phrase about its kind broadens the scope of the name. Modern translators sometimes differ about which birds belong in each place on the list.',
    'Deut.14.13','The Douay list in Deuteronomy adds the name “ringtail” alongside the vulture and kite.'),
  'Lev.11.15':l(
    'The law excludes all the birds of the raven group. Notice what another biblical writer can still say about them. The psalm uses the cries of young ravens to picture how God attends to creatures in need.',
    'Ps.146.9','This psalm names young ravens among those fed by God. A food restriction leaves their place in creation intact.'),
  'Lev.11.16':l(
    'The strange word “larus” survives almost unchanged from the Vulgate. Compare the Catholic Public Domain Version, which says “gull.” The Hebrew bird names present harder questions than a simple change from Latin to English can settle.',
    'Deut.14.15','The same sequence of names appears in the other list, including “larus” in third place.'),
  'Lev.11.17':l(
    'Among these three birds, the cormorant appears in both the Douay translation and the NABRE. The names on either side differ. Compare the position of the whole group before assigning a modern name to any one bird.',
    'Deut.14.17','The cormorant occurs first in this Douay group rather than second. The sequence varies between books.'),
  'Lev.11.18':l(
    'The final name, “porphyrion,” reflects the Latin text. Compare how the Catholic Public Domain Version uses “marsh hen.” Traditional Jewish communities can rely on an established practice of eating a particular bird when ancient names are difficult to identify.',
    'Deut.14.17','Look for the related spelling “porphirion” in the Douay version of the second list.',fowl),
  'Lev.11.19':l(
    'The closing pair is the hoopoe, called “houp” in this edition, and the bat. The list places creatures that fly together. The modern distinction between birds and mammals answers a different question.',
    'Deut.14.18','The other list ends with the same pair before turning to smaller winged creatures.'),
  'Lev.11.20':l(
    'The subject has narrowed to winged insects moving along the ground. Read “upon four feet” with verse 21, which separately describes the limbs used for jumping. The motion of the creature is the clue to the exception.',
    'Deut.14.19','The shorter account describes a creature that both creeps and has wings.'),
  'Lev.11.21':l(
    'In the Douay text this line leaves the sentence unfinished. The longer legs allow the creature to leap. Verse 22 supplies the permission and names examples of the group.',
    'Lev.11.22','The words that open the next verse complete the exception begun here.'),
  'Lev.11.22':l(
    'The old names belong to groups of jumping insects, including locusts. This exception helps explain a detail about John the Baptist. His wilderness diet can sound unusual to a modern reader while fitting a provision of the law.',
    'Matt.3.4','Matthew names locusts and wild honey as John’s food in the wilderness.'),
  'Lev.11.23':l(
    'The general exclusion resumes after the exception for leaping insects. Knowing the exception exists is different from knowing how to identify each permitted kind. Most Jewish communities today avoid even locusts, while some Yemenite communities preserve a tradition of eating them.',
    'Lev.11.21','The leaping legs separate the preceding exception from the general rule that resumes here.',kosher),
  'Lev.11.24':l(
    'The question changes here. Even someone who eats nothing may have to handle a dead animal. The resulting ritual condition lasts until evening. That time limit helps distinguish temporary impurity from a judgment about a person’s character.',
    'Lev.22.7','In the case of a priest, sunset matters for when he can again eat sacred food after washing.'),
  'Lev.11.25':l(
    'Removing a carcass may be necessary. In addition to waiting until sunset, the person who carries it must wash the clothes worn during the task. Compare what the previous verse requires for simple contact.',
    'Lev.11.24','Touching alone brings a wait until evening. Carrying adds the need to wash one’s clothing.'),
  'Lev.11.26':l(
    'The text returns to the hoof and cud tests from the start of the chapter. This time it applies the distinction to contact. Verses 24–25 supply the setting of handling dead animals.',
    'Lev.11.3','At the opening the same signs answered a question about eating. Here they help identify the carcass.'),
  'Lev.11.27':l(
    'An animal walking “upon hands” walks on paws. The older wording pictures the spread of the toes. The rule concerns touching the remains of those animals and gives evening as the end of this condition.',
    'Lev.11.28','Carrying the same remains brings an additional requirement for the person’s clothes.'),
  'Lev.11.28':l(
    'A person who carries away a dead animal with paws may return to ordinary ritual standing. The verse gives a sequence of washing and waiting. It does not require the permanent exclusion of the person who did the work.',
    'Lev.11.25','The instruction for carrying other carcasses uses the same two steps.'),
  'Lev.11.29':l(
    'The list turns to small creatures that move close to the ground. Even the surprising word “crocodile” needs caution. The NABRE has kinds of lizards here. The following cases imagine such a creature falling into a household vessel.',
    'Lev.11.33','The case of a dead animal in a clay pot shows why the preceding list matters in a home.'),
  'Lev.11.30':l(
    'Five more names finish the list. The Douay preserves “stellio” from the Latin. Compare the different names for lizards in the NABRE. The next verse applies one rule to the whole group despite the difficulty of identifying its members today.',
    'Lev.11.31','The consequence depends on contact with a dead animal belonging to this group.'),
  'Lev.11.31':l(
    'The word “these” gathers the creatures from both preceding verses. Touching one of their dead bodies changes the person’s ritual status until evening. The next verses turn from people to objects.',
    'Lev.22.5','The same kind of contact matters in instructions about a priest’s share of sacred food.'),
  'Lev.11.32':l(
    'Imagine finding a dead mouse on a work garment. The garment goes into water and can be used again in a clean state after evening. The material of the object matters, as the next case shows.',
    'Lev.15.12','In another case involving impurity, a wooden utensil can be washed while a clay vessel must be broken.'),
  'Lev.11.33':l(
    'An “earthen vessel” is a clay pot. The law specifies that the animal has fallen inside. Immersing the pot like the objects in verse 32 will not do. The owner loses the vessel.',
    'Lev.6.28','Even in rules for cooking an offering, the treatment of clay differs from that of metal.'),
  'Lev.11.34':l(
    '“Meat” here means food, and “liquor” means a drink. The case follows the route of water poured out of the affected pot. It can change the status of food that the dead animal itself never touched.',
    'Lev.11.38','The later case of damp seed also makes the presence of water decisive.'),
  'Lev.11.35':l(
    'An oven extends the case from a kitchen container to equipment used to prepare a meal. Losing this equipment could be costly. The instruction concerns a dead creature falling on it, continuing the case from verse 32.',
    'Lev.11.33','The clay vessel offers a smaller example of an object the owner cannot restore simply by washing.'),
  'Lev.11.36':l(
    'A spring or cistern remains available to the community. The person who touches the carcass is considered separately. The status of that person and the status of the water can differ.',
    'Lev.11.34','Compare the water poured from a contaminated household vessel. The type of water source matters.'),
  'Lev.11.37':l(
    '“Seed corn” means grain meant for sowing. This seed can still be used after a dead creature falls on it. Read one verse further to identify the condition that changes the ruling.',
    'Lev.11.38','Once the seed has been moistened the result is different, even with the same kind of contact.'),
  'Lev.11.38':l(
    'The order of events matters. Water is put on the seed first. A dead creature then comes into contact with it. The text distinguishes this case from dry seed without offering a biological explanation.',
    'Lev.11.37','The preceding ruling on dry seed is the comparison needed to see why the water is mentioned.'),
  'Lev.11.39':l(
    'Even an animal from a permitted species can leave a carcass that causes ritual impurity if it dies on its own. Species and manner of death are two different questions.',
    'Deut.14.21','Deuteronomy explicitly addresses eating an animal that died on its own. This verse in Leviticus concerns touching it.'),
  'Lev.11.40':l(
    'The law now considers eating or carrying the remains of the animal from verse 39. Both actions require washing clothes and waiting until evening. A statement about recovering ritual purity should be read alongside the separate food rules.',
    'Lev.17.15','This passage describes washing after eating an animal found dead or killed by another animal.'),
  'Lev.11.41':l(
    'The discussion returns to food after the cases about handling carcasses. In the Douay, “taken for meat” means eaten as food. The next line spells out what is meant by creatures that creep.',
    'Lev.11.42','The description broadens to several ways in which small creatures move across the ground.'),
  'Lev.11.42':l(
    'The list ranges from animals sliding along on their bellies to creatures with many feet. Their ways of moving differ, yet the same food rule applies. Genesis also groups creatures by how they move.',
    'Gen.1.25','Genesis includes creatures that creep among the works God calls good. A restriction on eating them can coexist with that judgment.'),
  'Lev.11.43':l(
    'The address turns from the creatures to the people themselves. Decisions about eating affect their readiness for life with a holy God. Read the sentence into the next verse to hear the reason the law gives.',
    'Lev.11.44','The reason begins with who God is and the kind of people Israel is called to be.'),
  'Lev.11.44':l(
    'God’s own holiness gives the food laws their purpose within the covenant. First Peter takes up this call and applies it to the whole conduct of Christians. The call reaches well beyond the moment of choosing a meal.',
    '1Pet.1.16','Peter quotes the command to be holy, grounding the conduct of his readers in the holiness of the one who called them.'),
  'Lev.11.45':l(
    'The speaker identifies himself by what he did for Israel in Egypt. Rescue comes first. The food laws ask the freed people to remember whose they are in the daily decisions of a household.',
    'Deut.5.15','The Sabbath command also draws a household obligation from the memory of liberation from slavery.'),
  'Lev.11.46':l(
    'The closing summary gathers land animals, winged creatures, water creatures and those moving close to the ground. Thinking back through those groups helps a reader see the order beneath the long sequence of cases.',
    'Gen.1.21','The creation account likewise puts the life of the waters and winged creatures side by side.'),
  'Lev.11.47':l(
    'The closing goal is to learn discernment. Israel practices it through decisions about food and contact. The Catechism reads Jesus’ teaching as bringing that education to fulfillment by directing attention to the heart, where evil choices take shape.',
    'Mark.7.21','Jesus names the source of acts such as theft and murder. The question has moved from the contents of a meal to the choices of the person.',diet),

  'Deut.1.14':d(
    'The people agree to share the work of judging disputes. They have a part in recognizing trustworthy leaders, and Moses has a part in appointing them. Their agreement prepares for the appointments in the next verse.',
    'Exod.18.22','Jethro’s proposal in Exodus explains how sharing ordinary cases can relieve Moses of an impossible workload.',deut(1)),
  'Deut.1.18':d(
    'This short summary closes the account of appointing judges. Before narrating the departure from Horeb, Moses reminds the entire assembly that they had received instructions about living together.',
    'Deut.1.17','One instruction makes the summary concrete. The powerful and the powerless must receive the same hearing.',deut(1)),
  'Deut.1.20':d(
    'The “mountain of the Amorrhite” means the hill country of the Amorites. Moses recalls standing at its edge after the journey from Horeb. The people are close enough to enter, yet the next decision concerns whether they trust the promise.',
    'Deut.1.22','The people respond by proposing a scouting party to identify routes and towns.',deut(1)),
  'Deut.2.17':d(
    'Read across the verse break. The generation of fighting men has died, and the Lord speaks again about the journey. The instructions that follow limit where the new generation may fight.',
    'Deut.2.19','The command regarding Ammon requires Israel to recognize a gift of land made to another people.',deut(2)),
  'Deut.2.35':d(
    '“Except” looks back to the destruction of the people in the preceding verse. The narrative reports that livestock and goods survived as plunder. The contrast is deliberately hard to read. Benedict XVI asks readers to face biblical violence in its historical setting and to read it in the light of Christ.',
    'Matt.5.44','Jesus commands love of enemies. An ancient account of taking a city gives no warrant to attack civilians today.',
    ['Benedict XVI · Verbum Domini §42','https://www.vatican.va/content/benedict-xvi/en/apost_exhortations/documents/hf_ben-xvi_exh_20100930_verbum-domini.html']),
  'Deut.3.7':d(
    '“Prey” here means plunder. After describing the killing of the inhabitants of Og’s towns, the narrator lists what the victors kept. The repetition links this campaign in Bashan to the preceding one against Sihon.',
    'Deut.2.35','The same distinction between destroyed lives and retained property appears at the end of the earlier campaign.',deut(3)),
  'Deut.3.19':d(
    'Some tribes already have land east of the Jordan. Their households and herds may stay there while their fighting men help the other tribes. Read verse 20 to see what will release them from that duty.',
    'Josh.1.14','Joshua recalls this arrangement when he gathers the people for the crossing.',deut(3)),
  'Deut.4.17':d(
    'This line continues the warning against making an image to stand for God. At Horeb the people heard a voice but saw no shape. Choosing an animal or a bird would supply a form that the encounter itself never gave them.',
    'Deut.4.15','The memory of hearing God in the fire without seeing a figure explains the list that follows.',deut(4)),
  'Deut.5.12':d(
    'To sanctify the Sabbath is to set this day apart for God. Deuteronomy calls the household to observe it and then explains how rest recalls release from slavery. Exodus gives another reason for the same rhythm.',
    'Exod.20.11','Exodus grounds the seventh day in God’s rest after creation. Compare Deuteronomy 5:15 on freedom from Egypt.',deut(5)),
  'Deut.5.13':d(
    'The six days of work prepare the contrast with the seventh. The next verse prevents a householder from securing personal rest by simply handing the work to a servant.',
    'Deut.5.14','The instruction gives servants rest on the same terms as those who direct their work.',deut(5)),
  'Deut.5.19':d(
    'The command briefly names a boundary in dealings with neighbors. A person may not take what belongs to another. Paul develops a positive obligation from the same command by asking what someone can contribute to a neighbor in need.',
    'Eph.4.28','Paul directs the former thief to work honestly and share the result with others.',deut(5)),
  'Deut.5.28':d(
    'What has God approved? The frightened people have asked Moses to listen on their behalf and relay what he hears. Their promise to obey is welcome. The next verse asks whether that resolve will last.',
    'Deut.5.27','The people’s own words identify the request to which God is responding.',deut(5)),
  'Deut.7.11':d(
    '“Therefore” points back to the love and faithfulness just described. The order matters. Moses reminds Israel that God brought them out of slavery before calling them to a life of obedience.',
    'Deut.7.8','God’s love and his oath to the ancestors explain the rescue on which this command rests.',deut(7)),
  'Deut.8.13':d(
    'The list grows from livestock to precious metals and everything else a household owns. The sentence has not finished. Verse 14 names the danger that comes with such security, forgetting who made freedom possible.',
    'Deut.8.17','Moses imagines the boast of a prosperous person who credits only personal ability for everything acquired.',deut(8)),
  'Deut.11.27':d(
    'This is the first half of a public choice. Moses ties the blessing to listening and acting on the commandments. The warning in verse 28 sets out the opposite path of following other gods.',
    'Deut.30.19','Near the end of his address Moses restates the alternatives in the language of life and death.',deut(11)),
  'Deut.11.31':d(
    'Moses speaks from the far side of the Jordan about a crossing still to come. Possession of the land raises the practical question of how the people will live there. The next chapter begins to answer it with instructions about worship.',
    'Deut.11.32','The very next sentence joins taking possession to the duty to keep the law.',deut(11)),
  'Deut.15.15':d(
    'The “this” at the end points to the duty to provide for someone leaving servitude. Israel knows from its own history what it means to be freed. The departing worker needs resources for a life beyond the household.',
    'Deut.15.14','Animals, grain and wine give practical substance to the gift of freedom.',deut(15)),
  'Deut.16.13':d(
    'Tabernacles is the Feast of Booths, also called Sukkot. The threshing floor and winepress mark the end of agricultural work. The seven days turn a season of gathering in produce into a time of shared joy.',
    'Deut.16.14','The invitation goes beyond the farmer’s immediate family to people who may have no harvest of their own.',deut(16)),
  'Deut.19.19':d(
    'The judges have established that a witness deliberately tried to harm someone by lying. The penalty is measured by the harm the accusation was meant to bring upon the other person. This is a warning about the power of testimony.',
    'Deut.19.18','The judges must investigate carefully before reaching that conclusion about the witness.',deut(19)),
  'Deut.22.27':d(
    'The field explains why nobody came to help the woman who was attacked. The law explicitly clears her of guilt. This ancient example must never be used to infer consent from silence or to blame someone for failing to cry out.',
    'Deut.22.26','The preceding verse compares the attack to an assault on someone’s life and assigns no guilt to the victim.',deut(22)),
  'Deut.23.12':d(
    '“Necessities of nature” refers to relieving oneself. The army must set aside a place outside the camp. The following instructions connect the handling of bodily waste to the holiness of a camp in which God is present.',
    'Deut.23.14','The reason given is that the Lord walks among the people in the camp.',deut(23,':13–15 · NABRE numbering')),
  'Deut.24.3':d(
    'The case begun in verse 1 continues. The second marriage has ended through divorce or death. Only in verse 4 do we reach the ruling about whether the first husband can take the woman back. The passage assumes that divorce occurs.',
    'Matt.19.8','Jesus distinguishes the concession Moses made in the face of human hardness from God’s purpose in marriage.',deut(24)),
  'Deut.24.11':d(
    'The lender must wait at the door. Although the borrower owes a pledge as security, the borrower still decides what to carry out. Debt gives the lender no right to search a neighbor’s home.',
    'Deut.24.10','The prohibition on entering the house explains the instruction to stand outside.',deut(24)),
  'Deut.24.21':d(
    'A vineyard owner must stop after the first gathering, even when some grapes remain. The people named at the end have a claim on what is left. This practice is called gleaning.',
    'Deut.24.19','The same principle governs a forgotten bundle of grain in a field.',deut(24)),
  'Deut.24.22':d(
    'The landowner is asked to remember a time when Israel had no control over its own labor. That memory explains why the household must leave some grain, olives and grapes for other people.',
    'Deut.15.15','The same memory of slavery explains the duty to equip a worker leaving servitude.',deut(24)),
  'Deut.26.3':d(
    'The farmer carrying a basket speaks in the first person about entering the land. A promise made to ancestors becomes part of this worshipper’s own story. The produce in hand gives the declaration a visible sign.',
    'Deut.26.10','At the end of the recital the speaker presents the first produce as a response to the gift of land.',deut(26)),
  'Deut.26.9':d(
    '“Milk and honey” pictures a land capable of feeding a people. The speaker has just recalled forced labor and an appeal for rescue. Now the family can bring the produce of its own soil to the sanctuary.',
    'Deut.26.2','The basket mentioned at the start of the ceremony makes this description of abundance tangible.',deut(26)),
  'Deut.27.9':d(
    'The word “today” draws the listening generation into the covenant. Israel has been called God’s people before. Each community hearing the declaration must now accept the obligations of that identity.',
    'Exod.19.6','At Sinai the people had already heard a call to be a holy nation.',deut(27)),
  'Deut.27.11':d(
    'This short introduction shifts the scene from the altar and inscribed stones to a ceremony involving the tribes. Read on to see how two mountains give a public form to the choice of blessing or curse.',
    'Josh.8.33','The later account places the assembly on two sides of the ark near Gerizim and Ebal.',deut(27)),
  'Deut.28.18':d(
    'This solemn warning reverses the blessing of verse 4 in almost the same order. The future of a whole community is at stake, from children to crops and herds. It would be wrong to use these words to diagnose the guilt of a family that suffers.',
    'Deut.28.4','The corresponding blessing names the same sources of life and livelihood.',deut(28)),
  'Deut.28.19':d(
    'Coming in and going out are opposite movements that together cover a whole day. The effect is to picture trouble following the people across the familiar boundary between home and the world outside.',
    'Deut.28.6','The earlier blessing uses the same paired movements to express security wherever people go.',deut(28)),
  'Deut.28.39':d(
    'The farmer does all the work of preparing a vineyard but loses the crop before tasting it. The warning joins a series of images in which effort is separated from the enjoyment of its fruit.',
    'Isa.65.21','Isaiah’s picture of restoration reverses this frustration. The people who plant vineyards get to eat their fruit.',deut(28)),
  'Deut.28.41':d(
    'The old phrase about not enjoying one’s children means losing their company. Captivity can carry a generation away from its parents. The image gives the threat of national defeat the scale of a family tragedy.',
    'Deut.28.32','The earlier warning describes helpless parents watching their children pass into the power of another people.',deut(28)),
  'Deut.29.8':d(
    '“Ruben,” “Gad” and “Manasses” are tribal names. Moses points to the land already allotted east of the Jordan as a reason to trust God at the next stage of the journey. Modern editions may number this verse 7.',
    'Deut.3.12','The earlier narrative locates the allotment to Reuben and Gad. The next verse describes the share of Manasseh.',deut(29,':7 · NABRE numbering')),
  'Deut.29.14':d(
    'The sentence reaches beyond those who hear Moses speak. Verse 15 adds those who are absent. The USCCB note includes future generations, which helps explain the insistence on teaching children the covenant.',
    'Deut.31.13','Children who have yet to learn the law are to hear it at a future public reading.',deut(29,':13–14 and note · NABRE numbering')),
  'Deut.29.16':d(
    'Why recall Egypt and the nations along the route now? The next verse names what the travelers saw, images made from ordinary and precious materials. The warning concerns the attraction that rival worship may still hold.',
    'Deut.29.17','The list of materials makes the memory of the journey into a warning about idols.',deut(29,':15–16 · NABRE numbering')),
  'Deut.31.13':d(
    'A child too young to know this story today will be able to hear it at the next public reading. The seven-year cycle allows a new group of listeners to enter the community’s memory and learn how to live in the land.',
    'Deut.31.11','Moses specifies that the reading is to take place when Israel comes together before the Lord.',deut(31)),
  'Deut.31.15':d(
    'The cloud marks the place of encounter at the entrance to the tent. Joshua stands with Moses as the transfer of leadership approaches. A familiar sign of God’s presence links the old leader’s mission with the new one.',
    'Exod.33.9','The same sign appeared at the entrance when the Lord spoke with Moses on the wilderness journey.',deut(31)),
  'Deut.31.22':d(
    'A “canticle” is a song. Moses both writes it down and teaches it to the people. A written record can be preserved, while a song can travel in the memory of people who hear it.',
    'Deut.31.19','The purpose of learning it by heart is to preserve a witness to the covenant even when the people stray.',deut(31)),
  'Deut.31.30':d(
    'This line announces the performance of the song. The chapter division can make it sound as though we have missed the words. They begin in the very next line, with the whole assembly listening.',
    'Deut.32.1','The first words call heaven and earth to listen alongside the human audience.',deut(31)),
  'Deut.32.45':d(
    'The song has ended and Moses returns to ordinary speech. The next command shows what the listeners should do with what they have heard. The song is to shape the instructions they give their own children.',
    'Deut.32.46','Moses moves from public recitation to the responsibility of each household to pass on the law.',deut(32)),
  'Deut.32.50':d(
    'To be “gathered to thy people” is a way of speaking about death and joining those who have gone before. Moses will die on a different mountain from Aaron. Their shared fate matters more here than a shared burial place.',
    'Num.27.13','An earlier announcement also pairs the brothers and tells Moses that he will see the land before he dies.',deut(32))
}
