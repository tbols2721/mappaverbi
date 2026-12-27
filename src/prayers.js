// Traditional forms. Mystery reflections are original meditations.
export const mysteries = {
  Joyful:[
    ['The Annunciation','Luke.1.38','Mary consents before she can see how the promise will unfold. Where do you need courage to answer?'],
    ['The Visitation','Luke.1.41','Elizabeth hears a greeting. Consider what it costs to visit a person who needs you.'],
    ['The Nativity','Luke.2.7','The child lies in a manger. Make room in your attention for the person who has least.'],
    ['The Presentation','Luke.2.28','Simeon holds the child for whom he waited. What long hope can you entrust to God?'],
    ['Finding Jesus in the Temple','Luke.2.46','Notice that Jesus listens and asks questions. Bring one honest question to your prayer.']
  ],
  Luminous:[
    ['The Baptism in the Jordan','Matt.3.17','Listen to the Father naming his beloved Son. Give thanks for your baptism.'],
    ['The wedding at Cana','John.2.5','Mary sees a need before the guests notice. Whose quiet need have you overlooked?'],
    ['The proclamation of the Kingdom','Mark.1.15','Jesus calls for conversion. Name one concrete change you can make today.'],
    ['The Transfiguration','Luke.9.35','The disciples hear a voice in a cloud. Make a little silence and listen to the Son.'],
    ['The institution of the Eucharist','Luke.22.19','Jesus gives himself on the night of betrayal. Recall the words you hear at Mass.']
  ],
  Sorrowful:[
    ['The agony in the garden','Luke.22.42','Jesus names his desire before yielding to the Father. Bring your fear to prayer without hiding it.'],
    ['The scourging at the pillar','John.19.1','Hold in prayer someone whose body suffers at the hands of others.'],
    ['The crowning with thorns','John.19.2','The soldiers turn kingship into a joke. Consider a time when ridicule cost someone their dignity.'],
    ['Carrying the cross','Luke.23.26','Simon shoulders another person’s burden. Whose burden could you help carry?'],
    ['The Crucifixion','John.19.30','Stay with Jesus at the end of his earthly life. Pray for those who are dying alone.']
  ],
  Glorious:[
    ['The Resurrection','Luke.24.6','The women find an empty tomb. What do they remember about the words of Jesus?'],
    ['The Ascension','Acts.1.9','The disciples must turn from looking up to bearing witness. Where are you sent?'],
    ['The descent of the Holy Spirit','Acts.2.4','Many languages carry one proclamation. Pray for understanding across a division.'],
    ['The Assumption of Mary','Luke.1.49','Mary praises God’s work in her. Catholic teaching sees in her bodily assumption a sign of our hope. This is a meditation text. See Catechism §966.'],
    ['The Coronation of Mary','Rev.12.1','Contemplate the crowned woman as an image of Mary and the Church. This is a symbolic reading. See Catechism §966.']
  ]
}
export const suggested = (date=new Date()) =>
  ['Glorious','Joyful','Sorrowful','Glorious','Luminous','Sorrowful','Joyful'][date.getDay()]

