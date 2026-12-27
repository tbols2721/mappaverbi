// Ecclesiasticus follows Douay–Rheims numbering. A number alone points within this chapter.
const guides = {}
function group(chapter, companion, why, verses) {
  const id = n => 'Sir.' + chapter + '.' + n
  const ref = typeof companion === 'number' ? id(companion) : companion
  const label = 'Douay–Rheims · Ecclesiasticus (Sirach), chapter ' + chapter
  const url = 'https://drbo.org/chapter/26' + String(chapter).padStart(3, '0') + '.htm'
  for (const [verse, text] of Object.entries(verses)) {
    guides[id(verse)] = [text, ref, why, label, url]
  }
}
export default guides

group(1, 9, 'The verbs for counting and measuring return when the Creator himself takes the measure of wisdom.', {
  2:'The questions range from a single raindrop to the entire sky. Even time enters the count through the days of the world.',
  6:'A root lies out of sight. The question asks who can uncover the source from which wise decisions grow.',
  7:'From the hidden root the poet turns to footsteps. Even someone who sees a few tracks cannot trace all the paths wisdom takes.',
  8:'The long list of titles answers a series of questions with one figure. The king on the throne also made everything under his rule.',
  10:'The one who measures wisdom pours her out. All creation shares in this gift, and the line ends with those who love the giver.'
})
group(1, 'Sir.2.10', 'Sirach addresses those who fear God and asks them to love him. The two responses belong together.', {
  12:'Joy appears twice in quick succession. The teacher expects reverence for God to change how it feels to live as well as how long.',
  13:'After the promise of many days comes a harder test. Can someone still be called blessed on the very day of death?',
  14:'Between two praises of reverence comes this short definition. Love for God counts as wisdom in its own right.',
  15:'Wisdom takes the part of a woman who makes herself known. Those who see what she does come to love her.'
})
group(1, 16, 'The image of a beginning in the womb puts the blessings of a whole lifetime in view.', {
  18:'“Religiousness” means devotion to God. Its first task here is to guard the heart, the very place where joy can take root.',
  19:'The refrain from verse 13 returns after the mention of the womb. Sirach has traced reverence from life’s beginning to its close.',
  20:'Fear of God has already been called the beginning of wisdom. The same reverence brings the tree all the way to harvest.',
  21:'Picture wisdom managing a household after harvest. The barns have enough in store to feed people beyond the season of plenty.',
  22:'A crown marks the highest honor. The poet names peace and salvation as the gifts that make this crown worth wearing.'
})
group(1, 9, 'The opening account places the full knowledge of wisdom with God, who can share it with others.', {
  23:'“Numbered” echoes the opening puzzle about counting the sand. The last words direct attention from measurement to the giver of both gifts.',
  24:'Wisdom now does the giving. Her pupils receive the ability to judge how to act, and their sound decisions earn respect.',
  25:'What looked hidden in verse 6 now has a name. Reverence for God is the root that feeds every branch of wisdom.',
  26:'How can the same store of knowledge be precious and repulsive? A person set on sin has reason to dislike what wisdom reveals.'
})
group(1, 29, 'Patience makes room for joy to return after the first surge of anger.', {
  28:'“High spirits” here describes an arrogance that flares into anger. A person who fears no one finally suffers from his own temper.',
  30:'One person keeps quiet and many others speak. By waiting for the right moment, the wise person lets others recognize his restraint.'
})
group(1, 35, 'The sentence ends by naming faith and meekness as qualities that please God.', {
  31:'The treasure chest opens again. Among its valuables is discipline, a gift that can feel unwelcome when it comes as correction.',
  33:'The son can begin before he feels wise. He already knows enough to do justice while he waits for God’s gift.',
  34:'The verse breaks off just as it asks what God finds pleasing. Read on to see how reverence shapes a person’s character.'
})
group(1, 39, 'Public exposure in the assembly reveals the distance between an outward show of devotion and a hidden purpose.', {
  36:'A double heart tries to approach God while keeping a second allegiance. The warning reaches behind outward acts of worship.',
  37:'The speaker sets a trap for himself. Words chosen to impress an audience can trip him when his conduct becomes known.',
  38:'“Them” refers to the lips in the previous line. Guarding speech protects the speaker from a fall that begins with his own words.',
  40:'The closing line gives the reason for the fall. Deceit had filled the place where the chapter promised wisdom would bring joy.'
})

group(3, 3, 'God confirms the authority of both parents, making family relationships part of devotion to him.', {
  2:'The father asks for two responses in order. Children first hear his judgment and then put it into practice.',
  4:'The prayer for pardon includes a change in conduct. The person who asks forgiveness also learns to refrain from the same sins.',
  5:'Honoring a mother may cost time or money. Sirach pictures each such expense as a deposit that adds to a treasure.',
  6:'The son appears in two roles at once. How he treats his own father matters for the joy he hopes to find as a parent.',
  8:'Calling parents masters makes a claim on the child’s labor. Reverence for God reaches into the practical work of caring for them.',
  10:'The father’s words can outlast the occasion on which he speaks them. His blessing remains with the child into later life.'
})
group(3, 15, 'When a father’s understanding fails, the stronger member of the family has the greater obligation to be patient.', {
  14:'The duty to honor parents continues when their strength fails. Support includes the care taken to spare an aging father needless grief.',
  17:'Ice can look solid until the weather changes. That is the picture of sins losing their hold when God remembers a child’s mercy.'
})
group(3, 22, 'The teacher gives the mind a demanding task within reach, sustained attention to what God has commanded.', {
  21:'The greater a person becomes, the more humility matters. Even the strongest human authority has to reckon with the source of power.',
  23:'The demand to see everything for oneself can keep a pupil from acting on what is already clear.',
  24:'“Unnecessary” limits the warning. Sirach wants students to distinguish questions that deserve effort from those that simply consume it.',
  25:'Even what God has already shown exceeds human understanding. A student who admits limits still has plenty to explore.'
})
group(3, 29, 'Each sin adds weight to the heart. The teacher traces a habit back to the decisions that feed it.', {
  28:'A heart trying to travel two roads cannot make steady progress on either. “Scandalized” carries the sense of stumbling along the way.',
  32:'The promise of success has a specific field here. A wise heart succeeds in doing justice where the divided heart of verse 28 falters.'
})
group(3, 33, 'The image of water quenching fire introduces what happens when someone gives alms.', {
  34:'The helper can also stumble. Sirach pictures God remembering an earlier kindness and providing support when the giver needs it.'
})

group(4, 8, 'The listener owes the poor person a hearing, a gentle answer and whatever payment is due.', {
  2:'Hunger already hurts. Contempt from someone with food can add humiliation and anger to a need that person could relieve.',
  3:'The verb means “give,” as the Latin makes clear. A delay that costs the giver very little can deepen the distress of someone who needs help now.',
  4:'Turning away the face can refuse a plea before the first word is spoken. Sirach asks for the attention that makes a hearing possible.',
  6:'The person denied a hearing still has access to the Creator. Even a bitter protest can reach the ears of God.'
})
group(4, 'Ps.67.6', 'The psalm calls God a father to orphans and a judge who defends widows.', {
  9:'Kind words now give way to intervention. Fear of the powerful can leave an injured person in the very hands that caused the harm.',
  10:'A judge must consider what the family has lost. Sirach asks him to bring a parent’s concern to the case of a fatherless child.',
  11:'The person who acts as a father now takes the place of a child. God answers that care with tenderness beyond a mother’s.'
})
group(4, 15, 'Service to wisdom draws her pupils into the service of God himself.', {
  12:'After asking the reader to protect children, Sirach introduces wisdom as a mother. She gives life and walks ahead to show the way.',
  13:'Watching for wisdom suggests an eager vigil. The reward takes the intimate form of an embrace after a long wait.',
  14:'Life becomes a family inheritance. The blessing follows wisdom through the door of whatever household gives her a home.',
  16:'Before a judge can speak for whole nations, he must learn to listen. Wisdom’s pupil carries that lesson into public life.',
  17:'Trust changes what one can pass on. The pupil receives wisdom herself as an inheritance, and the next generation gains security.'
})
group(4, 18, 'Wisdom walks beside the pupil even during a trial that can feel like abandonment.', {
  19:'Notice who must earn whose trust. After the pupil trusts wisdom, wisdom tests whether she can entrust her teaching to the pupil.',
  20:'“Then” marks the turning point. The guide who made the journey difficult now strengthens the traveler and clears a direct path.'
})
group(4, 25, 'Sirach distinguishes shame that leads to wrongdoing from shame that helps a person turn back.', {
  26:'To “accept” a person here means to show favoritism. Deference becomes dangerous when someone expects you to agree to a lie.',
  31:'Admitting one’s own fault takes humility. That same humility leaves room to refuse someone else’s demand to take part in wrongdoing.'
})
group(4, 1, 'The chapter begins with a claim on the resources of someone who can afford to help.', {
  35:'A lion may look impressive from a distance. Imagine sharing a house with one to understand how a tyrannical head of household looks to dependents.',
  36:'The same hand opens easily when a gift approaches and closes when someone asks for help. The gesture exposes a double standard.'
})

group(5, 8, 'The call to turn back today answers the temptation to count on another chance tomorrow.', {
  6:'The speaker takes a truth about God’s mercy and uses it to excuse plans for further sin. The previous line exposes that calculation.',
  9:'Against the slow rhythm of putting things off day after day, Sirach sets a reckoning that can arrive all at once.',
  10:'The chapter returns to the property in its opening line. Wealth gained by injustice proves useless precisely when its owner most wants security.'
})
group(5, 12, 'Steadiness in judgment should make a person’s words dependable from one conversation to the next.', {
  11:'A farmer uses wind to separate chaff from grain. Someone who turns with every breeze lets the audience decide what counts as true.',
  15:'A single faculty can build a reputation or destroy it. The advice about listening before answering explains how the difference arises.',
  17:'The list ends with the whisperer. Secret attempts to turn people against one another can leave the speaker surrounded by enemies.'
})

group(6, 3, 'The dry tree has lost the leaves and fruit that once made it flourish.', {
  4:'The enemy need only watch. The damage to the tree comes from the very person whose life it represents.'
})
group(6, 'Prov.17.17', 'Proverbs also uses distress to reveal the difference between an acquaintance and someone as close as family.', {
  10:'A table companion shares what costs the host money. Distress asks whether that companion will bear any of the cost himself.',
  11:'Steadfastness earns a friend the freedom of the house. The family can receive him with the confidence they place in the host.',
  15:'The previous line called a friend a treasure. Now the scales fail because there is no quantity of silver that could buy loyalty.'
})
group(6, 18, 'A search that begins in youth can still yield wisdom in old age.', {
  19:'Plowing, sowing and waiting are three different jobs. Waiting for wisdom makes sense once the learner has put in the work.',
  20:'The farmer can taste the first fruit long before a lifetime of learning is over. That prospect encourages a beginner to persevere.',
  21:'The untrained pupil tastes only the unpleasant part of the work and quits before the fruit has a chance to ripen.'
})
group(6, 30, 'The very chains the pupil agrees to wear become protection and a robe of honor.', {
  24:'The son faces the same choice as the pupil who dropped the heavy stone in verse 22. Even advice can be thrown away.',
  25:'Ordinarily a captive tries to escape chains. The pupil voluntarily accepts limits on where his feet go and what his neck will bear.',
  26:'A shoulder has to bend before it can take a load. This small movement gives humility a role in learning.',
  27:'After feet, neck and shoulders comes the mind. Learning takes both concentrated attention and the strength to follow through.',
  29:'Rest comes in the company of the same wisdom that once seemed so heavy. The pupil’s experience of her has changed.',
  31:'A band can restrain a prisoner or support an injury as it heals. The word “healthful” invites the second picture.',
  32:'The pupil who bent his neck for chains now lifts his head for a crown. Discipline has become a visible honor.'
})
group(6, 36, 'Repeated visits to a wise teacher leave a visible mark on the doorstep.', {
  33:'Twice the father says “if.” A teacher can offer lessons, but only the son can decide to give them his attention.',
  34:'Inclining an ear is a first step. A student who grows to love listening will keep seeking wisdom without being prompted.',
  37:'The final teacher is God. Meditation begins with an effort of the mind and ends with the gift of a heart eager for wisdom.'
})

