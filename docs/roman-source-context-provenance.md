# Roman-period documentary context: source supplement

## Scope and editorial design

This supplement adds nine original, short documentary comparisons to the
existing forty Roman chronology cards, sixteen material-culture cards and
twelve legal cards. It is deliberately not a complete history, a reconstructed
journey, a new translation, an identification of biblical people, or a verdict
about the historicity of particular passages.

The evidence categories distinguish an actual inscription, papyrus or coin;
a near-contemporary author describing an earlier period; a later writer
transmitting purported documents; later local documentary evidence; and a
contested identification. A date attached to a surviving document is not the
date of every event mentioned in it. Literary advocacy and imperial claims
are not impartial records of policy or everyday practice.

Each card has an explicit period, existing confidence label, descriptive
`evidenceType`, original concise body, a separate inference limit, one or
more exact Scripture references and citations to the relevant source locators.
All facts are traceable to the listed sources; comments about historical
uncertainty are not concealed in general-purpose disclaimers. The passage
links are contextual comparisons, never claims of explicit scriptural
citation of the artifact or ancient work.

## Source-by-source review

Source access checked January 1, 2027, through public holding institutions,
edition transcriptions and indexed academic publication records. Where a
source is later or a claim is debated, the limitation is in the card itself.
No image, modern translation, editorial transcription, catalogue prose or
modern scholarly article was copied into the app. All source records are
link-only. An available historical or open transcription is not a blanket
license for its institutional image, modern commentary or added editorial
material.

