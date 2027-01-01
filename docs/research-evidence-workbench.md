# Research evidence workbench: implementation specification

The first research evidence contract is a local, source-only module, not a
feature release. It supports a desktop research workflow that asks how an
interpretation was formed, which sources support it, where the evidence ends
and what remains disputed. It does not add theological judgments, numeric
confidence scores, a graph inference engine, live AI, source downloads, or
new Scripture editions. This document specifies future UI integration;
neither the existing Research desk nor the phone interface is changed here.

## User journey

Retain the existing Read, Study, Deep and desktop Research modes. The
small-screen reader remains plain Scripture with an explicit study action.
Study shows the selected verse and a short checked editorial explanation.
Deep opens optional historical, named interpretation and source sections.
The wide Research desk uses existing independently pinned/following panes
and navigation. Add one optional **Evidence** resource type, not another
global mode or a forced overlay.

The Research evidence pane has this progression:

1. **Claim ledger**: current exact selected passage and edition, scope
   (verse/range, chapter, book), source-check/review status and coverage.
   Default to the verse/range. An explicit chapter or book scope is a
   separate query, never inferred commentary on the current verse.
2. **Inspect one claim**: show its statement, claim type, limitations,
   exact cited reading and source locator. The type says whether the claim
   is an observation of a text, a record of historical evidence, a historical
   inference, an interpretation from a named tradition, a textual variant,
   or a disputed proposition. "Source checked" is not a truth score.
3. **Evidence trail**: direct source cards (author, institution, original work
   date, actual edition and date, genre, named tradition, authority scope,
   exact locator, date checked, rights). Separate a source's own claim from
   the editor's argument and from a historical fact. A catechism can attest
   what a named institution teaches, not by itself establish an ancient
   event. A later writer can report an event without being an eyewitness.
   A manuscript witnesses a particular text, not necessarily its authorship
   or original composition date. An archaeological find can establish the
   examined artifact, not the entire narrative.
4. **Compare**: show two named checked claims side-by-side, each with citation
   and limits. Explicit disagreement/qualification edges are available only
   when independently cited. No majority voting, universalizing a named
   source to a whole tradition, automatic contradiction, or forced
   harmonization. The user evaluates each.
5. **Context**: an explicit related Scripture or cross-reference is not
   evidence of literary dependence or the same interpretation. A source
   dependence edge must have specific cited evidence. A chronology view
   separates the date/range of a purported event, work composition, actual
   edition and modern review; it displays uncertain/unknown rather than
   choosing a point inside a broad date range. Date strings are documentary
   labels, not inferred machine-sortable years.
6. **Read primary source**: reuse existing historical archive and Church
   document routes after exact source-to-section locator review, keeping
   original rights notices and uncertainty. If not bundled/cleared, metadata
   and original paraphrase remain available locally and a verified HTTPS
   link opens on explicit selection only. The candidate does not infer
   an archive route merely from a source title.
7. **Research receipt**: export claim IDs, revision, exact selected edition
   references, source title/edition/date/locator/URL, claim types,
   limitations and review status. Export user notes separately, labeled
   private and inert. Reuse the existing researchExport safe plain-text
   citation handling. Do not add URLs with credentials, untrusted links,
   active HTML/Markdown from notes, or an automatic share destination.

A graphical graph visualization is optional later, not the primary workflow.
Use typed, directed edges with visible textual edge labels, a list equivalent
for keyboard and screen-reader access, and a one-hop expansion on demand.
Do not turn proximity, shared words or a line between dots into evidence.
Maintain the currently selected claim and exact passage on Back, source read
and edition change. Follow/pin controls and each pane's independent scroll
remain. Phone Read does not download new evidence chunks at startup.

## Standalone contract

src/researchEvidence.js exports createResearchEvidenceIndex(input, db). It
expects a JSON-shaped, vetted, versioned local shard and the application's
actual corpus index (books, get). It is not a public upload interface. It
does not run model code, fetch anything, load corpus assets, write personal
data or change routes. Malformed data throws; a future error boundary will
retain Scripture and existing notes when an evidence shard fails.

Schema 1 uses these arrays. IDs are unique within each typed registry,
bounded lowercase ASCII tokens. Records reject unknown keys.

- sources: id, title, author, workDate, edition, editionDate, genre,
  tradition, authority, url, rights, checked. Work date and edition date
  are separate labels, including honest unknown values; checked is a valid
  ISO calendar date. URL is explicit HTTPS with a nonempty raw authority,
  no credentials, whitespace, backslash, or extra authority slash.
  Checked metadata does not prove the source supports the claim; a source
  editor must establish the exact passage and rights.
