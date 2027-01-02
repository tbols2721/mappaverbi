# Acts: source intake and exact guide registration

All 28 chapters are represented by original, independently agent-reviewed editorial guides. This is not a claim of human scholarship, owner approval, or exhaustive theological interpretation. The source intake is frozen at c7da8bfd8cbe8ba4c3784b53feae306eaee21fed (tree 7f0645a817b2721c1294bd84c8f366c372eae885); chapter source audits, native anchors, original text and focused tests retain their exact reviewed bytes. Each source is a cited link and original summary; no modern translation or commentary is reproduced. Historical sources, Jewish legal tradition, Christian reception and the biblical narrative remain distinct.

The independently checked runtime witness [acts-runtime-witness.json](acts-runtime-witness.json) records the raw native text fingerprint of every mapped cell before registration. The [native corpus inventory](acts-native-inventory.json) and 28 source-specific anchor manifests are independent evidence. Actual runtime tests compare every explicit mapping, raw witness hash and displayed verse, including two *pre-existing* DRC display typo corrections at Acts 2:21 and 2:29. No Scripture source or correction behavior changed. Counts are 1,008 guides, 5,023 native rows and 17 explicitly unavailable semantic cells. By edition DRC/VUL/CPDV 1,004 each, KJV 1,007 and WEB 1,004. The sum of native rows is not a count of unique universal verse numbers.

- Acts 7:56 in KJV/WEB is combined in Latin-family 7:55; subsequent Latin native 7:56–59 correspond to guides 7:57–60.
- Acts 8:8 DRC/CPDV is a distinct healing sentence, while VUL/KJV/WEB 8:8 describes joy. The latter editions combine healing within native 8:7. DRC/CPDV joy is included in 8:9. Nulls do not stand for a selectable missing native row.
- Acts 14:7 in KJV/WEB is merged in Latin-family 14:6; subsequent Latin 14:7–27 correspond to guides 14:8–28.
- Acts 19:41 exists separately only in KJV/WEB; WEB Acts 8:37, 15:34 and 24:7 are unavailable. The other editions retain their exact native rows.
- Source metadata is link-only and includes edition, attribution and explicit interpretive limits. No auto-fetch, external provider, key, additional permission or account.
- The existing Study and Research Evidence views use the exact selected edition/reference. Approximate Research parallel suggestions are not evidence anchors; no extra controls or changes to Read, Book, Tanakh or journal storage.

Independent agent source review receipts (with later corrective postimages explicitly included):

| Chapters | Exact source review/corrective artifact |
| --- | --- |
| 1 | 8e28e42686531ad242e71db5cc2d7e3f7014e890; corrected Mishnah dating 307ae6bec0506a8b2e1bb355391a9f59e6231966 |
| 2–3 | 8e28e42686531ad242e71db5cc2d7e3f7014e890 |
| 4–12 | 1ba18456b4904c7956ba2d00cdc51c771368acb4 |
| 13 | a974bcbf0a87526cad5dc90769e06b615199ad4d |
| 14–17 | 0c8979daa50cdc2066d2fc57feac2dcc5b588d62; metadata 14/17 b7082cec8b4a5a324cbedf0e151e34d8687cfc47 |
| 18–21 | 293ae8109e0f6316c839fa7ac4f7cae813dd3ca4; metadata 18/19 b7082cec8b4a5a324cbedf0e151e34d8687cfc47 |
| 22–28 | c7da8bfd8cbe8ba4c3784b53feae306eaee21fed |

The recorded consolidated review date is the readback of these independent source receipts, not the original timing of every individual review or a publication date. Publication fields remain null. The coverage ledger includes old Psalm and Gospel records unchanged, legacy commentary counts separately and exclusivity of review status. The existing runtime loads chapter modules lazily when Study or Evidence is requested; the service worker verifies and precaches the bundled offline build. Runtime tests check actual touch/keyboard, edition restrictions, offline access, responsive 200% text and Research exact-versus-approximate evidence. Hosted native and signed release gates remain required; physical accessibility is not certified by browser or simulator checks.

To verify locally: `node --test tests/acts*-source-intake.test.mjs tests/acts-runtime-integration.test.mjs tests/verseMeaning.test.mjs`, `node scripts/verse-meaning-coverage.mjs --check`, `npm run build`, and `npm run test:browser` using a disposable browser profile. The Android acceptance fixture extends the real offline passage picker and native Back sequence, leaving prior Book and Tanakh anchors intact. No release may result from this source candidate alone.

## Local performance evidence before release metadata

Exact development-mode source builds 533298a2 (baseline) and 7958e13 (Acts runtime and final browser fixture, before the 1053 release notes) were compared on the same Linux Chrome installation, five alternating cold and warm runs per 393x852 and 1440x920 viewport. Cold Read p50: 206.00→206.25 ms mobile and 206.90→208.29 ms desktop. Warm Read p50: 214.93→221.80 and 223.64→221.32 ms. First Acts guide p50: 63.87 and 55.68 ms, with no Acts chapter requests on fresh Read (service workers blocked in startup timing runs). Initial JavaScript increases 5,804 raw bytes / 1,664 gzip bytes. Verified offline build files increase 237→265, 27,255,344→28,021,701 raw bytes (+2.81%). Same-origin actual worker transition retains the marked 239-entry prior cache and activates the 267-entry new cache; the old tab can load its previously unopened John guide offline while a new tab accesses Acts and reloads offline. No external requests.

These are small-sample local desktop-browser measurements, not a physical phone or a statistically significant benchmark. Uncontrolled cold desktop JS heap median snapshot rises 52.8→65.7 MB (~24.4%), with overlapping maxima 65.3/65.7 MB and approximately flat warm snapshots (120.4→120.8 MB); this is not controlled retained heap or proof of a leak. Before a larger subsequent integration, measure controlled retained and peak heap and establish realistic memory budgets on comparable environments. Actual Android/iPhone hosted and signed release gates remain required.
