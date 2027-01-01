# Historical primary sources

This repository library preserves the actual English text of selected ancient sources for New Testament historical study. It is separate from the [Church document archive](../foundational/), Bible corpus. The app also provides a local document reader for these exact source files. These are historical works, not Scripture or current religious authority. Their authors' claims, vocabulary and prejudices are preserved as evidence, not endorsed.

The first collection contains nine documents: two complete selected book bodies, six selected chapters or chapter groups, and one selected pair of letters. It does not represent every work by these authors or every ancient source.

| Text | Historical edition and locator | Scope |
|---|---|---|
| [Josephus, Antiquities XVIII](josephus/antiquities-18.txt) | William Whiston, 1737 translation, XVIII.1–9 | All nine chapter bodies |
| [Josephus, Antiquities XX](josephus/antiquities-20.txt) | Whiston, XX.1–11 | All eleven chapter bodies |
| [Josephus, War II.8–9](josephus/war-2-8-9.txt) | Whiston, II.8–9 | Two selected complete chapter bodies |
| [Josephus, War V.5](josephus/war-5-5.txt) | Whiston, V.5 | Temple description, complete selected chapter |
| [Philo, Embassy XXXVIII](philo/embassy-38.txt) | C. D. Yonge, Bohn, 1855, vol. IV, pp. 164–166 | Selected complete chapter; modern §§299–305 |
| [Tacitus, Annals XV.44](tacitus/annals-15-44.txt) | Church and Brodribb, 1869 | Complete selected chapter |
| [Suetonius, Claudius XXV](suetonius/claudius-25.txt) | Thomson revised by Forester, 1855 | Complete selected chapter, including 25.4 |
| [Suetonius, Nero XVI](suetonius/nero-16.txt) | Thomson revised by Forester, 1855 | Complete selected chapter, including 16.2 |
| [Pliny and Trajan, Letters X.96–97](pliny/letters-10-96-97.txt) | Melmoth revised by Bosanquet, 1909 | Both selected letter bodies; printed digitally as XCVII–XCVIII |

## Read and compare the sources

- [Josephus Antiquities, historical Whiston transcription](https://www.gutenberg.org/ebooks/2848) and [War transcription](https://www.gutenberg.org/ebooks/2850). The [University of Chicago historical Whiston edition](https://penelope.uchicago.edu/josephus/) provides edition context. Book XVIII covers John the Baptist (18.5.2, modern §§116–119), Pilate, and the disputed passage on Jesus (18.3.3, §§63–64). See Alice Whealey, [The Testimonium Flavianum](https://onlinelibrary.wiley.com/doi/10.1002/9781118325162.ch22), for the documented debate about transmission and authenticity. The archive preserves the transmitted English text; it does not reconstruct an allegedly original passage. Book XX.9.1 (§§200–203) discusses James, described as Jesus' brother.
- [Philo, Yonge vol. IV, scanned edition and transcription](https://en.wikisource.org/wiki/Index:The_works_of_Philo_Judaeus_vol._4_(IA_worksofphilojuda04phil).djvu) presents a letter attributed to Agrippa I that discusses Pilate. The [selected transcription](https://en.wikisource.org/wiki/The_Works_of_Philo_Judaeus/Volume_4/On_the_Virtues_and_Office_of_Ambassadors) is not proofread on the source pages indicated; check uncertain spellings against the printed scan. Modern section numbers are not original printed labels.
- [Tacitus, Perseus Annals 15.44](https://beta.perseus.tufts.edu/urn:cts:latinLit:phi1351.phi005.perseus-eng2:15.44/) and [Suetonius, Claudius](https://www.gutenberg.org/ebooks/6390) and [Nero](https://www.gutenberg.org/ebooks/6391) contain later Roman accounts. The identification of Suetonius's Chrestus is uncertain. The historical translations and source opinions should not be treated as neutral modern summaries.
- [Pliny, Letters](https://www.gutenberg.org/ebooks/2811) under the title numbering of this particular transcription. The [1909 Harvard Classics volume](https://commons.wikimedia.org/wiki/File:The_Harvard_Classics_Vol._09.djvu) identifies the historical edition. The governing author's reply should be read alongside the initial request without assuming the same policy everywhere.

## Rights, exact scope and provenance

The historical English translations are public domain in the United States. The archive does not copy the user's referenced modern translation at biblical.ie or modern Loeb translations. The Gutenberg text files retain required digital reuse sentences and the full source-specific license footer; no Gutenberg logo or site interface is included. The Philo transcription is attributed to Wikisource contributors (revision 15950058), and the Tacitus digital edition to the Perseus Digital Library, Trustees of Tufts University; their extraction is distributed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Other local archive metadata is not a license grant over the complete repository or other texts. Evaluate applicable local law separately.

The files contain selected historical text bodies, not translator footnotes, editorial apparatus, additional works, full source files, or scans. Visible source note-reference markers and transcription spellings are preserved. Source text is kept UTF-8 with LF line endings, and selected outer blank lines are removed. Whitespace-only lines in the digital reuse license footer are normalized without changing its wording. TEI and HTML wrappers are removed from the two marked extracts. No spelling corrections or reconstructed passages are silently introduced.

[Manifest](manifest.json) records exact source URLs, raw source SHA-256, extraction coordinates (1-based inclusive source line boundaries where applicable), full file SHA-256, exact chapter or letter section checksums, and exact UTF-8 body start/end offsets (zero-based, end-exclusive). Digital transcriptions may change; the hash identifies the reviewed snapshot. The original raw source files are not included because their other content is outside this selection. They were verified on 2027-01-01. The named historical edition is identified even when the digital source does not establish a particular subsequent print impression or page number.

For ordinary offline verification run the repository test `node --test tests/historical-archive.test.mjs`. For full source-boundary re-extraction, obtain the exact recorded source files at the URLs in the manifest in a separate directory, using the recorded source filenames, then run `python3 scripts/verify-historical-archive.py /path/to/snapshots`. It has no network or write mode. A changed source checksum is a review trigger, not permission to regenerate or replace the archive.

The historical documents reader uses the exact archive files as individual local assets in the website and native app builds. It verifies their hashes before presenting text. The CLI does not load this archive. See [the reader method](../../docs/historical-document-reader.md).