group(7, 3, 'Seeds planted in unjust dealings grow into a harvest far larger than the original act.', {
  1:'Evil changes roles within one line. What a person chooses to do can acquire enough power to take hold of the doer.',
  7:'After warning would-be judges about ambition, the teacher considers the people of the city. Public office gives a person power to injure many.',
  17:'Joining a crowd can make misconduct feel ordinary. The instruction to count oneself apart puts the decision back with each person.',
  18:'The short warning about wrath challenges anyone who expects a long interval between joining in wrongdoing and facing its consequences.'
})
group(7, 36, 'The hand that brings an offering to God must also reach toward the poor.', {
  10:'Prayer and almsgiving share a single command. A person who remembers to ask God for help must remember others who ask for help.',
  11:'The donor is already calculating what God owes him. The repeated reference to gifts exposes his confidence in the size of the offering.'
})
group(7, 21, 'The worth of a good spouse exceeds gold, the same measure Sirach applies to other loyalties.', {
  20:'A delay over money can turn into contempt for the person involved. The warning asks how much a friendship or a brother is worth.',
  22:'A hired worker gives part of a lifetime to the employer. That description makes mistreatment a particularly sharp betrayal of trust.',
  23:'Affection for a servant has concrete tests. Withholding freedom or leaving the person destitute contradicts any claim to hold that worker dear.'
})
group(7, 27, 'Advice about arranging a marriage shows the responsibility this household places on a father for his daughter’s future.', {
  24:'The first household question concerns livestock. Deciding whether to keep animals requires close attention to their condition and what they produce.',
  25:'The image of bending a neck recalls the yoke of instruction in chapter 6. The emphasis falls on beginning a child’s education early.',
  26:'“Gay” here means cheerful or indulgent. The demand for a stern expression reflects the father’s fears about his daughters in this household.'
})
group(7, 29, 'The command to remember a mother’s labor introduces gratitude for those through whom life came.', {
  30:'Birth is a gift a child can never return in kind. Sirach asks adult children to answer earlier care with care of their own.',
  31:'The appeal moves from parents to God. Reverence takes a visible form in how worshippers treat those who serve at the altar.',
  32:'Calling God the maker recalls the appeal to remember one’s birth. Gratitude to the giver of life includes support for his ministers.'
})
group(7, 'Deut.18.3', 'Deuteronomy identifies the shoulder as part of the animal set aside for the priest.', {
  35:'The shoulder belongs to the list of sacrificial portions. Firstfruits likewise set aside part of a harvest as an offering to God.'
})

group(8, 2, 'The prospect of a lawsuit makes the danger of unequal resources concrete.', {
  1:'A powerful opponent may also control the outcome. The image of falling into his hands warns how quickly a dispute can cost someone freedom.',
  3:'The warning reaches the king himself. Even the person from whom an injured subject might seek justice can be won over by money.',
  15:'The stronger borrower can refuse repayment with little fear. Counting the loan as a loss tests what the lender can actually afford.',
  17:'The judge occupies a different position from another party to a quarrel. The proverb assumes a judge acting according to justice.'
})
group(8, 'Sir.28.2', 'The later appeal to forgive a neighbor also asks the reader to remember a personal need for mercy.', {
  6:'An old accusation can become a new injury when aimed at someone who has changed course. The accuser also has faults worth correcting.',
  7:'Sirach invites the younger reader to imagine becoming the very person he is tempted to dismiss. Age makes the reversal easy to picture.',
  8:'Even an enemy’s death calls for restraint. Imagine hearing the celebration at your own death and the pleasure begins to look different.'
})
group(8, 'Sir.6.35', 'The pupil is told where to stand to hear the conversation of wise elders.', {
  9:'Familiarity with a proverb takes more than hearing it once. The young listener needs to know it well enough to recognize its occasion.',
  10:'One practical use of an elder’s experience is navigating service under powerful people without giving them grounds for blame.',
  11:'An elder was also once a listener. By attending to one conversation a pupil can hear what several generations have learned.',
  12:'The useful answer comes at the moment of need. Years of listening can prepare someone for a question that allows little time to think.'
})
group(8, 22, 'Opening the heart gives another person knowledge that can later be used to cause harm.', {
  18:'“Bold” means reckless here. Two people on one road share the consequences even if only one of them insists on choosing the route.',
  19:'The desert removes the possibility of rescue. Sirach asks the traveler to consider how a companion handles anger before setting out together.',
  21:'Counsel can disclose a plan before anyone acts on it. A stranger listening nearby has given no evidence of keeping a confidence.'
})

group(9, 'Matt.5.28', 'Jesus locates responsibility for a lustful gaze in the heart of the person looking.', {
  2:'The teacher speaks to a man anxious about losing control. The following commands specify choices the man himself can make about where he looks.',
  3:'The snare image makes a lingering gaze the first step into danger. The warning addresses someone still free to turn away.',
  6:'The cost reaches beyond the man’s private conduct. Spending the inheritance can deprive a whole household of its future support.',
  9:'Fire gives desire a history. The first spark seems small enough to control, yet it can grow beyond the power of the person who kindled it.',
  10:'The brutal street image evokes public contempt for a woman in prostitution. It gives no one permission to abuse her.',
  11:'The fire image returns with a marriage now at stake. “Conversation” can include the time and company shared with another person.',
  13:'The wine belongs to the encounter begun in verse 12. Competition over drinking weakens judgment in a situation the man already knows is dangerous.'
})
group(9, 'Sir.6.7', 'A new friend needs time to show what can safely be entrusted to him.', {
  14:'An old friend has a history of standing by you. A promising first meeting cannot supply that shared experience.',
  15:'New wine has a future. The image leaves room to welcome another friend while giving the friendship time to mature.'
})
group(9, 20, 'The road through snares pictures daily life close to someone who holds the power of life and death.', {
  18:'Distance has a benefit even before any threat is made. It frees a person from constantly wondering whether today will be his last.',
  19:'“If” allows for the person who cannot avoid appearing before a dangerous ruler. Even a small mistake can then have a terrible cost.'
})
group(9, 21, 'Choosing prudent company gives the reader a practical way to shape everyday conversation.', {
  22:'The guest list reveals what a host considers an honor. Sirach recommends people of integrity over guests chosen for the prestige they bring.',
  23:'The movement runs from private thought to shared speech. What occupies the mind before a gathering will help determine what gets discussed.'
})

group(10, 9, 'Calling a proud person earth and ashes brings the argument down to the mortal body.', {
  11:'A long illness can defeat a physician’s skill. The sudden change from government to medicine asks what authority can do about a failing body.',
  12:'Today and tomorrow stand side by side. A reign can end in less time than a doctor needs to bring an illness under control.',
  13:'“Inherit” usually points to property passed on at death. Here the dead man receives an inheritance of his own in the grave.'
})
group(10, 18, 'God uproots a proud nation and plants humble people in its place.', {
  20:'The plant withers in stages. The final loss comes when even the memory of a once powerful people disappears.',
  21:'The proud can spend their lives trying to make a lasting name. God keeps alive the memory of those who made no such claim.',
  22:'The paired lines speak of humanity through men and those born of women. Pride and fury have no rightful claim on human nature.',
  23:'“Seed” brings the planting image into family life. What distinguishes an honorable line is the way its members respond to God’s commands.'
})
group(10, 'Jas.2.3', 'The seats assigned to rich and poor visitors expose how easily money can govern a community’s judgment.', {
  24:'The respect given to a family leader offers a familiar comparison. Imagine that welcome to understand how God regards a reverent person.',
  25:'Wealth, rank and poverty appear in one line. Everyone on that list has access to the same ground for honor.',
  26:'The two commands correct opposite mistakes. Poverty can hide a just person’s worth, and wealth can distract attention from serious wrongdoing.',
  27:'The list climbs through the ranks of public authority and stops at a height even a poor person who reveres God can reach.'
})
group(10, 31, 'The teacher pairs humility with an honest respect for the worth of one’s own soul.', {
  29:'A crisis reveals what boasting can conceal. A person who talks up his own work may still be slow to help when needed.',
  30:'A loaf of bread settles the argument about status. The laborer has food to share while the boastful man cannot feed himself.',
  32:'The paired questions ask what public approval could accomplish for someone whose own actions keep undermining the honor he wants.'
})

group(11, 3, 'The tiny bee gives a sweet product out of all proportion to its size.', {
  4:'Fine clothes and public honors are easy to see. The works that deserve the most wonder can remain completely hidden.',
  9:'A seat among judges may look like an honor. First ask whether the dispute is yours to decide and who else occupies the bench.'
})
group(11, 1, 'The chapter opens with a humble person unexpectedly raised to a place among the great.', {
  11:'Every additional effort seems to deepen this man’s need. The example challenges the habit of measuring diligence by the wealth it produces.',
  12:'The second man has almost no ability to help himself. The unfinished sentence leaves his prospects open until God enters the account.',
  13:'God sees the poor man before anyone else notices him. When his head rises, the onlookers finally see a reason to praise God.',
  14:'Life and death help explain the range of “evil” here. The pairs include misfortune, while chapter 15 rejects blaming God for sin.',
  15:'After riches and poverty come gifts that no inventory of property can measure. Love stands alongside training and knowledge of the law.',
  23:'What seems beyond the poor person’s power can happen suddenly. The possibility gives a reason to keep faith during slow progress.'
})
group(11, 'Luke.12.20', 'God asks the rich man who will get the goods he has laid up for himself.', {
  18:'Long habits of saving have worked. The question left open by “reward” is how much enjoyment the saver will actually receive.',
  19:'The word “alone” makes the plan especially lonely. At the moment the man can afford to share, he imagines a table for one.',
  20:'The saver counted everything except the days left to enjoy his goods. Others will receive the very share he kept for himself.'
})
group(11, 29, 'One hour of suffering can crowd years of delight out of memory.', {
  25:'The speaker judges an action by the benefit he can see today. The surrounding reversals expose how little of the future he can price.',
  27:'The command works in both directions. Remembering trouble can temper confidence, and remembering happiness can keep trouble from filling the entire horizon.'
})
group(11, 36, 'The scene ends with a startling reversal in which the guest drives the host from his own home.', {
  31:'Opening a door also grants access to private life. The following portrait explains what a deceitful visitor could do with that knowledge.',
  32:'The images move from hidden decay to traps and finally a spy. The guest watches a neighbor with the attention of a hunter.',
  33:'The danger goes beyond reporting a fault. A malicious observer can take a genuinely good act and give it a damaging interpretation.',
  34:'One spark and one deceiver each seem small beside the destruction they can cause. The second half makes the danger of bloodshed explicit.',
  35:'The visitor may stay briefly while the disgrace he brings lasts a lifetime. That difference in duration explains the urgency of the warning.'
})

