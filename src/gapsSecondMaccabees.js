// References in the guide use Douay–Rheims numbering. The USCCB links open whole chapters because verse divisions can differ.
const guides = {}
function scene(chapter, companion, reason, notes) {
  const label = `USCCB · 2 Maccabees ${chapter} and notes`
  const source = `https://bible.usccb.org/bible/2maccabees/${chapter}`
  for (const [verse, note] of Object.entries(notes)) {
    guides[`2Macc.${chapter}.${verse}`] = [note, companion, reason, label, source]
  }
}
export default guides

scene(1, '2Macc.1.1', 'The letter joins Jews in Egypt and Judea as relatives before asking them to celebrate together.', {
  2: 'Naming the three patriarchs reminds distant recipients of the covenant both communities inherit. The prayer asks God to act on it.',
  3: 'The writers ask for willingness as a gift. Worship involves the disposition with which people carry out God’s will.',
  4: 'An open heart can receive instruction. The blessing places understanding of the law beside the peace the writers wish their relatives.',
  5: 'The hope of being heard extends into future trouble. The writers ask that suffering never leave the community abandoned.',
  6: 'The short assurance changes a wish into an action already underway. People in Jerusalem are praying for those in Egypt.',
})

scene(1, '2Macc.1.14', 'The letter describes an attempt to secure temple treasure under the pretext of a divine marriage.', {
  15: 'Only a small escort enters with Antiochus. Once the priests shut the doors, the army outside cannot protect its leader.',
  17: 'The blessing gives the letter writers’ interpretation of the violent story they have just told. They see deliverance from oppression.',
})

scene(1, '2Macc.1.19', 'The priests hid altar fire in a dry pit before exile. Their descendants return to an unexpected discovery.', {
  20: 'The search passes from one generation of priests to another. Finding thick liquid where fire was hidden creates the story’s puzzle.',
  22: 'The cloud clears after the liquid has soaked the offering. Fire appears where those watching would least expect it.',
})

scene(1, '2Macc.1.23', 'The prayer belongs to a shared rite, with one priest beginning and the others answering.', {
  24: 'The prayer addresses the Creator as king. Justice and mercy appear together in the description of his rule.',
  25: 'Praise moves from qualities belonging to God alone toward what he has done for Israel, beginning with its ancestors.',
  26: '“Thy own portion” describes Israel as belonging to God. A sacrifice in one place carries a prayer for the entire people.',
  27: 'The worshippers remember people scattered, enslaved and despised. Gathering them would make God’s care visible to the nations among whom they live.',
  28: 'The plea for judgment names pride alongside injury. The oppressed ask God to answer those who presume power over them.',
})

scene(1, '2Macc.1.21', 'The same liquid that wet the wood and offerings remains available for a second demonstration.', {
  30: 'The duration of the hymn follows the burning offering. The priests continue singing until the sacrifice is complete.',
  31: 'Pouring what remains over bare stones separates the action of the liquid from the wood of the sacrifice.',
  32: 'A second flame appears, but the altar’s brightness overwhelms it. The account keeps the altar at the center of attention.',
  33: 'Reports reaching the Persian king link the hidden fire of exile with the present purification. The priests’ secret has become public.',
})

scene(2, '2Macc.2.2', 'Jeremias gives the exiles the law to guard against the attraction of richly decorated idols.', {
  3: 'The heart can carry what exile threatens to take away. The prophet urges an inward keeping of the commandments.',
})

scene(2, '2Macc.2.7', 'The hidden place will remain unknown until God gathers the people in mercy.', {
  5: 'In this tradition Jeremias seals the entrance after hiding the furnishings. Their concealment is an act of deliberate protection.',
  6: 'The followers intend to mark the location for later recovery. Their failure leaves the timing of restoration outside human control.',
  8: 'The promised cloud links future restoration with God’s presence under Moses and at Solomon’s dedication. The earlier sanctuaries supply a pattern.',
})

scene(2, '2Macc.10.6', 'The restored community also celebrates for eight days after recovering the sanctuary.', {
  12: 'The length of Solomon’s celebration supplies a precedent for the festival the writers are inviting Egyptian Jews to keep.',
})

scene(2, '2Macc.2.18', 'The letter looks beyond a restored sanctuary toward the gathering of people still scattered abroad.', {
  17: 'The list of gifts already restored prepares a further hope. God’s earlier generosity gives the writers confidence to ask again.',
})

scene(2, '2Macc.2.22', 'The preface promises to recount help from heaven when a small group faced a much greater force.', {
  20: 'The voice changes from a letter of invitation to an author’s preface. Restoring worship stands at the center of both.',
  21: 'The author distinguishes two kings named Antiochus, father and son. The wars belong to successive reigns.',
  23: 'Temple, city and laws come back together. The author interprets recovery in all three areas as an act of divine mercy.',
})

scene(2, '2Macc.2.30', 'The comparison between builder and decorator distinguishes the historian’s task from the work of an abridger.', {
  24: 'Jason of Cyrene supplied five books of history. The voice speaking here belongs to the writer who condensed them into one.',
  26: 'Pleasure, memory and practical benefit guide the selection. The author expects readers with different reasons for approaching the same story.',
  31: '“Curiously” here means with careful attention. The author assigns full investigation of every detail to the writer of the longer history.',
})

scene(3, '2Macc.3.7', 'The king has already instructed Heliodorus to collect the money before the high priest is consulted.', {
  8: '“Under a colour” means under a pretext. An ordinary inspection tour disguises a mission aimed at one treasury.',
  9: 'Onias offers hospitality before hearing the charge. The visitor finally asks whether the information behind his orders is reliable.',
})

