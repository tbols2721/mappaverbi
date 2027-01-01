// Historical public-domain translations; see docs/church-documents-provenance.md.
export const churchDocumentEditions = {
  "npnf2-xiv-1900": {
    "title": "Nicene and Post-Nicene Fathers, Second Series, Volume XIV: The Seven Ecumenical Councils",
    "year": 1900,
    "editor": "Henry R. Percival (editor; various translators)",
    "rights": "Public domain (1900 edition)",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n44/mode/1up",
    "transcriptionUrl": "https://www.ccel.org/ccel/schaff/npnf214.xml"
  },
  "anf-i-1887": {
    "title": "Ante-Nicene Fathers, Volume I: The Apostolic Fathers",
    "year": 1887,
    "editor": "Alexander Roberts and James Donaldson, editors; A. Cleveland Coxe, American edition",
    "rights": "Public domain (1887 printing; copyright 1885)",
    "sourceUrl": "https://archive.org/details/antenicenefathers01robe/page/n66/mode/1up",
    "transcriptionUrl": "https://www.ccel.org/ccel/schaff/anf01.xml"
  }
};

export const churchDocuments = [
  {
    "id": "council-nicaea-creed",
    "ownerId": "nicaea",
    "title": "Creed of Nicaea (325)",
    "category": "creed",
    "completeness": "complete",
    "editionId": "npnf2-xiv-1900",
    "locator": "p. 3",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n44/mode/1up",
    "notes": "The 325 formula and its concluding anathemas, as transmitted in later sources. It is not the expanded creed associated with 381.",
    "sections": [
      {
        "id": "text",
        "title": "Text",
        "text": "We believe in one God, the Father Almighty, maker of all things visible and invisible; and in one Lord Jesus Christ, the Son of God, the only-begotten of his Father, of the substance of the Father, God of God, Light of Light, very God of very God, begotten (γεννηθέντα), not made, being of one substance (ὁμοούσιον, consubstantialem) with the Father. By whom all things were made, both which be in heaven and in earth. Who for us men and for our salvation came down [from heaven] and was incarnate and was made man. He suffered and the third day he rose again, and ascended into heaven. And he shall come again to judge both the quick and the dead. And [we believe] in the Holy Ghost. And whosoever shall say that there was a time when the Son of God was not (ἤν ποτε ὅτε οὐκ ἦν), or that before he was begotten he was not, or that he was made of things that were not, or that he is of a different substance or essence [from the Father] or that he is a creature, or subject to change or conversion—all that so say, the Catholic and Apostolic Church anathematizes them.",
        "locator": "p. 3; vii.iii-p7"
      }
    ]
  },
  {
    "id": "council-nicaea-canons",
    "ownerId": "nicaea",
    "title": "Twenty canons of Nicaea",
    "category": "canons",
    "completeness": "complete",
    "editionId": "npnf2-xiv-1900",
    "locator": "pp. 8–42",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n49/mode/1up",
    "notes": "The received twenty canons, not later collections attributed to this council. No complete minutes of Nicaea survive.",
    "sections": [
      {
        "id": "canon-01",
        "title": "Canon I",
        "text": "If any one in sickness has been subjected by physicians to a surgical operation, or if he has been castrated by barbarians, let him remain among the clergy; but, if any one in sound health has castrated himself, it behoves that such an one, if [already] enrolled among the clergy, should cease [from his ministry], and that from henceforth no such person should be promoted. But, as it is evident that this is said of those who wilfully do the thing and presume to castrate themselves, so if any have been made eunuchs by barbarians, or by their masters, and should otherwise be found worthy, such men the Canon admits to the clergy.",
        "locator": "p. 8; vii.vi.i-p3"
      },
      {
        "id": "canon-02",
        "title": "Canon II",
        "text": "Forasmuch as, either from necessity, or through the urgency of individuals, many things have been done contrary to the Ecclesiastical canon, so that men just converted from heathenism to the faith, and who have been instructed but a little while, are straightway brought to the spiritual laver, and as soon as they have been baptized, are advanced to the episcopate or the presbyterate, it has seemed right to us that for the time to come no such thing shall be done. For to the catechumen himself there is need of time and of a longer trial after baptism. For the apostolical saying is clear, “Not a novice; lest, being lifted up with pride, he fall into condemnation and the snare of the devil.” But if, as time goes on, any sensual sin should be found out about the person, and he should be convicted by two or three witnesses, let him cease from the clerical office. And whoso shall transgress these [enactments] will imperil his own clerical position, as a person who presumes to disobey the great Synod.",
        "locator": "p. 10; vii.vi.iii-p2"
      },
      {
        "id": "canon-03",
        "title": "Canon III",
        "text": "The great Synod has stringently forbidden any bishop, presbyter, deacon, or any one of the clergy whatever, to have a subintroducta dwelling with him, except only a mother, or sister, or aunt, or such persons only as are beyond all suspicion.",
        "locator": "p. 11; vii.vi.iv-p2"
      },
      {
        "id": "canon-04",
        "title": "Canon IV",
        "text": "It is by all means proper that a bishop should be appointed by all the bishops in the province; but should this be difficult, either on account of urgent necessity or because of distance, three at least should meet together, and the suffrages of the absent [bishops] also being given and communicated in writing, then the ordination should take place. But in every province the ratification of what is done should be left to the Metropolitan.",
        "locator": "p. 11; vii.vi.v-p2"
      },
      {
        "id": "canon-05",
        "title": "Canon V",
        "text": "Concerning those, whether of the clergy or of the laity, who have been excommunicated in the several provinces, let the provision of the canon be observed by the bishops which provides that persons cast out by some be not readmitted by others. Nevertheless, inquiry should be made whether they have been excommunicated through captiousness, or contentiousness, or any such like ungracious disposition in the bishop. And, that this matter may have due investigation, it is decreed that in every province synods shall be held twice a year, in order that when all the bishops of the province are assembled together, such questions may by them be thoroughly examined, that so those who have confessedly offended against their bishop, may be seen by all to be for just cause excommunicated, until it shall seem fit to a general meeting of the bishops to pronounce a milder sentence upon them. And let these synods be held, the one before Lent, (that the pure Gift may be offered to God after all bitterness has been put away), and let the second be held about autumn.",
        "locator": "p. 13; vii.vi.vi-p2"
      },
      {
        "id": "canon-06",
        "title": "Canon VI",
        "text": "Let the ancient customs in Egypt, Libya and Pentapolis prevail, that the Bishop of Alexandria have jurisdiction in all these, since the like is customary for the Bishop of Rome also. Likewise in Antioch and the other provinces, let the Churches retain their privileges. And this is to be universally understood, that if any one be made bishop without the consent of the Metropolitan, the great Synod has declared that such a man ought not to be a bishop. If, however, two or three bishops shall from natural love of contradiction, oppose the common suffrage of the rest, it being reasonable and in accordance with the ecclesiastical law, then let the choice of the majority prevail.",
        "locator": "p. 15; vii.vi.viii-p2"
      },
      {
        "id": "canon-07",
        "title": "Canon VII",
        "text": "Since custom and ancient tradition have prevailed that the Bishop of Ælia [i.e., Jerusalem] should be honoured, let him, saving its due dignity to the Metropolis, have the next place of honour.",
        "locator": "p. 17; vii.vi.x-p2"
      },
      {
        "id": "canon-08",
        "title": "Canon VIII",
        "text": "Concerning those who call themselves Cathari, if they come over to the Catholic and Apostolic Church, the great and holy Synod decrees that they who are ordained shall continue as they are in the clergy. But it is before all things necessary that they should profess in writing that they will observe and follow the dogmas of the Catholic and Apostolic Church; in particular that they will communicate with persons who have been twice married, and with those who having lapsed in persecution have had a period [of penance] laid upon them, and a time [of restoration] fixed so that in all things they will follow the dogmas of the Catholic Church. Wheresoever, then, whether in villages or in cities, all of the ordained are found to be of these only, let them remain in the clergy, and in the same rank in which they are found. But if they come over where there is a bishop or presbyter of the Catholic Church, it is manifest that the Bishop of the Church must have the bishop’s dignity; and he who was named bishop by those who are called Cathari shall have the rank of presbyter, unless it shall seem fit to the Bishop to admit him to partake in the honour of the title. Or, if this should not be satisfactory, then shall the bishop provide for him a place as Chorepiscopus, or presbyter, in order that he may be evidently seen to be of the clergy, and that there may not be two bishops in the city.",
        "locator": "pp. 19–20; vii.vi.xii-p2"
      },
      {
        "id": "canon-09",
        "title": "Canon IX",
        "text": "If any presbyters have been advanced without examination, or if upon examination they have made confession of crime, and men acting in violation of the canon have laid hands upon them, notwithstanding their confession, such the canon does not admit; for the Catholic Church requires that [only] which is blameless.",
        "locator": "p. 23; vii.vi.xiv-p2"
      },
      {
        "id": "canon-10",
        "title": "Canon X",
        "text": "If any who have lapsed have been ordained through the ignorance, or even with the previous knowledge of the ordainers, this shall not prejudice the canon of the Church; for when they are discovered they shall be deposed.",
        "locator": "p. 24; vii.vi.xv-p2"
      },
      {
        "id": "canon-11",
        "title": "Canon XI",
        "text": "Concerning those who have fallen without compulsion, without the spoiling of their property, without danger or the like, as happened during the tyranny of Licinius, the Synod declares that, though they have deserved no clemency, they shall be dealt with mercifully. As many as were communicants, if they heartily repent, shall pass three years among the hearers; for seven years they shall be prostrators; and for two years they shall communicate with the people in prayers, but without oblation.",
        "locator": "p. 24; vii.vi.xvi-p2"
      },
      {
        "id": "canon-12",
        "title": "Canon XII",
        "text": "As many as were called by grace, and displayed the first zeal, having cast aside their military girdles, but afterwards returned, like dogs, to their own vomit, (so that some spent money and by means of gifts regained their military stations); let these, after they have passed the space of three years as hearers, be for ten years prostrators. But in all these cases it is necessary to examine well into their purpose and what their repentance appears to be like. For as many as give evidence of their conversions by deeds, and not pretence, with fear, and tears, and perseverance, and good works, when they have fulfilled their appointed time as hearers, may properly communicate in prayers; and after that the bishop may determine yet more favourably concerning them. But those who take [the matter] with indifference, and who think the form of [not] entering the Church is sufficient for their conversion, must fulfil the whole time.",
        "locator": "p. 27; vii.vi.xviii-p2"
      },
      {
        "id": "canon-13",
        "title": "Canon XIII",
        "text": "Concerning the departing, the ancient canonical law is still to be maintained, to wit, that, if any man be at the point of death, he must not be deprived of the last and most indispensable Viaticum. But, if any one should be restored to health again who has received the communion when his life was despaired of, let him remain among those who communicate in prayers only. But in general, and in the case of any dying person whatsoever asking to receive the Eucharist, let the Bishop, after examination made, give it him.",
        "locator": "p. 29; vii.vi.xix-p2"
      },
      {
        "id": "canon-14",
        "title": "Canon XIV",
        "text": "Concerning catechumens who have lapsed, the holy and great Synod has decreed that, after they have passed three years only as hearers, they shall pray with the catechumens.",
        "locator": "p. 31; vii.vi.xxi-p2"
      },
      {
        "id": "canon-15",
        "title": "Canon XV",
        "text": "On account of the great disturbance and discords that occur, it is decreed that the custom prevailing in certain places contrary to the Canon, must wholly be done away; so that neither bishop, presbyter, nor deacon shall pass from city to city. And if any one, after this decree of the holy and great Synod, shall attempt any such thing, or continue in any such course, his proceedings shall be utterly void, and he shall be restored to the Church for which he was ordained bishop or presbyter.",
        "locator": "p. 32; vii.vi.xxii-p2"
      },
      {
        "id": "canon-16",
        "title": "Canon XVI",
        "text": "Neither presbyters, nor deacons, nor any others enrolled among the clergy, who, not having the fear of God before their eyes, nor regarding the ecclesiastical Canon, shall recklessly remove from their own church, ought by any means to be received by another church; but every constraint should be applied to restore them to their own parishes; and, if they will not go, they must be excommunicated. And if anyone shall dare surreptitiously to carry off and in his own Church ordain a man belonging to another, without the consent of his own proper bishop, from whom although he was enrolled in the clergy list he has seceded, let the ordination be void.",
        "locator": "p. 35; vii.vi.xxiv-p2"
      },
      {
        "id": "canon-17",
        "title": "Canon XVII",
        "text": "Forasmuch as many enrolled among the Clergy, following covetousness and lust of gain, have forgotten the divine Scripture, which says, “He hath not given his money upon usury,” and in lending money ask the hundredth of the sum [as monthly interest], the holy and great Synod thinks it just that if after this decree any one be found to receive usury, whether he accomplish it by secret transaction or otherwise, as by demanding the whole and one half, or by using any other contrivance whatever for filthy lucre’s sake, he shall be deposed from the clergy and his name stricken from the list.",
        "locator": "p. 36; vii.vi.xxv-p2"
      },
      {
        "id": "canon-18",
        "title": "Canon XVIII",
        "text": "It has come to the knowledge of the holy and great Synod that, in some districts and cities, the deacons administer the Eucharist to the presbyters, whereas neither canon nor custom permits that they who have no right to offer should give the Body of Christ to them that do offer. And this also has been made known, that certain deacons now touch the Eucharist even before the bishops. Let all such practices be utterly done away, and let the deacons remain within their own bounds, knowing that they are the ministers of the bishop and the inferiors of the presbyters. Let them receive the Eucharist according to their order, after the presbyters, and let either the bishop or the presbyter administer to them. Furthermore, let not the deacons sit among the presbyters, for that is contrary to canon and order. And if, after this decree, any one shall refuse to obey, let him be deposed from the diaconate.",
        "locator": "p. 38; vii.vi.xxvii-p2"
      },
      {
        "id": "canon-19",
        "title": "Canon XIX",
        "text": "Concerning the Paulianists who have flown for refuge to the Catholic Church, it has been decreed that they must by all means be rebaptized; and if any of them who in past time have been numbered among their clergy should be found blameless and without reproach, let them be rebaptized and ordained by the Bishop of the Catholic Church; but if the examination should discover them to be unfit, they ought to be deposed. Likewise in the case of their deaconesses, and generally in the case of those who have been enrolled among their clergy, let the same form be observed. And we mean by deaconesses such as have assumed the habit, but who, since they have no imposition of hands, are to be numbered only among the laity.",
        "locator": "p. 40; vii.vi.xxviii-p2"
      },
      {
        "id": "canon-20",
        "title": "Canon XX",
        "text": "Forasmuch as there are certain persons who kneel on the Lord’s Day and in the days of Pentecost, therefore, to the intent that all things may be uniformly observed everywhere (in every parish), it seems good to the holy Synod that prayer be made to God standing.",
        "locator": "p. 42; vii.vi.xxx-p2"
      }
    ]
  },
  {
    "id": "council-nicaea-synodal-letter",
    "ownerId": "nicaea",
    "title": "Synodal letter to Alexandria",
    "category": "letter",
    "completeness": "complete",
    "editionId": "npnf2-xiv-1900",
    "locator": "pp. 53–54",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n94/mode/1up",
    "notes": "The council’s report to the churches of Alexandria, Egypt, Libya and Pentapolis; preserved in later ecclesiastical histories, not complete council minutes.",
    "sections": [
      {
        "id": "paragraph-01",
        "title": "Paragraph 1",
        "text": "To the Church of Alexandria, by the grace of God, holy and great; and to our well-beloved brethren, the orthodox clergy and laity throughout Egypt, and Pentapolis, and Lybia, and every nation under heaven, the holy and great synod, the bishops assembled at Nicea, wish health in the Lord.",
        "locator": "p. 53; vii.ix-p3"
      },
      {
        "id": "paragraph-02",
        "title": "Paragraph 2",
        "text": "Forasmuch as the great and holy Synod, which was assembled at Nicea through the grace of Christ and our most religious Sovereign Constantine, who brought us together from our several provinces and cities, has considered matters which concern the faith of the Church, it seemed to us to be necessary that certain things should be communicated from us to you in writing, so that you might have the means of knowing what has been mooted and investigated, and also what has been decreed and confirmed.",
        "locator": "p. 53; vii.ix-p4"
      },
      {
        "id": "paragraph-03",
        "title": "Paragraph 3",
        "text": "First of all, then, in the presence of our most religious Sovereign Constantine, investigation was made of matters concerning the impiety and transgression of Arius and his adherents; and it was unanimously decreed that he and his impious opinion should be anathematized, together with the blasphemous words and speculations in which he indulged, blaspheming the Son of God, and saying that he is from things that are not, and that before he was begotten he was not, and that there was a time when he was not, and that the Son of God is by his free will capable of vice and virtue; saying also that he is a creature. All these things the holy Synod has anathematized, not even enduring to hear his impious doctrine and madness and blasphemous words. And of the charges against him and of the results they had, ye have either already heard or will hear the particulars, lest we should seem to be oppressing a man who has in fact received a fitting recompense for his own sin. So far indeed has his impiety prevailed, that he has even destroyed Theonas of Marmorica and Secundes of Ptolemais; for they also have received the same sentence as the rest.",
        "locator": "p. 53; vii.ix-p5"
      },
      {
        "id": "paragraph-04",
        "title": "Paragraph 4",
        "text": "But when the grace of God had delivered Egypt from that heresy and blasphemy, and from the persons who have dared to make disturbance and division among a people heretofore at peace, there remained the matter of the insolence of Meletius and those who have been ordained by him; and concerning this part of our work we now, beloved brethren, proceed to inform you of the decrees of the Synod. The Synod, then, being disposed to deal gently with Meletius (for in strict justice he deserved no leniency), decreed that he should remain in his own city, but have no authority either to ordain, or to administer affairs, or to make appointments; and that he should not appear in the country or in any other city for this purpose, but should enjoy the bare title of his rank; but that those who have been placed by him, after they have been confirmed by a more sacred laying on of hands, shall on these conditions be admitted to communion: that they shall both have their rank and the right to officiate, but that they shall be altogether the inferiors of all those who are enrolled in any church or parish, and have been appointed by our most honourable colleague Alexander. So that these men are to have no authority to make appointments of persons who may be pleasing to them, nor to suggest names, nor to do anything whatever, without the consent of the bishops of the Catholic and Apostolic Church, who are serving under our most holy colleague Alexander; while those who, by the grace of God and through your prayers, have been found in no schism, but on the contrary are without spot in the Catholic and Apostolic Church, are to have authority to make appointments and nominations of worthy persons among the clergy, and in short to do all things according to the law and ordinance of the Church. But, if it happen that any of the clergy who are now in the Church should die, then those who have been lately received are to succeed to the office of the deceased; always provided that they shall appear to be worthy, and that the people elect them, and that the bishop of Alexandria shall concur in the election and ratify it. This concession has been made to all the rest; but, on account of his disorderly conduct from the first, and the rashness and precipitation of his character, the same decree was not made concerning Meletius himself, but that, inasmuch as he is a man capable of committing again the same disorders, no authority nor privilege should be conceded to him.",
        "locator": "pp. 53–54; vii.ix-p6"
      },
      {
        "id": "paragraph-05",
        "title": "Paragraph 5",
        "text": "These are the particulars, which are of special interest to Egypt and to the most holy Church of Alexandria; but if in the presence of our most honoured lord, our colleague and brother Alexander, anything else has been enacted by canon or other decree, he will himself convey it to you in greater detail, he having been both a guide and fellow-worker in what has been done.",
        "locator": "p. 54; vii.ix-p7"
      },
      {
        "id": "paragraph-06",
        "title": "Paragraph 6",
        "text": "We further proclaim to you the good news of the agreement concerning the holy Easter, that this particular also has through your prayers been rightly settled; so that all our brethren in the East who formerly followed the custom of the Jews are henceforth to celebrate the said most sacred feast of Easter at the same time with the Romans and yourselves and all those who have observed Easter from the beginning.",
        "locator": "p. 54; vii.ix-p8"
      },
      {
        "id": "paragraph-07",
        "title": "Paragraph 7",
        "text": "Wherefore, rejoicing in these wholesome results, and in our common peace and harmony, and in the cutting off of every heresy, receive ye with the greater honour and with increased love, our colleague your Bishop Alexander, who has gladdened us by his presence, and who at so great an age has undergone so great fatigue that peace might be established among you and all of us. Pray ye also for us all, that the things which have been deemed advisable may stand fast; for they have been done, as we believe, to the well-pleasing of Almighty God and of his only Begotten Son, our Lord Jesus Christ, and of the Holy Ghost, to whom be glory for ever. Amen.",
        "locator": "p. 54; vii.ix-p9"
      }
    ]
  },
  {
    "id": "council-constantinople-creed",
    "ownerId": "constantinople",
    "title": "Creed associated with Constantinople (381)",
    "category": "creed",
    "completeness": "complete",
    "editionId": "npnf2-xiv-1900",
    "locator": "p. 163",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n204/mode/1up",
    "notes": "The form attributed to the 150 fathers in the Acts of Chalcedon; the exact origin and original status of this formula are debated. No later Filioque insertion.",
    "sections": [
      {
        "id": "text",
        "title": "Text",
        "text": "We believe in one God, the Father Almighty, maker of heaven and earth and of all things visible and invisible. And in one Lord Jesus Christ, the only begotten Son of God, begotten of his Father before all worlds, Light of Light, very God of very God, begotten not made, being of one substance with the Father, by whom all things were made. Who for us men and for our salvation came down from heaven and was incarnate by the Holy Ghost and the Virgin Mary, and was made man, and was crucified also for us under Pontius Pilate. He suffered and was buried, and the third day he rose again according to the Scriptures, and ascended into heaven, and sitteth at the Right Hand of the Father. And he shall come again with glory to judge both the quick and the dead. Whose kingdom shall have no end. (I)\n\nAnd [we believe] in the Holy Ghost, the Lord and Giver-of-Life, who proceedeth from the Father, who with the Father and the Son together is worshipped and glorified, who spake by the prophets. And [we believe] in one, holy, (II) Catholic and Apostolic Church. We acknowledge one Baptism for the remission of sins, [and] we look for the resurrection of the dead and the life of the world to come. Amen.",
        "locator": "p. 163; ix.iii-p6, ix.iii-p7"
      }
    ]
  },
  {
    "id": "council-constantinople-canons",
    "ownerId": "constantinople",
    "title": "Canons I–IV of Constantinople",
    "category": "canons",
    "completeness": "complete",
    "editionId": "npnf2-xiv-1900",
    "locator": "pp. 172–179",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n213/mode/1up",
    "notes": "Four canons commonly attributed to the 381 council.",
    "sections": [
      {
        "id": "canon-01",
        "title": "Canon I",
        "text": "The Faith of the Three Hundred and Eighteen Fathers assembled at Nice in Bithynia shall not be set aside, but shall remain firm. And every heresy shall be anathematized, particularly that of the Eunomians or [Anomæans, the Arians or] Eudoxians, and that of the Semi-Arians or Pneumatomachi, and that of the Sabellians, and that of the Marcellians, and that of the Photinians, and that of the Apollinarians.",
        "locator": "p. 172; ix.viii.i-p5"
      },
      {
        "id": "canon-02",
        "title": "Canon II",
        "text": "The bishops are not to go beyond their dioceses to churches lying outside of their bounds, nor bring confusion on the churches; but let the Bishop of Alexandria, according to the canons, alone administer the affairs of Egypt; and let the bishops of the East manage the East alone, the privileges of the Church in Antioch, which are mentioned in the canons of Nice, being preserved; and let the bishops of the Asian Diocese administer the Asian affairs only; and the Pontic bishops only Pontic matters; and the Thracian bishops only Thracian affairs. And let not bishops go beyond their dioceses for ordination or any other ecclesiastical ministrations, unless they be invited. And the aforesaid canon concerning dioceses being observed, it is evident that the synod of every province will administer the affairs of that particular province as was decreed at Nice. But the Churches of God in heathen nations must be governed according to the custom which has prevailed from the times of the Fathers.",
        "locator": "pp. 176–177; ix.viii.iii-p2"
      },
      {
        "id": "canon-03",
        "title": "Canon III",
        "text": "The Bishop of Constantinople, however, shall have the prerogative of honour after the Bishop of Rome; because Constantinople is New Rome.",
        "locator": "p. 178; ix.viii.iv-p2"
      },
      {
        "id": "canon-04",
        "title": "Canon IV",
        "text": "Concerning Maximus the Cynic and the disorder which has happened in Constantinople on his account, it is decreed that Maximus never was and is not now a Bishop; that those who have been ordained by him are in no order whatever of the clergy; since all which has been done concerning him or by him, is declared to be invalid.",
        "locator": "p. 179; ix.viii.v-p2"
      }
    ]
  },
  {
    "id": "council-constantinople-later-canons",
    "ownerId": "constantinople",
    "title": "Later transmitted canons V–VII",
    "category": "canons",
    "completeness": "complete",
    "editionId": "npnf2-xiv-1900",
    "locator": "pp. 181–185",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n222/mode/1up",
    "notes": "Later attributions differ: V–VI are often associated with the synod of 382, and VII with later reception practice. Not confidently original to 381.",
    "sections": [
      {
        "id": "canon-05",
        "title": "Canon V",
        "text": "In regard to the tome of the Western [Bishops], we receive those in Antioch also who confess the unity of the Godhead of the Father, and of the Son, and of the Holy Ghost.",
        "locator": "p. 181; ix.viii.vi-p3"
      },
      {
        "id": "canon-06",
        "title": "Canon VI",
        "text": "Forasmuch as many wishing to confuse and overturn ecclesiastical order, do contentiously and slanderously fabricate charges against the orthodox bishops who have the administration of the Churches, intending nothing else than to stain the reputation of the priests and raise up disturbances amongst the peaceful laity; therefore it seemed right to the Holy Synod of Bishops assembled together in Constantinople, not to admit accusers without examination; and neither to allow all persons whatsoever to bring accusations against the rulers of the Church, nor, on the other hand, to exclude all. If then, any one shall bring a private complaint against the Bishop, that is, one relating to his own affairs, as, for example, that he has been defrauded, or otherwise unjustly treated by him, in such accusations no examination shall be made, either of the person or of the religion of the accuser; for it is by all means necessary that the conscience of the Bishop should be free, and that he who says he has been wronged should meet with righteous judgment, of whatever religion he may be. But if the charge alleged against the Bishop be that of some ecclesiastical offence, then it is necessary to examine carefully the persons of the accusers, so that, in the first place, heretics may not be suffered to bring accusations touching ecclesiastical matters against orthodox bishops. And by heretics we mean both those who were aforetime cast out and those whom we ourselves have since anathematized, and also those professing to hold the true faith who have separated from our canonical bishops, and set up conventicles in opposition [to them]. Moreover, if there be any who have been condemned for faults and cast out of the Church, or excommunicated, whether of the clergy or the laity, neither shall it be lawful for these to bring an accusation against the bishop, until they have cleared away the charge against themselves. In like manner, persons who are under previous accusations are not to be permitted to bring charges against a bishop or any other clergyman, until they shall have proved their own innocence of the accusation brought against them. But if any, being neither heretics, nor excommunicate, nor condemned, nor under previous accusation for alleged faults, should declare that they have any ecclesiastical charge against the bishop, the Holy Synod bids them first lay their charges before all the Bishops of the Province, and before them prove the accusations, whatsoever they may be, which they have brought against the bishop. And if the comprovincials should be unable rightly to settle the charges brought against the bishop, then the parties must betake themselves to a greater synod of the bishops of that diocese called together for this purpose; and they shall not produce their allegations before they have promised in writing to undergo an equal penalty to be exacted from themselves, if, in the course of the examination, they shall be proved to have slandered the accused bishop. And if anyone, despising what has been decreed concerning these things, shall presume to annoy the ears of the Emperor, or the courts of temporal judges, or, to the dishonour of all the Bishops of his Province, shall trouble an Ecumenical Synod, such an one shall by no means be admitted as an accuser; forasmuch as he has cast contempt upon the Canons, and brought reproach upon the order of the Church.",
        "locator": "p. 183; ix.viii.vii-p3"
      },
      {
        "id": "canon-07",
        "title": "Canon VII",
        "text": "Those who from heresy turn to orthodoxy, and to the portion of those who are being saved, we receive according to the following method and custom: Arians, and Macedonians, and Sabbatians, and Novatians, who call themselves Cathari or Aristori, and Quarto-decimans or Tetradites, and Apollinarians, we receive, upon their giving a written renunciation [of their errors] and anathematize every heresy which is not in accordance with the Holy, Catholic, and Apostolic Church of God. Thereupon, they are first sealed or anointed with the holy oil upon the forehead, eyes, nostrils, mouth, and ears; and when we seal them, we say, “The Seal of the gift of the Holy Ghost.” But Eunomians, who are baptized with only one immersion, and Montanists, who are here called Phrygians, and Sabellians, who teach the identity of Father and Son, and do sundry other mischievous things, and [the partisans of] all other heresies—for there are many such here, particularly among those who come from the country of the Galatians:—all these, when they desire to turn to orthodoxy, we receive as heathen. On the first day we make them Christians; on the second, catechumens; on the third, we exorcise them by breathing thrice in their face and ears; and thus we instruct them and oblige them to spend some time in the Church, and to hear the Scriptures; and then we baptize them.",
        "locator": "p. 185; ix.viii.ix-p2"
      }
    ]
  },
  {
    "id": "council-constantinople-letter-theodosius",
    "ownerId": "constantinople",
    "title": "Letter to Emperor Theodosius",
    "category": "letter",
    "completeness": "complete",
    "editionId": "npnf2-xiv-1900",
    "locator": "p. 170",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n211/mode/1up",
    "notes": "The synod’s letter asking imperial confirmation of its decrees. The canons appear separately.",
    "sections": [
      {
        "id": "text",
        "title": "Text",
        "text": "To the most religious Emperor Theodosius, the Holy Synod of Bishops assembled in Constantinople out of different Provinces.\n\nWe begin our letter to your Piety with thanks to God, who has established the empire of your Piety for the common peace of the Churches and for the support of the true Faith. And, after rendering due thanks unto God, as in duty bound we lay before your Piety the things which have been done in the Holy Synod. When, then, we had assembled in Constantinople, according to the letter of your Piety, we first of all renewed our unity of heart each with the other, and then we pronounced some concise definitions, ratifying the Faith of the Nicene Fathers, and anathematizing the heresies which have sprung up, contrary thereto. Besides these things, we also framed certain Canons for the better ordering of the Churches, all which we have subjoined to this our letter. Wherefore we beseech your Piety that the decree of the Synod may be ratified, to the end that, as you have honoured the Church by your letter of citation, so you should set your seal to the conclusion of what has been decreed. May the Lord establish your empire in peace and righteousness, and prolong it from generation to generation; and may he add unto your earthly power the fruition of the heavenly kingdom also. May God by the prayers (εὐχαῖς τῶν ἁγίων) of the Saints, show favour to the world, that you may be strong and eminent in all good things as an Emperor most truly pious and beloved of God.",
        "locator": "p. 170; ix.vi-p3, ix.vi-p4"
      }
    ]
  },
  {
    "id": "council-constantinople-letter-382",
    "ownerId": "constantinople",
    "title": "Synodical letter of 382",
    "category": "letter",
    "completeness": "complete",
    "editionId": "npnf2-xiv-1900",
    "locator": "pp. 188–190",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n229/mode/1up",
    "notes": "A subsequent synod at Constantinople, not a letter issued by the 381 council itself; preserved by Theodoret.",
    "sections": [
      {
        "id": "paragraph-01",
        "title": "Paragraph 1",
        "text": "To the right honourable lords our right reverend brethren and colleagues, Damasus, Ambrosius, Britton, Valerianus, Ascholius, Anemius, Basilius and the rest of the holy bishops assembled in the great city of Rome, the holy synod of the orthodox bishops assembled at the great city of Constantinople sends greeting in the Lord.",
        "locator": "p. 188; ix.ix-p5"
      },
      {
        "id": "paragraph-02",
        "title": "Paragraph 2",
        "text": "To recount all the sufferings inflicted on us by the power of the Arians, and to attempt to give information to your reverences, as though you were not already well acquainted with them, might seem superfluous. For we do not suppose your piety to hold what is befalling us as of such secondary importance as that you stand in any need of information on matters which cannot but evoke your sympathy. Nor indeed were the storms which beset us such as to escape notice from their insignificance. Our persecutions are but of yesterday. The sound of them still rings in the ears alike of those who suffered them and of those whose love made the sufferers’ pain their own. It was but a day or two ago, so to speak, that some released from chains in foreign lands returned to their own churches through manifold afflictions; of others who had died in exile the relics were brought home; others again, even after their return from exile, found the passion of the heretics still at the boiling heat, and, slain by them with stones as was the blessed Stephen, met with a sadder fate in their own than in a stranger’s land. Others, worn away with various cruelties, still bear in their bodies the scars of their wounds and the marks of Christ. Who could tell the tale of fines, of disfranchisements, of individual confiscations, of intrigues, of outrages, of prisons? In truth all kinds of tribulation were wrought out beyond number in us, perhaps because we were paying the penalty of sins, perhaps because the merciful God was trying us by means of the multitude of our sufferings. For these all thanks to God, who by means of such afflictions trained his servants and, according to the multitude of his mercies, brought us again to refreshment. We indeed needed long leisure, time, and toil to restore the church once more, that so, like physicians healing the body after long sickness and expelling its disease by gradual treatment, we might bring her back to her ancient health of true religion. It is true that on the whole we seem to have been delivered from the violence of our persecutions and to be just now recovering the churches which have for a long time been the prey of the heretics. But wolves are troublesome to us who, though they have been driven from the fold, yet harry the flock up and down the glades, daring to hold rival assemblies, stirring seditious among the people, and shrinking from nothing which can do damage to the churches. So, as we have already said, we needs must labour all the longer. Since, however, you showed your brotherly love to us by inviting us (as though we were your own members) by the letters of our most religious emperor to the synod which you are gathering by divine permission at Rome, to the end that since we alone were then condemned to suffer persecution, you should not now, when our emperors are at one with us as to true religion, reign apart from us, but that we, to use the Apostle’s phrase, should reign with you, our prayer was, if it were possible, all in company to leave our churches, and rather gratify our longing to see you than consult their needs. For who will give us wings as of a dove, and we will fly and be at rest? But this course seemed likely to leave the churches who were just recovering quite undefended, and the undertaking was to most of us impossible, for, in accordance witch the letters sent a year ago from your holiness after the synod at Aquileia to the most pious emperor Theodosius, we had journeyed to Constantinople, equipped only for travelling so far as Constantinople, and bringing the consent of the bishops remaining in the provinces of this synod alone. We had been in no expectation of any longer journey nor had heard a word about it, before our arrival at Constantinople. In addition to all this, and on account of the narrow limits of the appointed time which allowed of no preparation for a longer journey, nor of communicating with the bishops of our communion in the provinces and of obtaining their consent, the journey to Rome was for the majority impossible. We have therefore adopted the next best course open to us under the circumstances, both for the better administration of the church, and for manifesting our love towards you, by strongly urging our most venerated, and honoured colleagues and brother bishops Cyriacus, Eusebius and Priscianus, to consent to travel to you.",
        "locator": "pp. 188–189; ix.ix-p6"
      },
      {
        "id": "paragraph-03",
        "title": "Paragraph 3",
        "text": "Through them we wish to make it plain that our disposition is all for peace with unity for its sole object, and that we are full of zeal for the right faith. For we, whether we suffered persecutions, or afflictions, or the threats of emperors, or the cruelties of princes, or any other trial at the hands of heretics, have undergone all for the sake of the evangelic faith, ratified by the three hundred and eighteen fathers at Nicæa in Bithynia. This is the faith which ought to be sufficient for you, for us, for all who wrest not the word of the true faith; for it is the ancient faith; it is the faith of our baptism; it is the faith that teaches us to believe in the name of the Father, of the Son, and of the Holy Ghost. According to this faith there is one Godhead, Power and Substance of the Father and of the Son and of the Holy Ghost; the dignity being equal, and the majesty being equal in three perfect hypostases, i.e. three perfect persons. Thus there is no room for the heresy of Sabellius by the confusion of the hypostases, i.e. the destruction of the personalities; thus the blasphemy of the Eunomians, of the Arians, and of the Pneumatomachi is nullified, which divides the substance, the nature, and the godhead, and super-induces on the uncreated consubstantial and co-eternal Trinity a nature posterior, created and of a different substance. We moreover preserve unperverted the doctrine of the incarnation of the Lord, holding the tradition that the dispensation of the flesh is neither soulless nor mindless nor imperfect; and knowing full well that God’s Word was perfect before the ages, and became perfect man in the last days for our salvation.",
        "locator": "p. 189; ix.ix-p7"
      },
      {
        "id": "paragraph-04",
        "title": "Paragraph 4",
        "text": "Let this suffice for a summary of the doctrine which is fearlessly and frankly preached by us, and concerning which you will be able to be still further satisfied if you will deign to read the tome of the synod of Antioch, and also that tome issued last year by the Ecumenical Council held at Constantinople, in which we have set forth our confession of the faith at greater length, and have appended an anathema against the heresies which innovators have recently inscribed.",
        "locator": "p. 189; ix.ix-p8"
      },
      {
        "id": "paragraph-05",
        "title": "Paragraph 5",
        "text": "Now as to the particular administration of individual churches, an ancient custom, as you know, has obtained, confirmed by the enactment of the holy fathers of Nicæa, that in every province, the bishops of the province, and, with their consent, the neighbouring bishops with them, should perform ordinations as expediency may require. In conforming with these customs note that other churches have been administered by us and the priests of the most famous churches publicly appointed. Accordingly over the new made (if the expression be allowable) church at Constantinople, which, as through from a lion’s mouth, we have lately snatched by God’s mercy from the blasphemy of the heretics, we have ordained bishop the right reverend and most religious Nectarius, in the presence of the Ecumenical Council, with common consent, before the most religious emperor Theodosius, and with the assent of all the clergy and of the whole city. And over the most ancient and truly apostolic church in Syria, where first the noble name of Christians was given them, the bishops of the province and of the eastern diocese have met together and canonically ordained bishop the right reverend and most religious Flavianus, with the consent of all the church, who as though with one voice joined in expressing their respect for him. This rightful ordination also received the sanction of the General Council. Of the church at Jerusalem, mother of all the churches, we make known that the right reverend and most religious Cyril is bishop, who was some time ago canonically ordained by the bishops of the province, and has in several places fought a good fight against the Arians. We beseech your reverence to rejoice at what has thus been rightly and canonically settled by us, by the intervention of spiritual love and by the influence of the fear of the Lord, compelling the feelings of men, and making the edification of churches of more importance than individual grace or favour. Thus since among us there is agreement in the faith and Christian charity has been established, we shall cease to use the phrase condemned by the apostles, I am of Paul and I of Apollos and I of Cephas, and all appearing as Christ’s, who in us is not divided, by God’s grace we will keep the body of the church unrent, and will boldly stand at the judgment seat of the Lord.",
        "locator": "pp. 189–190; ix.ix-p9"
      }
    ]
  },
  {
    "id": "council-ephesus-cyril-second-letter",
    "ownerId": "ephesus",
    "title": "Cyril’s second letter to Nestorius",
    "category": "letter",
    "completeness": "complete",
    "editionId": "npnf2-xiv-1900",
    "locator": "pp. 197–198",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n238/mode/1up",
    "notes": "Cyril’s letter read and approved as consistent with Nicaea; it is not itself a council-authored text.",
    "sections": [
      {
        "id": "paragraph-01",
        "title": "Paragraph 1",
        "text": "To the most religious and beloved of God, fellow minister Nestorius, Cyril sends greeting in the Lord.",
        "locator": "p. 197; x.v-p3"
      },
      {
        "id": "paragraph-02",
        "title": "Paragraph 2",
        "text": "I hear that some are rashly talking of the estimation in which I hold your holiness, and that this is frequently the case especially at the times that meetings are held of those in authority. And perchance they think in so doing to say something agreeable to you, but they speak senselessly, for they have suffered no injustice at my hands, but have been exposed by me only to their profit; this man as an oppressor of the blind and needy, and that as one who wounded his mother with a sword. Another because he stole, in collusion with his waiting maid, another’s money, and had always laboured under the imputation of such like crimes as no one would wish even one of his bitterest enemies to be laden with. I take little reckoning of the words of such people, for the disciple is not above his Master, nor would I stretch the measure of my narrow brain above the Fathers, for no matter what path of life one pursues it is hardly possible to escape the smirching of the wicked, whose mouths are full of cursing and bitterness, and who at the last must give an account to the Judge of all.",
        "locator": "p. 197; x.v-p4"
      },
      {
        "id": "paragraph-03",
        "title": "Paragraph 3",
        "text": "But I return to the point which especially I had in mind. And now I urge you, as a brother in the Lord, to propose the word of teaching and the doctrine of the faith with all accuracy to the people, and to consider that the giving of scandal to one even of the least of those who believe in Christ, exposes a body to the unbearable indignation of God. And of how great diligence and skill there is need when the multitude of those grieved is so great, so that we may administer the healing word of truth to them that seek it. But this we shall accomplish most excellently if we shall turn over the words of the holy Fathers, and are zealous to obey their commands, proving ourselves, whether we be in the faith according to that which is written, and conform our thoughts to their upright and irreprehensible teaching.",
        "locator": "p. 197; x.v-p6"
      },
      {
        "id": "paragraph-04",
        "title": "Paragraph 4",
        "text": "The holy and great Synod therefore says, that the only begotten Son, born according to nature of God the Father, very God of very God, Light of Light, by whom the Father made all things, came down, and was incarnate, and was made man, suffered, and rose again the third day, and ascended into heaven. These words and these decrees we ought to follow, considering what is meant by the Word of God being incarnate and made man. For we do not say that the nature of the Word was changed and became flesh, or that it was converted into a whole man consisting of soul and body; but rather that the Word having personally united to himself flesh animated by a rational soul, did in an ineffable and inconceivable manner become man, and was called the Son of Man, not merely as willing or being pleased to be so called, neither on account of taking to himself a person, but because the two natures being brought together in a true union, there is of both one Christ and one Son; for the difference of the natures is not taken away by the union, but rather the divinity and the humanity make perfect for us the one Lord Jesus Christ by their ineffable and inexpressible union. So then he who had an existence before all ages and was born of the Father, is said to have been born according to the flesh of a woman, not as though his divine nature received its beginning of existence in the holy Virgin, for it needed not any second generation after that of the Father (for it would be absurd and foolish to say that he who existed before all ages, coeternal with the Father, needed any second beginning of existence), but since, for us and for our salvation, he personally united to himself an human body, and came forth of a woman, he is in this way said to be born after the flesh; for he was not first born a common man of the holy Virgin, and then the Word came down and entered into him, but the union being made in the womb itself, he is said to endure a birth after the flesh, ascribing to himself the birth of his own flesh. On this account we say that he suffered and rose again; not as if God the Word suffered in his own nature stripes, or the piercing of the nails, or any other wounds, for the Divine nature is incapable of suffering, inasmuch as it is incorporeal, but since that which had become his own body suffered in this way, he is also said to suffer for us; for he who is in himself incapable of suffering was in a suffering body. In the same manner also we conceive respecting his dying; for the Word of God is by nature immortal and incorruptible, and life and life-giving; since, however, his own body did, as Paul says, by the grace of God taste death for every man, he himself is said to have suffered death for us, not as if he had any experience of death in his own nature (for it would be madness to say or think this), but because, as I have just said, his flesh tasted death. In like manner his flesh being raised again, it is spoken of as his resurrection, not as if he had fallen into corruption (God forbid), but because his own body was raised again. We, therefore, confess one Christ and Lord, not as worshipping. a man with the Word (lest this expression “with the Word” should suggest to the mind the idea of division), but worshipping him as one and the same, forasmuch as the body of the Word, with which he sits with the Father, is not separated from the Word himself, not as if two sons were sitting with him, but one by the union with the flesh. If, however, we reject the personal union as impossible or unbecoming, we fall into the error of speaking of two sons, for it will be necessary to distinguish, and to say, that he who was properly man was honoured with the appellation of Son, and that he who is properly the Word of God, has by nature both the name and the reality of Sonship. We must not, therefore, divide the one Lord Jesus Christ into two Sons. Neither will it at all avail to a sound faith to hold, as some do, an union of persons; for the Scripture has not said that the Word united to himself the person of man, but that he was made flesh. This expression, however, “the Word was made flesh,” can mean nothing else but that he partook of flesh and blood like to us; he made our body his own, and came forth man from a woman, not casting off his existence as God, or his generation of God the Father, but even in taking to himself flesh remaining what he was. This the declaration of the correct faith proclaims everywhere. This was the sentiment of the holy Fathers; therefore they ventured to call the holy Virgin, the Mother of God, not as if the nature of the Word or his divinity had its beginning from the holy Virgin, but because of her was born that holy body with a rational soul, to which the Word being personally united is said to be born according to the flesh. These things, therefore, I now write unto you for the love of Christ, beseeching you as a brother, and testifying to you before Christ and the elect angels, that you would both think and teach these things with us, that the peace of the Churches may be preserved and the bond of concord and love continue unbroken amongst the Priests of God.",
        "locator": "pp. 197–198; x.v-p7"
      }
    ]
  },
  {
    "id": "council-ephesus-cyril-third-letter",
    "ownerId": "ephesus",
    "title": "Cyril and the Alexandrian synod: third letter to Nestorius",
    "category": "letter",
    "completeness": "complete",
    "editionId": "npnf2-xiv-1900",
    "locator": "pp. 201–205",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n242/mode/1up",
    "notes": "A letter of the Alexandrian synod, not a decree authored by the Council of Ephesus. Its twelve anathematisms follow separately.",
    "sections": [
      {
        "id": "paragraph-01",
        "title": "Paragraph 1",
        "text": "To the most reverend and God-loving fellow-minister Nestorius, Cyril and the synod assembled in Alexandria, of the Egyptian Province, Greeting in the Lord.",
        "locator": "p. 201; x.viii-p3"
      },
      {
        "id": "paragraph-02",
        "title": "Paragraph 2",
        "text": "When our Saviour says clearly: “He that loveth father or mother more than me is not worthy of me: and he that loveth son or daughter more than me is not worthy of me,” what is to become of us, from whom your Holiness requires that we love you more than Christ the Saviour of us all? Who can help us in the day of judgment, or what kind of excuse shall we find for thus keeping silence so long, with regard to the blasphemies made by you against him? If you injured yourself alone, by teaching and holding such things, perhaps it would be less matter; but you have greatly scandalized the whole Church, and have cast among the people the leaven of a strange and new heresy. And not to those there [i.e. at Constantinople] only; but also to those everywhere [the books of your explanation were sent]. How can we any longer, under these circumstances, make a defence for our silence, or how shall we not be forced to remember that Christ said: “Think not that I am come to send peace on earth: I came not to send peace, but a sword. For I am come to set a man at variance against his father, and the daughter against her mother.” For if faith be injured, let there be lost the honour due to parents, as stale and tottering, let even the law of tender love towards children and brothers be silenced, let death be better to the pious than living; “that they might obtain a better resurrection,” as it is written.",
        "locator": "p. 201; x.viii-p4"
      },
      {
        "id": "paragraph-03",
        "title": "Paragraph 3",
        "text": "Behold, therefore, how we, together with the holy synod which met in great Rome, presided over by the most holy and most reverend brother and fellow-minister, Celestine the Bishop, also testify by this third letter to you, and counsel you to abstain from these mischievous and distorted dogmas, which you hold and teach, and to receive the right faith, handed down to the churches from the beginning through the holy Apostles and Evangelists, who “were eye-witnesses, and ministers of the Word.” And if your holiness have not a mind to this according to the limits defined in the writings of our brother of blessed memory and most reverend fellow-minister Celestine, Bishop of the Church of Rome, be well assured then that you have no lot with us, nor place or standing (λόγον) among the priests and bishops of God. For it is not possible for us to overlook the churches thus troubled, and the people scandalized, and the right faith set aside, and the sheep scattered by you, who ought to save them, if indeed we are ourselves adherents of the right faith, and followers of the devotion of the holy fathers. And we are in communion with all those laymen and clergymen cast out or deposed by your holiness on account of the faith; for it is not right that those, who resolved to believe rightly, should suffer by your choice; for they do well in opposing you. This very thing you have mentioned in your epistle written to our most holy and fellow-bishop Celestine of great Rome.",
        "locator": "p. 201; x.viii-p5"
      },
      {
        "id": "paragraph-04",
        "title": "Paragraph 4",
        "text": "But it would not be sufficient for your reverence to confess with us only the symbol of the faith set out some time ago by the Holy Ghost at the great and holy synod convened in Nice: for you have not held and interpreted it rightly, but rather perversely; even though you confess with your voice the form of words. But in addition, in writing and by oath, you must confess that you also anathematize those polluted and unholy dogmas of yours, and that you will hold and teach that which we all, bishops, teachers, and leaders of the people both East and West, hold. The holy synod of Rome and we all agreed on the epistle written to your Holiness from the Alexandrian Church as being right and blameless. We have added to these our own letters and that which it is necessary for you to hold and teach, and what you should be careful to avoid. Now this is the Faith of the Catholic and Apostolic Church to which all Orthodox Bishops, both East and West, agree:",
        "locator": "pp. 201–202; x.viii-p6"
      },
      {
        "id": "paragraph-05",
        "title": "Paragraph 5",
        "text": "“We believe in one God, the Father Almighty, Maker of all things visible and invisible, and in one Lord Jesus Christ, the Only-begotten Son of God, begotten of his Father, that is, of the substance of the Father; God of God, Light of Light, Very God of very God, begotten, not made, being of one substance with the Father, by whom all things were made, both those in heaven and those in the earth. Who for us men and for our salvation, came down, and was incarnate, and was made man. He suffered, and rose again the third day. He ascended into the heavens, from thence he shall come to judge both the quick and the dead. And in the Holy Ghost: But those that say, There was a time when he was not, and, before he was begotten he was not, and that he was made of that which previously was not, or that he was of some other substance or essence; and that the Son of God was capable of change or alteration; those the Catholic and Apostolic Church anathematizes.”",
        "locator": "p. 202; x.viii-p7"
      },
      {
        "id": "paragraph-06",
        "title": "Paragraph 6",
        "text": "Following in all points the confessions of the Holy Fathers which they made (the Holy Ghost speaking in them), and following the scope of their opinions, and going, as it were, in the royal way, we confess that the Only begotten Word of God, begotten of the same substance of the Father, True God from True God, Light from Light, through Whom all things were made, the things in heaven and the things in the earth, coming down for our salvation, making himself of no reputation (καθεὶς ἑαυτὸν εἰς κένωσιν), was incarnate and made man; that is, taking flesh of the holy Virgin, and having made it his own from the womb, he subjected himself to birth for us, and came forth man from a woman, without casting off that which he was; but although he assumed flesh and blood, he remained what he was, God in essence and in truth. Neither do we say that his flesh was changed into the nature of divinity, nor that the ineffable nature of the Word of God was laid aside for the nature of flesh; for he is unchanged and absolutely unchangeable, being the same always, according to the Scriptures. For although visible and a child in swaddling clothes, and even in the bosom of his Virgin Mother, he filled all creation as God, and was a fellow-ruler with him who begat him, for the Godhead is without quantity and dimension, and cannot have limits.",
        "locator": "p. 202; x.viii-p8"
      },
      {
        "id": "paragraph-07",
        "title": "Paragraph 7",
        "text": "Confessing the Word to be made one with the flesh according to substance, we adore one Son and Lord Jesus Christ: we do not divide the God from the man, nor separate him into parts, as though the two natures were mutually united in him only through a sharing of dignity and authority (for that is a novelty and nothing else), neither do we give separately to the Word of God the name Christ and the same name separately to a different one born of a woman; but we know only one Christ, the Word from God the Father with his own Flesh. For as man he was anointed with us, although it is he himself who gives the Spirit to those who are worthy and not in measure, according to the saying of the blessed Evangelist John.",
        "locator": "p. 202; x.viii-p9"
      },
      {
        "id": "paragraph-08",
        "title": "Paragraph 8",
        "text": "But we do not say that the Word of God dwelt in him as in a common man born of the holy Virgin, lest Christ be thought of as a God-bearing man; for although the Word tabernacled among us, it is also said that in Christ “dwelt all the fulness of the Godhead bodily”; but we understand that he became flesh, not just as he is said to dwell in the saints, but we define that that tabernacling in him was according to equality (κατὰ τον ἴσον ἐν αὐτῷ τρόπον). But being made one κατὰ φύσιν, and not converted into flesh, he made his indwelling in such a way, as we may say that the soul of man does in his own body.",
        "locator": "pp. 202–203; x.viii-p10"
      },
      {
        "id": "paragraph-09",
        "title": "Paragraph 9",
        "text": "One therefore is Christ both Son and Lord, not as if a man had attained only such a conjunction with God as consists in a unity of dignity alone or of authority. For it is not equality of honour which unites natures; for then Peter and John, who were of equal honour with each other, being both Apostles and holy disciples [would have been one, and], yet the two are not one. Neither do we understand the manner of conjunction to be apposition, for this does not suffice for natural oneness (πρὸς ἕνωσον φυσικήν). Nor yet according to relative participation, as we are also joined to the Lord, as it is written “we are one Spirit in him.” Rather we deprecate the term of “junction” (συναφείας) as not having sufficiently signified the oneness. But we do not call the Word of God the Father, the God nor the Lord of Christ, lest we openly cut in two the one Christ, the Son and Lord, and fall under the charge of blasphemy, making him the God and Lord of himself. For the Word of God, as we have said already, was made hypostatically one in flesh, yet he is God of all and he rules all; but he is not the slave of himself, nor his own Lord. For it is foolish, or rather impious, to think or teach thus. For he said that God was his Father, although he was God by nature, and of his substance. Yet we are not ignorant that while he remained God, he also became man and subject to God, according to the law suitable to the nature of the manhood. But how could he become the God or Lord of himself? Consequently as man, and with regard to the measure of his humiliation, it is said that he is equally with us subject to God; thus he became under the Law, although as God he spake the Law and was the Law-giver.",
        "locator": "p. 203; x.viii-p12"
      },
      {
        "id": "paragraph-10",
        "title": "Paragraph 10",
        "text": "We are careful also how we say about Christ: “I worship the One clothed on account of the One clothing him, and on account of the Unseen, I worship the Seen.” It is horrible to say in this connexion as follows: “The assumed as well as the assuming have the name of God.” For the saying of this divides again Christ into two, and puts the man separately by himself and God also by himself. For this saying denies openly the Unity according to which one is not worshipped in the other, nor does God exist together with the other; but Jesus Christ is considered as One, the Only-begotten Son, to be honoured with one adoration together with his own flesh.",
        "locator": "p. 203; x.viii-p14"
      },
      {
        "id": "paragraph-11",
        "title": "Paragraph 11",
        "text": "We confess that he is the Son, begotten of God the Father, and Only-begotten God; and although according to his own nature he was not subject to suffering, yet he suffered for us in the flesh according to the Scriptures, and although impassible, yet in his Crucified Body he made his own the sufferings of his own flesh; and by the grace of God he tasted death for all: he gave his own Body thereto, although he was by nature himself the life and the resurrection, in order that, having trodden down death by his unspeakable power, first in his own flesh, he might become the first born from the dead, and the first-fruits of them that slept. And that he might make a way for the nature of man to attain incorruption, by the grace of God (as we just now said), he tasted death for every man, and after three days rose again, having despoiled hell. So although it is said that the resurrection of the dead was through man, yet we understand that man to have been the Word of God, and the power of death was loosed through him, and he shall come in the fulness of time as the One Son and Lord, in the glory of the Father, in order to judge the world in righteousness, as it is written.",
        "locator": "p. 203; x.viii-p15"
      },
      {
        "id": "paragraph-12",
        "title": "Paragraph 12",
        "text": "We will necessarily add this also. Proclaiming the death, according to the flesh, of the Only-begotten Son of God, that is Jesus Christ, confessing his resurrection from the dead, and his ascension into heaven, we offer the Unbloody Sacrifice in the churches, and so go on to the mystical thanksgivings, and are sanctified, having received his Holy Flesh and the Precious Blood of Christ the Saviour of us all. And not as common flesh do we receive it; God forbid: nor as of a man sanctified and associated with the Word according to the unity of worth, or as having a divine indwelling, but as truly the Life-giving and very flesh of the Word himself. For he is the Life according to his nature as God, and when he became united to his Flesh, he made it also to be Life-giving, as also he said to us: Verily, verily, I say unto you, Except ye eat the flesh of the Son of Man and drink his Blood. For we must not think that it is flesh of a man like us (for how can the flesh of man be life-giving by its own nature?) but as having become truly the very own of him who for us both became and was called Son of Man. Besides, what the Gospels say our Saviour said of himself, we do not divide between two hypostases or persons. For neither is he, the one and only Christ, to be thought of as double, although of two (ἐκ δύο) and they diverse, yet he has joined them in an indivisible union, just as everyone knows a man is not double although made up of soul and body, but is one of both. Wherefore when thinking rightly, we transfer the human and the divine to the same person (παρ’ ἑνὸς εἰρῆσθαι).",
        "locator": "pp. 203–204; x.viii-p16"
      },
      {
        "id": "paragraph-13",
        "title": "Paragraph 13",
        "text": "For when as God he speaks about himself: “He who hath seen me hath seen the Father,” and “I and my Father are one,” we consider his ineffable divine nature according to which he is One with his Father through the identity of essence—“The image and impress and brightness of his glory.” But when not scorning the measure of his humanity, he said to the Jews: “But now ye seek to kill me, a man that hath told you the truth.” Again no less than before we recognize that he is the Word of God from his identity and likeness to the Father and from the circumstances of his humanity. For if it is necessary to believe that being by nature God, he became flesh, that is, a man endowed with a reasonable soul, what reason can certain ones have to be ashamed of this language about him, which is suitable to him as man? For if he should reject the words suitable to him as man, who compelled him to become man like us? And as he humbled himself to a voluntary abasement (κένωσιν) for us, for what cause can any one reject the words suitable to such abasement? Therefore all the words which are read in the Gospels are to be applied to One Person, to One hypostasis of the Word Incarnate. For the Lord Jesus Christ is One, according to the Scriptures, although he is called “the Apostle and High Priest of our profession,” as offering to God and the Father the confession of faith which we make to him, and through him to God even the Father and also to the Holy Spirit; yet we say he is, according to nature, the Only-begotten of God. And not to any man different from him do we assign the name of priesthood, and the thing, for he became “the Mediator between God and men,” and a Reconciler unto peace, having offered himself as a sweet smelling savour to God and the Father. Therefore also he said: “Sacrifice and offering thou wouldest not; but a body hast thou prepared me: In burnt offerings and sacrifices for sin thou hast had no pleasure. Then said I, Lo, I come (in the volume of the book it is written of me) to do thy will, O God.” For on account of us he offered his body as a sweet smelling savour, and not for himself; for what offering or sacrifice was needed for himself, who as God existed above all sins? For “all have sinned and come short of the glory of God,” so that we became prone to fall, and the nature of man has fallen into sin, yet not so he (and therefore we fall short of his glory). How then can there be further doubt that the true Lamb died for us and on our account? And to say that he offered himself for himself and us, could in no way escape the charge of impiety. For he never committed a fault at all, neither did he sin. What offering then did he need, not having sin for which sacrifices are rightly offered? But when he spoke about the Spirit, he said: “He shall glorify me.” If we think rightly, we do not say that the One Christ and Son as needing glory from another received glory from the Holy Spirit; for neither greater than he nor above him is his Spirit, but because he used the Holy Spirit to show forth his own divinity in his mighty works, therefore he is said to have been glorified by him just as if any one of us should say concerning his inherent strength for example, or his knowledge of anything, “They glorified me.” For although the Spirit is the same essence, yet we think of him by himself, as he is the Spirit and not the Son; but he is not different from him; for he is called the Spirit of truth and Christ is the Truth, and he is sent by him, just as, moreover, he is from God and the Father. When then the Spirit worked miracles through the hands of the holy apostles after the Ascension of Our Lord Jesus Christ into heaven, he glorified him. For it is believed that he who works through his own Spirit is God according to nature. Therefore he said: “He shall receive of mine, and shall shew it unto you.” But we do not say this as if the Spirit is wise and powerful through some sharing with another; for he is all perfect and in need of no good thing. Since, therefore, he is the Spirit of the Power and Wisdom of the Father (that is, of the Son), he is evidently Wisdom and Power.",
        "locator": "pp. 204–205; x.viii-p17"
      },
      {
        "id": "paragraph-14",
        "title": "Paragraph 14",
        "text": "And since the holy Virgin brought forth corporally God made one with flesh according to nature, for this reason we also call her Mother of God, not as if the nature of the Word had the beginning of its existence from the flesh.",
        "locator": "p. 205; x.viii-p18"
      },
      {
        "id": "paragraph-15",
        "title": "Paragraph 15",
        "text": "For “In the beginning was the Word, and the Word was God, and the Word was with God,” and he is the Maker of the ages, coeternal with the Father, and Creator of all; but, as we have already said, since he united to himself hypostatically human nature from her womb, also he subjected himself to birth as man, not as needing necessarily in his own nature birth in time and in these last times of the world, but in order that he might bless the beginning of our existence, and that that which sent the earthly bodies of our whole race to death, might lose its power for the future by his being born of a woman in the flesh. And this: “In sorrow thou shalt bring forth children,” being removed through him, he showed the truth of that spoken by the prophet, “Strong death swallowed them up, and again God hath wiped away every tear from off all faces.” For this cause also we say that he attended, having been called, and also blessed, the marriage in Cana of Galilee, with his holy Apostles in accordance with the economy. We have been taught to hold these things by the holy Apostles and Evangelists, and all the God-inspired Scriptures, and in the true confessions of the blessed Fathers.",
        "locator": "p. 205; x.viii-p19"
      },
      {
        "id": "paragraph-16",
        "title": "Paragraph 16",
        "text": "To all these your reverence also should agree, and give heed, without any guile. And what it is necessary your reverence should anathematize we have subjoined to our epistle.",
        "locator": "p. 205; x.viii-p21"
      }
    ]
  },
  {
    "id": "council-ephesus-cyril-anathematisms",
    "ownerId": "ephesus",
    "title": "Cyril’s twelve anathematisms",
    "category": "definition",
    "completeness": "complete",
    "editionId": "npnf2-xiv-1900",
    "locator": "pp. 206–217",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n247/mode/1up",
    "notes": "The twelve appended to Cyril’s third letter; their reception and formal status at Ephesus are distinct from the eight council canons.",
    "sections": [
      {
        "id": "anathematism-01",
        "title": "Anathematism I",
        "text": "If anyone will not confess that the Emmanuel is very God, and that therefore the Holy Virgin is the Mother of God (Θεοτόκος), inasmuch as in the flesh she bore the Word of God made flesh [as it is written, “The Word was made flesh”] let him be anathema.",
        "locator": "p. 206; x.ix.i-p4"
      },
      {
        "id": "anathematism-02",
        "title": "Anathematism II",
        "text": "If anyone shall not confess that the Word of God the Father is united hypostatically to flesh, and that with that flesh of his own, he is one only Christ both God and man at the same time: let him be anathema.",
        "locator": "p. 210; x.ix.iii-p2"
      },
      {
        "id": "anathematism-03",
        "title": "Anathematism III",
        "text": "If anyone shall after the [hypostatic] union divide the hypostases in the one Christ, joining them by that connexion alone, which happens according to worthiness, or even authority and power, and not rather by a coming together (συνόδῳ), which is made by natural union (ἕνωσιν φυσικὴν): let him be anathema.",
        "locator": "p. 211; x.ix.iv-p2"
      },
      {
        "id": "anathematism-04",
        "title": "Anathematism IV",
        "text": "If anyone shall divide between two persons or subsistences those expressions (φωνάς) which are contained in the Evangelical and Apostolical writings, or which have been said concerning Christ by the Saints, or by himself, and shall apply some to him as to a man separate from the Word of God, and shall apply others to the only Word of God the Father, on the ground that they are fit to be applied to God: let him be anathema.",
        "locator": "p. 211; x.ix.v-p2"
      },
      {
        "id": "anathematism-05",
        "title": "Anathematism V",
        "text": "If anyone shall dare to say that the Christ is a Theophorus [that is, God-bearing] man and not rather that he is very God, as an only Son through nature, because “the Word was made flesh,” and “hath a share in flesh and blood as we do:” let him be anathema.",
        "locator": "p. 212; x.ix.vi-p2"
      },
      {
        "id": "anathematism-06",
        "title": "Anathematism VI",
        "text": "If anyone shall dare say that the Word of God the Father is the God of Christ or the Lord of Christ, and shall not rather confess him as at the same time both God and Man, since according to the Scriptures, “The Word was made flesh”: let him be anathema.",
        "locator": "p. 213; x.ix.vii-p2"
      },
      {
        "id": "anathematism-07",
        "title": "Anathematism VII",
        "text": "If anyone shall say that Jesus as man is only energized by the Word of God, and that the glory of the Only-begotten is attributed to him as something not properly his: let him be anathema.",
        "locator": "p. 213; x.ix.viii-p2"
      },
      {
        "id": "anathematism-08",
        "title": "Anathematism VIII",
        "text": "If anyone shall dare to say that the assumed man (ἀναληφθέντα ) ought to be worshipped together with God the Word, and glorified together with him, and recognised together with him as God, and yet as two different things, the one with the other (for this “Together with” is added [i.e., by the Nestorians] to convey this meaning); and shall not rather with one adoration worship the Emmanuel and pay to him one glorification, as [it is written] “The Word was made flesh”: let him be anathema.",
        "locator": "p. 214; x.ix.ix-p2"
      },
      {
        "id": "anathematism-09",
        "title": "Anathematism IX",
        "text": "If any man shall say that the one Lord Jesus Christ was glorified by the Holy Ghost, so that he used through him a power not his own and from him received power against unclean spirits and power to work miracles before men and shall not rather confess that it was his own Spirit through which he worked these divine signs; let him be anathema.",
        "locator": "pp. 214–215; x.ix.x-p2"
      },
      {
        "id": "anathematism-10",
        "title": "Anathematism X",
        "text": "Whosoever shall say that it is not the divine Word himself, when he was made flesh and had become man as we are, but another than he, a man born of a woman, yet different from him (ἰδικῶς ἄνθρωπον), who is become our Great High Priest and Apostle; or if any man shall say that he offered himself in sacrifice for himself and not rather for us, whereas, being without sin, he had no need of offering or sacrifice: let him be anathema.",
        "locator": "p. 216; x.ix.xii-p2"
      },
      {
        "id": "anathematism-11",
        "title": "Anathematism XI",
        "text": "Whosoever shall not confess that the flesh of the Lord giveth life and that it pertains to the Word of God the Father as his very own, but shall pretend that it belongs to another person who is united to him [i.e., the Word] only according to honour, and who has served as a dwelling for the divinity; and shall not rather confess, as we say, that that flesh giveth life because it is that of the Word who giveth life to all: let him be anathema.",
        "locator": "p. 217; x.ix.xiii-p2"
      },
      {
        "id": "anathematism-12",
        "title": "Anathematism XII",
        "text": "Whosoever shall not recognize that the Word of God suffered in the flesh, that he was crucified in the flesh, and that likewise in that same flesh he tasted death and that he is become the first-begotten of the dead, for, as he is God, he is the life and it is he that giveth life: let him be anathema.",
        "locator": "p. 217; x.ix.xiv-p2"
      }
    ]
  },
  {
    "id": "council-ephesus-decree",
    "ownerId": "ephesus",
    "title": "Decree concerning Nestorius",
    "category": "decree",
    "completeness": "complete",
    "editionId": "npnf2-xiv-1900",
    "locator": "p. 218",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n259/mode/1up",
    "notes": "The council’s sentence, as printed from its acts. Historical polemical language is retained.",
    "sections": [
      {
        "id": "text",
        "title": "Text",
        "text": "As, in addition to other things, the impious Nestorius has not obeyed our citation, and did not receive the holy bishops who were sent by us to him, we were compelled to examine his ungodly doctrines. We discovered that he had held and published impious doctrines in his letters and treatises, as well as in discourses which he delivered in this city, and which have been testified to. Compelled thereto by the canons and by the letter (ἀναγκαίως κατεπειχθέντες ἀπό τε τῶν κανόνων, καὶ ἐκ τὴς ἐπιστολῆς, κ.τ.λ.) of our most holy father and fellow-servant Cœlestine, the Roman bishop, we have come, with many tears, to this sorrowful sentence against him, namely, that our Lord Jesus Christ, whom he has blasphemed, decrees by the holy Synod that Nestorius be excluded from the episcopal dignity, and from all priestly communion.",
        "locator": "p. 218; x.xi-p3"
      }
    ]
  },
  {
    "id": "council-ephesus-canons",
    "ownerId": "ephesus",
    "title": "Eight canons of Ephesus",
    "category": "canons",
    "completeness": "complete",
    "editionId": "npnf2-xiv-1900",
    "locator": "pp. 225–235",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n266/mode/1up",
    "notes": "The council’s circular preamble and eight received canons.",
    "sections": [
      {
        "id": "preamble",
        "title": "Preamble",
        "text": "The holy and ecumenical Synod, gathered together in Ephesus by the decree of our most religious Emperors, to the bishops, presbyters, deacons, and all the people in every province and city:\n\nWhen we had assembled, according to the religious decree [of the Emperors], in the Metropolis of Ephesus, certain persons, a little more than thirty in number, withdrew from amongst us, having for the leader of their schism John, Bishop of Antioch. Their names are as follows: first, the said John of Antioch in Syria, John of Damascus, Alexander of Apamea, Alexander of Hierapolis, Himerius of Nicomedia, Fritilas of Heraclea, Helladius of Tarsus, Maximin of Anazarbus, Theodore of Marcianopolis, Peter of Trajanopolis, Paul of Emissa, Polychronius of Heracleopolis, Euthyrius of Tyana, Meletius of Neocæsarea, Theodoret of Cyrus, Apringius of Chalcedon, Macarius of Laodicea Magna, Zosys of Esbus, Sallust of Corycus in Cilicia, Hesychius of Castabala in Cilicia, Valentine of Mutloblaca, Eustathius of Parnassus, Philip of Theodosia, and Daniel, and Dexianus, and Julian, and Cyril, and Olympius, and Diogenes, Polius, Theophanes of Philadelphia, Trajan of Augusta, Aurelius of Irenopolis, Mysæus of Aradus, Helladius of Ptolemais. These men, having no privilege of ecclesiastical communion on the ground of a priestly authority, by which they could injure or benefit any persons; since some of them had already been deposed; and since from their refusing to join in our decree against Nestorius, it was manifestly evident to all men that they were all promoting the opinions of Nestorius and Celestius; the Holy Synod, by one common decree, deposed them from all ecclesiastical communion, and deprived them of all their priestly power by which they might injure or profit any persons.",
        "locator": "p. 225; x.xvi.i-p4, x.xvi.i-p5"
      },
      {
        "id": "canon-01",
        "title": "Canon I",
        "text": "Whereas it is needful that they who were detained from the holy Synod and remained in their own district or city, for any reason, ecclesiastical or personal, should not be ignorant of the matters which were thereby decreed; we, therefore, notify your holiness and charity that if any Metropolitan of a Province, forsaking the holy and Ecumenical Synod, has joined the assembly of the apostates, or shall join the same hereafter; or, if he has adopted, or shall hereafter adopt, the doctrines of Celestius, he has no power in any way to do anything in opposition to the bishops of the province, since he is already cast forth from all ecclesiastical communion and made incapable of exercising his ministry; but he shall himself be subject in all things to those very bishops of the province and to the neighbouring orthodox metropolitans, and shall be degraded from his episcopal rank.",
        "locator": "p. 225; x.xvi.ii-p2"
      },
      {
        "id": "canon-02",
        "title": "Canon II",
        "text": "If any provincial bishops were not present at the holy Synod and have joined or attempted to join the apostacy; or if, after subscribing the deposition of Nestorius, they went back into the assembly of apostates; these men, according to the decree of the holy Synod, are to be deposed from the priesthood and degraded from their rank.",
        "locator": "p. 228; x.xvi.iv-p2"
      },
      {
        "id": "canon-03",
        "title": "Canon III",
        "text": "If any of the city or country clergy have been inhibited by Nestorius or his followers from the exercise of the priesthood, on account of their orthodoxy, we have declared it just that these should be restored to their proper rank. And in general we forbid all the clergy who adhere to the Orthodox and Ecumenical Synod in any way to submit to the bishops who have already apostatized or shall hereafter apostatize.",
        "locator": "p. 228; x.xvi.v-p2"
      },
      {
        "id": "canon-04",
        "title": "Canon IV",
        "text": "If any of the clergy should fall away, and publicly or privately presume to maintain the doctrines of Nestorius or Celestius, it is declared just by the holy Synod that these also should be deposed.",
        "locator": "p. 229; x.xvi.vi-p2"
      },
      {
        "id": "canon-05",
        "title": "Canon V",
        "text": "If any have been condemned for evil practices by the holy Synod, or by their own bishops; and if, with his usual lack of discrimination, Nestorius (or his followers) has attempted, or shall hereafter attempt, uncanonically to restore such persons to communion and to their former rank, we have declared that they shall not be profited thereby, but shall remain deposed nevertheless.",
        "locator": "p. 230; x.xvi.viii-p2"
      },
      {
        "id": "canon-06",
        "title": "Canon VI",
        "text": "Likewise, if any should in any way attempt to set aside the orders in each case made by the holy Synod at Ephesus, the holy Synod decrees that, if they be bishops or clergymen, they shall absolutely forfeit their office; and, if laymen, that they shall be excommunicated.",
        "locator": "p. 230; x.xvi.ix-p2"
      },
      {
        "id": "canon-07",
        "title": "Canon VII",
        "text": "When these things had been read, the holy Synod decreed that it is unlawful for any man to bring forward, or to write, or to compose a different (ἑτέραν) Faith as a rival to that established by the holy Fathers assembled with the Holy Ghost in Nicæa.\n\nBut those who shall dare to compose a different faith, or to introduce or offer it to persons desiring to turn to the acknowledgment of the truth, whether from Heathenism or from Judaism, or from any heresy whatsoever, shall be deposed, if they be bishops or clergymen; bishops from the episcopate and clergymen from the clergy; and if they be laymen, they shall be anathematized.\n\nAnd in like manner, if any, whether bishops, clergymen, or laymen, should be discovered to hold or teach the doctrines contained in the Exposition introduced by the Presbyter Charisius concerning the Incarnation of the Only-Begotten Son of God, or the abominable and profane doctrines of Nestorius, which are subjoined, they shall be subjected to the sentence of this holy and ecumenical Synod. So that, if it be a bishop, he shall be removed from his bishopric and degraded; if it be a clergyman, he shall likewise be stricken from the clergy; and if it be a layman, he shall be anathematized, as has been afore said.",
        "locator": "p. 231; x.xvi.x-p2, x.xvi.x-p3, x.xvi.x-p4"
      },
      {
        "id": "canon-08",
        "title": "Canon VIII",
        "text": "Our brother bishop Rheginus, the beloved of God, and his fellow beloved of God bishops, Zeno and Evagrius, of the Province of Cyprus, have reported to us an innovation which has been introduced contrary to the ecclesiastical constitutions and the Canons of the Holy Apostles, and which touches the liberties of all. Wherefore, since injuries affecting all require the more attention, as they cause the greater damage, and particularly when they are transgressions of an ancient custom; and since those excellent men, who have petitioned the Synod, have told us in writing and by word of mouth that the Bishop of Antioch has in this way held ordinations in Cyprus; therefore the Rulers of the holy churches in Cyprus shall enjoy, without dispute or injury, according to the Canons of the blessed Fathers and ancient custom, the right of performing for themselves the ordination of their excellent Bishops. The same rule shall be observed in the other dioceses and provinces everywhere, so that none of the God beloved Bishops shall assume control of any province which has not heretofore, from the very beginning, been under his own hand or that of his predecessors. But if any one has violently taken and subjected [a Province], he shall give it up; lest the Canons of the Fathers be transgressed; or the vanities of worldly honour be brought in under pretext of sacred office; or we lose, without knowing it, little by little, the liberty which Our Lord Jesus Christ, the Deliverer of all men, hath given us by his own Blood.\n\nWherefore, this holy and ecumenical Synod has decreed that in every province the rights which heretofore, from the beginning, have belonged to it, shall be preserved to it, according to the old prevailing custom, unchanged and uninjured: every Metropolitan having permission to take, for his own security, a copy of these acts. And if any one shall bring forward a rule contrary to what is here determined, this holy and ecumenical Synod unanimously decrees that it shall be of no effect.",
        "locator": "pp. 234–235; x.xvi.xii-p2, x.xvi.xii-p3"
      }
    ]
  },
  {
    "id": "council-chalcedon-definition",
    "ownerId": "chalcedon",
    "title": "Definition of faith",
    "category": "definition",
    "completeness": "excerpt",
    "editionId": "npnf2-xiv-1900",
    "locator": "pp. 262–265",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n303/mode/1up",
    "notes": "The definition as printed by Percival, with its two earlier creeds abbreviated by the historical editor (“etc.”); the doctrinal definition itself is present.",
    "sections": [
      {
        "id": "paragraph-01",
        "title": "Paragraph 1",
        "text": "The holy, great, and ecumenical synod, assembled by the grace of God and the command of our most religious and Christian Emperors, Marcian and Valentinian, Augusti, at Chalcedon, the metropolis of the Bithynian Province, in the martyry of the holy and victorious martyr Euphemia, has decreed as follows:",
        "locator": "p. 262; xi.xiii-p3"
      },
      {
        "id": "paragraph-02",
        "title": "Paragraph 2",
        "text": "Our Lord and Saviour Jesus Christ, when strengthening the knowledge of the Faith in his disciples, to the end that no one might disagree with his neighbour concerning the doctrines of religion, and that the proclamation of the truth might be set forth equally to all men, said, “My peace I leave with you, my peace I give unto you.” But, since the evil one does not desist from sowing tares among the seeds of godliness, but ever invents some new device against the truth; therefore the Lord, providing, as he ever does, for the human race, has raised up this pious, faithful, and zealous Sovereign, and has called together unto him from all parts the chief rulers of the priesthood; so that, the grace of Christ our common Lord inspiring us, we may cast off every plague of falsehood from the sheep of Christ, and feed them with the tender leaves of truth. And this have we done with one unanimous consent, driving away erroneous doctrines and renewing the unerring faith of the Fathers, publishing to all men the Creed of the Three Hundred and Eighteen, and to their number adding, as their peers, the Fathers who have received the same summary of religion. Such are the One Hundred and Fifty holy Fathers who afterwards assembled in the great Constantinople and ratified the same faith. Moreover, observing the order and every form relating to the faith, which was observed by the holy synod formerly held in Ephesus, of which Celestine of Rome and Cyril of Alexandria, of holy memory, were the leaders, we do declare that the exposition of the right and blameless faith made by the Three Hundred and Eighteen holy and blessed Fathers, assembled at Nice in the reign of Constantine of pious memory, shall be pre-eminent: and that those things shall be of force also, which were decreed by the One Hundred and Fifty holy Fathers at Constantinople, for the uprooting of the heresies which had then sprung up, and for the confirmation of the same Catholic and Apostolic Faith of ours.",
        "locator": "pp. 262–263; xi.xiii-p4"
      },
      {
        "id": "paragraph-03",
        "title": "Paragraph 3",
        "text": "The Creed of the three hundred and eighteen Fathers at Nice.",
        "locator": "p. 263; xi.xiii-p5"
      },
      {
        "id": "paragraph-04",
        "title": "Paragraph 4",
        "text": "We believe in one God, etc.",
        "locator": "p. 263; xi.xiii-p6"
      },
      {
        "id": "paragraph-05",
        "title": "Paragraph 5",
        "text": "Item, the Creed of the one hundred and fifty holy Fathers who were assembled at Constantinople.",
        "locator": "p. 263; xi.xiii-p7"
      },
      {
        "id": "paragraph-06",
        "title": "Paragraph 6",
        "text": "We believe in one God, etc.",
        "locator": "p. 263; xi.xiii-p8"
      },
      {
        "id": "paragraph-07",
        "title": "Paragraph 7",
        "text": "This wise and salutary formula of divine grace sufficed for the perfect knowledge and confirmation of religion; for it teaches the perfect [doctrine] concerning Father, Son, and Holy Ghost, and sets forth the Incarnation of the Lord to them that faithfully receive it. But, forasmuch as persons undertaking to make void the preaching of the truth have through their individual heresies given rise to empty babblings; some of them daring to corrupt the mystery of the Lord’s incarnation for us and refusing [to use] the name Mother of God (Θεοτόκος) in reference to the Virgin, while others, bringing in a confusion and mixture, and idly conceiving that the nature of the flesh and of the Godhead is all one, maintaining that the divine Nature of the Only Begotten is, by mixture, capable of suffering; therefore this present holy, great, and ecumenical synod, desiring to exclude every device against the Truth, and teaching that which is unchanged from the beginning, has at the very outset decreed that the faith of the Three Hundred and Eighteen Fathers shall be preserved inviolate. And on account of them that contend against the Holy Ghost, it confirms the doctrine afterwards delivered concerning the substance of the Spirit by the One Hundred and Fifty holy Fathers who assembled in the imperial City; which doctrine they declared unto all men, not as though they were introducing anything that had been lacking in their predecessors, but in order to explain through written documents their faith concerning the Holy Ghost against those who were seeking to destroy his sovereignty. And, on account of those who have taken in hand to corrupt the mystery of the dispensation [i.e. the Incarnation] and who shamelessly pretend that he who was born of the holy Virgin Mary was a mere man, it receives the synodical letters of the Blessed Cyril, Pastor of the Church of Alexandria, addressed to Nestorius and the Easterns, judging them suitable, for the refutation of the frenzied folly of Nestorius, and for the instruction of those who long with holy ardour for a knowledge of the saving symbol. And, for the confirmation of the orthodox doctrines, it has rightly added to these the letter of the President of the great and old Rome, the most blessed and holy Archbishop Leo, which was addressed to Archbishop Flavian of blessed memory, for the removal of the false doctrines of Eutyches, judging them to be agreeable to the confession of the great Peter, and as it were a common pillar against misbelievers. For it opposes those who would rend the mystery of the dispensation into a Duad of Sons; it repels from the sacred assembly those who dare to say that the Godhead of the Only Begotten is capable of suffering; it resists those who imagine a mixture or confusion of the two natures of Christ; it drives away those who fancy his form of a servant is of an heavenly or some substance other than that which was taken of us, and it anathematizes those who foolishly talk of two natures of our Lord before the union, conceiving that after the union there was only one.",
        "locator": "pp. 263–264; xi.xiii-p9"
      },
      {
        "id": "paragraph-08",
        "title": "Paragraph 8",
        "text": "Following the holy Fathers we teach with one voice that the Son [of God] and our Lord Jesus Christ is to be confessed as one and the same [Person], that he is perfect in Godhead and perfect in manhood, very God and very man, of a reasonable soul and [human] body consisting, consubstantial with the Father as touching his Godhead, and consubstantial with us as touching his manhood; made in all things like unto us, sin only excepted; begotten of his Father before the worlds according to his Godhead; but in these last days for us men and for our salvation born [into the world] of the Virgin Mary, the Mother of God according to his manhood. This one and the same Jesus Christ, the only-begotten Son [of God] must be confessed to be in two natures, unconfusedly, immutably, indivisibly, inseparably [united], and that without the distinction of natures being taken away by such union, but rather the peculiar property of each nature being preserved and being united in one Person and subsistence, not separated or divided into two persons, but one and the same Son and only-begotten, God the Word, our Lord Jesus Christ, as the Prophets of old time have spoken concerning him, and as the Lord Jesus Christ hath taught us, and as the Creed of the Fathers hath delivered to us.",
        "locator": "pp. 264–265; xi.xiii-p10"
      },
      {
        "id": "paragraph-09",
        "title": "Paragraph 9",
        "text": "These things, therefore, having been expressed by us with the greatest accuracy and attention, the holy Ecumenical Synod defines that no one shall be suffered to bring forward a different faith (ἑτέραν πίστιν), nor to write, nor to put together, nor to excogitate, nor to teach it to others. But such as dare either to put together another faith, or to bring forward or to teach or to deliver a different Creed (ἕτερον σύμβολον) to as wish to be converted to the knowledge of the truth, from the Gentiles, or Jews or any heresy whatever, if they be Bishops or clerics let them be deposed, the Bishops from the Episcopate, and the clerics from the clergy; but if they be monks or laics: let them be anathematized.",
        "locator": "p. 265; xi.xiii-p12"
      }
    ]
  },
  {
    "id": "council-chalcedon-tome",
    "ownerId": "chalcedon",
    "title": "Tome of Leo to Flavian",
    "category": "letter",
    "completeness": "complete",
    "editionId": "npnf2-xiv-1900",
    "locator": "pp. 254–258",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n295/mode/1up",
    "notes": "Leo’s Letter 28, read at Chalcedon; it is a papal letter, not a council-authored decree. Translation as printed by Percival.",
    "sections": [
      {
        "id": "paragraph-01",
        "title": "Paragraph 1",
        "text": "Leo [the bishop] to his [most] dear brother Flavian.",
        "locator": "p. 254; xi.vii-p4"
      },
      {
        "id": "paragraph-02",
        "title": "Paragraph 2",
        "text": "Having read your Affection’s letter, the late arrival of which is matter of surprise to us, and having gone through the record of the proceedings of the bishops, we have now, at last, gained a clear view of the scandal which has risen up among you, against the integrity of the faith; and what at first seemed obscure has now been elucidated and explained. By this means Eutyches, who seemed to be deserving of honour under the title of Presbyter, is now shown to be exceedingly thoughtless and sadly inexperienced, so that to him also we may apply the prophet’s words, “He refused to understand in order to act well: he meditated unrighteousness on his bed.” What, indeed, is more unrighteous than to entertain ungodly thoughts, and not to yield to persons wiser and more learned? But into this folly do they fall who, when hindered by some obscurity from apprehending the truth, have recourse, not to the words of the Prophets, not to the letters of the Apostles, nor to the authority of the Gospels, but to themselves; and become teachers of error, just because they have not been disciples of the truth. For what learning has he received from the sacred pages of the New and the Old Testament, who does not so much as understand the very beginning of the Creed? And that which, all the world over, is uttered by the voices of all applicants for regeneration, is still not grasped by the mind of this aged man. If, then, he knew not what he ought to think about the Incarnation of the Word of God, and was not willing, for the sake of obtaining the light of intelligence, to make laborious search through the whole extent of the Holy Scriptures, he should at least have received with heedful attention that general Confession common to all, whereby the whole body of the faithful profess that they “believe in God the Father Almighty, and in Jesus Christ his only Son our Lord, who was born of the Holy Ghost and the Virgin Mary.” By which three clauses the engines of almost all heretics are shattered. For when God is believed to be both “Almighty” and “Father,” it is proved that the Son is everlasting together with himself, differing in nothing from the Father, because he was born as “God from God,” Almighty from Almighty, Coeternal from Eternal; not later in time, not inferior in power, not unlike him in glory, not divided from him in essence, but the same Only-begotten and Everlasting Son of an Everlasting Parent was “born of the Holy Ghost and the Virgin Mary.” This birth in time in no way detracted from, in no way added to, that divine and everlasting birth; but expended itself wholly in the work of restoring man, who had been deceived; so that it might both overcome death, and by its power “destroy the devil who had the power of death.” For we could not have overcome the author of sin and of death, unless he who could neither be contaminated by sin, nor detained by death, had taken upon himself our nature, and made it his own. For, in fact, he was “conceived of the Holy Ghost” within the womb of a Virgin Mother, who bore him as she had conceived him, without loss of virginity. But if he (Eutyches) was not able to obtain a true conception from this pure fountain of Christian faith because by his own blindness he had darkened for himself the brightness of a truth so clear, he should have submitted himself to the Evangelist’s teaching; and after reading what Matthew says, “The book of the generation of Jesus Christ, the Son of David, the Son of Abraham,” he should also have sought instruction from the Apostle’s preaching; and after reading in the Epistle to the Romans, “Paul, a servant of Jesus Christ, called an Apostle, separated unto the gospel of God, which he had promised before by the prophets in the Holy Scriptures, concerning his Son, who was made unto him of the seed of David according to the flesh,” he should have bestowed some devout study on the pages of the Prophets; and finding that God’s promise said to Abraham, “in thy seed shall all nations be blessed,” in order to avoid all doubt as to the proper meaning of this “seed,” he should have attended to the Apostle’s words, “To Abraham and to his seed were the promises made. He saith not, ‘and to seeds,’ as in the case of many, but as in the case of one, ‘and to thy seed,’ which is Christ.” He should also have apprehended with his inward ear the declaration of Isaiah, “Behold, a Virgin shall conceive and bear a Son, and they shall call his name Emmanuel, which is, being interpreted, God with us;” and should have read with faith the words of the same prophet, “Unto us a Child has been born, unto us a Son has been given, whose power is on his shoulder; and they shall call his name Angel of great counsel, Wonderful, Counsellor, Strong God, Prince of Peace, Father of the age to come.” And he should not have spoken idly to the effect that the Word was in such a sense made flesh, that the Christ who was brought forth from the Virgin’s womb had the form of a man, and had not a body really derived from his Mother’s body. Possibly his reason for thinking that our Lord Jesus Christ was not of our nature was this—that the Angel who was sent to the blessed and ever Virgin Mary said, “The Holy Ghost shall come upon thee, and the power of the Highest shall overshadow thee, and therefore also that holy thing which shall be born of thee shall be called the Son of God;” as if, because the Virgin’s conception was caused by a divine act, therefore the flesh of him whom she conceived was not of the nature of her who conceived him. But we are not to understand that “generation,” peerlessly wonderful, and wonderfully peerless, in such a sense as that the newness of the mode of production did away with the proper character of the kind. For it was the Holy Ghost who gave fecundity to the Virgin, but it was from a body that a real body was derived; and “when Wisdom was building herself a house,” the “Word was made flesh, and dwelt among us,” that is, in that flesh which he assumed from a human being, and which he animated with the spirit of rational life.",
        "locator": "pp. 254–255; xi.vii-p5"
      },
      {
        "id": "paragraph-03",
        "title": "Paragraph 3",
        "text": "Accordingly while the distinctness of both natures and substances was preserved, and both met in one Person, lowliness was assumed by majesty, weakness by power, mortality by eternity; and, in order to pay the debt of our condition, the inviolable nature was united to the passible, so that as the appropriate remedy for our ills, one and the same “Mediator between God and man, the Man Christ Jesus,” might from one element be capable of dying and also from the other be incapable. Therefore in the entire and perfect nature of very man was born very God, whole in what was his, whole in what was ours. By “ours” we mean what the Creator formed in us at the beginning and what he assumed in order to restore; for of that which the deceiver brought in, and man, thus deceived, admitted, there was not a trace in the Saviour; and the fact that he took on himself a share in our infirmities did not make him a partaker in our transgressions. He assumed “the form of a servant” without the defilement of sin, enriching what was human, not impairing what was divine: because that “emptying of himself,” whereby the Invisible made himself visible, and the Creator and Lord of all things willed to be one among mortals, was a stooping down in compassion, not a failure of power. Accordingly, the same who, remaining in the form of God, made man, was made man in the form of a servant. For each of the natures retains its proper character without defect; and as the form of God does not take away the form of a servant, so the form of a servant does not impair the form of God. For since the devil was glorying in the fact that man, deceived by his craft, was bereft of divine gifts and, being stripped of his endowment of immortality, had come under the grievous sentence of death, and that he himself, amid his miseries, had found a sort of consolation in having a transgressor as his companion, and that God, according to the requirements of the principle of justice, had changed his own resolution in regard to man, whom he had created in so high a position of honour; there was need of a dispensation of secret counsel, in order that the unchangeable God, whose will could not be deprived of its own benignity, should fulfil by a more secret mystery his original plan of loving kindness toward us, and that man, who had been led into fault by the wicked subtlety of the devil, should not perish contrary to God’s purpose. Accordingly, the Son of God, descending from his seat in heaven, and not departing from the glory of the Father, enters this lower world, born after a new order, by a new mode of birth. After a new order; because he who in his own sphere is invisible, became visible in ours; He who could not be enclosed in space, willed to be enclosed; continuing to be before times, he began to exist in time; the Lord of the universe allowed his infinite majesty to be overshadowed, and took upon him the form of a servant; the impassible God did not disdain to be passible Man and the immortal One to be subjected to the laws of death. And born by a new mode of birth; because inviolate virginity, while ignorant of concupiscence, supplied the matter of his flesh. What was assumed from the Lord’s mother was nature, not fault; nor does the wondrousness of the nativity of our Lord Jesus Christ, as born of a Virgin’s womb, imply that his nature is unlike ours. For the selfsame who is very God, is also very man; and there is no illusion in this union, while the lowliness of man and the loftiness of Godhead meet together. For as “God” is not changed by the compassion [exhibited], so “Man” is not consumed by the dignity [bestowed]. For each “form” does the acts which belong to it, in communion with the other; the Word, that is, performing what belongs to the Word, and the flesh carrying out what belongs to the flesh; the one of these shines out in miracles, the other succumbs to injuries. And as the Word does not withdraw from equality with the Father in glory, so the flesh does not abandon the nature of our kind. For, as we must often be saying, he is one and the same, truly Son of God, and truly Son of Man. God, inasmuch as “in the beginning was the Word, and the Word was with God, and the Word was God.” Man, inasmuch as “the Word was made flesh, and dwelt among us.” God, inasmuch as “all things were made by him, and without him nothing was made.” Man, inasmuch as he was “made of a woman, made under the law.” The nativity of the flesh is a manifestation of human nature; the Virgin’s child-bearing is an indication of Divine power. The infancy of the Babe is exhibited by the humiliation of swaddling clothes: the greatness of the Highest is declared by the voices of angels. He whom Herod impiously designs to slay is like humanity in its beginnings; but he whom the Magi rejoice to adore on their knees is Lord of all. Now when he came to the baptism of John his forerunner, lest the fact that the Godhead was covered with a veil of flesh should be concealed, the voice of the Father spake in thunder from heaven, “This is my beloved Son, in whom I am well pleased.” Accordingly, he who, as man, is tempted by the devil’s subtlety, is the same to whom, as God, angels pay duteous service. To hunger, to thirst, to be weary, and to sleep, is evidently human. But to satisfy five thousand men with five loaves, and give to the Samaritan woman that living water, to draw which can secure him that drinks of it from ever thirsting again; to walk on the surface of the sea with feet that sink not, and by rebuking the storm to bring down the “uplifted waves,” is unquestionably Divine. As then—to pass by many points —it does not belong to the same nature to weep with feelings of pity over a dead friend and, after the mass of stone had been removed from the grave where he had lain four days, by a voice of command to raise him up to life again; or to hang on the wood, and to make all the elements tremble after daylight had been turned into night; or to be transfixed with nails, and to open the gates of paradise to the faith of the robber; so it does not belong to the same nature to say, “I and the Father are one,” and to say, “the Father is greater than I.” For although in the Lord Jesus Christ there is one Person of God and man, yet that whereby contumely attaches to both is one thing, and that whereby glory attaches to both is another; for from what belongs to us he has that manhood which is inferior to the Father; while from the Father he has equal Godhead with the Father. Accordingly, on account of this unity of Person which is to be understood as existing in both the natures, we read, on the one hand, that “the Son of Man came down from heaven,” inasmuch as the Son of God took flesh from that Virgin of whom he was born; and on the other hand, the Son of God is said to have been crucified and buried, inasmuch as he underwent this, not in his actual Godhead; wherein the Only-begotten is coeternal and consubstantial with the Father, but in the weakness of human nature. Wherefore we all, in the very Creed, confess that “the only-begotten Son of God was crucified and buried,” according to that saying of the Apostle, “for if they had known it, they would not have crucified the Lord of Majesty.”",
        "locator": "pp. 255–257; xi.vii-p7"
      },
      {
        "id": "paragraph-04",
        "title": "Paragraph 4",
        "text": "But when our Lord and Saviour himself was by his questions instructing the faith of the disciples, he said, “Whom do men say that I the Son of Man am?” And when they had mentioned various opinions held by others, he said, “But whom say ye that I am?” that is, “I who am Son of Man, and whom you see in the form of a servant, and in reality of flesh, whom say ye that I am?” Whereupon the blessed Peter, as inspired by God, and about to benefit all nations by his confession, said, “Thou art the Christ, the Son of the living God.” Not undeservedly, therefore, was he pronounced blessed by the Lord, and derived from the original Rock that solidity which belonged both to his virtue and to his name, who through revelation from the Father confessed the selfsame to be both the Son of God and the Christ; because one of these truths, accepted without the other, would not profit unto salvation, and it was equally dangerous to believe the Lord Jesus Christ to be merely God and not man, or merely man and not God. But after the resurrection of the Lord—which was in truth the resurrection of a real body, for no other person was raised again than he who had been crucified and had died—what else was accomplished during that interval of forty days than to make our faith entire and clear of all darkness? For while he conversed with his disciples, and dwelt with them, and ate with them, and allowed himself to be handled with careful and inquisitive touch by those who were under the influence of doubt, for this end he came in to the disciples when the doors were shut, and by his breath gave them the Holy Ghost, and opened the secrets of Holy Scripture after bestowing on them the light of intelligence, and again in his selfsame person showed to them the wound in the side, the prints of the nails, and all the flesh tokens of the Passion, saying, “Behold my hands and my feet, that it is I myself; handle me and see, for a spirit hath not flesh and bones, as ye see me have:” that the properties of the Divine and the human nature might be acknowledged to remain in him without causing a division, and that we might in such sort know that the Word is not what the flesh is, as to confess that the one Son of God is both Word and flesh. On which mystery of the faith this Eutyches must be regarded as unhappily having no hold, who does not recognise our nature to exist in the Only-begotten Son of God, either by way of the lowliness of mortality, or of the glory of resurrection. Nor has he been overawed by the declaration of the blessed Apostle and Evangelist John, saying, “Every spirit that confesseth that Jesus Christ has come in the flesh is of God; and every spirit which dissolveth Jesus is not of God, and this is Antichrist.” Now what is to dissolve Jesus, but to separate the human nature from him, and to make void by shameless inventions that mystery by which alone we have been saved? Moreover, being in the dark as to the nature of Christ’s body, he must needs be involved in the like senseless blindness with regard to his Passion also. For if he does not think the Lord’s crucifixion to be unreal, and does not doubt that he really accepted suffering, even unto death, for the sake of the world’s salvation; as he believes in his death, let him acknowledge his flesh also, and not doubt that he whom he recognises as having been capable of suffering is also Man with a body like ours; since to deny his true flesh is also to deny his bodily sufferings. If then he accepts the Christian faith, and does not turn away his ear from the preaching of the Gospel, let him see what nature it was that was transfixed with nails and hung on the wood of the cross; and let him understand whence it was that, after the side of the Crucified had been pierced by the soldier’s spear, blood and water flowed out, that the Church of God might be refreshed both with a Laver and with a Cup. Let him listen also to the blessed Apostle Peter when he declares, that “sanctification by the Spirit” takes place through the “sprinkling of the blood of Christ,” and let him not give a mere cursory reading to the words of the same Apostle, “Knowing that ye were not redeemed with corruptible things, as silver and gold, from your vain way of life received by tradition from your fathers, but with the precious blood of Jesus Christ as of a Lamb without blemish and without spot.” Let him also not resist the testimony of Blessed John the Apostle, “And the blood of Jesus the Son of God cleanseth us from all sin.” And again, “This is the victory which overcometh the world, even our faith;” and, “who is he that overcometh the world, but he that believeth that Jesus is the Son of God? This is he that came by water and blood, even Jesus Christ; not in water only, but in water and blood; and it is the Spirit that beareth witness, because the Spirit is truth. For there are three that bear witness—the Spirit, the water, and the blood; and the three are one.” That is, the Spirit of sanctification, and the blood of redemption, and the water of baptism; which three things are one, and remain undivided, and not one of them is disjoined from connection with the others; because the Catholic Church lives and advances by this faith, that Christ Jesus we should believe neither manhood to exist without true Godhead, nor Godhead without true manhood. But when Eutyches, on being questioned in your examination of him, answered, “I confess that our Lord was of two natures before the union, but after the union I confess one nature;” I am astonished that so absurd and perverse a profession as this of his was not rebuked by a censure on the part of any of his judges, and that an utterance extremely foolish and extremely blasphemous was passed over, just as if nothing had been heard which could give offence: seeing that it is as impious to say that the Only-begotten Son of God was of two natures before the Incarnation as it is shocking to affirm that, since the Word became flesh, there has been in him one nature only. But lest Eutyches should think that what he said was correct, or was tolerable, because it was not confuted by any assertion of yours, we exhort your earnest solicitude, dearly beloved brother, to see that, if by God’s merciful inspiration the case is brought to a satisfactory issue, the inconsiderate and inexperienced man be cleansed also from this pestilent notion of his; seeing that, as the record of the proceedings has clearly shown, he had fairly begun to abandon his own opinion when on being driven into a corner by authoritative words of yours, he professed himself ready to say what he had not said before, and to give his adhesion to that faith from which he had previously stood aloof. But when he would not consent to anathematize the impious dogma you understood, brother, that he continued in his own misbelief, and deserved to receive sentence of condemnation. For which if he grieves sincerely and to good purpose, and understands, even though too late, how properly the Episcopal authority has been put in motion, or if, in order to make full satisfaction, he shall condemn viva voce, and under his own hand, all that he has held amiss, no compassion, to whatever extent, which can be shown him when he has been set right, will be worthy of blame, for our Lord, the true and good Shepherd, who laid down his life for his sheep, and who came to save men’s souls and not to destroy them, wills us to imitate his own loving kindness; so that justice should indeed constrain those who sin, but mercy should not reject those who are converted. For then indeed is the true faith defended with the best results, when a false opinion is condemned even by those who have followed it. But in order that the whole matter may be piously and faithfully carried out, we have appointed our brethren, Julius, Bishop, and Reatus, Presbyter (of the title of St. Clement) and also my son Hilarus, Deacon, to represent us; and with them we have associated Dulcitius, our Notary, of whose fidelity we have had good proof: trusting that the Divine assistance will be with you, so that he who has gone astray may be saved by condemning his own unsound opinion. May God keep you in good health, dearly beloved brother. Given on the Ides of June, in the Consulate of the illustrious men, Asterius and Protogenes.",
        "locator": "pp. 257–258; xi.vii-p8"
      }
    ]
  },
  {
    "id": "council-chalcedon-canons",
    "ownerId": "chalcedon",
    "title": "Canons I–XXVIII of Chalcedon",
    "category": "canons",
    "completeness": "complete",
    "editionId": "npnf2-xiv-1900",
    "locator": "pp. 267–287",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n308/mode/1up",
    "notes": "Canon XXVIII on Constantinople’s privileges was disputed and not ratified by Pope Leo I. Inclusion records its transmission, not uniform reception.",
    "sections": [
      {
        "id": "canon-01",
        "title": "Canon I",
        "text": "We have judged it right that the canons of the Holy Fathers made in every synod even until now, should remain in force.",
        "locator": "p. 267; xi.xviii.i-p3"
      },
      {
        "id": "canon-02",
        "title": "Canon II",
        "text": "If any Bishop should ordain for money, and put to sale a grace which cannot be sold, and for money ordain a bishop, or chorepiscopus, or presbyters, or deacons, or any other of those who are counted among the clergy; or if through lust of gain he should nominate for money a steward, or advocate, or prosmonarius, or any one whatever who is on the roll of the Church, let him who is convicted of this forfeit his own rank; and let him who is ordained be nothing profited by the purchased ordination or promotion; but let him be removed from the dignity or charge he has obtained for money. And if any one should be found negotiating such shameful and unlawful transactions, let him also, if he is a clergyman, be deposed from his rank, and if he is a layman or monk, let him be anathematized.",
        "locator": "p. 268; xi.xviii.ii-p2"
      },
      {
        "id": "canon-03",
        "title": "Canon III",
        "text": "It has come to [the knowledge of] the holy Synod that certain of those who are enrolled among the clergy have, through lust of gain, become hirers of other men’s possessions, and make contracts pertaining to secular affairs, lightly esteeming the service of God, and slip into the houses of secular persons, whose property they undertake through covetousness to manage. Wherefore the great and holy Synod decrees that henceforth no bishop, clergyman, nor monk shall hire possessions, or engage in business, or occupy himself in worldly engagements, unless he shall be called by the law to the guardianship of minors, from which there is no escape; or unless the bishop of the city shall commit to him the care of ecclesiastical business, or of unprovided orphans or widows and of persons who stand especially in need of the Church’s help, through the fear of God. And if any one shall hereafter transgress these decrees, he shall be subjected to ecclesiastical penalties.",
        "locator": "p. 269; xi.xviii.iii-p2"
      },
      {
        "id": "canon-04",
        "title": "Canon IV",
        "text": "Let those who truly and sincerely lead the monastic life be counted worthy of becoming honour; but, forasmuch as certain persons using the pretext of monasticism bring confusion both upon the churches and into political affairs by going about promiscuously in the cities, and at the same time seeking to establish Monasteries for themselves; it is decreed that no one anywhere build or found a monastery or oratory contrary to the will of the bishop of the city; and that the monks in every city and district shall be subject to the bishop, and embrace a quiet course of life, and give themselves only to fasting and prayer, remaining permanently in the places in which they were set apart; and they shall meddle neither in ecclesiastical nor in secular affairs, nor leave their own monasteries to take part in such; unless, indeed, they should at any time through urgent necessity be appointed thereto by the bishop of the city. And no slave shall be received into any monastery to become a monk against the will of his master. And if any one shall transgress this our judgment, we have decreed that he shall be excommunicated, that the name of God be not blasphemed. But the bishop of the city must make the needful provision for the monasteries.",
        "locator": "p. 270; xi.xviii.iv-p2"
      },
      {
        "id": "canon-05",
        "title": "Canon V",
        "text": "Concerning bishops or clergymen who go about from city to city, it is decreed that the canons enacted by the Holy Fathers shall still retain their force.",
        "locator": "p. 271; xi.xviii.v-p2"
      },
      {
        "id": "canon-06",
        "title": "Canon VI",
        "text": "Neither presbyter, deacon, nor any of the ecclesiastical order shall be ordained at large, nor unless the person ordained is particularly appointed to a church in a city or village, or to a martyry, or to a monastery. And if any have been ordained without a charge, the holy Synod decrees, to the reproach of the ordainer, that such an ordination shall be inoperative, and that such shall nowhere be suffered to officiate.",
        "locator": "p. 271; xi.xviii.vi-p2"
      },
      {
        "id": "canon-07",
        "title": "Canon VII",
        "text": "We have decreed that those who have once been enrolled among the clergy, or have been made monks, shall accept neither a military charge nor any secular dignity; and if they shall presume to do so and not repent in such wise as to turn again to that which they had first chosen for the love of God, they shall be anathematized.",
        "locator": "p. 272; xi.xviii.vii-p2"
      },
      {
        "id": "canon-08",
        "title": "Canon VIII",
        "text": "Let the clergy of the poor-houses, monasteries, and martyries remain under the authority of the bishops in every city according to the tradition of the holy Fathers; and let no one arrogantly cast off the rule of his own bishop; and if any shall contravene this canon in any way whatever, and will not be subject to their own bishop, if they be clergy, let them be subjected to canonical censure, and if they be monks or laymen, let them be excommunicated.",
        "locator": "p. 273; xi.xviii.viii-p2"
      },
      {
        "id": "canon-09",
        "title": "Canon IX",
        "text": "If any Clergyman have a matter against another clergyman, he shall not forsake his bishop and run to secular courts; but let him first lay open the matter before his own Bishop, or let the matter be submitted to any person whom each of the parties may, with the Bishop’s consent, select. And if any one shall contravene these decrees, let him be subjected to canonical penalties. And if a clergyman have a complaint against his own or any other bishop, let it be decided by the synod of the province. And if a bishop or clergyman should have a difference with the metropolitan of the province, let him have recourse to the Exarch of the Diocese, or to the throne of the Imperial City of Constantinople, and there let it be tried.",
        "locator": "p. 274; xi.xviii.ix-p2"
      },
      {
        "id": "canon-10",
        "title": "Canon X",
        "text": "It shall not be lawful for a clergyman to be at the same time enrolled in the churches of two cities, that is, in the church in which he was at first ordained, and in another to which, because it is greater, he has removed from lust of empty honour. And those who do so shall be returned to their own church in which they were originally ordained, and there only shall they minister. But if any one has heretofore been removed from one church to another, he shall not intermeddle with the affairs of his former church, nor with the martyries, almshouses, and hostels belonging to it. And if, after the decree of this great and ecumenical Synod, any shall dare to do any of these things now forbidden, the synod decrees that he shall be degraded from his rank.",
        "locator": "p. 275; xi.xviii.x-p2"
      },
      {
        "id": "canon-11",
        "title": "Canon XI",
        "text": "We have decreed that the poor and those needing assistance shall travel, after examination, with letters merely pacifical from the church, and not with letters commendatory, inasmuch as letters commendatory ought to be given only to persons who are open to suspicion.",
        "locator": "p. 276; xi.xviii.xi-p2"
      },
      {
        "id": "canon-12",
        "title": "Canon XII",
        "text": "It has come to our knowledge that certain persons, contrary to the laws of the Church, having had recourse to secular powers, have by means of imperial rescripts divided one Province into two, so that there are consequently two metropolitans in one province; therefore the holy Synod has decreed that for the future no such thing shall be attempted by a bishop, since he who shall undertake it shall be degraded from his rank. But the cities which have already been honoured by means of imperial letters with the name of metropolis, and the bishops in charge of them, shall take the bare title, all metropolitan rights being preserved to the true Metropolis.",
        "locator": "pp. 276–277; xi.xviii.xii-p2"
      },
      {
        "id": "canon-13",
        "title": "Canon XIII",
        "text": "Strange and unknown clergymen without letters commendatory from their own Bishop, are absolutely prohibited from officiating in another city.",
        "locator": "p. 278; xi.xviii.xiii-p2"
      },
      {
        "id": "canon-14",
        "title": "Canon XIV",
        "text": "Since in certain provinces it is permitted to the readers and singers to marry, the holy Synod has decreed that it shall not be lawful for any of them to take a wife that is heterodox. But those who have already begotten children of such a marriage, if they have already had their children baptized among the heretics, must bring them into the communion of the Catholic Church; but if they have not had them baptized, they may not hereafter baptize them among heretics, nor give them in marriage to a heretic, or a Jew, or a heathen, unless the person marrying the orthodox child shall promise to come over to the orthodox faith. And if any one shall transgress this decree of the holy synod, let him be subjected to canonical censure.",
        "locator": "p. 278; xi.xviii.xiv-p2"
      },
      {
        "id": "canon-15",
        "title": "Canon XV",
        "text": "A woman shall not receive the laying on of hands as a deaconess under forty years of age, and then only after searching examination. And if, after she has had hands laid on her and has continued for a time to minister, she shall despise the grace of God and give herself in marriage, she shall be anathematized and the man united to her.",
        "locator": "p. 279; xi.xviii.xv-p2"
      },
      {
        "id": "canon-16",
        "title": "Canon XVI",
        "text": "It is not lawful for a virgin who has dedicated herself to the Lord God, nor for monks, to marry; and if they are found to have done this, let them be excommunicated. But we decree that in every place the bishop shall have the power of indulgence towards them.",
        "locator": "p. 280; xi.xviii.xvi-p2"
      },
      {
        "id": "canon-17",
        "title": "Canon XVII",
        "text": "Outlying or rural parishes shall in every province remain subject to the bishops who now have jurisdiction over them, particularly if the bishops have peaceably and continuously governed them for the space of thirty years. But if within thirty years there has been, or is, any dispute concerning them, it is lawful for those who hold themselves aggrieved to bring their cause before the synod of the province. And if any one be wronged by his metropolitan, let the matter be decided by the exarch of the diocese or by the throne of Constantinople, as aforesaid. And if any city has been, or shall hereafter be newly erected by imperial authority, let the order of the ecclesiastical parishes follow the political and municipal example.",
        "locator": "p. 280; xi.xviii.xvii-p2"
      },
      {
        "id": "canon-18",
        "title": "Canon XVIII",
        "text": "The crime of conspiracy or banding together is utterly prohibited even by the secular law, and much more ought it to be forbidden in the Church of God. Therefore, if any, whether clergymen or monks, should be detected in conspiring or banding together, or hatching plots against their bishops or fellow-clergy, they shall by all means be deposed from their own rank.",
        "locator": "p. 281; xi.xviii.xviii-p2"
      },
      {
        "id": "canon-19",
        "title": "Canon XIX",
        "text": "Whereas it has come to our ears that in the provinces the Canonical Synods of Bishops are not held, and that on this account many ecclesiastical matters which need reformation are neglected; therefore, according to the canons of the holy Fathers, the holy Synod decrees that the bishops of every province shall twice in the year assemble together where the bishop of the Metropolis shall approve, and shall then settle whatever matters may have arisen. And bishops, who do not attend, but remain in their own cities, though they are in good health and free from any unavoidable and necessary business, shall receive a brotherly admonition.",
        "locator": "p. 282; xi.xviii.xix-p2"
      },
      {
        "id": "canon-20",
        "title": "Canon XX",
        "text": "It shall not be lawful, as we have already decreed, for clergymen officiating in one church to be appointed to the church of another city, but they shall cleave to that in which they were first thought worthy to minister; those, however, being excepted, who have been driven by necessity from their own country, and have therefore removed to another church. And if, after this decree, any bishop shall receive a clergyman belonging to another bishop, it is decreed that both the received and the receiver shall be excommunicated until such time as the clergyman who has removed shall have returned to his own church.",
        "locator": "p. 282; xi.xviii.xx-p2"
      },
      {
        "id": "canon-21",
        "title": "Canon XXI",
        "text": "Clergymen and laymen bringing charges against bishops or clergymen are not to be received loosely and without examination, as accusers, but their own character shall first be investigated.",
        "locator": "p. 283; xi.xviii.xxi-p2"
      },
      {
        "id": "canon-22",
        "title": "Canon XXII",
        "text": "It is not lawful for clergymen, after the death of their bishop, to seize what belongs to him, as has been forbidden also by the ancient canons; and those who do so shall be in danger of degradation from their own rank.",
        "locator": "p. 283; xi.xviii.xxii-p2"
      },
      {
        "id": "canon-23",
        "title": "Canon XXIII",
        "text": "It has come to the hearing of the holy Synod that certain clergymen and monks, having no authority from their own bishop, and sometimes, indeed, while under sentence of excommunication by him, betake themselves to the imperial Constantinople, and remain there for a long time, raising disturbances and troubling the ecclesiastical state, and turning men’s houses upside down. Therefore the holy Synod has determined that such persons be first notified by the Advocate of the most holy Church of Constantinople to depart from the imperial city; and if they shall shamelessly continue in the same practices, that they shall be expelled by the same Advocate even against their will, and return to their own places.",
        "locator": "pp. 283–284; xi.xviii.xxiii-p2"
      },
      {
        "id": "canon-24",
        "title": "Canon XXIV",
        "text": "Monasteries, which have once been consecrated with the consent of the bishop, shall remain monasteries for ever, and the property belonging to them shall be preserved, and they shall never again become secular dwellings. And they who shall permit this to be done shall be liable to ecclesiastical penalties.",
        "locator": "p. 284; xi.xviii.xxiv-p2"
      },
      {
        "id": "canon-25",
        "title": "Canon XXV",
        "text": "Forasmuch as certain of the metropolitans, as we have heard, neglect the flocks committed to them, and delay the ordinations of bishops the holy Synod has decided that the ordinations of bishops shall take place within three months, unless an inevitable necessity should some time require the term of delay to be prolonged. And if he shall not do this, he shall be liable to ecclesiastical penalties, and the income of the widowed church shall be kept safe by the steward of the same Church.",
        "locator": "p. 285; xi.xviii.xxv-p2"
      },
      {
        "id": "canon-26",
        "title": "Canon XXVI",
        "text": "Forasmuch as we have heard that in certain churches the bishops managed the church-business without stewards, it has seemed good that every church having a bishop shall have also a steward from among its own clergy, who shall manage the church business under the sanction of his own bishop; that so the administration of the church may not be without a witness; and that thus the goods of the church may not be squandered, nor reproach be brought upon the priesthood; and if he [i.e., the Bishop] will not do this, he shall be subjected to the divine canons.",
        "locator": "p. 285; xi.xviii.xxvi-p2"
      },
      {
        "id": "canon-27",
        "title": "Canon XXVII",
        "text": "The holy Synod has decreed that those who forcibly carry off women under pretence of marriage, and the aiders or abettors of such ravishers, shall be degraded if clergymen, and if laymen be anathematized.",
        "locator": "p. 287; xi.xviii.xxvii-p2"
      },
      {
        "id": "canon-28",
        "title": "Canon XXVIII",
        "text": "Following in all things the decisions of the holy Fathers, and acknowledging the canon, which has been just read, of the One Hundred and Fifty Bishops beloved-of-God (who assembled in the imperial city of Constantinople, which is New Rome, in the time of the Emperor Theodosius of happy memory), we also do enact and decree the same things concerning the privileges of the most holy Church of Constantinople, which is New Rome. For the Fathers rightly granted privileges to the throne of old Rome, because it was the royal city. And the One Hundred and Fifty most religious Bishops, actuated by the same consideration, gave equal privileges (ἴσα πρεσβεῖα) to the most holy throne of New Rome, justly judging that the city which is honoured with the Sovereignty and the Senate, and enjoys equal privileges with the old imperial Rome, should in ecclesiastical matters also be magnified as she is, and rank next after her; so that, in the Pontic, the Asian, and the Thracian dioceses, the metropolitans only and such bishops also of the Dioceses aforesaid as are among the barbarians, should be ordained by the aforesaid most holy throne of the most holy Church of Constantinople; every metropolitan of the aforesaid dioceses, together with the bishops of his province, ordaining his own provincial bishops, as has been declared by the divine canons; but that, as has been above said, the metropolitans of the aforesaid Dioceses should be ordained by the archbishop of Constantinople, after the proper elections have been held according to custom and have been reported to him.",
        "locator": "p. 287; xi.xviii.xxviii-p2"
      }
    ]
  },
  {
    "id": "council-chalcedon-later-extracts",
    "ownerId": "chalcedon",
    "title": "Acts excerpts later numbered XXIX–XXX",
    "category": "acts",
    "completeness": "excerpt",
    "editionId": "npnf2-xiv-1900",
    "locator": "pp. 290–291",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n331/mode/1up",
    "notes": "Two extracts from the proceedings later numbered as canons. Their textual status differs from I–XXVIII.",
    "sections": [
      {
        "id": "canon-29",
        "title": "Canon XXIX",
        "text": "It is sacrilege to degrade a bishop to the rank of a presbyter; but, if they are for just cause removed from episcopal functions, neither ought they to have the position of a Presbyter; and if they have been displaced without any charge, they shall be restored to their episcopal dignity.\n\nAnd Anatolius, the most reverend Archbishop of Constantinople, said: If those who are alleged to have been removed from the episcopal dignity to the order of presbyter, have indeed been condemned for any sufficient causes, clearly they are not worthy of the honour of a presbyter. But if they have been forced down into the lower rank without just cause, they are worthy, if they appear guiltless, to receive again both the dignity and priesthood of the Episcopate.\n\nAnd all the most reverend Bishops cried out:\n\nThe judgment of the Fathers is right. We all say the same. The Fathers have righteously decided. Let the sentence of the Archbishops prevail.\n\nAnd the most magnificent and glorious judges said:\n\nLet the pleasure of the Holy Synod be established for all time.",
        "locator": "p. 290; xi.xviii.xxx-p2, xi.xviii.xxx-p3, xi.xviii.xxx-p4, xi.xviii.xxx-p5, xi.xviii.xxx-p6, xi.xviii.xxx-p7"
      },
      {
        "id": "canon-30",
        "title": "Canon XXX",
        "text": "Since the most religious bishops of Egypt have postponed for the present their subscription to the letter of the most holy Archbishop Leo, not because they oppose the Catholic Faith, but because they declare that it is the custom in the Egyptian diocese to do no such thing without the consent and order of their Archbishop, and ask to be excused until the ordination of the new bishop of the metropolis of Alexandria, it has seemed to us reasonable and kind that this concession should be made to them, they remaining in their official habit in the imperial city until the Archbishop of the Metropolis of Alexandria shall have been ordained.\n\nAnd the most religious Bishop Paschasinus, representative of the Apostolic throne for Rome], said:\n\nIf your authority suggests and commands that any indulgence be shewn to them, let them give securities that they will not depart from this city until the city of Alexandria receives a Bishop.\n\nAnd the most magnificent and glorious judges, and the whole Senate, said:\n\nLet the sentence of the most holy Paschasinus be confirmed.\n\nAnd therefore let them [i.e., the most religious Bishops of the Egyptians] remain in their official habit, either giving securities, if they can, or being bound by the obligation of an oath.",
        "locator": "p. 291; xi.xviii.xxxi-p2, xi.xviii.xxxi-p3, xi.xviii.xxxi-p5, xi.xviii.xxxi-p6, xi.xviii.xxxi-p7, xi.xviii.xxxi-p8"
      }
    ]
  },
  {
    "id": "council-constantinople-ii-sentence",
    "ownerId": "constantinople-ii",
    "title": "Sentence of the synod",
    "category": "decree",
    "completeness": "complete",
    "editionId": "npnf2-xiv-1900",
    "locator": "pp. 306–311",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n347/mode/1up",
    "notes": "The recorded sentence from the eighth session, as transmitted and printed; not the entire acts.",
    "sections": [
      {
        "id": "paragraph-01",
        "title": "Paragraph 1",
        "text": "Our Great God and Saviour Jesus Christ, as we learn from the parable in the Gospel, distributes talents to each man according to his ability, and at the fitting time demands an account of the work done by every man. And if he to whom but one talent has been committed is condemned because he has not worked with it but only kept it without loss, to how much greater and more horrible judgment must he be subject who not only is negligent concerning himself, but even places a stumbling-block and cause of offence in the way of others? Since it is manifest to all the faithful that whenever any question arises concerning the faith, not only the impious man himself is condemned, but also he who when he has the power to correct impiety in others, neglects to do so.",
        "locator": "p. 306; xii.vi-p3"
      },
      {
        "id": "paragraph-02",
        "title": "Paragraph 2",
        "text": "We therefore, to whom it has been committed to rule the church of the Lord, fearing the curse which hangs over those who negligently perform the Lord’s work, hasten to preserve the good seed of faith pure from the tares of impiety which are being sown by the enemy.",
        "locator": "p. 306; xii.vi-p5"
      },
      {
        "id": "paragraph-03",
        "title": "Paragraph 3",
        "text": "When, therefore, we saw that the followers of Nestorius were attempting to introduce their impiety into the church of God through the impious Theodore, who was bishop of Mopsuestia, and through his impious writings; and moreover through those things which Theodoret impiously wrote, and through the wicked epistle which is said to have been written by Ibas to Maris the Persian, moved by all these sights we rose up for the correction of what was going on, and assembled in this royal city called thither by the will of God and the bidding of the most religious Emperor.",
        "locator": "p. 306; xii.vi-p6"
      },
      {
        "id": "paragraph-04",
        "title": "Paragraph 4",
        "text": "And because it happened that the most religious Vigilius stopping in this royal city, was present at all the discussions with regard to the Three Chapters, and had often condemned them orally and in writing, nevertheless afterwards he gave his consent in writing to be present at the Council and examine together with us the Three Chapters, that a suitable definition of the right faith might be set forth by us all. Moreover the most pious Emperor, according to what had seemed good between us, exhorted both him and us to meet together, because it is comely that the priesthood should after common discussion impose a common faith. On this account we besought his reverence to fulfil his written promises; for it was not right that the scandal with regard to these Three Chapters should go any further, and the Church of God be disturbed thereby. And to this end we brought to his remembrance the great examples left us by the Apostles, and the traditions of the Fathers. For although the grace of the Holy Spirit abounded in each one of the Apostles, so that no one of them needed the counsel of another in the execution of his work, yet they were not willing to define on the question then raised touching the circumcision of the Gentiles, until being gathered together they had confirmed their own several sayings by the testimony of the divine Scriptures.",
        "locator": "p. 306; xii.vi-p7"
      },
      {
        "id": "paragraph-05",
        "title": "Paragraph 5",
        "text": "And thus they arrived unanimously at this sentence, which they wrote to the Gentiles: “It has seemed good to the Holy Ghost and to us, to lay upon you no other burden than these necessary things, that ye abstain from things offered to idols, and from blood, and from things strangled, and from fornication.”",
        "locator": "p. 306; xii.vi-p8"
      },
      {
        "id": "paragraph-06",
        "title": "Paragraph 6",
        "text": "But also the Holy Fathers, who from time to time have met in the four holy councils, following the example of the ancients, have by a common discussion, disposed of by a fixed decree the heresies and questions which had sprung up, as it was certainly known, that by common discussion when the matter in dispute was presented by each side, the light of truth expels the darkness of falsehood.",
        "locator": "p. 306; xii.vi-p9"
      },
      {
        "id": "paragraph-07",
        "title": "Paragraph 7",
        "text": "Nor is there any other way in which the truth can be made manifest when there are discussions concerning the faith, since each one needs the help of his neighbour, as we read in the Proverbs of Solomon: “A brother helping his brother shall be exalted like a walled city; and he shall be strong as a well-founded kingdom;” and again in Ecclesiastes he says: “Two are better than one; because they have a good reward for their labour.”",
        "locator": "pp. 306–307; xii.vi-p10"
      },
      {
        "id": "paragraph-08",
        "title": "Paragraph 8",
        "text": "So also the Lord himself says: “Verily I say unto you that if two of you shall agree upon earth as touching anything they shall seek for, they shall have it from my Father which is in heaven. For wheresoever two or three are gathered together in my name, there am I in the midst of them.”",
        "locator": "p. 307; xii.vi-p11"
      },
      {
        "id": "paragraph-09",
        "title": "Paragraph 9",
        "text": "But when often he had been invited by us all, and when the most glorious judges had been sent to him by the most religious Emperor, he promised to give sentence himself on the Three Chapters (sententiam proferre): And when we heard this answer, having the Apostle’s admonition in mind, that “each one must give an account of himself to God” and fearing the judgment that hangs over those who scandalize one, even of the least important, and knowing how much sorer it must be to give offence to so entirely Christian an Emperor, and to the people, and to all the Churches; and further recalling what was said by God to Paul: “Fear not, but speak, and be not silent, for I am with thee, and no one can harm thee.” Therefore, being gathered together, before all things we have briefly confessed that we hold that faith which our Lord Jesus Christ, the true God, delivered to his holy Apostles, and through them to the holy churches, and which they who after them were holy fathers and doctors, handed down to the people credited to them.",
        "locator": "p. 307; xii.vi-p12"
      },
      {
        "id": "paragraph-10",
        "title": "Paragraph 10",
        "text": "We confessed that we hold, preserve, and declare to the holy churches that confession of faith which the 318 holy Fathers more at length set forth, who were gathered together at Nice, who handed down the holy mathema or creed. Moreover, the 150 gathered together at Constantinople set forth our faith, who followed that same confession of faith and explained it. And the consent of the 200 holy fathers gathered for the same faith in the first Council of Ephesus. And what things were defined by the 630 gathered at Chalcedon for the one and the same faith, which they both followed and taught. And all those who from time to time have been condemned or anathematized by the Catholic Church, and by the aforesaid four Councils, we confessed that we hold them condemned and anathematized. And when we had thus made profession of our faith we began the examination of the Three Chapters, and first we brought into review the matter of Theodore of Mopsuestia; and when all the blasphemies contained in his writings were made manifest, we marvelled at the long-suffering of God, that the tongue and mind which had framed such blasphemies were not immediately consumed by the divine fire; and we never would have suffered the reader of the aforenamed blasphemies to proceed, fearing [as we did] the indignation of God for their record alone (as each blasphemy surpassed its predecessor in the magnitude of its impiety and moved from its foundation the mind of the hearer) had it not been that we saw they who gloried in such blasphemies stood in need of the confusion which would come upon them through their manifestation. So that all of us, moved with indignation by these blasphemies against God, both during and after the reading, broke forth into denunciations and anathematisms against Theodore, as if he had been living and present. O Lord be merciful, we cried, not even devils have dared to utter such things against thee.",
        "locator": "p. 307; xii.vi-p13"
      },
      {
        "id": "paragraph-11",
        "title": "Paragraph 11",
        "text": "O intolerable tongue! O the depravity of the man! O that high hand he lifted up against his Creator! For the wretched man who had promised to know the Scriptures, had no recollection of the words of the Prophet Hosea, “Woe unto them! for they have fled from me: they are become famous because they were impious as touching me; they spake iniquities against me, and when they had thought them out, they spake the violent things against me. Therefore shall they fall in the snare by reason of the wickedness of their own tongues. Their contempt shall turn into their own bosom: because they have transgressed my covenant and have acted impiously against my laws.”",
        "locator": "p. 307; xii.vi-p14"
      },
      {
        "id": "paragraph-12",
        "title": "Paragraph 12",
        "text": "To these curses the impious Theodore is justly subject. For the prophecies concerning Christ he rejected and hastened to destroy, so far as he had the power, the great mystery of the dispensation for our salvation; attempting in many ways to show the divine words to be nothing but fables, for the mirth of the gentiles, and spurned the other prophetic announcements made against the impious, especially that which the divine Habacuc said of those who teach falsely, “Woe unto him that giveth his neighbour drink, that puttest thy bottle to him and makest him drunken that thou mayest look on their nakedness,” that is, their doctrines full of darkness and altogether foreign to the light.",
        "locator": "pp. 307–308; xii.vi-p15"
      },
      {
        "id": "paragraph-13",
        "title": "Paragraph 13",
        "text": "And why should we add anything further? For anyone can take in his hands the writings of the impious Theodore or the impious chapters which from his impious writings were inserted by us in our acts, and find the incredible foolishness and the detestable things which he said. For we are afraid to proceed further and again to remember these infamies.",
        "locator": "p. 308; xii.vi-p16"
      },
      {
        "id": "paragraph-14",
        "title": "Paragraph 14",
        "text": "There was also read to us what had been written by the holy Fathers against him, and his foolishness which exceeded that of all heretics, and moreover the histories and the imperial laws, setting forth his impiety from the beginning, and since after all these things the defenders of his impiety, glorying in the injuries uttered by him against his Creator, said that it was not right to anathematize him after death, although we knew the ecclesiastical tradition concerning the impious, that even after death, heretics are anathematized; nevertheless we thought it necessary concerning this also to make examination, and there were found in the acts how divers heretics had been anathematized after death; and in many ways it was manifest to us that those who were saying this cared nothing for the judgment of God, nor for the Apostolic announcements, nor for the tradition of the Fathers. And we would like to ask them what they have to say to the Lord’s having said of himself: “Whosoever should have believed in him, is not judged: but who should not have believed in him is judged already, because he hath not believed in the name of the only begotten Son of God,” and of that exclamation of the Apostle: Although we or an angel from heaven were to preach to you another gospel than that we have preached unto you, let him be anathema: as we have said, so now I say again, If anyone preach to you another gospel than that you have received, let him be anathema.”",
        "locator": "p. 308; xii.vi-p17"
      },
      {
        "id": "paragraph-15",
        "title": "Paragraph 15",
        "text": "For when the Lord says: “he is judged already,” and when the Apostle anathematizes even angels, if they teach anything different from what we have preached, how can even those who dare all things, presume to say that these words refer only to the living? or are they ignorant, or is it not rather that they feign to be ignorant, that the judgment of anathema is nothing else than that of separation from God? For the impious person, although he may not have been verbally anathematized by anyone, nevertheless he really is anathematized, having separated himself from the true life by his impiety.",
        "locator": "p. 308; xii.vi-p18"
      },
      {
        "id": "paragraph-16",
        "title": "Paragraph 16",
        "text": "For what have they to answer to the Apostle again when he says, “A man that is an heretic reject after the first and second corrections. Knowing that such a man is perverse, and sins, and is condemned by himself.”",
        "locator": "p. 308; xii.vi-p19"
      },
      {
        "id": "paragraph-17",
        "title": "Paragraph 17",
        "text": "In accordance with which words Cyril of blessed memory, in the books which he wrote against Theodore, says as follows: They are to be avoided who are in the grasp of such awful crimes whether they be among the quick or not. For it is necessary always to flee from that which is hurtful, and not to have respect of persons, but to consider what is pleasing to God. And again the same Cyril of holy memory, writing to John, bishop of Antioch, and to the synod assembled in that city concerning Theodore who was anathematized together with Nestorius, says thus: It was therefore necessary to keep a brilliant festival, since every voice which agreed with the blasphemies of Nestorius had been cast out no matter whose. For it proceeded against all those who held these same opinions or had at one time held them, which is exactly what we and your holiness have said: We anathematize those who say that there are two Sons and two Christs. For one is he who is preached by us and you, as we have said, Christ, the Son and Lord, only begotten as man, according to the saying of the most learned Paul. And also in his letter to Alexander and Martinian and John and Paregorius and Maximus, presbyters and monastic fathers, and those who with them were leading the solitary life, he so says: The holy synod of Ephesus, gathered together according to the will of God against the Nestorian perfidy with a just and keen sentence condemned together with him the empty words of those who afterwards should embrace or who had in time past embraced the same opinions with him, and who presumed to say or write any such thing, laying upon them an equal condemnation. For it followed naturally that when one was condemned for such profane emptiness of speech, the sentence should not come against one only, but (so to speak) against every one of their heresies or calumnies, which they utter against the pious doctrines of the Christ, worshipping two Sons, and dividing the indivisible, and bringing in the crime of man-worship (anthropolatry), both into heaven and earth. For with us the holy multitude of the supernal spirits adore one Lord Jesus Christ. Moreover several letters of Augustine, of most religious memory, who shone forth resplendent among the African bishops, were read, shewing that it was quite right that heretics should be anathematized after death. And this ecclesiastical tradition, the other most reverend bishops of Africa have preserved: and the holy Roman Church as well had anathematized certain bishops after their death, although they had not been accused of any falling from the faith during their lives: and of each we have the evidence in our hands.",
        "locator": "pp. 308–309; xii.vi-p20"
      },
      {
        "id": "paragraph-18",
        "title": "Paragraph 18",
        "text": "But since the disciples of Theodore and of his impiety, who are so manifestly enemies of the truth, have attempted to bring forward certain passages of Cyril of holy memory and of Proclus, as though they had been written in favour of Theodore, it is opportune to fit to them the words of the prophet when he says: “The ways of the Lord are right and the just walk therein; but the wicked shall be weak in them.” For these, evilly receiving the things which have been well and opportunely written by the holy Fathers, and making excuses in their sins, quote these words. The fathers do not appear as delivering Theodore from anathema, but rather as economically using certain expressions on account of those who defended Nestorius and his impiety, in order to draw them away from this error, and to lead them to perfection and to teach them to condemn not only Nestorius, the disciple of the impiety, but also his teacher Theodore. So in these very words of economy the Fathers shew their intention on this point, that Theodore should be anathematized, as has been abundantly demonstrated by us in our acts from the writings of Cyril and Proclus of holy memory with regard to the condemnation of Theodore and his impiety. And such economy is found in divine Scripture: and it is evident that Paul the Apostle made use of this in the beginning of his ministry, in relation to those who had been brought up as Jews, and circumcised Timothy, that by this economy and condescension he might lead them on to perfection. But afterwards he forbade circumcision, writing thus to the Galatians: “Behold, I Paul say to you, that if ye be circumcised Christ profiteth you nothing.” But we found that that which heretics were wont to do, the defenders of Theodore had done also. For cutting out certain of the things which the holy Fathers had written, and placing with them and mixing up certain false things of their own, they have tried by a letter of Cyril of holy memory as though from a testimony of the Fathers, to free from anathema the aforesaid impious Theodore: in which very passages the truth was demonstrated, when the parts which had been cut off were read in their proper order, and the falsehood was thoroughly evinced by the collation of the true. But in all these things, they who spake such vanities, “trusted in falsehood,” as it is written, “they trust in falsehood, and speak vanity; they conceive grief and bring forth iniquity, weaving the spider’s web.” When we had thus considered Theodore and his impiety, we took care to have recited and inserted in our acts a few of these things which had been impiously written by Theodoret against the right faith and against the Twelve Chapters of St. Cyril and against the First Council of Ephesus, also certain things written by him in defence of those impious ones Theodore and Nestorius, for the satisfaction of the reader; that all might know that these had been justly cast out and anathematized. In the third place the letter which is said to have been written by Ibas to Maris the Persian, was brought forward for examination, and we found that it, too, should be read. When it was read immediately its impiety was manifest to all. And it was right to make the condemnation and anathematism of the aforesaid Three Chapters, as even to this time there had been some question on the subject. But because the defenders of these impious ones, Theodore and Nestorius, were scheming in some way or other to confirm these persons and their impiety, and were saying that this impious letter, which praised and defended Theodore and Nestorius and their impiety, had been received by the holy Council of Chalcedon we thought it necessary to shew that the holy synod was free of the impiety which was contained in that letter, that it might be clear that they who say such things do not do so with the favour of this holy council, but that through its name they may confirm their own impiety. And it was shewn in the acts that in former times Ibas had been accused because of the very impiety which is contained in this letter; at first by Proclus, of holy memory, the bishop of Constantinople, and afterwards by Theodosius, of pious memory, and by Flavian, who was ordained bishop in succession to Proclus, who delegated the examination of the matter to Photius, bishop of Tyre, and to Eustathius, bishop of the city of Beyroot. Afterwards the same Ibas, being found guilty, was cast out of his bishopric. Such was the state of the case, how could anyone presume to say that that impious letter was received by the holy council of Chalcedon and that the holy council of Chalcedon agreed with it throughout? Nevertheless in order that they who thus calumniate the holy council of Chalcedon may have no further opportunity of doing so, we ordered to be recited the decisions of the holy Synods, to wit, of first Ephesus, and of Chalcedon, with regard to the Epistles of Cyril of blessed memory and of Leo, of pious memory, sometime Pope of Old Rome. And since we had learned from these that nothing written by anyone else ought to be received unless it had been proved to agree with the orthodox faith of the holy Fathers, we interrupted our proceedings so as to recite also the definition of the faith which was set forth by the holy council of Chalcedon, so that we might compare the things in the epistle with this decree. And when this was done it was perfectly clear that the contents of the epistle were wholly opposite to those of the definition.",
        "locator": "pp. 309–310; xii.vi-p21"
      },
      {
        "id": "paragraph-19",
        "title": "Paragraph 19",
        "text": "For the definition agreed with the one and unchanging faith set forth as well by the 318 holy Fathers as by the 150 and by those who assembled at the first synod at Ephesus. But that impious letter, on the other hand, contained the blasphemies of the heretics Theodore and Nestorius, and defended them, and calls them doctors, while it calls the holy Fathers heretics.",
        "locator": "p. 310; xii.vi-p22"
      },
      {
        "id": "paragraph-20",
        "title": "Paragraph 20",
        "text": "And this we made manifest to all, that we did not have any intention of omitting the Fathers of the first and second interlocutions, which the followers of Theodore and Nestorius cited on their side, but these and all the others having been read and their contents examined, we found that the aforesaid Ibas was not allowed to be received without being compelled to anathematize Nestorius and his impious teachings, which were defended in that epistle. And this the rest of the religious bishops of the aforesaid holy Council did as well as those two whose interlocutions certain tried to use.",
        "locator": "p. 310; xii.vi-p23"
      },
      {
        "id": "paragraph-21",
        "title": "Paragraph 21",
        "text": "For this they observed in the case of Theodoret, and required him to anathematize those things of which he was accused. If therefore they were willing to allow the reception of Ibas in no other manner unless he condemned the impiety which was contained in his letters, and subscribed the definition of faith adopted by the Council, how can they attempt to make out that this impious letter was received by the same holy council? For we are taught, “What fellowship hath righteousness with unrighteousness? and what communion hath light with darkness? And what concord hath Christ with Belial? Or what part hath he that believeth with an infidel? And what agreement hath the temple of God with idols.”",
        "locator": "p. 310; xii.vi-p24"
      },
      {
        "id": "paragraph-22",
        "title": "Paragraph 22",
        "text": "Having thus detailed all that has been done by us, we again confess that we receive the four holy Synods, that is, the Nicene, the Constantinopolitan, the first of Ephesus, and that of Chalcedon, and we have taught, and do teach all that they defined respecting the one faith. And we account those who do not receive these things aliens from the Catholic Church. Moreover we condemn and anathematize, together with all the other heretics who have been condemned and anathematized by the before-mentioned four holy Synods, and by the holy Catholic and Apostolic Church, Theodore who was Bishop of Mopsuestia, and his impious writings, and also those things which Theodoret impiously wrote against the right faith, and against the Twelve Chapters of the holy Cyril, and against the first Synod of Ephesus, and also those which he wrote in defence of Theodore and Nestorius. In addition to these we also anathematize the impious Epistle which Ibas is said to have written to Maris, the Persian, which denies that God the Word was incarnate of the holy Mother of God, and ever Virgin Mary, and accuses Cyril of holy memory, who taught the truth, as an heretic, and of the same sentiments with Apollinaris, and blames the first Synod of Ephesus as deposing Nestorius without examination and inquiry, and calls the Twelve Chapters of the holy Cyril impious, and contrary to the right faith, and defends Theodorus and Nestorius, and their impious dogmas and writings. We therefore anathematize the Three Chapters before-mentioned, that is, the impious Theodore of Mopsuestia, with his execrable writings, and those things which Theodoret impiously wrote, and the impious letter which is said to be of Ibas, and their defenders, and those who have written or do write in defence of them, or who dare to say that they are correct, and who have defended or attempt to defend their impiety with the names of the holy Fathers, or of the holy Council of Chalcedon. These things therefore being settled with all accuracy, we, bearing in remembrance the promises made respecting the holy Church, and who it was that said that the gates of hell should not prevail against her, that is, the deadly tongues of heretics; remembering also what was prophesied respecting it by Hosea, saying, “I will betroth thee unto me in faithfulness, and thou shalt know the Lord,” and numbering together with the devil, the father of lies, the unbridled tongues of heretics who persevered in their impiety unto death, and their most impious writings, will say to them, “Behold, all ye kindle a fire, and cause the flame of the fire to grow strong, ye shall walk in the light of your fire, and the flame which ye kindle.” But we, having a commandment to exhort the people with right doctrine, and to speak to the heart of Jerusalem, that is, the Church of God, do rightly make haste to sow in righteousness, and to reap the fruit of life; and kindling for ourselves the light of knowledge from the holy Scriptures, and the doctrine of the Fathers, we have considered it necessary to comprehend in certain Capitula, both the declaration of the truth, and the condemnation of heretics, and of their wickedness.",
        "locator": "pp. 310–311; xii.vi-p25"
      }
    ]
  },
  {
    "id": "council-constantinople-ii-capitula",
    "ownerId": "constantinople-ii",
    "title": "Fourteen chapters (capitula)",
    "category": "definition",
    "completeness": "complete",
    "editionId": "npnf2-xiv-1900",
    "locator": "pp. 312–316",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n353/mode/1up",
    "notes": "The fourteen chapters transmitted with the council’s condemnation of the Three Chapters. The separately disputed anti-Origen anathemas are not bundled.",
    "sections": [
      {
        "id": "chapter-01",
        "title": "Chapter I",
        "text": "If anyone shall not confess that the nature or essence of the Father, of the Son, and of the Holy Ghost is one, as also the force and the power; [if anyone does not confess] a consubstantial Trinity, one Godhead to be worshipped in three subsistences or Persons: let him be anathema. For there is but one God even the Father of whom are all things, and one Lord Jesus Christ through whom are all things, and one Holy Spirit in whom are all things.",
        "locator": "p. 312; xii.vii-p4"
      },
      {
        "id": "chapter-02",
        "title": "Chapter II",
        "text": "If anyone shall not confess that the Word of God has two nativities, the one from all eternity of the Father, without time and without body; the other in these last days, coming down from heaven and being made flesh of the holy and glorious Mary, Mother of God and always a virgin, and born of her: let him be anathema.",
        "locator": "p. 312; xii.vii-p6"
      },
      {
        "id": "chapter-03",
        "title": "Chapter III",
        "text": "If anyone shall say that the wonder-working Word of God is one [Person] and the Christ that suffered another; or shall say that God the Word was with the woman-born Christ, or was in him as one person in another, but that he was not one and the same our Lord Jesus Christ, the Word of God, incarnate and made man, and that his miracles and the sufferings which of his own will he endured in the flesh were not of the same [Person]: let him be anathema.",
        "locator": "p. 312; xii.vii-p8"
      },
      {
        "id": "chapter-04",
        "title": "Chapter IV",
        "text": "If anyone shall say that the union of the Word of God to man was only according to grace or energy, or dignity, or equality of honour, or authority, or relation, or effect, or power, or according to good pleasure in this sense that God the Word was pleased with a man, that is to say, that he loved him for his own sake, as says the senseless Theodorus, or [if anyone pretends that this union exists only] so far as likeness of name is concerned, as the Nestorians understand, who call also the Word of God Jesus and Christ, and even accord to the man the names of Christ and of Son, speaking thus clearly of two persons, and only designating disingenuously one Person and one Christ when the reference is to his honour, or his dignity, or his worship; if anyone shall not acknowledge as the Holy Fathers teach, that the union of God the Word is made with the flesh animated by a reasonable and living soul, and that such union is made synthetically and hypostatically, and that therefore there is only one Person, to wit: our Lord Jesus Christ, one of the Holy Trinity: let him be anathema. As a matter of fact the word “union” (τῆς ἑνώςεως) has many meanings, and the partisans of Apollinaris and Eutyches have affirmed that these natures are confounded inter se, and have asserted a union produced by the mixture of both. On the other hand the followers of Theodorus and of Nestorius rejoicing in the division of the natures, have taught only a relative union. Meanwhile the Holy Church of God, condemning equally the impiety of both sorts of heresies, recognises the union of God the Word with the flesh synthetically, that is to say, hypostatically. For in the mystery of Christ the synthetical union not only preserves unconfusedly the natures which are united, but also allows no separation.",
        "locator": "p. 312; xii.vii-p10"
      },
      {
        "id": "chapter-05",
        "title": "Chapter V",
        "text": "If anyone understands the expression “one only Person of our Lord Jesus Christ” in this sense, that it is the union of many hypostases, and if he attempts thus to introduce into the mystery of Christ two hypostases, or two Persons, and, after having introduced two persons, speaks of one Person only out of dignity, honour or worship, as both Theodorus and Nestorius insanely have written; if anyone shall calumniate the holy Council of Chalcedon, pretending that it made use of this expression [one hypostasis] in this impious sense, and if he will not recognize rather that the Word of God is united with the flesh hypostatically, and that therefore there is but one hypostasis or one only Person, and that the holy Council of Chalcedon has professed in this sense the one Person of our Lord Jesus Christ: let him be anathema. For since one of the Holy Trinity has been made man, viz.: God the Word, the Holy Trinity has not been increased by the addition of another person or hypostasis.",
        "locator": "pp. 312–313; xii.vii-p12"
      },
      {
        "id": "chapter-06",
        "title": "Chapter VI",
        "text": "If anyone shall not call in a true acceptation, but only in a false acceptation, the holy, glorious, and ever-virgin Mary, the Mother of God, or shall call her so only in a relative sense, believing that she bare only a simple man and that God the word was not incarnate of her, but that the incarnation of God the Word resulted only from the fact that he united himself to that man who was born [of her]; if he shall calumniate the Holy Synod of Chalcedon as though it had asserted the Virgin to be Mother of God according to the impious sense of Theodore; or if anyone shall call her the mother of a man (ἀνθρωποτόκον) or the Mother of Christ (Χριστοτόκον), as if Christ were not God, and shall not confess that she is exactly and truly the Mother of God, because that God the Word who before all ages was begotten of the Father was in these last days made flesh and born of her, and if anyone shall not confess that in this sense the holy Synod of Chalcedon acknowledged her to be the Mother of God: let him be anathema.",
        "locator": "p. 313; xii.vii-p14"
      },
      {
        "id": "chapter-07",
        "title": "Chapter VII",
        "text": "If anyone using the expression, “in two natures,” does not confess that our one Lord Jesus Christ has been revealed in the divinity and in the humanity, so as to designate by that expression a difference of the natures of which an ineffable union is unconfusedly made, [a union] in which neither the nature of the Word was changed into that of the flesh, nor that of the flesh into that of the Word, for each remained that it was by nature, the union being hypostatic; but shall take the expression with regard to the mystery of Christ in a sense so as to divide the parties, or recognising the two natures in the only Lord Jesus, God the Word made man, does not content himself with taking in a theoretical manner the difference of the natures which compose him, which difference is not destroyed by the union between them, for one is composed of the two and the two are in one, but shall make use of the number [two] to divide the natures or to make of them Persons properly so called: let him be anathema.",
        "locator": "p. 313; xii.vii-p17"
      },
      {
        "id": "chapter-08",
        "title": "Chapter VIII",
        "text": "If anyone uses the expression “of two natures,” confessing that a union was made of the Godhead and of the humanity, or the expression “the one nature made flesh of God the Word,” and shall not so understand those expressions as the holy Fathers have taught, to wit: that of the divine and human nature there was made an hypostatic union, whereof is one Christ; but from these expressions shall try to introduce one nature or substance [made by a mixture] of the Godhead and manhood of Christ; let him be anathema. For in teaching that the only-begotten Word was united hypostatically [to humanity] we do not mean to say that there was made a mutual confusion of natures, but rather each [nature] remaining what it was, we understand that the Word was united to the flesh. Wherefore there is one Christ, both God and man, consubstantial with the Father as touching his Godhead, and consubstantial with us as touching his manhood. Therefore they are equally condemned and anathematized by the Church of God, who divide or part the mystery of the divine dispensation of Christ, or who introduce confusion into that mystery.",
        "locator": "pp. 313–314; xii.vii-p21"
      },
      {
        "id": "chapter-09",
        "title": "Chapter IX",
        "text": "If anyone shall take the expression, Christ ought to be worshipped in his two natures, in the sense that he wishes to introduce thus two adorations, the one in special relation to God the Word and the other as pertaining to the man; or if anyone to get rid of the flesh, [that is of the humanity of Christ,] or to mix together the divinity and the humanity, shall speak monstrously of one only nature or essence (φύσιν ἤγουν οὐσίαν) of the united (natures), and so worship Christ, and does not venerate, by one adoration, God the Word made man, together with his flesh, as the Holy Church has taught from the beginning: let him be anathema.",
        "locator": "p. 314; xii.vii-p23"
      },
      {
        "id": "chapter-10",
        "title": "Chapter X",
        "text": "If anyone does not confess that our Lord Jesus Christ who was crucified in the flesh is true God and the Lord of Glory and one of the Holy Trinity: let him be anathema.",
        "locator": "p. 314; xii.vii-p25"
      },
      {
        "id": "chapter-11",
        "title": "Chapter XI",
        "text": "If anyone does not anathematize Arius, Eunomius, Macedonius, Apollinaris, Nestorius, Eutyches and Origen, as well as their impious writings, as also all other heretics already condemned and anathematized by the Holy Catholic and Apostolic Church, and by the aforesaid four Holy Synods and [if anyone does not equally anathematize] all those who have held and hold or who in their impiety persist in holding to the end the same opinion as those heretics just mentioned: let him be anathema.",
        "locator": "p. 314; xii.vii-p27"
      },
      {
        "id": "chapter-12",
        "title": "Chapter XII",
        "text": "If anyone defends the impious Theodore of Mopsuestia, who has said that the Word of God is one person, but that another person is Christ, vexed by the sufferings of the soul and the desires of the flesh, and separated little by little above that which is inferior, and become better by the progress in good works and irreproachable in his manner of life, as a mere man was baptized in the name of the Father, and of the Son, and of the Holy Ghost, and obtained by this baptism the grace of the Holy Spirit, and became worthy of Sonship, and to be worshipped out of regard to the Person of God the Word (just as one worships the image of an emperor) and that he is become, after the resurrection, unchangeable in his thoughts and altogether without sin. And, again, this same impious Theodore has also said that the union of God the Word with Christ is like to that which, according to the doctrine of the Apostle, exists between a man and his wife, “They twain shall be in one flesh.” The same [Theodore] has dared, among numerous other blasphemies, to say that when after the resurrection the Lord breathed upon his disciples, saying, “Receive the Holy Ghost,” he did not really give them the Holy Spirit, but that he breathed upon them only as a sign. He likewise has said that the profession of faith made by Thomas when he had, after the resurrection, touched the hands and the side of the Lord, viz.: “My Lord and my God,” was not said in reference to Christ, but that Thomas, filled with wonder at the miracle of the resurrection, thus thanked God who had raised up Christ. And moreover (which is still more scandalous) this same Theodore in his Commentary on the Acts of the Apostles compares Christ to Plato, Manichæus, Epicurus and Marcion, and says that as each of these men having discovered his own doctrine, had given his name to his disciples, who were called Platonists, Manicheans, Epicureans and Marcionites, just so Christ, having discovered his doctrine, had given the name Christians to his disciples. If, then, anyone shall defend this most impious Theodore and his impious writings, in which he vomits the blasphemies mentioned above, and countless others besides against our Great God and Saviour Jesus Christ, and if anyone does not anathematize him or his impious writings, as well as all those who protect or defend him, or who assert that his exegesis is orthodox, or who write in favour of him and of his impious works, or those who share the same opinions, or those who have shared them and still continue unto the end in this heresy: let him be anathema.",
        "locator": "p. 315; xii.vii-p34"
      },
      {
        "id": "chapter-13",
        "title": "Chapter XIII",
        "text": "If anyone shall defend the impious writings of Theodoret, directed against the true faith and against the first holy Synod of Ephesus and against St. Cyril and his XII. Anathemas, and [defends] that which he has written in defence of the impious Theodore and Nestorius, and of others having the same opinions as the aforesaid Theodore and Nestorius, if anyone admits them or their impiety, or shall give the name of impious to the doctors of the Church who profess the hypostatic union of God the Word; and if anyone does not anathematize these impious writings and those who have held or who hold these sentiments, and all those who have written contrary to the true faith or against St. Cyril and his XII. Chapters, and who die in their impiety: let him be anathema.",
        "locator": "p. 315; xii.vii-p36"
      },
      {
        "id": "chapter-14",
        "title": "Chapter XIV",
        "text": "If anyone shall defend that letter which Ibas is said to have written to Maris the Persian, in which he denies that the Word of God incarnate of Mary, the Holy Mother of God and ever-virgin, was made man, but says that a mere man was born of her, whom he styles a Temple, as though the Word of God was one Person and the man another person; in which letter also he reprehends St. Cyril as a heretic, when he teaches the right faith of Christians, and charges him with writing things like to the wicked Apollinaris. In addition to this he vituperates the First Holy Council of Ephesus, affirming that it deposed Nestorius without discrimination and without examination. The aforesaid impious epistle styles the XII. Chapters of Cyril of blessed memory, impious and contrary to the right faith and defends Theodore and Nestorius and their impious teachings and writings. If anyone therefore shall defend the aforementioned epistle and shall not anathematize it and those who defend it and say that it is right or that a part of it is right, or if anyone shall defend those who have written or shall write in its favour, or in defence of the impieties which are contained in it, as well as those who shall presume to defend it or the impieties which it contains in the name of the Holy Fathers or of the Holy Synod of Chalcedon, and shall remain in these offences unto the end: let him be anathema.",
        "locator": "pp. 315–316; xii.vii-p38"
      }
    ]
  },
  {
    "id": "council-constantinople-iii-sentence",
    "ownerId": "constantinople-iii",
    "title": "Sentence from session XIII",
    "category": "decree",
    "completeness": "excerpt",
    "editionId": "npnf2-xiv-1900",
    "locator": "pp. 342–343",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n383/mode/1up",
    "notes": "An extract of the proceedings against the Monothelites; not complete session minutes.",
    "sections": [
      {
        "id": "text",
        "title": "Text",
        "text": "The holy council said: After we had reconsidered, according to our promise which we had made to your highness, the doctrinal letters of Sergius, at one time patriarch of this royal god-protected city to Cyrus, who was then bishop of Phasis and to Honorius some time Pope of Old Rome, as well as the letter of the latter to the same Sergius, we find that these documents are quite foreign to the apostolic dogmas, to the declarations of the holy Councils, and to all the accepted Fathers, and that they follow the false teachings of the heretics; therefore we entirely reject them, and execrate them as hurtful to the soul. But the names of those men whose doctrines we execrate must also be thrust forth from the holy Church of God, namely, that of Sergius some time bishop of this God-preserved royal city who was the first to write on this impious doctrine; also that of Cyrus of Alexandria, of Pyrrhus, Paul, and Peter, who died bishops of this God-preserved city, and were like-minded with them; and that of Theodore sometime bishop of Pharan, all of whom the most holy and thrice blessed Agatho, Pope of Old Rome, in his suggestion to our most pious and God-preserved lord and mighty Emperor, rejected, because they were minded contrary to our orthodox faith, all of whom we define are to be subjected to anathema. And with these we define that there shall be expelled from the holy Church of God and anathematized Honorius who was some time Pope of Old Rome, because of what we found written by him to Sergius, that in all respects he followed his view and confirmed his impious doctrines. We have also examined the synodal letter of Sophronius of holy memory, some time Patriarch of the Holy City of Christ our God, Jerusalem, and have found it in accordance with the true faith and with the Apostolic teachings, and with those of the holy approved Fathers. Therefore we have received it as orthodox and as salutary to the holy Catholic and Apostolic Church, and have decreed that it is right that his name be inserted in the diptychs of the Holy Churches.",
        "locator": "pp. 342–343; xiii.viii-p4"
      }
    ]
  },
  {
    "id": "council-constantinople-iii-definition",
    "ownerId": "constantinople-iii",
    "title": "Definition of faith",
    "category": "definition",
    "completeness": "excerpt",
    "editionId": "npnf2-xiv-1900",
    "locator": "pp. 344–346",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n385/mode/1up",
    "notes": "The definition as printed from session XVIII. The two earlier creeds are abbreviated by the historical edition.",
    "sections": [
      {
        "id": "paragraph-01",
        "title": "Paragraph 1",
        "text": "The holy, great, and Ecumenical Synod which has been assembled by the grace of God, and the religious decree of the most religious and faithful and mighty Sovereign Constantine, in this God-protected and royal city of Constantinople, New Rome, in the Hall of the imperial Palace, called Trullus, has decreed as follows.",
        "locator": "p. 344; xiii.x-p3"
      },
      {
        "id": "paragraph-02",
        "title": "Paragraph 2",
        "text": "The only-begotten Son, and Word of God the Father, who was made man in all things like unto us without sin, Christ our true God, has declared expressly in the words of the Gospel, “I am the light of the world; he that followeth me shall not walk in darkness, but shall have the light of life.” And again, “My peace I leave with you, my peace I give unto you.” Our most gentle Sovereign, the champion of orthodoxy, and opponent of evil doctrine, being reverentially led by this divinely uttered doctrine of peace, and having convened this our holy and Ecumenical assembly, has united the judgment of the whole Church. Wherefore this our holy and Ecumenical Synod having driven away the impious error which had prevailed for a certain time until now, and following closely the straight path of the holy and approved Fathers, has piously given its full assent to the five holy and Ecumenical Synods (that is to say, to that of the 318 holy Fathers who assembled in Nice against the raging Arius; and the next in Constantinople of the 150 God-inspired men against Macedonius the adversary of the Spirit, and the impious Apollinaris; and also the first in Ephesus of 200 venerable men convened against Nestorius the Judaizer; and that in Chalcedon of 630 God-inspired Fathers against Eutyches and Dioscorus hated of God; and in addition to these, to the last, that is the Fifth holy Synod assembled in this place, against Theodore of Mopsuestia, Origen, Didymus, and Evagrius, and the writings of Theodoret against the Twelve Chapters of the celebrated Cyril, and the Epistle which was said to be written by Ibas to Maris the Persian), renewing in all things the ancient decrees of religion, and chasing away the impious doctrines of irreligion. And this our holy and Ecumenical Synod inspired of God has set its seal to the Creed which was put forth by the 318 Fathers, and again religiously confirmed by the 150, which also the other holy synods cordially received and ratified for the taking away of every soul-destroying heresy.",
        "locator": "p. 344; xiii.x-p4"
      },
      {
        "id": "paragraph-03",
        "title": "Paragraph 3",
        "text": "The Nicene Creed of the 318 holy Fathers.",
        "locator": "p. 344; xiii.x-p5"
      },
      {
        "id": "paragraph-04",
        "title": "Paragraph 4",
        "text": "We believe, etc.",
        "locator": "p. 344; xiii.x-p6"
      },
      {
        "id": "paragraph-05",
        "title": "Paragraph 5",
        "text": "The Creed of the 150 holy Fathers assembled at Constantinople. We believe, etc.",
        "locator": "p. 344; xiii.x-p7"
      },
      {
        "id": "paragraph-06",
        "title": "Paragraph 6",
        "text": "The holy and Ecumenical Synod further says, this pious and orthodox Creed of the Divine grace would be sufficient for the full knowledge and confirmation of the orthodox faith. But as the author of evil, who, in the beginning, availed himself of the aid of the serpent, and by it brought the poison of death upon the human race, has not desisted, but in like manner now, having found suitable instruments for working out his will (we mean Theodorus, who was Bishop of Pharan, Sergius, Pyrrhus, Paul and Peter, who were Archbishops of this royal city, and moreover, Honorius who was Pope of the elder Rome, Cyrus Bishop of Alexandria, Macarius who was lately bishop of Antioch, and Stephen his disciple), has actively employed them in raising up for the whole Church the stumbling-blocks of one will and one operation in the two natures of Christ our true God, one of the Holy Trinity; thus disseminating, in novel terms, amongst the orthodox people, an heresy similar to the mad and wicked doctrine of the impious Apollinaris, Severus, and Themistius, and endeavouring craftily to destroy the perfection of the incarnation of the same our Lord Jesus Christ, our God, by blasphemously representing his flesh endowed with a rational soul as devoid of will or operation. Christ, therefore, our God, has raised up our faithful Sovereign, a new David, having found him a man after his own heart, who as it is written, “has not suffered his eyes to sleep nor his eyelids to slumber,” until he has found a perfect declaration of orthodoxy by this our God-collected and holy Synod; for, according to the sentence spoken of God, “Where two or three are gathered together in my name, there am I in the midst of them,” the present holy and Ecumenical Synod faithfully receiving and saluting with uplifted hands as well the suggestion which by the most holy and blessed Agatho, Pope of ancient Rome, was sent to our most pious and faithful Emperor Constantine, which rejected by name those who taught or preached one will and one operation in the dispensation of the incarnation of our Lord Jesus Christ who is our very God, has likewise adopted that other synodal suggestion which was sent by the Council holden under the same most holy Pope, composed of 125 Bishops, beloved of God, to his God-instructed tranquillity, as consonant to the holy Council of Chalcedon and to the Tome of the most holy and blessed Leo, Pope of the same old Rome, which was directed to St. Flavian, which also this Council called the Pillar of the right faith; and also agrees with the Synodal Epistles which were written by Blessed Cyril against the impious Nestorius and addressed to the Oriental Bishops. Following the five holy Ecumenical Councils and the holy and approved Fathers, with one voice defining that our Lord Jesus Christ must be confessed to be very God and very man, one of the holy and consubstantial and life-giving Trinity, perfect in Deity and perfect in humanity, very God and very man, of a reasonable soul and human body subsisting; consubstantial with the Father as touching his Godhead and consubstantial with us as touching his manhood; in all things like unto us, sin only excepted; begotten of his Father before all ages according to his Godhead, but in these last days for us men and for our salvation made man of the Holy Ghost and of the Virgin Mary, strictly and properly the Mother of God according to the flesh; one and the same Christ our Lord the only-begotten Son of two natures unconfusedly, unchangeably, inseparably indivisibly to be recognized, the peculiarities of neither nature being lost by the union but rather the proprieties of each nature being preserved, concurring in one Person and in one subsistence, not parted or divided into two persons but one and the same only-begotten Son of God, the Word, our Lord Jesus Christ, according as the Prophets of old have taught us and as our Lord Jesus Christ himself hath instructed us, and the Creed of the holy Fathers hath delivered to us; defining all this we likewise declare that in him are two natural wills and two natural operations indivisibly, inconvertibly, inseparably, inconfusedly, according to the teaching of the holy Fathers. And these two natural wills are not contrary the one to the other (God forbid!) as the impious heretics assert, but his human will follows and that not as resisting and reluctant, but rather as subject to his divine and omnipotent will. For it was right that the flesh should be moved but subject to the divine will, according to the most wise Athanasius. For as his flesh is called and is the flesh of God the Word, so also the natural will of his flesh is called and is the proper will of God the Word, as he himself says: “I came down from heaven, not that I might do mine own will but the will of the Father which sent me!” where he calls his own will the will of his flesh, inasmuch as his flesh was also his own. For as his most holy and immaculate animated flesh was not destroyed because it was deified but continued in its own state and nature (ὄρῳ τε καὶ λόγῳ), so also his human will, although deified, was not suppressed, but was rather preserved according to the saying of Gregory Theologus: “His will [i.e., the Saviour’s] is not contrary to God but altogether deified.”",
        "locator": "pp. 344–345; xiii.x-p8"
      },
      {
        "id": "paragraph-07",
        "title": "Paragraph 7",
        "text": "We glorify two natural operations indivisibly, immutably, inconfusedly, inseparably in the same our Lord Jesus Christ our true God, that is to say a divine operation and a human operation, according to the divine preacher Leo, who most distinctly asserts as follows: “For each form (μορφὴ) does in communion with the other what pertains properly to it, the Word, namely, doing that which pertains to the Word, and the flesh that which pertains to the flesh.”",
        "locator": "p. 345; xiii.x-p9"
      },
      {
        "id": "paragraph-08",
        "title": "Paragraph 8",
        "text": "For we will not admit one natural operation in God and in the creature, as we will not exalt into the divine essence what is created, nor will we bring down the glory of the divine nature to the place suited to the creature.",
        "locator": "p. 345; xiii.x-p10"
      },
      {
        "id": "paragraph-09",
        "title": "Paragraph 9",
        "text": "We recognize the miracles and the sufferings as of one and the same [Person], but of one or of the other nature of which he is and in which he exists, as Cyril admirably says. Preserving therefore the inconfusedness and indivisibility, we make briefly this whole confession, believing our Lord Jesus Christ to be one of the Trinity and after the incarnation our true God, we say that his two natures shone forth in his one subsistence in which he both performed the miracles and endured the sufferings through the whole of his economic conversation (δἰ ὅλης αὐτοῦ τῆς οἰκονομκῆς ἀναστροφῆς), and that not in appearance only but in very deed, and this by reason of the difference of nature which must be recognized in the same Person, for although joined together yet each nature wills and does the things proper to it and that indivisibly and inconfusedly. Wherefore we confess two wills and two operations, concurring most fitly in him for the salvation of the human race.",
        "locator": "pp. 345–346; xiii.x-p11"
      },
      {
        "id": "paragraph-10",
        "title": "Paragraph 10",
        "text": "These things, therefore, with all diligence and care having been formulated by us, we define that it be permitted to no one to bring forward, or to write, or to compose, or to think, or to teach a different faith. Whosoever shall presume to compose a different faith, or to propose, or teach, or hand to those wishing to be converted to the knowledge of the truth, from the Gentiles or Jews, or from any heresy, any different Creed; or to introduce a new voice or invention of speech to subvert these things which now have been determined by us, all these, if they be Bishops or clerics let them be deposed, the Bishops from the Episcopate, the clerics from the clergy; but if they be monks or laymen: let them be anathematized.",
        "locator": "p. 346; xiii.x-p12"
      }
    ]
  },
  {
    "id": "council-constantinople-iii-letter-agatho",
    "ownerId": "constantinople-iii",
    "title": "Letter of the council to Agatho",
    "category": "letter",
    "completeness": "complete",
    "editionId": "npnf2-xiv-1900",
    "locator": "pp. 349–350",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n390/mode/1up",
    "notes": "The council’s letter to Pope Agatho, as transmitted in the collections.",
    "sections": [
      {
        "id": "paragraph-01",
        "title": "Paragraph 1",
        "text": "A copy of the letter sent by the holy and Ecumenical Sixth Council to Agatho, the most blessed and most holy pope of Old Rome.",
        "locator": "p. 349; xiii.xii-p3"
      },
      {
        "id": "paragraph-02",
        "title": "Paragraph 2",
        "text": "The holy and ecumenical council which by the grace of God and the pious sanction of the most pious and faithful Constantine, the great Emperor, has been gathered together in this God-preserved and royal city, Constantinople, the new Rome, in the Secretum of the imperial (θείου, sacri) palace called Trullus, to the most holy and most blessed pope of Old Rome, Agatho, health in the Lord.",
        "locator": "p. 349; xiii.xii-p4"
      },
      {
        "id": "paragraph-03",
        "title": "Paragraph 3",
        "text": "Serious illnesses call for greater helps, as you know, most blessed [father]; and therefore Christ our true God, who is the creator and governing power of all things, gave a wise physician, namely your God-honoured sanctity, to drive away by force the contagion of heretical pestilence by the remedies of orthodoxy, and to give the strength of health to the members of the church. Therefore to thee, as to the bishop of the first see of the Universal Church, we leave what must be done, since you willingly take for your standing ground the firm rock of the faith, as we know from having read your true confession in the letter sent by your fatherly beatitude to the most pious emperor: and we acknowledge that this letter was divinely written (perscriptas) as by the Chief of the Apostles, and through it we have cast out the heretical sect of many errors which had recently sprung up, having been urged to making a decree by Constantine who divinely reigns, and wields a most clement sceptre. And by his help we have overthrown the error of impiety, having as it were laid siege to the nefarious doctrine of the heretics. And then tearing to pieces the foundations of their execrable heresy, and attacking them with spiritual and paternal arms, and confounding their tongues that they might not speak consistently with each other, we overturned the tower built up by these followers of this most impious heresy; and we slew them with anathema, as lapsed concerning the faith and as sinners, in the morning outside the camp of the tabernacle of God, that we may express ourselves after the manner of David, in accordance with the sentence already given concerning them in your letter, and their names are these: Theodore, bishop of Pharan, Sergius, Honorius, Cyrus, Paul, Pyrrhus and Peter. Moreover, in addition to these, we justly subjected to the anathema of heretics those also who live in their impiety which they have received, or, to speak more accurately, in the impiety of these God-hated persons, Apollinaris, Severus and Themestius, to wit, Macarius, who was the bishop of the great city of Antioch (and him we also stripped deservedly of his pastor’s robes on account of his impenitence concerning the orthodox faith and his obstinate stubbornness), and Stephen, his disciple in craziness and his teacher in impiety, also Polychronius, who was inveterate in his heretical doctrines, thus answering to his name; and finally all those who impenitently have taught or do teach, or now hold or have held similar doctrines.",
        "locator": "p. 349; xiii.xii-p5"
      },
      {
        "id": "paragraph-04",
        "title": "Paragraph 4",
        "text": "Up to now grief, sorrow, and many tears have been our portion. For we cannot laugh at the fall of our neighbours, nor exult with joy at their unbridled madness, nor have we been elated that we might fall all the more grievously because of this thing; not thus, O venerable and sacred head, have we been taught, we who hold Christ, the Lord of the universe, to be both benign and man-loving in the highest degree; for he exhorts us to be imitators of him in his priesthood so far as is possible, as becometh the good, and to obtain the pattern of his pastoral and conciliatory government. But also to true repentance the most Serene Emperor and ourselves have exhorted them in various ways, and we have conducted the whole matter with great religiousness and care. Nor have we been moved to do so for the sake of gain, nor by hatred, as you can easily see from what things have been done in each session, and related in the minutes, which are herewith sent to your blessedness: and you will understand from your holiness’s vicars, Theodore and George, presbyters beloved of God, and from John, the most religious deacon, and from Constantine, the most venerable sub-deacon, all of them your spiritual children and our well-loved brethren. So too you will hear the same things from those sent by your holy synod, the holy bishops who rightly and uprightly, in accordance with your discipline, decreed with us in the first chapter of the faith.",
        "locator": "pp. 349–350; xiii.xii-p7"
      },
      {
        "id": "paragraph-05",
        "title": "Paragraph 5",
        "text": "Thus, illuminated by the Holy Spirit, and instructed by your doctrine, we have cast forth the vile doctrines of impiety, making smooth the right path of orthodoxy, being in every way encouraged and helped in so doing by the wisdom and power of our most pious and serene Emperor Constantine. And then one of our number, the most holy præsul of this reigning Constantinople, in the first place assenting to the orthodox compositions sent by you to the most pious emperor as in all respects agreeable to the teaching of the approved Fathers and of the God-instructed Fathers, and of the holy five universal councils, we all, by the help of Christ our God, easily accomplished what we were striving after. For as God was the mover, so God also he crowned our council.",
        "locator": "p. 350; xiii.xii-p8"
      },
      {
        "id": "paragraph-06",
        "title": "Paragraph 6",
        "text": "Thereupon, therefore, the grace of the Holy Spirit shone upon us, displaying his power, through your assiduous prayers, for the uprooting of all weeds and every tree which brought not forth good fruit, and giving command that they should be consumed by fire. And we all agree both in heart and tongue, and hand, and have put forth, by the assistance of the life-giving Spirit, a definition, clean from all error, certain, and infallible; not ‘removing the ancient landmarks,’ as it is written (God forbid!), but remaining steadfast in the testimonies and authority of the holy and approved fathers, and defining that, as of two and in two natures (to wit, the divinity and the humanity) of which he is composed and in which he exists, Christ our true God is preached by us, and is glorified inseparably, unchangeably, unconfusedly, and undividedly; just so also we predicate of him two natural operations, undividedly, incontrovertibly, unconfusedly, inseparably, as has been declared in our synodal definition. These decrees the majesty of our God-copying Emperor assented to, and subscribed them with his own hand. And, as has been said, we rejected and condemned that most impious and unsubstantial heresy which affirmed but one will and one operation in the incarnate Christ our true God, and by so doing we have pressed sore upon the crowd who confound and who divide, and have extinguished the inflamed storm of other heresies, but we have set forth clearly with you the shining light of the orthodox faith, and we pray your paternal sanctity to confirm our decree by your honourable rescript; through which we confide in good hope in Christ that his merciful kindness will grant freely to the Roman State, committed to the care of our most clement Emperor, stability; and will adorn with daily yokes and victories his most serene clemency; and that in addition to the good things he has here bestowed upon us, he will set your God-honoured holiness before his tremendous tribunal as one who has sincerely confessed the true faith, preserving it unsullied and keeping good ward over the orthodox flocks committed to him by God.",
        "locator": "p. 350; xiii.xii-p9"
      },
      {
        "id": "paragraph-07",
        "title": "Paragraph 7",
        "text": "We and all who are with us salute all the brethren in Christ who are with your blessedness.",
        "locator": "p. 350; xiii.xii-p10"
      }
    ]
  },
  {
    "id": "council-nicaea-ii-definition",
    "ownerId": "nicaea-ii",
    "title": "Decree of the Second Council of Nicaea",
    "category": "definition",
    "completeness": "excerpt",
    "editionId": "npnf2-xiv-1900",
    "locator": "pp. 549–550",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n590/mode/1up",
    "notes": "The text as printed, with the earlier creed abbreviated by the editor. The distinction between veneration and worship is included.",
    "sections": [
      {
        "id": "paragraph-01",
        "title": "Paragraph 1",
        "text": "The holy, great, and Ecumenical Synod which by the grace of God and the will of the pious and Christ-loving Emperors, Constantine and Irene, his mother, was gathered together for the second time at Nice, the illustrious metropolis of Bithynia, in the holy church of God which is named Sophia, having followed the tradition of the Catholic Church, hath defined as follows:",
        "locator": "p. 549; xvi.xii-p3"
      },
      {
        "id": "paragraph-02",
        "title": "Paragraph 2",
        "text": "Christ our Lord, who hath bestowed upon us the light of the knowledge of himself, and hath redeemed us from the darkness of idolatrous madness, having espoused to himself the Holy Catholic Church without spot or defect, promised that he would so preserve her: and gave his word to this effect to his holy disciples when he said: “Lo! I am with you always, even unto the end of the world,” which promise he made, not only to them, but to us also who should believe in his name through their word. But some, not considering of this gift, and having become fickle through the temptation of the wily enemy, have fallen from the right faith; for, withdrawing from the traditions of the Catholic Church, they have erred from the truth and as the proverb saith: “The husbandmen have gone astray in their own husbandry and have gathered in their hands nothingness,” because certain priests, priests in name only, not in fact, had dared to speak against the God-approved ornament of the sacred monuments, of whom God cries aloud through the prophet, “Many pastors have corrupted my vineyard, they have polluted my portion.”",
        "locator": "p. 549; xvi.xii-p4"
      },
      {
        "id": "paragraph-03",
        "title": "Paragraph 3",
        "text": "And, forsooth, following profane men, led astray by their carnal sense, they have calumniated the Church of Christ our God, which he hath espoused to himself, and have failed to distinguish between holy and profane, styling the images of our Lord and of his Saints by the same name as the statues of diabolical idols. Seeing which things, our Lord God (not willing to behold his people corrupted by such manner of plague) hath of his good pleasure called us together, the chief of his priests, from every quarter, moved with a divine zeal and brought hither by the will of our princes, Constantine and Irene, to the end that the traditions of the Catholic Church may receive stability by our common decree. Therefore, with all diligence, making a thorough examination and analysis, and following the trend of the truth, we diminish nought, we add nought, but we preserve unchanged all things which pertain to the Catholic Church, and following the Six Ecumenical Synods, especially that which met in this illustrious metropolis of Nice, as also that which was afterwards gathered together in the God-protected Royal City.",
        "locator": "p. 549; xvi.xii-p5"
      },
      {
        "id": "paragraph-04",
        "title": "Paragraph 4",
        "text": "We believe…life of the world to come. Amen.",
        "locator": "p. 549; xvi.xii-p6"
      },
      {
        "id": "paragraph-05",
        "title": "Paragraph 5",
        "text": "We detest and anathematize Arius and all the sharers of his absurd opinion; also Macedonius and those who following him are well styled “Foes of the Spirit” (Pneumatomachi). We confess that our Lady, St. Mary, is properly and truly the Mother of God, because she was the Mother after the flesh of One Person of the Holy Trinity, to wit, Christ our God, as the Council of Ephesus has already defined when it cast out of the Church the impious Nestorius with his colleagues, because he taught that there were two Persons [in Christ]. With the Fathers of this synod we confess that he who was incarnate of the immaculate Mother of God and Ever-Virgin Mary has two natures, recognizing him as perfect God and perfect man, as also the Council of Chalcedon hath promulgated, expelling from the divine Atrium [αὐλῆς] as blasphemers, Eutyches and Dioscorus; and placing in the same category Severus, Peter and a number of others, blaspheming in divers fashions. Moreover, with these we anathematize the fables of Origen, Evagrius, and Didymus, in accordance with the decision of the Fifth Council held at Constantinople. We affirm that in Christ there be two wills and two operations according to the reality of each nature, as also the Sixth Synod, held at Constantinople, taught, casting out Sergius, Honorius, Cyrus, Pyrrhus, Macarius, and those who agree with them, and all those who are unwilling to be reverent.",
        "locator": "pp. 549–550; xvi.xii-p8"
      },
      {
        "id": "paragraph-06",
        "title": "Paragraph 6",
        "text": "To make our confession short, we keep unchanged all the ecclesiastical traditions handed down to us, whether in writing or verbally, one of which is the making of pictorial representations, agreeable to the history of the preaching of the Gospel, a tradition useful in many respects, but especially in this, that so the incarnation of the Word of God is shown forth as real and not merely phantastic, for these have mutual indications and without doubt have also mutual significations.",
        "locator": "p. 550; xvi.xii-p9"
      },
      {
        "id": "paragraph-07",
        "title": "Paragraph 7",
        "text": "We, therefore, following the royal pathway and the divinely inspired authority of our Holy Fathers and the traditions of the Catholic Church (for, as we all know, the Holy Spirit indwells her), define with all certitude and accuracy that just as the figure of the precious and life-giving Cross, so also the venerable and holy images, as well in painting and mosaic as of other fit materials, should be set forth in the holy churches of God, and on the sacred vessels and on the vestments and on hangings and in pictures both in houses and by the wayside, to wit, the figure of our Lord God and Saviour Jesus Christ, of our spotless Lady, the Mother of God, of the honourable Angels, of all Saints and of all pious people. For by so much more frequently as they are seen in artistic representation, by so much more readily are men lifted up to the memory of their prototypes, and to a longing after them; and to these should be given due salutation and honourable reverence (ἀσπασμὸν καὶ τιμητικὴν προσκύνησιν), not indeed that true worship of faith (λατρείαν) which pertains alone to the divine nature; but to these, as to the figure of the precious and life-giving Cross and to the Book of the Gospels and to the other holy objects, incense and lights may be offered according to ancient pious custom. For the honour which is paid to the image passes on to that which the image represents, and he who reveres the image reveres in it the subject represented. For thus the teaching of our holy Fathers, that is the tradition of the Catholic Church, which from one end of the earth to the other hath received the Gospel, is strengthened. Thus we follow Paul, who spake in Christ, and the whole divine Apostolic company and the holy Fathers, holding fast the traditions which we have received. So we sing prophetically the triumphal hymns of the Church, “Rejoice greatly, O daughter of Sion; Shout, O daughter of Jerusalem. Rejoice and be glad with all thy heart. The Lord hath taken away from thee the oppression of thy adversaries; thou art redeemed from the hand of thine enemies. The Lord is a King in the midst of thee; thou shalt not see evil any more, and peace be unto thee forever.”",
        "locator": "p. 550; xvi.xii-p10"
      },
      {
        "id": "paragraph-08",
        "title": "Paragraph 8",
        "text": "Those, therefore who dare to think or teach otherwise, or as wicked heretics to spurn the traditions of the Church and to invent some novelty, or else to reject some of those things which the Church hath received (e.g., the Book of the Gospels, or the image of the cross, or the pictorial icons, or the holy reliques of a martyr), or evilly and sharply to devise anything subversive of the lawful traditions of the Catholic Church or to turn to common uses the sacred vessels or the venerable monasteries, if they be Bishops or Clerics, we command that they be deposed; if religious or laics, that they be cut off from communion.",
        "locator": "p. 550; xvi.xii-p11"
      }
    ]
  },
  {
    "id": "council-nicaea-ii-canons",
    "ownerId": "nicaea-ii",
    "title": "Twenty-two canons of Nicaea II",
    "category": "canons",
    "completeness": "complete",
    "editionId": "npnf2-xiv-1900",
    "locator": "pp. 555–570",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n596/mode/1up",
    "notes": "The twenty-two received canons with printed rubrics. Historical anti-Jewish wording is retained as source evidence, not endorsed.",
    "sections": [
      {
        "id": "canon-01",
        "title": "Canon I",
        "text": "That the sacred Canons are in all things to be observed.\n\nThe pattern for those who have received the sacerdotal dignity is found in the testimonies and instructions laid down in the canonical constitutions, which we receiving with a glad mind, sing unto the Lord God in the words of the God-inspired David, saying: “I have had as great delight in the way of thy testimonies as in all manner of riches.” “Thou hast commanded righteousness as thy testimonies for ever.” “Grant me understanding and I shall live.” Now if the word of prophesy bids us keep the testimonies of God forever and to live by them, it is evident that they must abide unshaken and without change. Therefore Moses, the prophet of God, speaketh after this manner: “To them nothing is to be added, and from them nothing is to be taken away.” And the divine Apostle glorying in them cries out, “which things the angels desire to look into,” and, “if an angel preach to you anything besides that which ye have received, let him be anathema.” Seeing these things are so, being thus well-testified unto us, we rejoice over them as he that hath found great spoil, and press to our bosom with gladness the divine canons, holding fast all the precepts of the same, complete and without change, whether they have been set forth by the holy trumpets of the Spirit, the renowned Apostles, or by the Six Ecumenical Councils, or by Councils locally assembled for promulgating the decrees of the said Ecumenical Councils, or by our holy Fathers. For all these, being illumined by the same Spirit, defined such things as were expedient. Accordingly those whom they placed under anathema, we likewise anathematize; those whom they deposed, we also depose; those whom they excommunicated, we also excommunicate; and those whom they delivered over to punishment, we subject to the same penalty. And now “let your conversation be without covetousness,” crieth out Paul the divine Apostle, who was caught up into the third heaven and heard unspeakable words.",
        "locator": "p. 555; xvi.xiv.i-p4, xvi.xiv.i-p5"
      },
      {
        "id": "canon-02",
        "title": "Canon II",
        "text": "That he who is to be ordained a Bishop must be steadfastly resolved to observe the canons, otherwise he shall not be ordained.\n\nWhen we recite the psalter, we promise God: “I will meditate upon thy statutes, and will not forget thy words.” It is a salutary thing for all Christians to observe this, but it is especially incumbent upon those who have received the sacerdotal dignity. Therefore we decree, that every one who is raised to the rank of the episcopate shall know the psalter by heart, so that from it he may admonish and instruct all the clergy who are subject to him. And diligent examination shall be made by the metropolitan whether he be zealously inclined to read diligently, and not merely now and then, the sacred canons, the holy Gospel, and the book of the divine Apostle, and all other divine Scripture; and whether he lives according to God’s commandments, and also teaches the same to his people. For the special treasure (οὐσία) of our high priesthood is the oracles which have been divinely delivered to us, that is the true science of the Divine Scriptures, as says Dionysius the Great. And if his mind be not set, and even glad, so to do and teach, let him not be ordained. For says God by the prophet, “Thou hast rejected knowledge, I will also reject thee, that thou shalt be no priest to me.”",
        "locator": "p. 556; xvi.xiv.ii-p2, xvi.xiv.ii-p3"
      },
      {
        "id": "canon-03",
        "title": "Canon III",
        "text": "That it does not pertain to princes to choose a Bishop.\n\nLet every election of a bishop, presbyter, or deacon, made by princes stand null, according to the canon which says: If any bishop making use of the secular powers shall by their means obtain jurisdiction over any church, he shall be deposed, and also excommunicated, together with all who remain in communion with him. For he who is raised to the episcopate must be chosen by bishops, as was decreed by the holy fathers of Nice in the canon which says: It is most fitting that a bishop be ordained by all the bishops in the province; but if this is difficult to arrange, either on account of urgent necessity, or because of the length of the journey, three bishops at least having met together and given their votes, those also who are absent having signified their assent by letters, the ordination shall take place. The confirmation of what is thus done, shall in each province be given by the metropolitan thereof.",
        "locator": "p. 557; xvi.xiv.iii-p2, xvi.xiv.iii-p3"
      },
      {
        "id": "canon-04",
        "title": "Canon IV",
        "text": "That Bishops are to abstain from all receiving of gifts.\n\nThe Church’s herald, Paul the divine Apostle, laying down a rule (κανόνα) not only for the presbyters of Ephesus but for the whole company of the priesthood, speaks thus explicitly, saying, “I have coveted no man’s silver or gold, or apparel. I have shewed you all things, how that so labouring ye ought to support the weak;” for he accounted it more blessed to give. Therefore we being taught by him do decree, that under no circumstances, shall a Bishop for the sake of filthy lucre invent feigned excuses for sins, and exact gold or silver or other gifts from the bishops, clergy, or monks who are subject to him. For says the Apostle, “The unrighteous shall not possess the kingdom of God,” and, “The children ought not to lay up for the parents, but the parents for the children.” If then any is found, who for the sake of exacting gold or any other gift, or who from personal feeling, has suspended from the ministry, or even excommunicated, any of the clergy subject to his jurisdiction, or who has closed any of the venerable temples, so that the service of God may not be celebrated in it, pouring out his madness even upon things insensible, and thus shewing himself to be without understanding, he shall be subjected to the same punishment he devised for others, and his trouble shall return on his own head, as a transgressor of God’s commandment and of the apostolic precepts. For Peter the supreme head (ἡ κερυφαία ἀκρότης) of the Apostles commands, “Feed the flock of God which is among you, taking the oversight thereof, not by constraint, but willingly; not for filthy lucre but of a ready mind; neither as being lords over the clergy (τῶν κλήρων [A.V. God’s heritage]); but being ensamples to the flock. And when the chief shepherd shall appear, ye shall receive a crown of glory that fadeth not away.”",
        "locator": "pp. 557–558; xvi.xiv.iv-p2, xvi.xiv.iv-p3"
      },
      {
        "id": "canon-05",
        "title": "Canon V",
        "text": "That they who cast contumely upon clerics because they have been ordained in the church without bringing a gift with them, are to be published with a fine.\n\nIt is a sin unto death when men incorrigibly continue in their sin, but they sin more deeply, who proudly lifting themselves up oppose piety and sincerity, accounting mammon of more worth than obedience to God, and caring nothing for his canonical precepts. The Lord God is not found among such, unless, perchance, having been humbled by their own fall, they return to a sober mind. It behoves them the rather to turn to God with a contrite heart and to pray for forgiveness and pardon of so grave a sin, and no longer to boast in an unholy gift. For the Lord is nigh unto them that are of a contrite heart. With regard, therefore, to those who pride themselves that because of their benefactions of gold they were ordained in the Church, and resting confidently in this evil custom (so alien from God and inconsistent with the whole priesthood), with a proud look and open mouth vilify with abusive words those who on account of the strictness of their life were chosen by the Holy Ghost and have been ordained without any gift of money, we decree in the first place that they take the lowest place in their order; but if they do not amend let them be subjected to a fine. But if it appear that any one has done this [i.e., given money], at any time as a price for ordination, let him be dealt with according to the Apostolic Canon which says: “If a bishop has obtained possession of his dignity by means of money (the same rule applies also to a presbyter or deacon) let him be deposed and also the one who ordained him, and let him also be altogether cut off from communion, even as Simon Magus was by me Peter.” To the same effect is the second canon of our holy fathers of Chalcedon, which says: If any bishop gives ordination in return for money, and puts up for sale that which cannot be sold, and ordains for money a bishop or chorepiscopus, or presbyter, or deacon, or any other of those who are reckoned among the clergy; or who for money shall appoint anyone to the office of œconomus, advocate, or paramonarius; or, in a word, who hath done anything else contrary to the canon, for the sake of filthy lucre—he who hath undertaken to do anything of this sort, having been convicted, shall be in danger of losing his degree. And he who has been ordained shall derive no advantage from the ordination or promotion thus negotiated; but let him remain a stranger to the dignity and responsibility which he attained by means of money. And if any one shall appear to have acted as a go-between in so shameful and godless a traffic, he also, if he be a cleric, shall be removed from his degree; if he be a layman or a monk, let him be excommunicated.",
        "locator": "pp. 558–559; xvi.xiv.v-p2, xvi.xiv.v-p3"
      },
      {
        "id": "canon-06",
        "title": "Canon VI",
        "text": "Concerning the holding of a local Synod at the time appointed.\n\nSince there is a canon which says, twice a year in each province, the canonical enquiries shall be made in the gatherings of the bishops; but because of the inconveniences which those who thus came together had to undergo in travelling, the holy fathers of the Sixth Council decreed that once each year, without regard to place or excuse which might be urged, a council should be held and the things which are amiss corrected. This canon we now renew. And if any prince be found hindering this being carried out, let him be excommunicated. But if any of the metropolitans shall take no care that this be done, he being free from constraint or fear or other reasonable excuse, let him be subjected to the canonical penalties. While the council is engaged in considering the canons or matters which have regard to the Gospel, it behoves the assembled Bishops, with all attention and grave thought to guard the divine and life-giving commandments of God, for in keeping of them there is great reward; because our lamp is the commandment, and our light is the law, and trial and discipline are the way of life, and the commandment of the Lord shining afar giveth light to the eyes. It is not permitted to a metropolitan to demand any of those things which the bishops bring with them, whether it be a horse or any other gift. If he be convicted of doing anything of this sort, he shall restore fourfold.",
        "locator": "pp. 559–560; xvi.xiv.vi-p2, xvi.xiv.vi-p3"
      },
      {
        "id": "canon-07",
        "title": "Canon VII",
        "text": "That to churches consecrated without any deposit of the reliques of the Saints, the defect should be made good.\n\nPaul the divine Apostle says: “The sins of some are open beforehand, and some they follow after.” These are their primary sins, and other sins follow these. Accordingly upon the heels of the heresy of the traducers of the Christians, there followed close other ungodliness. For as they took out of the churches the presence of the venerable images, so likewise they cast aside other customs which we must now revive and maintain in accordance with the written and unwritten law. We decree therefore that relics shall be placed with the accustomed service in as many of the sacred temples as have been consecrated without the relics of the Martyrs. And if any bishop from this time forward is found consecrating a temple without holy relics, he shall be deposed, as a transgressor of the ecclesiastical traditions.",
        "locator": "p. 560; xvi.xiv.vii-p2, xvi.xiv.vii-p3"
      },
      {
        "id": "canon-08",
        "title": "Canon VIII",
        "text": "That Hebrews ought not to be received unless they have been converted in sincerity of heart.\n\nSince certain, erring in the superstitions of the Hebrews, have thought to mock at Christ our God, and feigning to be converted to the religion of Christ do deny him, and in private and secretly keep the Sabbath and observe other Jewish customs, we decree that such persons be not received to communion, nor to prayers, nor into the Church; but let them be openly Hebrews according to their religion, and let them not bring their children to baptism, nor purchase or possess a slave. But if any of them, out of a sincere heart and in faith, is converted and makes profession with his whole heart, setting at naught their customs and observances, and so that others may be convinced and converted, such an one is to be received and baptized, and his children likewise; and let them be taught to take care to hold aloof from the ordinances of the Hebrews. But if they will not do this, let them in no wise be received.",
        "locator": "p. 561; xvi.xiv.viii-p2, xvi.xiv.viii-p3"
      },
      {
        "id": "canon-09",
        "title": "Canon IX",
        "text": "That none of the books containing the heresy of the traducers of the Christians are to be hid.\n\nAll the childish devices and mad ravings which have been falsely written against the venerable images, must be delivered up to the Episcopium of Constantinople, that they may be locked away with other heretical books. And if anyone is found hiding such books, if he be a bishop or presbyter or deacon, let him be deposed; but if he be a monk or layman, let him be anathema.",
        "locator": "p. 561; xvi.xiv.ix-p2, xvi.xiv.ix-p3"
      },
      {
        "id": "canon-10",
        "title": "Canon X",
        "text": "That no cleric ought to leave his diocese and go into another without the knowledge of the Bishop.\n\nSince certain of the clergy, misinterpreting the canonical constitutions, leave their own diocese and run into other dioceses, especially into this God-protected royal city, and take up their abode with princes, celebrating liturgies in their oratories, it is not permitted to receive such persons into any house or church without the license of their own Bishop and also that of the Bishop of Constantinople. And if any clerk shall do this without such license, and shall so continue, let him be deposed. With regard to those who have done this with the knowledge of the aforesaid Bishops, it is not lawful for them to undertake mundane and secular responsibilities, since this is forbidden by the sacred canons. And if anyone is discovered holding the office of those who are called Meizoteroi; let him either lay it down, or be deposed from the priesthood. Let him rather be the instructor of the children and others of the household, reading to them the Divine Scriptures, for to this end he received the priesthood.",
        "locator": "p. 562; xvi.xiv.x-p2, xvi.xiv.x-p3"
      },
      {
        "id": "canon-11",
        "title": "Canon XI",
        "text": "That Œconomi ought to be in the Episcopal palaces and in the Monasteries.\n\nSince we are under obligation to guard all the divine canons, we ought by all means to maintain in its integrity that one which says œconomi are to be in each church. If the metropolitan appoints in his Church an œconomus, he does well; but if he does not, it is permitted to the Bishop of Constantinople by his own (ἰδίας) authority to choose an œconomus for the Church of the Metropolitan. A like authority belongs to the metropolitans, if the Bishops who are subject to them do not wish to appoint œconomi in their churches. The same rule is also to be observed with respect to monasteries.",
        "locator": "pp. 562–563; xvi.xiv.xi-p2, xvi.xiv.xi-p3"
      },
      {
        "id": "canon-12",
        "title": "Canon XII",
        "text": "That a Bishop or Hegumenos ought not to alienate any part of the suburban estate of the church.\n\nIf bishop or hegumenos is found alienating any part of the farm lands of the bishoprick or monastery into the hands of secular princes, or surrendering them to any other person, such act is null according to the canon of the holy Apostles, which says: “Let the bishop take care of all the Church’s goods, and let him administer the same according as in the sight of God.” It is not lawful for him to appropriate any part himself, or to confer upon his relations the things which belong to God. If they are poor let them be helped among the poor; but let them not be used as a pretext for smuggling away the Church’s property. And if it be urged that the land is only a loss and yields no profit, the place is not on that account to be given to the secular rulers, who are in the neighbourhood; but let it be given to clergymen or husbandmen. And if they have resorted to dishonest craft, so that the ruler has bought the land from the husbandman or cleric, such transaction shall likewise be null, and the land shall be restored to the bishoprick or monastery. And the bishop or hegumenos doing this shall be turned out, the bishop from his bishoprick and the hegumenos from his monastery, as those who wasted what they did not gather.",
        "locator": "p. 563; xvi.xiv.xii-p2, xvi.xiv.xii-p3"
      },
      {
        "id": "canon-13",
        "title": "Canon XIII",
        "text": "That they are worthy of special condemnation who turn the monasteries into public houses.\n\nDuring the calamity which was brought to pass in the Churches, because of our sins, some of the sacred houses, for example, bishops’ palaces and monasteries, were seized by certain men and became public inns. If those who now hold them choose to give them back, so that they may be restored to their original use, well and good; but if not, and these persons are on the sacerdotal list, we command that they be deposed; if they be monks or laymen, that they be excommunicated, as those who have been condemned from the Father, and the Son, and the Holy Ghost, and assigned their place where the worm dieth not and the fire is not quenched, because they set themselves against the voice of the Lord, which says: “Make not my Father’s house an house of merchandise.”",
        "locator": "p. 564; xvi.xiv.xiii-p2, xvi.xiv.xiii-p3"
      },
      {
        "id": "canon-14",
        "title": "Canon XIV",
        "text": "That no one without ordination ought to read in the ambo during the synaxis.\n\nThat there is a certain order established in the priesthood is very evident to all, and to guard diligently the promotions of the priesthood is well pleasing to God. Since therefore we see certain youths who have received the clerical tonsure, but who have not yet received ordination from the bishop, reading in the ambo during the Synaxis, and in doing this violating the canons, we forbid this to be done (from henceforth,) and let this prohibition be observed also amongst the monks. It is permitted to each hegumenos in his own monastery to ordain a reader, if he himself had received the laying on of hands by a bishop to the dignity of hegumenos, and is known to be a presbyter. Chorepiscopi may likewise, according to ancient custom and with the bishop’s authorization, appoint readers.",
        "locator": "p. 564; xvi.xiv.xiv-p2, xvi.xiv.xiv-p3"
      },
      {
        "id": "canon-15",
        "title": "Canon XV",
        "text": "That a clerk ought not to be set over two churches.\n\nFrom henceforth no clergyman shall be appointed over two churches, for this savours of merchandise and filthy lucre, and is altogether alien from ecclesiastical custom. We have heard by the very voice of the Lord that, “No man can serve two masters, for either he will hate the one and love the other, or else he will hold to the one and despise the other.” Each one, therefore, as says the Apostle, in the calling wherein he was called, in the same he ought to abide, and in one only church to give attendance. For in the affairs of the Church, what is gained through filthy lucre is altogether separate from God. To meet the necessities of this life, there are various occupations, by means of which, if one so desire, let him procure the things needful for the body. For says the Apostle, “These hands have ministered unto my necessities, and to them that were with me.” Occupations of this sort may be obtained in the God-protected city. But in the country places outside, because of the small number of people, let a dispensation be granted.",
        "locator": "p. 565; xvi.xiv.xv-p2, xvi.xiv.xv-p3"
      },
      {
        "id": "canon-16",
        "title": "Canon XVI",
        "text": "That it does not become one in holy orders to be clad in costly apparel.\n\nAll buffoonery and decking of the body ill becomes the priestly rank. Therefore those bishops and clerics who array themselves in gay and showy clothing ought to correct themselves, and if they do not amend they ought to be subjected to punishment. So likewise they who anoint themselves with perfumes. When the root of bitterness sprang up, there was poured into the Catholic Church the pollution of the heresy of the traducers of the Christians. And such as were defiled by it, not only detested the pictured images, but also set at naught all decorum, being exceedingly mad against those who lived gravely and religiously; so that in them was fulfilled that which is written, “The service of God is abominable to the sinner.” If therefore, any are found deriding those who are clad in poor and grave raiment, let them be corrected by punishment. For from early times every man in holy orders wore modest and grave clothing; and verily whatever is worn, not so much because of necessity, as for the sake of outward show, savours of dandyism, as says Basil the Great. Nor did anyone array himself in raiment embroidered with silk, nor put many coloured ornaments on the border of his garments; for they had heard from the lips of God that “They that wear soft clothing are in kings’ houses.”",
        "locator": "p. 566; xvi.xiv.xvi-p2, xvi.xiv.xvi-p3"
      },
      {
        "id": "canon-17",
        "title": "Canon XVII",
        "text": "That he shall not be allowed to begin the building of an oratory, who has not the means wherewith to finish it.\n\nCertain monks having left their monasteries because they desired to rule, and, unwilling to obey, are undertaking to build oratories, but have not the means to finish them. Now whoever shall undertake to do anything of this sort, let him be forbidden by the bishop of the place. But if he have the means wherewith to finish, let what he has designed be carried on to completion. The same rule is to be observed with regard to laymen and clerics.",
        "locator": "p. 566; xvi.xiv.xvii-p2, xvi.xiv.xvii-p3"
      },
      {
        "id": "canon-18",
        "title": "Canon XVIII",
        "text": "That women ought not to live in bishops’ houses, nor in monasteries of men.\n\n“Be ye without offence to those who are without,” says the divine Apostle. Now for women to live in Bishops’ houses or in monasteries is ground for grave offence. Whoever therefore is known to have a female slave or freewoman in the episcopal palace or in a monastery for the discharge of some service, let him be rebuked. And if he still continue to retain her, let him be deposed. If it happens that women are on the suburban estates, and the bishop or hegumenos desires to go thither, so long as the bishop or hegumenos is present, let no woman at that time continue her work, but let her betake herself to some other place until the bishop [or hegumenos] has departed, so that there be no occasion of complaint.",
        "locator": "p. 567; xvi.xiv.xviii-p2, xvi.xiv.xviii-p3"
      },
      {
        "id": "canon-19",
        "title": "Canon XIX",
        "text": "That the vows of those in holy orders and of monks, and of nuns are to be made without the exaction of gifts.\n\nThe abomination of filthy lucre has made such inroads among the rulers of the churches, that certain of those who call themselves religious men and women, forgetting the commandments of the Lord have been altogether led astray, and for the sake of money have received those presenting themselves for the sacerdotal order and the monastic life. And hence the first step of those so received being unlawful, the whole proceeding is rendered null, as says Basil the Great. For it is not possible that God should be served by means of mammon. If therefore, anyone is found doing anything of this kind, if he be a bishop or hegumenos, or one of the priesthood, either let him cease to do so any longer or else let him be deposed, according to the second canon of the Holy Council of Chalcedon. If the offender be an abbess, let her be sent away from her monastery, and placed in another in a subordinate position. In like manner is a hegumenos to be dealt with, who has not the ordination of a presbyter. With regard to what has been given by parents as a dowry for their children, or which persons themselves have contributed out of their own property, with the declaration that such gifts were made to God, we have decreed, that whether the persons in whose behalf the gifts were made, continue to live in the monastery or not, the gifts are to remain with the monastery in accordance with their first determination; unless indeed there be ground for complaint against the superior.",
        "locator": "p. 567; xvi.xiv.xix-p2, xvi.xiv.xix-p3"
      },
      {
        "id": "canon-20",
        "title": "Canon XX",
        "text": "That from henceforth, no double monastery shall be erected; and concerning the double monasteries already in existence.\n\nWe decree that from henceforth, no double monastery shall be erected; because this has become an offence and cause of complaint to many. In the case of those persons who with the members of their family propose to leave the world and follow the monastic life, let the men go into a monastery for men, and the women into a monastery for women; for this is well-pleasing to God. The double monasteries which are already in existence, shall observe the rule of our holy Father Basil, and shall be ordered by his precepts, monks and nuns shall not dwell together in the same monastery, for in thus living together adultery finds its occasion. No monk shall have access to a nunnery; nor shall a nun be permitted to enter a monastery for the sake of conversing with anyone therein. No monk shall sleep in a monastery for women, nor eat alone with a nun. When food is brought by men to the canonesses, let the abbess accompanied by some one of the aged nuns, receive it outside the gates of the women’s monastery. When a monk desires to see one of his kinswomen, who may be in the nunnery, let him converse with her in the presence of the abbess, and that in a very few words, and then let him speedily take his departure.",
        "locator": "p. 568; xvi.xiv.xx-p2, xvi.xiv.xx-p3"
      },
      {
        "id": "canon-21",
        "title": "Canon XXI",
        "text": "That monks are not to leave their monasteries and go into others.\n\nA monk or nun ought not to leave the monastery to which he or she is attached, and betake themselves to others. But if one do this, he ought to be received as a guest. It is not however proper that he be made a member of the monastery, without the consent of his hegumenos.",
        "locator": "p. 569; xvi.xiv.xxi-p2, xvi.xiv.xxi-p3"
      },
      {
        "id": "canon-22",
        "title": "Canon XXII",
        "text": "That when it happens that monks have to eat with women they ought to observe giving of thanks, and abstemiousness, and discretion.\n\nTo surrender all things to God, and not to serve our own wills, is great gain. For says the divine Apostle, “whether ye eat or drink, do all to the glory of God.” And Christ our God has bidden us in his Gospels, to cut off the beginning of sins; for not only is adultery rebuked by him, but even the movement of the mind towards the act of adultery when he says, “Whosoever looketh on a woman to lust after her, hath committed adultery with her already in his heart.” We who have been thus taught ought therefore to purify our minds. Now although all things are lawful, all things are not expedient, as we have been taught by the mouth of the Apostle. It is needful that all men should eat in order that they may live. And for those to whom life consists of marrying, and bringing forth children, and of the condition of the lay state, there is nothing unbecoming in men and women eating together, only let them give thanks to the giver of the food; but if there be the entertainments of the theatre, that is, Satanic songs accompanied with the meretricious inflections of harps, there come upon them, through these things, the curse of the prophet, who thus speaks: “Woe to them who drink wine with harp and psaltery, but they regard not the works of the Lord, and consider not the works of his hands.” Whenever persons of this sort are found among Christians, let them amend their ways; but if they will not do so, let there overtake them the penalties which have been enacted in the canons by our predecessors. With regard to those whose life is free from care and apart from men, that is, those who have resolved before the Lord God to carry the solitary yoke, they should sit down alone and in silence. Moreover it is also altogether unlawful for those who have chosen the priestly life to eat in private with women, unless it be with God-fearing and discreet men and women, so that even their feast may be turned to spiritual edification. The same rule is to be observed with relatives. Again, if it happen that a monk or priest while on a journey does not have with him what is absolutely necessary for him, and, because of his pressing needs, thinks well to turn aside into an inn or into someone’s house, this he is permitted to do, seeing that need compels.",
        "locator": "pp. 569–570; xvi.xiv.xxii-p2, xvi.xiv.xxii-p3"
      }
    ]
  },
  {
    "id": "council-nicaea-ii-letter",
    "ownerId": "nicaea-ii",
    "title": "Synodal letter to Constantine and Irene",
    "category": "letter",
    "completeness": "complete",
    "editionId": "npnf2-xiv-1900",
    "locator": "pp. 571–574",
    "sourceUrl": "https://archive.org/details/sevenecumenicalc00perc/page/n612/mode/1up",
    "notes": "Letter to Emperor Constantine VI and Empress Irene after the council. Its historical polemical language is retained.",
    "sections": [
      {
        "id": "paragraph-01",
        "title": "Paragraph 1",
        "text": "To our most religious and most serene princes, Constantine and Irene his mother. Tarasius, the unworthy bishop of your God-protected royal city, new Rome, and all the holy Council which met at the good pleasure of God and upon the command of your Christ-loving majesty in the renowned metropolis of Nice, the second council to assemble in this city.",
        "locator": "p. 571; xvi.xv-p3"
      },
      {
        "id": "paragraph-02",
        "title": "Paragraph 2",
        "text": "Christ our God (who is the head of the Church) was glorified, most noble princes, when your heart, which he holds in his hands, gave forth that good word bidding us to assemble in his name, in order that we might strengthen our hold on the sure, immovable, and God-given truth contained in the Church’s dogmas. As your heads were crowned with gold and most brilliant stones, so likewise were your minds adorned with the precepts of the Gospel and the teachings of the Fathers. And being the disciples and companions, as it were, of those whose sounds went forth into all the earth, ye became the leaders in the way of piety of all who bore the name of Christ, setting forth clearly the word of truth, and giving a brilliant example of orthodoxy and piety; so that ye were to the faithful as so many burning lamps. The Church which was ready to fall, ye upheld with your hands, strengthening it with sound doctrine, and bringing into the unity of a right judgment those who were at variance. We may therefore well say with boldness that it was through you that the good pleasure of God brought about the triumph of godliness, and filled our mouth with joy and our tongue with gladness. And these things our lips utter with a formal decree. For what is more glorious than to maintain the Church’s interests; and what else is more calculated to provoke our gladness?",
        "locator": "p. 571; xvi.xv-p4"
      },
      {
        "id": "paragraph-03",
        "title": "Paragraph 3",
        "text": "Certain men rose up, having the form of godliness, inasmuch as they were clothed with the dignity of the priesthood, but denying the power thereof; and thus deserving for themselves the charge of being but priests of Babylon. Of such the word of prophecy had before declared that “lawlessness went forth from the priests of Babylon.” Nay more, they banded themselves together in a sanhedrim, like to that which Caiaphas held, and became the propagators of ungodly doctrines. And having a mouth full of cursing and bitterness, they thought to win the mastery by means of abusive words. With a slanderous tongue and a pen of a like character, and objecting to the very terms used by God himself, they devised marvellous tales, and then proceeded to stigmatise as idolaters the royal priesthood and the holy nation, even those who had put on Christ, and by his grace had been kept safe from the folly of idols. And having a mind set upon evil, they took in hand unlawful deeds, thinking to suppress altogether the depicting of the venerable images. Accordingly, as many icons as were set in mosaic work they dug out, and those which were in painted waxwork, they scraped away; thus turning the comely beauty of the sacred temples into complete disorder. Among doings of this sort, it is to be specially noted that the pictures set up on tablets in memory of Christ our God and of his Saints, they gave over to the flames. Finally, in a word, having desecrated our churches, they reduced them to utter confusion. Then some bishops became the leaders of this heresy and where before was peace, they fomented strife among the people; and instead of wheat sowed tares in the Church’s fields. They mingled wine with water, and gave the foul draught to those about them. Although but Arabian wolves, they hid themselves under sheeps’ clothing, and by specious reasoning against the truth sought to commend their lie. But all the while “they hatched asps’ eggs and wove a spider’s web,” as says the prophet; and “he that would eat of their eggs, having crushed one, found it to be addled, with a basilisk within it,” and giving forth a deadly stench.",
        "locator": "p. 571; xvi.xv-p5"
      },
      {
        "id": "paragraph-04",
        "title": "Paragraph 4",
        "text": "In such a state of affairs, with a lie busy destroying the truth, ye, most gracious and most noble princes, did not idly allow so grave a plague, and such soul-destroying error long to continue in your day. But moved by the divine Spirit which abideth in you, ye set yourselves with all your strength utterly to exterminate it, and thus preserve the stability of the Church’s government, and likewise concord among your subjects; so that your whole empire might be established in peace agreeably with the name [Irene] you bear. Ye rightly reasoned, that it was not to be patiently endured, that while in other matters we could be of one mind and live in concord, yet in what ought to be the chief concern of our life, the peace of the Churches, there was amongst us strife and division. And that too, when Christ being our head, we ought to be members one of another, and one body, by our mutual agreement and faith. Accordingly, ye commanded our holy and numerously-attended council to assemble in the metropolis of Nice, in order that after having rid the Church of division, we might restore to unity the separated members, and might be careful to rend and utterly destroy the coarse cloak of false doctrine, which they had woven of thorn fibre, and unfold again the fair robe of orthodoxy.",
        "locator": "pp. 571–572; xvi.xv-p7"
      },
      {
        "id": "paragraph-05",
        "title": "Paragraph 5",
        "text": "And now having carefully traced the traditions of the Apostles and Fathers, we are bold to speak. Having but one mind by the inbreathing of the most Holy Spirit, and being all knit together in one, and understanding the harmonious tradition of the Catholic Church, we are in perfect harmony with the symphonies set forth by the six, holy and ecumenical councils; and accordingly we have anathematised the madness of Arius, the frenzy of Macedonius, the senseless understanding of Appolinarius, the man-worship of Nestorius, the irreverent mingling of the natures devised by Eutyches and Dioscorus, and the many-headed hydra which is their companion. We have also anathematised the idle tales of Origen, Didymus, and Evagrius; and the doctrine of one will held by Sergius, Honorius, Cyrus, and Pyrrhus, or rather, we have anathematised their own evil will. Finally, taught by the Spirit, from whom we have drawn pure water, we have with one accord and one soul, altogether wiped out with the sponge of the divine dogmas the newly devised heresy, well-worthy to be classed with those just mentioned, which springing up after them, uttered such empty nonsense about the sacred icons. And the contrivers of this vain, but revolutionary babbling we have cast forth far from the Church’s precincts.",
        "locator": "p. 572; xvi.xv-p8"
      },
      {
        "id": "paragraph-06",
        "title": "Paragraph 6",
        "text": "And as the hands and feet are moved in accordance with the directions of the mind, so likewise, we, having received the grace and strength of the Spirit, and having also the assistance and co-operation of your royal authority, have with one voice declared as piety and proclaimed as truth: that the sacred icons of our Lord Jesus Christ are to be had and retained, inasmuch as he was very man; also those which set forth what is historically narrated in the Gospels; and those which represent our undefiled Lady, the holy Mother of God; and likewise those of the Holy Angels (for they have manifested themselves in human form to those who were counted worthy of the vision of them), or of any of the Saints. [We have also decreed] that the brave deeds of the Saints be pourtrayed on tablets and on the walls, and upon the sacred vessels and vestments, as hath been the custom of the holy Catholic Church of God from ancient times; which custom was regarded as having the force of law in the teaching both of those holy leaders who lived in the first ages of the Church, and also of their successors our reverend Fathers. [We have likewise decreed] that these images are to be reverenced (προσκυνεῖν), that is, salutations are to be offered to them. The reason for using the word is, that it has a two-fold signification. For κυνεῖν in the old Greek tongue signifies both “to salute” and “to kiss.” And the preposition προς gives to it the additional idea of strong desire towards the subject; as for example, we have φέρω and προσφέρω, κυρῶ and προσκυρῶ, and so also we have κυνέω and προσκυνέω. Which last word implies salutation and strong love; for that which one loves he also reverences (προσκυνεῖ) and what he reverences that he greatly loves, as the everyday custom, which we observe towards those we love, bears witness, and in which both ideas are practically illustrated when two friends meet together. The word is not only made use of by us, but we also find it set down in the Divine Scriptures by the ancients. For it is written in the histories of the Kings, “And David rose up and fell upon his face and did reverence to (προσεκυνήσε) Jonathan three times and kissed him” (1 Kings xx. 41). And what is it that the Lord in the Gospel says concerning the Pharisees? “They love the uppermost rooms at feasts and greetings (ἀσπασμοὺς) in the markets.” It is evident that by “greetings” here, he means reverence (προσκύνησιν) for the Pharisees being very high-minded and thinking themselves to be righteous were eager to be reverenced by all, but not [merely] to be kissed. For to receive salutations of this latter sort savoured too much of lowly humility, and this was not to the Pharisees’ liking. We have also the example of Paul the divine Apostle, as Luke in the Acts of the Apostles relates: “When we were come to Jerusalem, the brethren received us gladly, and the day following Paul went in with us unto James, and all the presbyters were present. And when he had saluted (ἀσπασάμενος) them, he declared particularly what things God had wrought among the Gentiles by his ministry” (Acts xxi. 17, 18, 19). By the salutation here mentioned, the Apostle evidently intended to render that reverence of honour (τιμητικὴν προσκύνησιν) which we shew to one another, and of which he speaks when he says concerning Jacob, that “he reverenced (προσεκύνησεν) the top of his staff” (Heb. xi. 21). With these examples agrees what Gregory surnamed Theologus says: “Honour Bethlehem, and reverence (προσκυνήσον) the manger.”",
        "locator": "pp. 572–573; xvi.xv-p9"
      },
      {
        "id": "paragraph-07",
        "title": "Paragraph 7",
        "text": "Now who of those rightly and sincerely understanding the Divine Scriptures, has ever supposed that these examples which we have cited speak of the worship in spirit (τῆς ἐν πνεύματι λατρείας)? [Certainly no one has ever thought so] except perhaps some persons utterly bereft of sense and ignorant of all knowledge of the Scriptures and of the teaching of the Fathers. Surely Jacob did not adore (ἐλάτρευσεν) the top of his staff; and surely Gregory Theologus does not bid us to adore (λατρεύειν) the manger? By no means.",
        "locator": "p. 573; xvi.xv-p10"
      },
      {
        "id": "paragraph-08",
        "title": "Paragraph 8",
        "text": "Again, when offering salutations to the life-giving Cross, we together sing: “We reverence (προσκυνῶμεν), thy cross, O Lord, and we also reverence (προσκυνῶμεν) the spear which opened the life-giving side of thy goodness.” This is clearly but a salutation, and is so called, and its character is evinced by our touching the things mentioned with our lips. We grant that the word προσκύνησις is frequently found in the Divine Scriptures and in the writings of our learned and holy Fathers for the worship in spirit (ἐπὶ της ἐν πνεύματι λατρείας), since, being a word of many significations, it may be used to express that kind of reverence which is service. As there is also the veneration of honour, love and fear. In this sense it is, that we venerate your glorious and most noble majesty. So also there is another veneration which comes of fear alone, thus Jacob venerated Esau. Then there is the veneration of gratitude, as Abraham reverenced the sons of Heth, for the field which he received from them for a burying place for Sarah his wife. And finally, those looking to obtain some gift, venerate those who are above them, as Jacob venerated Pharaoh. Therefore because this term has these many significations, the Divine Scriptures teaching us, “Thou shalt venerate the Lord thy God, and him only shalt thou serve,” says simply that veneration is to be given to God, but does not add the word “only;” for veneration being a word of wide meaning is an ambiguous term; but it goes on to say “thou shalt serve (λατρεύσεις) him only,” for to God alone do we render latria.",
        "locator": "p. 573; xvi.xv-p11"
      },
      {
        "id": "paragraph-09",
        "title": "Paragraph 9",
        "text": "The things which we have decreed, being thus well supported, it is confessedly and beyond all question acceptable and well-pleasing before God, that the images of our Lord Jesus Christ as man, and those of the undefiled Mother of God, the ever-virgin Mary, and of the honourable Angels and of all Saints, should be venerated and saluted. And if anyone does not so believe, but undertakes to debate the matter further and is evil affected with regard to the veneration due the sacred images, such an one our holy ecumenical council (fortified by the inward working of the Spirit of God, and by the traditions of the Fathers and of the Church) anathematises. Now anathema is nothing less than complete separation from God. For if any are quarrelsome and will not obediently accept what has now been decreed, they but kick against the pricks, and injure their own souls in their fighting against Christ. And in taking pleasure at the insults which are offered to the Church, they clearly shew themselves to be of those who madly make war upon piety, and are therefore to be regarded as in the same category with the heretics of old times, and their companions and brethren in ungodliness.",
        "locator": "pp. 573–574; xvi.xv-p12"
      },
      {
        "id": "paragraph-10",
        "title": "Paragraph 10",
        "text": "We have sent our brethren and fellow priests, God-beloved Bishops, together with certain of the Hegumenoi and clergy, that they may give a full report of our proceedings to your godly-hearing ears. In proof and confirmation of what we have decreed, and also for the assurance of your most religious majesty, we have submitted proofs from the Fathers, a few of the many we have gathered together in illustration of the brightly shining truth.",
        "locator": "p. 574; xvi.xv-p13"
      },
      {
        "id": "paragraph-11",
        "title": "Paragraph 11",
        "text": "And now may the Saviour of us all, who reigns with you (συμβασιλεύων ὑμῖν) and who was pleased to vouchsafe his peace to the Churches through you, preserve your kingdom for many years, and also your council, princes, and faithful army, and the whole estate of the empire; and may he also give you victory over all your enemies. For he it is, who says: “As I live, saith the Lord, they that glorify me, I will glorify.” He it is also who hath girded you with strength, and will smite all your enemies, and make your people to rejoice.",
        "locator": "p. 574; xvi.xv-p14"
      },
      {
        "id": "paragraph-12",
        "title": "Paragraph 12",
        "text": "And do thou, O city, the new Sion, rejoice and be glad; thou that art the wonder of the whole world. For although David hath not reigned in thee, nevertheless thy pious princes here preside over thy affairs as David would have done. The Lord is in the midst of thee; may his name be blessed forever and ever. Amen.",
        "locator": "p. 574; xvi.xv-p15"
      }
    ]
  },
  {
    "id": "father-ignatius-epistle-ephesians",
    "ownerId": "ignatius",
    "title": "Epistle to the Ephesians",
    "category": "letter",
    "completeness": "complete",
    "editionId": "anf-i-1887",
    "locator": "pp. 49–58",
    "sourceUrl": "https://archive.org/details/antenicenefathers01robe/page/n66/mode/1up",
    "notes": "The traditionally authentic seven-letter Greek middle recension, called the shorter version in this edition. Excludes the expanded longer recension and spurious letters. Period polemical language is quoted for historical study, not endorsed.",
    "sections": [
      {
        "id": "salutation",
        "title": "Salutation",
        "text": "Ignatius, who is also called Theophorus, to the Church which is at Ephesus, in Asia, deservedly most happy, being blessed in the greatness and fulness of God the Father, and predestinated before the beginning of time, that it should be always for an enduring and unchangeable glory, being united and elected through the true passion by the will of the Father, and Jesus Christ, our God: Abundant happiness through Jesus Christ, and His undefiled grace.",
        "locator": "p. 49; v.ii-p1"
      },
      {
        "id": "chapter-01",
        "title": "Chapter I",
        "text": "I have become acquainted with your name, much-beloved in God, which ye have acquired by the habit of righteousness, according to the faith and love in Jesus Christ our Saviour. Being the followers of God, and stirring up yourselves by the blood of God, ye have perfectly accomplished the work which was beseeming to you. For, on hearing that I came bound from Syria for the common name and hope, trusting through your prayers to be permitted to fight with beasts at Rome, that so by martyrdom I may indeed become the disciple of Him “who gave Himself for us, an offering and sacrifice to God,” [ye hastened to see me]. I received, therefore, your whole multitude in the name of God, through Onesimus, a man of inexpressible love, and your bishop in the flesh, whom I pray you by Jesus Christ to love, and that you would all seek to be like him. And blessed be He who has granted unto you, being worthy, to obtain such an excellent bishop.",
        "locator": "p. 49; v.ii.i-p1"
      },
      {
        "id": "chapter-02",
        "title": "Chapter II",
        "text": "As to my fellow-servant Burrhus, your deacon in regard to God and blessed in all things, I beg that he may continue longer, both for your honour and that of your bishop. And Crocus also, worthy both of God and you, whom I have received as the manifestation of your love, hath in all things refreshed me, as the Father of our Lord Jesus Christ shall also refresh him; together with Onesimus, and Burrhus, and Euplus, and Fronto, by means of whom, I have, as to love, beheld all of you. May I always have joy of you, if indeed I be worthy of it. It is therefore befitting that you should in every way glorify Jesus Christ, who hath glorified you, that by a unanimous obedience “ye may be perfectly joined together in the same mind, and in the same judgment, and may all speak the same thing concerning the same thing,” and that, being subject to the bishop and the presbytery, ye may in all respects be sanctified.",
        "locator": "p. 50; v.ii.ii-p1"
      },
      {
        "id": "chapter-03",
        "title": "Chapter III",
        "text": "I do not issue orders to you, as if I were some great person. For though I am bound for the name [of Christ], I am not yet perfect in Jesus Christ. For now I begin to be a disciple, and I speak to you as fellow-disciples with me. For it was needful for me to have been stirred up by you in faith, exhortation, patience, and long-suffering. But inasmuch as love suffers me not to be silent in regard to you, I have therefore taken upon me first to exhort you that ye would all run together in accordance with the will of God. For even Jesus Christ, our inseparable life, is the [manifested] will of the Father; as also bishops, settled everywhere to the utmost bounds [of the earth], are so by the will of Jesus Christ.",
        "locator": "p. 50; v.ii.iii-p1"
      },
      {
        "id": "chapter-04",
        "title": "Chapter IV",
        "text": "Wherefore it is fitting that ye should run together in accordance with the will of your bishop, which thing also ye do. For your justly renowned presbytery, worthy of God, is fitted as exactly to the bishop as the strings are to the harp. Therefore in your concord and harmonious love, Jesus Christ is sung. And do ye, man by man, become a choir, that being harmonious in love, and taking up the song of God in unison, ye may with one voice sing to the Father through Jesus Christ, so that He may both hear you, and perceive by your works that ye are indeed the members of His Son. It is profitable, therefore, that you should live in an unblameable unity, that thus ye may always enjoy communion with God.",
        "locator": "pp. 50–51; v.ii.iv-p1"
      },
      {
        "id": "chapter-05",
        "title": "Chapter V",
        "text": "For if I in this brief space of time, have enjoyed such fellowship with your bishop —I mean not of a mere human, but of a spiritual nature—how much more do I reckon you happy who are so joined to him as the Church is to Jesus Christ, and as Jesus Christ is to the Father, that so all things may agree in unity! Let no man deceive himself: if any one be not within the altar, he is deprived of the bread of God. For if the prayer of one or two possesses such power, how much more that of the bishop and the whole Church! He, therefore, that does not assemble with the Church, has even by this manifested his pride, and condemned himself. For it is written, “God resisteth the proud.” Let us be careful, then, not to set ourselves in opposition to the bishop, in order that we may be subject to God.",
        "locator": "p. 51; v.ii.v-p1"
      },
      {
        "id": "chapter-06",
        "title": "Chapter VI",
        "text": "Now the more any one sees the bishop keeping silence, the more ought he to revere him. For we ought to receive every one whom the Master of the house sends to be over His household, as we would do Him that sent him. It is manifest, therefore, that we should look upon the bishop even as we would upon the Lord Himself. And indeed Onesimus himself greatly commends your good order in God, that ye all live according to the truth, and that no sect has any dwelling-place among you. Nor, indeed, do ye hearken to any one rather than to Jesus Christ speaking in truth.",
        "locator": "pp. 51–52; v.ii.vi-p1"
      },
      {
        "id": "chapter-07",
        "title": "Chapter VII",
        "text": "For some are in the habit of carrying about the name [of Jesus Christ] in wicked guile, while yet they practise things unworthy of God, whom ye must flee as ye would wild beasts. For they are ravening dogs, who bite secretly, against whom ye must be on your guard, inasmuch as they are men who can scarcely be cured. There is one Physician who is possessed both of flesh and spirit; both made and not made; God existing in flesh; true life in death; both of Mary and of God; first possible and then impossible,— even Jesus Christ our Lord.",
        "locator": "p. 52; v.ii.vii-p1"
      },
      {
        "id": "chapter-08",
        "title": "Chapter VIII",
        "text": "Let not then any one deceive you, as indeed ye are not deceived, inasmuch as ye are wholly devoted to God. For since there is no strife raging among you which might distress you, ye are certainly living in accordance with God’s will. I am far inferior to you, and require to be sanctified by your Church of Ephesus, so renowned throughout the world. They that are carnal cannot do those things which are spiritual, nor they that are spiritual the things which are carnal; even as faith cannot do the works of unbelief, nor unbelief the works of faith. But even those things which ye do according to the flesh are spiritual; for ye do all things in Jesus Christ.",
        "locator": "pp. 52–53; v.ii.viii-p1"
      },
      {
        "id": "chapter-09",
        "title": "Chapter IX",
        "text": "Nevertheless, I have heard of some who have passed on from this to you, having false doctrine, whom ye did not suffer to sow among you, but stopped your ears, that ye might not receive those things which were sown by them, as being stones of the temple of the Father, prepared for the building of God the Father, and drawn up on high by the instrument of Jesus Christ, which is the cross, making use of the Holy Spirit as a rope, while your faith was the means by which you ascended, and your love the way which led up to God. Ye, therefore, as well as all your fellow-travellers, are God-bearers, temple-bearers, Christ-bearers, bearers of holiness, adorned in all respects with the commandments of Jesus Christ, in whom also I exult that I have been thought worthy, by means of this Epistle, to converse and rejoice with you, because with respect to your Christian life ye love nothing but God only.",
        "locator": "p. 53; v.ii.ix-p1"
      },
      {
        "id": "chapter-10",
        "title": "Chapter X",
        "text": "And pray ye without ceasing in behalf of other men. For there is in them hope of repentance that they may attain to God. See, then, that they be instructed by your works, if in no other way. Be ye meek in response to their wrath, humble in opposition to their boasting: to their blasphemies return your prayers; in contrast to their error, be ye stedfast in the faith; and for their cruelty, manifest your gentleness. While we take care not to imitate their conduct, let us be found their brethren in all true kindness; and let us seek to be followers of the Lord (who ever more unjustly treated, more destitute, more condemned?), that so no plant of the devil may be found in you, but ye may remain in all holiness and sobriety in Jesus Christ, both with respect to the flesh and spirit.",
        "locator": "pp. 53–54; v.ii.x-p1"
      },
      {
        "id": "chapter-11",
        "title": "Chapter XI",
        "text": "The last times are come upon us. Let us therefore be of a reverent spirit, and fear the long-suffering of God, that it tend not to our condemnation. For let us either stand in awe of the wrath to come, or show regard for the grace which is at present displayed— one of two things. Only [in one way or another] let us be found in Christ Jesus unto the true life. Apart from Him, let nothing attract you, for whom I bear about these bonds, these spiritual jewels, by which may I arise through your prayers, of which I entreat I may always be a partaker, that I may be found in the lot of the Christians of Ephesus, who have always been of the same mind with the apostles through the power of Jesus Christ.",
        "locator": "p. 54; v.ii.xi-p1"
      },
      {
        "id": "chapter-12",
        "title": "Chapter XII",
        "text": "I know both who I am, and to whom I write. I am a condemned man, ye have been the objects of mercy; I am subject to danger, ye are established in safety. Ye are the persons through whom those pass that are cut off for the sake of God. Ye are initiated into the mysteries of the Gospel with Paul, the holy, the martyred, the deservedly most happy, at whose feet may I be found, when I shall attain to God; who in all his Epistles makes mention of you in Christ Jesus.",
        "locator": "pp. 54–55; v.ii.xii-p1"
      },
      {
        "id": "chapter-13",
        "title": "Chapter XIII",
        "text": "Take heed, then, often to come together to give thanks to God, and show forth His praise. For when ye assemble frequently in the same place, the powers of Satan are destroyed, and the destruction at which he aims is prevented by the unity of your faith. Nothing is more precious than peace, by which all war, both in heaven and earth, is brought to an end.",
        "locator": "p. 55; v.ii.xiii-p1"
      },
      {
        "id": "chapter-14",
        "title": "Chapter XIV",
        "text": "None of these things is hid from you, if ye perfectly possess that faith and love towards Christ Jesus which are the beginning and the end of life. For the beginning is faith, and the end is love. Now these two, being inseparably connected together, are of God, while all other things which are requisite for a holy life follow after them. No man [truly] making a profession of faith sinneth; nor does he that possesses love hate any one. The tree is made manifest by its fruit; so those that profess themselves to be Christians shall be recognised by their conduct. For there is not now a demand for mere profession, but that a man be found continuing in the power of faith to the end.",
        "locator": "p. 55; v.ii.xiv-p1"
      },
      {
        "id": "chapter-15",
        "title": "Chapter XV",
        "text": "It is better for a man to be silent and be [a Christian], than to talk and not to be one. It is good to teach, if he who speaks also acts. There is then one Teacher, who spake and it was done; while even those things which He did in silence are worthy of the Father. He who possesses the word of Jesus, is truly able to hear even His very silence, that he may be perfect, and may both act as he speaks, and be recognised by his silence. There is nothing which is hid from God, but our very secrets are near to Him. Let us therefore do all things as those who have Him dwelling in us, that we may be His temples, and He may be in us as our God, which indeed He is, and will manifest Himself before our faces. Wherefore we justly love Him.",
        "locator": "pp. 55–56; v.ii.xv-p1"
      },
      {
        "id": "chapter-16",
        "title": "Chapter XVI",
        "text": "Do not err, my brethren. Those that corrupt families shall not inherit the kingdom of God. If, then, those who do this as respects the flesh have suffered death, how much more shall this be the case with any one who corrupts by wicked doctrine the faith of God, for which Jesus Christ was crucified! Such an one becoming defiled [in this way], shall go away into everlasting fire, and so shall every one that hearkens unto him.",
        "locator": "p. 56; v.ii.xvi-p1"
      },
      {
        "id": "chapter-17",
        "title": "Chapter XVII",
        "text": "For this end did the Lord suffer the ointment to be poured upon His head, that He might breathe immortality into His Church. Be not ye anointed with the bad odour of the doctrine of the prince of this world; let him not lead you away captive from the life which is set before you. And why are we not all prudent, since we have received the knowledge of God, which is Jesus Christ? Why do we foolishly perish, not recognising the gift which the Lord has of a truth sent to us?",
        "locator": "p. 56; v.ii.xvii-p1"
      },
      {
        "id": "chapter-18",
        "title": "Chapter XVIII",
        "text": "Let my spirit be counted as nothing for the sake of the cross, which is a stumbling-block to those that do not believe, but to us salvation and life eternal. “Where is the wise man? where the disputer?” Where is the boasting of those who are styled prudent? For our God, Jesus Christ, was, according to the appointment of God, conceived in the womb by Mary, of the seed of David, but by the Holy Ghost. He was born and baptized, that by His passion He might purify the water.",
        "locator": "pp. 56–57; v.ii.xviii-p1"
      },
      {
        "id": "chapter-19",
        "title": "Chapter XIX",
        "text": "Now the virginity of Mary was hidden from the prince of this world, as was also her offspring, and the death of the Lord; three mysteries of renown, which were wrought in silence by God. How, then, was He manifested to the world? A star shone forth in heaven above all the other stars, the light of which was inexpressible, while its novelty struck men with astonishment. And all the rest of the stars, with the sun and moon, formed a chorus to this star, and its light was exceedingly great above them all. And there was agitation felt as to whence this new spectacle came, so unlike to everything else [in the heavens]. Hence every kind of magic was destroyed, and every bond of wickedness disappeared; ignorance was removed, and the old kingdom abolished, God Himself being manifested in human form for the renewal of eternal life. And now that took a beginning which had been prepared by God. Henceforth all things were in a state of tumult, because He meditated the abolition of death.",
        "locator": "p. 57; v.ii.xix-p1"
      },
      {
        "id": "chapter-20",
        "title": "Chapter XX",
        "text": "If Jesus Christ shall graciously permit me through your prayers, and if it be His will, I shall, in a second little work which I will write to you, make further manifest to you [the nature of] the dispensation of which I have begun [to treat], with respect to the new man, Jesus Christ, in His faith and in His love, in His suffering and in His resurrection. Especially [will I do this] if the Lord make known to me that ye come together man by man in common through grace, individually, in one faith, and in Jesus Christ, who was of the seed of David according to the flesh, being both the Son of man and the Son of God, so that ye obey the bishop and the presbytery with an undivided mind, breaking one and the same bread, which is the medicine of immortality, and the antidote to prevent us from dying, but [which causes] that we should live for ever in Jesus Christ.",
        "locator": "pp. 57–58; v.ii.xx-p1"
      },
      {
        "id": "chapter-21",
        "title": "Chapter XXI",
        "text": "My soul be for yours and theirs whom, for the honour of God, ye have sent to Smyrna; whence also I write to you, giving thanks unto the Lord, and loving Polycarp even as I do you. Remember me, as Jesus Christ also remembered you. Pray ye for the Church which is in Syria, whence I am led bound to Rome, being the last of the faithful who are there, even as I have been thought worthy to be chosen to show forth the honour of God. Farewell in God the Father, and in Jesus Christ, our common hope.",
        "locator": "p. 58; v.ii.xxii-p1"
      }
    ]
  },
  {
    "id": "father-ignatius-epistle-magnesians",
    "ownerId": "ignatius",
    "title": "Epistle to the Magnesians",
    "category": "letter",
    "completeness": "complete",
    "editionId": "anf-i-1887",
    "locator": "pp. 59–65",
    "sourceUrl": "https://archive.org/details/antenicenefathers01robe/page/n76/mode/1up",
    "notes": "The traditionally authentic seven-letter Greek middle recension, called the shorter version in this edition. Excludes the expanded longer recension and spurious letters. Period polemical language is quoted for historical study, not endorsed.",
    "sections": [
      {
        "id": "salutation",
        "title": "Salutation",
        "text": "Ignatius, who is also called Theophorus, to the [Church] blessed in the grace of God the Father, in Jesus Christ our Saviour, in whom I salute the Church which is at Magnesia, near the Mæander, and wish it abundance of happiness in God the Father, and in Jesus Christ.",
        "locator": "p. 59; v.iii-p1"
      },
      {
        "id": "chapter-01",
        "title": "Chapter I",
        "text": "Having been informed of your godly love, so well-ordered, I rejoiced greatly, and determined to commune with you in the faith of Jesus Christ. For as one who has been thought worthy of the most honourable of all names, in those bonds which I bear about, I commend the Churches, in which I pray for a union both of the flesh and spirit of Jesus Christ, the constant source of our life, and of faith and love, to which nothing is to be preferred, but especially of Jesus and the Father, in whom, if we endure all the assaults of the prince of this world, and escape them, we shall enjoy God.",
        "locator": "p. 59; v.iii.i-p1"
      },
      {
        "id": "chapter-02",
        "title": "Chapter II",
        "text": "Since, then, I have had the privilege of seeing you, through Damas your most worthy bishop, and through your worthy presbyters Bassus and Apollonius, and through my fellow-servant the deacon Sotio, whose friendship may I ever enjoy, inasmuch as he is subject to the bishop as to the grace of God, and to the presbytery as to the law of Jesus Christ, [I now write to you].",
        "locator": "p. 59; v.iii.ii-p1"
      },
      {
        "id": "chapter-03",
        "title": "Chapter III",
        "text": "Now it becomes you also not to treat your bishop too familiarly on account of his youth, but to yield him all reverence, having respect to the power of God the Father, as I have known even holy presbyters do, not judging rashly, from the manifest youthful appearance [of their bishop], but as being themselves prudent in God, submitting to him, or rather not to him, but to the Father of Jesus Christ, the bishop of us all. It is therefore fitting that you should, after no hypocritical fashion, obey [your bishop], in honour of Him who has willed us [so to do], since he that does not so deceives not [by such conduct] the bishop that is visible, but seeks to mock Him that is invisible. And all such conduct has reference not to man, but to God, who knows all secrets.",
        "locator": "p. 60; v.iii.iii-p1"
      },
      {
        "id": "chapter-04",
        "title": "Chapter IV",
        "text": "It is fitting, then, not only to be called Christians, but to be so in reality: as some indeed give one the title of bishop, but do all things without him. Now such persons seem to me to be not possessed of a good conscience, seeing they are not stedfastly gathered together according to the commandment.",
        "locator": "p. 61; v.iii.iv-p1"
      },
      {
        "id": "chapter-05",
        "title": "Chapter V",
        "text": "Seeing, then, all things have an end, these two things are simultaneously set before us—death and life; and every one shall go unto his own place. For as there are two kinds of coins, the one of God, the other of the world, and each of these has its special character stamped upon it, [so is it also here.] The unbelieving are of this world; but the believing have, in love, the character of God the Father by Jesus Christ, by whom, if we are not in readiness to die into His passion, His life is not in us.",
        "locator": "p. 61; v.iii.v-p1"
      },
      {
        "id": "chapter-06",
        "title": "Chapter VI",
        "text": "Since therefore I have, in the persons before mentioned, beheld the whole multitude of you in faith and love, I exhort you to study to do all things with a divine harmony, while your bishop presides in the place of God, and your presbyters in the place of the assembly of the apostles, along with your deacons, who are most dear to me, and are entrusted with the ministry of Jesus Christ, who was with the Father before the beginning of time, and in the end was revealed. Do ye all then, imitating the same divine conduct, pay respect to one another, and let no one look upon his neighbour after the flesh, but do ye continually love each other in Jesus Christ. Let nothing exist among you that may divide you; but be ye united with your bishop, and those that preside over you, as a type and evidence of your immortality.",
        "locator": "p. 61; v.iii.vi-p1"
      },
      {
        "id": "chapter-07",
        "title": "Chapter VII",
        "text": "As therefore the Lord did nothing without the Father, being united to Him, neither by Himself nor by the apostles, so neither do ye anything without the bishop and presbyters. Neither endeavour that anything appear reasonable and proper to yourselves apart; but being come together into the same place, let there be one prayer, one supplication, one mind, one hope, in love and in joy undefiled. There is one Jesus Christ, than whom nothing is more excellent. Do ye therefore all run together as into one temple of God, as to one altar, as to one Jesus Christ, who came forth from one Father, and is with and has gone to one.",
        "locator": "p. 62; v.iii.vii-p1"
      },
      {
        "id": "chapter-08",
        "title": "Chapter VIII",
        "text": "Be not deceived with strange doctrines, nor with old fables, which are unprofitable. For if we still live according to the Jewish law, we acknowledge that we have not received grace. For the divinest prophets lived according to Christ Jesus. On this account also they were persecuted, being inspired by His grace to fully convince the unbelieving that there is one God, who has manifested Himself by Jesus Christ His Son, who is His eternal Word, not proceeding forth from silence, and who in all things pleased Him that sent Him.",
        "locator": "p. 62; v.iii.viii-p1"
      },
      {
        "id": "chapter-09",
        "title": "Chapter IX",
        "text": "If, therefore, those who were brought up in the ancient order of things have come to the possession of a new hope, no longer observing the Sabbath, but living in the observance of the Lord’s Day, on which also our life has sprung up again by Him and by His death—whom some deny, by which mystery we have obtained faith, and therefore endure, that we may be found the disciples of Jesus Christ, our only Master—how shall we be able to live apart from Him, whose disciples the prophets themselves in the Spirit did wait for Him as their Teacher? And therefore He whom they rightly waited for, being come, raised them from the dead.",
        "locator": "p. 62; v.iii.ix-p1"
      },
      {
        "id": "chapter-10",
        "title": "Chapter X",
        "text": "Let us not, therefore, be insensible to His kindness. For were He to reward us according to our works, we should cease to be. Therefore, having become His disciples, let us learn to live according to the principles of Christianity. For whosoever is called by any other name besides this, is not of God. Lay aside, therefore, the evil, the old, the sour leaven, and be ye changed into the new leaven, which is Jesus Christ. Be ye salted in Him, lest any one among you should be corrupted, since by your savour ye shall be convicted. It is absurd to profess Christ Jesus, and to Judaize. For Christianity did not embrace Judaism, but Judaism Christianity, that so every tongue which believeth might be gathered together to God.",
        "locator": "p. 63; v.iii.x-p1"
      },
      {
        "id": "chapter-11",
        "title": "Chapter XI",
        "text": "These things [I address to you], my beloved, not that I know any of you to be in such a state; but, as less than any of you, I desire to guard you beforehand, that ye fall not upon the hooks of vain doctrine, but that ye attain to full assurance in regard to the birth, and passion, and resurrection which took place in the time of the government of Pontius Pilate, being truly and certainly accomplished by Jesus Christ, who is our hope, from which may no one of you ever be turned aside.",
        "locator": "pp. 63–64; v.iii.xi-p1"
      },
      {
        "id": "chapter-12",
        "title": "Chapter XII",
        "text": "May I enjoy you in all respects, if indeed I be worthy! For though I am bound, I am not worthy to be compared to any of you that are at liberty. I know that ye are not puffed up, for ye have Jesus Christ in yourselves. And all the more when I commend you, I know that ye cherish modesty of spirit; as it is written, “The righteous man is his own accuser.”",
        "locator": "p. 64; v.iii.xii-p1"
      },
      {
        "id": "chapter-13",
        "title": "Chapter XIII",
        "text": "Study, therefore, to be established in the doctrines of the Lord and the apostles, that so all things, whatsoever ye do, may prosper both in the flesh and spirit; in faith and love; in the Son, and in the Father, and in the Spirit; in the beginning and in the end; with your most admirable bishop, and the well-compacted spiritual crown of your presbytery, and the deacons who are according to God. Be ye subject to the bishop, and to one another, as Jesus Christ to the Father, according to the flesh, and the apostles to Christ, and to the Father, and to the Spirit; that so there may be a union both fleshly and spiritual.",
        "locator": "pp. 64–65; v.iii.xiii-p1"
      },
      {
        "id": "chapter-14",
        "title": "Chapter XIV",
        "text": "Knowing as I do that ye are full of God, I have but briefly exhorted you. Be mindful of me in your prayers, that I may attain to God; and of the Church which is in Syria, whence I am not worthy to derive my name: for I stand in need of your united prayer in God, and your love, that the Church which is in Syria may be deemed worthy of being refreshed by your Church.",
        "locator": "p. 65; v.iii.xiv-p1"
      },
      {
        "id": "chapter-15",
        "title": "Chapter XV",
        "text": "The Ephesians from Smyrna (whence I also write to you), who are here for the glory of God, as ye also are, who have in all things refreshed me, salute you, along with Polycarp, the bishop of the Smyrnæans. The rest of the Churches, in honour of Jesus Christ, also salute you. Fare ye well in the harmony of God, ye who have obtained the inseparable Spirit, who is Jesus Christ.",
        "locator": "p. 65; v.iii.xv-p1"
      }
    ]
  },
  {
    "id": "father-ignatius-epistle-trallians",
    "ownerId": "ignatius",
    "title": "Epistle to the Trallians",
    "category": "letter",
    "completeness": "complete",
    "editionId": "anf-i-1887",
    "locator": "pp. 66–72",
    "sourceUrl": "https://archive.org/details/antenicenefathers01robe/page/n83/mode/1up",
    "notes": "The traditionally authentic seven-letter Greek middle recension, called the shorter version in this edition. Excludes the expanded longer recension and spurious letters. Period polemical language is quoted for historical study, not endorsed.",
    "sections": [
      {
        "id": "salutation",
        "title": "Salutation",
        "text": "Ignatius, who is also called Theophorus, to the holy Church which is at Tralles, in Asia, beloved of God, the Father of Jesus Christ, elect, and worthy of God, possessing peace through the flesh, and blood, and passion of Jesus Christ, who is our hope, through our rising again to Him, which also I salute in its fulness, and in the apostolical character, and wish abundance of happiness.",
        "locator": "p. 66; v.iv-p1"
      },
      {
        "id": "chapter-01",
        "title": "Chapter I",
        "text": "I know that ye possess an unblameable and sincere mind in patience, and that not only in present practice, but according to inherent nature, as Polybius your bishop has shown me, who has come to Smyrna by the will of God and Jesus Christ, and so sympathized in the joy which I, who am bound in Christ Jesus, possess, that I beheld your whole multitude in him. Having therefore received through him the testimony of your good-will, according to God, I gloried to find you, as I knew you were, the followers of God.",
        "locator": "p. 66; v.iv.i-p1"
      },
      {
        "id": "chapter-02",
        "title": "Chapter II",
        "text": "For, since ye are subject to the bishop as to Jesus Christ, ye appear to me to live not after the manner of men, but according to Jesus Christ, who died for us, in order, by believing in His death, ye may escape from death. It is therefore necessary that, as ye indeed do, so without the bishop ye should do nothing, but should also be subject to the presbytery, as to the apostle of Jesus Christ, who is our hope, in whom, if we live, we shall [at last] be found. It is fitting also that the deacons, as being [the ministers] of the mysteries of Jesus Christ, should in every respect be pleasing to all. For they are not ministers of meat and drink, but servants of the Church of God. They are bound, therefore, to avoid all grounds of accusation [against them], as they would do fire.",
        "locator": "pp. 66–67; v.iv.ii-p1"
      },
      {
        "id": "chapter-03",
        "title": "Chapter III",
        "text": "In like manner, let all reverence the deacons as an appointment of Jesus Christ, and the bishop as Jesus Christ, who is the Son of the Father, and the presbyters as the sanhedrim of God, and assembly of the apostles. Apart from these, there is no Church. Concerning all this, I am persuaded that ye are of the same opinion. For I have received the manifestation of your love, and still have it with me, in your bishop, whose very appearance is highly instructive, and his meekness of itself a power; whom I imagine even the ungodly must reverence, seeing they are also pleased that I do not spare myself. But shall I, when permitted to write on this point, reach such a height of self-esteem, that though being a condemned man, I should issue commands to you as if I were an apostle?",
        "locator": "p. 67; v.iv.iii-p1"
      },
      {
        "id": "chapter-04",
        "title": "Chapter IV",
        "text": "I have great knowledge in God, but I restrain myself, lest, I should perish through boasting. For now it is needful for me to be the more fearful; and not give heed to those that puff me up. For they that speak to me [in the way of commendation] scourge me. For I do indeed desire to suffer, but I know not if I be worthy to do so. For this longing, though it is not manifest to many, all the more vehemently assails me. I therefore have need of meekness, by which the prince of this world is brought to nought.",
        "locator": "p. 67; v.iv.iv-p1"
      },
      {
        "id": "chapter-05",
        "title": "Chapter V",
        "text": "Am I not able to write to you of heavenly things? But I fear to do so, lest I should inflict injury on you who are but babes [in Christ]. Pardon me in this respect, lest, as not being able to receive [such doctrines], ye should be strangled by them. For even I, though I am bound [for Christ], yet am not on that account able to understand heavenly things, and the places of the angels, and their gatherings under their respective princes, things visible and invisible. Without reference to such abstruse subjects, I am still but a learner [in other respects]; for many things are wanting to us, that we come not short of God.",
        "locator": "p. 68; v.iv.v-p1"
      },
      {
        "id": "chapter-06",
        "title": "Chapter VI",
        "text": "I therefore, yet not I, but the love of Jesus Christ, entreat you that ye use Christian nourishment only, and abstain from herbage of a different kind; I mean heresy. For those [that are given to this] mix up Jesus Christ with their own poison, speaking things which are unworthy of credit, like those who administer a deadly drug in sweet wine, which he who is ignorant of does greedily take, with a fatal pleasure leading to his own death.",
        "locator": "p. 68; v.iv.vi-p1"
      },
      {
        "id": "chapter-07",
        "title": "Chapter VII",
        "text": "Be on your guard, therefore, against such persons. And this will be the case with you if you are not puffed up, and continue in intimate union with Jesus Christ our God, and the bishop, and the enactments of the apostles. He that is within the altar is pure, but he that is without is not pure; that is, he who does anything apart from the bishop, and presbytery, and deacons, such a man is not pure in his conscience.",
        "locator": "pp. 68–69; v.iv.vii-p1"
      },
      {
        "id": "chapter-08",
        "title": "Chapter VIII",
        "text": "Not that I know there is anything of this kind among you; but I put you on your guard, inasmuch as I love you greatly, and foresee the snares of the devil. Wherefore, clothing yourselves with meekness, be ye renewed in faith, that is the flesh of the Lord, and in love, that is the blood of Jesus Christ. Let no one of you cherish any grudge against his neighbour. Give no occasion to the Gentiles, lest by means of a few foolish men the whole multitude [of those that believe] in God be evil spoken of. For, “Woe to him by whose vanity my name is blasphemed among any.”",
        "locator": "p. 69; v.iv.viii-p1"
      },
      {
        "id": "chapter-09",
        "title": "Chapter IX",
        "text": "Stop your ears, therefore, when any one speaks to you at variance with Jesus Christ, who was descended from David, and was also of Mary; who was truly born, and did eat and drink. He was truly persecuted under Pontius Pilate; He was truly crucified, and [truly] died, in the sight of beings in heaven, and on earth, and under the earth. He was also truly raised from the dead, His Father quickening Him, even as after the same manner His Father will so raise up us who believe in Him by Christ Jesus, apart from whom we do not possess the true life.",
        "locator": "pp. 69–70; v.iv.ix-p1"
      },
      {
        "id": "chapter-10",
        "title": "Chapter X",
        "text": "But if, as some that are without God, that is, the unbelieving, say, that He only seemed to suffer (they themselves only seeming to exist), then why am I in bonds? Why do I long to be exposed to the wild beasts? Do I therefore die in vain? Am I not then guilty of falsehood against [the cross of] the Lord?",
        "locator": "p. 70; v.iv.x-p1"
      },
      {
        "id": "chapter-11",
        "title": "Chapter XI",
        "text": "Flee, therefore, those evil offshoots [of Satan], which produce death-bearing fruit, whereof if any one tastes, he instantly dies. For these men are not the planting of the Father. For if they were, they would appear as branches of the cross, and their fruit would be incorruptible. By it He calls you through His passion, as being His members. The head, therefore, cannot be born by itself, without its members; God, who is [the Saviour] Himself, having promised their union.",
        "locator": "p. 71; v.iv.xi-p1"
      },
      {
        "id": "chapter-12",
        "title": "Chapter XII",
        "text": "I salute you from Smyrna, together with the Churches of God which are with me, who have refreshed me in all things, both in the flesh and in the spirit. My bonds, which I carry about with me for the sake of Jesus Christ (praying that I may attain to God), exhort you. Continue in harmony among yourselves, and in prayer with one another; for it becomes every one of you, and especially the presbyters, to refresh the bishop, to the honour of the Father, of Jesus Christ, and of the apostles. I entreat you in love to hear me, that I may not, by having written, be a testimony against you. And do ye also pray for me, who have need of your love, along with the mercy of God, that I may be worthy of the lot for which I am destined, and that I may not be found reprobate.",
        "locator": "p. 72; v.iv.xii-p1"
      },
      {
        "id": "chapter-13",
        "title": "Chapter XIII",
        "text": "The love of the Smyrnæans and Ephesians salutes you. Remember in your prayers the Church which is in Syria, from which also I am not worthy to receive my appellation, being the last of them. Fare ye well in Jesus Christ, while ye continue subject to the bishop, as to the command [of God], and in like manner to the presbytery. And do ye, every man, love one another with an undivided heart. Let my spirit be sanctified by yours, not only now, but also when I shall attain to God. For I am as yet exposed to danger. But the Father is faithful in Jesus Christ to fulfil both mine and your petitions: in whom may ye be found unblameable.",
        "locator": "p. 72; v.iv.xiii-p1"
      }
    ]
  },
  {
    "id": "father-ignatius-epistle-romans",
    "ownerId": "ignatius",
    "title": "Epistle to the Romans",
    "category": "letter",
    "completeness": "complete",
    "editionId": "anf-i-1887",
    "locator": "pp. 73–78",
    "sourceUrl": "https://archive.org/details/antenicenefathers01robe/page/n90/mode/1up",
    "notes": "The traditionally authentic seven-letter Greek middle recension, called the shorter version in this edition. Excludes the expanded longer recension and spurious letters. Period polemical language is quoted for historical study, not endorsed.",
    "sections": [
      {
        "id": "salutation",
        "title": "Salutation",
        "text": "Ignatius, who is also called Theophorus, to the Church which has obtained mercy, through the majesty of the Most High Father, and Jesus Christ, His only-begotten Son; the Church which is beloved and enlightened by the will of Him that willeth all things which are according to the love of Jesus Christ our God, which also presides in the place of the region of the Romans, worthy of God, worthy of honour, worthy of the highest happiness, worthy of praise, worthy of obtaining her every desire, worthy of being deemed holy, and which presides over love, is named from Christ, and from the Father, which I also salute in the name of Jesus Christ, the Son of the Father: to those who are united, both according to the flesh and spirit, to every one of His commandments; who are filled inseparably with the grace of God, and are purified from every strange taint, [I wish] abundance of happiness unblameably, in Jesus Christ our God.",
        "locator": "p. 73; v.v-p1"
      },
      {
        "id": "chapter-01",
        "title": "Chapter I",
        "text": "Through prayer to God I have obtained the privilege of seeing your most worthy faces, and have even been granted more than I requested; for I hope as a prisoner in Christ Jesus to salute you, if indeed it be the will of God that I be thought worthy of attaining unto the end. For the beginning has been well ordered, if I may obtain grace to cling to my lot without hindrance unto the end. For I am afraid of your love, lest it should do me an injury. For it is easy for you to accomplish what you please; but it is difficult for me to attain to God, if ye spare me.",
        "locator": "pp. 73–74; v.v.i-p1"
      },
      {
        "id": "chapter-02",
        "title": "Chapter II",
        "text": "For it is not my desire to act towards you as a man-pleaser, but as pleasing God, even as also ye please Him. For neither shall I ever have such [another] opportunity of attaining to God; nor will ye, if ye shall now be silent, ever be entitled to the honour of a better work. For if ye are silent concerning me, I shall become God’s; but if you show your love to my flesh, I shall again have to run my race. Pray, then, do not seek to confer any greater favour upon me than that I be sacrificed to God while the altar is still prepared; that, being gathered together in love, ye may sing praise to the Father, through Christ Jesus, that God has deemed me, the bishop of Syria, worthy to be sent for from the east unto the west. It is good to set from the world unto God, that I may rise again to Him.",
        "locator": "p. 74; v.v.ii-p1"
      },
      {
        "id": "chapter-03",
        "title": "Chapter III",
        "text": "Ye have never envied any one; ye have taught others. Now I desire that those things may be confirmed [by your conduct], which in your instructions ye enjoin [on others]. Only request in my behalf both inward and outward strength, that I may not only speak, but [truly] will; and that I may not merely be called a Christian, but really be found to be one. For if I be truly found [a Christian], I may also be called one, and be then deemed faithful, when I shall no longer appear to the world. Nothing visible is eternal. “For the things which are seen are temporal, but the things which are not seen are eternal.” For our God, Jesus Christ, now that He is with the Father, is all the more revealed [in His glory]. Christianity is not a thing of silence only, but also of [manifest] greatness.",
        "locator": "pp. 74–75; v.v.iii-p1"
      },
      {
        "id": "chapter-04",
        "title": "Chapter IV",
        "text": "I write to the Churches, and impress on them all, that I shall willingly die for God, unless ye hinder me. I beseech of you not to show an unseasonable good-will towards me. Suffer me to become food for the wild beasts, through whose instrumentality it will be granted me to attain to God. I am the wheat of God, and let me be ground by the teeth of the wild beasts, that I may be found the pure bread of Christ. Rather entice the wild beasts, that they may become my tomb, and may leave nothing of my body; so that when I have fallen asleep [in death], I may be no trouble to any one. Then shall I truly be a disciple of Christ, when the world shall not see so much as my body. Entreat Christ for me, that by these instruments I may be found a sacrifice [to God]. I do not, as Peter and Paul, issue commandments unto you. They were apostles; I am but a condemned man: they were free, while I am, even until now, a servant. But when I suffer, I shall be the freed-man of Jesus, and shall rise again emancipated in Him. And now, being a prisoner, I learn not to desire anything worldly or vain.",
        "locator": "p. 75; v.v.iv-p1"
      },
      {
        "id": "chapter-05",
        "title": "Chapter V",
        "text": "From Syria even unto Rome I fight with beasts, both by land and sea, both by night and day, being bound to ten leopards, I mean a band of soldiers, who, even when they receive benefits, show themselves all the worse. But I am the more instructed by their injuries [to act as a disciple of Christ]; “yet am I not thereby justified.” May I enjoy the wild beasts that are prepared for me; and I pray they may be found eager to rush upon me, which also I will entice to devour me speedily, and not deal with me as with some, whom, out of fear, they have not touched. But if they be unwilling to assail me, I will compel them to do so. Pardon me [in this]: I know what is for my benefit. Now I begin to be a disciple. And let no one, of things visible or invisible, envy me that I should attain to Jesus Christ. Let fire and the cross; let the crowds of wild beasts; let tearings, breakings, and dislocations of bones; let cutting off of members; let shatterings of the whole body; and let all the dreadful torments of the devil come upon me: only let me attain to Jesus Christ.",
        "locator": "pp. 75–76; v.v.v-p1"
      },
      {
        "id": "chapter-06",
        "title": "Chapter VI",
        "text": "All the pleasures of the world, and all the kingdoms of this earth, shall profit me nothing. It is better for me to die in behalf of Jesus Christ, than to reign over all the ends of the earth. “For what shall a man be profited, if he gain the whole world, but lose his own soul?” Him I seek, who died for us: Him I desire, who rose again for our sake. This is the gain which is laid up for me. Pardon me, brethren: do not hinder me from living, do not wish to keep me in a state of death; and while I desire to belong to God, do not ye give me over to the world. Suffer me to obtain pure light: when I have gone thither, I shall indeed be a man of God. Permit me to be an imitator of the passion of my God. If any one has Him within himself, let him consider what I desire, and let him have sympathy with me, as knowing how I am straitened.",
        "locator": "p. 76; v.v.vi-p1"
      },
      {
        "id": "chapter-07",
        "title": "Chapter VII",
        "text": "The prince of this world would fain carry me away, and corrupt my disposition towards God. Let none of you, therefore, who are [in Rome] help him; rather be ye on my side, that is, on the side of God. Do not speak of Jesus Christ, and yet set your desires on the world. Let not envy find a dwelling-place among you; nor even should I, when present with you, exhort you to it, be ye persuaded to listen to me, but rather give credit to those things which I now write to you. For though I am alive while I write to you, yet I am eager to die. My love has been crucified, and there is no fire in me desiring to be fed; but there is within me a water that liveth and speaketh, saying to me inwardly, Come to the Father. I have no delight in corruptible food, nor in the pleasures of this life. I desire the bread of God, the heavenly bread, the bread of life, which is the flesh of Jesus Christ, the Son of God, who became afterwards of the seed of David and Abraham; and I desire the drink of God, namely His blood, which is incorruptible love and eternal life.",
        "locator": "pp. 76–77; v.v.vii-p1"
      },
      {
        "id": "chapter-08",
        "title": "Chapter VIII",
        "text": "I no longer wish to live after the manner of men, and my desire shall be fulfilled if ye consent. Be ye willing, then, that ye also may have your desires fulfilled. I entreat you in this brief letter; do ye give credit to me. Jesus Christ will reveal these things to you, [so that ye shall know] that I speak truly. He is the mouth altogether free from falsehood, by which the Father has truly spoken. Pray ye for me, that I may attain [the object of my desire]. I have not written to you according to the flesh, but according to the will of God. If I shall suffer, ye have wished [well] to me; but if I am rejected, ye have hated me.",
        "locator": "p. 77; v.v.viii-p1"
      },
      {
        "id": "chapter-09",
        "title": "Chapter IX",
        "text": "Remember in your prayers the Church in Syria, which now has God for its shepherd, instead of me. Jesus Christ alone will oversee it, and your love [will also regard it]. But as for me, I am ashamed to be counted one of them; for indeed I am not worthy, as being the very last of them, and one born out of due time. But I have obtained mercy to be somebody, if I shall attain to God. My spirit salutes you, and the love of the Churches that have received me in the name of Jesus Christ, and not as a mere passer-by. For even those Churches which were not near to me in the way, I mean according to the flesh, have gone before me, city by city, [to meet me.]",
        "locator": "p. 77; v.v.ix-p1"
      },
      {
        "id": "chapter-10",
        "title": "Chapter X",
        "text": "Now I write these things to you from Smyrna by the Ephesians, who are deservedly most happy. There is also with me, along with many others, Crocus, one dearly beloved by me. As to those who have gone before me from Syria to Rome for the glory of God, I believe that you are acquainted with them; to whom, [then,] do ye make known that I am at hand. For they are all worthy, both of God and of you; and it is becoming that you should refresh them in all things. I have written these things unto you, on the day before the ninth of the Kalends of September (that is, on the twenty-third day of August). Fare ye well to the end, in the patience of Jesus Christ. Amen.",
        "locator": "p. 78; v.v.x-p1"
      }
    ]
  },
  {
    "id": "father-ignatius-epistle-philadelphians",
    "ownerId": "ignatius",
    "title": "Epistle to the Philadelphians",
    "category": "letter",
    "completeness": "complete",
    "editionId": "anf-i-1887",
    "locator": "pp. 79–85",
    "sourceUrl": "https://archive.org/details/antenicenefathers01robe/page/n96/mode/1up",
    "notes": "The traditionally authentic seven-letter Greek middle recension, called the shorter version in this edition. Excludes the expanded longer recension and spurious letters. Period polemical language is quoted for historical study, not endorsed.",
    "sections": [
      {
        "id": "salutation",
        "title": "Salutation",
        "text": "Ignatius, who is also called Theophorus, to the Church of God the Father, and our Lord Jesus Christ, which is at Philadelphia, in Asia, which has obtained mercy, and is established in the harmony of God, and rejoiceth unceasingly in the passion of our Lord, and is filled with all mercy through his resurrection; which I salute in the blood of Jesus Christ, who is our eternal and enduring joy, especially if [men] are in unity with the bishop, the presbyters, and the deacons, who have been appointed according to the mind of Jesus Christ, whom He has established in security, after His own will, and by His Holy Spirit.",
        "locator": "p. 79; v.vi-p1"
      },
      {
        "id": "chapter-01",
        "title": "Chapter I",
        "text": "Which bishop, I know, obtained the ministry which pertains to the common [weal], not of himself, neither by men, nor through vainglory, but by the love of God the Father, and the Lord Jesus Christ; at whose meekness I am struck with admiration, and who by his silence is able to accomplish more than those who vainly talk. For he is in harmony with the commandments [of God], even as the harp is with its strings. Wherefore my soul declares his mind towards God a happy one, knowing it to be virtuous and perfect, and that his stability as well as freedom from all anger is after the example of the infinite meekness of the living God.",
        "locator": "p. 79; v.vi.i-p1"
      },
      {
        "id": "chapter-02",
        "title": "Chapter II",
        "text": "Wherefore, as children of light and truth, flee from division and wicked doctrines; but where the shepherd is, there do ye as sheep follow. For there are many wolves that appear worthy of credit, who, by means of a pernicious pleasure, carry captive those that are running towards God; but in your unity they shall have no place.",
        "locator": "pp. 79–80; v.vi.ii-p1"
      },
      {
        "id": "chapter-03",
        "title": "Chapter III",
        "text": "Keep yourselves from those evil plants which Jesus Christ does not tend, because they are not the planting of the Father. Not that I have found any division among you, but exceeding purity. For as many as are of God and of Jesus Christ are also with the bishop. And as many as shall, in the exercise of repentance, return into the unity of the Church, these, too, shall belong to God, that they may live according to Jesus Christ. Do not err, my brethren. If any man follows him that makes a schism in the Church, he shall not inherit the kingdom of God. If any one walks according to a strange opinion, he agrees not with the passion [of Christ.].",
        "locator": "p. 80; v.vi.iii-p1"
      },
      {
        "id": "chapter-04",
        "title": "Chapter IV",
        "text": "Take ye heed, then, to have but one Eucharist. For there is one flesh of our Lord Jesus Christ, and one cup to [show forth] the unity of His blood; one altar; as there is one bishop, along with the presbytery and deacons, my fellow-servants: that so, whatsoever ye do, ye may do it according to [the will of] God.",
        "locator": "p. 81; v.vi.iv-p1"
      },
      {
        "id": "chapter-05",
        "title": "Chapter V",
        "text": "My brethren, I am greatly enlarged in loving you; and rejoicing exceedingly [over you], I seek to secure your safety. Yet it is not I, but Jesus Christ, for whose sake being bound I fear the more, inasmuch as I am not yet perfect. But your prayer to God shall make me perfect, that I may attain to that portion which through mercy has been allotted me, while I flee to the Gospel as to the flesh of Jesus, and to the apostles as to the presbytery of the Church. And let us also love the prophets, because they too have proclaimed the Gospel, and placed their hope in Him, and waited for Him; in whom also believing, they were saved, through union to Jesus Christ, being holy men, worthy of love and admiration, having had witness borne to them by Jesus Christ, and being reckoned along with [us] in the Gospel of the common hope.",
        "locator": "p. 82; v.vi.v-p1"
      },
      {
        "id": "chapter-06",
        "title": "Chapter VI",
        "text": "But if any one preach the Jewish law unto you, listen not to him. For it is better to hearken to Christian doctrine from a man who has been circumcised, than to Judaism from one uncircumcised. But if either of such persons do not speak concerning Jesus Christ, they are in my judgment but as monuments and sepulchres of the dead, upon which are written only the names of men. Flee therefore the wicked devices and snares of the prince of this world, lest at any time being conquered by his artifices, ye grow weak in your love. But be ye all joined together with an undivided heart. And I thank my God that I have a good conscience in respect to you, and that no one has it in his power to boast, either privately or publicly, that I have burdened any one either in much or in little. And I wish for all among whom I have spoken, that they may not possess that for a testimony against them.",
        "locator": "pp. 82–83; v.vi.vi-p1"
      },
      {
        "id": "chapter-07",
        "title": "Chapter VII",
        "text": "For though some would have deceived me according to the flesh, yet the Spirit, as being from God, is not deceived. For it knows both whence it comes and whither it goes, and detects the secrets [of the heart]. For, when I was among you, I cried, I spoke with a loud voice: Give heed to the bishop, and to the presbytery and deacons. Now, some suspected me of having spoken thus, as knowing beforehand the division caused by some among you. But He is my witness, for whose sake I am in bonds, that I got no intelligence from any man. But the Spirit proclaimed these words: Do nothing without the bishop; keep your bodies as the temples of God; love unity; avoid divisions; be the followers of Jesus Christ, even as He is of His Father.",
        "locator": "pp. 83–84; v.vi.vii-p1"
      },
      {
        "id": "chapter-08",
        "title": "Chapter VIII",
        "text": "I therefore did what belonged to me, as a man devoted to unity. For where there is division and wrath, God doth not dwell. To all them that repent, the Lord grants forgiveness, if they turn in penitence to the unity of God, and to communion with the bishop. I trust [as to you] in the grace of Jesus Christ, who shall free you from every bond. And I exhort you to do nothing out of strife, but according to the doctrine of Christ. When I heard some saying, If I do not find it in the ancient Scriptures, I will not believe the Gospel; on my saying to them, It is written, they answered me, That remains to be proved. But to me Jesus Christ is in the place of all that is ancient: His cross, and death, and resurrection, and the faith which is by Him, are undefiled monuments of antiquity; by which I desire, through your prayers, to be justified.",
        "locator": "p. 84; v.vi.viii-p1"
      },
      {
        "id": "chapter-09",
        "title": "Chapter IX",
        "text": "The priests indeed are good, but the High Priest is better; to whom the holy of holies has been committed, and who alone has been trusted with the secrets of God. He is the door of the Father, by which enter in Abraham, and Isaac, and Jacob, and the prophets, and the apostles, and the Church. All these have for their object the attaining to the unity of God. But the Gospel possesses something transcendent [above the former dispensation], viz., the appearance of our Lord Jesus Christ, His passion and resurrection. For the beloved prophets announced Him, but the Gospel is the perfection of immortality. All these things are good together, if ye believe in love.",
        "locator": "p. 84; v.vi.ix-p1"
      },
      {
        "id": "chapter-10",
        "title": "Chapter X",
        "text": "Since, according to your prayers, and the compassion which ye feel in Christ Jesus, it is reported to me that the Church which is at Antioch in Syria possesses peace, it will become you, as a Church of God, to elect a deacon to act as the ambassador of God [for you] to [the brethren there], that he may rejoice along with them when they are met together, and glorify the name [of God]. Blessed is he in Jesus Christ, who shall be deemed worthy of such a ministry; and ye too shall be glorified. And if ye are willing, it is not beyond your power to do this, for the sake of God; as also the nearest Churches have sent, in some cases bishops, and in others presbyters and deacons.",
        "locator": "p. 85; v.vi.x-p1"
      },
      {
        "id": "chapter-11",
        "title": "Chapter XI",
        "text": "Now, as to Philo the deacon, of Cilicia, a man of reputation, who still ministers to me in the word of God, along with Rheus Agathopus, an elect man, who has followed me from Syria, not regarding his life,—these bear witness in your behalf; and I myself give thanks to God for you, that ye have received them, even as the Lord you. But may those that dishonoured them be forgiven through the grace of Jesus Christ! The love of the brethren at Troas salutes you; whence also I write to you by Burrhus, who was sent along with me by the Ephesians and Smyrnæans, to show their respect. May the Lord Jesus Christ honour them, in whom they hope, in flesh, and soul, and faith, and love, and concord! Fare ye well in Christ Jesus, our common hope.",
        "locator": "p. 85; v.vi.xi-p1"
      }
    ]
  },
  {
    "id": "father-ignatius-epistle-smyrnaeans",
    "ownerId": "ignatius",
    "title": "Epistle to the Smyrnaeans",
    "category": "letter",
    "completeness": "complete",
    "editionId": "anf-i-1887",
    "locator": "pp. 86–92",
    "sourceUrl": "https://archive.org/details/antenicenefathers01robe/page/n103/mode/1up",
    "notes": "The traditionally authentic seven-letter Greek middle recension, called the shorter version in this edition. Excludes the expanded longer recension and spurious letters. Period polemical language is quoted for historical study, not endorsed.",
    "sections": [
      {
        "id": "salutation",
        "title": "Salutation",
        "text": "Ignatius, who is also called Theophorus, to the Church of God the Father, and of the beloved Jesus Christ, which has through mercy obtained every kind of gift, which is filled with faith and love, and is deficient in no gift, most worthy of God, and adorned with holiness: the Church which is at Smyrna, in Asia, wishes abundance of happiness, through the immaculate Spirit and word of God.",
        "locator": "p. 86; v.vii-p1"
      },
      {
        "id": "chapter-01",
        "title": "Chapter I",
        "text": "I Glorify God, even Jesus Christ, who has given you such wisdom. For I have observed that ye are perfected in an immoveable faith, as if ye were nailed to the cross of our Lord Jesus Christ, both in the flesh and in the spirit, and are established in love through the blood of Christ, being fully persuaded with respect to our Lord, that He was truly of the seed of David according to the flesh, and the Son of God according to the will and power of God; that He was truly born of a virgin, was baptized by John, in order that all righteousness might be fulfilled by Him; and was truly, under Pontius Pilate and Herod the tetrarch, nailed [to the cross] for us in His flesh. Of this fruit we are by His divinely-blessed passion, that He might set up a standard for all ages, through His resurrection, to all His holy and faithful [followers], whether among Jews or Gentiles, in the one body of His Church.",
        "locator": "p. 86; v.vii.i-p1"
      },
      {
        "id": "chapter-02",
        "title": "Chapter II",
        "text": "Now, He suffered all these things for our sakes, that we might be saved. And He suffered truly, even as also He truly raised up Himself, not, as certain unbelievers maintain, that He only seemed to suffer, as they themselves only seem to be [Christians]. And as they believe, so shall it happen unto them, when they shall be divested of their bodies, and be mere evil spirits.",
        "locator": "p. 87; v.vii.ii-p1"
      },
      {
        "id": "chapter-03",
        "title": "Chapter III",
        "text": "For I know that after His resurrection also He was still possessed of flesh, and I believe that He is so now. When, for instance, He came to those who were with Peter, He said to them, “Lay hold, handle Me, and see that I am not an incorporeal spirit.” And immediately they touched Him, and believed, being convinced both by His flesh and spirit. For this cause also they despised death, and were found its conquerors. And after his resurrection He did eat and drink with them, as being possessed of flesh, although spiritually He was united to the Father.",
        "locator": "p. 87; v.vii.iii-p1"
      },
      {
        "id": "chapter-04",
        "title": "Chapter IV",
        "text": "I give you these instructions, beloved, assured that ye also hold the same opinions [as I do]. But I guard you beforehand from those beasts in the shape of men, whom you must not only not receive, but, if it be possible, not even meet with; only you must pray to God for them, if by any means they may be brought to repentance, which, however, will be very difficult. Yet Jesus Christ, who is our true life, has the power of [effecting] this. But if these things were done by our Lord only in appearance, then am I also only in appearance bound. And why have I also surrendered myself to death, to fire, to the sword, to the wild beasts? But, [in fact,] he who is near to the sword is near to God; he that is among the wild beasts is in company with God; provided only he be so in the name of Jesus Christ. I undergo all these things that I may suffer together with Him, He who became a perfect man inwardly strengthening me.",
        "locator": "pp. 87–88; v.vii.iv-p1"
      },
      {
        "id": "chapter-05",
        "title": "Chapter V",
        "text": "Some ignorantly deny Him, or rather have been denied by Him, being the advocates of death rather than of the truth. These persons neither have the prophets persuaded, nor the law of Moses, nor the Gospel even to this day, nor the sufferings we have individually endured. For they think also the same thing regarding us. For what does any one profit me, if he commends me, but blasphemes my Lord, not confessing that He was [truly] possessed of a body? But he who does not acknowledge this, has in fact altogether denied Him, being enveloped in death. I have not, however, thought good to write the names of such persons, inasmuch as they are unbelievers. Yea, far be it from me to make any mention of them, until they repent and return to [a true belief in] Christ’s passion, which is our resurrection.",
        "locator": "p. 88; v.vii.v-p1"
      },
      {
        "id": "chapter-06",
        "title": "Chapter VI",
        "text": "Let no man deceive himself. Both the things which are in heaven, and the glorious angels, and rulers, both visible and invisible, if they believe not in the blood of Christ, shall, in consequence, incur condemnation. “He that is able to receive it, let him receive it.” Let not [high] place puff any one up: for that which is worth all is faith and love, to which nothing is to be preferred. But consider those who are of a different opinion with respect to the grace of Christ which has come unto us, how opposed they are to the will of God. They have no regard for love; no care for the widow, or the orphan, or the oppressed; of the bond, or of the free; of the hungry, or of the thirsty.",
        "locator": "pp. 88–89; v.vii.vi-p1"
      },
      {
        "id": "chapter-07",
        "title": "Chapter VII",
        "text": "They abstain from the Eucharist and from prayer, because they confess not the Eucharist to be the flesh of our Saviour Jesus Christ, which suffered for our sins, and which the Father, of His goodness, raised up again. Those, therefore, who speak against this gift of God, incur death in the midst of their disputes. But it were better for them to treat it with respect, that they also might rise again. It is fitting, therefore, that ye should keep aloof from such persons, and not to speak of them either in private or in public, but to give heed to the prophets, and above all, to the Gospel, in which the passion [of Christ] has been revealed to us, and the resurrection has been fully proved. But avoid all divisions, as the beginning of evils.",
        "locator": "p. 89; v.vii.vii-p1"
      },
      {
        "id": "chapter-08",
        "title": "Chapter VIII",
        "text": "See that ye all follow the bishop, even as Jesus Christ does the Father, and the presbytery as ye would the apostles; and reverence the deacons, as being the institution of God. Let no man do anything connected with the Church without the bishop. Let that be deemed a proper Eucharist, which is [administered] either by the bishop, or by one to whom he has entrusted it. Wherever the bishop shall appear, there let the multitude [of the people] also be; even as, wherever Jesus Christ is, there is the Catholic Church. It is not lawful without the bishop either to baptize or to celebrate a love-feast; but whatsoever he shall approve of, that is also pleasing to God, so that everything that is done may be secure and valid.",
        "locator": "pp. 89–90; v.vii.viii-p1"
      },
      {
        "id": "chapter-09",
        "title": "Chapter IX",
        "text": "Moreover, it is in accordance with reason that we should return to soberness [of conduct], and, while yet we have opportunity, exercise repentance towards God. It is well to reverence both God and the bishop. He who honours the bishop has been honoured by God; he who does anything without the knowledge of the bishop, does [in reality] serve the devil. Let all things, then, abound to you through grace, for ye are worthy. Ye have refreshed me in all things, and Jesus Christ [shall refresh] you. Ye have loved me when absent as well as when present. May God recompense you, for whose sake, while ye endure all things, ye shall attain unto Him.",
        "locator": "p. 90; v.vii.ix-p1"
      },
      {
        "id": "chapter-10",
        "title": "Chapter X",
        "text": "Ye have done well in receiving Philo and Rheus Agathopus as servants of Christ our God, who have followed me for the sake of God, and who give thanks to the Lord in your behalf, because ye have in every way refreshed them. None of these things shall be lost to you. May my spirit be for you, and my bonds, which ye have not despised or been ashamed of; nor shall Jesus Christ, our perfect hope, be ashamed of you.",
        "locator": "p. 91; v.vii.x-p1"
      },
      {
        "id": "chapter-11",
        "title": "Chapter XI",
        "text": "Your prayer has reached to the Church which is at Antioch in Syria. Coming from that place bound with chains, most acceptable to God, I salute all; I who am not worthy to be styled from thence, inasmuch as I am the least of them. Nevertheless, according to the will of God, I have been thought worthy [of this honour], not that I have any sense [of having deserved it], but by the grace of God, which I wish may be perfectly given to me, that through your prayers I may attain to God. In order, therefore, that your work may be complete both on earth and in heaven, it is fitting that, for the honour of God, your Church should elect some worthy delegate; so that he, journeying into Syria, may congratulate them that they are [now] at peace, and are restored to their proper greatness, and that their proper constitution has been re-established among them. It seems then to me a becoming thing, that you should send some one of your number with an epistle, so that, in company with them, he may rejoice over the tranquillity which, according to the will of God, they have obtained, and because that, through your prayers, they have now reached the harbour. As persons who are perfect, ye should also aim at those things which are perfect. For when ye are desirous to do well, God is also ready to assist you.",
        "locator": "p. 91; v.vii.xi-p1"
      },
      {
        "id": "chapter-12",
        "title": "Chapter XII",
        "text": "The love of the brethren at Troas salutes you; whence also I write to you by Burrhus, whom ye sent with me, together with the Ephesians, your brethren, and who has in all things refreshed me. And I would that all may imitate him, as being a pattern of a minister of God. Grace will reward him in all things. I salute your most worthy bishop, and your very venerable presbytery, and your deacons, my fellow-servants, and all of you individually, as well as generally, in the name of Jesus Christ, and in His flesh and blood, in His passion and resurrection, both corporeal and spiritual, in union with God and you. Grace, mercy, peace, and patience, be with you for evermore!",
        "locator": "pp. 91–92; v.vii.xii-p1"
      },
      {
        "id": "chapter-13",
        "title": "Chapter XIII",
        "text": "I salute the families of my brethren, with their wives and children, and the virgins who are called widows. Be ye strong, I pray, in the power of the Holy Ghost. Philo, who is with me, greets you. I salute the house of Tavias, and pray that it may be confirmed in faith and love, both corporeal and spiritual. I salute Alce, my well-beloved, and the incomparable Daphnus, and Eutecnus, and all by name. Fare ye well in the grace of God.",
        "locator": "p. 92; v.vii.xiii-p1"
      }
    ]
  },
  {
    "id": "father-ignatius-epistle-polycarp",
    "ownerId": "ignatius",
    "title": "Epistle to Polycarp",
    "category": "letter",
    "completeness": "complete",
    "editionId": "anf-i-1887",
    "locator": "pp. 93–96",
    "sourceUrl": "https://archive.org/details/antenicenefathers01robe/page/n110/mode/1up",
    "notes": "The traditionally authentic seven-letter Greek middle recension, called the shorter version in this edition. Excludes the expanded longer recension and spurious letters. Period polemical language is quoted for historical study, not endorsed.",
    "sections": [
      {
        "id": "salutation",
        "title": "Salutation",
        "text": "Ignatius, who is also called Theophorus, to Polycarp, Bishop of the Church of the Smyrnæans, or rather, who has, as his own bishop, God the Father, and the Lord Jesus Christ: [wishes] abundance of happiness.",
        "locator": "p. 93; v.viii-p1"
      },
      {
        "id": "chapter-01",
        "title": "Chapter I",
        "text": "Having obtained good proof that thy mind is fixed in God as upon an immoveable rock, I loudly glorify [His name] that I have been thought worthy [to behold] thy blameless face, which may I ever enjoy in God! I entreat thee, by the grace with which thou art clothed, to press forward in thy course, and to exhort all that they may be saved. Maintain thy position with all care, both in the flesh and spirit. Have a regard to preserve unity, than which nothing is better. Bear with all, even as the Lord does with thee. Support all in love, as also thou doest. Give thyself to prayer without ceasing. Implore additional understanding to what thou already hast. Be watchful, possessing a sleepless spirit. Speak to every man separately, as God enables thee. Bear the infirmities of all, as being a perfect athlete [in the Christian life]: where the labour is great, the gain is all the more.",
        "locator": "p. 93; v.viii.i-p1"
      },
      {
        "id": "chapter-02",
        "title": "Chapter II",
        "text": "If thou lovest the good disciples, no thanks are due to thee on that account; but rather seek by meekness to subdue the more troublesome. Every kind of wound is not healed with the same plaster. Mitigate violent attacks [of disease] by gentle applications. Be in all things “wise as a serpent, and harmless as a dove.” For this purpose thou art composed of both flesh and spirit, that thou mayest deal tenderly with those [evils] that present themselves visibly before thee. And as respects those that are not seen, pray that [God] would reveal them unto thee, in order that thou mayest be wanting in nothing, but mayest abound in every gift. The times call for thee, as pilots do for the winds, and as one tossed with tempest seeks for the haven, so that both thou [and those under thy care] may attain to God. Be sober as an athlete of God: the prize set before thee is immortality and eternal life, of which thou art also persuaded. In all things may my soul be for thine, and my bonds also, which thou hast loved.",
        "locator": "pp. 93–94; v.viii.ii-p1"
      },
      {
        "id": "chapter-03",
        "title": "Chapter III",
        "text": "Let not those who seem worthy of credit, but teach strange doctrines, fill thee with apprehension. Stand firm, as does an anvil which is beaten. It is the part of a noble athlete to be wounded, and yet to conquer. And especially, we ought to bear all things for the sake of God, that He also may bear with us. Be ever becoming more zealous than what thou art. Weigh carefully the times. Look for Him who is above all time, eternal and invisible, yet who became visible for our sakes; impalpable and impassible, yet who became passible on our account; and who in every kind of way suffered for our sakes.",
        "locator": "p. 94; v.viii.iii-p1"
      },
      {
        "id": "chapter-04",
        "title": "Chapter IV",
        "text": "Let not widows be neglected. Be thou, after the Lord, their protector and friend. Let nothing be done without thy consent; neither do thou anything without the approval of God, which indeed thou dost not, inasmuch as thou art stedfast. Let your assembling together be of frequent occurrence: seek after all by name. Do not despise either male or female slaves, yet neither let them be puffed up with conceit, but rather let them submit themselves the more, for the glory of God, that they may obtain from God a better liberty. Let them not long to be set free [from slavery] at the public expense, that they be not found slaves to their own desires.",
        "locator": "pp. 94–95; v.viii.iv-p1"
      },
      {
        "id": "chapter-05",
        "title": "Chapter V",
        "text": "Flee evil arts; but all the more discourse in public regarding them. Speak to my sisters, that they love the Lord, and be satisfied with their husbands both in the flesh and spirit. In like manner also, exhort my brethren, in the name of Jesus Christ, that they love their wives, even as the Lord the Church. If any one can continue in a state of purity, to the honour of Him who is Lord of the flesh, let him so remain without boasting. If he begins to boast, he is undone; and if he reckon himself greater than the bishop, he is ruined. But it becomes both men and women who marry, to form their union with the approval of the bishop, that their marriage may be according to God, and not after their own lust. Let all things be done to the honour of God.",
        "locator": "p. 95; v.viii.v-p1"
      },
      {
        "id": "chapter-06",
        "title": "Chapter VI",
        "text": "Give ye heed to the bishop, that God also may give heed to you. My soul be for theirs that are submissive to the bishop, to the presbyters, and to the deacons, and may my portion be along with them in God! Labour together with one another; strive in company together; run together; suffer together; sleep together; and awake together, as the stewards, and associates, and servants of God. Please ye Him under whom ye fight, and from whom ye receive your wages. Let none of you be found a deserter. Let your baptism endure as your arms; your faith as your helmet; your love as your spear; your patience as a complete panoply. Let your works be the charge assigned to you, that ye may receive a worthy recompense. Be long-suffering, therefore, with one another, in meekness, as God is towards you. May I have joy of you for ever!",
        "locator": "p. 95; v.viii.vi-p1"
      },
      {
        "id": "chapter-07",
        "title": "Chapter VII",
        "text": "Seeing that the Church which is at Antioch in Syria is, as report has informed me, at peace, through your prayers, I also am the more encouraged, resting without anxiety in God, if indeed by means of suffering I may attain to God, so that, through your prayers, I may be found a disciple [of Christ]. It is fitting, O Polycarp, most blessed in God, to assemble a very solemn council, and to elect one whom you greatly love, and know to be a man of activity, who may be designated the messenger of God; and to bestow on him this honour that he may go into Syria, and glorify your ever active love to the praise of Christ. A Christian has not power over himself, but must always be ready for the service of God. Now, this work is both God’s and yours, when ye shall have completed it to His glory. For I trust that, through grace, ye are prepared for every good work pertaining to God. Knowing, therefore, your energetic love of the truth, I have exhorted you by this brief Epistle.",
        "locator": "p. 96; v.viii.vii-p1"
      },
      {
        "id": "chapter-08",
        "title": "Chapter VIII",
        "text": "Inasmuch as I have not been able to write to all the Churches, because I must suddenly sail from Troas to Neapolis, as the will [of the emperor] enjoins, [I beg that] thou, as being acquainted with the purpose of God, wilt write to the adjacent Churches, that they also may act in like manner, such as are able to do so sending messengers, and the others transmitting letters through those persons who are sent by thee, that thou mayest be glorified by a work which shall be remembered for ever, as indeed thou art worthy to be. I salute all by name, and in particular the wife of Epitropus, with all her house and children. I salute Attalus, my beloved. I salute him who shall be deemed worthy to go [from you] into Syria. Grace shall be with him for ever, and with Polycarp that sends him. I pray for your happiness for ever in our God, Jesus Christ, by whom continue ye in the unity and under the protection of God, I salute Alce, my dearly beloved. Fare ye well in the Lord.",
        "locator": "p. 96; v.viii.viii-p1"
      }
    ]
  }
];