- scopes: id, level (book/chapter/verse-range), book, nativeScheme,
  nativeLocator, targets. Targets must include drc/vul/cpdv/kjv/web.
  Each has status (exact/split/merged/unverified/absent), ids (ordered native
  corpus row IDs with text in that edition, or empty for missing/unverified),
  chapterIds (ordered actual book.chapter IDs for chapter scope only;
  otherwise empty) and limits. Every mapped chapter target must match
  the chapter IDs derived from its actual selected-edition rows. An exact
  chapter has one declared chapter; cross-chapter targets require an
  explicit split/merged status and stated limits. Unavailable/unverified
  targets cannot declare chapters or verse IDs. The publisher provides
  explicit mappings. The validator checks actual ID, book, edition presence,
  chapter membership and ordering, not semantic equivalence.
  Do not use approximate reader numbering as evidence. A book or chapter
  target may contain a reviewed subset if scope limits state that fact;
  complete-scope coverage is a separate publication gate.
- claims: id, scopeId, kind (text-observation/historical-evidence/
  historical-inference/tradition-interpretation/textual-variant/disputed),
  statement, eventDate, limits, status, checked, revision, evidence.
  eventDate is a documentary label or "Not applicable"/"Unknown", distinct
  from the source's date. Evidence contains sourceId, locator, role and
  limits. Roles distinguish text-observation, primary-testimony,
  direct-commentary, context, reception, secondary-analysis,
  normative-teaching and textual-variant. Duplicate evidence is rejected.
  No claim is returned to readers if draft or withdrawn. Source-checked and
  independently-reviewed remain distinct and must reflect real review.
- links: id, typed from/to {kind,id}, relation, basis [{sourceId,locator}],
  limits, status, checked. Legal endpoint pairs: scope to scope for explicit
  cross-reference or related context; claim to claim for disagreement or
  qualification; source to source only for documented source dependence.
  All links require nonempty cited basis. Invalid/self/duplicate links and
  duplicate basis are rejected. No unsupported inference: direct links are
  returned, no traversal beyond one hop, no auto-creation, no transitivity,
  no semantic link to a related verse. Draft/withdrawn links and links to
  draft/withdrawn claims are hidden from the read API. Relationship endpoints
  do not imply edition availability: resolve a target via scopeContext.
  Sources shared by claims are not inferred to depend on each other.

The API provides:

- at(verseId, edition, level='verse-range', {limit, offset}): exact
  explicit focus attachment only, paginated (up to 256), status, total,
  direct traces; unknown or absent selected verse returns unavailable.
  Unmapped focus cannot be guessed from nearby numeric IDs.
- trace(claimId, edition): status, immutable checked claim and scope,
  selected target, full named citations, direct claim/scope relationships.
  A known target with no selected-edition mapping returns that status
  without substituting other content.
- scopeContext(scopeId, edition): explicit target and its status,
  direct scope relationships. Never infer a target from a link.
- sourceContext(sourceId): source metadata and just the explicitly recorded
  first-hop relationships, including incoming/outgoing direction.

All returned payloads are copied/frozen as appropriate so later authoring
mutations cannot silently change the read index. No sorting based on claimed
credibility, date certainty or denomination. Array limits apply by registry,
per-reference scope and aggregate target count. Boundaries are intended for
fixed reviewed local shards, not hostile/external JSON producers; future
asset loader must verify byte bounds, hash, shape and failure paths before
calling this API. No new runtime import or dependency.

## Editorial and rights gates

A module cannot establish the truth of a claim or the meaning of a passage.
A compiler/test cannot perform editorial source review. Document the
publisher's exact authored scope, inspect each cited locator in its own
context, distinguish source assertion from observation and interpretation,
then record review status, reviewer role and revision in a controlled
editorial manifest. Rights must be confirmed separately for the exact text
edition; a link and original paraphrase does not grant permission to
redistribute the source, an image, or a modern translation. Preserve
archive-specific notices and attribution, including rights restrictions
for future store distribution.

