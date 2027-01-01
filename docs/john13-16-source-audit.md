# John 13–16 editorial source audit
Source-only, not registered in the reader or deployed. 129 original verse guides,
645 existing native anchors, 21 distinct source records. All five bundled editions
contain every numbered row in these four chapters. This does not mean every
sentence or clause boundary is identical. Keep the selected edition intact.

| Chapter | Guides | Native anchors | Evidence |
| --- | ---: | ---: | --- |
| 13 | 38 | 190 | USCCB 13; Augustine Tractate 56 §§1–5; Hebrew Psalm 41 and Torah Lev 19 |
| 14 | 31 | 155 | USCCB 14; Augustine Tractates 69 and 78; Calvin 14:8–14 |
| 15 | 27 | 135 | DouayRheims.org historical edition; USCCB Isaiah 5; Augustine 80–81; indexed USCCB 15; Jewish Psalms 35/69; Catholic Catechism §§244–248; Orthodox Kostoff/Kesich (2017) |
| 16 | 33 | 165 | USCCB 16; Calvin 16:8–15; Augustine 101; Vatican II Nostra aetate §4 |

All links, rights/edition identifiers and exact named locators are in the
source modules. Original explanations, no modern commentary paragraphs
redistributed. USCCB 15 direct retrieval failed; the complete indexed official
page was available. The historical DRC verse 15:9 was checked against the
alternate DouayRheims.org edition matching local wording. Other USCCB chapters
directly retrieved (16 via query variant). The recorded theological
perspectives are named historical or modern authors/documents, neither an
exhaustive survey nor an ecumenical consensus. Distinguish ancient text from
later reception. Jewish scriptural context is not Jewish commentary on Jesus.

Key native differences:
- 13:2 DRC/VUL/CPDV/KJV meal taken/ended vs WEB during; not exact meal timing
  or forced synoptic harmonization. 13:18 Ps40:10 Latin-family, Ps41:9 KJV/WEB,
  Hebrew/NABRE41:10. 13:23 beloved disciple unnamed. 13:34 Torah Lev19:18
  love command remains in its original setting.
- 14:1 indicative/imperative, 7 future vs present knowing Father, 11–13
  adjacent works/going-to-Father clauses divided differently. 14:14 Catholic
  explicit ask me, KJV/WEB no explicit object. 14:17 future know/abide with vs
  present; all future in. 14:18 KJV comfortless. 14:22 Judas not Iscariot,
  contested personal identity; no automatic name crosswalk. 14:24 CPDV
  double negative explicitly retained, not opposite interpretation. 14:28
  attributed Augustine two-natures explanation, historical anti-Arian insult
  not adopted.
- 15:25 either Psalm34:19 or68:5 in DRC/VUL/CPDV, 35:19 or69:4 KJV/WEB,
  35:19 or69:5 Hebrew/NABRE. 15:26 all five say proceeds from Father.
  The NABRE editorial distinguishes mission from eternal procession;
  Catholic Catechism and named Orthodox interpretation give genuinely
  differing developed readings without changing the Gospel wording.
- 16:1 DRC repetition preserved; 16:4–5 native adjacent split, 16:16 WEB
  omits departure clause here but retains it at17. 16:13 named distinct
  understanding of coming things; no general prophecy guarantee. 16:20–22
  Augustine considers resurrection and enduring future vision; rejects
  adopting historical gender hierarchy. 16:23 questioning/petition distinction.
  16:2 warning about religiously justified violence, not endorsement or
  collective accusation. Vatican II modern context is explicitly later.

Run `node --test tests/john13-16-editorial.test.mjs` with repository-supported
Node. This validates real corpus slots, source schema, representative semantic
differences and contextual attribution. The runtime registry is deliberately
untouched; complete reader coverage and independent full integrated browser/
native tests remain for the integrator.
