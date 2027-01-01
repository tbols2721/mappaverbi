# Church documents: historical texts and provenance

The anthology ships actual historical translations as local text. It is not a
claim that the complete proceedings of each council survive, a modern critical
edition, a current legal code, or an official contemporary translation.
Historical polemical wording appears in the sources. It is preserved for
study and is not endorsed. Read each document's own context and source.

## Editions and rights

- **npnf2-xiv-1900:** Henry R. Percival (editor), *The Seven Ecumenical
  Councils*, Nicene and Post-Nicene Fathers, Second Series, vol. XIV (Oxford:
  James Parker & Co.; New York: Christian Literature Company, 1900). Various
  translators; the editor's preface identifies the first four councils'
  canon translations as based on John Fulton's *Index Canonum*. [Printed
  edition scan](https://archive.org/details/sevenecumenicalc00perc).
  [CCEL transcription XML](https://www.ccel.org/ccel/schaff/npnf214.xml)
  identifies the text as public domain in its rights metadata.
- **anf-i-1887:** Alexander Roberts and James Donaldson (editors), revised
  American edition by A. Cleveland Coxe, *The Ante-Nicene Fathers*, vol. I,
  *The Apostolic Fathers, Justin Martyr, Irenaeus* (Buffalo: Christian
  Literature Publishing Company, 1887 printing; copyright 1885).
  [Printed edition scan](https://archive.org/details/antenicenefathers01robe).
  [CCEL transcription XML](https://www.ccel.org/ccel/schaff/anf01.xml)
  identifies the text as public domain.

The historical English translations have entered the public domain in the
United States. The application distributes these historical translations,
not the facsimile images, modern website editorial material, annotations,
database markup, or a modern translation. Application code and the original
metadata are separate from those public-domain texts.

## Selection and transcription

The source XML paragraphs were extracted in their original order. Translation
body text, Greek expressions, old spelling, brackets, biblical quotations and
printed punctuation are retained. Whitespace is normalized and line breaks
within paragraphs removed. Footnotes, unrelated editorial commentary, ancient
epitomes, excursuses and transcriptions of different works are excluded.
Long documents are split at printed paragraph boundaries for reading;
paragraph numbers are application navigation aids, not historical numbering.
Canon and chapter labels preserve the printed numbering. Nicaea II includes
the printed canon rubrics; Ignatius uses neutral chapter labels in place of
the edition's editorial captions.

The council anthology contains 25 documents. The first council's 325 creed,
20 canons, and synodal letter are distinct surviving records; the complete
minutes of Nicaea do not survive. Constantinople includes the later-transmitted
creed, four canons, three separately labelled later/disputed canons, the
letter to Theodosius and the separately dated 382 synodical letter. Ephesus
contains Cyril's second and third letters, his 12 anathematisms, the council's
decree and eight canons; the third letter's anathematisms are in a separate
document. Chalcedon contains the printed definition and Tome of Leo, canons
I–XXVIII (with the dispute over XXVIII noted), and two later-numbered excerpts.
Constantinople II contains its sentence and fourteen chapters, not the
separately disputed anti-Origen collection. Constantinople III contains the
sentence excerpt, definition and letter to Agatho. Nicaea II contains the
definition, all 22 canons and the synodal letter. Earlier creeds are abbreviated
in the printed Chalcedon, Constantinople III and Nicaea II definitions; the
application marks these as excerpts and preserves the abbreviation rather than
inserting invented missing words.

The seven traditionally authentic letters of Ignatius are the Greek middle
recension, labelled "Shorter Version" in the historical edition. The edition
prints longer expanded versions alongside the shorter text. Only the first
(shorter) text for each chapter and salutation is extracted. Ephesians
chapter XX has two separately labelled sections: the shorter "Promise of
another letter" is included and the longer-only "Exhortations to stedfastness
and unity" is excluded. The separate Syriac shorter recension, longer Greek
version, and spurious letters are not included. Chapter counts (excluding
salutations) are 21, 15, 13, 10, 11, 13 and 8, respectively.

"Complete" means the selected historical translation body, not a claim that
all acts survive or that all material in a printed volume is bundled. It
excludes the apparatus and other separately identified documents. "Excerpt"
means the source edition abbreviates part of the selected text or preserves
only a selection of proceedings. The app's document metadata explicitly
describes these cases.

## Verification record

Each document and section has a fixed application ID and printed page
locator. Section locators also retain the CCEL XML paragraph ID(s) for
reproducibility. Direct archive links point to the first printed page of each
document, using archive viewer index = printed page + 41 in Percival and +17
in ANF. These offsets were verified against image page numbers. Original
source scans and their digitized OCR were checked against the selected text:
five-word anchors sampled every 40 whitespace-separated words matched at
least 76% in each selected document, and most exceeded 90%. OCR is noisy
and is not a substitute for word-by-word critical collation. In particular,
the ANF scan's two parallel columns identify the middle-recension layout;
Percival p. 53's actual scanned text confirms the spelling "Nicea" in the
synodal letter where the CCEL transcription has "Niece"; that error was
corrected. No other intentional word substitutions were made.

Transcription XML SHA-256 at extraction:
- NPNF XIV: 4ae3cb29edcb7b8e58bb9246049243c464b6839f88f6730f98b80122770b9bb4
- ANF I: 8012ea0e35b497d2fbd783f9d4fd7b3a27d98c6dc66fd427b50d7312e6dd45af

The offline unit test fixes the digest of the selected normalized text and
section locators, checks all document counts and stable IDs, and verifies
explicit excerpt distinctions and edition attribution. It requires neither
network access nor the source XML files.

## Application access and citations

Open Church → Councils → Acts to read the bundled documents, or Church →
Church Fathers → Ignatius of Antioch → Writings for the seven letters.
A document has a self-contained reading view with the selected section,
previous/next controls and a section selector. The visible excerpt indicator
and edition details distinguish the historical printed translation from the
original council's full proceedings. Copy citation includes the exact
section ID, edition, print and transcription locators, section's first
printed page link, and stable application link. For example:

`#church/councils/nicaea/writings/council-nicaea-canons/canon-06`

Old Church deep links remain valid. Unknown or cross-owner document IDs do
not open another collection's document. Unknown section IDs resolve to the
first valid section. The selected text is bundled and does not require a
network request; opening an external citation is a separate user action.

The expanded Father study cards label textual witness, historical context,
later testimony and areas of uncertainty; sources are linked at each card.
Optional reading questions are separate from source assertions.

### Offline reader loading boundary

The original audited `src/churchDocuments.js` is preserved byte-for-byte,
including the archival source SHA-256. A generated metadata-only index retains
all document/section identifiers, titles, editions and printed locators but
omits the section text. It supports synchronous route validation and catalog
navigation. Run `node scripts/church-document-index.mjs --check` to verify the
index or use the explicit `--write` option after reviewing source changes.

Only opening a historical document hydrates the bundled text module, using
an exact known document identifier and validated section metadata. A failed
local module load leaves the reader usable and displays a source-unavailable
notice. The full offline service-worker cache and the native app bundles
still include the text module; this is a runtime optimization, not a reduction
in the initial offline archive download. The repository-only foundational
archive remains outside app assets.
