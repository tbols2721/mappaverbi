// Independent source-checked pilot. Original summaries only; not a complete
// commentary or a normative decision about any tradition. No remote retrieval.
// The exact edition/verse resolution below prevents a related reading from
// being mistaken for a reviewed comment on a different numbered verse.
import {versions} from './scripture.js'

const freeze=value=>{
  if(value&&typeof value==='object'&&!Object.isFrozen(value)){
    Object.values(value).forEach(freeze)
    Object.freeze(value)
  }
  return value
}
const checked='2027-01-01'
const source=(label,author,tradition,date,genre,authority,locator,url)=>({
  label,author,tradition,date,genre,authority,locator,url,checked,
  rights:'Link and original paraphrase only; no source edition text redistributed.'
})
const catholic='Roman Catholic'
const orthodox='Eastern Orthodox (Orthodox Church in America)'
const rabbinic='Rabbinic Jewish'
const maimonides='Jewish (Maimonides)'
const reformed='Reformed (John Calvin)'
const presbyterian='Presbyterian/Reformed (Westminster standards, OPC edition)'
const patristic='Early Christian (John Chrysostom; shared patristic heritage)'
const ccc='Catechism of the Catholic Church'
const catholicSource=(label,locator,url)=>source(label,ccc,catholic,'1992 promulgation; revised Latin typical edition 1997','catechism','Official Catholic teaching; not an ancient historical witness',locator,url)
const mishnah=(tractate,locator,url)=>source('Mishnah '+tractate,'Mishnah; named sages where the passage identifies them',rabbinic,'Compiled around 200 CE; individual traditions may be earlier','rabbinic text','Foundational rabbinic compilation, not proof of a first-century rule or of every Jewish practice',locator,url)
const oca=(label,locator,url)=>source(label,'Orthodox Church in America',orthodox,'Modern online catechesis; publication date not stated on cited page','catechesis','Official OCA informational teaching; not a synodal ruling or a claim for all Orthodox bodies',locator,url)
const calvin=(label,locator,url)=>source(label,'John Calvin',reformed,'16th century; historical English translation hosted by CCEL','commentary','Named Reformed commentator; not a universal Protestant doctrine',locator,url)

