// Genealogies and rosters follow the Douay–Rheims divisions throughout.
const guides={}
export default guides
function lines(c,ref,why,notes){
  const key=n=>'1Chr.'+c+'.'+n
  for(const [n,text] of Object.entries(notes)){
    guides[key(n)]=[text,typeof ref==='number'?key(ref):ref,why,'Douay–Rheims · 1 Chronicles '+c,'https://drbo.org/chapter/13'+String(c).padStart(3,'0')+'.htm']
  }
}
lines(1,'Gen.5.12','Genesis gives ages and births where Chronicles leaves only a sequence of names.',{
 2:'Cainan, Malaleel and Jared represent three generations in the line of Seth. Read down the generations here, not across a row of brothers.',
 3:'The list reaches Lamech, father of Noah. Even Henoc’s extraordinary departure in Genesis receives no separate story here.'
})
lines(1,'Gen.10.32','Genesis explains why this family table includes whole peoples as well as ancestors.',{
 5:'The list changes direction. These seven are parallel branches from Japheth, the last son named in the preceding verse.',
 8:'Cham, often called Ham, links Egypt and Canaan within the same family. Israel’s neighbors enter the story before Israel itself.',
 9:'The list briefly follows Regma one generation further. The last two names are grandchildren of Chus through Regma.',
 11:'The names under Mesraim, associated with Egypt, describe related peoples. The sentence continues with further groups in the next verse.',
 13:'Sidon names both the firstborn in this family and a coastal city. The family tree doubles as a map.',
 14:'The Jebusites will reappear when David takes Jerusalem. Here they have a place in the wider family of Chanaan.',
 15:'The Hevites and two other groups still belong under Chanaan. A new verse number does not begin a new generation.',
 16:'The Hamathite closes the branch of Chanaan. The next verse returns to another of Noah’s sons, Sem.'
})
lines(1,19,'Heber’s two sons explain why the register follows Jectan and then returns to Phaleg.',{
 20:'The list pauses the route to Abraham to preserve a collateral line. These four begin the children of Jectan.',
 21:'Adoram, Usal and Decla are brothers in Jectan’s list. The verb naming their father stands in the preceding verse.',
 22:'Saba also occurs in the list under Chus. The heading under Jectan is what places this name in the present family.',
 23:'Ophir, Hevila and Jobab complete thirteen names. The closing statement tells us how far back the group begins.',
 25:'Heber returns as the line narrows. Phaleg, the brother of Jectan, now leads toward Abraham through Ragau.',
 26:'The names lead to Thare, Abraham’s father. The writer passes quickly over the generations between the nations and Israel’s ancestors.'
})
lines(1,'Gen.17.5','The change of name in Genesis connects the promise to Abraham with many nations.',{
 27:'Abram and Abraham identify one person. The writer marks a change of name without interrupting the family tree to retell the covenant.',
 28:'Isaac comes first despite Ismahel’s earlier birth. The order points ahead to the line of Israel while retaining both sons.',
 29:'Nabajoth now has the place of firstborn within Ismahel’s own family. Cedar and the following names stand beside him as brothers.',
 30:'Five more sons of Ismahel appear here. The names belong to the branch that began with Nabajoth, before the list returns to Isaac.',
 31:'Jetur, Naphis and Cedma bring Ismahel’s sons to twelve. Genesis also promises him a future as father of twelve princes.',
 33:'Five sons of Madian carry the line of Ketura one generation further. This puts Midian within Abraham’s extended family.',
 34:'Israel here is Jacob’s other name. He appears as Esau’s brother before his name comes to stand for the whole people.'
})
lines(1,'Gen.36.8','Genesis associates Esau with the hill country of Seir. Chronicles preserves both family and regional lists.',{
 35:'Five sons introduce the branches of Esau. Following the elder brother first lets the writer return to Israel in chapter 2.',
 37:'These four are grandchildren of Esau through Rahuel. The list has switched fathers since the previous group under Eliphaz.',
 39:'Thamna appears as a sister in the line of Seir. Her name also occurs in the earlier register under Eliphaz.',
 42:'The last two families under Seir share a verse. The register will now change from descent to the succession of kings.'
})
lines(1,43,'The introduction dates this list of Edomite kings relative to the rise of kingship in Israel.',{
 44:'Jobab succeeds Bale, yet his father is Zare. Taking a throne and inheriting it from one’s father are different claims.',
 47:'Semla’s home town identifies the new king. The formula reports who succeeded Adad without describing how he gained power.',
 49:'This Saul belongs to Edom’s list of kings. Balanan succeeds him long before the narrative reaches Saul of Benjamin.',
 52:'The repeated title marks three chiefs of Edom. The old translation uses “duke” for a local leader.',
 53:'Cenez, Theman and Mabsar appear side by side. The change from royal succession to chiefs removes the repeated notices of death.',
 54:'Magdiel and Hiram close Edom’s register. The writer has finished Esau’s branch and can turn to the sons of his brother Israel.'
})
lines(2,'Ruth.4.18','Ruth follows Phares through Hesron to David. Chronicles keeps several side branches in view.',{
 4:'Thamar’s twins bring Juda’s sons to five. The circumstances of their birth do not keep Phares out of David’s family tree.',
 5:'Hesron and Hamul divide the line of Phares. The writer will return to Hesron after recording the other twin’s family.',
 8:'Azarias gives one further generation through Ethan in Zara’s branch. The next line returns to the descendants of Phares.',
 12:'Booz, Obed and Isai link the story of Ruth to David’s father. The record in Ruth supplies the family story behind the three names.',
 14:'Nathanael and Raddai occupy fourth and fifth place among Isai’s sons. Counting the older sons makes David’s later position stand out.'
})
lines(2,9,'The branches of Caleb, Jerameel and Ram all begin with Hesron.',{
 19:'The death of Azuba introduces Ephrata as Caleb’s next wife. Her son Hur will connect the family to several towns.',
 22:'Jair’s twenty-three settlements in Galaad extend this account of Juda east of the Jordan through the marriage described in verse 21.',
 26:'Atara’s son Onam opens another line within Jerameel’s household. His children will receive a longer record than those of the firstborn.',
 27:'Ram here is Jerameel’s eldest son. His uncle also bears that name, so the title “firstborn” helps place this group.',
 28:'Two generations share this line. Onam has two sons, then the list follows Semei down to Nadab and Abisur.',
 29:'Naming Abihail identifies the mother of both sons of Abisur. The register then returns to their uncle Nadab.',
 30:'Saled’s childlessness explains why the next generation proceeds through his brother Apphaim.',
 32:'The writer returns to Semei’s brother Jada. Jether’s death without children leaves Jonathan to carry this branch forward.',
 33:'Jonathan’s two sons close the survey of Jerameel. A separate family history now returns to a difficulty within Nadab’s line.'
})
lines(2,31,'Follow Apphaim through Jesi to Sesan. The apparent end of this line becomes a story about a daughter and an Egyptian.',{
 34:'Sesan has daughters but no son. The surprising mention of an Egyptian servant prepares the reader for the way this family continues.',
 35:'The Egyptian servant becomes Sesan’s son-in-law. Through Sesan’s daughter their child Ethei belongs in the genealogy of Juda.',
 36:'Nathan and Zabad show the line continuing for two more generations through Ethei, the child of Sesan’s daughter.',
 37:'This Obed comes through Ophlal and Zabad. Obed the grandfather of David belongs to a different branch earlier in the chapter.',
 38:'Jehu stands between Obed and Azarias in this family of Juda. The shared name alone cannot identify him with the king of Israel.',
 39:'Helles connects Azarias to Elasa. The longer this list grows, the more striking its beginning with a household that had no son.',
 40:'Sisamoi and Sellum continue the single line of descent. Each new name becomes the parent in the next clause.',
 41:'Elisama closes the long descent through Sesan’s daughter. The next line starts over with Caleb, Jerameel’s brother.'
})
lines(2,42,'The return to Caleb introduces family names that are also attached to settlements.',{
 43:'Hebron stands here as the head of four family branches. Elsewhere the same name designates a major town of Juda.',
 44:'Two brothers from the preceding list now have descendants. Raham belongs to Samma’s line, while Sammai belongs to Recem’s.',
 45:'The chain from Sammai through Maon ends with Bethsur. A title like “father of” can associate a clan with a town.',
 46:'The household of Caleb includes children born to Epha, his concubine. Gezez occurs at two levels of this short register.',
 48:'Maacha introduces another maternal branch. Her status as a concubine does not exclude her sons from the recorded family.',
 51:'Salma’s tie to Bethlehem and Hariph’s to Bethgader identify families through their settlements. Bethlehem will also be David’s home.'
})
lines(3,'Matt.1.8','Matthew selects names from the same royal line. Compare the generations he passes over with the full sequence here.',{
 10:'The family list doubles as a history of Judah’s throne. After Solomon, Roboam rules the southern kingdom when the north breaks away.',
 11:'Ochozias and Joas stand between Joram and the kings who follow. Matthew compresses this part of the royal line.',
 12:'Amasias and his son Azarias complete the generations needed to follow the succession to Joathan. Azarias also bears the name Ozias.',
 13:'The register moves from Achaz through Ezechias to Manasses. Father and son can share a throne in succession while following very different policies toward worship.',
 14:'Amon links Manasses with Josias. A change in religious policy under Josias will take place within the same dynasty.'
})
lines(3,'Ezra.3.2','Zorobabel appears in Ezra among those rebuilding worship after exile. Here the register follows his family beyond that return.',{
 20:'The final count of five groups the names in this verse. Other children of Zorobabel, including a daughter, appeared just before it.',
 23:'Naaria’s three sons belong to David’s family after the loss of the throne. The next generation continues through Elioenai.'
})
lines(4,'1Chr.2.19','Ephrata and Hur connect the settlement traditions of this chapter with the earlier account of Caleb.',{
 4:'The list traces Gedor and Hosa back through Hur. His mother Ephrata supplies a family link to the Bethlehem tradition.',
 5:'Two wives divide Assur’s descendants into separate groups. The association with Thecua gives the household a place on the map.',
 6:'The register names Naara’s four sons first although she was the second wife named. Halaa’s children follow separately.',
 16:'Jaleleel heads a new household of four. The similar names Ziph and Zipha occupy separate places in the list.',
 17:'The name Esra introduces a family of Juda here. Mered connects this list to the marriages and settlements of the next verse.',
 20:'The line moves from Simon’s group to the sons of Jesi. Two short households complete this part before the descendants of Sela appear.'
})
lines(4,'Josh.19.1','Joshua places Simeon’s inheritance within Juda’s territory. This explains why their family and town lists stand together.',{
 25:'The repeated “his son” marks successive generations in Simeon’s branch. The last name, Masma, becomes the starting point of the next line.',
 26:'Three generations lead from Masma to Semei. The next verse uses the size of Semei’s household to compare growth within the tribe.',
 28:'Bersabee heads a list of southern towns. The account shifts from who belonged to Simeon to where these families lived.',
 29:'Bala, Asom and Tholad extend Simeon’s settlement list. Compare the town names in Joshua, allowing for differences in spelling.',
 32:'The number five belongs to this second group of towns. The previous list closed with a reference to David’s reign.',
 35:'Joel and Jehu belong to the leaders named in this section. The extra generations distinguish this Jehu through his ancestor Asiel.',
 36:'These seven men stand beside Joel and Jehu as leaders of households. Their shared role becomes clear in verse 38.',
 37:'Ziza’s ancestry reaches back five generations. He completes the list of men whose growing households need pasture.',
 39:'A search for grazing land turns the list of households into a migration story. Their flocks help explain the move toward Gador.'
})
lines(5,6,'The record of Ruben leads to a named leader carried away by the Assyrian king.',{
 3:'Ruben keeps the title of firstborn by birth even after losing its privileges. These four sons begin his tribal record.',
 5:'Micha, Reia and Baal extend Joel’s line. Baal here is the name of a man whose son will face deportation.'
})
lines(5,17,'The closing notice ties these records of Gad to royal counts in Judah and Israel.',{
 13:'Seven heads of related households broaden the record beyond the leaders of Basan. The next verse traces them back to a shared ancestor.',
 14:'The chain after Abihail moves backward through fathers. Reading it in reverse gives the descent of the families listed above.'
})
lines(6,10,'The notice about service in Solomon’s Temple identifies what the register of Aaron’s line preserves.',{
 6:'Ozi and Zaraias carry the list from Bocci toward Maraioth. The same three names return with slightly different spellings later in this chapter.',
 7:'This Amarias and Achitob precede Sadoc. The same pair of names returns further down the register after a notice about the Temple.',
 8:'Sadoc, also known as Zadok, stands between Achitob and Achimaas. The story of Solomon’s accession shows him acting as priest.',
 11:'The list resumes after the Temple notice. Distinguish this Amarias from the earlier man of that name by his father Azarias.',
 13:'Helcias and Azarias extend the priestly register toward the fall of Jerusalem. Their line will outlast the building in which the priests served.',
 14:'Saraias links Azarias to Josedec. The next verse will identify Josedec as the generation that experienced deportation.'
})
lines(6,16,'Three sons of Levi supply the main branches. The register repeatedly returns to these starting points.',{
 17:'Lobni and Semei are brothers at the head of Gerson’s two branches. Their names recur elsewhere, so keep their father in view.',
 21:'Jethrai closes the line that began with Lobni. Each “his son” advances a generation before the text turns to Caath.',
 24:'Saul here descends from Levi through Caath. The first king of Israel belongs to Benjamin and enters a different genealogy.',
 25:'The sons of Elcana open another group within Caath’s descendants. Several men in the surrounding generations share their father’s name.',
 29:'The writer begins Merari’s line with Moholi. Lobni and Semei here belong to successive generations, unlike the two brothers in Gerson’s house.',
 30:'Asaia ends this descent through Merari. The next part will follow the same three Levitical branches through their work as singers.'
})
lines(6,33,'The singer Hemam stands at the start of a genealogy that works backward from a Temple appointment.',{
 35:'The list moves through Suph toward Amasai. “Son of” now points to an earlier ancestor at each step.',
 36:'A second Elcana appears as the ancestry continues backward. Johel, Azarias and Sophonias place this Elcana earlier in the family.',
 37:'The ancestry of a worship leader passes through Core. Compare the survival of Core’s sons in Numbers 26 after the rebellion.',
 38:'The final steps through Caath and Levi place Hemam in one of three families of musicians. Israel is the ancestor shared with the other tribes.'
})
lines(6,39,'Asaph’s place to the right of the first singer introduces the ancestry of a second musical family.',{
 40:'Michael, Basaia and Melchia continue Asaph’s ancestry. The writer has stopped tracing Hemam even though the two stand together.',
 41:'Zara appears here between Athanai and Adaia in a Levite line. The same name occurred earlier among Juda’s descendants.',
 42:'Ethan in this chain is an ancestor of Asaph. Another Ethan will shortly appear as a fellow singer from Merari’s family.',
 43:'Gerson gives Asaph a distinct branch within Levi. Calling the singers brothers expresses kinship broader than sharing the same father.'
})
lines(6,44,'Ethan and his relatives stand to the left. Their ancestry completes the account of three groups of singers.',{
 45:'Hasabia, Amasai and Helcias lead backward from Ethan. The priestly register earlier in the chapter also included a Helcias.',
 46:'Amasai occurs again in the same chain, this time between Helcias and Boni. The two occurrences mark different generations.',
 47:'Merari connects Ethan’s family to Levi. The three groups have different ancestors and positions but share one service.'
})
lines(6,49,'Aaron’s descendants have particular responsibilities at the altar within the wider service of Levi.',{
 51:'Bocci, Ozi and Zarahia repeat the priestly line after the account of singers. This repetition helps distinguish the two duties.',
 52:'The shorter priestly list again passes through Amarias and Achitob. It will stop with Sadoc and Achimaas instead of continuing to exile.'
})
lines(6,'Josh.21.12','Joshua also distinguishes towns and their pasture grounds from the fields and villages assigned with Hebron.',{
 56:'Caleb retains the outlying farmland and villages. Giving Hebron to priests therefore does not transfer every part of its territory.',
 58:'Each town comes with adjacent land. Here “suburbs” means the open ground around a settlement that supports its households.',
 62:'Gerson’s families receive thirteen towns from four tribal territories. Their homes stretch across the north and into Basan east of the Jordan.',
 63:'The twelve towns assigned to Merari by lot lie among three tribes. Two of those tribes hold land across the Jordan.',
 64:'Israel as a whole supplies homes for Levi. A series of local grants takes the place of a single continuous tribal territory.',
 69:'The short phrase “in like manner” extends the grant of surrounding land to Gethremmon as well as Helon.',
 73:'Ramoth and Anem continue Issachar’s contribution. The heading in the previous verse still governs both settlements.',
 74:'The record changes from Issachar to Aser. Masal and Abdon continue the provision for Gerson’s families in a new territory.',
 76:'The description “in Galilee” distinguishes this Cedes from another town named earlier. Nephtali supplies the last northern group for Gerson.',
 78:'Jericho gives the reader a landmark on the opposite bank. The record now follows Merari’s allotment eastward into Ruben.',
 79:'Cademoth and Mephaath finish Ruben’s contribution. The surrounding land belongs with each town even across the Jordan.',
 80:'Ramoth in Galaad identifies this Ramoth as a town of Gad. The same name has already appeared in Issachar’s territory.',
 81:'Hesebon and Jazer close the list in Gad. The ending leaves the Levites distributed among the communities they serve.'
})
lines(7,6,'Three family branches structure this count of Benjamin’s fighting strength.',{
 8:'The nine sons of Bechor are counted as heads of their own families. The list distinguishes leaders from the much larger force attached to them.',
 9:'The total counts fighting men registered by family under Bechor. The named heads in the previous verse represent these larger groups.',
 10:'Balan stands between Jadihel and seven sons. One bears the name Benjamin, also the name of the tribe’s ancestor.',
 11:'The count returns to Jadihel’s whole branch after naming his grandsons. The number measures men available for war.'
})
lines(7,'Num.26.29','Numbers also places the families of Manasses in a tribal count. Compare Semida’s place within that larger branch.',{
 19:'The four sons of Semida close the register of Manasses. The next family belongs to Ephraim, Joseph’s other son.'
})
lines(7,27,'The ancestry of Josue, son of Nun, gives the later leader a place within the family of Ephraim.',{
 22:'The list pauses for a father’s grief. Ephraim’s relatives come to comfort him after men of Geth kill two members of the family.',
 26:'Laadan and Ammiud lead down to Elisama. Only the next line reveals that these names belong to the ancestry of Josue.'
})
lines(7,40,'Aser’s register closes with a count of fighters. The households named here form the groups behind that total.',{
 30:'Sara appears alongside four brothers. The list preserves a sister’s name even in a register that concludes by counting fighting men.',
 31:'Baria’s two sons open separate branches. Melchiel’s title connects his family with Barsaith.',
 32:'Heber’s daughter Suaa appears with her brothers, much as Sara did at the beginning of Aser’s register.',
 33:'Repeating Jephlat’s name after his three sons sets a boundary. The following list belongs to a different branch.',
 35:'The heading moves sideways to a brother’s household. Supha comes first because the record will continue through his children.',
 36:'The five sons of Supha extend Helem’s branch. More names follow before the register changes fathers.',
 39:'Olla’s three sons are the last family named individually before the writer gathers Aser’s fighting men into a single total.'
})
lines(8,1,'Benjamin receives a second register here. This one will eventually lead to Saul, the first king.',{
 4:'Abisue, Naaman and Ahoe continue the children of Bale. They stand a generation below the five sons of Benjamin.',
 5:'Gera, Sephuphan and Huram finish Bale’s group. Gera also appeared near its start, a repetition the text leaves unexplained.',
 9:'Hodes is the mother of this group born in Moab. Residence outside Israel’s territory has not removed them from Benjamin’s register.',
 10:'Three more names bring Hodes’s group to seven. Calling them heads of families points to households that grew from these sons.'
})
lines(8,28,'The register often saves the father’s name for the end of a group. Together these houses belong to the community at Jerusalem.',{
 14:'Ahio, Sesac and Jerimoth follow the notice about Aialon. Read forward to verse 16 for the family heading of Baria.',
 15:'Zabadia here belongs to Baria’s group. Another Zabadia appears two verses later under a different father.',
 17:'This Zabadia begins the group that closes with Elphaal’s name. Compare the earlier Zabadia among Baria’s descendants.',
 18:'Jobab ends Elphaal’s group of seven. The phrase naming their father reaches back to the previous verse.',
 19:'Jacim, Zechri and Zabdi begin a new family. Their father Semei will be identified after two more lines of names.',
 20:'These three stand in the middle of Semei’s group. Elial comes before the last three sons named in verse 21.',
 22:'Jespham begins the register of Sesac’s sons. Heber here belongs to a different house from the Heber in verse 17.',
 23:'Zechri occurs in Sesac’s family as well as Semei’s. The repeated name makes the closing family headings important.',
 24:'Hanania, Elam and Anathothia continue the sons of Sesac. There are two more names before the heading closes.',
 26:'These three begin Jeroham’s six sons. The register has moved away from Sesac’s family and is about to summarize the Jerusalem households.'
})
lines(8,33,'The sequence follows Saul through Jonathan even after the royal succession has passed to David.',{
 35:'Micha’s four sons extend Jonathan’s line through Meribbaal. The writer will follow the youngest name in this list, Ahaz.',
 37:'Four generations lead from Mosa to Asel. The next verse changes from a single chain to the names of six brothers.',
 38:'Asel’s six sons show how widely Saul’s family has branched since Jonathan. Chapter 9 repeats this group near the start of Saul’s story.',
 39:'Esec is Asel’s brother. The birth order of his sons draws attention to Ulam, whose archers conclude Benjamin’s record.'
})
lines(9,2,'The introduction distinguishes kinds of service and residence as the people settle again after exile.',{
 6:'Jehuel represents the branch of Zara among Juda’s returned households. The total includes the wider kin group.',
 8:'Several fathers and grandfathers identify returning Benjaminites. The next verse combines these families in a single count.',
 10:'Three priestly names begin a distinct list after the residents of Juda and Benjamin. The register now sorts people by service.'
})
lines(9,'1Chr.8.33','Repetition of Saul’s family tree links the tribal records to the account of his last battle.',{
 36:'Abdon’s place as firstborn begins a second account of the family at Gabaon. Ner is the name to follow toward Saul.',
 39:'Cis, son of Ner, is the father of Saul. Three of the sons listed here will fall with Saul on Mount Gelboe.',
 40:'Jonathan’s line reaches Micha through Meribbaal. The reader knows before the battle that losing the king will not erase his family.'
})
lines(10,'1Sam.31.5','The parallel account places the armor bearer beside Saul in his final moments on the battlefield.',{
 5:'The armor bearer sees that Saul has died and follows him in death. The account records the collapse of the royal defense without giving a command to imitate it.'
})
lines(11,'2Sam.5.9','The parallel account links the stronghold of Sion to the new royal residence.',{
 7:'The captured fortress now houses David. Its new name marks the change from a Jebusite stronghold to the seat of his rule.'
})
lines(11,10,'The narrator credits these warriors with helping David secure his kingdom alongside all Israel.',{
 28:'Thecua and Anathoth distinguish two warriors by their home towns. Ira’s father further separates him from another Ira later on.',
 39:'An Ammonite and Joab’s armor bearer stand together among David’s men. Origin and duty both help identify members of the force.',
 40:'The shared designation Jethrite links Ira with Gareb. It also distinguishes this Ira from the man of Thecua in verse 28.',
 43:'Hanan is identified by a parent and Josaphat by a group name. These warriors continue beyond the end of the parallel roster in 2 Samuel 23.'
})
lines(12,2,'These fighters came from Saul’s own tribe. Their ability with bow and sling made their support especially valuable to David.',{
 3:'Ahiezer leads the list with his brother Joas. Their connection with Gabaath places support for David close to Saul’s own base.',
 5:'These five appear among the early volunteers at Siceleg. Their decision to join David comes while Saul still holds power.',
 7:'The two sons of Jeroham from Gedor close this roster. The next group will come from Gad and meet David in the wilderness.'
})
lines(12,14,'The numbered list names commanders from Gad. The following summary tells how many men they could lead.',{
 10:'Masmana and Jeremias occupy the fourth and fifth places among the Gadites. The numbers track the order of the leaders.',
 11:'Ethi and Eliel come sixth and seventh. The line continues a roster of commanders rather than tracing a family descent.',
 12:'Johanan and Elzebad bring the count to nine. The ranks belong to the group that joined David at the wilderness stronghold.',
 13:'Machbani’s eleventh place closes the individual count. The next verse shifts to the size of the forces these commanders led.'
})
lines(12,23,'The gathering at Hebron gives military support to a public transfer of kingship from Saul’s house to David.',{
 25:'Simeon contributes 7,100 fighters. Its separate entry preserves a tribal identity even though its towns lay within Juda’s territory.',
 26:'Levi’s 4,600 stand beside the other tribal contingents. Aaron’s household receives a further notice immediately afterward.',
 36:'Aser’s 40,000 come ready for battle. Describing their readiness helps explain the weight of their support at Hebron.'
})
lines(13,'2Sam.6.12','News of blessing in the house of Obededom moves David to resume the journey.',{
 14:'Three months of blessing follow the frightening death on the road. The pause at Obededom’s house changes how David views the ark.'
})
lines(14,'2Sam.5.13','The parallel account also records the growth of David’s household in his new capital.',{
 3:'A larger household accompanies the growth of David’s power in Jerusalem. The report describes royal practice without giving an instruction about marriage.',
 6:'Noga, Napheg and Japhia belong to the children born after David settled in Jerusalem. Their birthplaces distinguish this group from the sons born at Hebron.'
})
lines(14,10,'David responds to the enemy deployment by asking whether he should march out.',{
 9:'The Philistines spread out in the valley of Raphaim. A challenge to David’s new position now takes the concrete form of an army near Jerusalem.'
})
lines(15,12,'David requires the heads of the Levite families to prepare themselves and their relatives for the ark’s journey.',{
 6:'Asaia represents Merari’s branch with 220 relatives. Carrying the ark involves an organized household as well as its leader.',
 7:'Joel brings 130 relatives from Gersom’s branch. They join the descendants of Levi’s other sons in preparing for the second journey.',
 9:'Hebron here names a family of Levites represented by Eliel and eighty relatives. The name also belongs to David’s former capital.',
 10:'Aminadab’s group of 112 closes the list of Levites. David will call its six leaders by name before instructing them.'
})
lines(15,'Num.7.9','The family charged with the holiest objects carried them on the shoulder. The rule explains the change from the earlier cart.',{
 14:'The priests and Levites consecrate themselves before handling the ark. David has traced the earlier failure to neglect of the prescribed order.',
 15:'Poles and shoulders replace the cart. The narrator explicitly measures the second attempt against the command given through Moses.',
 23:'Two men guard access to the ark. Their place among singers and priests shows how the procession provides for protection as well as praise.',
 25:'David, elders and commanders accompany the ark from Obededom’s house. Public leaders share in the celebration while Levites perform the carrying.'
})
lines(16,'Ps.104.2','The psalm preserves the invitation to tell the community what God has done.',{
 9:'The two commands belong together. Singing praise also teaches the next hearer the story behind that praise.'
})
lines(16,'Ps.104.14','The psalm recalls protection during the wanderings of the ancestors before Israel had a kingdom.',{
 21:'The small traveling households lack armies of their own. Even kings face correction when they threaten the people under God’s protection.'
})
lines(16,'Num.28.4','The law sets the daily offerings at the two ends of the day.',{
 40:'The priests at Gabaon keep up the morning and evening burnt offerings while other ministers serve before the ark in Jerusalem.'
})
lines(17,'Exod.6.7','David’s words recall the relationship promised to the people during their release from Egypt.',{
 22:'David answers a promise about his own dynasty by recalling the whole people. Israel’s belonging to God precedes the rise of his house.'
})
lines(21,'2Chr.3.1','The later Temple site connects the end of the plague with the worship of the next reign.',{
 27:'A command from the Lord ends the destruction. The sword going back into its sheath makes the end of the plague visible.',
 29:'The old altar remains at Gabaon. The narrator explains why David offers sacrifice at a threshing floor that will gain lasting importance.'
})
lines(23,13,'Aaron’s descendants have a distinct service. The other households help organize the wider work of Levi.',{
 12:'The four sons of Caath give the outline for the next families. The writer starts with Amram because his line includes Aaron and Moses.',
 16:'Subuel heads the family of Gersom, son of Moses. This Gersom belongs within Caath’s branch and should be distinguished from Levi’s son of similar name.',
 18:'The list returns to Isaar, another son of Caath. Salomith represents this branch alongside the descendants of Amram.',
 19:'Jeriau stands first among Hebron’s four sons. Their order identifies a family head before any service assignments are drawn.',
 20:'Micha and Jesia complete the four branches of Caath through Oziel. Their own descendants reappear in the next chapter.'
})
lines(23,'1Chr.24.28','The later distribution of duties returns to the descendants of Merari and the question of Eleazar’s heirs.',{
 21:'The register moves from Caath to Merari. It introduces two sons but follows Moholi’s family first, through Eleazar and Cis.',
 23:'Two relatives share the name Moholi. One is Musi’s brother and the other is a son of Musi in this list.'
})
lines(23,28,'The new duties include looking after courts, chambers and objects used in worship.',{
 26:'A permanent place of worship ends the need to carry a traveling sanctuary. The Levites remain responsible for other work there.'
})
lines(24,'Luke.1.5','Luke identifies Zachary by the division of Abia, eighth in this roster. Each position here belongs to a priestly family’s turn of service.',{
 8:'Harim and Seorim receive turns three and four in the order drawn by lot. Each name represents more than one serving priest.',
 9:'Melchia and Maiman stand immediately before the pair that includes Abia. The numbered sequence lets families locate their turns.',
 11:'Jesua and Sechenia follow Abia. The priestly turn familiar from Luke sits within a much larger system of shared duty.',
 12:'Eliasib and Jacim complete the first half of the twenty-four divisions. A twelfth place marks the midpoint, not the end of a year.',
 13:'Hoppha and Isbaab open the second half of the roster. Their later places come from the lots and imply no lesser priesthood.',
 14:'Belga and Emmer take the fifteenth and sixteenth turns. Sixteen of the twenty-four family assignments are now accounted for.',
 15:'Hezir and Aphses complete eighteen turns. Six more families remain before the whole cycle can begin again.',
 16:'Pheteia and Hezechiel receive consecutive assignments. The register identifies priestly households here, even where a name recalls a prophet.',
 17:'Jachin appears again in the list of priests in Jerusalem in chapter 9. Here the name marks turn twenty-one, immediately before Gamul.',
 18:'Dalaiau and Maaziau close the roster at twenty-four. The next verse explains how the order governs entry for service in the sanctuary.'
})
lines(24,'1Chr.23.20','Oziel’s two sons were listed together earlier. Their children now identify the next generation available for service.',{
 24:'Samir continues the line of Micha. The second use of “son” adds a generation instead of naming a brother of Micha.',
 25:'Jesia is Micha’s brother. Zacharias therefore stands in the same generation as Samir, the cousin in the preceding line.'
})
lines(24,31,'The closing description says that the Levite households also drew lots, with older and younger houses on equal terms.',{
 27:'The repeated name Merari keeps this short, difficult list within the third branch of Levi. The next lines return to Moholi and Musi.',
 28:'Eleazar has no sons to name here. Chapter 23 explains how his daughters married into the related house of Cis.',
 29:'Jeramael represents the line through Cis. His entry follows the notice that the other son of Moholi left no male heirs.',
 30:'Musi’s three sons finish the register. The closing phrase gathers these separate branches as families eligible for the same distribution of duties.'
})
lines(25,5,'The next verse identifies Heman as a royal seer and gives the size of his household.',{
 4:'Heman’s fourteen sons form the largest of the three named musical families. Their order here differs from their eventual order of service.'
})
lines(25,2,'Compare the sons of Asaph in the family list with their order after the drawing of lots.',{
 10:'Zachur stands first in Asaph’s family list but third in the rotation. Joseph from the same family received the first turn.',
 12:'Nathania’s fifth turn places another group of Asaph’s singers among musicians from other households.'
})
lines(25,3,'The earlier list connects these musicians with Idithun, who leads thanksgiving to the sound of the harp.',{
 15:'Jesaia, spelled Jeseias in the earlier family list, leads the eighth company. Its twelve include relatives as well as sons.',
 19:'Hasabia’s company closes the first half of the musical roster. The same size of group serves throughout the second half.',
 21:'Mathathias brings Idithun’s musical family into the fourteenth turn. His group serves between two companies from Heman’s house.'
})
lines(25,4,'Match the leaders to Heman’s household. The lots rearrange the order of the names, sometimes with small spelling changes.',{
 13:'Bocciau heads Heman’s earlier family list but receives the sixth musical turn. The first name in a family need not serve first.',
 16:'Mathanaias appears near the beginning of Heman’s list as Mathaniau. His company enters the rotation in ninth place.',
 17:'Semeias receives turn ten. The family register uses a different form at the corresponding place, so the lot gives a clearer identification than spelling alone.',
 20:'Subael, called Subuel in the family list, begins the second half of the rotation with another company of twelve.',
 22:'Jerimoth’s group begins the final stretch of turns filled by Heman’s house. Earlier turns alternated among several families.',
 23:'Hananias takes the sixteenth turn. Compare the very similar name Hanani two places later in the roster.',
 24:'Jesbacassa comes much earlier here than his position near the end of Heman’s family list might suggest.',
 25:'Hanani leads the eighteenth company. He and Hananias appear separately in the household list as well as in the rotation.',
 26:'Mellothi follows Hanani in the service order. In Heman’s family list several brothers stand between the two.',
 27:'Eliatha takes the twentieth turn. His earlier position before Geddelthi is preserved, although Othir now comes between them.',
 28:'Othir stands next to last in the family list. The lot moves his group ahead of three other companies.',
 29:'Geddelthi’s company serves after Othir’s. Their order reverses the sequence in which Heman’s sons were first introduced.',
 30:'Mahazioth, last among Heman’s named sons, serves in the next to last turn. One more company completes the rotation.'
})
lines(25,7,'The chapter gives a total of 288 trained musicians. Twenty-four groups of twelve account for that total.',{
 31:'Romemthiezer’s group completes the cycle. Counting each leader with his relatives gives twelve members per division, including this last one.'
})
lines(26,13,'The families of gatekeepers next draw lots to decide which entrance each group will guard.',{
 3:'Elam, Johanan and Elioenai complete the seven sons in the first household. Their numbers record family order before any gates are assigned.',
 4:'The list turns to Obededom and names Semeias as firstborn. His own sons will make a substantial contribution to the guard.',
 7:'The sons of Semeias belong to a third generation under Obededom. The writer singles out the strength required for this duty.',
 8:'The sixty-two include sons and other relatives capable of service. The figure counts the entire working group from Obededom’s house.',
 11:'The second through fourth sons complete Hosa’s household. The total includes relatives beyond the four sons just named.'
})
lines(26,30,'Compare the men assigned west of the Jordan with the larger group responsible for the eastern tribes.',{
 32:'David assigns Levite leaders east of the Jordan both religious and royal responsibilities. Their work reaches well beyond the gates of Jerusalem.'
})
lines(27,1,'Each month a division of 24,000 takes its turn in the king’s service.',{
 3:'Descent from Phares places the first commander in Juda. His responsibility extends across the captains serving in the first month.'
})
lines(27,16,'The register changes from monthly military rotations to leaders responsible for particular tribes.',{
 19:'Zabulon and Nephtali each have their own representative. The father’s name helps distinguish each leader from others of the same name.',
 21:'Manasses in Galaad has its own leader because the tribe occupies land on both sides of the Jordan. Benjamin follows as a separate entry.',
 22:'Dan closes the list. The final phrase identifies the preceding names as tribal leaders before the writer turns to the limits of the census.'
})
lines(27,25,'The treasury list introduces officials entrusted with different parts of the king’s property.',{
 28:'Balanam oversees trees growing in the lowlands while Joas oversees the stored oil. Cultivation and storage are separate responsibilities.',
 31:'Jaziz cares for the sheep. The closing words group livestock with fields, stores and vineyards as property under royal management.'
})
lines(29,3,'David distinguishes an additional personal gift from the supplies he has already gathered for the project.',{
 4:'The talents measure weight. Gold associated with Ophir and refined silver are set aside for the walls of the sanctuary.'
})
lines(29,'1Chr.11.1','The closing summary recalls the gathering of all Israel around David at Hebron.',{
 26:'Naming Isai again recalls David’s family origin. The phrase “all Israel” sums up the scope of the kingship now passing to Solomon.'
})