group(12, 'Rom.12.20', 'Paul tells Christians to feed a hungry enemy. Read that command alongside Sirach’s fear of strengthening someone bent on harm.', {
  4:'“Uphold” identifies a danger in giving. A gift can sustain the very conduct that makes someone else need mercy.',
  5:'The blunt rule about receiving a sinner follows a distinction in verse 3 between persistence in evil and turning back in repentance.',
  6:'Bread makes the dilemma concrete. The giver fears that a person restored to strength will use it to overpower the household.',
  7:'Twice the harm for all the good turns ordinary expectations of gratitude upside down. The last words leave judgment with God.'
})
group(12, 'Sir.6.10', 'A companion who enjoys sharing meals disappears as soon as his host faces trouble.', {
  8:'Good times conceal differences of loyalty. When circumstances turn, the enemy who could pass for a friend becomes easier to recognize.',
  9:'Notice the two occasions for grief. A friend cares when you suffer, while an enemy suffers when you prosper.',
  14:'“An hour” measures the short life of apparent loyalty. The first sign of declining fortunes is enough to end it.'
})
group(12, 18, 'An apparent helper can work against the very person he seems to steady.', {
  12:'The change of seats tells the whole story. A place of trust beside the host gives an enemy an opening to replace him.',
  15:'Lips and heart pursue opposite purposes. The sweeter the invitation sounds, the harder it may be to notice the pit ahead.',
  17:'An enemy can arrive first when disaster strikes. Speed alone reveals very little about what the visitor intends to do.',
  19:'A changing face accompanies whispers and conspicuous gestures. The reader has already seen why an outward show of sympathy can mislead.'
})

group(13, 3, 'When a clay pot strikes a metal kettle, one vessel bears nearly all the damage.', {
  2:'Association with a powerful patron looks like an advantage. Sirach asks who will have to carry the burden when their interests differ.',
  4:'The guilty party gets to express outrage while the injured party must keep quiet. Wealth has reversed even the freedom to complain.',
  5:'The friendship lasts exactly as long as the poorer person has something to give. An empty hand reveals what the patron valued.',
  6:'The guest stays until the household has nothing left. His complete lack of regret turns a story about hospitality into one about exploitation.'
})
group(13, 14, 'A powerful host may use a pleasant conversation to discover what a guest would prefer to keep private.', {
  9:'After the exhausting business of pleasing a patron, the command to wait for God’s hands offers a different place to put trust.',
  12:'A step back gives the powerful host room to repeat the invitation. The guest can learn how much the welcome really means.',
  13:'Two opposite mistakes threaten the guest. Frequent calls can wear out a welcome, while too much distance can end the relationship.',
  15:'The host stores up words as if collecting evidence. A guest’s unguarded remark can later become the means of imprisonment.',
  16:'Paying close attention to what one hears can reveal danger before one speaks. The listener still has time to choose a response.',
  18:'The demand for vigilance ends in prayer. Even a careful guest needs someone more reliable than a patron to call on for rescue.'
})
group(13, 21, 'The wolf and lamb show why a supposed partnership can put one of its members in danger.', {
  20:'The repeated word “like” sets up the next question. What happens when two creatures with sharply different interests try to live together?',
  22:'The jarring pairs prepare for a scene of predation. Sirach wants the reader to feel the distance that money can create between neighbors.',
  23:'The lion lives on what it takes from its prey. The comparison exposes wealth that grows by consuming what poor people need to live.',
  24:'The parallel with pride locates the source of contempt. The poor person’s presence offends someone who takes superiority for granted.'
})
group(13, 28, 'A rich speaker receives silence before speaking and extravagant praise afterward.', {
  27:'The victim of deception gets a second injury when bystanders blame him. Even speaking wisely cannot win him a place in the discussion.',
  29:'The audience asks who the speaker is before considering what he said. A small hesitation gives them the excuse to push him aside.'
})

group(14, 1, 'The opening blessing concerns the peace of someone free from remorse over a careless word.', {
  2:'Read sadness beside the regret in the previous line. The blessing describes a conscience able to look ahead with hope.'
})
group(14, 4, 'The miser’s labor can ultimately finance someone else’s extravagance.', {
  5:'The question takes generosity back to the owner. Someone unable to allow himself any enjoyment is unlikely to offer it to a guest.',
  8:'The miser turns away to spare himself the sight of someone in need. His refusal to look ends up hurting him too.',
  9:'The appetite for more finally consumes the only thing the hoarder has left to spend, his own life.',
  10:'The scene ends at the owner’s table. He has supplied the bread and still sits there hungry, worried about what it costs.'
})
group(14, 11, 'The teacher allows a person to enjoy his goods while making worthy offerings to God.', {
  13:'A legacy can wait until death. A friend or poor neighbor who needs a hand can benefit from the giver’s presence today.',
  14:'“Defraud” usually describes withholding another person’s due. The teacher applies it to someone who lets every chance for wholesome enjoyment pass by.',
  17:'“Hell” here evokes the realm of the dead. The table and its bread make a sharp case for doing justice while one can still act.'
})
group(14, 20, 'Perishable work and the person who made it both face an end.', {
  19:'Watch a tree through several seasons. New leaves arrive while others fall, giving one picture of the succession of generations.',
  21:'Even when the thing made can perish, the excellence of the work gives a reason to honor the person who made it.'
})
group(14, 27, 'The search ends in a place where wisdom protects the seeker from the midday heat.', {
  22:'Earlier an envious eye could never see enough to be content. The blessed person now considers the eye of God that sees everything.',
  23:'Meditation becomes a hunt for tracks. The learner studies where wisdom has gone closely enough to put his feet on the same path.',
  24:'The trail has reached a house. Eyes at the window and ears at the door express the student’s eagerness to miss nothing.',
  25:'The traveler has decided to stay. Attaching a tent peg to wisdom’s wall makes study part of where the family lives.',
  26:'The house becomes a spreading tree. The seeker’s children can rest in a shade their parent first took the trouble to find.'
})

group(15, 2, 'Wisdom receives the seeker with the affection of a close family member.', {
  3:'Bread and water make instruction as necessary and familiar as a daily meal. The strength of the person fed shows what the teaching supplies.',
  4:'In verse 1 the pupil takes hold of wisdom. Now she takes hold of him and gives him confidence among his neighbors.',
  6:'The inheritance includes a name that lasts. Joy belongs to the student now, while the good name can continue among later generations.'
})
group(15, 10, 'A faithful mouth can praise God because wisdom comes from God in the first place.', {
  7:'Pride and deceit help define folly here. A clever person determined to deceive can still fail to recognize wisdom on sight.',
  8:'Even liars can think about wisdom. The decisive difference appears in whose company she is found when people actually speak.'
})
group(15, 'Jas.1.13', 'James likewise rejects the excuse that God is the one enticing a person to evil.', {
  12:'The excuse shifts from blaming God for wisdom’s absence to blaming him for a wrong turn. The answer denies that God needs anyone’s wickedness.',
  13:'Reverence affects desire. Someone learning to fear God also learns to lose affection for the conduct God detests.',
  19:'God’s complete knowledge might seem to threaten the choice just described. The chapter distinguishes seeing an act from ordering someone to do it.',
  20:'The image narrows to God watching those who revere him, then widens again to include every human deed.'
})
group(15, 17, 'Fire and water both lie within reach. The hand must bear the consequences of touching one or the other.', {
  16:'The verb “keep” works in both directions. Those who guard the commandments discover how the commandments can in turn preserve them.',
  18:'Life and death explain the force of the choice between water and fire. A person chooses an outcome along with the act.'
})
group(15, 'Sir.16.1', 'The next chapter asks parents what joy there is in a large family that disregards God.', {
  22:'The last line turns a discussion of freedom into a family question. Large numbers cannot make up for the absence of faithfulness.'
})

group(16, 1, 'The opening warning asks what parents have to celebrate if their children grow up without reverence.', {
  3:'The number rises to a thousand to make counting beside the point. One faithful child can give a family more cause for joy.',
  4:'The comparison concerns the legacy a person leaves. It challenges the assumption that dying childless must be the worst possible end.',
  5:'The family question expands to a whole country. A single wise person can sustain a community that a large clan could leave deserted.',
  6:'Eyes and ears introduce two kinds of evidence. The teacher adds the stories handed down to him to the reversals he witnessed himself.'
})
group(16, 'Wis.14.6', 'Wisdom recalls the proud giants who perished while a single vessel carried hope for the world.', {
  8:'The giants are an extreme case of confidence in physical power. Their great strength could neither secure pardon nor save their lives.',
  10:'The account moves from individual strength to collective pride. A whole people applauding its own conduct can still face judgment.'
})
group(16, 14, 'God takes account both of what a robber takes and of what a patient benefactor gives.', {
  12:'The line uses power to describe forgiveness as well as indignation. Mercy is an exercise of the same strength that can judge.',
  13:'The focus narrows from nations to a single person. God weighs that person’s works even in the act of correction.'
})
group(16, 20, 'The human heart has difficulty grasping God’s works, yet God understands every heart.', {
  17:'An imagined objector uses the size of creation as a hiding place. How could one life attract attention in so large a crowd?',
  18:'The reply begins at the scale the objector chose. The highest heaven and the deepest abyss both respond to a single gaze.',
  19:'The examples move to what seems least likely to move. A glance shakes even the foundations beneath the mountains.',
  21:'The question turns the problem around. How much confidence should someone place in a judgment based only on what human eyes can see?',
  23:'The foolish argument has gone in a circle. Someone who cannot see what God does concludes that God cannot see him either.'
})
group(16, 26, 'The teacher begins his account of creation with the distinct tasks assigned to each work.', {
  24:'The direct address to the son interrupts a string of objections. Listening with the heart offers a way out of speculation.',
  25:'“Virtues” here points to powers God placed in his works. The teacher proposes studying what each part of creation can do.',
  27:'Uninterrupted work would exhaust a human laborer. The beauty of this order lies partly in how its members keep going without fatigue.',
  28:'To “straiten” a neighbor is to crowd it or leave it too little room. Each work has space to fulfill its purpose.',
  30:'God’s gaze shook mountains earlier in the chapter. Here the same attention fills the earth with the goods that sustain life.'
})

group(17, 'Gen.1.28', 'The blessing in Genesis gives human beings responsibility for living creatures throughout the earth.', {
  2:'The same person who must return to dust is clothed with strength from God. Mortality and dignity appear side by side.',
  3:'Human authority extends over the earth, but its duration is set by someone else. Even the ruler receives a numbered span of days.',
  5:'Watch the pronoun change from “him” to “them.” Once the companion appears, both receive the faculties for speech, perception and judgment.',
  8:'The tongue and eyes given earlier now have a common purpose. People can tell one another about the wonders they see.'
})
group(17, 15, 'Israel’s special place comes into focus against the wider account of God’s dealings with humanity.', {
  12:'The great voice speaking in glory gives each listener responsibility for the person next door. The covenant reaches into ordinary dealings.',
  14:'Before naming Israel, the teacher looks across the nations. The brief line puts even the authority of other rulers under God.'
})
group(17, 22, 'Prayer accompanies the practical work of offending less often.', {
  19:'The language shifts from God watching to God rising to act. Each person receives an answer for a particular life before returning to earth.',
  20:'Repentance can exhaust a person who keeps struggling. God gives both a road to walk and the strength to continue along it.',
  21:'A single turn has two directions. Moving toward the Lord means leaving behind the conduct that led away from him.',
  23:'The repeated call to return goes deeper this time. It asks for a change in what the person loves and detests.'
})
group(17, 25, 'The teacher invites the listener to join the living who can still give voice to their praise.', {
  26:'The silence of the grave gives urgency to public thanksgiving. The living have an opportunity to praise God together that can slip away.',
  27:'The insistence on being alive gives even a day of ordinary health a purpose. It is time available for gratitude.',
  28:'For a moment the teacher stops urging others to give thanks and does it himself, marveling at the welcome given to those who return.'
})
group(17, 29, 'The limits of mortal life help explain the appeal to divine mercy.', {
  30:'Even the brightest thing the eye can see can go dark. The eclipse challenges confidence in the lasting brilliance of human inventions.',
  31:'The closing contrast spans the height of heaven and a handful of ashes. It recalls the earth from which humanity came in verse 1.'
})

