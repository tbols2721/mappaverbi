// References in the guide use Douay–Rheims numbering. The USCCB links open whole chapters because verse divisions can differ.
const guides = {}
function scene(chapter, companion, reason, notes) {
  const label = `USCCB · 2 Chronicles ${chapter} and notes`
  const source = `https://bible.usccb.org/bible/2chronicles/${chapter}`
  for (const [verse, note] of Object.entries(notes)) {
    guides[`2Chr.${chapter}.${verse}`] = [note, companion, reason, label, source]
  }
}
export default guides

scene(1, '2Chr.1.4', 'David had moved the ark to Jerusalem while the tent associated with Moses remained at Gabaon.', {
  3: 'Gabaon is Gibeon. The presence of the wilderness tent explains why the king leads national worship at this high place.',
})

scene(1, '2Chr.1.10', 'Solomon asks for the wisdom needed to judge a people who belong to God.', {
  8: 'Before asking for anything, Solomon recalls what he has already received. His own accession continues God’s kindness to David.',
  11: 'God’s list of unasked favors reveals the alternatives open to a king. Solomon has placed the responsibilities of office first.',
})

scene(2, '2Chr.2.4', 'Solomon wants the same material David received, this time for a house dedicated to the Lord.', {
  3: 'The unfinished comparison looks back to cedar supplied for David’s palace. Solomon asks Hiram to renew a relationship between two courts.',
})

scene(2, '2Chr.2.12', 'Hiram follows his greeting by praising the Creator for giving David a son with discernment.', {
  11: 'The king of Tyre interprets Solomon’s appointment as a gift to the people. Royal authority expresses God’s care for those governed.',
})

scene(3, '2Chr.5.8', 'The spreading wings will cover the ark and its carrying poles when the priests bring it inside.', {
  12: 'The second figure mirrors the first. Their inner wings touch while the outer wings reach the opposite walls of the chamber.',
})

scene(4, '2Chr.4.6', 'The priests use the sea for washing while the smaller basins serve the offerings.', {
  15: 'The “sea” is the great water basin in the temple court. Twelve sculpted oxen support its weight.',
})

scene(4, '2Chr.5.7', 'The ark’s destination identifies the inner chamber that this translation calls the oracle.', {
  20: 'The oracle here is the innermost sanctuary. Golden lamps give light before its entrance as part of the prescribed service.',
})

scene(5, '2Chr.3.13', 'The earlier measurements describe two figures spanning the full width of the chamber with their wings.', {
  7: 'Bringing the ark into its place completes the purpose of the inner room. The covenant now occupies the temple’s center.',
  8: 'The wings shelter even the poles used to carry the ark. Signs of Israel’s journeys remain in its settled sanctuary.',
})

scene(5, '2Chr.5.14', 'The cloud eventually prevents the priests from continuing their ministry. The narrator identifies it with the Lord’s glory.', {
  13: 'Many voices and instruments unite in one declaration of lasting mercy. The cloud fills the house as their praise rises.',
})

scene(6, '2Chr.6.10', 'Solomon sees both his accession and the finished temple as fulfillment of God’s promise to David.', {
  9: 'God accepts David’s intention while assigning construction to his son. The building will take the work of two generations.',
})

scene(6, '2Chr.6.16', 'The promise of a continuing royal line includes a call for David’s children to follow God’s law.', {
  17: 'Solomon asks for the word already spoken to become established in events. His prayer concerns the future of David’s house.',
})

scene(6, '2Chr.6.18', 'Even the heavens cannot contain God. Solomon distinguishes the place where Israel prays from the one who hears.', {
  21: 'The petition widens from the king to every worshipper. Prayer rises from a particular place while mercy comes from heaven.',
})

scene(6, '2Chr.6.25', 'Solomon completes this conditional sentence by asking for forgiveness and a return to the land.', {
  24: 'Defeat introduces a case the prayer must address. Turning back, confessing and praying give the people a way home.',
})

