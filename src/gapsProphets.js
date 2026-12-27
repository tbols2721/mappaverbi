// The narratives often repeat the same calling formula. Each note follows the
// particular exchange or symbolic action that the formula introduces.
const guides = {}
function book(code, title, number) {
  return (chapter, verses) => {
    const id = n => code + '.' + chapter + '.' + n
    const label = 'Douay–Rheims · ' + title + ', chapter ' + chapter
    const url = 'https://drbo.org/chapter/' + number + String(chapter).padStart(3, '0') + '.htm'
    for (const [verse, [text, companion, why]] of Object.entries(verses)) {
      const ref = typeof companion === 'number' ? id(companion) : companion
      guides[id(verse)] = [text, ref, why, label, url]
    }
  }
}
export default guides

const jer = book('Jer', 'Jeremias (Jeremiah)', 28)
const ezek = book('Ezek', 'Ezechiel (Ezekiel)', 31)

jer(2, {
  1:['The first person belongs to Jeremiah. The voice will change in the next line when the prophet has to speak as a husband recalling a bride’s love.', 'Jer.1.9', 'The touch on Jeremiah’s mouth prepares him to speak words another has given him.']
})
jer(6, {
  5:['The attackers borrow their own command from a few hours earlier. Nightfall, which seemed about to delay the assault, now offers a chance to press on.', 4, 'The lengthening shadows interrupted a plan to attack at midday.']
})
jer(8, {
  3:['After imagining graves emptied, the prophet turns to survivors scattered in exile. Their despair measures how thoroughly the ordinary hopes of life have been overturned.', 2, 'Even the dead have lost the protection of burial in their own land.']
})
jer(13, {
  2:['A girdle is a band worn close around the waist. Jeremiah has to feel that closeness on his own body before he can explain it to Judah.', 11, 'God names the intended closeness between himself and the two houses of Israel and Judah.'],
  5:['The garment goes from the warmth of a human body to a crack in a rock. The long interval before its retrieval is part of the sign.', 7, 'When Jeremiah digs the band out, its condition shows what the separation has cost.'],
  8:['Only after Jeremiah has handled the ruined linen does the explanation arrive. He now knows by touch what the coming judgment means for Jerusalem’s pride.', 9, 'The same decay that ruined the cloth will overtake the city’s pride.']
})
jer(16, {
  3:['Sons, daughters, mothers and fathers all enter the sentence before the fate awaiting them is named. The list explains the cost of Jeremiah’s own calling.', 2, 'Jeremiah’s instruction to remain unmarried concerns the families of this particular place.']
})
jer(17, {
  20:['Anyone entering Jerusalem can hear the warning, from a king to a porter. The gate is also where a breach of the coming command would be visible.', 21, 'The next order concerns the loads people carry through these very gates on the sabbath.']
})
jer(18, {
  5:['The timing matters. Jeremiah has watched the potter begin a second vessel before God asks him to see Israel in the same lump of clay.', 4, 'The collapse of one shape leaves enough clay in the artisan’s hands to make another.']
})
jer(23, {
  37:['The questioner has to give up a glib label and ask for the actual answer the prophet received. That leaves the claim open to examination.', 36, 'The disputed expression “burden of the Lord” has become a way to distort what God said.']
})
jer(24, {
  3:['Jeremiah can already tell excellent fruit from spoiled fruit. The surprise will be which group of people God places in the better basket.', 5, 'The good figs stand for captives already carried away to Babylon.']
})
jer(25, {
  24:['From islands beyond the sea the list moves inland to desert rulers. Even distance from a settled capital offers no exemption from the cup.', 15, 'The command to take a cup of wrath to the nations explains the long roll of kings.']
})
jer(26, {
  12:['Jeremiah accepts the witnesses’ account of what he said. His defense turns on who authorized him to say it in the temple.', 11, 'The priests and prophets want the very words heard by the crowd to count as evidence for a death sentence.'],
  21:['Urias, or Uriah, fled to Egypt because the king wanted him dead. His story shows how much danger the same message brought Jeremiah.', 24, 'Jeremiah has a protector in Ahicam who keeps him out of the crowd’s hands.']
})
jer(27, {
  14:['The competing prophets agree about the question before the king. Their opposite answers concern whether Judah can survive by refusing Babylon’s rule.', 12, 'Jeremiah makes the unwelcome image of a yoke part of his appeal to keep the people alive.']
})
jer(29, {
  30:['A priest has just read Jeremiah a letter challenging his advice to the exiles. The answer now comes for the whole displaced community to hear.', 31, 'God directs the reply to all the captives and names the writer whose authority is in question.']
})
jer(32, {
  5:['Sedecias, or Zedekiah, is still quoting the words that angered him. A king who has confined the prophet hears about his own coming captivity.', 3, 'The opening question identifies the king as Jeremiah’s jailer and introduces the disputed prophecy.'],
  15:['A deed sealed away in a jar assumes that someone will one day have reason to open it. The purchase turns hope into a legal record.', 14, 'Jeremiah specifies how Baruch is to preserve the two copies through a long interval.'],
  19:['God’s plans exceed human understanding, yet human plans lie open to God. The prayer looks beyond intentions to the fruit each decision bears.', 25, 'Jeremiah admits his own difficulty understanding the command to buy land during a siege.'],
  26:['The order to buy a field has left Jeremiah with a question. God begins his reply by returning the prophet’s own opening words to him.', 17, 'At the start of his prayer Jeremiah already acknowledged that nothing was too difficult for the Creator.']
})
jer(33, {
  14:['Shepherds have just counted their flocks in places once deserted. The promise behind that ordinary scene embraces both halves of a divided people.', 15, 'A new shoot from David’s line gives the promise a ruler charged with doing justice.'],
  19:['A second message supplies a way to test the promises about royal and priestly service. The reader need only wait for nightfall and sunrise.', 20, 'God asks what it would take to overturn the regular succession of day and night.']
})
jer(34, {
  6:['“All these words” includes both the prospect of capture and the promise of mourning fit for a king. Jeremiah delivers both in the threatened capital.', 5, 'The promised funeral honors place Zedekiah among earlier kings despite the loss of his city.'],
  10:['The repeated reference to male and female servants leaves no ambiguity about whom the agreement covers. Its first effect is an actual release from slavery.', 11, 'The same owners then force the people they released back into bondage.'],
  12:['The owners have reversed the release they promised. God answers by taking them back to a time when their own ancestors needed release.', 13, 'The earlier covenant began with God bringing Israel out of slavery in Egypt.'],
  20:['Those who reclaimed power over other people now fall into hostile hands. Denial of burial extends the loss of control even beyond death.', 18, 'Passing between the pieces of a calf marked the solemn agreement these leaders broke.']
})
jer(35, {
  10:['The Rechabites can point to their homes as evidence of obedience. Living in tents puts an ancestor’s instruction into practice every night.', 14, 'God contrasts their lasting attention to one ancestor’s words with Judah’s resistance to repeated appeals.']
})
jer(36, {
  8:['Baruch has two jobs. The hand that recorded Jeremiah’s dictation now holds the scroll while his voice carries the words into the temple.', 5, 'Jeremiah explains why he cannot deliver the message in person.'],
  11:['Micheas hears the reading in a room associated with his father, Gamarias. Their family connection will carry news from the temple to the palace.', 12, 'The son finds his father sitting with the officials in the royal secretary’s chamber.'],
  15:['The officials have already heard a report. Asking Baruch to sit down and read gives them a chance to hear the entire message for themselves.', 13, 'Micheas had first told the officials what he remembered of the public reading.'],
  25:['Three officials risk speaking up as the scroll burns. The king who has heard the reading refuses to listen even to his own advisers.', 23, 'The account of the fire shows a page-by-page destruction that the officials had time to protest.'],
  28:['“Another volume” means a fresh scroll. The king has destroyed one physical copy while leaving the prophet and scribe able to make a second.', 32, 'Baruch records the earlier words again and adds further material.']
})
jer(37, {
  5:['The king asked Jeremiah to pray just before news of Egyptian help lifted the siege. The answer tests how much confidence to place in that relief.', 7, 'The Chaldeans will return to the city they have temporarily left.'],
  16:['In private the king asks for a word from the man his officials imprisoned. Jeremiah’s short “There is” leaves a pause before the unwelcome answer.', 18, 'Jeremiah asks what became of the prophets who promised the king safety.']
})
jer(41, {
  14:['The captives become the agents of their own return. The moment Johanan appears, their change of direction reveals what kept them with Ishmael.', 13, 'The sight of Johanan and his commanders brings the captives immediate joy.']
})
jer(42, {
  3:['The question about a road is quite literal. The survivors need to decide where to live, and the answer may require staying where they are.', 10, 'The first promise of rebuilding depends on remaining in the land.'],
  8:['After ten days of waiting, Jeremiah gathers the whole group again. No officer can claim a private answer different from what the least person heard.', 1, 'The description of those who first requested prayer matches the audience summoned for the reply.'],
  22:['The three dangers follow the refugees in the warning to the very place chosen for safety. The prospect of hunger is especially pointed.', 14, 'The travelers had imagined Egypt as a country free from both war alarms and hunger.']
})
jer(43, {
  4:['The narrator names officers and people together because they had all promised obedience. Their refusal begins with rejecting the possibility of staying home.', 'Jer.42.6', 'Before hearing the answer, the group pledged to follow it whether pleasing or painful.']
})
jer(44, {
  12:['“Least even to the greatest” recalls those who asked Jeremiah for direction. The entire audience of the earlier promise now hears the consequences of refusal.', 'Jer.42.8', 'Jeremiah had assembled the same ranks of people to hear the reply to their request.'],
  13:['“Visit” here means call to account. The repeated list of sword, famine and pestilence brings the fall of Jerusalem into the refugees’ new surroundings.', 'Jer.32.24', 'Jeremiah named these three dangers while the siege works stood outside Jerusalem.']
})
jer(45, {
  2:['The God of Israel addresses a single scribe by name. Baruch, who has recorded messages for others, now hears his own lament repeated back to him.', 3, 'The words quoted next disclose the exhaustion of the person who wrote the scroll.']
})
jer(49, {
  33:['Asor, or Hazor, was described as a place where people could live without gates. Its new inhabitants turn that picture of security into one of abandonment.', 31, 'An isolated settlement once needed neither locked gates nor bars to feel safe.']
})
jer(50, {
  10:['Chaldea is the land of the Babylonians. The empire accustomed to taking spoils becomes the prey on which other armies feed.', 11, 'The next line recalls Babylon’s delight in plundering God’s inheritance.'],
  22:['The order to attack gives way to a fragment of sound. The reader hears the crash before the next line identifies what has broken.', 23, 'Babylon, the hammer that struck other lands, has itself been shattered.']
})
jer(51, {
  63:['Saraias must read the scroll before sinking it. Once its words have been heard, the weight of a stone makes their meaning visible.', 64, 'The final spoken line identifies the sinking scroll with the fall of Babylon.']
})
jer(52, {
  14:['After the destruction of the buildings comes a blow to the city as a whole. Breaking the surrounding wall leaves even surviving homes exposed.', 13, 'Fire has already reached the temple, the palace and private houses.'],
  17:['The “sea of brass” was a great metal basin. Objects made to stand in the temple leave Jerusalem as broken pieces of valuable metal.', '1Kgs.7.23', 'The account of its construction gives the dimensions of the basin before it was broken up.'],
  26:['“Them” gathers priests, military officers and civilians into one group of prisoners. Reblatha, or Riblah, has already served as a place of royal judgment.', 9, 'The captured king of Judah was brought before the Babylonian king at this same place.']
})