group(18, 6, 'The student who thinks the work complete finds himself back at the beginning.', {
  2:'The Creator has just acted in a single opening sentence. The question is whether any human speaker could finish telling what that act contains.',
  3:'Behind the problem of telling lies the work of discovery. A speaker would first have to search out every act of God.',
  4:'The last question puts mercy alongside majesty. The limits of human understanding apply just as much to God’s readiness to forgive.'
})
group(18, 9, 'The brevity of human life elicits patience from the one who lives forever.', {
  10:'God sees both the confidence people place in themselves and the end they cannot prevent. Nothing about their weakness takes him by surprise.',
  11:'The surprising word is “therefore.” Seeing human failure gives God occasion to increase mercy and show people a way forward.',
  13:'A shepherd shows mercy by directing a wandering flock back to safety. Correction can serve the same purpose as care.'
})
group(18, 15, 'A complaint added to a gift can make a person in need pay for it in shame.', {
  16:'Dew costs the thirsty ground nothing. A few kind words can bring a similar relief to someone embarrassed to ask for help.',
  17:'The second question prevents an easy misunderstanding. Someone able to offer both food and encouragement should give both.',
  18:'The burning eyes of the recipient answer the cooling dew of verse 16. A harsh reminder of the debt can undo a gift’s comfort.'
})
group(18, 20, 'Taking medicine before sickness illustrates the advantage of acting before a crisis.', {
  19:'Twice the word “before” shifts work to an earlier moment. Form a just habit before judgment and understand a subject before speaking.'
})
group(18, 31, 'The person who grants every desire can end up providing amusement for enemies.', {
  30:'The pursuit begins inside the person. Turning away from a demand of one’s own will can be harder than declining someone else’s invitation.',
  33:'The feast ends tonight, but the loan remains. An empty purse is reason enough to decline a costly invitation.'
})

group(19, 10, 'A rumor can come to the end of its life in the ear of someone willing to keep quiet.', {
  7:'“Rehearse” means repeat. A hurtful remark does no less damage because the next speaker can name someone else as its author.',
  11:'The fool experiences gossip as a child about to be born. The exaggerated labor pains mock the claim that the news simply must come out.',
  12:'An arrow lodged in the thigh demands removal. The joke is how equally urgent a scrap of news feels to someone unable to keep it.'
})
group(19, 13, 'A direct conversation gives a friend room either to deny an accusation or to correct a real fault.', {
  14:'The subject shifts from a reported deed to reported words. The neighbor should get a chance to say whether he ever spoke them.',
  16:'There are two chances for error. The report may be false, or an actual slip of the tongue may misrepresent the speaker’s intent.'
})
group(19, 18, 'The teacher places reverence for God and the demands of the law inside his definition of wisdom.', {
  19:'Someone can learn how to do wrong with considerable skill. The purpose of that skill disqualifies it from the name of prudence.',
  20:'The contrast prepares a difficult comparison. One person can plan a subtle wrong, while another lacks even the understanding to plan it.',
  21:'The teacher chooses between the two candidates. A limited understanding joined to reverence serves better than brilliance used to violate the law.'
})
group(19, 23, 'An outward show of humility can hide an intention to deceive.', {
  25:'Lack of opportunity can look like self-control. The test comes when the same person acquires enough power to act without interference.',
  27:'Clothing, laughter and a way of walking can disclose habits. The preceding portrait of feigned humility warns against trusting one gesture too quickly.'
})

group(20, 1, 'The opening counsel favors a rebuke that leaves room for someone to acknowledge a fault.', {
  3:'The Latin “judicium iniquum” means an unjust judgment. The comparison begun in verse 2 exposes the violence of forcing such a verdict.',
  4:'The listener now has a role in making correction fruitful. Acknowledging an error keeps it from becoming a deliberate refusal to change.'
})
group(20, 8, 'A person who takes over a conversation can damage both his own standing and his relationship with the listeners.', {
  5:'Silence can win a hearing that a bold speaker loses. The next two lines ask how to recognize the wisdom behind it.',
  6:'Two listeners look equally quiet. One has nothing to say, while the other has already worked out when an answer will help.',
  7:'The wise speaker is actively watching while silent. The opportunity to speak belongs partly to the situation and the needs of the listener.',
  22:'Even a sound proverb can meet rejection. The fool has learned the words without learning when they fit.'
})
group(20, 15, 'A giver who offers little and complains much can make generosity feel like a debt.', {
  10:'Two gifts that look alike can have opposite effects. Only later does it become clear which one was worth twice its apparent value.',
  18:'Eating someone’s bread can buy a show of gratitude at the table while leaving the host open to ridicule behind his back.'
})
group(20, 26, 'A lie leaves a stain on the speaker while becoming easier to repeat with practice.', {
  20:'The hard pavement makes the speed of a collapse vivid. One slip of a deceitful tongue can bring a reputation down immediately.',
  28:'An individual lie can end a difficult conversation. The habitual liar carries the disgrace into every conversation that follows.'
})

group(21, 12, 'Keeping justice gives the learner firsthand knowledge of what justice means.', {
  13:'Chapter 1 called reverence a beginning. Here the teacher gives the name of its mature form, the ability to understand wisely.',
  14:'A learner’s aims matter. Instruction has little purchase on someone who has no interest in learning to do good.'
})
group(21, 16, 'The wise person has enough knowledge to keep a fountain of counsel flowing for others.', {
  17:'A cracked jar loses water as quickly as someone pours it in. More instruction alone cannot repair the failure to retain it.',
  18:'Two people hear the same advice. One tries it on himself, while the self-indulgent listener throws it where he need never see it again.',
  19:'Foolish talk adds weight to a traveler’s load. A listener can tell something about a speaker by how hard the next steps feel.'
})
group(21, 22, 'The fool experiences instruction as a metal restraint on the right hand.', {
  24:'The same arm that seemed fit for handcuffs now wears a gold bracelet. The student’s attitude changes the value of discipline.'
})
group(21, 29, 'The wise bring speech under the judgment of the heart before letting a word escape.', {
  27:'After the eye at the window comes the ear at the door. The wise visitor recognizes a boundary even when nobody is watching.',
  28:'A balance can detect small differences of weight. Choosing words calls for similar care when a slight change can alter what a listener hears.'
})

group(22, 9, 'After an entire discourse the sleepy listener still wants to know who is speaking.', {
  8:'A sleeping person needs to wake before a lesson can begin. The comic comparison distinguishes securing attention from imparting knowledge.'
})
group(22, 13, 'The contrast is between a set period of mourning and grief that can last as long as a person lives.', {
  11:'The deceased has reached rest. The surprising request to shorten mourning prepares a comparison with the continuing grief caused by destructive conduct.',
  12:'The repeated word “wicked” identifies the kind of folly in view. It is the ongoing harm of a way of life that causes grief.'
})
group(22, 17, 'A riddle about the weight of lead makes the listener imagine carrying a person’s folly.', {
  14:'Conversation and a shared journey both require time together. The teacher warns how much of that time a willful companion can consume.',
  15:'The trouble can extend beyond inconvenience. Keeping someone company during a wrong can draw the companion into the wrong itself.',
  16:'The promise of rest brings out the cost of endless argument. Sometimes withdrawing from a conversation is the most useful decision available.',
  18:'Sand, salt and iron make an impressive pile. The punch line adds wickedness to folly and makes one companion outweigh it all.'
})
group(22, 19, 'A frame fixed together on a foundation illustrates the support that well-considered advice gives the heart.', {
  20:'Counsel taken before a crisis can keep fear from distorting judgment when there is little time left to think.',
  22:'The flimsy plaster of verse 21 explains the collapse. An imagination ruled by fear offers little support when a real threat arrives.'
})
group(22, 25, 'A stone scatters birds in an instant, as a harsh reproach can drive a friend away.', {
  26:'Even drawing a sword leaves open the possibility of return. The startling example gives the reader a reason to attempt reconciliation.',
  27:'A painful outburst can be repaired. Deliberately exposing a confidence cuts deeper because it takes away the safety of speaking freely together.',
  28:'Standing beside a poor friend gives both people a future to anticipate. When circumstances improve, they can enjoy the change together.',
  30:'Smoke makes a hidden fire visible. Threats and insults can give friends time to recognize danger and intervene before blood is shed.',
  31:'The teacher changes from advice to a personal pledge. A public greeting will show a troubled friend that the speaker still acknowledges him.'
})

group(23, 1, 'The repeated address to God as father frames a prayer for help in governing oneself.', {
  4:'The speaker interrupts his thoughts about an enemy’s delight to address God again. The requests that follow turn inward to his own desires.',
  7:'The person who just prayed for help now teaches children to guard their mouths. He has admitted needing the very discipline he teaches.',
  8:'The proud speaker expects words to raise his standing. His own vanity provides the trap in which he falls.'
})
group(23, 'Matt.5.37', 'Jesus asks for a plain yes or no that others can trust without an added oath.', {
  9:'“Swearing” here means taking oaths. Repeating them casually creates more and more occasions to put the truth of a promise at risk.',
  12:'The consequences spread from the speaker’s mouth to the whole house. Others can suffer when a household member makes promises recklessly.'
})
group(23, 27, 'The man’s fear of human witnesses has crowded out his awareness of God.', {
  25:'The man who leaves his marriage bed asks the wrong question. Concern about being seen has displaced concern for what he is doing to himself.',
  26:'The argument moves from darkness to walls to a claim about God’s memory. Only the first two offer any evidence of human privacy.',
  28:'Even sunlight stops at a wall. The poem follows God’s sight beyond that limit to the depths of the sea and the heart.',
  29:'The argument reaches back before creation. How could a person hide behind a wall from someone who knew it before it existed?',
  31:'The very disgrace the man hoped to prevent by secrecy comes upon him. His choice of whose judgment to fear proves decisive.'
})
group(23, 30, 'The preceding account of the adulterous man also moves from a hidden act into public view.', {
  32:'The word “heir” introduces a new problem. Concealed parentage affects who will inherit property when this household passes to the next generation.',
  33:'The numbered charges separate three relationships touched by the same act. The account considers God’s law, a spouse’s trust and the children’s parentage.',
  34:'The assembly inquires into the children’s origins. A private breach has exposed members of the family who had no part in deciding it.',
  35:'Roots and fruit picture a family’s future. The image expresses fear for the continuity of the line without making the children guilty.',
  36:'The chapter opened with fear of falling before enemies. Its closing portrait imagines a reputation that survives even the person it harms.'
})
group(23, 24, 'The earlier image of every loaf tasting sweet described an appetite that never reaches satisfaction.', {
  37:'Sweetness returns as a word for delight in God’s commands. The conclusion offers the reader another way to understand desire.'
})