scene(7, '2Chr.6.42', 'Solomon ends his dedication prayer by asking God to remember the mercies shown to David.', {
  1: 'Fire consumes the offerings as soon as Solomon finishes speaking. The narrative presents the filled sanctuary as an answer to prayer.',
})

scene(7, '2Chr.6.21', 'Solomon asked God to hear petitions offered at the temple. The nighttime reply answers that request explicitly.', {
  12: 'God names the building a house of sacrifice. Divine choice gives the finished structure its purpose in the life of Israel.',
})

scene(7, '2Chr.7.22', 'The imagined reply recalls the God who brought Israel from Egypt and the people’s turn to other gods.', {
  21: 'Passersby will ask how so splendid a sanctuary could fall. Its very prominence would make abandonment a public warning.',
})

scene(8, '2Chr.8.8', 'The next line identifies the descendants required to supply tribute for Solomon’s undertakings.', {
  6: 'The list expands from individual fortresses to cities supporting chariots and cavalry. Solomon’s building program reaches far beyond Jerusalem.',
  7: 'The names introduce the question of who supplied labor. The account separates descendants of earlier inhabitants from Israelites.',
  9: 'Israelites also serve the king, here as soldiers and officers. The distinction concerns the kind of service each group performs.',
})

scene(8, '2Chr.8.15', 'The faithful service of priests and Levites figures in the account of what it took to complete the temple.', {
  16: 'Foundation and completion frame the whole undertaking. Solomon’s work included arranging the resources needed at each stage.',
})

scene(9, '2Chr.9.1', 'The queen brought difficult questions to test the reputation she had heard about Solomon.', {
  2: 'The queen’s test concerns clarity as well as knowledge. Solomon can explain every matter she puts before him.',
})

scene(9, '2Chr.9.18', 'Two lions flank the royal seat itself above the six steps.', {
  19: 'A pair of lions on each step marks the whole ascent. The visitor encounters royal splendor before reaching the king.',
})

scene(9, '2Chr.1.12', 'God promised Solomon wealth and honor in addition to the wisdom he requested.', {
  22: 'The narrator’s sweeping comparison recalls the promise at Gabaon. The surrounding inventories show what exceptional wealth looked like at court.',
  24: 'Annual gifts turn international interest in Solomon’s wisdom into a regular flow of goods, from clothing to draft animals.',
  26: 'The boundaries describe authority over other kings. Local rulers remain in view even within the wide reach of Solomon’s power.',
})

scene(9, '2Chr.10.16', 'The assembly will soon question its share in David’s house, ending the unity recalled in Solomon’s obituary.', {
  30: '“All Israel” matters as much as the forty years. The next king will inherit a throne whose reach is about to shrink.',
})

scene(10, '2Chr.10.4', 'The returning exile joins a public request for lighter service under Solomon’s successor.', {
  2: 'Solomon’s death changes what is possible for Jeroboam. The man who fled to Egypt now comes back into national debate.',
})

scene(10, '2Chr.10.7', 'Solomon’s experienced advisers see considerate treatment as the way to secure lasting service.', {
  5: 'The delay gives Roboam three days to seek advice. His eventual harshness cannot be explained by lack of time to think.',
  8: 'Roboam abandons the elders’ advice before asking his companions. The second consultation begins with one option already set aside.',
})

scene(10, '2Chr.10.14', 'The king repeats the younger men’s threat to make an already heavy burden worse.', {
  12: 'The people return exactly when ordered. They still recognize the king’s authority while waiting to hear how he will use it.',
  13: 'The narrator judges the tone before quoting the words. Rough speech itself rejects the elders’ recommendation of kindness.',
})

scene(10, '2Chr.10.16', 'The withdrawing tribes renounce their share in David’s house and leave the gathering.', {
  17: 'The surviving territory is defined by residence in Judah’s towns. The promise of a united coronation at Sichem has collapsed.',
})

