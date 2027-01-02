// Selected original notes. A source is not the same thing as a new verse note
// for all 23,206 native references; no automatic Christian commentary pairing.
const jps='https://jps.org/wp-content/uploads/2015/10/Tanakh1917.pdf'
const sources={
 preface:{label:'JPS 1917 · preface vii–viii',url:jps},
 genesis:{label:'JPS 1917 · Genesis 32:1',url:'https://www.sefaria.org/Genesis.32.1?lang=bi&ven=english%7CThe_Holy_Scriptures%3A_A_New_Translation_(JPS_1917)'},
 rashi:{label:'Rashi on Genesis 1:1, medieval commentary (1040–1105)',url:'https://www.sefaria.org/Rashi_on_Genesis.1.1?lang=bi&with=About'},
 exod:{label:'JPS 1917 · Exodus 21:37',url:'https://www.sefaria.org/Exodus.21.37?lang=bi&ven=english%7CThe_Holy_Scriptures%3A_A_New_Translation_(JPS_1917)'},
 ps:{label:'JPS 1917 · Psalm 3:1',url:'https://www.sefaria.org/Psalms.3.1?lang=bi&ven=english%7CThe_Holy_Scriptures%3A_A_New_Translation_(JPS_1917)'},
 joel:{label:'JPS 1917 · Joel 3:1',url:'https://www.sefaria.org/Joel.3.1?lang=bi&ven=english%7CThe_Holy_Scriptures%3A_A_New_Translation_(JPS_1917)'},
 mal:{label:'JPS 1917 · Malachi 3:24',url:'https://www.sefaria.org/Malachi.3.24?lang=bi&ven=english%7CThe_Holy_Scriptures%3A_A_New_Translation_(JPS_1917)'}
}
const note=(title,body,...ids)=>Object.freeze({title,body,sources:ids.map(id=>sources[id])})
const selected={
 'Gen.1.1':note('Jewish translation and commentary','The 1917 translators explain that they followed traditional Jewish Hebrew editions and consulted Jewish commentators. Rashi on this verse also discusses how the opening words function grammatically, including a reading that introduces the sequence of creation. His medieval commentary is a named interpretation, not the only Jewish reading.','preface','rashi'),
 'Gen.32.1':note('Different chapter boundary','Laban’s departure concludes the preceding chapter in KJV Genesis 31:55. Both passages narrate the departure; the different number is not missing Scripture.','genesis'),
 'Exod.21.37':note('Different legal passage boundary','The law about theft of an ox or sheep appears in KJV Exodus 22:1. Read the surrounding ancient legal provisions as a text in their historical context, not a statement of uniform modern legal practice.','exod'),
 'Ps.3.1':note('Numbered heading','JPS numbers the heading about David and Absalom as verse 1. KJV prints the corresponding heading outside the numbered verse. JPS 3:1 therefore has no exact numbered KJV counterpart in this pilot.','ps'),
 'Joel.3.1':note('Different chapter structure','The promise concerning God’s spirit begins JPS Joel chapter 3; KJV numbers this passage Joel 2:28.','joel'),
 'Mal.3.24':note('Closing passage and reading repetition','JPS has three chapters of Malachi, and this numbered verse corresponds to KJV 4:6. The bracketed final reading repetition in this source snapshot is displayed separately, not counted as an additional verse.','mal')
}
export const tanakhNote=id=>Object.hasOwn(selected,id)?selected[id]:null
export const tanakhNoteCount=Object.keys(selected).length
