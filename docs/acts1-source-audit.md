# Acts 1 — reconstructed source-only candidate

The previous scratch work was lost; this chapter is newly authored and checked against source commit 6b7055c. It is not a claim to recover old bytes. All 26 original records and 130 native edition anchors are checked independently for actual nonempty corpus rows. No production registration. No independent review or publication claim.

Primary and interpretive source check:
- [WEB Acts 1](https://ebible.org/engwebp/ACT01.htm) and [NABRE Acts 1](https://bible.usccb.org/bible/acts/1), notably editorial notes 1:8, 1:18, 1:26, are distinct from the bundled texts.
- [Chrysostom Homily 1](https://www.newadvent.org/fathers/210101.htm), [Homily 2](https://www.newadvent.org/fathers/210102.htm), [Homily 3](https://www.newadvent.org/fathers/210103.htm) and [Calvin 1:6–8](https://ccel.org/ccel/calvin/calcom36.viii.iii.html). Historical polemics against Jewish people or Catholic Christians are explicitly not adopted; no copied translation or modern prose.
- [Mishnah Eruvin 5:4](https://www.sefaria.org/Mishnah_Eruvin.5.4) concerns measurement of the Sabbath boundary. Later rabbinic context, not proof of exact practice or calendar in Acts.
- [WEB Matthew 27](https://ebible.org/engwebp/MAT27.htm) and Acts 1:18–19 describe distinct Judas narratives. No harmonized mechanism asserted.
- [WEB Psalm 69:25](https://ebible.org/engwebp/PSA069.htm), [WEB Psalm 109:8](https://ebible.org/engwebp/PSA109.htm); local DRC/VUL/CPDV 68:26/108:8; local KJV/WEB 69:25/109:8; NABRE Psalm 69:26. Verified actual corpus slots, not guessed by matching numbers.
- Native Acts 1:3 CPDV places elucidations with teaching; KJV infallible proofs, others proof/argument wording. 1:4 DRC/VUL/CPDV dining vs KJV/WEB assembly. 1:13 other Judas associated with James; no forced roster equivalence. 1:23 Joseph/Barsabbas/Justus not Barnabas.
- No archaeological building, exact route, modern prophecy timetable, or medical claim. All commentary is original paraphrase with link-only provenance; source and tradition are identified when relevant.

Reproduce the book-wide availability inventory and chapter intake:

    node docs/acts-native-inventory.mjs > /tmp/acts-inventory.json
    cmp docs/acts-native-inventory.json /tmp/acts-inventory.json
    node --test tests/acts1-source-intake.test.mjs

Later chapter missing slots in the inventory are native availability evidence only. Semantic alignment requires separate manual reading of surrounding rows and explicit null or alternative mappings.