scene(11, '1Sam.22.1', 'David once found shelter with his family in a cave at Odollam.', {
  7: 'Odollam, also called Adullam, once sheltered a fugitive David. His grandson now includes the town among the defenses of Judah.',
})

scene(11, '2Chr.14.10', 'The valley near Maresa will become a battlefield during the reign of Asa.', {
  8: 'Maresa stands between Geth and Ziph in the list. The next generation will have reason to value defenses in that district.',
})

scene(11, '2Chr.32.9', 'The Assyrian king later sends messengers to Jerusalem while his own army besieges Lachis.', {
  9: 'Lachis, often spelled Lachish, belongs to a chain of fortified towns. Holding it could occupy an army threatening the capital.',
})

scene(11, '2Chr.12.4', 'The approaching Egyptian army captures fortified towns before reaching Jerusalem. The building program will face a severe test.', {
  10: '“Well fenced” means fortified. The final three towns close a survey explicitly restricted to Judah and Benjamin after the division.',
})

scene(11, '2Chr.11.22', 'Roboam will choose Abia, a son of Maacha, for leadership among the brothers.', {
  19: 'Jehus, Somorias and Zoom appear before Abia in the family record. The order of names leaves the succession unsettled.',
})

scene(12, '2Chr.11.11', 'The walls and provisions prepared by Roboam show what the invaders had to overcome before reaching Jerusalem.', {
  4: 'Even the strongest towns fall to Sesac. The earlier inventory of fortifications makes the danger to Jerusalem particularly clear.',
})

scene(12, '2Chr.12.7', 'The Lord recognizes the leaders’ humility and grants limited relief to the city.', {
  6: 'Princes and king answer together. Acknowledging the justice of the Lord means accepting the prophet’s account of why they face invasion.',
  8: 'The survivors will learn through service to a foreign king. Deliverance from destruction still leaves them to experience political dependence.',
})

scene(13, '2Chr.10.4', 'The northern petitioners described burdens under Solomon. Abia now tells the same division from the viewpoint of David’s house.', {
  6: 'Abia calls Jeroboam a servant of Solomon. His account of the split emphasizes disloyalty to the family granted the kingdom.',
})

scene(13, '2Chr.13.14', 'Encirclement forces Judah’s soldiers to turn their king’s profession of trust into an urgent cry for help.', {
  13: 'While Abia speaks directly to his opponents, Jeroboam quietly moves troops behind him. The reader sees the danger before Judah does.',
  18: 'The narrator explains the reversal by Judah’s trust in the Lord. Both sides could claim the same ancestral God.',
})

scene(15, '2Chr.15.15', 'The account shifts from the public sound of the oath to the willingness with which the people seek God.', {
  14: 'Trumpets and voices make the covenant audible to the whole assembly. The participants express joy even as they accept solemn obligations.',
})

scene(16, '2Chr.15.15', 'The earlier covenant records the wholehearted search for God against which Asa’s later decisions can be measured.', {
  11: '“First and last” invites attention to the whole reign. The notice about royal records stands between two troubling late episodes.',
})

scene(17, '2Chr.17.9', 'The traveling teachers carry a shared text, the book of the Lord’s law.', {
  8: 'Nine Levites and two priests join the royal officials already named. Teaching in Judah draws together several kinds of authority.',
})

scene(17, '2Chr.17.19', 'The palace roster counts troops available to the king separately from those stationed throughout Judah.', {
  13: 'Activity in Judah’s towns accompanies military strength in Jerusalem. The account now moves from building projects to the people serving the king.',
  15: 'Johanan stands second in the list of commanders. The large number attached to his name counts the men under his authority.',
  18: 'Jozabad’s contingent closes the count with an emphasis on readiness. The list concerns forces the king can call into action.',
})