| Card ID suffix | Primary evidence and precise locator | Limits |
| --- | --- | --- |
| `abila-lysanias` | [PHI CIG 4521 = OGIS 606](https://epigraphy.packhum.org/text/306514), PH306514, lines 1–4; field record Rev. Bibl. 9 (1912), pp. 536–537, B. Names a freedman of a tetrarch. | Imperial plural and dedication date are uncertain; no proven identity with Luke's named Lysanias or exact tenure. |
| `temple-boundary` | [Israel Museum / IAA limestone fragment](https://artsandculture.google.com/asset/no-foreigner-shall-enter-greek-inscription-forbidding-entry-to-the-temple-unknown/KAG6mO4plErdgw?hl=en), catalogue Herodian period, first century BCE; [Josephus War 5.193–194](https://lexundria.com/j_bj/5.193-5.194/wst), Whiston's historical edition, later account. | The physical boundary is distinct from the larger enclosure; evidence does not establish actual entry by Paul, exact surviving topography or a specific interpretation of Ephesians imagery. |
| `rome-diaspora-philo` | [Philo, Embassy to Gaius §§155–158](https://www.earlychristianwritings.com/yonge/book40.html), C. D. Yonge 1854–55 translation as hosted from a later reprint. | Writing around AD 40, Philo praises Augustus and describes earlier residents across the Tiber. No citizenship population count, Claudian policy claim or identification of a Christian household. |
| `diaspora-decrees` | [Josephus Antiquities 16.160–178](https://lexundria.com/j_aj/16.160-16.178/wst), §§160–173 documents and §§174–178 author's framing, Whiston historical translation. | Antiquities completed around AD 93–94. Purported earlier documents transmitted through a literary author, with particular issuers, settings and concerns, not universal empire-wide law or evidence of uniform enforcement. |
| `claudius-alexandrian-letter` | [British Library Papyrus 2248](https://searcharchives.bl.uk/catalog/040-002105459), P.Lond. VI 1912 verso, CPJ II 153, TM16850, col. 2 (publication order dated 10 November AD 41), cols. 3–6 letter, col. 5 l. 14 onward dispute. Reuses existing source ID `roman-context-claudius-letter`. | Alexandria's local dispute, not the Rome expulsion order; no direct relation to individuals of Acts 6 or 18. |
| `recommendation-letter` | [P.Oxy. II 292, TM20563](https://papyri.info/editions/p.oxy/2/292), Grenfell/Hunt (1899), recto 1–13 and verso address 14; [Select Papyri I.106](https://www.attalus.org/docs/select1/p106.html), hosted English reading, date approximately AD 25. | Contemporary documentary analogy, no claim of authorship, carrier of Romans or identification with Paul’s associates. |
| `corinth-erastus` | [ASCSA History of Corinth](https://www.ascsa.edu.gr/excavations/ancient-corinth/about-the-excavations-1/history-timeline), Kent, Corinth VIII.3 (1966), p. 99–100 no. 232 plate 21. [Goodrich, NTS 56 (2010)](https://doi.org/10.1017/S0028688509990142), abstract and note 26; [Trebilco, Epigraphy and the Study of Polis and Ekklesia](https://www.sbl-site.org/wp-content/uploads/2024/11/9781628371024-opt.pdf#page=110), pp. 97–99, summarizes contested identification and dating including Friesen, “The Wrong Erastus” (2010), pp. 237–39. | Shared name and civic setting are not personal identification. Office equivalence and archaeological dating, including proposed second-century date, are disputed. Article abstractions and relevant cited comparison were checked, not an assertion that inaccessible full publications were read. |
| `ephesus-salutaris` | [PHI IEph 34, Ephesos 829](https://epigraphy.packhum.org/text/248545), bilingual base, lines 1–12 and 13–26; [IEph 27A, Ephesos 115](https://epigraphy.packhum.org/text/247821), decree and source metadata. Both explicitly dated AD 104. | Local cult and civic assembly practices decades after the Pauline setting. Not confirmation of Acts 19 participants, workshop or assembly. |
| `aretas-shaqilat-coin` | [Münster University Archaeological Museum M6047 / ID3750](https://archaeologie.uni-muenster.de/ikmk/object?id=ID3750&lang=en), Petra mint, approximate AD 20–40; [Met Nabataean chronology](https://www.metmuseum.org/essays/nabataean-kingdom-and-petra), reign of Aretas IV. | Ruler and object are attested; a Petra coin does not establish jurisdiction in Damascus, confirm a particular episode or give a travel route. |

The primary Hellenistic/Roman inscriptions are referenced through PHI's
catalogue and editorial apparatus, not rehosted. The Greek documentary
transcription of P.Oxy. II 292 is identified by Papyri.info as CC BY 3.0;
its historic 1899 first publication and a [Wellcome public-domain-marked
scan record](https://wellcomecollection.org/works/beetu6vx) are separately
traceable. This supplement does not redistribute either transcription or
scan. The Münster coin catalogue separately identifies photo rights and
credit; those images have not been bundled. The Temple fragment record
identifies Israel Antiquities Authority rights, so its image is not
bundled. Claudius's papyrus is linked to the holding catalogue rather than
reused as an image or modern translation.

## Edition and implementation contract

The data module exports `romanSourceContextCards` (nine records),
`romanSourceContextSources` (fourteen new records), and
`romanSourceContextCatalog` (nine records, fourteen new sources plus the
existing Claudius source object). It uses the existing card fields and
categories in `romanContextBrowse.js`. Unique identifiers use
`roman-source-`. Source fields `sourceDate` and card fields
`evidenceType` record extra provenance; the visible body and limit remain
self-contained for current renderers. The shared Claudius source is reused
by identity to avoid two authority records for the same document.

All eighteen references contain explicit edition maps for `drc`, `vul`,
`cpdv`, `kjv`, and `web`. The exact corpus resolves 247 verse/edition
occurrences using the existing resolver. Ephesus's combined closing range
uses Acts 19:35–40 in the Catholic editions and Acts 19:35–41 in KJV/WEB;
the Catholic verse 40 includes the conclusion. All other ranges have
reviewed same-number native rows and parallel mapping. No inferred offset
or fallback is allowed. The map is a semantic reference relation, not a
claim that textual variants or doctrinal language are identical.

The adapter appends six cards to the existing Roman catalog and three
(`roman-law` and `second-temple`) to the existing legal catalog without
changing prior card IDs. Shared source identities remain the same object.
It resolves passages in the chosen edition; total Roman and legal card counts
are now 62 and 15 respectively. The later Roman category is date-neutral so
the AD 104 example is not described as first-century. The
data remains independent of historical document reader pages, modes, routes,
storage and release settings. No new map pin, boundary polygon, coordinate
or itinerary was added; a document found in one city does not give a
biblical event a precise location. Existing source-click and progressive disclosure controls present these
records without adding another mode. Study remains one compact matching
Roman card; Deep and Research disclose the grouped Roman/legal records.
Evidence type appears in card metadata; source dates appear in the citation
disclosure, separate from the card period and inference limit.

Focused local verification:

```sh
npm ci --ignore-scripts --no-fund --no-audit
node --test tests/romanSourceContextData.test.mjs
npm test
```

Tests check unique card/source identity, source URLs without credentials,
source-role bounds, explicit native edition maps and actual passage matching
using the unchanged resolver with the exact bundled corpus. The integrated browser tests cover compact Study, Deep legal and later
Roman context, native ranges, Back/scroll, citation metadata, offline reload
and desktop Research. Source and browser checks do not establish that an
APK or Pages deployment has been published; those have separate exact gates.

## Deliberately excluded or deferred

Do not duplicate Augustus' census, Herod's Temple works, Quirinius'
chronology, Pilate's shields/inscription, high-priest succession, Claudius'
famine, Josephus' Baptist or James notices, or Thessalonican politarch title:
these are already covered by chronology, historical evidence, or material
cards. Further primary locators may enrich their existing source links
through a focused revision instead. The Claudius source is reused here to
explain local Alexandrian jurisdiction in passages not covered by the
existing general reign card. Philo and Josephus diaspora cards have distinct
literary evidence types; neither replaces a prior source card.

Later Mishnah customs and modern historical translations must retain their
date and edition distinctions. No modern legal or documentary text is
bundled without a separately verified redistribution license and edition
identity; no evidence is made more authoritative by adding a duplicate
source or repeating a claim. This is a bounded, original source context
supplement for selected passages, not a comprehensive Roman source index.
