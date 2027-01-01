# People & Places dictionary: source and coverage audit

This is an offline, source-led index of named people and places. It is not a
collection of generated biographies, and a map marker does not prove an
ancient event. The Catholic canon comprises 46 Old Testament and 27 New
Testament books ([Catechism §120](https://www.vatican.va/content/catechism/en/part_one/section_one/chapter_two/article_3/iv_the_canon_of_scripture.html)).
The bundled Douay–Rheims, Clementine Vulgate and CPDV contain 73 books;
the bundled KJV and WEB contain 66. The imported STEP proper-name source
covers the 66-book canon, **not the seven additional Catholic books or all
Catholic portions of Esther and Daniel**. A separate reviewed Catholic subset
adds 52 local identities and 15 reference extensions to existing STEP IDs.
The dictionary must not claim complete Catholic named-entity coverage.

## Pinned source inputs and reuse

| Source | Revision | File SHA-256 | Rights and retained fields |
|---|---|---|---|
| [STEP Bible TIPNR](https://github.com/STEPBible/STEPBible-Data/tree/5de0a47f35f0fc13dfe1430d104e5db8a4285f9c) | 5de0a47f35f0fc13dfe1430d104e5db8a4285f9c | d595b9163d32a400bb0ef96b27a6de58335a63da840b82531fe9f5e1d16a318c | CC BY 4.0; source identity tags, person/place type, proper-name forms, verse refs |
| [OpenBible ancient.jsonl](https://github.com/openbibleinfo/Bible-Geocoding-Data/blob/7eb18a5ee62f27b9b93bd6689ea272d76dd23b8f/data/ancient.jsonl) | 7eb18a5ee62f27b9b93bd6689ea272d76dd23b8f | b8187aa4737e8517ccc090f765d2be11da4c548cd2a59d3cdcb62e952cb8c0f2 | CC BY 4.0; explicit crosswalk, shared reference, point-identification metadata |
| [OpenBible source.jsonl](https://github.com/openbibleinfo/Bible-Geocoding-Data/blob/7eb18a5ee62f27b9b93bd6689ea272d76dd23b8f/data/source.jsonl) | same | b93709cfd947430a3befe3a02a82787ef589c3223c903f4f234adaa46727856a | CC BY 4.0; identify exact TIPNR/Pleiades source keys |
| [OpenBible modern.jsonl](https://github.com/openbibleinfo/Bible-Geocoding-Data/blob/7eb18a5ee62f27b9b93bd6689ea272d76dd23b8f/data/modern.jsonl) | same | da731f6e110bac4ea66a9f037a0a31cfb11c4f1efc1206aa9e109092b2c60087 | CC BY 4.0; explicit point coordinate-source provenance |

STEP's [source README](https://github.com/STEPBible/STEPBible-Data/blob/5de0a47f35f0fc13dfe1430d104e5db8a4285f9c/README.md)
permits redistribution and modification with attribution. TIPNR's actual
header identifies its basis as ESV with differences in KJV/NIV. The README
states that descriptions were made with Claude; none of those descriptions,
articles, glosses, translation passages, HTML, or source Bible text are
imported. Only named factual tokens, unique tags and ref fields are retained.
The original source rows may distinguish different identities with the same
English spelling. Their identities are preserved. Only explicit combined
aliases with exactly one matching source header are attached. Unknown,
uncertain or ambiguous source keys are retained in the audit, not merged.
An explicit same-chapter comma abbreviation is expanded with its original
notation recorded. Verse-zero headings and LXX refs are retained as source
references, not forced onto a Catholic or English reader row.

OpenBible's [README](https://github.com/openbibleinfo/Bible-Geocoding-Data/tree/7eb18a5ee62f27b9b93bd6689ea272d76dd23b8f)
explicitly limits source geography to the Protestant Bible. Its data are CC
BY 4.0, with separate OpenStreetMap ODbL and image licenses. We import no
images, geometry, Scripture quotations, source prose, or separately licensed
OSM shapes. A place is linked only through a unique explicit TIPNR source
identity and an independently shared reference. Multiple proposed linked
places are not automatically merged. The one reviewed Shechem settlement
override distinguishes the city from the separate Tower of Shechem record.

A map point is included only for one modern association with the source's
high confidence score, a single point with compatible modern-record
provenance and coordinate value, no competing resolution or precise
geometry, and explicit open-license coordinate provenance attributed in
OpenBible's pinned modern record to [Wikidata structured data (CC0)](https://www.wikidata.org/wiki/Wikidata:Licensing)
or [Pleiades (CC BY 3.0)](https://pleiades.stoa.org/downloads). The source score
is not a statistical probability or proof of precise coordinates. Other
places have only an uncertain or unlocated source link. Coordinate source
links are preserved; individual current Wikidata/Pleiades records are not
re-fetched by the app. Source metadata must remain reachable from the
dictionary entry. See public/NOTICES.txt.

## Exact contextual names and reader behavior

The dictionary does not attach links by globally searching a name. A
specific source identity must have an explicit verse reference. For each
selected bundled edition, the permitted source numbering mapping must
round-trip, the actual selected verse must exist, and the exact proper-name
surface must be uniquely identifiable at nonoverlapping UTF-16 offsets.
Ambiguous overlapping identities, repeated same surface forms, source
segments (lettered references), translation variants, contextual or
pronominal references, and unresolved mappings do not produce auto-links.
The existing Psalm mapping includes heuristic clamping: Catholic Psalm
source offsets are not automatically asserted here. Named edition-specific
variants may be unavailable or mismatch. A source-reference listing explains
that rather than silently switching edition or manufacturing a link.
Uncertain source references remain visible without a verified target.

Example, Genesis 33:19: the person Hamor is named as father of the person
Shechem in the local text. DRC/Vulgate use Hemor/Sichem, CPDV/KJV/WEB
Hamor/Shechem. Both contextual person IDs are separate from the settlement
in Genesis 33:18. The exact five-edition offsets are recorded and checked
against the bundled text before a reviewed link is emitted. The demonym
in DRC/CPDV/Vulgate Genesis 33:18 is not treated as the proper city name.
Genesis 33:20 (altar name or compound expression) and Acts 7:16 (repeated
names and different translation syntax) are explicitly not auto-annotated.

Independent source cross-check, link only: [ACAI person:Hamor](https://github.com/BibleAquifer/ACAI/blob/d63ac077f8dcfaebc53ec26c483b85928341ea6c/people/json/Hamor.json),
[person:Shechem](https://github.com/BibleAquifer/ACAI/blob/d63ac077f8dcfaebc53ec26c483b85928341ea6c/people/json/Shechem.json),
[place:Shechem](https://github.com/BibleAquifer/ACAI/blob/d63ac077f8dcfaebc53ec26c483b85928341ea6c/places/json/Shechem.json).
ACAI is CC BY-SA 4.0; no ACAI content is imported. These records distinguish
the two persons in Gen 33:19 from place in 33:18. The OpenBible [settlement
Shechem record](https://www.openbible.info/geo/ancient/adf74d4) identifies
Tell Balatah; its source reference set includes Gen 33:18, not Gen 33:19.
This is a geographic display anchor for the settlement only, not a point
for the person. Descriptions in dictionaryManual.js are original compact
statements from the cited bundled Scripture.

## Measured coverage and remaining gaps

The pinned source has 4,060 typed identity headers (3,054 persons, 1,006
places), including a few explicitly unnamed source identities, not 4,060
distinct modern display names or a proof of completeness. Unique source
headers without reference rows remain searchable without fabricated
references. The source book count is 66. The generated coverage report
records per-book actual occurrences, verified selected-edition status,
source-reference counts, map coverage and unresolved source keys. The raw
source count is not a measure of the fraction of every possible Biblical name.

The selected Catholic subset adds 52 identities (47 persons, 5 places) and
15 extensions to existing STEP source identities, including 103 named or
contextual source anchors across Tobit, Judith, Wisdom, Sirach, Baruch,
1–2 Maccabees, and additions to Esther and Daniel. The source-only curation
was reviewed against each of the three bundled Catholic editions: 228
exact named occurrences and 81 contextual references. KJV and WEB entries
are explicitly unavailable. See [Catholic subset provenance](dictionary-deuterocanonical-provenance.md).
Remaining names, uncertain identifications and occurrence mappings still
need separate curation and validation. Helpful historical discovery sources
include the original [William Smith 1863 preface](https://en.wikisource.org/wiki/Page:A_Dictionary_Of_The_Bible,_Comprising_Its_Antiquities,_Biography,_And_Natural_History-_Volume_1,_A_-_Juttah_1863_(IA_1863ADictionaryOfTheBibleV1).pdf/13),
which states the coverage aim includes the Apocrypha, and the Catholic
Vigouroux [dictionary catalogue](https://gallica.bnf.fr/selections/fr/html/ouvrages-de-reference-en-philosophie-et-sciences-religieuses).
They are historical aids, not modern archaeological evidence, and no
dictionary article, third-party OCR text or PDF is reproduced. Do not
assume a historical source covers every current Catholic edition reference.
A complete claim requires a per-book named-entity review, alias/split
mapping audit, explicit remaining uncertainty, and independent validation.

## Reproduction

The checked generator is offline. Obtain the exact public files from the
pinned source repositories, verify the hashes above, and supply local paths:

```sh
python3 -B scripts/build-dictionary.py \
  --tipnr PATH/TO/TIPNR.txt \
  --ancient PATH/TO/ancient.jsonl \
  --sources PATH/TO/source.jsonl \
  --modern PATH/TO/modern.jsonl \
  --output src/dictionaryData.json
npm ci --ignore-scripts --no-fund --no-audit
node --test tests/dictionary.test.mjs
node scripts/dictionary-coverage.mjs > docs/dictionary-coverage.json
```

No network request occurs when reading, searching, or annotating the local
data. Data are loaded in a separate lazy local module. Source links open
only on explicit selection. The generated coverage includes every actual
bundled verse row and all five editions, not any user's notes or reading
history. The test suite validates every emitted occurrence's exact source
identity, offsets, selected text, nonoverlap and source record. Version
updates must repeat the generator and review changed source identities and
unresolved records rather than replacing entity IDs based on display names.