scene(18, '2Chr.18.5', 'Four hundred prophets recommend the campaign. The size of that agreement fails to settle Josaphat’s question.', {
  4: 'Josaphat has already promised his troops to Achab. Only now does he ask what the Lord says about the campaign.',
  6: 'The request for another prophet raises a question about the source of the unanimous advice just given.',
  7: 'Achab explains his dislike of Micheas by the news he brings. Josaphat challenges that way of evaluating a prophet.',
  8: 'A royal officer must fetch the one voice the king would prefer to exclude. The inquiry continues despite Achab’s objection.',
  9: 'Robes and thrones make the audience unmistakable. Any prophet who disagrees must do so before two kings in public.',
})

scene(18, '2Chr.18.27', 'Micheas states an observable test for his message. The king’s safe return would prove him wrong.', {
  24: 'Sedecias asked where the Spirit went. Micheas answers by describing where his challenger will go when events expose the truth.',
  26: 'A prison ration lasts until the king comes home safely. The order assumes the very outcome the prophet disputes.',
})

scene(18, '2Chr.18.31', 'The narrator describes divine help for Josaphat and then shows how the pursuers decide to withdraw.', {
  32: 'Recognition saves the king of Judah. The cavalry has orders concerning a particular king and realizes it has surrounded the wrong man.',
  34: 'Achab remains upright in the chariot until evening. Sunset settles the dispute about whether he will return in peace.',
})

scene(19, '2Chr.18.27', 'Micheas challenged the king of Israel to return safely. The king who actually comes home in peace is Josaphat.', {
  1: 'Josaphat reaches Jerusalem alive, yet a prophet is waiting to question his alliance. Safe arrival does not settle its wisdom.',
})

scene(19, '2Chr.19.6', 'The king tells appointed judges that their decisions belong to the Lord’s judgment.', {
  5: '“Fenced cities” means fortified towns. Residents throughout Judah now have appointed judges closer to home than the royal court.',
  9: 'The judges at Jerusalem receive a charge about inward loyalty. A whole heart matters when one family brings accusations against another.',
})

scene(20, '2Chr.6.24', 'Solomon’s dedication prayer had anticipated the people turning toward this sanctuary when threatened by enemies.', {
  8: 'The prayer moves from Abraham’s descendants receiving land to their building a sanctuary. The building gives their descendants a place to appeal.',
})

scene(20, '2Chr.20.11', 'The king accuses the approaching peoples of trying to dispossess those who once spared them.', {
  10: 'Josaphat recalls restraint during the exodus. Israel once turned aside from the territories of the peoples now advancing toward Judah.',
})

scene(20, '2Chr.20.9', 'The people promised to stand before the temple in distress. They return to the same place to give thanks.', {
  28: 'Strings and trumpets accompany the return into the house of the Lord. The destination identifies whom the returning people thank.',
})

scene(20, '2Chr.19.2', 'Jehu had already questioned Josaphat’s choice of royal allies after an earlier joint campaign.', {
  37: 'Eliezer connects the wrecked ships with Josaphat’s alliance. A question once raised about warfare now reaches the king’s commercial plans.',
})

scene(21, '2Chr.21.4', 'Joram secured power by killing his brothers. The formal account of his reign opens in the shadow of those deaths.', {
  5: 'The standard notice gives Joram’s age and eight years on the throne. His treatment of the family has already framed that brief reign.',
})

scene(22, '2Chr.23.1', 'Joiada begins organizing support for the concealed heir in the seventh year.', {
  12: 'Two histories run together for six years. Athalia rules in public while a surviving child of the royal line grows up in hiding.',
})

scene(23, '2Chr.22.11', 'The priest’s household preserved Joas when other royal children were killed.', {
  3: 'The child once carried into hiding now stands at the center of a public covenant. Joiada appeals to God’s promise to David.',
})

scene(23, '2Chr.23.10', 'Armed guards surround the child while the priest prepares to present him.', {
  6: 'The extraordinary gathering leaves normal restrictions on sanctuary access intact. Those outside still have a duty to keep watch.',
  9: 'Weapons David dedicated to God now protect his descendant. The stored gifts give visible support to Joiada’s claim about the dynasty.',
})

