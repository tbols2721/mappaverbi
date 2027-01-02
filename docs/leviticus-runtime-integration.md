# Leviticus: exact native source intake and guide registration

All 27 chapters have original editorial explanations independently checked by agents for source fidelity, exact native text and named interpretations where available. Not a claim of human scholarship, owner approval, theological consensus, or a universal semantic verse alignment. The authoritative source inventory is [leviticus-native-inventory.json](leviticus-native-inventory.json); [Leviticus source audit](leviticus-source-audit.md) retains exact primary source citations, edition distinctions and interpretation limits. The chapter modules and intake tests preserve the independently reviewed source postimages; release status remains separate.

- 859 guide IDs, 4,292 selectable native rows: DRC/VUL/CPDV 858 each, KJV/WEB 859 each. Every guide maps the actual stored native row; actual wording and verse boundaries differ. The additional three nulls at Leviticus 26:46 reflect the closing Sinai colophon already included in DRC/VUL/CPDV 26:45. No separate text is synthesized, no adjacent/cross-edition fallback.
- External NABRE/Hebrew-source chapter 5:20–26 corresponds to the bundled 6:1–7, and external chapter 6:1–23 to bundled 6:8–30. This distinction is explicit in the cited source locator, not inferred by matching numerals; the runtime keeps the selected native edition reference.
- Distinguish ancient sacrificial, purity and legal categories from modern medical, ritual or legal prescriptions. Named Jewish and Christian interpretations are separately cited where present. Leviticus includes historical restrictions and penalties; no endorsement of harm, slavery, discrimination, coercion or collective moral blame.
- The existing Study and Research Evidence panel displays the exact selected native reference, original summary, named sources/context and optional reflection. Approximate Research suggestions must be explicitly resolved to an exact edition reference. Ordinary Read, Book, Tanakh, notes, storage, original Scripture and existing guides remain unchanged.
- All referenced modern translations/commentary are link-only original paraphrases. No new audio, network provider, key, account, or permission. Local chapter data loads only when requested by the guide; verified offline build precaches its static files.

The runtime tests compare every explicit native reference with the independently reviewed raw witness fingerprints, all 27 shard IDs and exact source-review receipt, the previous Psalm/Gospel/Acts guide count and generated coverage ledger. Actual browser checks include unavailable native picker values, source selector/locators, 200% reflow, offline previously unopened guide and exact Research entry. Android acceptance extends the existing real passage picker and native Back flow and restores the prior Book/Tanakh anchor. Hosted native and signed release tests remain required; physical accessibility is not certified.

Independent review receipt checkpoints:

| Chapters | Reviewed source artifact |
| --- | --- |
| 1–10 | 49047a1093cc8916315eed709a85641b0b852070 |
| 11 | caa92f45c8a6ef7f00b798ccf18a44805b62adce |
| 12–16 | 94f4e769f207c8f7bf0d32829f0ff024ec3d0836 |
| 17–19 | 8e16c60f84b497711a75002bf7d569d6f6445ffc |
| 20–21 | 590782eade3a4b1bb70cc829002d6fa9a1cc1105 |
| 22 | 26f020f9d3aaaed7ab7f1ba2e3238256dc4cf863 |
| 23 | 26f020f9d3aaaed7ab7f1ba2e3238256dc4cf863; exact reflection refinement 1bb027c10e8656e924aa21673dbde770e544d82b |
| 24–27 | 8c0f56e73c29603ba3d83b2d51dd3e028f33a226 |

The runtime records consolidated independent source-receipt dates, not original individual review timing or publication dates. Source-only records have no publication marker. All old manifest entries remain unchanged; new review status does not certify human scholarly review.

Verification: run `node --test tests/leviticus-source-intake.test.mjs tests/leviticus-runtime-integration.test.mjs tests/verseMeaning.test.mjs`, `node scripts/verse-meaning-coverage.mjs --check`, `npm test`, build and actual full browser suite on an isolated profile. Local provisional source may be reparented only to the exact checked protected main; release history must be updated from actual published metadata, never inferred from a staged build.

## Local performance evidence before final release metadata

Provisional exact source 291be7795f7b38d64a5bc154b21a6c94d7c4c19d and Acts baseline 54bab25df0375b7db34b62c81cd16c0ba9267035 were built in the same development mode, using the same Chrome binary and controlled localhost server. The protected Acts source f39871c78c58ef594e3688318e15789c3c4887e8 has an identical tree to that baseline; final Leviticus integration differs from the tested provisional tree only in release notes and this documentation, not the runtime registry, chapter modules, data or interaction tests. Performance remains evidence for the exact provisional build, not a claimed repeated timing of the release build.

Predeclared startup and heap budgets passed in five alternating fresh and warm runs per build at 393x852 and 1440x920, plus 20 separate controlled-GC heap runs. Cold usable Read p50 209.20→207.58 ms mobile and 206.20→206.99 ms desktop; warm 219.40→216.50 and 225.84→221.67 ms. Existing Acts guide p50 87.47→87.87 and 114.28→86.02 ms; first Leviticus guide 63.75 and 63.14 ms. No Acts/Leviticus commentary chunk request from ordinary fresh Read. Initial JavaScript +5,476 raw / +1,276 gzip bytes. Verified precache files 265→292, raw offline bytes 28,023,183→28,491,988 (+468,805 bytes).

Controlled GC-retained Read median 50.77→51.12 MB mobile (+0.69%), 50.75→51.14 MB desktop (+0.78%); guide retained +0.57% both. Observed sampled peak medians remain within the predeclared larger-of-15%-or-20-MiB change budget. One mobile cold retained outlier 60.88 MB versus prior maximum 50.97 MB, and sampled peak maximum 79.65 versus 65.61 MB, remain within the predeclared respective 10 MiB and 20 MiB absolute budgets. Small-sample local browser data is not a statistically significant or physical-device benchmark; sampled peak is not an instantaneous guaranteed maximum. Controlled retained measurements distinguish actual retained data from uncontrolled GC timing.

The actual same-origin service-worker transition retained the prior marked 267-entry cache and activated the new 294-entry cache; an old tab opened its previously unopened Acts guide offline while the new tab opened and reloaded Leviticus offline. Browser results do not establish physical Android/iPhone performance. Native and signed release gates remain required.
