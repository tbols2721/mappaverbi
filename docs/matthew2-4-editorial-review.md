# Matthew 2–4: original editorial tranche

**Status:** Author source check complete; independent review and publication are pending. These three source shards are not a deployed feature. This is one tranche of the Matthew-first editorial project, not a claim of complete Matthew coverage or academic peer review.

## Coverage and exact local witnesses

The public MappaVerbi corpus at base `905ca8d09d9a930e85afb2dbddb8df5e0858a447` was inspected through its actual `loadCorpus()` reader. No source text, order, study state, or runtime was changed.

| Chapter | Original explanations | Existing exact edition-specific rows | Named source records |
|---|---:|---:|---:|
| 2 | 23 | 115 | 10 |
| 3 | 17 | 85 | 10 |
| 4 | 25 | 125 | 13 |
| Total | 65 | 325 | 33 |

All five editions contain every row (DRC, VUL, CPDV, KJV, WEB); no missing verse in these three chapters. The explicit anchor ledger is separate from the source shards. Do not infer semantic identity merely because IDs match. The record explains substantive wording/clause differences where they matter. Each verse has two to four named source readings: 28 records have two, 36 have three, and one has four (168 readings). A direct commentary is distinguished from an earlier-text or ancient historical source. The shared schema validator accepts all 65; every nested array/object is frozen, all source IDs are used and unique, source URLs are HTTPS, and all 325 anchor readings exist. No network calls or copyrighted modern commentary are bundled.

### Checked differences requiring explicit notes

