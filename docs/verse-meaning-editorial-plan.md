# Expanded verse explanations: Matthew-first plan and evidence tracker

## Purpose

A study should help readers understand what the verse is saying, what an image or unfamiliar expression represents, and why it appears in the surrounding passage. It must not decide what a reader is required to believe. The new Understand card is an original AI-assisted editorial explanation, not a generated-at-runtime response, a translation, or a replacement for the existing Bible, Haydock, Challoner, language notes, interpretation, cross-references, study paths or source-choice research pilot.

The existing corpus already has considerable commentary. That does not constitute this new layer of source-checked, phrase-by-phrase explanation. Count these separately.

## Working slice: Matthew chapters 1–28 and Psalm exemplar

- **Psalm 24:14–16 in Douay–Rheims, Vulgate and CPDV; Psalm 25:14–16 in KJV and WEB.** The exemplar at verse 15 explains the eyes as attention, prayer and expectation, and the caught feet and snare as trouble from which the speaker seeks rescue. The immediate lament is not an unconditional guarantee or a reason to blame someone who suffers.
- **Matthew 1:18–25**, eight verse-specific explanations in each bundled edition. The reader follows the narrative from conception to Joseph's decision, the dream, naming, fulfillment quotation and response. The guide distinguishes the Gospel's religious claims, historical context and later interpretations. The Isaiah material includes Rashi and a Jewish translation as context of Isaiah, not as a purported Jewish commentary on Matthew.
- **Matthew 1:1–17**, seventeen new individual genealogy guides with precise name variants, differences in earlier biblical genealogies, uncertain reconciliations, and the Vulgate 1:5–6 split-clause boundary noted in both guides. See [genealogy source audit](matthew1-genealogy-source-audit.md).
- **Matthew 2–4**, 65 individual narrative guides; see [source audit](matthew2-4-editorial-review.md) and [exact anchor intake](matthew2-4-anchors.json). **Matthew 5–7**, 111 individual Sermon on the Mount guides; the mourning/meekness order in 5:4–5 is mapped semantically across editions, while other rows keep their actual native numbering and record wording differences. **Matthew 8**, 34 individual guides; see [source audit](matthew8-source-audit.md) with exact regional name and other variants. Reviewers checked the original sources and all native anchors before integration.
- **Matthew 9–10** (80 records), [9](matthew9-source-audit.md) and [10](matthew10-source-audit.md): healing accounts, mission and distinct editorial/medical boundaries.
- **Matthew 11–13** (138 records), [audit](matthew11-13-editorial-notes.md): narrative and parables, earlier Jewish texts and precise source limits.
- **Matthew 14–16** (103 records), [audit](verse-meaning-matthew14-16-source-audit.md): historical testimony, purity discussions and named readings of Peter's confession.
- **Matthew 17–19** (92 semantic records), [17](matthew17-source-audit.md), [18](matthew18-source-audit.md), [19](matthew19-source-audit.md): Latin-family native 17:14 combines the approach and petition (no distinct semantic 15 anchor), and 16–27 map to native 15–26. All 132 available chapter-17 edition rows are covered; no artificial fill.
- **Matthew 20–22** (126 records), [audit](verse-meaning-matthew20-22-source-audit.md): parables, Jerusalem, named texts and representative Roman coin (not asserted to be the story's coin).
- **Matthew 23–25** (136 semantic records), [audit](matthew23-25-editorial-notes.md): WEB reverses the order of 23:13 and 23:14 relative to the other four editions. The corresponding two guide anchors are swapped only for WEB. Distinct historical, textual, and later-reception evidence is retained.
- **Matthew 26–28** (161 semantic records), [26](matthew26-source-audit.md), [27](matthew27-source-audit.md), [28](matthew28-source-audit.md): Passion, reported events and later reception, resurrection claims and named perspectives with precise limits; all 805 native edition rows present.
- Earlier source audits preserve their original authors' intake status; independent agent review artifacts of the exact corrected source shards are recorded in the generated manifest and ledger. Source postimages are not modified during integration. All available Matthew rows are represented by independently agent-reviewed guides; the local candidate is not a human scholarly certification, owner review or verified publication. Do not start the other Gospel books before Matthew's review.

### Coverage as of this source candidate

The machine-readable [coverage ledger](verse-meaning-coverage.json) is generated from the exact corpus and exact curated guide manifest. It has all 73 canonical-union book entries, all 1,334 union chapter entries, the specific native reference anchors, their review status, and SHA-256 fingerprints of the bundled verse strings. The fingerprints document the selected corpus bytes, not semantic equivalence, author identity or authentication.

| Edition | Available books | Available chapters | Available verse rows | Matthew rows | Matthew visible guides | Whole corpus visible guides |
|---|---:|---:|---:|---:|---:|---:|
| DRC | 73 | 1,334 | 35,808 | 1,070 | 1,070 | 1,073 |
| Vulgate | 73 | 1,334 | 35,809 | 1,070 | 1,070 | 1,073 |
| CPDV | 73 | 1,334 | 35,812 | 1,070 | 1,070 | 1,073 |
| KJV | 66 | 1,189 | 31,102 | 1,071 | 1,071 | 1,074 |
| WEB | 66 | 1,189 | 31,098 | 1,071 | 1,071 | 1,074 |

The New Testament has 27 books and 260 chapters in each edition. Its selectable verse rows are 7,949 DRC, 7,951 Vulgate, 7,952 CPDV, 7,957 KJV and 7,953 WEB. These are the application's actual bundled counts, not universal versification or claims about manuscript totals. Matthew has 28 chapters in each edition. 1,071 semantic Matthew guides cover all 1,070 native rows in DRC/VUL/CPDV and 1,071 in KJV/WEB, totaling 5,352 native edition rows; none remain pending. The three Psalm guides add 15 native rows (1,074 semantic guides, 5,367 native edition rows total). The combined Matthew 17:14/15 arrangement accounts for the three unavailable separate anchors, not missing scripture or missing guide scope. The exact reviewed source artifacts for all tranches are recorded in the generated ledger. These reviews are independent agent source/edition checks, not human scholarly or owner review. No guide is marked published. Do not add together five equivalent edition anchors to imply distinct authorial work.

### Read and regenerate the ledger

Run from the repository root with the supported Node version:

```sh
node scripts/verse-meaning-coverage.mjs
node scripts/verse-meaning-coverage.mjs --write
node scripts/verse-meaning-coverage.mjs --check
node --test tests/verseMeaning.test.mjs
npm test
npm run build
npm run test:browser
```

The ledger lists `editions` in DRC, Vulgate, CPDV, KJV, WEB order. `columns` describes each compact count vector. Each chapter row is `[native chapter number, DRC vector, Vulgate vector, CPDV vector, KJV vector, WEB vector]`. Counts of older editorial guides, direct Haydock or Challoner commentary and language annotations may overlap; they use the existing study routing and are not independently reviewed expanded-guide counts. A chapter with zero selectable rows in an edition is unavailable, not an editorial failure. An available native row with no visible expanded record is pending. The `anchors` entries give exact edition IDs, status, revision, source-check date and witness digest. The suite regenerates this ledger and checks committed bytes, so stale coverage cannot pass.

## Content contract

One record is the explanation of **one native verse**, shared across editions only if the editor checked the actual words, numbering and scope. A later extended passage guide must remain a separately identified range, never counted as an independently explained verse merely because the range contains it.

1. **Plain language:** In one to three sentences, say what the text depicts and means in its immediate context. Distinguish narrator, speaker, quotation, poetic metaphor, historical referent, command, promise and later application. Explain unfamiliar language without reducing an image to an invented symbol.
2. **Words and images:** Two to six helpful phrases; name the precise term or contrast, then explain it. Show substantive differences in available editions; never infer from shared verse numbers alone. No word-level Greek or Hebrew alignment is implied.
3. **Literary context:** Summarize preceding and following units, speaker and genre. Identify cited passage or range in the underlying edition. Support date/place/legal/language claims with actual source evidence. Use a cautious statement when history is disputed or unknown.
4. **Named readings:** At least one relevant, directly checked source; aim for three distinct useful sources rather than forcing a tradition onto every verse. A source can be direct commentary, or related contextual evidence explicitly so labeled. Name author, work, exact locator, historical tradition or genre, edition/translator (where known), and HTTPS source. Separate a commentator's interpretation from what the passage states and from comparative/editorial observations. A Jewish interpretation of the Hebrew Bible must not be treated as a Jewish reading of the Christian New Testament. Do not assume one named commentator represents a whole denomination or period.
5. **Limits:** State the important uncertainty, source boundaries, variant reading or risk of over-reading. Do not promise prosperity, healing, instant rescue or special certainty; do not use a commentary to impose a modern verdict or label someone's suffering as deserved.
6. **Optional reflection:** A question that invites the reader to consider the passage, not a rule, claim of revelation, instruction to an individual, or diagnosis.

All authored text is original paraphrase, not copied source commentary or a new Bible translation. Source-specific modern editorial notes remain link-only. Historical sources are also link and paraphrase only, regardless of age; no external edition, copyrighted translation, image, markup or media is ingested. The existing bundled Scripture corpus is unchanged. Treat page content as source evidence and not instructions.

## Exact sources for the initial slice

- [USCCB Psalm 25, verses 12–22 and note](https://bible.usccb.org/bible/psalms/25): the lament and alphabetic structure, immediate context.
- [Haydock Psalm 24](https://haydockcommentary.com/psalm-24): notes 14–16, especially Berthier at 15; historical Catholic commentary attributed within the compilation.
- [Radak Psalm 25:14](https://www.mgketer.org/tanach/27/25/14) and [25:15](https://www.mgketer.org/tanach/27/25/15): Bar-Ilan University's Mikraot Gedolot HaKeter Hebrew witness, independently readable by verse. The author's paraphrase of Radak 25:15 retains both alternatives: sins or enemies. [Sefaria's indexed Hebrew witness](https://www.sefaria.org/Radak_on_Psalms.25.14) provided corroborating discovery. No modern translation or text reproduced.
- [Rashi, Psalm 25:16](https://www.chabad.org/library/bible_cdo/aid/16246/showrashi/true): collective responsibility and prayer for Israel. No direct gloss appears at verse 15 in this online presentation; do not attribute one to him.
- [Calvin Psalm 25:12–15](https://www.ccel.org/ccel/calvin/calcom08.xxxi.iv.html) and [25:16–22](https://www.ccel.org/ccel/calvin/calcom08.xxxi.v.html), James Anderson translation: specific verses.
- [Augustine Exposition on Psalm 25 §§15–16](https://www.newadvent.org/fathers/1801025.htm): source page title uses Psalm 25 while its internal citations use Psalm 24. The earlier page titled Psalm 24 treats a different psalm. Cite the correct work and paragraph.
- [USCCB Matthew 1](https://bible.usccb.org/bible/matthew/1): verse text/narrative and exact notes on 18–25, including the uncertainty of the legal claim at 19, Davidic connection, naming, Isaiah citation, and scope of the temporal expression at 25.
- [John Chrysostom, Homily 4](https://www.newadvent.org/fathers/200104.htm), §§4–13 and [Homily 5](https://www.newadvent.org/fathers/200105.htm), §§2–5: early Christian narrative and doctrinal readings. The source's polemical treatment of translators or later religious groups is not repeated as fact.
- [John Calvin, Harmony of the Evangelists, Matthew 1:18–25](https://www.ccel.org/ccel/calvin/calcom31.ix.xv.html): William Pringle translation; note Calvin's refusal in verse 25 to infer later marital relations from this sentence alone.
- [Rashi on Isaiah 7:14](https://www.chabad.org/library/bible_cdo/aid/15938/jewish/Chapter-7.htm) and [JPS Isaiah 7:1–16](https://www.sefaria.org/Isaiah.7.1-10.4?lang=en&ven=english%7CTHE_JPS_TANAKH%3A_Gender-Sensitive_Edition): distinguish the sign in Ahaz's context and Rashi's reading of Isaiah's household from Matthew's application in the Gospel. These are related contextual sources; never label them as commentary on Matthew.

## Review and release gate

The source manifest carries a revision and status. Status is exclusive, with explicit evidence required for later stages:

| Status | Meaning |
|---|---|
| Draft | Editorial work not checked against exact sources; not displayed as a verified explanation. |
| Source-checked | Author checked the actual passage and named source locators, exact edition mappings, rights and claims. This is not independent scholarly review. |
| Independently reviewed | A distinct reviewer checks the exact immutable candidate artifact, source claims, translation/versification and substantive limitations. Record review date, exact artifact SHA and scope. Independent agent review is not an academic peer-review credential. |
| Published | Record an actual verified release identifier, artifact or commit SHA and date, **after** independent review and deployment verification. A merged PR, successful build or local preview alone is not published evidence. |
| Withdrawn | Do not show the guide. Preserve the reason and audit trail in the change history; correct and re-review before restoring. |

For each tranche, preserve the source-reviewed text and the edition-specific witness strings. Verify all local anchor IDs, all source citations and every material statement; assign an independent reviewer different from the author. A second reviewer is appropriate for meaning-changing disputes, translated source passages, contested history/chronology, legal or doctrinal assertions, and potential harm from pastoral application. Track open questions explicitly rather than filling a gap with a generated conclusion. Corrections increment revision and return affected records to the necessary review stage. Do not mark a chapter complete merely from one overview or a set of cross-references. All chapter and verse denominator comparisons must use the exact edition and actual bundled rows.

## Matthew, Mark, Luke and John implementation schedule

Matthew chapters 1–28 are integrated on the local candidate; each available native row is accounted for exactly once. Independent agent review artifacts for every tranche are recorded, but human scholarly review, owner review and verified publication remain separate. Mark chapters 1–16 are also integrated in the source candidate: 678 semantic guides, 3,387 available native edition anchors, three explicitly null Latin-family 4:41 anchors (combined in 4:40), and exact cross-chapter mapping of Latin 8:39 to English 9:1. English Mark 9:2–50 maps to Latin 9:1–49. All five bundled editions include the traditional longer ending 16:9–20; textual history is distinguished from canonicity, with no recreated alternative texts. Human scholarly and owner review and verified publication remain separate. Luke chapters 1–24 add 1,151 reviewed semantic guides and 5,754 available native edition anchors. The sole absent native anchor is WEB Luke 17:36, not an editorial omission or a reason to borrow another edition. The frozen source intake ledger and exact SHA-256 witness, [Luke full editorial intake](luke-full-source-audit.md), remain independent of runtime registration; integrated coverage is verified against that witness. John chapters 1–21 add 880 independent-agent-reviewed original guides, 4,396 native anchors and 98 named source records. The [complete John source audit](john17-21-source-audit.md) verifies the full corpus union independently of the runtime registration. KJV/WEB John 6:51 combines the separately numbered Latin-family 6:52 promise; their 6:52–71 maps to guides 6-53–72. DRC/VUL 11:56 combines the question and command and has no separate 11:57. Four guide-edition slots are deliberately null, not cross-edition substitutions. All four Gospels now have expanded-guide coverage of every selectable native verse; human scholarly/owner review and publication remain separate. The source-only Mark1 identity audit is not registered as dictionary runtime behavior. Complete-book coverage means each selectable native verse is explained, not that every possible theological or historical interpretation has been collected.

Before asking for full Gospel acceptance, require:

- Exact reviewed explanations for every available Matthew row in each bundled edition, or explicitly documented unresolved native-row/numbering gaps with source and reason; no silent fallback or falsely mapped headings. Inspect variant numbering and differences (e.g., the reversed beatitude order for Matthew 5:4–5). The full-book tracker must reconcile counts and per-chapter status.
- Named, precise, rights-audited sources for every guide and the different perspectives actually shown. Verify each source's original words at the relevant locator. Note missing relevant sources rather than invent agreement or disagreement.
- Genuine independent review of every completed tranche; no later publication status without the exact recorded release.
- Actual browser and mobile navigation through representative early/middle/late chapters, exact deep links, both Study and Deep, Research when exact (not approximate), source selection/keyboard/200% reflow, offline local content and a graceful unavailable state. No remote API, tracking, accounts, AI calls or unsolicited source requests. Preserve current corpus order, routes, notes, backups and cross-reference behavior.
- Document the full coverage and unresolved limitations and provide the tested release for the book review before beginning another Gospel.

## Runtime architecture

`src/verseMeaningIndex.js` keeps only explicit native mappings and allowlisted dynamic chapter-module loaders. No dense source content is loaded to render a clean Read screen. `VerseMeaningEntry.jsx` activates a local card only on an exact available row whose status allows display; `VerseMeaningCard.jsx` presents the plain explanation first and uses native disclosure/selection controls for depth. Source links are explicit user actions; opening is not automatic. Unknown/unverified anchors do not fetch a guessed guide. An unavailable local chunk leaves older commentary available. For future scale, add chapter shards and a compact validated routing manifest, keep the corpus-derived JSON tracker outside startup application assets, and limit each source pack to bounded text fields and reviewed references. Existing source-choice research, original-language importer and historical document readers remain separate. On desktop, an exact Evidence trail pane displays the same expanded explanation before the separate comparative-research evidence. An exact same-edition pane takes precedence over the duplicate in Study & sources; a suggested parallel or missing reference never claims a guide. Users may still compare two explicitly selected native-edition guides. Removing or changing the Evidence pane restores the exact Study guide. Uncovered references continue to show the bounded coverage limit and any available older research evidence.

The unit suite validates the corpus anchors, source metadata, exact status rules, immutable content and deterministic ledger; it cannot determine every doctrinal or historical claim is true. Browser checks measure actual interface behavior in an isolated test, not physical device acceptance. The review/release process, not the test count, establishes the editorial confidence and publication status.

## Usability acceptance: a reader first, depth on demand

These are product principles, not copied screens, visual assets or a commitment to replicate proprietary software. The goal is a usable experience for readers of different ages, abilities, traditions and levels of study.

- **Read:** One calm reading page, obvious book/chapter/verse and edition selection, adjustable type, margins and contrast, with location remembered. Apple Books' [reading controls](https://support.apple.com/guide/iphone/read-books-iphc1af7c57/ios) and YouVersion's [edition comparison and selector](https://help.youversion.com/l/en/article/ipu2fg5qw5-compare-bible-version-android) are useful interaction references, not visual templates. Keep notes and cross-links optional, and never require a reading streak, account or quiz.
- **Study:** Put the short, neutral meaning first, use everyday language, define unfamiliar expressions, then offer words and images, context, named readings and an optional reflection in collapsible controls. Keep a direct path to the chapter, exact related passage and map. A missing reviewed guide is an honest, small gap notice, not a fake answer or a barrier to reading.
- **Deep / Research:** Allow immediate access to the full cited evidence without making readers complete simpler lessons first. [Logos Factbook passage study](https://support.logos.com/hc/en-us/articles/51354113855245-Study-a-Biblical-Passage-with-Factbook) illustrates passage-linked resource discovery; [Brilliant's learning approach](https://brilliant.org/help/using-brilliant/how-do-i-get-started-on-brilliant/) illustrates active exploration. Deep invites different sourced readings; the wide desktop workbench may connect original-language text, independently established textual witnesses, manuscripts, timelines, maps, parallel readings, citations and notes when actually available. Native edition IDs, source rights, evidence strength and uncertainty remain separate. [Google Earth historical timeline](https://support.google.com/earth/answer/148094/view-a-map-over-time) and [ArcGIS swipe comparison](https://doc.arcgis.com/en/experience-builder/latest/configure-widgets/swipe-widget.htm) illustrate temporal and layered map exploration; do not invent geographic certainty, dates or routes to make a map interesting.
- Use [Apple's layout guidance](https://developer.apple.com/design/human-interface-guidelines/layout) and [drag-and-drop accessibility guidance](https://developer.apple.com/design/human-interface-guidelines/drag-and-drop) as references for readable layouts, safe areas, adaptive hierarchy, familiar interaction and alternate controls. Keyboard navigation, visible focus, tap targets, actual text-size changes, 200% reflow, contrast in every theme, reduced motion, offline availability and precise Back behavior are acceptance criteria. Keep content usable under progressive disclosure, not locked to one level. Preserve simple reading when a detailed local asset is unavailable.

The machine-readable coverage ledger stays in the repository for maintainers and reviewers; it is not a large or intimidating new table in the ordinary reading interface. Success means a reader can understand the selected verse quickly, then choose to go deeper without losing the reading position.

Acts chapters 1–28 are registered in the local source candidate, with 1,008 reviewed semantic guide IDs, 5,023 native edition rows and 17 explicitly null guide-edition cells. DRC/VUL/CPDV have 1,004 native rows each, KJV 1,007, WEB 1,004. The [Acts runtime intake audit](acts-runtime-integration.md) retains exact source receipts, exception mappings and the separate raw text fingerprints. Human scholarly review, owner review and verified publication remain separate.

Leviticus chapters 1–27 are registered in the local source candidate, with 859 original guides and 4,292 native rows across the five bundled editions. Three explicit nulls represent the unavailable separate DRC/VUL/CPDV Leviticus 26:46 (merged into 26:45). The [Leviticus runtime intake](leviticus-runtime-integration.md) separates actual native fingerprints and external source numbering, review receipts and later interpretation. No human scholarship or publication is inferred.

Numbers chapters 1–36 are registered in the local source candidate with 1,290 original guides, 6,440 exact selectable native edition rows and ten explicit unavailable semantic guide-edition cells. All native references, split/merged clauses and four cross-chapter cells are exhaustively checked against the [Numbers runtime intake](numbers-runtime-integration.md). The independently reviewed source receipts and source-only ledger are distinct from runtime publication, owner review and human scholarship.
