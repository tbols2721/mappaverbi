# Numbers: full source-only editorial intake

Scope: 36 chapters, 1,290 semantic guide records, 6,440 distinct populated native edition anchors, 10 explicit unavailable semantic slots, 75 unique named source identifiers. Every populated actual Numbers verse in the five bundled editions is represented exactly once. This is source intake, not runtime registration, published coverage, scholarly certification, or owner acceptance. Status remains source-checked in this ledger; independent review evidence will be recorded explicitly at integration.

## Reproduction

- Run `node scripts/numbers-full-intake-audit.mjs` to validate exact guide IDs, source records, all five edition strings, unique anchors, SHA-256 per actual local verse, the four explicit cross-chapter anchors, and all ten combined-content nulls.
- Run `node scripts/numbers-full-intake-audit.mjs --write` to regenerate the deterministic `docs/numbers-full-native-ledger.json`.
- Run `node --test tests/numbers*-source-intake.test.mjs` for every chapter and whole-book assertion. This run passed 40 tests. No network, provider, runtime registration, APK or publishing job is involved.

## Explicit edition distinctions

- Numbers 11:35 KJV/WEB is joined to 11:34 in DRC/VUL/CPDV; the guide's three Latin-family anchors are null.
- Numbers 13:1 Latin-family content maps to 12:16 KJV/WEB, followed by the chapter's existing audited native offset.
- Numbers 20:29 Latin-family material is included in the already assigned KJV/WEB 20:28; those two guide anchors stay null. The mourning guide maps separately to Latin 20:30 and KJV/WEB 20:29.
- Numbers 27:4 is combined into Latin 27:3; explicit Latin-family nulls and shifted 27:5–7 follow. Latin 27:7's separate 8a guide has two KJV/WEB nulls because its material is joined to native 27:8. This does not license reusing an already assigned anchor.
- Numbers 30:1 Latin-family text maps to KJV/WEB 29:40. The whole-book ledger permits these four cross-chapter refs only, checked against exact actual native populated rows.

Nulls describe the lack of a **separate** mapped native anchor for a semantic guide, not a claim that the edition lacks every word of that material. Native SHA-256 identifies the checked local text; it does not establish textual authority or historical fact. Where a local edition's number differs from an external witness's citation, the guide and its external source locator stay distinct.

## Editorial rights and limits

Sources include exact local editions, named NABRE editorial notes, Hebrew Torah and Rashi, and selective independent historical sources where already documented in the individual audits. Modern online presentations remain link-only and the guide prose is original paraphrasing, not bundled protected text. No route or geography inferred from a place-name alone, no modern legal or ritual rule extrapolated, no collective blame, no authorization of harm. The last chapters explicitly distinguish literary itineraries, ancient territory/inheritance and judicial texts from current borders, property, marriage, civil law, medical advice and private retaliation.

The source audit does not endorse every ancient narrative claim or every named commentator. It keeps textual content, attributed interpretation and independently corroborated evidence distinct. The review process must confirm source accuracy and native mappings before registration; user and expert scholarly review remain separate.
