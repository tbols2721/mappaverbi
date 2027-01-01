# Passage perspectives: source-checked pilot

This pilot is deliberately small. It now contains eleven clusters around 26 focus
ranges, not a full-Bible commentary. It has a source check and corpus
validation, **not an independent theological or historical editorial sign-off**.
Do not use the presence of a card to mean that all relevant views were
reviewed. Do not use the absence of a card to imply that there is no
interpretation.

## Five layers

| Layer | What it contains | What it does not claim |
| --- | --- | --- |
| Text | Observations about the words and narrative of exact bundled passages | The one correct interpretation |
| Context | Named dated records and explicit limits on what they establish | Later texts as first-century eyewitness reports |
| Connections | Explicit scriptural references, Gospel parallels, shared concepts, or explicitly Christian canonical connections | Inferred equivalences or unnamed traditions |
| Perspectives | A short original summary of a named author, confession, catechism or rabbinic text, with source scope, locator, date, authority and limits | A universal Jewish, Orthodox, Protestant or Catholic opinion beyond the cited source |
| Law | Torah statements, identified later rabbinic legal discussions, or explicitly labelled narrative context | Modern legal advice, a verdict in a historical case, or Roman-law reconstruction |

Roman legal context belongs beside the last layer in its own source-led
records. Do not substitute Justinian or Gaius for a direct first-century
legal record. No Roman law was independently added here; the Roman
material and legal-context tracks remain separate.

## Pilot provenance and scope

The source catalogue in `src/passagePerspectives.js` gives the precise
locator, author or institution, date of original text, source genre,
authority, checked date and direct link for each record. The initial five groups are independent. See the [comparative supplement](comparative-perspectives-supplement.md) for the six additional clusters, their source locators and validation limits.

- **Sabbath:** Exodus 20:8–11, Deuteronomy 5:12–15, Mark 2:23–28.
  Torah work and grain provisions are distinguished from later Mishnah
  Shabbat 7:2 and Babylonian Talmud Yoma 85b. The latter concerns preserving
  life; do not equate it with ordinary hunger. Chrysostom interprets the
  Matthew parallel and mentions Mark’s priest-name difference; his proposed harmonization remains unverified and his polemic is not a neutral description of Judaism. Catholic CCC 2168–2173 and 2174–2185, OCA Sabbath answer,
  Lutheran Augsburg Confession XXVIII and Presbyterian Westminster
  Confession 21.7–8 are named Christian treatments. The two confessions
  differ on the binding weekly Sabbath principle. The example avoids
  treating Judaism as opposed to compassion.
- **Bronze serpent:** Numbers 21:4–9 and John 3:14–15. Mishnah Rosh Hashanah
  3:8 addresses the Hebrew Bible sign on its own terms; Chrysostom's
  Homily 27 on John and Calvin's John commentary interpret the explicit
  Christian comparison differently: Chrysostom stresses Christ's sinless
  death; Calvin rejects a direct-cross reading of the phrase in John 3:14
  and emphasizes public Gospel proclamation, while affirming Christ's
  saving death in the commentary on verse 16. CCC 128–130 gives the general Catholic
  typological method, not a direct comment about the serpent. A modern
  Orthodox exposition remains a gap.
- **Image of God:** Genesis 1:26–27. Maimonides, Guide I.1, Catholic CCC
  355–357, OCA *Man* and Calvin on Genesis name intellectual, philosophical
  and theological perspectives. No biological or modern criminal-law
  conclusion follows from these.
- **Images and worship:** Exodus 20:4–5 and Deuteronomy 4:15–19.
  Maimonides' medieval code (Foreign Worship 3:10, citing Hebrew Exodus 20:20, bundled 20:23) is distinct from
  Catholic CCC 2129–2132 and OCA *Incarnation*, which discuss icon
  veneration in relation to Nicaea II (787); Westminster Larger Catechism
  Q109 is a different confessional position. The Torah sanctuary
  cherubim are a textual comparison, not the editorial resolution of
  that dispute.
- **Passover:** Exodus 12:1–14 and 1 Corinthians 5:6–8. Mishnah Pesachim
  10:5 (Rabban Gamliel) addresses Jewish observance and continuing
  remembrance. CCC 1334, 1339–1340, OCA *Passover* and Calvin on 1 Corinthians
  connect Passover with Christ in named Christian interpretations. Luke
  22 is a separate Gospel connection. No modern seder is retrojected into
  the first century, no Gospel chronology harmonization is asserted.

## Rights, dates and corrections

Only original short summaries and bibliographic metadata are committed.
The cited Sefaria edition, OCA and Vatican text, and modern host notes are
not redistributed. Historical translations at Project Gutenberg, the
patristic NPNF text hosted by New Advent and Calvin's historical
translations at CCEL are likewise only linked. No source text,
illustrations, PDFs, automated scraping or remote data requests are
required to read the pilot. A source's availability online is not a
redistribution license.

The Mishnah was compiled around 200 CE and the Babylonian Talmud in late
antiquity; material may have earlier oral histories. Maimonides wrote
centuries later. A date on the host website does not date the original
work. Modern OCA pages without individual publication dates are
identified as such. The later confessions and catechisms describe their
own communities' teaching, not events in first-century Palestine.

## Integration contract

`perspectiveSources` is an immutable ID-keyed catalogue. Each card in
`passagePerspectiveCards` contains stable `id`, `title`, `focus` range
IDs, `references`, the five layers, `comparisons`, `gaps` and review
status. A perspective identifies one source, the precise relevant range
IDs, its interpretive scope, summary and limits. Source names,
traditions, dates and authority must accompany the summaries. Compare
sources by topic, not a guessed denominational hierarchy. Do not force
a Jewish interpretation of Christian Scripture; show Jewish
interpretation of the relevant Hebrew Bible passage.

`perspectiveCard(id)` returns a known card or undefined.
`perspectivesForVerse(db,verseId,edition)` returns status and only exact
focus cards. Each reference carries a selected-edition mapping or null.
`resolvePerspectiveReference` requires all rows to exist and an identity
round trip for the selected edition; no silent fallback, changed range
or inferred split/offset mapping. Status is one of
`source-checked-pilot`, `not-reviewed`, `unavailable`, or
`unverified-edition-mapping`.

Keep the default reading surface clear. Show the comparison when the
reader selects an exact reviewed verse and chooses Perspectives, or via
a named source in a Research pane. Text and law should be visually
separate from doctrinal interpretations. Source external links must open
only on a deliberate click. Preserve reading, selected edition, scroll,
Back, pinned Research panes and offline mode. UI, storage, routes and
app packages are unchanged in this patch. Before broader publication,
independent editorial review should compare each claim with its primary
text and assess omitted contextual/denominational sources.

Run `node --test tests/passagePerspectives.test.mjs` for source integrity,
coverage, all five bundled editions, unrelated verses, invalid inputs
and simulated mapping drift. The tests establish exact software
behavior, not scholarly consensus or theological truth.