export const perspectiveSources=freeze({
  'm-shabbat-7-2':mishnah('Shabbat','7:2; categories of prohibited labor','https://www.sefaria.org/Mishnah_Shabbat.7.2?lang=en&with=Navigation'),
  'b-yoma-85b':source('Babylonian Talmud · Yoma','Babylonian Talmud; named rabbinic disputants',rabbinic,'Late antique compilation, conventionally c. 5th–6th centuries CE; earlier teachings reported','rabbinic legal discussion','Rabbinic reasoning on preservation of life, not a verbatim record of Jesus’ opponents','85b; saving life overrides Shabbat; Leviticus 18:5 reasoning','https://www.sefaria.org/Yoma.85b?lang2=en&with=Rif'),
  'ccc-sabbath':catholicSource('CCC · The Sabbath Day','2168–2173; especially 2173','https://www.vatican.va/content/catechism/en/part_three/section_two/chapter_one/article_3/i_the_sabbath_day.index.html'),
  'ccc-lords-day':catholicSource('CCC · The Lord’s Day','2174–2176, 2180–2185; Sunday and Christian observance','https://www.vatican.va/content/catechism/en/part_three/section_two/chapter_one/article_3/ii_the_lords_day.index.html'),
  'oca-sabbath':oca('OCA · Sabbath','Answer under Teachings of Orthodoxy','https://www.oca.org/questions/teaching/sabbath'),
  'chrysostom-matt-39':source('Chrysostom · Homily 39 on Matthew','John Chrysostom',patristic,'Late 4th century; historical NPNF English translation','homily','Patristic interpretation of Matthew’s parallel, not a transcript of first-century dispute','Homily 39, opening discussion of Matthew 12:1–8','https://www.newadvent.org/fathers/200139.htm'),
  'augsburg-28':source('Augsburg Confession · Article XXVIII','Augsburg Confession','Lutheran (Augsburg Confession)','1530; historical English text','confession','Confessional Lutheran account of ecclesiastical authority and Christian liberty','Article XXVIII §§52–61; especially §60','https://bookofconcord.org/augsburg-confession/of-ecclesiastical-power/'),
  'westminster-21':source('Westminster Confession · Chapter 21','Westminster Assembly',presbyterian,'1646–1647; text adopted in the OPC confessional standards','confession','Named confessional Reformed standard; not a claim about all Protestants','21.7–8; the Christian Sabbath','https://opc.org/wcf.html'),
  'm-rosh-3-8':mishnah('Rosh Hashanah','3:8; second example, the serpent and Israel’s attention to God','https://www.sefaria.org/Mishnah_Rosh_Hashanah.3.8?lang=he-en'),
  'ccc-typology':catholicSource('CCC · Canon of Scripture','128–130; typology and the Old Testament’s own value','https://www.vatican.va/content/catechism/en/part_one/section_one/chapter_two/article_3/iv_the_canon_of_scripture.html'),
  'chrysostom-john-27':source('Chrysostom · Homily 27 on John','John Chrysostom',patristic,'Late 4th century; historical NPNF English translation','homily','Patristic Christian exposition, received in both Eastern and Western Christian traditions','Homily 27; John 3:14–16, comparison with the bronze serpent','https://www.newadvent.org/fathers/240127.htm'),
  'calvin-john-3':calvin('Calvin · John 3','Commentary on John 3:13–18; verse 14, paragraphs beginning with the explanation of Moses lifting the serpent and the following Gospel-proclamation paragraph; verse 16 on Christ’s death','https://www.ccel.org/c/calvin/comment3/comm_vol34/htm/ix.iii.htm'),
  'maimonides-guide-1-1':source('Maimonides · Guide for the Perplexed','Moses Maimonides',maimonides,'Late 12th century; Michael Friedländer historical English translation, 1904 edition reprinted 1910','philosophical exegesis','Named medieval Jewish thinker; not a halakhic judgment or one view for all Jews','Part I, chapter 1; discussion of Genesis 1:26 and Hebrew tselem','https://www.gutenberg.org/cache/epub/73584/pg73584-images.html'),
  'ccc-image-person':catholicSource('CCC · Man','355–357; dignity in the divine image','https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_one/article_1/paragraph_6_man.html'),
  'oca-man':oca('OCA · Man','The Orthodox Faith, volume I, Symbol of Faith, Man','https://www.oca.org/orthodoxy/the-orthodox-faith/doctrine-scripture/the-symbol-of-faith/man'),
  'calvin-genesis-1':calvin('Calvin · Genesis 1','Commentary on Genesis 1:26–27; image, spiritual restoration, and the paragraph qualifying interpretation of the image as Christ','https://www.ccel.org/c/calvin/comment2/ge1-20.htm'),
  'maimonides-idols-3-10':source('Maimonides · Mishneh Torah, Foreign Worship','Moses Maimonides',maimonides,'Late 12th century','halakhic code','Influential medieval Jewish legal code; not the sole Jewish authority','Foreign Worship and Customs of the Nations 3:10; specific forms and decorative images; cites Hebrew Exodus 20:20 (bundled 20:23)','https://www.sefaria.org/Mishneh_Torah%2C_Foreign_Worship_and_Customs_of_the_Nations.3.10?with=SEFARIA+COMMUNITY+TRANSLATION'),
  'ccc-icons':catholicSource('CCC · Graven Image','2129–2132; Nicaea II and Christian sacred images','https://www.vatican.va/content/catechism/en/part_three/section_two/chapter_one/article_1/iv_you_shall_not_make_for_yourself_a_graven_image.index.html'),
  'oca-incarnation':oca('OCA · Incarnation and holy icons','The Orthodox Faith, volume I, Incarnation; Nicaea II (787)','https://www.oca.org/orthodoxy/the-orthodox-faith/doctrine-scripture/the-symbol-of-faith/incarnation'),
  'westminster-lc-109':source('Westminster Larger Catechism · Question 109','Westminster Assembly',presbyterian,'1647–1648; text adopted in the OPC confessional standards','catechism','Named confessional Reformed standard; not a claim about all Protestants','Question 109; prohibited representations and modes of worship','https://opc.org/lc.html'),
  'm-pesachim-10-5':mishnah('Pesachim','10:5; Rabban Gamliel, the three Passover signs and remembrance of departure','https://www.sefaria.org/Mishnah_Pesachim.10.5?lang=en&ven=english%7COpen_Mishnah&with=WebPages'),
  'ccc-eucharist-passover':catholicSource('CCC · Eucharist in Salvation History','1334, 1339–1340; Passover and Eucharist','https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_one/article_3/iii_the_eucharist_in_the_economy_of_salvation.index.html'),
  'oca-passover':oca('OCA · Passover','The Orthodox Faith, volume I, Salvation History, Passover','https://www.oca.org/orthodoxy/the-orthodox-faith/doctrine-scripture/salvation-history/passover'),
  'calvin-corinthians-5':calvin('Calvin · 1 Corinthians 5','Commentary on 1 Corinthians 5:6–8','https://ccel.org/c/calvin/comment3/comm_vol39/htm/xii.ii.htm'),
  'rashi-gen-15':source('Rashi · Genesis 15:6','Solomon ben Isaac (Rashi)','Jewish (Rashi)','1040–1105; medieval commentary','biblical commentary','Named Jewish interpretation of the Hebrew Bible, not a Christian doctrinal statement','Genesis 15:6:1–2; trust and credited merit','https://www.sefaria.org/Rashi_on_Genesis.15.6.1-2'),
  'ccc-justification':catholicSource('CCC · Grace and Justification','1987–1995; forgiveness, renewal, grace and cooperation','https://www.vatican.va/content/catechism/en/part_three/section_one/chapter_three/article_2.index.html'),
  'augsburg-4':source('Augsburg Confession · Article IV','Augsburg Confession','Lutheran (Augsburg Confession)','1530','confession','Named Lutheran confession, not a universal Protestant view','Article IV; justification, faith and Christ’s work','https://bookofconcord.org/augsburg-confession/of-justification/'),
  'augsburg-6':source('Augsburg Confession · Article VI','Augsburg Confession','Lutheran (Augsburg Confession)','1530','confession','Named Lutheran confession; good works distinguished from meriting justification','Article VI; new obedience','https://bookofconcord.org/augsburg-confession/of-new-obedience/'),
  'joint-justification':source('Joint Declaration on the Doctrine of Justification','Catholic Church and Lutheran World Federation','Catholic–Lutheran ecumenical dialogue','31 October 1999','joint declaration','Joint declaration of the named signatories; not agreement on every disputed doctrine','§§15, 25–27, 37–39; grace, faith, renewal and good works','https://lutheranworld.org/sites/default/files/2022-02/original_jddj_english.pdf'),
  'maimonides-circumcision':source('Maimonides · Mishneh Torah, Circumcision','Moses Maimonides',maimonides,'Late 12th century','halakhic code','Named medieval Jewish legal code, not evidence of uniform first-century practice','Circumcision 1:1; covenant obligation classified as positive command','https://www.sefaria.org/Mishneh_Torah%2C_Circumcision.1.1'),
  'chrysostom-acts-32':source('Chrysostom · Homily 32 on Acts','John Chrysostom',patristic,'Early 5th century; historical NPNF English translation','homily','Christian reception of Acts; later polemical rhetoric is not neutral historical evidence','Homily 32; Acts 15:1–11','https://www.newadvent.org/fathers/210132.htm'),
  'chrysostom-acts-46':source('Chrysostom · Homily 46 on Acts','John Chrysostom',patristic,'Early 5th century; historical NPNF English translation','homily','Named late ancient Christian interpretation, not a transcript of Paul’s hearing','Homily 46; Acts 21:20–24','https://www.newadvent.org/fathers/210146.htm'),
  'westminster-19':source('Westminster Confession · Chapter 19','Westminster Assembly',presbyterian,'1646–1647; OPC adopted text','confession','Named Reformed confessional division of law; not a Jewish legal ruling','19.2–3; moral law and ceremonial provisions','https://opc.org/wcf.html'),
  'maimonides-torah-permanence':source('Maimonides · Mishneh Torah, Foundations of the Torah','Moses Maimonides',maimonides,'Late 12th century','halakhic code','Named Jewish medieval legal theology, not direct Jeremiah exegesis','Foundations of the Torah 9:1; enduring Torah commandments','https://www.sefaria.org/Mishneh_Torah%2C_Foundations_of_the_Torah.9.1'),
  'usccb-hebrews-8':source('USCCB · Hebrews 8 study notes','United States Conference of Catholic Bishops','Roman Catholic (USCCB study notes)','Modern online NABRE study notes; link only','biblical study notes','Catholic institutional annotation, not independent historical verification','Hebrews 8:6–13; Jeremiah quotation and Septuagint numbering','https://bible.usccb.org/bible/hebrews/8'),
  'nostra-aetate-4':source('Vatican II · Nostra aetate','Second Vatican Council',catholic,'28 October 1965','conciliar declaration','Official Catholic conciliar declaration on relations with other religions','§4; shared heritage, Romans 11, rejection of collective guilt and antisemitism','https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_decl_19651028_nostra-aetate_en.html'),
  'm-yoma-8-9':mishnah('Yoma','8:9; repentance and reconciliation, Rabbi Elazar ben Azariah on Leviticus 16:30','https://www.sefaria.org/Mishnah_Yoma.8.9'),
  'ccc-atonement':catholicSource('CCC · Jesus','433; priestly atonement imagery and Romans 3:25','https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_two/article_2/i_jesus.html'),
  'chrysostom-hebrews-15':source('Chrysostom · Homily 15 on Hebrews','John Chrysostom',patristic,'Late 4th or early 5th century; historical NPNF English translation','homily','Patristic Christian reception; not independent evidence of every Temple detail','Homily 15; exposition of Hebrews 9:6–14, with cross-reference to 9:24','https://www.newadvent.org/fathers/240215.htm'),
  'rashi-deut-18':source('Rashi · Deuteronomy 18:15','Solomon ben Isaac (Rashi)','Jewish (Rashi)','1040–1105; medieval commentary','biblical commentary','Named Jewish commentator on Torah, not an interpretation of Acts','Deuteronomy 18:15:1; succession of prophets from Israel','https://www.sefaria.org/Rashi_on_Deuteronomy.18.15.1'),
  'ramban-deut-18':source('Ramban · Deuteronomy 18:15','Moses ben Nahman (Ramban)','Jewish (Ramban)','1194–1270; medieval commentary','biblical commentary','Named Jewish commentator on Torah; historical translation linked only','Deuteronomy 18:15; recognition of a prophetic successor and Deut 34:10','https://www.sefaria.org/Deuteronomy.18.15?lang2=en&no_applink=1&with=Ramban'),
  'chrysostom-acts-9':source('Chrysostom · Homily 9 on Acts','John Chrysostom',patristic,'Early 5th century; historical NPNF English translation','homily','Christian exposition of Peter’s speech; polemic is not an editorial judgment','Homily 9; Acts 3:22','https://www.newadvent.org/fathers/210109.htm'),
  'ramban-gen-9':source('Ramban · Genesis 9:12','Moses ben Nahman (Ramban)','Jewish (Ramban)','1194–1270; medieval commentary','biblical commentary','Named Jewish exposition of the covenant sign, not physical evidence of a flood','Genesis 9:12; existing rainbow and assigned covenant meaning','https://www.sefaria.org/Ramban_on_Genesis.9.12'),
  'b-sanhedrin-56a':source('Babylonian Talmud · Sanhedrin','Babylonian Talmud; named rabbinic authorities',rabbinic,'Late antique compilation, conventionally 5th–6th centuries CE','rabbinic legal discussion','Later discussion of Noahide obligations; not a complete modern legal survey','56a; obligations associated with descendants of Noah','https://www.sefaria.org/Sanhedrin.56a'),
  'ccc-baptism-flood':catholicSource('CCC · Baptism in the Economy of Salvation','1219–1220; flood and ark imagery','https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_one/article_1/ii_baptism_in_the_economy_of_salvation.html'),
  'oca-baptism':oca('OCA · Baptism','The Orthodox Faith, volume II, Worship, Sacraments, Baptism; participation in Christ’s death and resurrection and presentation of children','https://www.oca.org/orthodoxy/the-orthodox-faith/worship/the-sacraments/baptism'),
  'westminster-28':source('Westminster Confession · Chapter 28','Westminster Assembly',presbyterian,'1646–1647; OPC adopted text','confession','Named Reformed doctrine of baptism, not all Protestant practice','28.1–4; sign and seal, mode and recipients','https://opc.org/wcf.html'),
  'sbc-bfm-7':source('Baptist Faith and Message · Article VII','Southern Baptist Convention','Southern Baptist Convention','2000','confession','Named Baptist confessional statement, not all Baptist communities','Article VII; baptism of believers by immersion and symbolic meaning','https://bfm.sbc.net/BFM2000/')
})

