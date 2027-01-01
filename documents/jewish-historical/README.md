# Jewish historical primary texts

A bounded, local source archive for historical study. These files are actual source texts, not MappaVerbi commentary. This archive is separate from the Scripture corpus and its managed Church documents. The historical documents reader loads these exact files as individual local assets and verifies their hashes before presenting text. It does not assert that a later rabbinic description records the precise practice, language or law of the first century.

## Contents

| Local text | Language | Edition and scope |
|---|---|---|
| Berakhot 1 | English | De Sola/Raphall historical translation: prayer and the Shema |
| Shabbat 2 | English | De Sola/Raphall: Sabbath lamps |
| Pesachim 4 | English | De Sola/Raphall: local Passover customs |
| Yoma 8 | English | De Sola/Raphall: Day of Atonement |
| Sukkah 4 | English | De Sola/Raphall: festival rites |
| Pesachim X | English | Complete printed main text, §§1–9, manually transcribed from 1843 pp. 122–125, without translators' footnotes |
| Berakhot 4 and 6 | Hebrew | Romm Vilna 1913: prayers and blessings |
| Shabbat 7 | Hebrew | Romm Vilna 1913: Sabbath categories of work |
| Pesachim 10 | Hebrew | Romm Vilna 1913: Passover meal |
| Shekalim 1 and 3 | Hebrew | Romm Vilna 1913: Temple contribution and treasury |
| Sanhedrin 1 and 4 | Hebrew | Romm Vilna 1913: courts and judicial procedure |

File names distinguish the English and Hebrew editions. The archive includes only selected chapters, not the entire Mishnah or Talmud. The [manifest](manifest.json) names each edition, title, exact section locator, version source, rights statement, and SHA-256 for the source response and local bytes; individual sections also have hashes. The English and Hebrew chapter labels are edition-specific. The printed Pesachim chapter has nine sections, but independent textual traditions may divide text differently. Do not infer equivalence merely from a matching number.

## Provenance and historical limits

Rights descriptions record the reviewed public-domain status in the United States and the source edition’s stated license. Copyright and redistribution rules vary by territory; verify local rights before redistributing these files elsewhere. No new overall license for MappaVerbi is granted by this archive.

- The Mishnah is a later rabbinic compilation, generally dated around the end of the second or early third century CE. It may preserve earlier traditions; it is not a transcript of Temple-era life or proceedings. For the dating and topics of each tractate, see the [Sefaria Mishnah catalog](https://www.sefaria.org/texts/Mishnah) and the specific tractate's About tab.
- David Aaron de Sola and Morris Jacob Raphall, *Eighteen Treatises from the Mishna* (London: Sherwood, Gilbert, and Piper, 1843). The identifiable [Wellcome Collection holding](https://wellcomecollection.org/works/vqz9gyx6) is marked Public Domain. The [Internet Archive scan](https://archive.org/details/b29341371) supplies the printed Pesachim chapter X. The other five English files use Sefaria's specific version titled **Eighteen Treatises from the Mishna**, which is explicitly marked Public Domain and credits Sacred Texts. Sefaria labels the edition 1845; the linked print witness is 1843. The online digitization is not represented as a diplomatic transcription of that scan. Biblical citations and bracketed translator notes in these files remain part of the historical edition as transmitted; they may contain errors or reflect historical interpretations.
- The Hebrew files use the separate version **Mishnah, ed. Romm, Vilna 1913**, explicitly marked Public Domain by Sefaria. The source edition link supplied by Sefaria is [National Library of Israel, record 001741739](https://www.nli.org.il/he/books/NNL_ALEPH001741739). That record could not be opened for page-level collation, so these are attributed digitized version texts, not verified page transcriptions. No contemporary English translation is substituted.
- The 1843 printed Passover chapter X was visually checked against printed pages 122–125 (PDF pages 130–133). Footnotes/superscript markers are excluded; translator's bracketed glosses, spelling and printed references are preserved. The printed reference “Exod. xii. 27” appears in §5 as printed; compare Exodus 13:8 independently rather than silently amend the source.

## Text acquisition and verification

The manifest records exact source URLs. For the Sefaria files, the public API request specifies one English or Hebrew version and the exact chapter. The response was accepted only when the returned ref and exact requested version title matched and the language's license field was Public Domain, with nonempty string segments. No other response text, commentary, or modern version is stored. The received response byte hash is an acquisition-time audit value; the service can return changing metadata, so it is not a guarantee a future response will be byte-identical. The local file and section hashes are the definitive immutable archive digests.

The digitized text is converted to plain UTF-8 by removing italic tags, decoding HTML entities, removing left/right directional marks, and normalizing whitespace. No words are intentionally added, translated, or rewritten. Files consist of the explicit section locator, a newline, the section text, and a blank line between sections. The scanned Pesachim text uses its own printed locators. The source scan itself remains a link, not a bundled PDF. No full API responses, HTML, scripts, or modern digitized images are stored.

Verify the local archive with:

```sh
node --test tests/jewishHistoricalArchive.test.mjs
```

This checks exact file inventory, safe source links, edition metadata, byte and section hashes, section boundaries and absence of markup or control characters. It does not certify all historical claims or textual variants.

## Other primary sources (links only)

- [Herbert Danby, *Tractate Sanhedrin, Mishnah and Tosefta* (1919)](https://archive.org/details/tractatesanhedri00danb): a historical English edition, not imported here. A source scan download failed during preparation; no unverified OCR was substituted.
- [Israel Antiquities Authority, Leon Levy Dead Sea Scrolls Digital Library](https://www.deadseascrolls.org.il/) and [terms](https://data-5.iaa-dss.appspot.com/terms?locale=en_US): the site restricts redistribution of its text and images. Link only.
- [Israel Museum, Digital Dead Sea Scrolls](https://dss.collections.imj.org.il/): includes the Community Rule (1QS) and other Second Temple manuscript witnesses. The archive does not copy current editions, translations or digital images whose redistribution rights have not been verified.

These are source links, not assertions of equivalence to the Bible or of medieval translations as evidence for first-century wording. No account, network access or external service is needed to read the local files. See [the reader method](../../docs/historical-document-reader.md). The specific selected editions are marked Public Domain; verify applicable local copyright laws before redistribution.