- Matthew 2:14–15: DRC includes the stay-until-death clause in 2:14. VUL, CPDV, KJV, and WEB put that clause at the start of 2:15. Read the two together; both records explicitly identify the boundary.
- Matthew 2:1: CPDV Magi, DRC/KJV/WEB wise men; no count, names or royal title for the visitors. VUL uses Magi.
- Matthew 2:6: all bundled editions Micah 5:2, Hebrew numbering Micah 5:1. Matthew's not-least wording differs from the source's smallness wording; connect shepherd imagery with 2 Samuel 5:2. Never relabel the Hebrew link as 5:2.
- Matthew 2:11: Psalm 71:10,15 in DRC/VUL/CPDV versus Psalm 72:10,15 KJV/WEB; Isaiah 60:6 available. The three gifts do not establish a number of visitors or an exclusive allegory.
- Matthew 3:2, 4:17: DRC's penitential expression versus CPDV/KJV/WEB repent; no full later doctrine follows merely from the English choice.
- Matthew 3:3: the Hebrew Isaiah 40:3 syntax, as reflected in translations, may place the road preparation in the wilderness; Matthew presents the wilderness voice as John.
- Matthew 3:11: actual DRC/VUL/KJV include Spirit and fire, CPDV renders fire of the Holy Spirit, WEB main text omits explicit fire. The publisher's exact [WEB Matthew 3:11 variant note](https://ebible.org/engwebp/MAT03.htm) corroborates the omission (not missing local content). Do not silently insert the alternative.
- Matthew 3:15: DRC/CPDV justice versus KJV/WEB righteousness; identify lexical overlap without adjudicating every doctrinal implication.
- Matthew 4:6: exact protection quotation in Ps.90.11–12 DRC/VUL/CPDV and Ps.91.11–12 KJV/WEB. Same verse IDs on the wrong Psalm do not mean the same content.
- Matthew 4:10: WEB get behind me; DRC/VUL/CPDV/KJV dismissal wording. Exact [WEB Matthew 4:10 publisher note](https://ebible.org/engwebp/MAT04.htm) identifies the alternative. 4:18 WEB pronoun versus other editions' explicit name, ALSO documented by WEB publisher.
- Matthew 4:15–16: bundled Isaiah 9:1–2 across all five; Hebrew numbering Isaiah 8:23–9:1. The geography and older distress must not be replaced by the later Gospel's setting. No inferred route or historical boundary polygon.
- Matthew 4:22: DRC/VUL/CPDV nets; KJV/WEB ship/boat. No manuscript explanation assumed; Mark's additional detail about workers remains Mark's.
- Matthew 4:24: historic symptom/illness vocabulary differs in the editions (DRC/KJV older terms, CPDV mentally ill, WEB epileptics). No retrospective diagnosis, attribution of epilepsy/mental illness to demons, advice to stop treatment, or general healing promise.

## Source audit

The data records carry the actual author, work, historical perspective, accessible presentation/edition, locator, link and interpretive limitation. Link-only and original paraphrase for all sources. Direct notes were checked through source search excerpts and, when the source accessible, full page retrieval. Some USCCB and Sefaria pages in the search interface returned inaccessible or a dynamic shell on open; indexed excerpts from the actual page exposed the relevant commentary. An independent reviewer should recheck those precise locators using the linked source; do not misrepresent community source sheets as the original work. The USCCB's original English notes and actual cross-reference labels are distinguished.

- [USCCB Matthew 2](https://bible.usccb.org/bible/matthew/2), notes on 2:1–2, 4, 11, 13–23, 15, 18, 20, 22, 23. [Matthew 3](https://bible.usccb.org/bible/matthew/3), notes/cross-references 3:1–4, 7, 11, 13–17. [Matthew 4](https://bible.usccb.org/bible/matthew/4), notes 4:1–11, 2, 4, 5–7, 9, 12–17, 17–25. NABRE is modern copyrighted; wording is not copied.
- [Calvin, Harmony of the Evangelists vol. 1](https://www.ccel.org/ccel/calvin/calcom31.all.html), William Pringle translation. Actual direct sections 2:1–6, 7–12, 13–18, 19–23; 3:1–6, 7–10, 11–12, 13–17; 4:1–4, 5–11, 12,17, 13–16, 18–25. Significant differences: Calvin refuses to fix gift-by-gift allegories (2:11); Hosea's original reference is national Israel, and Jeremiah's original lament concerns earlier grief (2:15,18); Calvin favors a Nazirite typological association at 2:23 rather than a demonstrated single quotation; 4:22 explicitly distinguishes the special call from an instruction that everyone leave family/work. Calvin's proposed chronology or unverified historical claims are not endorsed.
- [Chrysostom Homily 6](https://www.newadvent.org/fathers/200106.htm), [7](https://www.newadvent.org/fathers/200107.htm), [8](https://www.newadvent.org/fathers/200108.htm), [9](https://www.newadvent.org/fathers/200109.htm), [10](https://www.newadvent.org/fathers/200110.htm), [11](https://www.newadvent.org/fathers/200111.htm), [12](https://www.newadvent.org/fathers/200112.htm), [13](https://www.newadvent.org/fathers/200113.htm), [14](https://www.newadvent.org/fathers/200114.htm), NPNF historical English edition. Distinguish early homiletic reception from historic testimony. The 2:11 gift interpretation differs from Calvin's. Harmful anti-Jewish rhetoric in both authors is explicitly excluded, not re-presented as fact or assigned to modern communities. Their attempts to harmonize Gospel chronologies are not established.
- [Josephus Antiquities 17](https://penelope.uchicago.edu/josephus/ant-17.html), 17.8 and 17.11.4: Herod's death and succession, Augustus's grant to Archelaus under title ethnarch, not independent infancy narrative. [Antiquities 18](https://penelope.uchicago.edu/josephus/ant-18.html), 18.5.2 (§§116–119): John's moral instruction, baptism, crowd influence and arrest/death account. [Jewish War 2](https://penelope.uchicago.edu/josephus/war-2.html), 2.8.14: distinct Pharisee and Sadducee beliefs. Whiston historical translation. Avoid treating one writer's presentation as a complete description of all groups.
- [Rashi Micah 5:1:1–3](https://www.sefaria.org/Rashi_on_Micah.5.1.3), Davidic Messiah clause 5:1:3 in Hebrew numbering (read 5:1:1–3); [Hosea 11:1](https://www.sefaria.org/Hosea.11.1?with=Rashi), Israel called toward Torah; [Jeremiah 31:15:2](https://www.sefaria.org/Rashi_on_Jeremiah.31.15.2?lang=bi&with=Navigation), Rachel's intercession in rabbinic tradition; [Isaiah 40:3:1](https://www.sefaria.org/Rashi_on_Isaiah.40.3.1), Jerusalem's returning exiles; [Deuteronomy 6:16:1](https://www.sefaria.org/Rashi_on_Deuteronomy.6.16.1), Massah and water episode; [Isaiah 8:23](https://www.sefaria.org/Rashi_on_Isaiah.8.23?lang=he), earlier Assyrian incursions. Rashi is medieval; this is Jewish interpretation of earlier Hebrew texts, not direct testimony of first-century events or commentary on Matthew.
- [Ibn Ezra Deuteronomy 8:3:6](https://www.sefaria.org/Ibn_Ezra_on_Deuteronomy.8.3.6), explanations of provision and food's nourishing power. [JPS Deuteronomy 6:13](https://www.sefaria.org/Deuteronomy.6.13?lang=en) and [Isaiah 9](https://www.sefaria.org/Isaiah.9?lang2=en), current JPS textual context, link only. No modern English translation excerpt copied.
- [Compendium of the Catholic Catechism](https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_en.html?plain=true), questions 105–108: explicit Catholic doctrinal reception of baptism, temptation, kingdom and signs.
- [Pliny Natural History 5.74](https://penelope.uchicago.edu/Thayer/L/Roman/Texts/Pliny_the_Elder/5%2A.html), Latin witness: region of Decapolis, lists differ. Roman-era geographic contextual evidence only, no precise map of the crowds.

## Acceptance

Independent review all 65 records at exact immutable revision, focusing on source precision, genuine named interpretations, sensitive history, illness and pastoral cautions, numbering/wording. Then integrate chapter shards and their explicit anchor entries into the manifest with the correct review state. The chapter data plus anchor ledger do not change the runtime, build or release. Do not publish until exact review, mapped edition tests and actual UI smoke/offline/citation behavior. No external source text, image, audio or third-party commentary is added to the corpus.

Independent-review precision corrections: Rashi Micah 5:1:3 locator, Jeremiah 31:15:2 Sefaria vs 31:14 Chabad Hebrew and native Ramah/on-high variation, USCCB 3:14–15 saving-plan reading, Ibn Ezra 8:3:6 exact locator. Coverage unchanged; independent agent review of the final source candidate 4fc529f13e4740c900aa956da499c0a1c52e5d0c was completed. Integrated ledger records that limited review separately from scholarly, owner or release acceptance. The link label is aligned to the discussed 5:1:1–3 range.