scene(3, '2Macc.3.10', 'The high priest identifies funds entrusted for safekeeping and support for widows and orphans.', {
  13: 'The official treats the king’s instruction as decisive even after learning that other people have claims on the money.',
  14: 'Heliodorus regards the appointed day as an administrative matter. The whole city experiences it as a crisis of trust.',
  15: 'The priests appeal to the author of the law protecting deposits. Their prayer concerns the rights of those who trusted them.',
})

scene(3, '2Macc.3.21', 'The narrator invites readers to share the pity an observer would have felt for the waiting crowd and its priest.', {
  16: 'The high priest’s changing complexion communicates what his office demands of him. Those watching feel his anguish themselves.',
  17: 'The narrative lingers over the priest’s bodily distress. His responsibility for other people’s property has become visible to everyone.',
  18: 'Residents leave private homes for public prayer. The threatened loss includes the sanctuary’s reputation as a trustworthy place.',
  20: 'Hands raised together unite people praying from streets, walls and windows. Their different positions do not divide the appeal.',
})

scene(3, '2Macc.3.24', 'The narrator attributes the sudden collapse of the royal party to the presence of almighty God.', {
  22: 'Repetition of the language of trust keeps the depositors in view. The people ask God to protect someone else’s property.',
  23: 'Heliodorus arrives with his own guard. The dispute now concerns which authority can actually protect the treasury.',
})

scene(3, '2Macc.3.25', 'The rider who strikes Heliodorus begins an intervention that leaves his own escort helpless.', {
  26: 'The two figures flank Heliodorus like attendants, yet their task is to strike him. Their beauty accompanies terrifying power.',
  27: 'The official who entered under his own authority leaves on a litter. Darkness replaces the brightness of the figures beside him.',
  28: 'The narrator recalls the escort to underline its helplessness. Many servants can carry Heliodorus away but cannot restore him.',
  29: 'The man who announced the king’s demand cannot now speak. His survival will depend on someone speaking for him.',
})

scene(3, '2Macc.3.15', 'The priests first prayed for the deposits. The high priest will now pray for the man who threatened them.', {
  30: 'The location stays the same while fear turns to joy. The people understand their treasury’s safety as vindication of the sanctuary.',
  31: 'Heliodorus’s companions must ask the priest they overruled for help. To “give up the ghost” means to die.',
  32: 'Onias foresees that an unexplained death could bring accusations against the community. His sacrifice seeks the endangered official’s recovery.',
})

scene(3, '2Macc.3.26', 'The two figures who inflicted the blows return in the same clothing to announce mercy.', {
  33: 'The messengers direct thanks toward Onias while naming the Lord as giver of life. The distinction explains the priest’s intercession.',
  34: 'The punishment carries a new assignment. Heliodorus must now speak publicly about the power he encountered in Jerusalem.',
  35: 'The visitor who came to remove wealth leaves after offering sacrifice and vows. He also acknowledges his debt to Onias.',
})

scene(3, '2Macc.3.39', 'Heliodorus concludes that the God who dwells in heaven personally protects this particular sanctuary.', {
  36: 'The official becomes an eyewitness speaking to everyone. His own testimony fulfills the commission given after his recovery.',
  37: 'The king’s question assumes another officer might succeed where Heliodorus failed. The answer will challenge that assumption with grim humor.',
  38: 'Heliodorus recommends the assignment for a traitor. In his judgment another attempt would punish the messenger more effectively than any sentence.',
  40: 'The closing formula pairs the official’s fate with the safety of the funds. The conflict over custody has reached its answer.',
})

scene(4, '2Macc.4.3', 'Killings by Simon’s supporters explain why Onias takes a local conflict to the king.', {
  5: 'The narrator defends Onias’s motives in going to court. His concern extends even to countrymen who oppose him.',
  6: 'With the governor already encouraging Simon, the high priest sees no local authority able to restore peace.',
})

scene(4, '2Macc.5.10', 'Jason’s later death without burial illustrates the warning about consequences still to come.', {
  17: 'The historian pauses to tell readers how to judge apparent success. The cost of Jason’s decisions will emerge only with time.',
})

scene(4, '2Macc.4.8', 'Jason used a promise of royal revenue to displace his brother. His own messenger now learns from that example.', {
  24: 'Three hundred talents above Jason’s offer turn a financial errand into a bid for the office of the sender.',
  25: 'A royal warrant settles the appointment. The narrator’s images of tyrant and beast question whether the appointee can serve as priest.',
  26: 'The repeated language of undermining makes the irony explicit. Jason loses his office by the means he used to gain it.',
})

scene(4, '2Macc.4.23', 'Menelaus originally went to court carrying money. His return before the king will concern money he has failed to deliver.', {
  27: 'The generous bid that secured the priesthood becomes a debt. Sostratus expects the new officeholder to produce the promised revenue.',
  28: 'The explanation of the governor’s duties shows why both men must appear. One owes the money and the other must collect it.',
})

scene(4, '2Macc.4.32', 'Stolen vessels pass to the deputy Andronicus before he agrees to remove the man who exposed the theft.', {
  31: 'A revolt elsewhere takes the king away. Entrusting authority to a deputy opens an opportunity for Menelaus.',
  34: 'Andronicus uses an oath and a handshake to draw Onias out of sanctuary. The gestures meant to guarantee safety enable murder.',
})

scene(4, '2Macc.4.35', 'Grief at the killing crosses community boundaries and prepares the joint appeal to the king.', {
  36: 'Jews and Greeks appear together before Antiochus. The murder of a Jewish high priest has become a question of public justice.',
  37: 'Antiochus remembers the restraint of the man who died. His tears lend unexpected royal testimony to the character of Onias.',
  38: 'The deputy loses his purple robe and dies where Onias fell. The narrator sees divine repayment in the king’s sentence.',
})

