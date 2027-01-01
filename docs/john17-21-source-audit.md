# John 17–21 editorial source audit and full-book ledger
Source-only candidate, no application registry, user interface or release changes.
164 new guides / 820 exact native anchors / 20 named source records.

| Chapter | Guide records | Exact native anchors | Direct evidence and reception |
| --- | ---: | ---: | --- |
| 17 | 26 | 130 | USCCB17; Augustine Tr105,110 |
| 18 | 40 | 200 | historical DRC; complete indexed official USCCB18; Josephus Ant18.26,35; Augustine115; Nostra aetate §4 |
| 19 | 42 | 210 | USCCB19; Augustine120; Nostra aetate §4 |
| 20 | 31 | 155 | USCCB20; Augustine120,121 |
| 21 | 25 | 125 | USCCB21; Augustine122,123; Calvin on 21:15–19; Vatican I Pastor aeternus I–II (Italian Holy See presentation) |

The complete John 1–21 union of actual bundled records is **880 guide IDs,
4,396 distinct (edition, verse ID) records, 98 unique named source IDs**.
Per edition DRC879, VUL879, CPDV880, KJV879, WEB879. The full actual corpus
row union exactly equals the mapped guide set: no duplicate, extra or omitted
native anchor. Explicit four nulls reflect division, not silently missing
text:
- John6-52 KJV/WEB null because their 6:51 includes the flesh promise separately
  numbered 6:52 in the Latin-family editions; KJV/WEB6:52–71 map to
  guide6-53–72.
- John11-57 DRC/VUL null because native 11:56 includes the arrest command.
  CPDV/KJV/WEB retain 11:56 and 57 separately.
The two modules expose frozen nativeAnchors. All other chapters map guide
numbers to existing exact native verse slots. Adjacent clauses may be divided
differently; the guide texts explicitly describe important differences.
The test computes the union directly from db.rows, without trusting a manually
listed verse range. No runtime manifest registration is included.

## Source limits and selected editorial distinctions
- John17:1 DRC omits opening Father address; 17:11 object of giving is people
  in four editions vs name in WEB/NABRE; 17:15 Latin a malo ambiguous,
  DRC/CPDV/KJV evil vs WEB evil one. Augustine's interpretation of unity is
  explicitly later theological reception, not an identification of human and
  divine nature.
- John18:24 KJV had sent vs sent, possible different sequence. Kidron
  regional feature, unnamed garden / praetorium location not guessed.
  Annas and Caiaphas distinguished; Josephus Ant18.26 and .35 report named
  office appointments/succession, not the hearing, family relationship,
  verdict or transcript. The Roman/Jewish jurisdiction question is not
  presented as a universal law; the USCCB note acknowledges uncertainty.
  USCCB18 full indexed official page accessible; direct URL retrieval failed.
  Historical DRC alternate direct source used as basis. 18:40 native
  robber/latro vs NABRE revolutionary, term can mean either.
- John19:13 Pilate seated himself in five native editions, NABRE seats Jesus,
  interpretive possibility only. 19:17 Golgotha/Calvary and CPDV Place of
  the Skull; not invented route. 19:20 language ordering differs. 19:24
  Psalm21:19 Latin-family, 22:18 KJV/WEB, Hebrew/NABRE22:19. 19:25 uncertain
  grouping of women, no inferred identity. 19:28 possible Ps22:16 or69:22
  NABRE; 19:36 Ps33:21 Latin, Ps34:20 KJV/WEB, Hebrew/NABRE34:21;
  earlier Torah Ex12:46/Nm9:12 in their own settings. 19:34 opened vs
  pierced, Augustine sacramental reading distinguished from reported
  appearance and uncertain physiology. 19:39 CPDV seventy pounds vs
  hundred in other versions, WEB Roman pounds. No medical reconstruction.
  Roman responsibility and particular named participants distinguished; later
  official Nostra aetate §4 rejects collective blame.
- John20:1,19 CPDV Sabbath phrasing vs day of week, VUL sabbati. Mary saw
  removed stone, her initial conclusion is not established fact. The
  beloved disciple's belief has competing interpretations: Augustine
  Tr120 §9 reads acceptance of Mary's report, USCCB suggests the cloth
  arrangement could point away from grave robbery. 20:17 touch vs hold,
  Augustine alternative symbolic reading, distinct account of ascension.
  20:22 Genesis breath analogy and different Pentecost framing, no physical
  mechanism claim. 20:23 named Catholic penance and named Augustine
  communion readings. 20:27 Thomas was offered contact, act not explicitly
  reported. 20:31 manuscript readings of initial vs continuing belief.
- John21:1–23 literary character and possible composition distinguished from
  manuscript evidence; beloved disciple unnamed. 21:8 ancient cubits
  approximate, not route. 153 symbolic suggestions not established.
  21:15–17 John/Jonas/Jonah patronymic, lambs/sheep/feed/tend, love/affection
  variants (USCCB editor regards Greek synonyms as interchangeable in this
  setting). Named Vatican I Pastor aeternus (1870) ch. I–II direct jurisdiction and Roman succession doctrinal reading vs Calvin's restoration
  and shared pastoral ministry; Calvin's anti-Catholic/anti-Muslim polemic
  not adopted. Neither passage grants permission for harm or coercion.
  21:22–23 conditional/so wording preserved with explicit narrative
  correction of rumor. 21:24 testimony and written work distinguished from
  authorship certainty. 21:25 KJV Amen only.

See the source modules for precise locators, edition attribution and rights-
safe original paraphrases. No copied modern commentary text or reconstruction
of missing evidence. Biblical passages are narrative/theological sources,
not independently authenticated procedural records. The brief named
interpretations are intentional choices, not claims of complete scholarly
consensus or all traditions represented for every verse.

## Verification
Run repository-supported Node:
`node --test tests/john{1-3,4-6,7-9,10-12,13-16,17-21}-editorial.test.mjs`.
The final suite checks complete exact native union, unique source and guide
IDs, explicit nulls, validated immutable guide fields and selected semantic
anchors. Actual runtime integration, full app test and deployment remain
separate. Independent final source review is required before integration.
