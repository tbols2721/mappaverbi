# Mark 1: source-only editorial candidate

Base: 437c19fe7828a5af01711ba4ec7f6408c0673ad7.
Status: source-checked draft; independent review, integration, publication and human scholarly review are not claimed.

## Evidence

- [WEB Mark 1](https://ebible.org/engwebp/MRK01.htm), full chapter directly checked; local DRC, VUL, CPDV, KJV and WEB checked independently, not inferred from modern NABRE row numbers. Forty-five actual chapter slots x five editions = 225 available native anchors.
- [USCCB Mark 1 and notes](https://bible.usccb.org/bible/mark/1), indexed excerpts on opening and combined citations checked; full page was intermittently inaccessible. No editorial claims beyond the verified excerpts.
- [Catena Aurea on Mark](https://www.jonhaines.com/thomas/english/CAMark.htm), 1842 Newman English edition, printed pages beginning 5, full direct chapter source checked; named interpreter and verse block given with each reading. These are reception, not eyewitness testimony. Historical polemics, speculative biographies and illness-blaming interpretations are not adopted.
- [Calvin, Harmony on Mark 1:21–28](https://ccel.org/ccel/calvin/calcom31/calcom31.ix.xxxviii.html), direct commentary checked.
- [Josephus, Antiquities 18.5.2 §§116–119](https://penelope.uchicago.edu/Josephus/ant-18.html), historical account of John's exhortation and Antipas's political concern. Neither the Gospel's baptism of Jesus nor its speeches are independently attested there.
- [Isaiah 40:1–5](https://bible.usccb.org/bible/isaiah/40) and [Leviticus 14:2–32](https://bible.usccb.org/bible/leviticus/14) directly checked as earlier Jewish Scripture and Torah, not commentary on Mark. Rashi's Isaiah 40:3 source page loaded without substantive text so no Rashi attribution is made.
- All prose original editorial paraphrase; citations link only. No modern source prose, recordings, photos or outside corpus added.

## Native textual distinctions

1:1 all bundled include Son of God, modern note identifies some witnesses omitting it. 1:2 Isaiah in DRC/VUL/CPDV, prophets in KJV/WEB; composite citation (Ex 23:20, Mal 3:1, Isa 40:3). 1:4 DRC penance, other English repentance; 1:10 first three add remaining; 1:12 CPDV prompted; 1:13 first three add nights; 1:14 arrest/handed over; 1:16 WEB names Simon twice and lake name treated separately from region; 1:21 first three plural Sabbath form; 1:24 KJV request to be left alone, WEB exclamation and Nazarene; 1:26 various movement descriptions; 1:32–34 all brought vs many healed, no invented causal claim; 1:41 all retain compassionate description, WEB has no direct named Jesus there; 1:44 first three high priest vs priest; 1:45 KJV and WEB explicitly name Jesus, first three use less explicit pronouns.

All five same-number rows available. Same number does not imply identical text. No later chapter mapping assumed.

## Identity candidate

The 17 existing dictionary IDs are manually disambiguated. Profile fixture lists original content, named biblical context, historical citation where applicable and limits. Sixteen have named spans; unnamed Simon's mother-in-law is context-only. Each occurrence is a manually selected verse, edition, identity and exact native spelling, with every matching span checked against expected multiplicity, UTF-16 start/end and native SHA256. Full actual literal name chosen; VUL inhabitant designation for Jerusalem and VUL/WEB Nazarene demonym omitted rather than suggesting a second place mention. Isaiah not present as a name in KJV/WEB 1:2; Jesus absent as a literal name in WEB 1:41. Simon repeated in WEB1:16; lake identifier includes full name and never overlaps regional Galilee. Mark 1:41 explicit Jesus is locally confirmed even where raw STEP reference list omits it.

Dictionary fixture is an audit proposal only, not registered in production. No raw STEP source-ref verification claim for added literal occurrences; integrator must preserve source-specific provenance as manual native text review rather than claiming a raw STEP anchor. Exact profiles and spans do not cover unnamed roles, supernatural entities, titles or every contextual occurrence; no global substitute or inferred match.

Reproduce (Node 22):

    node docs/mark1-identity-audit.mjs > /tmp/mark1-identity-audit-check.json
    cmp docs/mark1-identity-audit.json /tmp/mark1-identity-audit-check.json

The corpus loader uses bundled local edition files. No network at runtime. Source manifest candidate is separate from the application's routing manifest and does not change released content.