scene(4, '2Macc.4.41', 'The crowd confronts armed men with stones, clubs and ashes in defense of the treasury.', {
  39: 'Missing gold draws Jerusalem’s residents together. The narrator traces the theft through Lysimachus to the advice of his brother Menelaus.',
  42: 'Lysimachus dies beside the treasury he plundered. As with Andronicus, the place of death recalls the offense.',
})

scene(4, '2Macc.4.45', 'A promise of money to an influential intermediary changes the course of the hearing at Tyre.', {
  43: 'Attention shifts from the dead agent to Menelaus. His role in directing the sacrilege now becomes a formal charge.',
  44: 'Three representatives carry the elders’ case to Tyre. Appearing for the community will put their own lives in danger.',
  47: 'The appeal to what even outsiders would recognize as just exposes a verdict that reverses the roles of guilty and innocent.',
  48: '“Persecuted the cause” means pursued the legal case. The representatives die for defending people and sacred property entrusted to them.',
  49: 'The residents of Tyre honor the men their royal court condemned. Generosity toward their burial becomes a public protest.',
  50: 'The author traces Menelaus’s survival in office to the greed of powerful allies. The cost falls again on fellow citizens.',
})

scene(5, '2Macc.5.2', 'The vision of riders over Jerusalem lasts forty days as Antiochus prepares another Egyptian expedition.', {
  3: 'The description brings the sky into battle order. Glittering armor and drawn swords make the spectacle beautiful and threatening together.',
  4: '“Prodigies” means extraordinary signs. The witnesses respond with prayer because they cannot tell what the vision will mean for Jerusalem.',
})

scene(5, '2Macc.4.26', 'Jason had already fled to the Ammonites when Menelaus took his office.', {
  7: 'Capturing the city has failed to recover the high priesthood. Jason ends his assault back in the same place of exile.',
})

scene(5, '2Macc.5.11', 'The king interprets conflict within Jerusalem as a breach of loyalty to himself.', {
  12: 'The order sends soldiers into homes. Even residents who took no part in the fighting lose the protection of shelter.',
  13: 'The list moves across ages and ends with infants. It forces readers to see who suffered under the indiscriminate command.',
})

scene(5, '2Macc.3.2', 'Other rulers once honored the sanctuary with gifts. Their offerings now fall into a king’s hands as plunder.', {
  15: 'Menelaus guides Antiochus inside. The priest entrusted with access to the sanctuary helps the king violate it.',
  16: 'The contrast between holy vessels and unworthy hands makes the act a profanation even before the objects leave the building.',
})

scene(5, '2Macc.5.19', 'God chose the sanctuary for the people’s sake. That conviction governs the author’s account of its loss and recovery.', {
  17: 'Antiochus misreads his unopposed entry as personal success. The author understands it as a temporary judgment on the city.',
  18: 'The author remembers how Heliodorus was driven back. The earlier rescue makes the present absence of intervention a question requiring explanation.',
  20: 'The sanctuary shares the community’s distress and will share its restoration. The story promises reconciliation before describing further persecution.',
})

scene(5, '2Macc.5.24', 'Orders to Apollonius make clear that the king’s return home will bring Jerusalem little relief.', {
  22: 'Philip remains in Jerusalem after the king leaves. The narrator judges the governor even harsher than the ruler who appointed him.',
  25: 'Apollonius exploits the Sabbath twice. He appears peaceful while waiting, then arms his men when the residents are at rest.',
})

scene(6, '2Macc.6.2', 'Renaming the sanctuaries for Greek gods gives concrete form to the imposed change of worship.', {
  3: 'The narrator pauses over the weight of these events on everyone. The following scenes show how deeply daily life changes.',
  5: 'The altar itself now holds things the law excludes. A place meant to order worship has become the site of transgression.',
})

scene(6, '2Macc.6.10', 'The account of two mothers shows how the penalty for nonconformity reached into family life.', {
  9: 'The command to sacrifice in neighboring cities carries a death penalty. The persecution now follows Jews beyond Jerusalem.',
})

scene(6, '2Macc.6.12', 'The author directly asks readers to understand these events as correction of the community.', {
  15: 'The sentence continues the comparison begun above. The author believes God intervenes before his people’s wrongdoing reaches its full measure.',
  16: 'The repeated words “us” and “his people” express confidence that suffering has not dissolved the relationship with God.',
  17: 'The narrator ends his appeal to readers. The story of a single elderly scribe will now test what they have heard.',
})

scene(6, '2Macc.6.24', 'Eleazar fears what young observers would learn if they saw him apparently abandon his convictions at ninety.', {
  22: 'Old friends understand the proposed deception as kindness. Eleazar must consider its effect on people outside their private conversation.',
  25: '“Dissimulation” means pretending. Eleazar weighs a brief extension of his life against lasting harm to young people who trust him.',
  27: 'Advanced age gives Eleazar a responsibility to finish well. He judges his last public act by the life that preceded it.',
  28: 'Eleazar hopes his death will teach courage. The immediate move to execution leaves no distance between his teaching and its cost.',
})

scene(6, '2Macc.6.30', 'Eleazar’s final prayer lets readers hear the motives that his escorts misunderstood.', {
  29: 'The escorts interpret his refusal as arrogance. Their change from sympathy to anger shows how differently the same words can sound.',
  31: 'The closing tribute widens the audience beyond the young people Eleazar had in mind. The whole nation receives his example.',
})

scene(7, '2Macc.7.6', 'The family answers the king’s violence by remembering what Moses taught about God’s care for his servants.', {
  2: 'The eldest speaks in the plural. His answer makes their shared decision clear before the king questions them individually.',
  3: 'The king answers speech with heat and iron. Commands to the attendants replace any attempt to answer the brother’s argument.',
  4: 'The first injury targets the tongue that spoke for everyone. The mother and brothers must watch what public refusal costs.',
  5: 'The family finds a way to act while powerless to intervene. They speak courage to one another during the ordeal.',
})