// Ranges use the bundled Douay–Rheims row IDs. No silent numbering fallback.
// "focus" indicates only the reviewed passages that may surface this card;
// "related" is a separately labelled connection and never an automatic hit.
const ref=(id,label,startId,endId=startId)=>({id,label,startId,endId,sourceEdition:'drc'})
const observation=(summary,refs)=>({summary,refs})
const context=(summary,refs,sourceIds,limits)=>({summary,refs,sourceIds,limits})
const connection=(from,to,relation,summary)=>({from,to,relation,summary})
const perspective=(id,sourceId,refs,scope,summary,limits)=>({id,sourceId,refs,scope,summary,limits})
const law=(id,kind,refs,sourceIds,summary,limits)=>({id,kind,refs,sourceIds,summary,limits})
const comparison=(summary,sourceIds)=>({summary,sourceIds})
const card=value=>({status:'source-checked-pilot',reviewedOn:checked,independentEditorialReview:false,...value})

export const passagePerspectiveCards=freeze([
  card({
    id:'sabbath-grainfields',title:'Sabbath, hunger and the scope of rest',
    focus:['mark','exodus','deuteronomy'],
    references:[
      ref('mark','Mark 2:23–28','Mark.2.23','Mark.2.28'),
      ref('exodus','Exodus 20:8–11','Exod.20.8','Exod.20.11'),
      ref('deuteronomy','Deuteronomy 5:12–15','Deut.5.12','Deut.5.15'),
      ref('harvest','Exodus 34:21','Exod.34.21'),
      ref('grain','Deuteronomy 23:25','Deut.23.25'),
      ref('matthew','Matthew 12:1–8','Matt.12.1','Matt.12.8'),
      ref('david','1 Samuel 21:1–6','1Sam.21.1','1Sam.21.6'),
      ref('life','Leviticus 18:5','Lev.18.5')
    ],
    text:[
      observation('Mark narrates a dispute over the disciples plucking grain on the Sabbath; Jesus invokes the episode of David receiving consecrated bread and makes a claim about the purpose of Sabbath and the Son of Man’s authority.',['mark','david']),
      observation('The two Decalogue passages ground Sabbath rest in creation and Israel’s release from forced labor, respectively.',['exodus','deuteronomy'])
    ],
    context:[
      context('The Mishnah lists forms of work that include harvesting. The Babylonian Talmud preserves legal reasoning about saving life overriding Sabbath restrictions.',['harvest','life'],['m-shabbat-7-2','b-yoma-85b'],'These compilations postdate the Gospel narrative. They clarify later rabbinic categories, not the precise practice of every first-century Pharisee.')
    ],
    connections:[
      connection('mark','david','explicit-scriptural-reference','Jesus appeals to David’s need and the sacred bread. Mark names Abiathar; the Samuel narrative names Ahimelech. The name discrepancy is not resolved by this card.'),
      connection('mark','matthew','parallel-gospel','Matthew narrates the grainfield dispute with additional reasoning about the Temple and mercy. Do not insert Matthew’s details into Mark.')
    ],
    perspectives:[
      perspective('sabbath-rabbinic-work','m-shabbat-7-2',['exodus','deuteronomy','harvest'],'Hebrew Bible / later Jewish legal interpretation','The Mishnah classifies harvesting among the prohibited Sabbath labors, giving a framework for understanding how Sabbath rest is regulated.','This is a later rabbinic classification, not a Jewish commentary on Mark or proof that ordinary hunger was treated as danger to life.'),
      perspective('sabbath-chrysostom','chrysostom-matt-39',['matthew','david'],'Christian reading of Matthew’s parallel','Chrysostom reads the appeal to David as a defense of the disciples. He also proposes that Mark’s Abiathar and Samuel’s Ahimelech reflect two names for the same priest.','The homily addresses Matthew and comments on Mark’s parallel; the suggestion about the two names is not independently established. Its polemical language about Jesus’ opponents is not an objective description of Judaism or first-century law.'),
      perspective('sabbath-catholic','ccc-sabbath',['mark','exodus','deuteronomy'],'Catholic interpretation of Sabbath and Jesus','The Catechism connects Sabbath to creation and liberation and understands Jesus as authoritatively interpreting its purpose, including doing good and preserving life.','A statement of Catholic teaching, not a ruling on every Jewish Sabbath practice.'),
      perspective('sabbath-catholic-sunday','ccc-lords-day',['exodus','deuteronomy'],'Catholic teaching on Christian Sunday observance','The Catechism distinguishes Sunday from Saturday Sabbath and teaches a Christian obligation to Sunday worship, with stated exceptions, and appropriate rest.','A Catholic teaching on Christian observance, not a legal judgment about first-century Jews.'),
      perspective('sabbath-orthodox','oca-sabbath',['exodus','deuteronomy'],'Eastern Orthodox practice as explained by the OCA','The OCA connects Christian Sunday observance with Christ’s resurrection and says Christians are not bound to the Saturday Sabbath in the same way as the Old Covenant.','An OCA catechetical explanation of Christian observance, not an exegesis of Mark or a description of Jewish observance.'),
      perspective('sabbath-lutheran','augsburg-28',['exodus','deuteronomy'],'Lutheran confessional practice','The Augsburg Confession treats Sunday as the Church’s chosen time for assembly and rejects the necessity of Sabbath or another day as a binding ritual requirement.','This is a named Lutheran confessional position about ecclesiastical authority, not every Lutheran practice or all Protestant views.'),
      perspective('sabbath-presbyterian','westminster-21',['exodus','deuteronomy'],'Confessional Presbyterian/Reformed practice','The Westminster Confession maintains a binding weekly Sabbath principle and locates Christian observance on the first day of the week after the resurrection.','A distinct confessional view from Augsburg on the ongoing binding nature of the weekly day; not all Reformed Christians interpret it identically.')
    ],
    law:[
      law('sabbath-torah-rest','torah-command',['exodus','deuteronomy','harvest'],[],'The Torah requires seventh-day rest, including cessation from agricultural labor.','The passage does not enumerate every act that counts as harvesting; later legal sources develop categories.'),
      law('sabbath-torah-grain','torah-command',['grain'],[],'The Torah permits hand-plucking grain from another’s standing crop while forbidding harvesting it with a sickle.','This provision addresses access to a neighbor’s crop; it does not explicitly exempt that activity from Sabbath restrictions.'),
      law('sabbath-mishnah-labor','later-rabbinic-law',['harvest'],['m-shabbat-7-2'],'Mishnah Shabbat 7:2 places reaping among the categories of prohibited labor.','Compiled around 200 CE; not direct evidence of the exact first-century rule alleged in Mark.'),
      law('sabbath-life','later-rabbinic-law',['life'],['b-yoma-85b'],'The Talmud discusses saving life as overriding Sabbath and includes an argument from Leviticus 18:5.','Later rabbinic legal discussion; danger to life is not established merely by the disciples’ hunger.')
    ],
    comparisons:[
      comparison('The Catholic, Lutheran, Presbyterian and OCA sources distinguish Christian practice from Jewish Sabbath observance, but the named Lutheran and Presbyterian confessions disagree over whether a weekly Sabbath obligation remains binding.',['ccc-lords-day','oca-sabbath','augsburg-28','westminster-21']),
      comparison('Later Jewish sources recognize both Sabbath rules and preservation-of-life reasoning. The Gospel dispute should not be reduced to a contrast between compassion and an allegedly compassionless Judaism.',['m-shabbat-7-2','b-yoma-85b','ccc-sabbath'])
    ],
    gaps:['No direct first-century legal judgment on this incident has been identified.','No Seventh-day Adventist or other Saturday-observing Christian confessional source is included in this pilot.']
  }),
  card({
    id:'bronze-serpent-and-john',title:'The bronze serpent and the lifting up of Jesus',
    focus:['numbers','john'],
    references:[
      ref('numbers','Numbers 21:4–9','Num.21.4','Num.21.9'),
      ref('john','John 3:14–15','John.3.14','John.3.15'),
      ref('hezekiah','2 Kings 18:4','2Kgs.18.4'),
      ref('moses-hands','Exodus 17:11','Exod.17.11')
    ],
    text:[
      observation('Numbers narrates Israel’s complaint, snakebites, intercession and the bronze sign associated with survival.',['numbers']),
      observation('John explicitly compares Moses lifting the serpent with the lifting up of the Son of Man, connecting that comparison to belief and eternal life.',['john'])
    ],
    context:[
      context('The Mishnah uses the serpent alongside Moses’ raised hands as examples of Israel’s orientation toward God rather than the objects themselves having power.',['numbers','moses-hands'],['m-rosh-3-8'],'The compilation is later than the New Testament and is not a Jewish interpretation of John.')
    ],
    connections:[
      connection('john','numbers','explicit-scriptural-reference','John’s text itself makes the comparison. The Christian typological conclusions are later named interpretations, not a second meaning assigned to the Hebrew text by Judaism.'),
      connection('numbers','hezekiah','explicit-scriptural-reference','Kings recalls the bronze serpent and says Hezekiah destroyed it when it had become an object of incense offerings.')
    ],
    perspectives:[
      perspective('serpent-jewish','m-rosh-3-8',['numbers','moses-hands'],'Hebrew Bible / rabbinic interpretation','Mishnah Rosh Hashanah 3:8 asks how a serpent could heal and directs attention to Israel turning toward God.','The Mishnah does not propose a Christian messianic interpretation of the sign.'),
      perspective('serpent-patristic','chrysostom-john-27',['numbers','john'],'Patristic Christian reading of John','Chrysostom compares the nonvenomous bronze figure to Christ’s sinless death and treats the healing as a figure of salvation.','Named theological interpretation; this is not a medical or archaeological demonstration.'),
      perspective('serpent-catholic','ccc-typology',['numbers','john'],'Catholic interpretive method applied to this explicit Johannine connection','The Catechism describes typology as reading earlier biblical events in the light of Christ, while retaining the earlier Scriptures’ own value. The explicit comparison in John is a suitable example of that method.','CCC 128–130 states the general method; it does not single out this serpent. The example is editorially identified from John itself.'),
      perspective('serpent-reformed','calvin-john-3',['numbers','john'],'Named Reformed commentary on John','Calvin interprets the lifting up in John 3:14 as Christ being publicly proclaimed through the Gospel so people may turn to him in faith. He rejects the direct-cross reading of this expression in this particular context.','This is Calvin’s interpretation of the phrase in verse 14, not a denial of Christ’s death or its saving significance. In the same commentary on verse 16 he affirms that death. It is not a universal Reformed view or neutral historical conclusion.')
    ],
    law:[
      law('serpent-narrative-not-general-rule','biblical-narrative',['numbers','hezekiah'],[],'The narrative commands construction of a specific sign in its circumstances; Kings later rejects cultic use of that sign.','These are narrative reports, not a comprehensive rule about images or medical treatment.')
    ],
    comparisons:[
      comparison('The rabbinic and Christian readings direct attention beyond the physical figure. The Mishnah concerns Israel turning to God; the named Christian readings concern Christ. They also differ: Chrysostom explains the serpent through Christ’s sinless death, whereas Calvin argues for public Gospel proclamation as the meaning of lifting up in John 3:14. Neither difference is resolved by this catalogue.',['m-rosh-3-8','chrysostom-john-27','calvin-john-3'])
    ],
    gaps:['No standalone modern Orthodox synodal or catechetical exposition of John 3:14–15 was included. Chrysostom is identified as shared early Christian heritage, not as a modern Orthodox rulings source.','No claim about the historicity or mechanism of a miracle is made.']
  }),
  card({
    id:'image-of-god',title:'Humanity made in the image of God',
    focus:['genesis'],
    references:[
      ref('genesis','Genesis 1:26–27','Gen.1.26','Gen.1.27'),
      ref('bloodshed','Genesis 9:6','Gen.9.6'),
      ref('renewal','Colossians 3:10','Col.3.10'),
      ref('adam','1 Corinthians 15:45–49','1Cor.15.45','1Cor.15.49')
    ],
    text:[
      observation('Genesis describes human creation in God’s image, describes humans receiving dominion over other creatures, and identifies both male and female as created in that image.',['genesis'])
    ],
    context:[
      context('The cited interpreters distinguish the biblical expression from a simply bodily resemblance to God. Their explanations differ in philosophical, theological and ecclesial terms.',['genesis'],['maimonides-guide-1-1','ccc-image-person','oca-man','calvin-genesis-1'],'These texts are medieval or later, not historical reconstructions of the composition of Genesis.')
    ],
    connections:[
      connection('genesis','bloodshed','shared-scriptural-concept','Genesis 9 links the gravity of taking human life to humanity’s creation in God’s image.'),
      connection('genesis','renewal','christian-canonical-connection','Colossians describes renewal according to the Creator’s image. The relation is drawn within Christian canonical reading.'),
      connection('genesis','adam','christian-canonical-connection','Paul compares Adam and Christ; the OCA develops its Genesis interpretation in light of this connection.')
    ],
    perspectives:[
      perspective('image-maimonides','maimonides-guide-1-1',['genesis'],'Jewish philosophical exegesis','Maimonides interprets the Hebrew term for image here as referring to human intellectual capacity rather than physical outline, rejecting the inference that God possesses a body.','A named medieval philosophical interpretation, not a universal summary of Judaism or a claim about every biblical use of the word.'),
      perspective('image-catholic','ccc-image-person',['genesis'],'Catholic theological anthropology','The Catholic Catechism connects the divine image with each human person’s dignity, self-awareness, freedom and capacity for relationship with the Creator and other people.','A theological account of human dignity, not a scientific theory of human evolution.'),
      perspective('image-orthodox','oca-man',['genesis','adam'],'Eastern Orthodox theological anthropology as explained by the OCA','The OCA relates human likeness to Christ and continuing growth toward communion with God through grace, expressed in responsible care of creation.','This describes the cited OCA catechesis; it is not a full account of all Orthodox anthropology.'),
      perspective('image-calvin','calvin-genesis-1',['genesis'],'Named Reformed interpretation','Calvin treats dominion over creation as a small part of the image and emphasizes restored human nature, particularly mind and heart. He affirms Christ as God’s image but explicitly rejects interpreting Moses’s phrase in Genesis 1:26 to mean that humanity was made in Christ.','This concerns Calvin’s interpretation of the immediate expression, not a denial of Christian renewal in Christ or a universal Protestant view. His commentary also contains hostile polemic about Jewish interpretation, which is not used as evidence about Judaism.')
    ],
    law:[
      law('image-bloodshed-torah','torah-command',['bloodshed'],[],'Genesis 9:6 invokes the divine image in its statement about bloodshed.','The verse is cited for its textual rationale, not as a recommendation or analysis of contemporary criminal law or punishment.')
    ],
    comparisons:[
      comparison('The sources treat the image as significant beyond bodily shape. Maimonides emphasizes intellectual perception and the Catechism personal dignity. The OCA reads Genesis in light of Christ as the perfect human and last Adam, whereas Calvin distinguishes that wider Christian theology from what he considers Moses’s immediate meaning. Both Christian readings recognize spiritual transformation, but their interpretation of the Genesis phrase differs.',['maimonides-guide-1-1','ccc-image-person','oca-man','calvin-genesis-1'])
    ],
    gaps:['No ancient Near Eastern comparative image-of-god evidence or modern biblical scholarship is included. No adjudication of sex or gender debates is attempted.']
  }),
  card({
    id:'images-and-worship',title:'Images, worship and the prohibition of idols',
    focus:['exodus','deuteronomy'],
    references:[
      ref('exodus','Exodus 20:4–5','Exod.20.4','Exod.20.5'),
      ref('deuteronomy','Deuteronomy 4:15–19','Deut.4.15','Deut.4.19'),
      ref('silver-gold','Exodus 20:23 (Hebrew 20:20)','Exod.20.23'),
      ref('cherubim','Exodus 25:18–22','Exod.25.18','Exod.25.22'),
      ref('word','John 1:14','John.1.14')
    ],
    text:[
      observation('Exodus prohibits making and worshipping carved images in its commandments; Deuteronomy refers to Israel seeing no form at Horeb.',['exodus','deuteronomy']),
      observation('Elsewhere Exodus specifically commands making cherubim for the sanctuary.',['cherubim'])
    ],
    context:[
      context('A medieval Jewish legal code distinguishes image forms. Catholic and Orthodox statements cite the later Christian controversy about icons and Nicaea II (787); the Westminster Larger Catechism offers a different confessional position.',['exodus','deuteronomy','word'],['maimonides-idols-3-10','ccc-icons','oca-incarnation','westminster-lc-109'],'Different periods and normative communities are represented. None of these later texts is a direct account of the circumstances of the original Torah command.')
    ],
    connections:[
      connection('exodus','silver-gold','shared-scriptural-concept','The related command is cited in Maimonides’ later legal discussion under different Hebrew verse numbering.'),
      connection('exodus','cherubim','shared-scriptural-concept','The commanded sanctuary figures provide a relevant comparison for how particular traditions distinguish permitted objects from prohibited images.'),
      connection('exodus','word','christian-canonical-connection','Catholic and Orthodox sources explicitly invoke the Incarnation when explaining sacred images; this is Christian theological reasoning, not a Jewish reading of Exodus.')
    ],
    perspectives:[
      perspective('images-maimonides','maimonides-idols-3-10',['silver-gold'],'Jewish medieval halakhic interpretation','Maimonides distinguishes certain prohibited three-dimensional representations from some permitted flat decorative forms, even outside direct idol worship.','The paragraph cites the adjacent prohibition of making silver and gold gods (Hebrew Exodus 20:20; bundled 20:23). It is a related legal interpretation, not a direct commentary on Exodus 20:4–5 and not proof of uniform ancient practice.'),
      perspective('images-catholic','ccc-icons',['exodus','deuteronomy','word'],'Catholic interpretation of sacred images','The Catechism distinguishes respect for a sacred representation from adoration due to God, and grounds its permission for images of Christ in the Incarnation and the teaching of Nicaea II.','A Catholic teaching about veneration, not a claim that Jews or Protestants must adopt this distinction.'),
      perspective('images-orthodox','oca-incarnation',['word','exodus'],'Eastern Orthodox catechesis on icons','The OCA explains Nicaea II as permitting and honoring icons because Christ truly became human, while reserving worship for God.','The OCA presentation is a modern denominational exposition of the council, not a transcription of the entire 787 decree.'),
      perspective('images-presbyterian','westminster-lc-109',['exodus'],'Confessional Presbyterian/Reformed interpretation','Westminster Larger Catechism 109 forbids representations of God, including any of the three divine persons, and rejects worship practices not instituted by God.','A specific confessional standard; neither all Protestants nor every Christian with a Reformed background necessarily use the same practice.')
    ],
    law:[
      law('images-torah','torah-command',['exodus','deuteronomy','cherubim'],[],'Read the command against images alongside the separate instructions about the sanctuary cherubim.','The juxtaposition identifies textual data; it does not settle the later legal boundaries of representation.'),
      law('images-medieval-code','later-rabbinic-law',['silver-gold'],['maimonides-idols-3-10'],'The medieval code addresses decorative representations and distinguishes their physical forms.','Later halakhah, not a modern civil law recommendation or a universal Jewish position.')
    ],
    comparisons:[
      comparison('All four named sources reject idol worship. The Catholic and OCA sources permit icon veneration under a theological distinction between worship and honor; the Westminster standard rejects representations of God and unauthorized worship practices. Maimonides discusses a distinct Jewish legal framework for images.',['maimonides-idols-3-10','ccc-icons','oca-incarnation','westminster-lc-109'])
    ],
    gaps:['No broad survey of historical synagogue art, individual Protestant exceptions, contemporary Jewish legal responsa or ancient iconography is included.']
  }),
  card({
    id:'passover-memory-and-christian-pascha',title:'Passover remembrance and Christian Pascha',
    focus:['exodus','corinthians'],
    references:[
      ref('exodus','Exodus 12:1–14','Exod.12.1','Exod.12.14'),
      ref('remembrance','Exodus 13:8','Exod.13.8'),
      ref('corinthians','1 Corinthians 5:6–8','1Cor.5.6','1Cor.5.8'),
      ref('supper','Luke 22:14–20','Luke.22.14','Luke.22.20')
    ],
    text:[
      observation('Exodus gives instructions about the Passover sacrifice and meal in the narrative of liberation from Egypt and commands its remembrance.',['exodus','remembrance']),
      observation('Paul explicitly applies Passover and unleavened-bread imagery to Christ and ethical conduct in his Corinthian community.',['corinthians'])
    ],
    context:[
      context('Mishnah Pesachim 10:5 records a rabbinic explanation of the meal’s elements and of personal identification with the exodus across generations.',['exodus','remembrance'],['m-pesachim-10-5'],'A compilation around 200 CE, with traditions that may be older. It cannot document every first-century seder detail.')
    ],
    connections:[
      connection('exodus','remembrance','shared-scriptural-concept','Exodus 13 asks the Israelite household to explain the exodus to the next generation.'),
      connection('corinthians','exodus','explicit-scriptural-reference','Paul calls Christ the Passover and uses the removal of leaven as ethical imagery.'),
      connection('supper','exodus','christian-canonical-connection','Luke depicts the meal in a Passover setting; Catholic interpretation connects it to Eucharist. Gospel chronology questions are not resolved here.')
    ],
    perspectives:[
      perspective('passover-jewish','m-pesachim-10-5',['exodus','remembrance'],'Hebrew Bible / rabbinic ritual and remembrance','Rabban Gamliel is cited on explaining the Passover offering, matzah and bitter herbs. The Mishnah asks each generation to understand itself as participating in the memory of liberation.','A Jewish reading of Passover in its own ongoing tradition, not an interpretation of Paul or a complete description of the modern seder.'),
      perspective('passover-catholic','ccc-eucharist-passover',['exodus','supper'],'Catholic Christian interpretation of Passover and Eucharist','The Catechism treats Christ’s death and resurrection, anticipated in the Last Supper and celebrated in Eucharist, as the Christian fulfillment of Passover.','A Catholic theological reading, not a claim that Jewish observance is merely an obsolete Christian symbol.'),
      perspective('passover-orthodox','oca-passover',['exodus','corinthians'],'Eastern Orthodox catechesis of Pascha','The OCA presents Christ’s death and resurrection as completing the earlier event in a new Christian Passover, enacted in the Church’s liturgical celebration.','A named Christian reading; it does not constitute evidence that the Jewish festival had this meaning in rabbinic interpretation.'),
      perspective('passover-calvin','calvin-corinthians-5',['exodus','corinthians'],'Named Reformed commentary on Paul','Calvin reads Paul’s Passover language as connecting Christ’s sacrifice to renewed Christian conduct, using removal of leaven as a figure for rejecting wrongdoing.','Calvin’s theological interpretation is not a complete statement of all Protestant sacramental views.')
    ],
    law:[
      law('passover-command','torah-command',['exodus','remembrance'],[],'The Torah sets out Passover ritual and intergenerational remembrance within the exodus narrative.','A biblical religious command; not evidence that every detail was observed identically in all later periods.'),
      law('passover-mishnah','later-rabbinic-law',['remembrance'],['m-pesachim-10-5'],'Mishnah Pesachim 10:5 records ritual explanations associated with the Passover meal.','Later rabbinic text; do not reconstruct the Last Supper as a modern seder from this alone.')
    ],
    comparisons:[
      comparison('The cited Jewish source emphasizes Israel’s continuing remembrance of deliverance. The named Christian sources understand the biblical Passover through Christ and express that connection in distinct doctrinal, liturgical and ethical ways.',['m-pesachim-10-5','ccc-eucharist-passover','oca-passover','calvin-corinthians-5'])
    ],
    gaps:['No harmonization of Gospel chronology or reconstruction of a first-century seder.','No evidence is asserted about the historical dating of the exodus or a proof of Christian theological claims.']
  }),
  card({
    id:'abraham-trust-justification',title:'Abraham’s trust, righteousness and justification',
    focus:['genesis','romans','james'],
    references:[ref('genesis','Genesis 15:1–6','Gen.15.1','Gen.15.6'),ref('romans','Romans 4:1–12','Rom.4.1','Rom.4.12'),ref('james','James 2:14–26','Jas.2.14','Jas.2.26'),ref('binding','Genesis 22:1–14','Gen.22.1','Gen.22.14')],
    text:[observation('Genesis describes Abraham trusting God’s promise of an heir and records this trust in relation to righteousness. Romans cites that statement and argues from its position before circumcision.',['genesis','romans']),observation('James invokes Abraham’s offering of Isaac and argues that faith is demonstrated and brought to completion through action.',['james','binding'])],
    context:[context('The Augsburg Confession and Catholic Catechism articulate distinct accounts of justification; the 1999 Joint Declaration explicitly identifies shared convictions and remaining differences in emphasis.',['romans','james'],['augsburg-4','augsburg-6','ccc-justification','joint-justification'],'These are later confessional formulations, not the historical circumstances of Paul or James and not comprehensive Protestant or Catholic interpretation.')],
    connections:[connection('romans','genesis','explicit-scriptural-reference','Romans quotes the statement of Abraham’s trust from Genesis.'),connection('james','binding','explicit-scriptural-reference','James invokes Abraham’s act involving Isaac in its discussion of faith and action.'),connection('james','genesis','explicit-scriptural-reference','James also cites the statement of Abraham’s righteousness.')],
    perspectives:[
      perspective('abraham-trust-rashi','rashi-gen-15',['genesis'],'Jewish medieval interpretation of Genesis','Rashi treats Abraham’s trust in the promise as a credit of merit, contrasting his responses to the promise of a child and of the land.','This is an interpretation of Genesis, not a position on Christian justification or Paul and James.'),
      perspective('abraham-trust-catholic','ccc-justification',['romans','james'],'Catholic doctrinal account of grace and justification','The Catechism describes justification as God’s initiative, including forgiveness and inward renewal. It describes cooperation with grace, not unaided human achievement.','A doctrinal synthesis, not a claim that the authors of Romans and James use identical arguments.'),
      perspective('abraham-trust-lutheran','augsburg-4',['romans'],'Lutheran confessional account of justification','Article IV attributes justification to Christ received through faith rather than human merit or works.','The article addresses justification, not a full account of discipleship or every Lutheran exposition of James.'),
      perspective('abraham-trust-obedience','augsburg-6',['james'],'Lutheran confessional account of good works','Article VI requires faith to bear good works while distinguishing those works from the grounds of justification.','This is a doctrinal comparison with James, not an explicit verse-by-verse commentary.'),
      perspective('abraham-trust-dialogue','joint-justification',['romans','james'],'Catholic–Lutheran joint statement','The signatories affirm justification as a gift of divine grace through faith rather than personal merit. Their explanation distinguishes the roles and expressions of renewal and good works.','A documented agreement among the signatories; not a resolution of all disagreements or every interpretation of these passages.')
    ],
    law:[law('abraham-trust-narrative','biblical-narrative',['genesis','binding'],[],'The Genesis passages are narratives of promises and a test of Abraham; Romans and James cite them for different argumentative purposes.','The comparison is not a legal ruling or a general instruction to imitate the events described.')],
    comparisons:[comparison('The Catholic and Lutheran sources agree that people do not earn justification through their own merit; they formulate forgiveness, renewal and the relationship of faith and works differently. The joint declaration names areas of agreement without erasing those distinctions.',['ccc-justification','augsburg-4','augsburg-6','joint-justification'])],
    gaps:['No complete history of the justification controversy, Orthodox doctrinal treatment, or resolution of the relation between Paul and James.']
  }),
  card({
    id:'abraham-covenant-and-gentile-inclusion',title:'Abraham’s covenant sign and Gentile inclusion',
    focus:['genesis','acts','galatians'],
    references:[ref('genesis','Genesis 17:7–14','Gen.17.7','Gen.17.14'),ref('acts','Acts 15:1–11','Acts.15.1','Acts.15.11'),ref('galatians','Galatians 5:1–6','Gal.5.1','Gal.5.6'),ref('later-acts','Acts 21:20–24','Acts.21.20','Acts.21.24')],
    text:[observation('Genesis presents circumcision as a covenant sign for Abraham and his descendants. Acts narrates a dispute over whether Gentile believers must be circumcised to be saved.',['genesis','acts']),observation('Galatians cautions its readers about receiving circumcision as an obligation; Acts later describes concerns about Jewish believers and Paul’s observance.',['galatians','later-acts'])],
    context:[context('Maimonides classifies circumcision within his medieval legal code as a positive obligation. Chrysostom addresses the Acts dispute in late ancient Christian homilies.',['genesis','acts','later-acts'],['maimonides-circumcision','chrysostom-acts-32','chrysostom-acts-46'],'Different covenant communities, periods and purposes; no inference that all first-century Jewish believers ceased observance.')],
    connections:[connection('acts','genesis','shared-scriptural-concept','Acts concerns a disputed obligation grounded in the Torah covenant sign.'),connection('galatians','acts','shared-scriptural-concept','Both passages address circumcision amid the inclusion of Gentile believers.'),connection('later-acts','acts','shared-scriptural-concept','Acts 21 is a separate narrative involving Jewish believers; its setting must not be collapsed into Acts 15.')],
    perspectives:[
      perspective('covenant-maimonides','maimonides-circumcision',['genesis'],'Jewish medieval halakhic treatment of the Abrahamic sign','The code treats circumcision as a positive covenant obligation and discusses responsibility for fulfilling it.','A named later Jewish legal source; no procedural, medical or modern legal instruction.'),
      perspective('covenant-chrysostom-council','chrysostom-acts-32',['acts'],'Late ancient Christian interpretation of the Jerusalem dispute','Chrysostom treats the dispute as concerning Gentile salvation and emphasizes Peter’s argument that God had already accepted Gentile believers.','Later Christian preaching; its polemical rhetoric is not a neutral account of Jewish tradition.'),
      perspective('covenant-chrysostom-paul','chrysostom-acts-46',['later-acts'],'Late ancient Christian interpretation of Acts 21','Chrysostom discusses the efforts to reassure Jewish believers about Paul’s relationship to the law.','The separate narrative does not establish the practice of all Jewish Christians.'),
      perspective('covenant-westminster','westminster-19',['genesis','acts','galatians'],'Reformed confessional framework for ceremonial law','Westminster distinguishes enduring moral law from ceremonial laws understood as fulfilled in Christ and no longer imposed in the Christian covenant.','A particular confessional framework, not direct commentary on Genesis 17 or a ruling for Jewish observance.')
    ],
    law:[law('covenant-sign-torah','torah-command',['genesis'],[],'Genesis states a covenant sign and its obligation within the described covenant.','Retain its own textual setting; do not treat it as contemporary medical or civil law advice.'),law('covenant-sign-code','later-rabbinic-law',['genesis'],['maimonides-circumcision'],'A medieval halakhic code classifies the sign as a positive command.','Later normative Jewish tradition, not evidence of universal historical practice.')],
    comparisons:[comparison('The named Jewish legal code preserves a covenant obligation in its own tradition. Chrysostom interprets Acts as a dispute about Gentile membership and salvation; Westminster describes a Christian confessional framework. None establishes that Jewish practice was universally abandoned.',['maimonides-circumcision','chrysostom-acts-32','chrysostom-acts-46','westminster-19'])],
    gaps:['Not a complete history of Jewish or Christian circumcision practice, and no medical advice.']
  }),
  card({
    id:'sinai-and-new-covenant',title:'Sinai, Jeremiah and the new covenant',
    focus:['sinai','jeremiah','hebrews'],
    references:[ref('sinai','Exodus 19:3–6','Exod.19.3','Exod.19.6'),ref('ratification','Exodus 24:3–8','Exod.24.3','Exod.24.8'),ref('jeremiah','Jeremiah 31:31–34','Jer.31.31','Jer.31.34'),ref('hebrews','Hebrews 8:6–13','Heb.8.6','Heb.8.13'),ref('romans','Romans 11:17–29','Rom.11.17','Rom.11.29')],
    text:[observation('Exodus portrays a covenant with Israel and its ratification. Jeremiah names the houses of Israel and Judah and describes a new covenant involving divine teaching inscribed within them.',['sinai','ratification','jeremiah']),observation('Hebrews explicitly quotes Jeremiah in its account of Christ’s priestly ministry. Romans warns Gentile believers against arrogance and speaks of God’s continuing gifts and calling.',['hebrews','romans'])],
    context:[context('Maimonides addresses the lasting authority of Torah in a medieval Jewish legal theological work. Catholic study notes on Hebrews identify the Jeremiah quotation by Septuagint numbering (chapter 38), while Vatican II explicitly addresses relations with Judaism.',['jeremiah','hebrews','romans'],['maimonides-torah-permanence','usccb-hebrews-8','nostra-aetate-4'],'The bundled editions use Jeremiah 31. The Septuagint locator is a source citation, not a claim that a Septuagint edition is bundled or that its text is identical.')],
    connections:[connection('sinai','ratification','shared-scriptural-concept','The covenant invitation and later ratification belong to the Sinai narrative.'),connection('hebrews','jeremiah','explicit-scriptural-reference','Hebrews quotes Jeremiah’s new covenant passage.'),connection('hebrews','romans','christian-canonical-connection','Catholic conciliar teaching cites Romans 11 in discussing the relation between Christians and Jews; the passages are not interchangeable.')],
    perspectives:[
      perspective('sinai-maimonides','maimonides-torah-permanence',['sinai','jeremiah'],'Jewish medieval legal theological comparison','Maimonides affirms the continuing authority of Torah’s commandments.','This is not a direct commentary on Jeremiah and does not interpret Hebrews. It is one named Jewish legal framework.'),
      perspective('sinai-usccb','usccb-hebrews-8',['hebrews','jeremiah'],'Catholic study notes on Hebrews','The notes identify Jeremiah’s quotation and discuss the promises and priestly ministry in Hebrews.','Modern Catholic annotation; no independent verification of the theological claim.'),
      perspective('sinai-westminster','westminster-19',['sinai','hebrews'],'Reformed confessional framework for Christian law','Westminster characterizes moral law as continuing and ceremonial laws as fulfilled in Christ.','A 17th-century Reformed account of Christian obligations, not a legal assessment of Jewish religious practice.'),
      perspective('sinai-nostra-aetate','nostra-aetate-4',['romans'],'Catholic conciliar declaration on Christian–Jewish relations','The council appeals to shared spiritual heritage and God’s continuing gifts and calling. It rejects collective guilt and the portrayal of Jews as rejected or cursed by God.','It does not settle every dispute about covenant theology or claim that all Christian traditions share this formulation.')
    ],
    law:[law('sinai-covenant-text','torah-command',['sinai','ratification'],[],'Exodus records covenant terms and assent within its narrative.','These texts do not resolve the subsequent interpretive relation between Torah and Christian law.'),law('sinai-torah-medieval','later-rabbinic-law',['jeremiah'],['maimonides-torah-permanence'],'Maimonides’ legal theology affirms the enduring authority of Torah.','Later legal theology, not a direct interpretation of Jeremiah or universal historical practice.')],
    comparisons:[comparison('The named Jewish code affirms Torah’s permanence; the named Christian sources read covenant in relation to Christ. Vatican II explicitly rejects contempt and collective guilt while affirming the relationship described in Romans. This comparison is not a conclusion about the validity of either community’s covenant.',['maimonides-torah-permanence','usccb-hebrews-8','westminster-19','nostra-aetate-4'])],
    gaps:['No securely verified direct Rashi or Radak commentary on Jeremiah included; no full account of covenant theology or Septuagint textual variants.']
  }),
  card({
    id:'atonement-and-reconciliation',title:'Atonement, repentance and the sanctuary',
    focus:['rite','annual','hebrews'],
    references:[ref('rite','Leviticus 16:15–19','Lev.16.15','Lev.16.19'),ref('annual','Leviticus 16:29–34','Lev.16.29','Lev.16.34'),ref('hebrews','Hebrews 9:6–14','Heb.9.6','Heb.9.14'),ref('offering','Hebrews 9:24–28','Heb.9.24','Heb.9.28'),ref('romans','Romans 3:24–26','Rom.3.24','Rom.3.26')],
    text:[observation('Leviticus describes annual sanctuary atonement and its associated observance. Hebrews contrasts the recurring priestly service with its portrayal of Christ’s offering and purification.',['rite','annual','hebrews','offering'])],
    context:[context('Mishnah Yoma 8:9 preserves an interpretation of Leviticus 16:30 on atonement and reconciliation between people.',['annual'],['m-yoma-8-9'],'Compiled around 200 CE; this is later rabbinic interpretation, not a verbatim description of the original rite or first-century liturgy.')],
    connections:[connection('annual','rite','shared-scriptural-concept','The annual observance is connected to the sanctuary rites in the same chapter.'),connection('hebrews','rite','christian-canonical-connection','Hebrews interprets priestly sanctuary imagery in relation to Christ.'),connection('offering','hebrews','shared-scriptural-concept','Hebrews develops the contrast between repeated service and Christ’s offering.'),connection('romans','hebrews','christian-canonical-connection','Catholic teaching uses atonement imagery in interpreting Christ through Romans; this is a related Christian connection.')],
    perspectives:[
      perspective('atonement-yoma','m-yoma-8-9',['annual'],'Jewish rabbinic interpretation of Leviticus','Rabbi Elazar ben Azariah is cited in a distinction between offenses in relation to God and offenses against other people, which require reconciliation with the person wronged. The discussion also warns against presuming repentance.','Later rabbinic reasoning, not an interpretation of Hebrews or a complete description of historical Temple practice.'),
      perspective('atonement-ccc','ccc-atonement',['rite','romans'],'Catholic Christological reading of priestly atonement','The Catechism relates the high priest’s atonement imagery to Christ and Paul’s language of reconciliation in Romans.','A Christian theological interpretation, not evidence of every ritual detail or an assessment of Jewish repentance.'),
      perspective('atonement-chrysostom','chrysostom-hebrews-15',['hebrews'],'Patristic Christian reading of Hebrews','Chrysostom interprets the contrast between the earthly sanctuary and Christ’s priestly offering, with a focus on freedom from sin and purification of the conscience.','Later Christian homiletic exposition of 9:6–14, with a cross-reference to 9:24, not direct exposition of 9:25–28. Do not read polemical language as a neutral description of Judaism.')
    ],
    law:[law('atonement-torah','torah-command',['rite','annual'],[],'Leviticus sets out the sanctuary procedure and annual observance in its textual context.','A historical religious text, not a contemporary ritual procedure or civil law instruction.'),law('atonement-later-rabbinic','later-rabbinic-law',['annual'],['m-yoma-8-9'],'Mishnah Yoma distinguishes repentance and reconciliation with the person harmed.','Later Jewish interpretation of the text; not an exhaustive account of modern Judaism or legal advice.')],
    comparisons:[comparison('Mishnah Yoma emphasizes repentance and repair of wrongs in its own Jewish interpretive framework. The two named Christian sources use priestly imagery to explain Christ’s offering. These differ in theological reference, not in an editorial judgment about moral worth.',['m-yoma-8-9','ccc-atonement','chrysostom-hebrews-15'])],
    gaps:['No reconstruction of the historical Temple liturgy or comprehensive survey of modern Jewish repentance and Christian atonement doctrines.']
  }),
  card({
    id:'prophet-like-moses',title:'The prophet like Moses and prophetic recognition',
    focus:['deuteronomy','acts'],
    references:[ref('deuteronomy','Deuteronomy 18:15–19','Deut.18.15','Deut.18.19'),ref('moses','Deuteronomy 34:10–12','Deut.34.10','Deut.34.12'),ref('acts','Acts 3:19–26','Acts.3.19','Acts.3.26')],
    text:[observation('Deuteronomy speaks of a prophet raised from among the people and the obligation to heed the prophet’s words. Its closing chapter describes Moses’ exceptional relation to God.',['deuteronomy','moses']),observation('Acts quotes the prophecy within Peter’s speech and places it in an argument concerning Jesus.',['acts'])],
    context:[context('Rashi and Ramban are distinct medieval Jewish commentators on the Torah. Chrysostom comments on Peter’s use of the prophecy centuries after Acts.',['deuteronomy','acts'],['rashi-deut-18','ramban-deut-18','chrysostom-acts-9'],'Reception contexts differ; the interpretations do not establish a historical identity independently of the texts.')],
    connections:[connection('deuteronomy','moses','shared-scriptural-concept','The closing description of Moses provides a comparison for the meaning of prophetic likeness.'),connection('acts','deuteronomy','explicit-scriptural-reference','Peter’s speech explicitly invokes the statement attributed to Moses.')],
    perspectives:[
      perspective('prophet-rashi','rashi-deut-18',['deuteronomy'],'Jewish medieval commentary on Torah','Rashi reads the promise in terms of prophets who arise successively from within Israel.','An interpretation of Deuteronomy in its own Jewish setting, not a response to Peter’s speech.'),
      perspective('prophet-ramban','ramban-deut-18',['deuteronomy','moses'],'Jewish medieval interpretation of prophetic likeness','Ramban relates likeness to Moses to recognition of an established prophet, not equality with Moses’ particular degree of prophecy.','A named medieval commentator, not an exhaustive survey of Jewish messianic readings.'),
      perspective('prophet-chrysostom','chrysostom-acts-9',['acts'],'Patristic Christian exposition of Peter’s speech','Chrysostom reads Peter’s citation of Moses as pointing to Christ and explains its role in the speech’s appeal to its audience.','Historical Christian reception, not an independent proof of Jesus’ identity. Polemic in the source is not endorsed.')
    ],
    law:[law('prophet-hearing','torah-command',['deuteronomy'],[],'Deuteronomy states the duty to listen to the prophet speaking God’s words.','The passage’s legal and prophetic setting does not settle its later identification in another tradition.')],
    comparisons:[comparison('Rashi and Ramban explain prophetic succession and recognition within Torah. Chrysostom interprets the Christian application of the prophecy in Acts as referring to Jesus. Their referents and purposes differ; the comparison does not adjudicate between the traditions.',['rashi-deut-18','ramban-deut-18','chrysostom-acts-9'])],
    gaps:['No comprehensive survey of ancient or medieval messianic interpretations, or verdict about the prophecy’s fulfillment.']
  }),
  card({
    id:'noah-covenant-and-baptism',title:'Noah’s covenant and Christian baptism',
    focus:['genesis','peter'],
    references:[ref('genesis','Genesis 9:8–17','Gen.9.8','Gen.9.17'),ref('peter','1 Peter 3:18–22','1Pet.3.18','1Pet.3.22'),ref('romans','Romans 6:3–4','Rom.6.3','Rom.6.4')],
    text:[observation('Genesis describes a covenant involving Noah, his descendants and living creatures, with a rainbow as its sign. First Peter relates those saved through water in Noah’s story to Christian baptism and the resurrection of Christ.',['genesis','peter']),observation('Romans connects baptism with participation in Christ’s death and new life.',['romans'])],
    context:[context('Ramban interprets the covenant sign in Genesis. The later Babylonian Talmud discusses obligations associated with Noah’s descendants. Christian catechisms and confessions describe baptism with distinct theological and practical emphases.',['genesis','peter'],['ramban-gen-9','b-sanhedrin-56a','ccc-baptism-flood','oca-baptism','westminster-28','sbc-bfm-7'],'These are interpretive and normative sources from distinct periods. They do not establish hydrological evidence or a uniform history of baptismal practice.')],
    connections:[connection('peter','genesis','explicit-scriptural-reference','First Peter explicitly recalls Noah and the flood in its discussion of baptism.'),connection('romans','peter','shared-scriptural-concept','Both Christian passages relate baptism to Christ’s saving work.')],
    perspectives:[
      perspective('noah-ramban','ramban-gen-9',['genesis'],'Jewish medieval interpretation of the rainbow','Ramban accepts that the rainbow could have been an existing natural phenomenon and explains its newly assigned meaning as a covenant sign.','A theological interpretation of Genesis, not a scientific measurement, flood evidence or interpretation of Christian baptism.'),
      perspective('noah-rabbinic','b-sanhedrin-56a',['genesis'],'Later Jewish discussion of obligations associated with Noah','Sanhedrin 56a begins a rabbinic discussion of duties associated with Noah’s descendants.','Later rabbinic legal discussion, not a full survey of contemporary Jewish law or interpretation of First Peter.'),
      perspective('noah-catholic','ccc-baptism-flood',['peter','genesis'],'Catholic baptismal typology','The Catechism explicitly relates the ark and flood waters to Christian baptism.','A Christian typological reading of the texts, not evidence for a particular historical flood.'),
      perspective('noah-orthodox','oca-baptism',['romans','peter'],'Orthodox Church in America teaching about baptism','The OCA describes baptism as participation in Christ’s death and resurrection; its account includes triple immersion and sponsorship of children.','Modern OCA catechesis, not exegesis of Genesis or a universal ruling for all Orthodox jurisdictions.'),
      perspective('noah-westminster','westminster-28',['peter','romans'],'Reformed confessional teaching about baptism','Westminster treats baptism as a covenantal sacrament, includes children of believers among its recipients and does not require immersion.','Named Presbyterian/Reformed standard; a doctrinal comparison rather than a direct explanation of Noah’s covenant.'),
      perspective('noah-sbc','sbc-bfm-7',['romans','peter'],'Southern Baptist Convention confessional teaching about baptism','The Baptist Faith and Message specifies immersion of a believer as an act of obedience symbolizing faith in Christ’s death and resurrection.','Named Southern Baptist confession, not direct Genesis exegesis or the view of all Baptists.')
    ],
    law:[law('noah-covenant-narrative','biblical-narrative',['genesis'],[],'Genesis presents the rainbow as a covenant sign in a narrative involving humanity and living creatures.','It does not itself set out all later rabbinic legal obligations or Christian baptismal rules.'),law('noah-later-law','later-rabbinic-law',['genesis'],['b-sanhedrin-56a'],'Sanhedrin discusses obligations of Noah’s descendants as part of later rabbinic law.','Later normative tradition; not contemporary civil law advice or an exhaustive catalogue.')],
    comparisons:[comparison('The Jewish sources address the covenant and its sign in their own framework. Catholic and OCA sources present Christian baptism sacramentally; Westminster includes children of believers and permits non-immersion, while the named Baptist confession requires believer’s immersion and stresses symbolic obedience. These are source-specific differences, not a single Protestant or Jewish position.',['ramban-gen-9','b-sanhedrin-56a','ccc-baptism-flood','oca-baptism','westminster-28','sbc-bfm-7'])],
    gaps:['No comprehensive history of baptismal practice, Noahide legal interpretation, or archaeological evidence for any flood.']
  })
])