group(24, 1, 'The chapter gives wisdom a voice to praise the work God has done through her.', {
  4:'The word “blessed” changes roles. The people who received a blessing now give one as wisdom steps forward to speak for herself.',
  5:'Wisdom speaks as a firstborn child and as a word from God’s mouth. Both images place her before the created world she describes.',
  6:'Light rises in heaven while cloud spreads across the earth. The two images let wisdom describe a presence that covers both realms.'
})
group(24, 13, 'The command to settle among Jacob’s descendants gives wisdom a particular home after her travels through creation.', {
  9:'After crossing the sea, wisdom stands on dry ground. The sentence carries her from the physical earth into the life of its peoples.',
  10:'“Every nation” completes the thought begun in verse 9. Wisdom already exercises authority far beyond the land where she will settle.',
  15:'Sion, the holy city and Jerusalem name the same destination. The traveler who circled heaven has found a place to rest.',
  33:'The inheritance now has a concrete form in the law given through Moses. Jacob’s family receives the wisdom that chose to live among them.'
})
group(24, 29, 'The feast renews the guests’ desire for wisdom even while they eat their fill.', {
  23:'The vine adds fruit to the earlier images of fragrance and shade. Its blossoms promise benefits that others will soon be invited to taste.',
  26:'The speaker turns from describing her fruit to addressing people who want it. The reader now has a place among the invited guests.',
  28:'The sweetness of a meal usually fades. The promise of remembrance extends the effect of wisdom’s invitation through generations of guests.'
})
group(24, 'Gen.2.10', 'The river that waters the garden in Genesis divides into four streams flowing outward.', {
  39:'The river comparisons now reach the sea. Width and depth express two different limits on an attempt to grasp wisdom completely.',
  41:'An aqueduct brings water from a source beyond the garden. Teaching likewise carries to others a supply the teacher did not create.',
  42:'The aim seems modest at first. The speaker expects to supply a single garden and meadow with enough water to bear fruit.',
  43:'A channel dug for a garden grows almost to the size of a sea. The next line explains how instruction can reach far beyond its beginning.'
})

group(25, 1, 'The three delights have the approval of both God and the human community.', {
  2:'The list moves from siblings to neighbors to spouses. Each delight requires cooperation from at least two people.',
  3:'A second list of three answers the first. This time the teacher asks what makes a life painful even to witness.'
})
group(25, 5, 'The harvest available in old age depends on what a person gathered while young.', {
  6:'Grey hair gives a visible sign of years lived. Good judgment shows what the person has learned in those years.',
  7:'The praise of good counsel now extends to people who hold positions of honor. Their decisions show whether they deserve that trust.',
  8:'Experience makes a fitting crown because it takes years to acquire. A second distinction, reverence for God, depends on how those years are lived.'
})
group(25, 14, 'The ranking of blessings puts reverence for God above every other good on the list.', {
  11:'The three blessings concern home, speech and work. Only one of them, guarding the tongue, lies directly within the speaker’s own power.',
  13:'The teacher who has devoted his life to finding wisdom still sees a danger in treating knowledge as the highest achievement.',
  15:'The comparisons end in a question with no rival left to name. Even this highest blessing comes as a gift.'
})
group(25, 'Sir.26.2', 'The next chapter describes a wife who fills an entire lifetime with peace.', {
  19:'The speaker piles up extreme comparisons from a husband’s point of view. His own praise of living with a wise woman in verse 11 matters here.',
  20:'The list turns to the pain of knowing someone wishes you harm. An affliction can feel heavier when another person takes pleasure in it.',
  29:'The warning follows advice against choosing a spouse for beauty alone. The speaker now imagines the conduct he fears in a marriage.',
  31:'The focus shifts from an angry face to the wounded partner’s face. The picture traces how distress can travel between spouses.'
})
group(25, 'Matt.19.8', 'Jesus distinguishes the ancient permission to dismiss a wife from God’s purpose for marriage from the beginning.', {
  36:'The language of flesh evokes the bond between spouses. This harsh counsel to break away from a destructive marriage gives no permission for bodily harm.'
})

group(26, 1, 'The opening image of a lifespan doubled measures the value of a happy marriage.', {
  2:'Peace explains what it means for a husband’s years to increase. A household free from strife gives him more of each day to enjoy.',
  4:'A cheerful face can belong equally to a rich or poor husband. The happiness under discussion depends on the life shared at home.'
})
group(26, 5, 'The speaker names three fears before revealing a fourth that makes even his face tremble.', {
  7:'“Calumny” is a false accusation. After imagining a city gathered against him, the speaker adds the terror of being accused without cause.',
  14:'The father reads a daughter’s gaze as a challenge to his authority. The passage reveals how much he fears public defiance.'
})
group(26, 18, 'The value of a well-instructed person exceeds any price a household could put on it.', {
  17:'The short sentence interrupts a description of what a wife does for her husband. Her own capacity for discipline comes from God.',
  19:'“Shamefaced” here means modest. The doubled word “grace” conveys the speaker’s delight at finding holiness and modesty together.',
  21:'The sun reaches an entire world at dawn. Within the smaller compass of a home, a good wife gives everyone light.',
  24:'After admiring the visible pillars of the house, the speaker looks beneath them. The unseen foundation is God’s teaching held in her heart.'
})
group(26, 27, 'The third case concerns a deliberate turn from justice to sin.', {
  25:'The change from grief to anger helps sort the list. Two people suffer misfortune, while the third makes a destructive choice.'
})

group(27, 2, 'A stake wedged between stones pictures wrongdoing lodged in the middle of an ordinary transaction.', {
  3:'The dealer cannot simply walk away from the wrong once the sale is over. The image of something firmly stuck carries into the warning.',
  10:'Truth finds familiar company as birds find their flock. Habits formed in ordinary dealings make an honest person a natural home for truth.'
})
group(27, 7, 'The fruit shows how a tree has been tended, and a word reveals what has been growing in the heart.', {
  8:'The instruction to postpone praise concludes three tests involving a sieve, a furnace and a tree. Conversation puts a person to a similar test.',
  14:'Even laughter tells a listener something about the heart. What a group finds amusing can disclose the wrongs it has learned to enjoy.',
  16:'A quarrel in the street can move from curses to bloodshed. Bystanders hear the danger before they see the wound.'
})
group(27, 17, 'Giving away a confidence damages the speaker’s credibility with future friends as well as the one betrayed.', {
  18:'Fidelity gives love a practical task in this passage. A friend can keep private knowledge safe even when telling it would win attention.',
  21:'A hand opens in an instant. The bird’s flight shows the difference between how easy it is to release a secret and how hard to recover trust.',
  24:'The previous line allowed reconciliation after a curse. Disclosed information creates a different problem because the hearers cannot be made to forget.'
})
group(27, 29, 'The pit, stumbling stone and snare all catch the person who prepared them for someone else.', {
  26:'The flatterer needs material for his trap. First he encourages a person to keep speaking, then he twists the words he praised.',
  27:'The teacher interrupts the portrait to register his own disgust. His strongest reaction is reserved for cruelty that first pretends admiration.',
  31:'The mocker enjoys watching someone else squirm. A lion waiting out of sight reverses the roles of observer and prey.',
  32:'Delight in the fall of the just ends in a fall of one’s own. Sorrow begins its work even before death.'
})

group(28, 'Matt.6.14', 'Just after the Lord’s Prayer, Jesus links forgiving others with asking the Father for forgiveness.', {
  3:'The petitioner wants God to heal an injury while carefully preserving his own anger. The question asks how those two desires fit together.',
  4:'“Like himself” removes the petitioner’s excuse for unequal treatment. Both people stand before God in need of mercy.',
  6:'Imagining the end of one’s own life changes the time available for a feud. The teacher urges an end to hostility while there is time.',
  8:'One act of remembering can interrupt anger. Recalling the God before whom both neighbors stand changes how each may treat the other.'
})
group(28, 'Jas.3.5', 'James also pictures the tongue as a small source of fire capable of setting a whole forest alight.', {
  10:'The promise is deliberately modest. Refusing a quarrel removes a whole set of occasions for further wrongdoing.',
  11:'One angry person can create a dispute among friends who had none of their own. The circle of people affected keeps widening.',
  14:'Breath and spit come from the same mouth. At the first spark of conflict a speaker has both ways of responding within reach.',
  15:'The voice drops to a whisper while the damage spreads. Giving different accounts to different people can divide an entire circle of friends.',
  17:'The subject is still the outsider’s tongue from verse 16. A rumor can get past protections built to keep armies out.'
})
group(28, 28, 'The proposed defenses include a thorn hedge for the ears and barred doors for the mouth.', {
  20:'Gossip costs the listener a place to rest. Anyone who regularly hears friends betrayed has reason to wonder what is said in his absence.',
  21:'A whip leaves a visible bruise. The more violent image of broken bones gives weight to harm that listeners may find harder to see.',
  23:'The blessing describes freedom by naming burdens the person has escaped. Malicious speech can exert a lasting hold like a captor’s yoke.',
  24:'Iron and brass make the captivity tangible. Once a destructive story circulates, even its author may have little power to stop it.',
  27:'The images accelerate from a fire within to predators attacking from outside. Harmful speech can consume the speaker and tear others apart.'
})

group(29, 2, 'The neighbor who lends at the right time needs a borrower who remembers the right time to repay.', {
  3:'A kept promise preserves more than one loan. It gives a neighbor reason to offer help the next time a need arises.',
  4:'Finding something on the road suggests a windfall. Treating borrowed property that way makes the lender bear the whole cost.',
  6:'The borrower returns words when money is due. The soft voice used to request the loan has changed into a stream of complaints.',
  8:'The lender loses twice. Money disappears and the person who received a kindness now treats the benefactor as an enemy.',
  10:'A refusal to lend can carry the memory of a previous loss. The next line asks for mercy even after that fear has been acknowledged.'
})
group(29, 15, 'The heart of the person helped becomes a surprising place to keep a treasure safe.', {
  14:'The language of profit survives a change in investment. Money used to keep God’s command can accomplish more than gold kept in hiding.',
  16:'The sentence suspends its subject while listing a warrior’s equipment. Look back one line to find the surprising rival to shield and spear.',
  17:'The gift sent away to help someone else now comes to the giver’s defense. The unexpected fighter is almsgiving itself.'
})
group(29, 19, 'A surety risks personal resources by promising to answer for a neighbor’s debt.', {
  21:'The debtor treats the guarantor’s property as a reserve of his own. He forgets the person whose generosity made the loan possible.',
  22:'A guarantee depends on someone remaining available when the debt falls due. Walking away empties a solemn promise of its value.',
  24:'The wave in verse 23 becomes a journey from country to country. Taking on another person’s liabilities can cost even a powerful guarantor his home.'
})
group(29, 33, 'The host can reclaim a room the moment a more welcome visitor arrives.', {
  28:'A simple roof adds something a banquet elsewhere cannot supply. The person eating a modest supper at home has a right to stay.',
  29:'“Going abroad” here means depending on someone else’s hospitality. Accepting fewer comforts can preserve freedom from a host’s reproaches.',
  30:'The first loss the wandering guest names is freedom of speech. A person dependent on welcome must constantly consider what the host might dislike.'
})

group(30, 2, 'The family’s praise of a son also recognizes the work of the person who taught him.', {
  3:'Friends and enemies give opposite responses to the same achievement. Both recognize the strength that education has given the household.',
  4:'The son’s likeness to his father keeps something of the father present. The next lines show this resemblance in actions after the funeral.',
  5:'The perspective passes from a father’s enjoyment during life to his confidence at death. He has already seen how his son will act.',
  6:'The son inherits obligations along with the house. He can defend the family and repay kindnesses that his father left outstanding.'
})
group(30, 'Col.3.21', 'Paul cautions fathers against treatment that leaves children resentful and discouraged.', {
  9:'Giving a son his way in everything can leave the parent afraid to set limits. The warning about play follows that concern over indulgence.',
  12:'The father fears that his child will grow too stubborn to listen. The violent discipline pictured here reflects his setting and gives no license to hurt children.'
})
group(30, 18, 'Food placed around a grave illustrates the difference between having good things and being able to enjoy them.', {
  16:'Health and joy are the two forms of abundance that make other goods enjoyable. A person can possess both without an impressive income.',
  19:'The comparison turns on two ordinary pleasures of a meal. A carved image can neither smell the food brought to it nor taste it.',
  20:'“So” carries forward the image of food beyond enjoyment. The speaker describes a particular wrongdoer suffering consequences, without explaining every illness as punishment.'
})