scene(7, '2Macc.7.9', 'The second brother names a king whose power extends beyond the limit of an earthly ruler’s reach.', {
  7: 'The question about eating comes after punishment has begun. The second brother is offered relief under conditions designed to force consent.',
  10: 'The third brother offers his tongue and hands before they can be taken. His gesture prepares the explanation he gives next.',
  11: 'The word “these” refers to his actual limbs. His hope includes receiving his own body again from its giver.',
  12: 'Even the king recognizes extraordinary courage. The brother’s confidence in receiving back his hands has made an impression on his tormentors.',
})

scene(7, '2Macc.7.36', 'The last brother distinguishes the eternal life promised to his brothers from the judgment awaiting their persecutor.', {
  13: 'The account abbreviates the fourth ordeal. Repetition of the punishment leaves room for a new statement about resurrection.',
  14: 'The qualification “unto life” matters. The fourth brother denies the king the joyful future for which the martyrs hope.',
})

scene(7, '2Macc.7.16', 'The fifth brother draws a limit around the king’s authority by reminding him that he too must die.', {
  15: 'Looking straight at the king changes the direction of scrutiny. The fifth brother prepares to assess the ruler who judges him.',
  17: 'The demand to wait turns royal impatience against itself. The brother expects God’s judgment to reach even the king’s descendants.',
})

scene(7, '2Macc.7.33', 'The youngest brother likewise interprets the community’s distress as temporary correction within an enduring relationship.', {
  18: 'The sixth brother includes himself in his people’s confession of sin. He refuses to let the king misread their suffering.',
  19: 'Acknowledging communal sin gives the persecutor no defense. The brother holds him responsible for opposing God through his violence.',
})

scene(7, '2Macc.7.22', 'The mother recalls her pregnancy to distinguish what she could give her children from the mystery of their creation.', {
  21: 'The mother addresses each son in the family’s language. The narrator’s gendered description of courage accompanies his praise of her wisdom.',
  23: 'The mother grounds hope for restored breath in the first gift of life. The Creator can give again in mercy.',
})

scene(7, '2Macc.7.29', 'The mother’s hope of receiving her son again gives “saving his life” a meaning the king did not intend.', {
  25: 'Having failed with promises of wealth, the king turns to the person whose affection he expects will accomplish his purpose.',
  30: 'The son interrupts before his mother finishes. He sets the king’s present command against the law handed down through Moses.',
})

scene(7, '2Macc.7.19', 'The sixth brother has already warned that responsibility for persecution remains with the persecutor.', {
  31: 'The youngest gives the king responsibility for initiating the violence. His next words will also acknowledge his own people’s faults.',
  32: 'The brief confession uses “we.” The youngest identifies himself with the nation even while standing alone before the king.',
  33: 'A little while sets a limit to anger. The son anticipates reconciliation with the same Lord whose correction he acknowledges.',
})

scene(7, '2Macc.7.40', 'The narrator measures the last brother’s death by his trust in God despite the king’s growing rage.', {
  34: '“Flagitious” means deeply wicked. The young man challenges the idea that unrestrained power over prisoners gives grounds for confidence.',
  35: 'The king has watched the brothers suffer. The son reminds him of another witness who sees everything and can judge him.',
  39: 'The ruler reacts most fiercely to feeling mocked. His concern for personal honor makes the youngest brother’s punishment especially severe.',
})

scene(8, '2Macc.7.38', 'The youngest brother hoped the family’s suffering would mark the end of anger against the nation.', {
  4: 'The appeal remembers innocent children as well as insults against God. The preceding family’s ordeal still sounds in the prayer.',
  5: 'The narrator explains Judas’s new strength as an answer to prayer. Mercy now replaces the wrath described during the persecution.',
})

scene(8, '2Macc.8.8', 'Philip’s appeal for reinforcements shows how seriously the authorities take the small gains of Judas.', {
  6: '“Commodious” here means advantageous. Sudden attacks give Judas control of useful positions while leaving towns burned and opponents dead.',
  7: 'Darkness conceals the expeditions but cannot conceal their effects. Stories of Judas’s courage spread far beyond his camp.',
})

scene(8, '2Macc.8.11', 'Nicanor invites buyers and offers a price before he has captured anyone.', {
  12: 'Judas shares the warning of Nicanor’s approach with the whole group. The same information prompts sharply different responses.',
  14: 'Those threatened with sale dispose of their remaining possessions themselves. In prayer they point out the presumption behind the general’s bargain.',
})

scene(8, '2Macc.8.23', 'The watchword invoking God’s help condenses the argument of Judas’s speech into a phrase soldiers can carry into battle.', {
  17: 'Judas names three injuries worth resisting, the violation of the sanctuary, the humiliation of Jerusalem and the loss of ancestral law.',
  18: 'A single gesture from the Creator outweighs the enemy’s arms. Judas places this particular danger against the scale of the world.',
  19: 'The fate of Sennacherib’s forces gives the men a precedent for deliverance despite overwhelming numbers. Judas draws on inherited memory.',
  21: 'Remembered help changes what the men are prepared to risk. Their willingness to die recalls the brothers of the preceding chapter.',
})

scene(8, '2Macc.8.28', 'Distribution after the Sabbath puts part of the captured wealth into the hands of vulnerable households.', {
  25: 'The would-be slaves take the buyers’ money. The reversal exposes how badly Nicanor misjudged those he expected to sell.',
  27: 'The image of mercy falling in drops suggests a beginning. The soldiers keep the Sabbath while waiting for fuller deliverance.',
  29: 'The people pray after victory as well as before it. They seek lasting reconciliation beyond the relief of one battle.',
})