ezek(1, {
  12:['A creature with a face toward each side need never turn its back on the direction of travel. The spirit sets all four moving together.', 10, 'The four different faces prepare the reader for this extraordinary freedom of movement.'],
  19:['Even a wheel can leave the ground in this vision. Watch how closely its motion follows the living creature when ordinary rolling becomes impossible.', 20, 'The next line locates the spirit of life in the wheels themselves.']
})
ezek(7, {
  1:['Ezekiel reports hearing a voice before the land itself becomes the audience. The repeated announcement of an end will reach even its farthest corners.', 2, 'The four quarters of the land bring every region within range of the warning.']
})
ezek(10, {
  18:['The glory pauses above the cherubim after leaving the threshold. The movement away from the temple takes place in stages the prophet can follow.', 19, 'The next pause comes at the eastern entrance as the wheels and wings move together.']
})
ezek(11, {
  14:['A sudden death has made Ezekiel fear that Israel will have no survivors. The answer turns his attention to people already dismissed by Jerusalem’s residents.', 16, 'God promises to be a sanctuary for people scattered far from the temple.']
})
ezek(12, {
  17:['The last message left a few survivors to tell the story. This one asks Ezekiel to let his audience see the fear in an ordinary meal.', 19, 'The prophet’s troubled eating anticipates the anxiety with which Jerusalem will eat its bread.'],
  21:['The subject changes from a deserted land to a saying commonly heard in it. God asks the prophet to listen closely to how people explain delay.', 22, 'The proverb treats the passage of time as evidence that a vision will fail.'],
  26:['A second objection needs its own reply. Someone can accept that a prophecy is true and still put it too far in the future to affect today.', 27, 'The audience now assigns Ezekiel’s visions to a distant generation.']
})
ezek(13, {
  1:['A prophet receives instructions to prophesy against other prophets. The conflict turns on where each speaker’s message begins.', 2, 'Ezekiel must confront people who draw a message from their own hearts and claim divine authority.'],
  23:['The end of false visions means release for the people subjected to them. The previous line explains how those predictions could keep someone trapped.', 22, 'The lies disheartened the just and encouraged wrongdoers to keep going.']
})
ezek(14, {
  2:['The elders have sat down without a recorded question. Before they speak, God asks Ezekiel whether their inward loyalties leave room for an answer.', 3, 'The first obstacle to receiving guidance lies in the petitioners’ own hearts.'],
  12:['The scene widens from elders in a room to a whole land facing famine. Could a few exceptionally just inhabitants rescue everyone in it?', 14, 'The first test case places Noah, Daniel and Job together in the threatened land.'],
  20:['Even the closest family bond cannot transfer the justice of Noah, Daniel or Job to another person. Naming sons and daughters makes the earlier test personal.', 'Ezek.18.17', 'The converse also holds. A child can live despite a father’s injustice.']
})
ezek(15, {
  6:['Jerusalem is the vine. The question that decides its fate here concerns the usefulness of its wood after burning, a grim change from asking about grapes.', 5, 'The argument compares the charred wood with the same wood before it went into the fire.']
})
ezek(16, {
  14:['The change from “thy beauty” to “my beauty” explains the coming dispute. Jerusalem’s fame rests on a splendor the city received as a gift.', 15, 'The next line describes Jerusalem beginning to trust the beauty itself.'],
  19:['Fine flour, oil and honey reappear as offerings before idols. The list lets readers recognize the very food that once sustained Jerusalem.', 13, 'The earlier meal belonged to the account of the city’s rise from abandonment to royal splendor.'],
  22:['The charge is a failure of memory. A city that has sacrificed children has forgotten how its own story began with the rescue of an abandoned infant.', 6, 'The repeated command to live interrupts the opening scene of a baby left in blood.'],
  23:['A double cry of grief interrupts the sentence. The account is moving from the first betrayals to what can now be seen in every street.', 24, 'The sentence resumes with public buildings that give the betrayal a permanent address.'],
  29:['The list of lovers now includes the Chaldeans. By naming foreign powers, the prophet makes the political meaning of Jerusalem’s restless search harder to miss.', 28, 'Turning to Assyria had already ended in the same dissatisfaction.'],
  33:['Follow the direction of payment in the metaphor. Jerusalem spends her own treasure to attract the partners on whom she has chosen to depend.', 34, 'The prophet repeats the reversal to make sure the listener sees who pays whom.'],
  35:['The harsh address is directed to a city personified throughout the chapter. “Therefore” marks the passage from the account of Jerusalem’s conduct to a verdict.', 36, 'The charges now name money, idols and the blood of children together.'],
  40:['The violence inflicted on the woman in the allegory depicts an assault on Jerusalem. The next line brings actual houses into the picture.', 41, 'The burning of the houses makes the destruction of a city visible behind the brutal imagery.'],
  48:['Calling Sodom a sister forces Jerusalem into a comparison it would rather avoid. Even Sodom comes out ahead in this judgment of the two cities.', 49, 'Pride, plentiful bread and neglected neighbors supply the terms on which Sodom is judged.']
})
ezek(17, {
  8:['The vine reached toward a second eagle for water it already had. Good soil and plentiful water make the change of allegiance difficult to explain as necessity.', 7, 'The vine sends even its roots in the direction of the newly arrived eagle.'],
  13:['The Babylonian king leaves a member of the royal family in place under oath. Removing the leading men limits what the remaining ruler can attempt.', 14, 'The agreement allows a reduced kingdom to continue so long as it keeps its word.'],
  23:['A small cutting now becomes a shelter large enough for every kind of bird. The size of the new tree can be measured by who finds room there.', 'Mark.4.32', 'In Jesus’ parable birds likewise find shade in the branches that grow from a small beginning.']
})
ezek(18, {
  3:['The proverb about a father’s grapes and a child’s aching teeth has made inherited guilt sound inevitable. God challenges its use as a rule for judgment.', 4, 'God claims both generations as his own and holds each answerable for its acts.'],
  5:['This unfinished “if” opens the first of three family portraits. Watch which actions count as justice when the prophet describes a person’s ordinary week.', 7, 'Returning a pledge, feeding the hungry and clothing a neighbor make the opening description concrete.'],
  16:['A pledge is property held as security for a debt. The grandson’s fairness to borrowers recalls his grandfather’s conduct across an intervening generation of violence.', 7, 'The first portrait joins the same three duties toward a debtor, a hungry person and someone without clothes.'],
  22:['The argument moves from freedom from a parent’s past to freedom from one’s own. Former crimes need not decide the fate of a person who turns back.', 21, 'The change described here includes both repentance and the practice of justice.'],
  32:['The final command is an invitation to live. Responsibility for one’s choices matters because a change of direction is still possible.', 23, 'The answer given at the close first appeared as a question about what God desires for a sinner.']
})
ezek(19, {
  6:['The second cub has learned exactly what the first one learned. The lament questions a royal education that turns a ruler’s own people into prey.', 3, 'The earlier cub also learned to hunt human beings before being caught.'],
  7:['The lion’s success looks different from within the towns he attacks. Widows and empty streets make the cost of a ruler’s roar visible.', 8, 'The violence finally brings the surrounding nations together to spread a net for the lion.'],
  9:['The test of captivity is silence. A roar that once emptied cities can no longer reach Israel’s mountains from a Babylonian prison.', 7, 'Before the capture, the whole land felt the destructive force of that voice.'],
  12:['The strongest branches are the ones that mattered for the royal line. Fire consumes the wood from which future rulers might have taken their scepters.', 11, 'The earlier description explicitly identifies the vine’s strong rods with the signs of royal authority.']
})
ezek(20, {
  19:['The children hear nearly the same verbs twice. They must decide whose statutes to walk in, those of their fathers or those of the Lord.', 18, 'The warning against copying the previous generation prepares for a different rule of life.'],
  36:['“Pleaded” carries the sense of arguing a case. Returning from exile will mean facing the same scrutiny that met an earlier generation in the wilderness.', 35, 'The new wilderness is described as a place of face-to-face encounter with God.'],
  45:['The turn from a promise to a burning forest is abrupt. Listen for the audience’s own complaint about having to interpret another parable.', 49, 'Ezekiel ends the chapter by repeating what his listeners say about his use of parables.']
})
ezek(21, {
  1:['The previous message named a southern forest. After a complaint about riddles, the renewed instruction gives the prophet a much more recognizable destination.', 2, 'The new order points directly toward Jerusalem, its sanctuaries and the land of Israel.'],
  8:['After showing the fear of people who hear approaching disaster, the prophecy turns to the weapon itself. The repeated name of the sword begins a new rhythm.', 9, 'Sharpening and polishing make the sword ready even before the attacker is named.'],
  18:['The sword now needs a road. An instruction to mark two routes turns a general threat into a choice between two cities.', 20, 'One route leads to Rabbath in Ammon, the other to fortified Jerusalem.']
})
ezek(22, {
  1:['The prophet who marked possible roads for an invading army must now judge the threatened city. The first name given to Jerusalem already makes a charge.', 2, 'God twice asks the prophet about judging the “city of blood.”'],
  17:['A metalworker’s furnace replaces the courtroom. The question becomes what remains of Israel when the metal is tested for silver.', 18, 'The list of metals ends with a verdict that the whole mixture is dross.'],
  23:['After the heat of the furnace comes the image of a land without cleansing rain. The next accusations will identify who has helped keep it polluted.', 25, 'The first group named is a circle of prophets enriched at the expense of their neighbors.']
})
ezek(23, {
  1:['The account begins like a family story about two sisters. The prophet soon supplies the names of two capitals so the audience can follow the allegory.', 4, 'The elder sister represents Samaria and the younger represents Jerusalem.']
})
ezek(24, {
  15:['The next message reaches into Ezekiel’s own marriage. The reader must wait three lines to learn who is meant by the one his eyes delight in.', 18, 'The prophet records the death of his wife between a morning address and the following morning’s obedience.']
})