export const prayers = {
  cross:['Sign of the Cross','In the name of the Father, and of the Son, and of the Holy Ghost. Amen.',
    'In nomine Patris, et Filii, et Spiritus Sancti. Amen.'],
  creed:['Apostles’ Creed',
    'I believe in God, the Father almighty, Creator of heaven and earth. And in Jesus Christ, his only Son, our Lord, who was conceived by the Holy Ghost, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died, and was buried. He descended into hell. The third day he rose again from the dead. He ascended into heaven, sitteth at the right hand of God the Father almighty. From thence he shall come to judge the living and the dead. I believe in the Holy Ghost, the holy Catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen.',
    'Credo in Deum, Patrem omnipotentem, Creatorem caeli et terrae. Et in Iesum Christum, Filium eius unicum, Dominum nostrum, qui conceptus est de Spiritu Sancto, natus ex Maria Virgine, passus sub Pontio Pilato, crucifixus, mortuus, et sepultus, descendit ad inferos, tertia die resurrexit a mortuis, ascendit ad caelos, sedet ad dexteram Dei Patris omnipotentis, inde venturus est iudicare vivos et mortuos. Credo in Spiritum Sanctum, sanctam Ecclesiam catholicam, sanctorum communionem, remissionem peccatorum, carnis resurrectionem, vitam aeternam. Amen.'],
  father:['Our Father',
    'Our Father, who art in heaven, hallowed be thy name. Thy kingdom come. Thy will be done on earth as it is in heaven. Give us this day our daily bread. And forgive us our trespasses, as we forgive those who trespass against us. And lead us not into temptation, but deliver us from evil. Amen.',
    'Pater noster, qui es in caelis, sanctificetur nomen tuum. Adveniat regnum tuum. Fiat voluntas tua, sicut in caelo et in terra. Panem nostrum quotidianum da nobis hodie, et dimitte nobis debita nostra, sicut et nos dimittimus debitoribus nostris. Et ne nos inducas in tentationem, sed libera nos a malo. Amen.'],
  hail:['Hail Mary',
    'Hail Mary, full of grace, the Lord is with thee. Blessed art thou amongst women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.',
    'Ave Maria, gratia plena, Dominus tecum. Benedicta tu in mulieribus, et benedictus fructus ventris tui, Iesus. Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc et in hora mortis nostrae. Amen.'],
  glory:['Glory Be',
    'Glory be to the Father, and to the Son, and to the Holy Ghost. As it was in the beginning, is now, and ever shall be, world without end. Amen.',
    'Gloria Patri, et Filio, et Spiritui Sancto. Sicut erat in principio, et nunc, et semper, et in saecula saeculorum. Amen.'],
  fatima:['Fatima prayer',
    'O my Jesus, forgive us our sins, save us from the fires of hell, lead all souls to heaven, especially those in most need of thy mercy. Amen.',
    'O mi Iesu, dimitte nobis debita nostra, salva nos ab igne inferni, perduc in caelum omnes animas, praesertim eas, quae misericordiae tuae maxime indigent. Amen.'],
  queen:['Hail, Holy Queen',
    'Hail, holy Queen, Mother of mercy, our life, our sweetness and our hope. To thee do we cry, poor banished children of Eve. To thee do we send up our sighs, mourning and weeping in this valley of tears. Turn then, most gracious advocate, thine eyes of mercy toward us. And after this our exile, show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary. Pray for us, O holy Mother of God, that we may be made worthy of the promises of Christ.',
    'Salve, Regina, mater misericordiae, vita, dulcedo et spes nostra, salve. Ad te clamamus, exsules filii Evae. Ad te suspiramus, gementes et flentes in hac lacrimarum valle. Eia ergo, advocata nostra, illos tuos misericordes oculos ad nos converte. Et Iesum, benedictum fructum ventris tui, nobis post hoc exsilium ostende. O clemens, O pia, O dulcis Virgo Maria. Ora pro nobis, sancta Dei Genetrix. Ut digni efficiamur promissionibus Christi.'],
  collect:['Closing prayer',
    'Let us pray. O God, whose only begotten Son, by his life, death and resurrection, has purchased for us the rewards of eternal life, grant, we beseech thee, that meditating upon these mysteries of the most holy Rosary of the Blessed Virgin Mary, we may imitate what they contain and obtain what they promise, through the same Christ our Lord. Amen.',
    'Oremus. Deus, cuius Unigenitus per vitam, mortem et resurrectionem suam nobis salutis aeternae praemia comparavit, concede, quaesumus, ut haec mysteria sacratissimo beatae Mariae Virginis Rosario recolentes, et imitemur quod continent, et quod promittunt assequamur. Per eundem Christum Dominum nostrum. Amen.']
}

export function sequence(fatima) {
  const items=['cross','creed','father','hail','hail','hail','glory'].map((key,i)=>({key,bead:key==='hail'?i-2:0}))
  for(let decade=1;decade<=5;decade++) {
    items.push({key:'meditation',decade},{key:'father',decade})
    for(let bead=1;bead<=10;bead++) items.push({key:'hail',decade,bead})
    items.push({key:'glory',decade})
    if(fatima) items.push({key:'fatima',decade})
  }
  items.push({key:'queen'},{key:'collect'},{key:'cross'})
  return items
}

// Positions 1–5 run from the crucifix to the medal. 6–59 form the loop.
export function rosaryGuide(at,i){
  const {key,decade,bead}=at
  const start=5+11*(decade-1)
  if(key==='cross')return [0,(i?'Finish':'Begin')+' with the Sign of the Cross. With your right hand touch your forehead, chest, left shoulder and right shoulder as you name the Father, Son and Holy Spirit. This is the Latin Catholic custom.']
  if(key==='creed')return [0,'Hold the crucifix and say the entire Apostles’ Creed. Then move to the first large bead.']
  if(key==='meditation')return [start,'Announce the mystery by name. Read the verse below and pause in silence. Picture this event in the life of Jesus or Mary. Keep it in mind as you pray the next ten Hail Marys.']
  if(key==='father')return [decade?start:1,decade?(decade===1?'Hold the large bead just before the center medal. ':'Hold the large bead between the two groups of ten. ')+'Pray one Our Father. Then move to the first small bead of this decade.':'Hold the first large bead above the crucifix. Say the Our Father once.']
  if(key==='hail')return decade?[start+bead,'On small bead '+bead+' of 10, pray one Hail Mary. '+(bead<10?'Move forward one bead when you finish.':'Stay at the end of this group for the Glory Be.')]:[1+bead,'On the '+['first','second','third'][bead-1]+' small bead, pray one Hail Mary. You can ask for an increase in '+['faith','hope','charity'][bead-1]+'.']
  if(key==='glory')return [decade?start+10:4,decade?'Pause after the tenth small bead. Give praise to the Trinity with one Glory Be.':'After the three small beads, say one Glory Be in the space before the next large bead.']
  if(key==='fatima')return [start+10,'This prayer is optional. Say it once after the Glory Be, or select Next to continue.']
  if(key==='queen')return [60,'You have completed five decades. Return to the center medal. Pray the Hail, Holy Queen and the short exchange that follows. When alone, say both parts.']
  return [60,'Stay at the medal and say this closing prayer. Then finish with the Sign of the Cross.']
}