scene(8, '2Macc.8.17', 'Judas had placed earlier injuries before his men. The account of reprisals singles out those blamed for them.', {
  32: 'From a large count of enemy deaths the narrator turns to one named man, remembered for repeated harm to Jews.',
  33: 'Fire answers fire in the punishment of Callisthenes. The narrator judges the burning by recalling what happened to the sacred gates.',
})

scene(8, '2Macc.8.35', 'Nicanor returns to Antioch alone after assembling an army and prospective buyers.', {
  34: 'The thousand merchants mark the reach of Nicanor’s confidence. The sentence pauses over his following before describing his isolation.',
  36: 'The defeated general becomes a witness for the people he intended to sell. He now credits their protection to God.',
})

scene(9, '2Macc.9.4', 'Antiochus has ordered a reckless journey to Jerusalem after threatening to turn the city into a burial ground.', {
  5: 'The writer sets an unseen affliction beside the God who sees everything. Pain begins as the royal boast ends.',
  6: 'The author interprets the king’s suffering through the pain he inflicted on others. At first even this fails to change him.',
  7: 'The demand for greater speed helps bring about the fall. Antiochus can no longer control even his own journey.',
})

scene(9, '2Macc.9.8', 'The man who imagined he could weigh mountains now needs other people to carry him.', {
  9: 'The description places signs of bodily decay before death. Even soldiers at a distance become aware of the king’s condition.',
  10: 'The image of reaching the stars meets a humiliating obstacle. The king cannot find anyone willing to carry him.',
  11: 'The narrator locates the beginning of self-knowledge in the loss of pride. Physical suffering continues as the king’s assessment changes.',
  12: 'The confession identifies the error behind the royal threats. A mortal ruler had imagined himself equal to God.',
})

scene(9, '2Macc.9.13', 'The narrator signals doubt about the king’s prayer before listing the promises he makes.', {
  17: 'The promises reach their height when the persecutor offers to join the people he attacked and proclaim their God everywhere.',
  18: 'The narrator says the king has lost hope of survival. Readers can weigh that report against the confidence expressed in his letter.',
})

scene(9, '2Macc.9.15', 'Earlier threats included the children of those the king now addresses with formal courtesy.', {
  20: 'The conventional wish for family health sounds striking after a narrative of threats against these very households.',
  21: 'Antiochus describes his concern for the public good. His account of the journey passes over the threat to destroy Jerusalem.',
  22: 'The letter insists that recovery remains likely. Naming a successor can then appear as foresight rather than an admission of defeat.',
})

scene(9, '2Macc.9.25', 'Antiochus names his son as successor while warning that neighboring rulers are watching for an opportunity.', {
  24: 'A public succession plan would prevent alarming reports from leaving distant provinces uncertain about whose orders to follow.',
  27: 'The father asks readers to expect humane conduct from his son. The narrator’s verdict on the father follows immediately.',
})

scene(10, '2Macc.10.8', 'The community adopts an annual observance of the days on which worship was restored.', {
  4: 'Even at the moment of recovery the people foresee their own possible failures. They ask for gentler correction if they sin again.',
  5: 'The same calendar date now carries two memories. Cleansing the temple gives the anniversary of its defilement a new meaning.',
})

scene(10, '2Macc.2.24', 'The preface introduced a shorter account of Jason’s history. The author recalls that purpose at a change of reign.', {
  10: 'The name Eupator distinguishes the son from his father. Readers are entering a new reign within the same condensed narrative.',
})

scene(10, '2Macc.10.18', 'Well stocked towers offer surviving defenders a place to resist after the surrounding positions fall.', {
  16: 'The attack on Idumean fortresses begins with a request for divine help. The narrator describes prayer as part of preparation.',
  17: 'The reported toll gives a sense of the assault’s scale. Taking the strongholds still leaves a separate siege to conduct.',
  19: 'Judas leaves three named men with enough troops to maintain the siege. His absence will test their responsibility for the operation.',
})

scene(10, '2Macc.10.18', 'The refugees in the towers have supplies to endure a siege. Some discover that money can also purchase escape.', {
  20: 'The narrator blames men serving with Simon for accepting payment. He distinguishes the men who took the money from their commander.',
  21: 'Judas says that selling an escape to opponents amounts to selling one’s own brothers. The bribe exposes others to renewed danger.',
  22: 'The account puts punishment of the bribed men immediately before capture of the towers. Internal betrayal had obstructed the siege.',
})

scene(10, '2Macc.10.26', 'The petition at the altar asks God to take the people’s side against the approaching force.', {
  25: 'Dust and coarse cloth give the soldiers the appearance of mourners. They approach God in humility before confronting Timotheus.',
  27: 'The men move from the altar to their weapons. A night’s rest near the opposing force separates prayer from combat.',
  28: 'The narrator gives each army a different guide. Confidence in God accompanies courage on one side, while rage leads the other.',
})

scene(10, '2Macc.3.25', 'Another mounted figure appeared when Heliodorus threatened the temple. Both accounts give heavenly intervention a visible military form.', {
  29: 'The five riders appear to the opponents themselves. The narrator lets them see who is directing the army they face.',
  30: 'Two riders protect Judas from either side. Those who briefly saw the heavenly escort now lose their sight and become disoriented.',
  31: 'The separate cavalry count recalls the mounted troops Timotheus brought from Asia. His preparations have failed to ensure victory.',
})

scene(10, '2Macc.10.35', 'The defenders’ insults prompt twenty young men to climb the wall on the fifth day.', {
  33: 'Four days of siege follow the pursuit of Timotheus. Reaching his refuge still leaves a fortified barrier between the armies.',
  34: 'Confidence in the fortress encourages the defenders to taunt their attackers. Their words will provoke the assault their walls should prevent.',
})