ezek(27, {
  1:['The word Ezekiel receives is a funeral song for a trading city. Listen for how a list of cargo and crews becomes an account of loss.', 26, 'A ship driven into deep water finally breaks apart at sea, giving the lament its central image.']
})
ezek(28, {
  1:['The audience narrows from the great port to the man who rules it. The city’s earlier boast about beauty grows into a claim to divinity.', 'Ezek.27.3', 'The trading city had already described its own beauty as perfect.'],
  11:['The sentence of death has just been pronounced. Now a lament gives the audience a chance to imagine the splendor the king of Tyre will lose.', 12, 'The opening praise of wisdom and beauty makes the coming fall especially steep.'],
  19:['The final verdict on the king repeats the ending of the song about his city. Ruler and port share a fate witnessed by other nations.', 'Ezek.27.36', 'The earlier lament ended with the same words in the hearing of the merchants.'],
  20:['A fresh address turns the prophet away from Tyre. The loss of one proud ruler leads into a question about where God’s own glory will appear.', 22, 'The answer names Sidon as the place where the nations will see God act.']
})
ezek(30, {
  1:['Before naming the armies involved, the prophet receives a cry to put in the mouths of mourners. They are to grieve over an approaching day.', 3, 'A clouded day of the Lord brings more than one nation into the warning.'],
  7:['The repeated word “midst” places each ruined city in a wider landscape of ruin. A journey to the next city offers little hope of shelter.', 6, 'The powers that might have supported Egypt are themselves falling.'],
  19:['The survey of Egyptian cities ends with one verdict for the whole country. Recognition of the Lord follows the failure of one stronghold after another.', 18, 'Darkness at Taphnis gives the collapse of Egyptian power a specific location.'],
  26:['The earlier line about dispersal returns almost word for word. The addition at the end tells what the scattered people will finally recognize.', 23, 'The first announcement of scattering ended before the statement about knowing the Lord.']
})
ezek(32, {
  26:['Mosoch and Thubal are also called Meshech and Tubal. Their warriors still form a circle around their leader, but the circle now consists of graves.', 31, 'Pharaoh surveys the company awaiting him and finds grim comfort in how many armies share his fate.']
})
ezek(33, {
  1:['After a long series of messages about foreign powers, Ezekiel must address his own people again. He starts by asking them to imagine choosing a sentry.', 2, 'The community picks the person on whose vigilance the rest will depend.'],
  3:['The watchman sees what others cannot yet see. His trumpet turns a danger visible to one person into a warning everyone can hear.', 4, 'Once the alarm sounds, responsibility shifts to each person who hears it.'],
  7:['The prophet’s first duty as watchman is listening. What a sentry learns by watching the horizon, Ezekiel receives from the mouth of God.', 6, 'The case of a watchman who stays silent explains the consequence of withholding a warning.'],
  9:['A prophet answers for giving a warning, while the person warned must decide whether to turn back. A refusal does not erase the value of speaking.', 11, 'God states the intended outcome of the warning, a change of direction that preserves life.'],
  23:['A survivor has brought news of Jerusalem’s fall and Ezekiel can speak again. His first reported message concerns people trying to claim the ruins.', 24, 'Those left in the land appeal to Abraham’s example as grounds for possession.']
})
ezek(34, {
  24:['The title “my servant” defines the promised prince’s place. David stands among the people and answers to the God who claims them as his flock.', 2, 'The chapter began by challenging shepherds who used the flock to feed themselves.'],
  30:['Recognition works in both directions. The people learn who is with them and recover their identity as the house of Israel.', 31, 'The closing line steps out of the shepherd image to name the flock as human beings.']
})
ezek(35, {
  1:['The new message addresses a mountain as though it could hear. By the end of the chapter the prophet has identified the people represented by Seir.', 15, 'Mount Seir and Idumea share a verdict for rejoicing over the loss of Israel’s land.']
})
ezek(36, {
  16:['The address to Israel’s land gives way to the story of the people who lost it. The promise of restoration was spoken before this account of their guilt.', 17, 'The account begins with conduct that polluted the land while Israel still lived there.'],
  19:['The parallel verbs “scattered” and “dispersed” describe exile as a deliberate judgment. The promise later in the chapter reverses both movements.', 24, 'God promises to gather the people from the same countries through which they were scattered.']
})
ezek(37, {
  15:['The vision of bodies restored to life gives way to an action with two sticks. The question now is whether a divided people can live together.', 17, 'The two pieces carrying separate names become one in the prophet’s hand.']
})
ezek(38, {
  1:['The promise of a reunited Israel now faces a fresh threat. Watch for the description of the land that attracts the invader Gog.', 8, 'The target is a people recently gathered from many countries and finally living in security.']
})
ezek(39, {
  19:['The invitation is addressed to scavengers. The language of a sacrificial meal turns the defeat of a powerful army into a feast for creatures of the field.', 17, 'The guest list names birds and wild animals gathering on the mountains of Israel.'],
  27:['Bringing the exiles home changes what other nations can see. The same people whose departure brought God’s name into question will display his holiness on their return.', 'Ezek.36.23', 'God had promised to restore the honor of his name before the eyes of the nations.']
})
ezek(40, {
  23:['“Over against” means directly opposite. A person entering from the north can look across the hundred cubits of open court toward the corresponding inner gate.', 19, 'The earlier measurement establishes the same interval between the lower gate and the inner court.'],
  31:['Carved palms recur on both gates of the southern approach. The count of steps tells the visitor when the ascent to the inner court begins.', 26, 'Seven steps led up to the outer gate. The inner gate adds an eighth.']
})
ezek(43, {
  5:['The spirit carries Ezekiel inside just as the glory fills the house. Earlier the prophet had watched that same glory move in the opposite direction.', 'Ezek.10.18', 'The vision of departure began with glory moving away from the temple threshold.'],
  27:['The eighth day marks a change in the altar’s use. After its consecration the priests can begin bringing the people’s burnt offerings and peace offerings.', 26, 'A full seven days are devoted to cleansing and consecrating the altar itself.']
})
ezek(45, {
  16:['The whole population contributes to the provision placed in the prince’s hands. The following list explains the public purpose for which he receives it.', 17, 'The prince must supply offerings on behalf of Israel throughout the calendar of worship.'],
  19:['The act of purification extends to the doorways. The priest applies blood at three locations, including the gate into the inner court.', 18, 'The day’s offering is for the cleansing of the sanctuary, which explains the attention to its entrances.'],
  22:['The prince provides the offering for himself as well as the people. His responsibility for communal worship includes acknowledgment of his own need for forgiveness.', 21, '“That day” refers to the opening of the Passover observance in the first month.']
})
ezek(47, {
  3:['The guide uses a line to measure distance and Ezekiel’s body to show depth. After the first thousand cubits the prophet barely wets his ankles.', 1, 'The stream Ezekiel enters has its source under the threshold of the temple.'],
  4:['The second stretch is exactly as long as the first. A familiar distance now has a surprising effect on how high the water reaches.', 3, 'The first measurement provides the ankle-deep starting point for the rise to the knees.'],
  5:['At the third crossing the water reaches Ezekiel’s waist. At the fourth, the guide can still measure distance but the prophet can no longer wade across.', 6, 'The guide now takes Ezekiel back to the bank and asks what he has seen.'],
  7:['Turning around changes what the prophet can see. While he was watching the water rise around his legs, a whole landscape had escaped his attention.', 12, 'The trees lining both banks will supply fruit each month and leaves for healing.'],
  9:['The repetition of “live” follows the water wherever it goes. A multitude of fish will make the healing of the sea visible from the shore.', 10, 'Fishing nets spread out to dry give the scene of abundance an everyday human detail.'],
  21:['The boundary survey has established the outside edges of the land. Dividing it among tribes now raises a question about families without an ancestral allotment.', 22, 'Resident foreigners raising children share in the inheritance of the tribes among whom they live.']
})
ezek(48, {
  2:['Aser is Asher. The second allotment turns Dan’s southern edge into a shared border and begins the pattern of adjoining strips across the country.', 1, 'Dan’s portion establishes the northern starting point and the east-to-sea direction.'],
  3:['Nephthali, or Naphtali, completes a northern group of three. Imagine tracing a line south from Dan through Asher to reach this third strip.', 34, 'Asher and Naphtali remain neighbors in the list of gates on the west side of the city.'],
  4:['The sea marks the western limit of the strip. Manasses, or Manasseh, receives the first of the two strips belonging to Joseph’s family.', 'Ezek.47.13', 'The instruction giving Joseph a double portion explains why two sons appear here.'],
  5:['Ephraim’s place immediately beside Manasseh lets the reader see Joseph’s double share on the map. Each son has standing alongside his father’s brothers.', 'Gen.48.5', 'Jacob receives both sons of Joseph as his own, naming Reuben and Simeon for comparison.'],
  6:['Ruben is Reuben, Jacob’s firstborn. Finding him sixth in the list shows that the order follows the geography of the vision.', 'Gen.49.3', 'Jacob begins his address to his sons by naming Reuben as his firstborn.'],
  7:['Judah receives the seventh and last tribal strip north of the sacred district. Its southern edge will mark a change in the use of the land.', 8, 'The next strip is set aside around the sanctuary instead of being assigned to another tribe.'],
  9:['“Firstfruits” here means a reserved piece of land. The measurements narrow attention from the entire central district to the rectangle set apart for the sanctuary.', 15, 'A separate part of the same district is reserved for ordinary city life and its outskirts.'],
  10:['Read the figures as two pairs of opposite sides. The longer edges face north and south, and the sanctuary stands in the middle of the priests’ allotment.', 13, 'The neighboring Levites receive a rectangle with matching dimensions.'],
  12:['“Firstfruits of the firstfruits” marks a special reservation within land already set apart. The boundary with the Levites distinguishes two groups serving the sanctuary.', 11, 'The priests descended from Zadok are identified by their fidelity during Israel’s wandering.'],
  22:['Judah to the north and Benjamin to the south mark the limits of the prince’s land. The city and sacred reservations interrupt his holding in the middle.', 21, 'The prince receives the remaining land on both the eastern and western sides of the central district.'],
  23:['The survey resumes its count of tribes after a long description of the sacred district. Benjamin stands immediately to its south, opposite Judah on the north.', 22, 'The preceding boundary description names both tribes that flank the central district.'],
  24:['Simeon now receives a strip from east to west adjoining Benjamin. This arrangement differs from the earlier account of settlements within Judah’s inheritance.', 'Josh.19.9', 'Joshua explains how the size of Judah’s territory once made room for Simeon within it.'],
  25:['Issachar lies in the middle of the five southern portions. The sequence on the ground will reappear in miniature among the city’s gates.', 33, 'Issachar again stands between Simeon and Zebulun in the list of southern gates.'],
  26:['Zabulon, or Zebulun, completes the sequence that began with Simeon. Only one tribal portion remains before the southern boundary receives a detailed description.', 27, 'Gad’s strip begins at Zebulun’s edge and ends the list of tribes.'],
  27:['Gad closes the survey as Dan opened it. At the country’s southern edge the text returns to the wording “side of the sea” for the west.', 28, 'With no further tribe to name, the next line traces the outer boundary by landmarks.'],
  31:['Levi receives a gate alongside Reuben and Judah. The list of entrances can include Levi because the city will count Joseph’s two sons under one name.', 32, 'The eastern gate bears Joseph’s name in place of separate gates for Ephraim and Manasseh.'],
  32:['Joseph, Benjamin and Dan share the east wall despite holding land in different parts of the country. The entrances bring distant families into one city.', 1, 'Dan’s territorial share lies at the far northern boundary of the land.'],
  33:['The three middle tribes of the southern allotments have adjoining gates. Simeon, Issachar and Zebulun appear in the same order as their strips of land.', 'Rev.21.13', 'The vision of the holy city in Revelation also gives each direction three entrances.'],
  34:['Gad from the far south joins two northern tribes on the western wall. Four equal sides now give a total of twelve named entrances.', 'Rev.21.12', 'Revelation likewise places the names of Israel’s twelve tribes on the gates of the city.']
})
