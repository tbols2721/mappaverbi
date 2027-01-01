# Catholic named-entity dictionary extension

The curated Catholic supplement now includes **56 distinct entities (51 persons, 5 places)** and **16 crosswalks to existing STEP identities**. It includes 120 deliberately selected passage anchors, 90 direct name occurrences and 30 contextual anchors. It covers Tobit (23), Judith (12), Wisdom (1), Sirach (3), Baruch (5), 1 Maccabees (40), 2 Maccabees (17), and the additions to Esther (7) and Daniel (12). Counts include both new and extended entities and are not counts of unique verses or all names in these books.

The records are original concise summaries of the native edition passages. They do not import another dictionary, a modern translation, a commentary or a gazetteer. The Catholic corpus source and license are already documented in the app's NOTICES:

- [Douay–Rheims, Challoner revision; 1899 edition, public domain](https://ebible.org/engDRA/copyright.htm).
- [Clementine Vulgate, 1598 edition, public domain](https://ebible.org/latVUC/copyright.htm).
- [Catholic Public Domain Version, translator’s explicit public-domain statement](https://sacredbible.org/catholic/version.htm).
- [Pinned Scrollmapper source dataset, MIT code/data notice preserved in the existing app](https://github.com/scrollmapper/bible_databases/tree/59b18c5af5845728c275d5b7178ad0d024172b1f/formats/csv).

Source descriptions distinguish literary attributions from established historical facts. For example, Baruch's opening is the book's attribution, and Judith's setting is not asserted to be an independently verified campaign. The [USCCB Tobit introduction](https://bible.usccb.org/bible/tobit/0), [Judith introduction](https://bible.usccb.org/bible/judith/0) and [Sirach introduction](https://bible.usccb.org/bible/sirach/0) are linked for textual and literary background, not redistributed. The [Metropolitan Museum's ruler list](https://www.metmuseum.org/toah/hd/gkru/hd_gkru.htm) provides the conventional historical names of several Seleucid rulers. The [Tel Yavneh site record](https://biblical-archaeology.org/en/locations/tel-yavneh/) supports the Jabneh/Jabneel-to-Jamnia crosswalk; it distinguishes the inland town and its harbor. These references are link-only.

## Exact edition alignment

All 120 anchors were inspected in the three bundled Catholic editions. For a direct record, UTF-16 offsets and text length identify one unique complete name occurrence in that edition. Repeated or ambiguous names use a contextual anchor without a highlight. No automatic translation, fallback, or same-number inference is used. KJV and WEB references are explicitly null; even where numbering overlaps, that does not establish an equivalent passage. The tests verify 270 direct edition spans and 90 contextual edition references against the actual runtime corpus.

Important homonyms remain distinct: Tobit and Tobias; Anna wife of Tobit and Anna wife of Raguel in this Vulgate tradition; Simon Thassi, Simon of Sirach and Simon the temple official; the two Eleazars and the three separately indexed Catholic Jasons (high priest, Cyrene author and envoy son of Eleazar). Ptolemy son of Dositheus has a context reference at Esther 11:1 rather than a misleading name highlight, as the same verse names three Ptolemys. No modern map coordinates are assigned to the five new place records. They represent textual places whose specific modern identification has not been established in this supplement.

## Maccabean diplomacy supplement

See [Maccabean diplomacy: exact dictionary and atlas context](maccabean-diplomacy.md) for the four newly indexed envoys, verified existing city crosswalks, source comparison, and atlas limits. The new link uses explicit identities and selected Catholic editions, not general name matching. No new geographic coordinates are assigned.

## Scope not covered

This is not a complete deuterocanonical concordance. Minor names, genealogies, further geographical references, unnamed persons (including the mother and seven sons in 2 Maccabees 7), and the numerous scriptural figures mentioned in Sirach remain expansion opportunities. Wisdom's indirect references to earlier narratives do not name those characters; the dictionary must not silently turn thematic identification into a direct name occurrence. The historical identity of Esther's king is not equated with another Artaxerxes source entity. The prophet Habakkuk in Daniel 14 is not silently assigned to a historic identity. The Esther additions use Vulgate chapter placement; the existing English/Latin editions' numeric IDs are not automatically mapped to other textual traditions.

The original supplement was a standalone data export; it is now integrated in the dictionary, with an additional explicit Maccabean diplomacy atlas link. Source selection does not initiate network requests. Exact crosswalk IDs extend existing records, not overwrite or duplicate identities. The sourceKey namespace is local-dc; no full names dataset is derived from modern copyrighted material.