scene(10, '2Macc.10.25', 'The chapter’s earlier prayer before battle finds its counterpart in the hymn after the fortress falls.', {
  38: 'The closing thanksgiving assigns victory to the Lord. The singers remember the battle within the larger history of deeds done for Israel.',
})

scene(11, '2Macc.11.3', 'The plan for the temple and priesthood reveals the financial aims behind the proposed occupation.', {
  2: 'Fourscore thousand means eighty thousand. Lysias intends a change in who inhabits Jerusalem as well as a military victory.',
  4: 'Soldiers, riders and elephants fill the commander’s calculations. The narrator identifies the power Lysias has left out of account.',
})

scene(11, '2Macc.11.6', 'The people ask for an angel to rescue Israel. Their response to danger combines common prayer and personal action.', {
  7: 'Judas takes up his own weapons first. He asks the others to share a danger he has already accepted.',
})

scene(11, '2Macc.11.8', 'The rider in white going before the troops gives visible form to the help they requested.', {
  9: 'Fearsome beasts and iron walls express how completely the men’s expectations change. Even the elephants no longer seem an insurmountable obstacle.',
  10: 'The soldiers advance behind a guide they understand as sent from heaven. The author identifies mercy as the reason for help.',
})

scene(11, '2Macc.11.4', 'The inventory that once gave Lysias confidence now reads differently after casualties among both infantry and cavalry.', {
  11: 'The comparison to lions gives the charge a force earlier associated with the animals in the opposing army.',
  12: 'Some escape stripped of everything. Lysias shares the flight of the troops whose numbers once made him so confident.',
})

scene(11, '2Macc.11.25', 'The royal decree ultimately permits temple worship and ancestral customs, giving substance to the offer of peace.', {
  13: 'The author credits Lysias with understanding once he revises his judgment. Defeat teaches him to recognize his opponents’ reliance on God.',
  14: 'Lysias promises both fair terms and access to the king. He can negotiate directly but must persuade another authority.',
  15: 'The narrator praises Judas for considering the common good in accepting terms. The following letters show how agreement was reached.',
})

scene(11, '2Macc.11.17', 'Two delegates present the community’s requests in writing and carry the negotiations forward in person.', {
  16: 'The first letter gives the defeated commander a voice. Lysias now addresses as a people those he intended to displace.',
  18: 'Lysias qualifies both what he presented and what was granted. His careful wording leaves the exact limits of agreement open.',
  19: 'The offer of continued assistance depends on future loyalty. The official expects a continuing relationship after the immediate settlement.',
  20: 'Further details travel by word of mouth with representatives from both sides. The letter preserves only part of the negotiation.',
})

scene(11, '2Macc.11.23', 'The new king’s stated desire for quiet helps explain his departure from his father’s policy.', {
  24: 'The letter identifies the dispute as a question of inherited practice. The people seek permission to live under their own law.',
  26: 'Lysias must communicate the decision. Restored rights can bring peace only when those affected know that the policy has changed.',
})

scene(11, '2Macc.11.30', 'The written guarantee of safe passage carries an expiry date, making prompt delivery of the letter important.', {
  28: 'The exchange of wishes for health belongs to the greeting. The king now writes directly to the people concerned.',
  32: 'Menelaus will explain the settlement in person. The same man who presented the request returns with the king’s answer.',
  33: 'The letter is dated the fifteenth, while safe passage lasts until the thirtieth. The recipients have a limited time to act.',
})

scene(11, '2Macc.11.34', 'The final letter comes from two Roman envoys who offer support during the negotiations.', {
  35: 'The Romans endorse concessions already made by Lysias. The next sentence distinguishes questions that still require royal consideration.',
  36: 'The envoys urge local discussion and immediate representation. Their own departure for Antioch creates a short opportunity to influence the decision.',
  37: 'The Romans need a written account of what the people want before speaking for them. The appeal for speed continues.',
  38: 'In this edition the Roman letter carries the same date as the royal message to the Jews, linking the two exchanges.',
})

scene(12, '2Macc.12.2', 'Local officials continue hostilities despite the agreements made with Lysias.', {
  1: '“Husbandry” means farming. The first visible sign of peace is that households can return to work on their land.',
})

scene(12, '2Macc.12.8', 'News of a similar plan at Jamnia gives the attack at Joppe significance beyond one harbor.', {
  3: 'The invitation includes wives and children. What appears to be an outing among neighbors places whole families in prepared boats.',
  4: 'Public authorization and the recent peace make suspicion unlikely. Once the passengers are in deep water, escape becomes nearly impossible.',
  5: 'Judas begins his response by appealing to God as just judge. He understands the drowned people as members of his own community.',
  6: 'The attack returns to the harbor at night. Boats used to betray the families become targets of fire in the reprisal.',
  7: 'Leaving Joppe does not end the threat. The narrator describes an intention to return with violence against the entire population.',
})

scene(12, '2Macc.12.11', 'An offer of pasture and assistance follows a fierce fight with the Arab forces.', {
  10: 'Judas has barely resumed the march toward Timotheus when another force intervenes. The short distance underlines how suddenly plans change.',
  12: 'The handshake turns recent opponents into potential partners. Judas sees practical value in the resources they have offered.',
})

scene(12, '2Macc.12.15', 'Judas invoked the fall of Jericho while attacking a city whose residents trusted its defenses.', {
  16: 'The author credits God with the capture of Casphin. The image of blood in the nearby pool conveys the human cost.',
})