group(31, 8, 'Sirach imagines a wealthy person who can hold riches without putting his trust in them.', {
  3:'The rich worker rests with enough to enjoy. Read the poor worker’s experience in the next line before concluding that effort explains the difference.',
  6:'Gold catches the eye before it catches the foot. The beauty that attracts people can distract them from the danger of pursuing it.',
  9:'The speaker invites the whole assembly to identify someone worth praising. The rare accomplishment has to do with how the person handles money.',
  10:'Money supplies opportunities as well as possessions. The two repeated statements about what the owner could have done measure the strength of his restraint.'
})
group(31, 21, 'At a crowded meal the guest is asked to let others reach for food and request a drink first.', {
  13:'The sight of plenty offers an easy excuse to help oneself immediately. Sirach wants the guest to notice the other diners too.',
  16:'The hungry eye of the preceding lines now directs a hand. The first reach across a shared table can reveal more than the guest intended.',
  17:'A large meal invites haste precisely when many people need a turn. Slowing down makes space for others to eat.',
  18:'Your own appetite gives you a clue to what the person beside you might want from the same dish.'
})
group(31, 23, 'The description of a restless night supplies the other half of the teacher’s picture of dinner.', {
  24:'Dinner’s consequences last until morning. The chapter that began with a sleepless search for riches now offers a quiet night as a pleasure.',
  26:'The teacher expects experience to confirm his words. His pupil may understand the point of restraint better the morning after a feast.'
})
group(31, 28, 'Generosity with bread gives many people firsthand reasons to speak well of a host.', {
  29:'“Niggardly” means stingy. A host may control what reaches the table, but the guests decide what the rest of the city hears.'
})
group(31, 35, 'The stated purpose of wine at the feast is shared gladness, which drunkenness can destroy.', {
  34:'The abrupt answer takes the previous question about a life diminished by wine to its limit. What diminishes life can finally take it away.',
  36:'The word “moderation” carries the argument. The teacher values the gladness that leaves a person able to share the gathering with others.',
  38:'The first cost of excess named here is a quarrel. What one person drinks can change the evening for everyone present.',
  39:'Bitterness answers the joy of verse 36. Repeating the opening words of verse 38 brings the harm from the public quarrel into the drinker’s heart.',
  40:'The drinker may feel bold as the wine takes effect. A stumble and a wound expose how much strength has actually been lost.',
  41:'The advice now addresses a sober observer. Public correction at a drinking party can turn a neighbor’s good humor into humiliation.'
})

group(32, 'Luke.22.27', 'At table Jesus asks who is greater, the one seated or the one who serves.', {
  2:'The “ruler” of the previous line is in charge of the feast. His first privilege is to make sure everyone else has a place.'
})
group(32, 5, 'Even the guest entitled to speak first must leave room for the music.', {
  4:'The invitation to the elder sounds unrestricted until the sentence continues. Age brings a duty to know when a speech should end.',
  8:'The wine and melody are like gold framing an emerald. Each brings out the beauty of the other when held in proportion.',
  10:'The advice turns to a young guest tempted to talk about himself. He has other ways to take part in the evening.',
  11:'A second invitation removes any doubt that an answer is wanted. It still leaves the young speaker responsible for its length.',
  12:'The final word “seeking” gives quiet listening a purpose. Someone who already knows a little can still listen like a beginner.'
})
group(32, 17, 'A prayer of thanks recognizes the source of the good things enjoyed at the gathering.', {
  15:'Earlier the guest was to avoid being first to reach for food. Now there is a chance to be first without slighting anyone.',
  16:'At home the guest can choose his own amusement. The limits on wrongdoing and boastful speech remain after the audience has gone.'
})
group(32, 24, 'Seeking advice before acting can save the pain of discovering a mistake afterward.', {
  18:'The person who seeks God early has time to receive correction. Willingness to be taught is one form of reverence.',
  19:'The same law feeds one person and trips another. The difference lies in whether each comes to learn or to deceive.',
  22:'The person who seeks counsel admits something may have escaped his understanding. Pride makes a warning easier to dismiss.',
  23:'“Controlled” here carries the sense of being called to account. The results of a decision can expose what the decision maker refused to examine.',
  26:'The warning about rough roads comes home. Even a familiar household needs attention to the consequences of decisions made within it.',
  28:'Belief becomes visible in attention to commandments. Trust in the giver provides a reason to follow counsel before seeing how matters turn out.'
})

group(33, 3, 'Fidelity goes both ways in this proverb. The law proves reliable to the person who relies on it.', {
  2:'The law does for a person under pressure what keeps a ship together in a storm. The image allows for very rough weather.',
  4:'Answering a question takes several steps. Even someone who has prepared the words pauses for prayer and self-discipline before speaking.'
})
group(33, 10, 'Ordinary and holy days share one sun, just as people with different lives share an origin in the earth.', {
  9:'The movements of the sun become a calendar for worship. People separated by daily duties can gather at a time recognized by all.',
  11:'A common origin leaves room for different paths. The teacher has prepared for this claim by asking why one day differs from another.',
  13:'The sentence pauses with soft clay in a potter’s hand. The next line identifies the hand and asks where human beings stand in relation to it.'
})
group(33, 16, 'The writer compares himself to someone who searches a vineyard after others have already gathered the grapes.', {
  17:'A latecomer expects a few overlooked grapes. With God’s blessing the teacher discovers he has enough left to fill a winepress.',
  18:'The full winepress raises the question of who will share the vintage. Anyone willing to learn has a claim on this teacher’s labor.',
  19:'The appeal includes leaders of the assembly among those who need to listen. Their authority gives them no exemption from the role of pupil.'
})
group(33, 21, 'The teacher worries that someone still able to make decisions might surrender that freedom too soon.', {
  20:'The imagined regret is very specific. The former owner must ask someone else for permission to use what was once his own.',
  22:'The two generations exchange places when it comes to asking for help. The speaker values the freedom to help adult children while retaining resources for his own needs.',
  24:'The warning against giving property away now has a limit. The speaker expects the owner to make provision for heirs at life’s end.'
})
group(33, 'Sir.7.23', 'Elsewhere Sirach urges a householder to love a servant and warns against withholding freedom or leaving the person in need.', {
  26:'The slaveholder fears that a moment of rest will give an enslaved person time to think about freedom. His fear reveals what constant work costs the worker.',
  28:'The passage records the brutality of slavery from an owner’s perspective. Calling the captive malicious cannot justify torture or confinement.',
  29:'This general saying about idleness supplies the owner’s reason for imposing labor. Its use here disregards the worker’s own need for rest.',
  30:'An order to use chains sits beside a warning against excess. The tension shows how little protection a captive has when the owner decides what is excessive.',
  32:'The enslaved person now acts to escape injury. The next verse shows the limits of an owner’s power once that person has gone.'
})

group(34, 6, 'The teacher distinguishes an initiative of God from the ordinary products of the dreamer’s own imagination.', {
  2:'A shadow has an outline but nothing to grasp. A vivid dream can likewise leave someone with a strong impression and very little evidence.',
  11:'An unexpected event forces a person to notice what earlier plans missed. The traveler’s stories that follow supply firsthand examples.'
})
group(34, 13, 'The teacher remembers coming close to death during his travels and credits God with his survival.', {
  15:'Two lines of sight meet. People look to God for rescue, and God already has his eyes on the people who love him.',
  16:'Fear of the Lord changes the force of other fears. A traveler can feel real danger without treating it as the last word.',
  17:'The blessing comes just after an account of danger. Its grounds lie in whom the traveler can trust when circumstances offer little reassurance.',
  18:'The question lets the listener name the source of strength before the speaker gives his answer in the next line.',
  19:'Shade at noon is a traveler’s image of protection. The person under cover can rest even while the sun beats down.'
})
group(34, 21, 'A sacrificial gift carries the stain of the injustice by which the worshipper obtained it.', {
  22:'The “way” on which a person waits for God matters. Truth and justice describe the approach to the altar as well as conduct outside it.',
  23:'Adding offerings cannot fix the wrong that supplied them. A larger sacrifice may simply mean more has been taken from another person.',
  24:'The shocking comparison forces the donor to imagine the offering from the Father’s side. He sees the person whose life has paid for it.'
})
group(34, 'Jas.5.4', 'The withheld wages of harvest workers themselves cry out in a voice that reaches God.', {
  25:'The argument turns on what bread means to a hungry person. Taking away the means to eat can amount to taking life.',
  27:'Calling the killer and the dishonest employer brothers identifies a family resemblance. Both can deprive another human being of life.',
  29:'Imagine the donor praying over the offering while the person robbed to provide it cries out. The question puts both voices before God.'
})

group(35, 4, 'A gift of flour and an act of mercy can both express worship.', {
  3:'“Propitiatory” describes an offering that seeks reconciliation. Giving up the injustice itself gives substance to the request for pardon.',
  5:'The repeated verb “depart” makes repentance visible. A change in the worshipper’s dealings with others can itself become a plea for mercy.',
  7:'“All these things” gathers up the earlier examples. The command embraces the offering brought to worship and the justice practiced on the way there.',
  8:'An abundant altar and a pleasing scent convey welcome through two senses. The description begins by identifying the giver as just.',
  9:'The visible gift will soon disappear from the altar. Its memory remains with the God to whom the worshipper offered it.'
})
group(35, 11, 'A cheerful expression should accompany the part of the harvest set aside for God.', {
  12:'The standard for generosity begins with what the giver has received. Two households with very different resources can meet the same demand.',
  13:'“Seven times” pictures the abundance of God’s response. The next warning against corrupt gifts rules out treating the promise as a way to buy favor.'
})
group(35, 19, 'The widow’s tears reverse direction, falling down her cheek and rising to heaven.', {
  15:'“Respect of person” means favoritism. The judge who hears an injured person’s case cannot be bought with a costly sacrifice.',
  16:'The poor person can bring a complaint directly to the judge. A wealthier opponent’s standing gives him no advantage in this hearing.',
  17:'The orphan and widow may lack anyone to present their case. Their own words carry far enough to secure a hearing.',
  18:'The question asks the reader to follow a visible tear back to its cause. Someone is responsible for the suffering it reveals.',
  20:'Joyful worship and a widow’s lament follow the same route upward. Both can come before God without a powerful sponsor.'
})
group(35, 26, 'A cloud bringing rain to dry ground pictures the relief of mercy after prolonged distress.', {
  25:'The legal case has grown from one widow’s grievance to the cause of a whole people. Justice for them is an experience of mercy.'
})

group(36, 'Exod.15.6', 'Israel’s song after the sea crossing celebrates the strength of God’s right hand against an enemy.', {
  3:'The prayer asks for an action visible to foreign nations. A raised hand will let them see the power Israel already confesses.',
  5:'The speakers imagine their opponents sharing something of their own experience. Both groups might come to acknowledge the same God.',
  6:'“Renew” and “new” belong together. The people remember earlier rescues and ask for something this generation can witness for itself.',
  7:'The repeated image of hand and arm asks God to make his strength known through an act of deliverance.',
  8:'The petition turns abruptly from wonders to wrath. The following lines identify the oppression that makes the speakers long for judgment.',
  9:'A threatened community gives its desire for the enemy’s defeat to God in prayer. The verbs address the one they hope will rescue them.'
})
group(36, 18, 'Those who waited for God ask to see the prophets’ words vindicated in their own time.', {
  17:'To “raise up” the prophecies is to make those earlier words stand by fulfilling them. Present events can bear witness to a past promise.'
})
group(36, 20, 'The stomach can receive many foods, but the ability to distinguish their quality belongs to the palate.', {
  21:'The heart has a sense of taste of its own. A practiced listener can recognize a falsehood even when the words sound appealing.',
  25:'The earlier image of tasting words gives way to speech that heals. The wife’s ability to soothe distress is a rare household resource.'
})