scene(23, '2Chr.23.13', 'Athalia sees a coronation and calls it treason. The crowd understands the event as a rightful succession.', {
  12: 'Athalia hears the acclamation before she sees its cause. The sound of public support draws her into the gathering.',
})

scene(23, '2Chr.23.14', 'Joiada specifically forbids an execution inside the sacred precinct.', {
  15: 'The horse gate places Athalia’s death at the palace. The change of location preserves the boundary the priest insisted upon.',
})

scene(24, '2Chr.22.12', 'Six years of concealment explain how Joas comes to the throne at such an early age.', {
  1: 'Joas begins a forty-year reign at seven. His youth helps explain the importance of the priest who protected him.',
})

scene(24, '2Chr.24.10', 'Leaders and ordinary worshippers fill the collection chest together.', {
  8: 'Placing the chest outside the temple gate lets contributors bring money without entering areas reserved for sacred service.',
  9: 'The proclamation presents repair money as an obligation inherited from Moses. A present need recalls the community’s beginnings in the wilderness.',
})

scene(24, '2Chr.24.13', 'The completed repairs show what public contributions purchased through the work of skilled hands.', {
  12: 'King and priest entrust funds to supervisors who hire stonecutters and metalworkers. Each craft addresses a different weakness in the building.',
})

scene(24, '2Chr.24.22', 'The narrator recalls how much the king owed to the father of the man he has killed.', {
  21: 'Joas orders the death of Joiada’s son in the court of the very temple that once sheltered the king.',
})

scene(25, '2Chr.25.2', 'The verdict on Amasias distinguishes outwardly good acts from wholehearted devotion.', {
  1: 'The new king comes to office at twenty-five after his father’s violent end. His mother Joadan shares the capital’s place of origin.',
})

scene(25, '2Chr.25.10', 'Amasias has just dismissed the force he hired from Ephraim.', {
  11: 'Courage here means going ahead with fewer troops. Amasias leads his own people into the Salt Valley after sending their allies home.',
})

scene(25, '2Chr.25.24', 'The victor removes treasures and hostages to Samaria, making the cost of the breach in Jerusalem’s wall concrete.', {
  23: 'Two men named Joas enter the sentence. Israel’s king captures the son of Judah’s earlier king and breaches Jerusalem’s defenses.',
  25: 'The defeated Amasias outlives his captor by fifteen years. The fathers’ names distinguish the two royal houses despite a shared name.',
})

scene(26, '2Chr.26.1', 'The people choose Ozias to succeed his father. The account twice draws attention to his youth.', {
  3: 'The reign of Ozias, also called Uzziah, begins at sixteen and spans fifty-two years. Several generations will know the same king.',
})

scene(26, '2Chr.26.14', 'The list of equipment shows the practical responsibilities behind the high numbers in the military register.', {
  12: 'The first total counts family chiefs. The army is organized through households as well as through officials at court.',
  13: 'The much larger second total counts those serving under the chiefs. The phrase “fit for war” explains who enters this register.',
})

scene(27, '2Chr.26.21', 'Joatham had already managed the royal household and judged the people during his father’s illness.', {
  1: 'The formal reign begins at twenty-five. Joatham brings experience from the years when his father lived apart from the court.',
})

scene(27, '2Chr.27.1', 'The same figures at the chapter’s opening frame a compact account of one king’s work.', {
  8: 'The repeated age and length of reign mark the account’s close. Sixteen years of building and warfare fit between these notices.',
})

scene(28, '2Chr.28.1', 'The opening verdict names David as the standard by which the writer assesses the new king.', {
  2: 'Baalim is a plural form of Baal. Achaz gives the worship he adopts a lasting place by having images cast.',
})

scene(28, '2Chr.28.15', 'Clothing taken as plunder becomes clothing for the captives, who receive food and help returning home.', {
  14: 'The soldiers leave both captives and spoils before witnesses. Giving up their claim makes it possible for others to provide care.',
})