scene(12, '2Macc.12.24', 'The captains who overcome the garrison will later hold its commander’s fate in their hands.', {
  19: 'Dositheus and Sosipater appear by name because the operation continues in their hands after Timotheus himself has withdrawn.',
  20: 'The reported infantry totals put twenty opponents against each man with Judas even before counting the enemy cavalry.',
  22: 'The troops see only the first division before panic breaks their formation. Their own weapons become a danger to one another.',
  23: 'Judas presses the pursuit after the enemy has scattered. Calling the dead profane reveals how the narrator judges this violence.',
  25: 'The captains spare Timotheus to secure the release of relatives. His promise makes a living prisoner more valuable to those families.',
})

scene(12, '1Macc.5.46', 'The first book emphasizes the road blocked by Ephron. This account dwells on the strength of its defenses.', {
  27: 'Young defenders line the walls above stored weapons. The list of obstacles prepares readers for the appeal to divine power.',
  28: 'The prayer names God as able to break strength. The narrator follows it with a report of capture and extensive killing.',
})

scene(12, '2Macc.12.31', 'The army leaves Scythopolis with thanks and an appeal for continued friendship.', {
  30: 'Jewish residents speak on behalf of their neighbors. Kind treatment during adversity carries particular weight when Judas decides how to respond.',
})

scene(12, '2Macc.12.39', 'After the Sabbath the soldiers will return to recover the bodies of those killed fighting Gorgias.', {
  33: 'Gorgias comes out with both horsemen and infantry. The mounted troops will play a decisive part in his personal escape.',
  34: 'The small number killed might seem incidental to the campaign. Those deaths will prompt the chapter’s central reflection on prayer.',
})

scene(12, '2Macc.12.35', 'The failed attempt to capture Gorgias leaves a wounded horseman behind and prolongs the fighting.', {
  36: 'Fatigue among Esdrin’s men prompts Judas to ask for a leader as well as a helper. The troops need direction and strength.',
  37: 'Judas sings aloud in his own language. The hymn carries the appeal for help from the commander into the battle itself.',
})

scene(13, '2Macc.4.32', 'Menelaus took gold vessels from the sanctuary. The writer recalls that sacrilege when interpreting his death.', {
  6: 'The same ruler from whom Menelaus sought promotion orders his execution. His attempt to gain power ends in public disgrace.',
  7: 'The narrator plays on two senses of law. A royal penalty falls on someone accused of violating God’s law.',
  8: 'Ashes connect the execution with the altar in the author’s judgment. The material associated with sacred service becomes a sign of disgrace.',
})

scene(13, '2Macc.13.13', 'The decision to meet the army outside Judea follows a period of prayer shared by the whole community.', {
  10: 'The call to pray day and night matches the urgency of the approaching invasion. Past help gives the people grounds to ask again.',
  11: 'A people just beginning to catch their breath fear losing three things together, their law, their homeland and their temple.',
  12: 'Three days of common fasting come before orders to prepare. The army’s response begins with the whole people asking for mercy.',
})

scene(13, '2Macc.13.15', 'The watchword for the night attack credits God with victory even before the men enter the royal camp.', {
  14: 'Judas names the people as well as the places worth defending. The force gathers at Modin under that shared charge.',
  16: 'The attackers withdraw while the camp is in confusion. Their success consists in disrupting a force too large to occupy.',
  17: 'Daybreak marks the end of the night action. The narrator attributes the survival and success of the raiders to divine protection.',
})

scene(13, '2Macc.13.22', 'The campaign at Bethsura eventually ends with an exchange of hands and the king’s departure.', {
  18: '“By policy” means by strategy or cunning. The costly encounter has changed the king’s estimate of his opponents.',
  19: 'Three short clauses trace the failure at Bethsura. The king is driven back and loses men without taking the position.',
  20: 'Supplying the defenders is another way Judas fights the siege. A strong wall alone cannot sustain the people behind it.',
})

scene(13, '2Macc.13.25', 'The people of Ptolemais fear that the new settlement will fail to hold.', {
  26: 'Lysias must explain the terms publicly before going home. Securing acceptance of the agreement becomes the last task of the expedition.',
})

scene(14, '1Macc.7.4', 'The first book recounts the deaths of Antiochus and Lysias when Demetrius takes the throne.', {
  2: 'A new king replaces both the young ruler and his adviser. Their settlement with Judas now faces a different court.',
})

scene(14, '2Macc.14.7', 'Alcimus reveals his personal interest in the decision when he names the high priesthood he has lost.', {
  5: 'The king asks what sustains the Jews. The person invited to explain them has a strong interest in discrediting their leader.',
})

scene(14, '2Macc.14.17', 'Simon’s alarm at the sudden approach of Nicanor shows how uncertain the opening encounter was for both sides.', {
  15: 'Earth on their heads expresses distress. The people remind themselves that the God they ask for help has already chosen them.',
  16: 'The same people who have just prayed move immediately toward the opposing force. Dessau becomes the meeting point.',
  18: 'Reports of the fighters’ attachment to their homeland change Nicanor’s calculation. The fear of costly resistance opens room for negotiation.',
})

scene(14, '2Macc.14.20', 'Consultation among the people precedes agreement to the terms offered through Nicanor’s envoys.', {
  19: 'Offering and receiving right hands expresses mutual assurance. Three named intermediaries prepare the way for the commanders to meet.',
  21: 'Even the seating receives attention. Both men will have a place at a meeting arranged separately from their forces.',
  22: 'Judas prepares for a possible trap without ruling out a fair conversation. The meeting succeeds with precautions still in place.',
})

scene(14, '2Macc.14.24', 'The narrator describes genuine personal affection between two men originally sent to oppose each other.', {
  23: 'Dismissing the assembled crowds removes a force that expected to profit from Jewish suffering. Nicanor gives peace a practical beginning.',
  25: 'Advice about marriage and children imagines a future beyond campaigning. Judas briefly experiences the ordinary household life the fighting interrupted.',
})