export const perspectiveCoverage=freeze({
  schema:1,status:'source-checked-pilot',reviewedOn:checked,
  independentEditorialReview:false,
  description:'Selected source-checked passage clusters. Not a comprehensive verse commentary, not comprehensive coverage of Judaism or Christianity, not legal advice.',
  traditions:['Rabbinic Jewish','Maimonides','Early Christian (shared patristic heritage)','Roman Catholic','Orthodox Church in America','Lutheran (Augsburg Confession)','Reformed (John Calvin)','Presbyterian/Reformed (Westminster standards, OPC edition)','Rashi','Ramban','Catholic–Lutheran ecumenical dialogue','Southern Baptist Convention'],
  layers:['text','context','connections','perspectives','law'],
  coverageRule:'Exact focus ranges only, verified identity of every verse in the selected edition. Other passages are unreviewed, not inferred.',
  legalScope:'Torah and identified later Jewish legal sources only. Roman law belongs in a separate sourced historical-law layer.'
})
const validId=id=>typeof id==='string'&&id.length<=80&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)
const validVerse=id=>typeof id==='string'&&id.length<=40&&/^(?:[1-3])?[A-Za-z]+\.[1-9]\d*\.[1-9]\d*$/.test(id)
const validEdition=edition=>typeof edition==='string'&&Object.hasOwn(versions,edition)
const validDb=db=>db&&typeof db.get==='function'&&typeof db.parallel==='function'&&Array.isArray(db.chapters)
const hasText=(row,edition)=>typeof row?.[edition]==='string'&&!!row[edition].trim()
const byId=new Map(passagePerspectiveCards.map(card=>[card.id,card]))
export function perspectiveCard(id){return validId(id)?byId.get(id):undefined}
export function resolvePerspectiveReference(db,reference,edition){
  if(!validDb(db)||!validEdition(edition)||!validVerse(reference?.startId)||!validVerse(reference?.endId)||reference.sourceEdition!=='drc')return null
  const start=db.get(reference.startId),end=db.get(reference.endId)
  if(!start||!end||start.ci!==end.ci||start.n>end.n||end.n-start.n>=32)return null
  const rows=db.chapters[start.ci]?.rows?.slice(start.n-1,end.n)
  if(!rows||rows.length!==end.n-start.n+1||rows[0]?.id!==start.id||rows.at(-1)?.id!==end.id)return null
  if(!rows.every(row=>hasText(row,'drc')&&hasText(row,edition)&&(edition==='drc'||
    (db.parallel(row,'drc',edition)?.id===row.id&&db.parallel(row,edition,'drc')?.id===row.id))))return null
  return {id:reference.id,label:reference.label,sourceEdition:'drc',edition,startId:start.id,endId:end.id,verseIds:rows.map(row=>row.id)}
}
export function perspectivesForVerse(db,verseId,edition){
  if(!validDb(db)||!validVerse(verseId)||!validEdition(edition)||!hasText(db.get(verseId),edition))return {status:'unavailable',cards:[]}
  const cards=[]
  let unresolvedFocus=false
  for(const card of passagePerspectiveCards){
    const references=card.references.map(ref=>({...ref,selected:resolvePerspectiveReference(db,ref,edition)}))
    const focus=references.filter(ref=>card.focus.includes(ref.id)&&ref.selected?.verseIds.includes(verseId))
    if(focus.length)cards.push({card,edition,focus:focus.map(ref=>ref.id),references})
    // Distinguish a known source range whose selected-edition mapping failed
    // from a verse absent from this reviewed pilot. Do not return a guessed card.
    const selectedRow=db.get(verseId)
    for(const ref of references.filter(ref=>card.focus.includes(ref.id)&&!ref.selected)){
      const first=db.get(ref.startId),last=db.get(ref.endId)
      if(first&&last&&first.ci===selectedRow.ci&&last.ci===selectedRow.ci&&
        first.n<=selectedRow.n&&selectedRow.n<=last.n)unresolvedFocus=true
    }
  }
  return {status:cards.length?'source-checked-pilot':unresolvedFocus?'unverified-edition-mapping':'not-reviewed',cards}
}