group(37, 1, 'Calling oneself a friend is easy. The first question asks what lies behind the name.', {
  2:'The grief in the previous question has a cause even more painful than neglect. An intimate companion can change sides.',
  3:'The teacher addresses deceit directly as though it were a traveler. A single experience of betrayal raises a question about the whole earth.',
  4:'A companion who seemed delighted at good news may actively oppose a friend in trouble. A celebration alone cannot test loyalty.',
  6:'The warning now turns toward the reader’s own loyalty. A change for the better can leave an old friend outside a new circle of wealth.'
})
group(37, 7, 'An envious adviser can use the information disclosed in seeking advice to set a trap.', {
  8:'The same word “counsel” hides two possible beneficiaries. An adviser can answer your question while quietly solving his own problem.',
  9:'Before explaining what you need, find out what the adviser needs. An interest left unspoken can shape every recommendation.',
  11:'Watch where the adviser stands after approving the route. From a safe place on the other side he can observe a risk borne entirely by you.',
  14:'The two workers have personal reasons to favor particular answers about time and workload. Advice on their own terms of employment needs careful weighing.'
})
group(37, 17, 'The reader must cultivate good judgment within as well as find trustworthy advisers outside.', {
  16:'Imagine stumbling where nobody else can see. A trustworthy counselor would feel the pain of that hidden fall as a friend.',
  19:'After consulting others and one’s own conscience, there is still a reason to pray. Even an honest adviser can mistake the way ahead.'
})
group(37, 25, 'One test of a teacher’s understanding is the fruit it bears in that teacher’s own life.', {
  22:'The previous teacher benefited everyone except himself. Here the person who teaches many also tastes the sweetness of living by the lesson.',
  24:'“Him” refers to the speaker who relies on clever but misleading arguments. Verbal skill alone gives no claim on the gift of wisdom.',
  26:'The fruit now reaches the teacher’s own people. They can rely on instruction that has already proved sound in the teacher’s life.',
  27:'Praise comes from people who see the wise person’s life. The audience has evidence beyond what it heard in a lesson.',
  29:'Set this promise beside the contrast between one lifetime and Israel’s unnumbered days. A people can remember its teachers long after they die.'
})
group(37, 31, 'A person must learn what is suitable because the same thing does not suit everyone.', {
  32:'“Meat” here means food generally. The range of dishes at a feast tests whether the guest can choose instead of taking everything.',
  34:'“Surfeiting” means eating to excess. The proverb stretches the consequences of a brief pleasure across the span of an entire life.'
})

group(38, 6, 'God gives people knowledge of the properties of created things so that they can put them to use.', {
  3:'The physician gains an audience among the great through a learned skill. Earlier verses have already placed the source of healing with God.',
  8:'The scope widens from the apothecary’s workshop to the entire earth. Preparing a remedy becomes one small part of God’s work of peace.',
  12:'The instruction to keep the physician nearby follows prayer and sacrifice. Receiving skilled care belongs within this picture of trust in the Creator.',
  14:'The plural “they” brings the healers themselves into prayer. They ask God to make the remedies they prepare effective in easing pain.'
})
group(38, 16, 'The chapter first calls for tears, lament and a proper burial for the dead.', {
  18:'The concern about criticism explains the reference to days. The speaker discusses public signs of mourning without setting a deadline for private grief.',
  22:'The warning addresses a mourner exhausting himself in sorrow. No amount of harm to the living can reverse the loss of the dead.'
})
group(38, 25, 'The scribe’s opportunity for prolonged study depends on free time that other occupations can consume.', {
  26:'The goad directs the oxen pulling a plow. The farmer’s pride in using it raises the question of what counts as expertise.',
  27:'“Kine” means cattle. The farmer must plan the next furrow while also keeping the animals strong enough to pull the plow.',
  30:'The smith’s ears are full of hammer blows while his eye stays fixed on a pattern. Skilled work demands attention through constant noise.',
  31:'Finishing the object and polishing it are separate tasks. The smith gives the last details the kind of watchfulness the scribe gives a text.',
  32:'Feet keep the potter’s wheel moving while hands shape the vessel. Working “by number” adds the demands of repeated production to that coordination.',
  33:'The description follows the force of the arm down toward the feet. Even seated work can require the strength of the whole body.'
})
group(38, 39, 'Sirach credits the workers with sustaining the world and finds prayer in the practice of their crafts.', {
  35:'The opening question about the farmer’s wisdom gets an answer. Each worker possesses a kind of wisdom visible in what the hands can do.',
  36:'The shortest line makes the strongest claim for the workers. Even the hall where leaders deliberate depends on people absent from those deliberations.'
})

group(39, 6, 'The scribe’s day of study begins early with prayer before the Creator.', {
  3:'Knowing a proverb by heart is a beginning. The scribe studies what its surface image leaves unsaid and when the hidden meaning applies.',
  7:'The mouth that will explain difficult sayings first has a simpler task. The learned person must ask forgiveness for his own sins.',
  8:'The small word “if” limits what scholarship can secure. Understanding remains a gift even after study, travel and prayer.',
  10:'Thought continues after a first insight. The scholar turns over what he has learned before deciding how to use it in counsel.',
  11:'Private meditation becomes public instruction. By naming the law of the covenant, the scholar identifies the source of what he can teach.'
})
group(39, 13, 'A teacher’s name can remain in demand among people born long after the teacher’s death.', {
  12:'The many people who praise the teaching also become its keepers. Their memory can carry wisdom beyond the life of one scholar.',
  14:'“Church” here means the gathered assembly. Praise spreads in two directions, among the teacher’s own people and beyond them to other nations.'
})
group(39, 19, 'Flowers and leaves give the audience a picture of praise growing into song.', {
  18:'Frankincense adds the fragrance of worship to the rose beside the stream. Praise can fill a place as quietly as a scent.',
  21:'After the long invitation to sing, the hymn starts with one unqualified claim. The difficult examples that follow will test its scope.',
  41:'The ending returns to the singers. After thinking through the works of God, they can join inward conviction to the words on their lips.'
})
group(39, 39, 'The teacher returns to the goodness of creation and adds a crucial consideration, the proper time of each work.', {
  24:'Human deeds enter a hymn about the works of God. The one whose command gathers the waters also sees what every creature does.',
  27:'A river can reach fields far beyond its banks. The overflow gives a visible scale to the blessing described here.',
  35:'Fire appeared among necessities in verse 31. Its return among dangers shows how a single created power can sustain life or bring destruction.'
})
group(39, 'Exod.14.21', 'God turns the sea into dry ground, opening a path for Israel.', {
  29:'The path through water recalls Israel’s escape. The same action that opens a road for travelers can place an obstacle before their pursuers.'
})

group(40, 1, 'The image of a heavy yoke extends from the first day in a mother’s arms to burial in the earth.', {
  2:'The burden includes events that have yet to happen. Imagination can make a person carry tomorrow’s trouble along with today’s work.',
  3:'A throne and a seat in the ashes mark opposite ends of the social order. Neither place is beyond the reach of fear.',
  6:'Sleep should lift the yoke for a few hours. Instead the sleeper feels as alert as someone assigned to keep watch through the night.'
})
group(40, 'Gen.6.13', 'The account of the flood connects the approaching destruction with wrongdoing that has filled the earth.', {
  10:'The flood gives the list of disasters a remembered example of judgment. Verse 8 has also acknowledged suffering common to all living things.',
  11:'The return of water to the sea accompanies the return of bodies to earth. Both movements bring the chapter back to origins.',
  13:'Unjust wealth resembles a torrent heard from far away. Its impressive noise gives no assurance that water will remain when the rain stops.'
})
group(40, 25, 'Gold and silver provide a measure of security, yet good counsel can give a person surer footing.', {
  21:'The flute and the stringed psaltery make a fine duet. A gracious human voice can do something more by addressing a listener’s need.',
  24:'Brothers are natural allies in trouble. Mercy can reach even someone who has no family member able to come to the rescue.',
  27:'The series of comparisons reaches a good that needs no further support. Reverence has already outranked both wealth and physical strength.'
})
group(40, 'Sir.4.1', 'Sirach also tells people with resources that alms are due to the poor.', {
  31:'The concern is the freedom of someone dependent on another person’s table. Advice to provide for oneself leaves the host’s duty to help intact.'
})

group(41, 5, 'The same limit applies to every human life, despite the different ways people feel about it.', {
  2:'The last pleasure named is the ability to eat. An ordinary appetite explains why the prosperous man still feels keenly what death would interrupt.',
  4:'The speaker considers death from inside another person’s exhaustion. His description of lost patience asks readers to understand how suffering changes a person’s outlook.'
})
group(41, 10, 'The children speak up about the disgrace they suffer because of their father’s conduct.', {
  9:'The family loses what it hoped to inherit and keeps what it would gladly lose. Property disappears while the damage to its name remains.',
  11:'The warning turns directly to those who abandoned the law. The people responsible must hear the complaint just made by their children.',
  16:'The chapter began by counting what death takes away. A good name remains available to later generations even after the last day of a life.'
})
group(41, 20, 'A sense of shame needs judgment because people do not agree about what deserves disapproval.', {
  18:'A reserved person may be hiding folly or withholding wisdom that others need. Silence has a different value in each case.',
  23:'The audience changes from a public assembly to a friend. Injustice remains shameful even when only a close companion knows about it.',
  27:'The sequence moves from looking to asking questions to approaching a bed. Respect for another household begins well before physical contact.',
  28:'After giving, a person still controls how the gift will be remembered. A later reproach can turn an act of help into a humiliation.'
})

group(42, 19, 'God can trace what remains hidden even when it belongs to the past or the future.', {
  18:'The ocean depths and the human heart make an unexpected pair. The same searching gaze reaches submerged things and carefully concealed plans.',
  20:'The two halves follow an idea from thought to speech. God knows it before anyone says it aloud and after the last sound fades.'
})
group(42, 26, 'The final question asks how anyone could ever see enough of God’s glory.', {
  21:'The works receive beauty from their maker. Their beauty adds nothing to the one who was already present before time.',
  22:'Earlier the pupil needed advisers before taking action. The Creator has no corresponding need for someone else to supply missing knowledge.',
  23:'A spark is small enough to vanish in an instant but bright enough to catch the eye. That is the scale of human knowledge here.',
  24:'Continuing to exist and being ready for service go together. The next chapter shows the sun and stars carrying out that obedience.'
})

group(43, 5, 'The sun that seems overwhelming at noon still follows a course set by its maker.', {
  3:'The sunrise of verse 2 has become hard to bear by midday. A furnace worker gives the poet a human measure of heat.',
  4:'“Three times” heightens the comparison with a furnace. The very light that makes mountains visible can overwhelm the eyes looking at them.',
  10:'After the sun and moon come the many lights of the stars. Their glory belongs to the whole sky they illuminate together.',
  13:'The rainbow’s vast arc becomes the work of two hands. The poet invites the eye to follow its curve back to the maker.',
  17:'Immovable mountains and an invisible wind respond equally to God. A glance sets one trembling and a decision sets the other blowing.'
})
group(43, 30, 'Even the whole catalog of wonders leaves the Creator greater than everything the poem has named.', {
  31:'“Terrible” here means inspiring awe. The power that made sailors fear the sea also gives listeners a reason to marvel.',
  33:'The command to bless comes with an admission that no blessing will suffice. The singer can begin without waiting to find adequate words.',
  34:'Praise calls for the same endurance as hard physical labor. The point of the effort is to keep going beyond the first expression of wonder.',
  36:'The speaker has surveyed everything from stars to sea creatures. Calling that range “a few” leaves the reader imagining how much remains unseen.',
  37:'After acknowledging the limits of sight, the poet returns to what can be known. The maker of all things also gives wisdom.'
})