Future per-book manifests contain book/chapter/verse explanations and
AI-assisted static summary sentences referencing reviewed claim IDs;
summary and comparison wording needs independent source review. Use one
source registry and the evidence index contract rather than storing
different source claims in different UIs. The private Genesis and John
dossiers are research drafts; convert to checked cards only after actual
per-claim rights/source/mapping review. Keep existing comparative pilot
source-specific limitations and review status. Do not publish unverified
dossier prose, modern text or fabricated scholarly claims.

Track each edition's actual present verse rows as denominator, unique
exact reviewed attachments (not all related references or whole chapter
context), count of sources for each focus, separately reviewed chapter/book
coverage, absent edition text and unverified mappings. A partial source
chapter is not a complete chapter guide. Do not use numbers as evidence
quality or probability. A three-source selector is a user convenience:
provide 1, 2 or 3 genuinely relevant named options, never invent a third.
Deep/Research may expose more. A Jewish source on Tanakh should be
identified as its own context, not implied commentary on the NT.

## Original languages bridge (future)

The separate offline original-language importer research is not a runtime
corpus pack. When source assets and licensing are reviewed and implemented,
show native Hebrew/Greek source edition, original verse/token ID and
position, morphology/lemma edition and exact citation. Preserve witness and
variant distinctions; no automatic token-to-English alignment or
translation equivalence. A source-native claim reference may use its own
scheme and explicit edition mapping only after review. No bridge until
source files, notices, checksums, corpus coverage and exact mapping are
independently checked. No automatic generated lexicon or invented gloss.

## Integration and acceptance sequence

1. Review this standalone contract and synthetic tests, no web or mobile
   deployment. Integrate dossier data with explicit independently checked
   mappings, source locators, status, rights and coverage manifest. Extend
   schema with per-sentence TL;DR claim references and exact verified local
   archive target registry after review; keep personal notes outside corpus.
2. Add fixed per-book lazy shard loader with bounded byte/hash/schema checks,
   error boundary, no eager Read loading and no foreign automatic request.
   Provide compact MeaningCard in Study, deeper options in existing research
   source pane, not duplicated source model. Preserve legacy routes and
   preferences.
3. Actual browser/native verification across desktop wide/keyboard/zoom and
   narrow mobile 360/393, landscape and existing font scale. Exact selected
   edition, scope, pinned pane, scroll and Back persist. No false link when
   mapping is unavailable. Inspect no eager source assets, no API call,
   offline revisit, malformed/missing asset and failure recovery. Check
   source link target/rel and no credentials. Check export note text inert.
   Measure bytes and interaction latency vs current baseline. Existing
   web test suite, Android offline gate, iPhone compile and protected exact
   checks remain required. No physical device/store claim from source tests.
4. Publish source-reviewed Genesis/John pilot with actual coverage and gaps,
   not a claim of complete scholarly commentary. Further chapter/book/verse
   batches require the same detailed editorial and rights gates. Document
   limitations and corrections in a revision log.

Run standalone source tests without installing app packages:
node --test tests/researchEvidence.test.mjs
Tests use synthetic claims and links only, with actual five-edition bundled
corpus coordinates independently loaded from compressed text. They include
the Genesis end-of-book numbering shift, absent deuterocanonical editions,
unreviewed mapping, source and type integrity, malformed inputs, duplicates,
one-hop relationships, no implicit focus, draft isolation and immutable
results. These tests do not validate the actual scholarly claims, rights,
UI, deployed assets, or full coverage. Regression fixtures reject an exact
John 3 chapter mapping that accidentally includes John 4:1, wrong/missing
chapter declarations, and ambiguous raw HTTPS URL authority syntax. A
synthetic explicitly split chapter mapping demonstrates the only allowed
cross-chapter shape without implying that John is actually split.

## Method sources

- TEI P5 Reference System and Linking: https://www.tei-c.org/release/doc/tei-p5-doc/en/html/SA.html
  and https://vault.tei-c.org/P5/4.10.1/doc/tei-p5-doc/en/html/HD.html .
  Distinguish canonical reference scheme and actual edition target.
- TEI Critical Apparatus: https://www.tei-c.org/release/doc/tei-p5-doc/en/html/TC.html .
  Distinguish witnesses, editorial responsibility and certainty. This
  contract is inspired by those methods, not a TEI conformance claim.
- Vatican II Dei Verbum §12:
  https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19651118_dei-verbum_en.html .
  Named Catholic interpretation method, not universal historical proof.
- Existing repository documented source and rights decisions:
  comparative-perspectives-supplement.md, passage-perspectives-pilot.md,
  historical-document-reader.md, and historical-evidence-source-audit.md.
