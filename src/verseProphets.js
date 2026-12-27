// References in the reader follow the Douay–Rheims. The external source
// label gives the NABRE passage when its numbering differs.
const source = (name, chapter, section = 'text and notes') => [
  'USCCB · '+name+' '+chapter+', '+section,
  'https://bible.usccb.org/bible/'+name.toLowerCase()+'/'+chapter
]

export default {
  'Isa.1.19':[
    'Isaiah gives his audience a choice through a play on the word “eat.” They can enjoy the produce of their land or, in the next verse, be devoured by the sword. The prophet has already explained what listening to God would look like in their courts.',
    'Isa.1.17','The test of a willing ear is whether the widow and the orphan can get justice.',...source('Isaiah',1)],
  'Isa.2.21':[
    'Earlier in the chapter people bowed before objects they had made. Now they abandon those objects and crouch in holes in the very earth that God is about to shake. The repetition of this scene from verse 19 gives their panic the force of a refrain.',
    'Rev.6.15','Revelation borrows Isaiah’s hiding places and puts kings and slaves in them together.',...source('Isaiah',2)],
  'Isa.3.19':[
    'Each bracelet adds to an inventory of the wealth on display in Jerusalem. The reader has just heard a charge against the city’s leaders that gives these small, expensive objects a disturbing context.',
    'Isa.3.14','God asks the elders to account for the goods of the poor found in their houses.',...source('Isaiah',3,'notes on verses 14–23')],
  'Isa.3.22':[
    'Some Hebrew names for these accessories occur so rarely that translators disagree about the objects. Compare the crisping pins here with the purses in the NABRE. What comes through in either reading is the sheer number of possessions about to disappear.',
    'Isa.3.24','The list gives way to stark exchanges of fine clothing for the signs of captivity and mourning.',...source('Isaiah',3,'note on verses 18–23')],
  'Isa.7.10':[
    '“Again” gives King Achaz another opportunity to trust God while Jerusalem faces attack from Damascus and the northern kingdom of Israel. The invitation to ask for a sign comes from God himself. That makes the king’s pious-sounding refusal in verse 12 worth examining.',
    '2Kgs.16.7','The king’s appeal to Assyria shows where he actually looks for rescue.',...source('Isaiah',7)],
  'Isa.8.2':[
    'Urias and Zacharias can testify that Isaiah wrote the message before the events it describes. When Damascus and Samaria lose their wealth, the people will have more than the prophet’s own memory to go on.',
    'Jer.32.10','Jeremiah also has witnesses observe the making of a written record whose significance will emerge later.',...source('Isaiah',8)],
  'Isa.8.5':[
    'The new message changes the image from a child’s name to two streams of water. The quiet flow at Siloe belongs to Jerusalem. The flood that follows represents the Assyrian power that can overwhelm Judah as well as her enemies.',
    'Isa.8.7','Isaiah supplies the key to the image by naming the Assyrian king as the force behind the rising river.',...source('Isaiah',8)],
  'Isa.10.21':[
    'The Hebrew promise that a remnant will return echoes the name of Isaiah’s son, Shear-jashub. The Douay–Rheims brings out the inward sense of that return with “converted.” The survivors change whom they trust.',
    'Isa.7.3','The child who bears this name accompanies Isaiah to meet a king facing the choice of whom to trust.',...source('Isaiah',7,'note on verse 3')],
  'Isa.19.23':[
    'Egypt and Assyria were great powers whose armies threatened the lands between them. Isaiah imagines a road open in both directions. Where the Douay–Rheims speaks of Egyptians serving Assyria, the NABRE pictures the two peoples worshiping together.',
    'Isa.19.25','The blessing that follows gives Egypt and Assyria a place alongside Israel in God’s care.',...source('Isaiah',19)],
  'Isa.36.22':[
    'The three officials who went out to negotiate return with torn clothes. They have obeyed their king’s order to give the Assyrian commander no answer. Their clothing tells Ezechias how grave the threat is before they repeat a word of it.',
    'Isa.37.1','The king responds with the same gesture of distress and goes to the temple.',...source('Isaiah',36)],
  'Isa.37.33':[
    'Isaiah rules out the stages of an assault one by one, from shooting an arrow to building earthworks against the wall. The promise concerns Jerusalem specifically, a vital distinction for readers who know how much of Judah has already fallen.',
    'Isa.36.1','The narrative opened with Sennacherib taking the fortified towns of Judah.',...source('Isaiah',37)],
  'Isa.38.2':[
    'The king who could send a delegation to Isaiah now turns toward the wall and prays for himself. The scene narrows from a threat to the whole city to one man facing his death.',
    'Isa.37.14','When Jerusalem was in danger, Ezechias took the threatening letter into the temple and spread it before God.',...source('Isaiah',38)],
  'Isa.38.7':[
    'The sign is offered to confirm a promise the king has already heard. The movement of a shadow, a way of marking time, becomes the visible pledge that Ezechias will receive more years of life.',
    '2Kgs.20.9','The parallel account lets us hear Isaiah ask the king which direction the shadow should move.',...source('Isaiah',38)],
  'Isa.39.3':[
    'Isaiah asks two questions. Ezechias names the distant country but leaves the envoys’ message unreported. The conversation will turn from what the visitors said to what the king allowed them to see.',
    'Isa.39.6','Babylon, introduced here as a distant visitor, becomes the destination of the treasures on display.',...source('Isaiah',39)],
  'Isa.45.5':[
    'The person God equips here is Cyrus, king of Persia. To gird someone is to prepare him for action. Isaiah presents even a ruler who does not know Israel’s God as an instrument of his care for the exiles.',
    'Ezra.1.1','Ezra credits the Lord with moving Cyrus to issue the proclamation that opens a way home.',...source('Isaiah',45)],
  'Isa.65.21':[
    'The promise pairs each task with the chance to enjoy its result. A family will sleep in the house it built and stay long enough to harvest its vines. For a people who knew displacement, this is a very concrete picture of a renewed creation.',
    'Deut.28.30','Isaiah reverses the old warning that someone else could occupy the builder’s house and gather the planter’s grapes.',...source('Isaiah',65)],

  'Hos.8.11':[
    'Ephraim stands for the northern kingdom of Israel. Hosea repeats the word “altars” to expose a bitter irony. The more places the people provide for sacrifice, the more occasions they create for disloyalty to God.',
    'Hos.6.6','Hosea names mercy and knowledge of God as the qualities missing from the people’s offerings.',...source('Hosea',8)],
  'Hos.13.4':[
    'After describing people making gods out of silver, Hosea recalls a rescue no object of their making could have accomplished. The claim to Israel’s exclusive loyalty begins with the memory of freedom from Egypt.',
    'Exod.20.2','The commandments at Sinai also begin by identifying the speaker as the one who brought Israel out of slavery.',...source('Hosea',13)],
  'Amos.7.5':[
    'Fire has replaced locusts in the second vision, but Amos pleads again for Jacob, his name here for Israel. He offers the people’s very weakness as a reason for mercy. The prophet who exposes their injustice also intercedes for them.',
    'Amos.7.2','Compare the first plea for forgiveness with the urgent request here for the destruction to stop.',...source('Amos',7)],

  'Hag.2.3':[
    'In 520 BC, under the Persian king Darius I, Haggai addresses the governor, the high priest and the people rebuilding the Jerusalem temple. The priest called Jesus here is Joshua son of Jehozadak. The whole community will be asked how the new work compares with the old sanctuary.',
    'Ezra.5.2','Ezra calls the same priest Josue and names him alongside Zorobabel when construction resumes.',...source('Haggai',2,'verse 2')],

  'Zech.1.9':[
    'Zechariah needs help to understand the riders among the myrtles. “My lord” is a courteous address to the angel who interprets the vision. Watch for that guide as the prophet asks questions through the rest of the night.',
    'Dan.8.16','Daniel’s vision also includes a messenger charged with making its meaning clear.',...source('Zechariah',1,'note on verse 9')],
  'Zech.2.2':[
    'For people rebuilding Jerusalem after exile, a surveyor’s line promises a city with definite boundaries. The vision will surprise them with a population too large for walls and a promise that God himself will guard the city.',
    'Zech.2.5','The image of a wall of fire answers the question of how an open city can be safe.',...source('Zechariah',2,'verses 5–9')],
  'Zech.5.10':[
    'The angel has already identified the figure sealed in the basket as Wickedness. Zechariah now wants to know where the winged bearers will take it. Their destination is Sennaar, the biblical name for the land of Babylon, far from the community returning to Judah.',
    'Gen.11.2','The builders of Babel also settle on a plain in Sennaar, a name the readers of Genesis would recognize.',...source('Zechariah',5)],
  'Zech.7.4':[
    'In 518 BC a delegation asks whether to keep mourning the destruction of the temple now that rebuilding is under way. This short line introduces God’s reply. He turns a question about the calendar into a question about whom the people were serving when they fasted.',
    'Isa.58.6','Isaiah likewise tests a community’s fast by asking what it does for those under oppression.',...source('Zechariah',7)],
  'Zech.8.20':[
    'The earlier question about fasting came from one delegation. Now the prophet sees people from many cities inviting their neighbors to travel with them. The next two verses reveal Jerusalem as their common destination.',
    'Mic.4.2','Micah also imagines nations urging one another to go up to Jerusalem to learn the Lord’s ways.',...source('Zechariah',8)]
}