group(44, 10, 'The deeds of merciful people endure even after the people themselves have died.', {
  11:'“Seed” means descendants. Look to what those children still have and do to see how long an ancestor’s kindness can last.',
  12:'The descendants themselves are called an inheritance. Their faithfulness keeps a covenant alive in ways that inherited possessions alone cannot.',
  13:'The double promise joins the survival of a family to its honor. The generations that follow still benefit from the people being praised.',
  15:'“Church” names the assembled people. Remembering ancestors now becomes a shared task, and the stories that follow show the assembly how to begin.'
})
group(44, 'Gen.9.11', 'The covenant after the flood promises protection from another such destruction to all flesh.', {
  18:'The first measure of Noah’s importance is what remained alive after the flood. The survival of a few makes a shared future possible.',
  19:'The promise made with one survivor extends far beyond his family. The phrase “all flesh” includes the animals carried through the flood.'
})
group(44, 'Gen.26.3', 'God assures Isaac of his presence and recalls the oath sworn to Abraham.', {
  24:'“In like manner” carries a whole promise across a generation. The account moves from Abraham to Isaac without repeating every part of the oath.'
})

group(45, 'Exod.29.29', 'Aaron’s sons will receive the same holy vestments when they take up priestly service.', {
  8:'The pronoun now points to Aaron, the brother just introduced. His covenant concerns the priestly service of a whole people.',
  15:'The superlative concludes a long inventory of colors, stones and skilled work. The reader can now picture what made Aaron’s clothing exceptional.',
  16:'“Stranger” means someone outside the family entitled to this office. The garments mark a responsibility handed down through generations.',
  20:'The purpose of the costly clothing comes into view at the altar. The priest stands there to seek reconciliation for other people.'
})
group(45, 'Exod.28.35', 'The bells sound when Aaron enters and leaves the sanctuary during his ministry.', {
  11:'People who cannot follow Aaron into the sanctuary can still hear him move. Even the sound of his clothing connects them with his service.'
})
group(45, 'Num.16.35', 'The account of the rebellion describes fire consuming the men who offered incense.', {
  22:'Core is Korah, and Abiron is Abiram. After describing who may wear Aaron’s garments, Sirach recalls a challenge to the office they represent.',
  23:'The crowd had judged Aaron’s claim to office. Now God judges the challenge itself, and the next line names fire as the sign of judgment.'
})
group(45, 'Num.18.12', 'Oil, wine and grain from the firstfruits are assigned to Aaron for the support of his household.', {
  25:'The inheritance takes the form of produce brought by other families. Verse 27 explains why a separate tract of land is missing.'
})
group(45, 'Num.25.12', 'God names the promise to Phinehas a covenant of peace.', {
  29:'Phinees is Phinehas. The verb “stood” answers the people’s fall, presenting one person’s intervention as a turning point for Israel.',
  30:'A moment of action has consequences for generations. The promise joins the peace restored to Israel with continuing responsibility for the sanctuary.'
})

group(46, 'Josh.10.11', 'The battle account gives the hailstones a greater effect than the swords of Israel.', {
  6:'Jesus son of Nave is Joshua son of Nun. The warrior surrounded on every side can still call upward, and the answer comes from the sky.'
})
group(46, 'Num.14.30', 'Joshua and Caleb are named together as exceptions to the sentence against the wilderness generation.', {
  10:'“They two” means Joshua and Caleb. The vast difference between two and six hundred thousand measures how isolated their earlier stand had been.',
  12:'The lesson becomes visible when an aging Caleb reaches the promised land. The whole people can see what his earlier decision made possible.'
})
group(46, 'Sir.44.14', 'The opening praise of the ancestors distinguishes bodies at rest from names that continue to live.', {
  15:'The prayer for the judges moves from their bones to their names. Children can carry the honor of their forebears into another generation.'
})
group(46, '1Sam.7.10', 'Thunder throws the Philistines into confusion while Samuel is still making his offering.', {
  20:'Samuel has just called on God as enemies close in. The answering voice comes as thunder loud enough for both armies to hear.'
})

group(47, '1Sam.17.49', 'The battle narrative follows David’s hand from the shepherd’s bag to the sling and the stone to Goliath’s forehead.', {
  4:'The question asks the assembly to remember two victories at once. David defeated a giant and lifted the humiliation of an entire people.',
  5:'The stone strikes down something besides Goliath’s body. David’s small weapon brings an end to the enemy’s loud boasting.'
})
group(47, '1Chr.16.4', 'David appoints Levites to keep the memory of God’s works alive in worship before the ark.', {
  10:'The warrior praises the God who made him. The next lines show how David turned that personal gratitude into music others could share.'
})
group(47, '1Kgs.10.9', 'The queen of Sheba responds to Solomon’s court by blessing the God who placed him on the throne.', {
  17:'Solomon reaches distant islands without marching an army there. His riddles and sayings travel abroad during a reign remembered for peace.',
  19:'This line finishes the list of what foreign peoples admired. Their wonder at Solomon’s gifts extends to the name of Israel’s God.'
})
group(47, '1Kgs.12.14', 'Rehoboam follows advice to threaten heavier burdens when the people have come asking for relief.', {
  28:'Roboam is Rehoboam, Solomon’s son. The contrast with his father is sharpest in counsel, the very field in which Solomon had won renown.'
})
group(47, '2Kgs.17.23', 'The account of the northern kingdom names Assyria as the destination of the exiles.', {
  30:'The abrupt sentence follows the multiplication of sins under Jeroboam. Losing the land reverses the long story of receiving it as an inheritance.'
})

group(48, '2Kgs.2.11', 'A chariot of fire separates Elijah from his successor as a whirlwind takes the prophet up.', {
  4:'The speaker suddenly turns from telling a story about Elias, or Elijah, to addressing him directly. Each following “who” recalls another reason for praise.',
  9:'The prophet introduced as fire in the opening line leaves amid fire. The repeated image frames a career marked by burning words.',
  12:'The speaker includes himself among ordinary mortals. The question of what name survives death feels particularly sharp after Elijah’s extraordinary departure.'
})
group(48, '2Kgs.13.21', 'A dead man placed in Elisha’s tomb comes to life when his body touches the prophet’s bones.', {
  15:'The prophet here is Eliseus, or Elisha. The miracle after death explains the striking claim in verse 14 that even his body prophesied.'
})
group(48, '2Kgs.17.18', 'The account of Israel’s removal draws attention to Judah as the remaining tribe.', {
  16:'The phrase “for all this” marks a break in the praise. Witnessing extraordinary works did not make the people willing to change course.',
  17:'The scene shifts from scattered Israel to the smaller community still ruled by David’s line. Its survival keeps the royal promise in view.',
  18:'Survival alone tells little about the faithfulness of the survivors. The teacher distinguishes among them before singling out Hezekiah.'
})
group(48, 'Isa.37.36', 'The account of Jerusalem’s deliverance places the decisive action in the Assyrian camp beyond the city walls.', {
  21:'The Assyrian king raised his hand in threat in verse 20. Within the city the answering hands can only tremble.',
  22:'Trembling hands become hands raised in prayer. The gesture answers the enemy’s show of force by appealing to the mercy of God.',
  24:'The pronouns now give way to named forces. The army belongs to Assyria, while the messenger who defeats it belongs to the Lord.'
})
group(48, 'Isa.42.9', 'God compares announcing new events in advance to describing a plant before its first shoots appear.', {
  28:'“He” points back to Isaias, or Isaiah. Seeing what remains hidden enables the prophet to offer comfort before mourners can see any change.'
})

group(49, 'Sir.32.8', 'Sirach has already compared music at a feast to an emerald set in gold.', {
  2:'The memory of Josias, or Josiah, moves through three senses. Fragrance in the first line gives way to honey on the tongue and music in the ear.'
})

group(50, 11, 'The robe of the high priest finally comes into view after a series of images drawn from the sky and the earth.', {
  8:'The eye descends from a rainbow to flowers at the water’s edge. Fragrance joins color as the poet tries to convey the impression Simon made.',
  9:'The frankincense that supplied a summer scent now burns on a fire. The comparisons have begun to lead the reader toward the altar.',
  10:'“Massy” means solid and substantial. Gold gives the vessel weight, while the many stones suggest the colors of the priestly vestments.',
  13:'The other priests form a ring as the offerings pass into Simon’s hands. The image of a tall cedar holds the eye at the center.'
})
group(50, 'Num.6.24', 'The blessing entrusted to Aaron and his sons begins by asking the Lord to protect his people.', {
  19:'At the sound of the trumpets the whole assembly moves together. The people bow to the God whom the splendidly dressed priest serves.',
  22:'Simon comes down as his hands go up. The same hands that received the offerings now extend over the people in blessing.',
  25:'The prayer joins a private gift to a public one. Joy belongs in each heart, while peace needs to extend through Israel and beyond one generation.'
})
group(50, 31, 'What the reader has stored in the heart becomes light for the next step.', {
  30:'“Conversant” means thoroughly familiar. The book the teacher has just signed can become part of the reader through repeated attention to its teaching.'
})

group(51, 3, 'The thanksgiving names false accusations as a danger to the speaker’s very life.', {
  2:'The speaker gives a reason for praising the divine name. The king addressed in the first line has come close enough to help him personally.',
  4:'The accusers’ voices become the roar of predators. Describing their intention to devour makes the fear behind the prayer audible.',
  8:'The promise of praise extends to the very boundary the speaker nearly crossed. Every remaining day becomes a chance to give thanks.',
  9:'“Hell beneath” evokes the realm of the dead. The shift into past recollection shows how near the present singer came to silence.',
  10:'Bystanders were present in verse 3, yet the speaker experienced complete isolation. Being seen by others gave him no assurance of rescue.'
})
group(51, 11, 'The memory of God’s earlier acts gives the speaker a reason to pray when human help fails.', {
  12:'The prayer widens from one threatened life to a people rescued from other nations. The speaker finds his own situation inside that longer history.',
  15:'A promise about the future and a report about the past meet in one line. The prayer was heard, so praise will continue.',
  16:'The repeated “thou” settles who acted. The person who could find no human helper can now address his rescuer directly.',
  17:'Three verbs of gratitude close the account of danger. The next line will turn back even further to the speaker’s youth.'
})
group(51, 18, 'The teacher traces his pursuit of wisdom back to prayer before the travels of his later years.', {
  20:'Heart and foot tell the same story in different ways. Delight in wisdom gave the young seeker a direction to walk.',
  21:'A slight inclination of the ear seems a small beginning. The next line measures how much wisdom entered through that opening.',
  23:'Just after saying he found wisdom within himself, the speaker looks beyond himself to thank the one who put it there.',
  24:'The early delight has become a decision to follow. The teacher’s confidence rests on the direction he has chosen for his effort.',
  26:'The hands raised in thanksgiving earlier in the book can also express need. Here the teacher grieves over how much he has yet to learn.'
})
group(51, 'Matt.11.29', 'Jesus joins an invitation to take up a yoke and learn from him with a promise of rest.', {
  32:'Thirst usually makes people hurry toward water. The teacher asks why students who feel such a need are slow to come and learn.',
  34:'The previous line offered wisdom without silver. The yoke identifies what the student does bring, a willingness to accept direction.',
  35:'The speaker offers himself as evidence for the invitation. Looking back, he judges the work light beside the rest that came from it.',
  37:'The thought of reward turns into a call to rejoice in mercy. Praise gives even a beginning student something to do today.'
})
