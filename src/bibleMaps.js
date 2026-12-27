// Each entry is anchored to an actual reading. The keys identify books or
// chapters in which to offer the comparison. Pins can span centuries.
const groups=[
  ['Ps.22 1Sam.16 John.10 Ezek.34','Who will tend the flock?',[
    ['Bethlehem','1Sam.16.11','While Samuel meets the sons of Jesse, the youngest, David, is still tending sheep. The psalm itself does not identify a particular valley.'],
    ['Babylon','Ezek.34.11','In the setting of exile, the prophet pictures God gathering the scattered sheep. The city represents the region of exile.'],
    ['Jerusalem','John.10.11','John’s image of the Good Shepherd follows the account of the healing of the blind man in Jerusalem.']]],
  ['Num Deut Josh','The Jordan crossing',[
    ['Plains of Moab','Deut.1.5','Moses explains the law east of the Jordan. Numbers 22:1 puts the camp opposite Jericho.'],
    ['Mount Nebo','Deut.34.1','At the end of the book Moses looks over the land from the heights. The pin is a traditional identification.'],
    ['Jericho','Josh.3.17','Under Joshua the people cross opposite Jericho. Notice how the town links the two narratives.']]],
  ['Tob Jdt 2Kgs 2Chr Ezra Neh Bar Jer Ezek Dan Jonah Nah','Two empires and the experience of exile',[
    ['Nineveh','Tob.1.11','Tobit sets his family in the Assyrian city called Ninive in the Douay text.'],
    ['Babylon','2Kgs.25.11','A later empire deported people from Jerusalem to Babylonia. The pin marks the capital, not every place of exile.'],
    ['Jerusalem','Ezra.1.3','Cyrus of Persia permits a return to rebuild the Temple. These three passages belong to distinct settings.']]],
  ['Wis Sir','Wisdom across languages',[
    ['Jerusalem','Sir.50.29','The closing lines identify the teacher with Jerusalem. Consult the book introduction for the history of the Hebrew original.'],
    ['Alexandria','Wis.3.1','A likely setting for the Greek Book of Wisdom. The pin marks a possible place of composition. The book itself speaks in the voice of a sage.']]],
  ['1Macc 2Macc','The Temple and the coast',[
    ['Jamnia','2Macc.12.40','The name of this town is attached to objects discovered on fallen soldiers. The place of the battle is a separate question.'],
    ['Jerusalem','2Macc.12.43','Judas sends the collection here for a sacrifice. Compare the rededication of the Temple in 1 Maccabees 4.']]],
  ['Luke.1 Luke.2 Matt.1 Matt.2','The beginnings of the Gospel',[
    ['Nazareth','Luke.1.26','Luke sends the angel Gabriel to a town in Galilee.'],
    ['Judean hill country','Luke.1.39','Mary visits Elizabeth. Luke identifies the region, leaving the town unnamed.'],
    ['Bethlehem','Luke.2.4','Joseph travels to the town of David and brings Mary with him.'],
    ['Jerusalem','Luke.2.22','The parents bring the child to the Temple. Here Simeon and Anna recognize him.']]],
  ['John.11 John.12 Luke.10','A village near Jerusalem',[
    ['Bethany','John.11.18','This is the home of Martha, Mary and Lazarus. John emphasizes its proximity to Jerusalem.'],
    ['Jerusalem','John.12.12','Pilgrims gathered for the feast hear that Jesus is coming to the city.']]],
  ['Matt.16','Two places named Caesarea',[
    ['Caesarea Philippi','Matt.16.13','Matthew locates Peter’s confession in this inland district near the headwaters of the Jordan.'],
    ['Caesarea','Acts.10.1','The coastal port on the Mediterranean is where Cornelius lives. The similar name can obscure the distance.']]],
  ['Matt Mark Luke John','The ministry of Jesus',[
    ['Nazareth','Luke.4.16','Jesus reads in the synagogue where he grew up.'],
    ['Sea of Galilee','Mark.1.16','The first call of Simon and Andrew takes place beside the lake.'],
    ['Capernaum','John.6.60','John locates the bread of life discourse in this lakeside town.'],
    ['Jerusalem','Luke.19.41','On approaching Jerusalem, Jesus looks at the city and weeps over it.']]],
  ['Acts.9 Acts.10 Acts.11 Acts.15 Gal','Who belongs at the table?',[
    ['Joppa','Acts.10.9','Peter prays on the roof as the messengers draw near to the town.'],
    ['Caesarea','Acts.10.28','Peter enters the household of the Roman officer Cornelius.'],
    ['Jerusalem','Acts.15.6','Apostles and elders meet to consider what is required of Gentile believers.'],
    ['Antioch','Gal.2.11','Paul recalls a dispute over shared meals. The exact chronological relationship with Acts 15 is debated.']]],
  ['Acts.27 Acts.28 Rom','Toward Rome',[
    ['Caesarea','Acts.25.11','Paul appeals to Caesar during a hearing before Festus.'],
    ['Malta','Acts.28.1','After shipwreck the survivors learn the island’s name.'],
    ['Puteoli','Acts.28.14','Here the travelers find believers who invite them to stay for a week.'],
    ['Rome','Acts.28.16','Luke’s account of the journey reaches Rome. Paul had already written to believers there.']]],
  ['Acts 1Cor 2Cor Eph Phil 1Tim 2Tim','Cities in Paul’s ministry',[
    ['Philippi','Acts.16.12','Paul and his companions reach a Roman colony in Macedonia.'],
    ['Corinth','Acts.18.1','In the provincial capital of Achaia Paul meets Aquila and Priscilla.'],
    ['Ephesus','Acts.19.1','Paul encounters disciples in this port city of Roman Asia.'],
    ['Rome','Acts.28.16','The closing scenes of Acts place Paul in the imperial capital.']]],
  ['Rev','Churches of Roman Asia',[
    ['Ephesus','Rev.2.1','The first address praises endurance and calls the community back to its first love.'],
    ['Smyrna','Rev.2.8','The second address encourages a community facing suffering.'],
    ['Thyatira','Rev.2.18','The fourth address commends works of love and service, then challenges what the community tolerates.']]]
]
const byKey=new Map(groups.flatMap(([keys,title,pins])=>keys.split(' ').map(key=>[key,{title,pins}])))
export function mapFor(v){
  const [book,chapter]=v.id.split('.')
  return byKey.get(book+'.'+chapter)||byKey.get(book)
}
export const bookMaps=groups