scene(29, '2Chr.29.15', 'The named Levites gather their relatives and prepare themselves before beginning to cleanse the sanctuary.', {
  13: 'Two men represent each family. Including descendants of Asaph brings a family associated with temple music into the work of purification.',
  14: 'The houses of Heman and Idithun complete the roster. Those who will serve in worship first help make worship possible again.',
})

scene(29, '2Chr.29.21', 'The king’s gathering has a stated purpose, to offer sacrifices on behalf of the kingdom, the sanctuary and Judah.', {
  20: 'Ezechias is Hezekiah. His early start follows the report that the sacred vessels are ready, and city officials accompany him.',
})

scene(29, '2Chr.29.23', 'The king and assembly place their hands on the goats before the priests offer them for sin.', {
  22: 'The repeated handling of blood at the altar distinguishes three groups of animals. The account reserves a separate action for the goats.',
  24: '“Expiation” concerns the removal of guilt. Twice the narrator emphasizes that the king includes all Israel in these offerings.',
})

scene(29, '2Chr.29.27', 'The start of the burnt offering gives the signal for voices, trumpets and other instruments to sound together.', {
  26: 'The musicians take separate positions and responsibilities. The Levites hold instruments associated with David, while the priests carry trumpets.',
  28: 'The whole assembly worships while particular people sing and sound trumpets. The length of the offering determines how long they continue.',
  29: 'Once the offering ends, the king bows with everyone else. The man directing the ceremony joins his people in adoration.',
})

scene(29, '2Chr.29.31', 'The king invited those gathered to bring their own offerings after the common rites.', {
  32: 'The totals count animals brought by the people themselves. These burnt offerings are distinct from the smaller groups supplied earlier.',
})

scene(31, '2Chr.31.10', 'The high priest explains that the offerings have fed those serving at the temple and still left a surplus.', {
  8: 'The heaps make months of contributions visible at once. The king and princes bless both the giver of abundance and the contributors.',
  9: 'Ezechias asks the people responsible for the offerings to explain the accumulation. A large store alone cannot tell him who has eaten.',
})

scene(32, '2Chr.32.15', 'The Assyrian argument asks Jerusalem to judge its God by the failures of other nations’ gods.', {
  16: 'The word “servants” appears on both sides. The Assyrian king’s representatives attack the Lord and the king who serves him.',
})

scene(32, '2Chr.32.21', 'The narrator describes an angel’s intervention as the answer to the king and prophet’s prayer.', {
  20: 'Ezechias and Isaias are Hezekiah and Isaiah. King and prophet address heaven together after the Assyrians treat Israel’s God as a human invention.',
  22: 'Rescue answers the Assyrian boast directly. The very people said to be beyond the power of their God leave Sennacherib’s grasp.',
})

scene(32, '2Chr.32.25', 'The narrator faults the king for responding to benefits with pride instead of gratitude.', {
  26: 'King and city humble themselves together. The qualification “in the days of Ezechias” leaves open what later generations may face.',
  29: 'Livestock helps explain the need for additional settlements. The narrator credits God with the resources behind the king’s building program.',
})

scene(32, '2Chr.32.33', 'The turnout at the royal funeral shows how widely the king’s service was remembered.', {
  32: 'The closing notice includes acts of kindness among matters worthy of royal record. Readers are directed beyond the military achievements.',
})

scene(33, '2Chr.32.33', 'The whole community honored Ezechias at his burial. His young successor will reverse some of his best known reforms.', {
  1: 'Manasses begins at twelve and rules fifty-five years. The unusually long reign gives his decisions influence across several generations.',
})

scene(33, '2Chr.33.7', 'The writer repeats God’s promise about his name when describing the image placed inside the temple.', {
  4: 'Building rival altars inside the Lord’s house challenges the very purpose of the site. The quotation explains why its location matters.',
  8: 'The promise concerning land comes with a condition. Remaining there depends on attention to the commandments handed down through Moses.',
})