scene(14, '2Macc.14.26', 'Alcimus represents the friendship to Demetrius as a threat to the succession.', {
  27: 'The king orders the arrest of the very man Nicanor has befriended. A letter from court overturns the local agreement.',
  28: 'Nicanor recognizes that Judas has done him no wrong. Obedience to the king would require breaking an agreement without cause.',
})

scene(14, '2Macc.14.33', 'Nicanor threatens to destroy the altar and dedicate the sanctuary to Bacchus unless the priests surrender Judas.', {
  31: 'Unable to seize Judas himself, Nicanor interrupts the priests at their regular sacrifices. He shifts responsibility to people serving the altar.',
  34: 'Nicanor stretched his hand toward the temple in threat. The priests answer by stretching their hands toward heaven in prayer.',
  35: '“Wantest nothing” means that God lacks nothing. The temple among them exists because God freely chose to dwell there.',
  36: 'The memory of recent purification gives urgency to the request. The priests have already lived through a loss they fear repeating.',
})

scene(14, '2Macc.14.37', 'Razias is known as a father to the community because of his kindness.', {
  39: 'Five hundred soldiers go after one elder. The scale of the force advertises hostility toward the community that respects him.',
  40: 'Nicanor treats the elder’s good reputation as a vulnerability. Hurting one beloved person could wound many others.',
})

scene(14, '2Macc.14.38', 'The narrator introduces Razias through his long attachment to his people’s religious life before recounting his desperate last moments.', {
  42: 'The account describes the humiliation Razias feared in captivity. It records a man’s judgment under extreme pressure, without commanding imitation.',
  43: 'The rush at the doors intensifies the elder’s desperation. The narrator keeps the pressure of the surrounding crowd in view.',
})

scene(14, '2Macc.7.23', 'The mother of the seven sons trusts the Creator to restore breath and life to her children.', {
  45: 'The repeated attention to remaining breath prepares the final prayer. The account is about to name the giver of life.',
  46: 'Razias addresses the one who gives life and spirit. His final appeal expresses hope for the restoration of his wounded body.',
})

scene(15, '2Macc.15.5', 'Nicanor claims authority on earth to override the command his Jewish companions recognize from heaven.', {
  2: 'The objection comes from Jews compelled to follow Nicanor. Even within his own force people speak for observance of the Sabbath.',
  3: 'Nicanor turns a request for restraint into a challenge about authority. Who has the power to set the seventh day apart?',
  4: 'The speakers answer his question directly. The Sabbath rests on the command of the living Lord who remains active in heaven.',
})

scene(15, '2Macc.15.6', 'Nicanor already imagines a monument to himself. Judas prepares his men by recalling help received from God.', {
  7: 'The narrator locates Judas’s confidence in the prospect of help. His opponent has already imagined how victory will advertise his greatness.',
  8: 'The men have reason to hope because they can remember. Judas asks them to bring earlier deliverances into the present danger.',
  9: 'The law and prophets stand beside the soldiers’ own experience. Judas draws encouragement from both Scripture and remembered battles.',
})

scene(15, '2Macc.15.12', 'The dream begins with the deceased high priest Onias praying for the whole people.', {
  13: 'A second figure appears before anyone supplies his name. Age and majesty prepare the soldiers to hear whose support they have.',
  14: 'Onias identifies Jeremias by his love and continuing prayer for Jerusalem. The dream presents two departed figures interceding for the living.',
  16: 'Within the dream, Jeremias identifies God as the giver of the sword. The prophet hands on what Judas needs for defense.',
})

scene(15, '2Macc.15.17', 'The danger to Jerusalem and its sanctuary prompts the young men to commit themselves to battle.', {
  18: 'The account measures attachment to the temple against the strongest family bonds. Concern for sacred worship takes first place among their fears.',
  19: 'Concern moves in both directions. The troops fear for Jerusalem while the people inside the city fear for the troops.',
})

scene(15, '2Macc.15.27', 'The narrator keeps prayer and fighting together, describing what the soldiers do with both hands and hearts.', {
  20: 'The placement of horses and elephants appears amid talk of judgment. Readers are invited to see the engagement as a verdict.',
  21: 'Faced with weapons and animals, Judas raises empty hands. He appeals to the one whose judgment determines the outcome.',
})

scene(15, '2Macc.8.19', 'Judas previously recalled the defeat of Sennacherib when encouraging his troops. He now brings the same memory into prayer.', {
  22: 'Ezechias is Hezekiah. By naming the earlier king and the invading army, Judas recalls a specific deliverance of Jerusalem.',
  23: 'The word “now” joins past and present. Judas asks that the same heavenly help go ahead of his men today.',
  24: 'The prayer ends by asking that fear change sides. Those who spoke against the holy people should themselves encounter divine power.',
})

scene(15, '2Macc.15.25', 'The opposing army advances to trumpets and songs, giving the encounter two distinct sounds.', {
  26: 'Judas’s men enter the encounter still calling on God. The commander’s prayer has become the action of the entire force.',
})

scene(15, '2Macc.14.33', 'Nicanor had sworn to destroy the altar. The grim display recalls the specific words and gestures of his threat.', {
  31: 'Judas summons worshippers, priests and the fortress occupants. All the groups affected by Nicanor’s threat will witness the outcome.',
  32: 'The hand is identified by its earlier gesture toward the sanctuary. The account treats that boast as central to Nicanor’s offense.',
  33: 'Tongue and hand correspond to the spoken threat and the threatening gesture. The victors make a brutal public example of both.',
})

scene(15, '2Macc.15.37', 'The anniversary falls on the thirteenth of Adar, immediately before the day associated with Mardochias.', {
  35: 'The fortress becomes a place of public display. Nicanor had imagined a monument to victory, and now his own defeat is exhibited.',
  36: 'A common decree carries remembrance beyond those who witnessed the battle. The day will have a permanent place in the calendar.',
})