scene(33, '2Chr.33.23', 'Amon copies his father’s early choices yet fails to follow his later example of humility.', {
  21: 'Two years on the throne follow his father’s fifty-five. The short reign leaves little time for a comparable change of direction.',
  24: 'The danger comes from inside the household. The king dies where he might most reasonably have expected his own servants’ protection.',
})

scene(34, '2Chr.33.25', 'The people put Josias on the throne after punishing the men who murdered his father.', {
  1: 'An eight-year-old inherits a kingdom shaken by violence at court. His thirty-one years will greatly outlast his father’s brief reign.',
})

scene(34, '2Chr.34.10', 'The gathered money goes directly to supervisors responsible for repairing weak parts of the temple.', {
  9: 'Contributions from Ephraim and Manasses reach the high priest alongside those from Judah. The repair draws support beyond the southern kingdom.',
})

scene(34, '2Chr.34.14', 'The search through temple funds has brought an unexpected discovery to the attention of the high priest.', {
  15: 'Helcias identifies the book before handing it to Saphan. Responsibility for carrying the discovery to court passes from priest to scribe.',
  16: 'The scribe arrives carrying the book but begins by reporting on the work assigned to him. The discovery can wait another sentence.',
  18: 'Saphan describes the find simply as a book. Reading it aloud lets the king discover the force of its words himself.',
})

scene(34, '2Chr.34.21', 'Josias asks for an inquiry on behalf of the surviving community as well as himself.', {
  20: 'The king calls together five men, including the priest who found the book and the scribe who read it to him.',
})

scene(34, '2Chr.34.27', 'The prophetess reports that God has heard the king who listened with humility when the book was read.', {
  23: 'Olda, also called Huldah, addresses the king as the man who sent them. She speaks with authority from the God of Israel.',
  26: 'The message shifts from judgment on the city to the king’s personal response. Hearing the book begins a different sequence for him.',
})

scene(34, '2Chr.34.31', 'Josias commits himself publicly to keep the words he has just read to the people.', {
  29: 'A personal assurance from the prophetess gives way to public action. The king calls the elders who represent the affected communities.',
  30: 'The king who first listened to a scribe now reads aloud himself. The same words reach listeners of every rank.',
  32: 'To adjure means to bind by solemn appeal. The king asks Jerusalem and Benjamin to share the commitment he has made.',
})

scene(35, '2Chr.35.15', 'Singers and gatekeepers also depend on fellow Levites to prepare food while they remain at their posts.', {
  14: 'Priests are occupied at the altar until night. The Levites make their own preparations last so others can complete their duties.',
})

scene(35, '2Chr.34.8', 'The temple repair that led to the discovery of the law also began in the eighteenth year.', {
  17: '“Phase” here means Passover. The gathering continues with seven days of unleavened bread, extending the observance beyond the first meal.',
  19: 'The date connects the Passover to the year of the temple repairs. Words heard in the recovered book become common practice.',
})

scene(35, '2Chr.18.33', 'Another wounded king asked to leave his chariot battle after being struck by an arrow.', {
  23: 'Josias now orders the withdrawal he refused when warned by the Egyptian king. The wound makes the change come too late.',
})

scene(35, '2Chr.35.27', 'The next line completes the reference to the fuller account preserved in the records of the kings.', {
  26: 'The law discovered during the repairs becomes the measure of Josias’s faithful acts in the final assessment of his reign.',
})

scene(36, '2Chr.36.3', 'The king of Egypt ends the brief reign and imposes a heavy payment on the land.', {
  2: 'Joachaz receives the throne from his own people at twenty-three. Three months later another power will decide who rules Jerusalem.',
})

scene(36, '2Chr.36.10', 'Babylon has already removed one king and installed his uncle as ruler of Judah.', {
  11: 'Sedecias is Zedekiah. His eleven years begin under Babylonian authority and will end with the destruction of the city he governs.',
})

scene(36, '2Chr.7.21', 'At the dedication, passersby were imagined asking how disaster could overtake this land and temple.', {
  19: 'The fire reaches the house Solomon built, and the city loses its wall. Sacred and civic protections fall together.',
})
