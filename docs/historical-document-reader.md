# Historical document reader

The **Historical documents** panel opens through Bible → Guided studies,
Historical evidence, the Sources section of Bible study, the desktop Research
desk, or the John the Baptist atlas's Josephus evidence record.

The two existing, repository-maintained archives provide 23 actual documents
and 127 native sections: nine Jewish/Roman historical writer extracts (29
sections) and 14 selected Mishnah texts (98 sections). Some selected book bodies
are complete; most are selected chapters or letters, not complete works.
Read the exact scope, source edition, edition year, caveats and source text
before comparing a claim with Scripture. Mishnah compilation postdates the
first century. The Josephus passage about Jesus has disputed transmission;
Philo embeds a letter attributed to Agrippa I. Later source accounts do not
prove every historical detail or a doctrine.

The documents load individually from fixed, same-origin, Vite-generated local
assets. The directory is loaded on demand. The byte stream is limited to the
exact declared file length and 200,000-byte document maximum. Full file,
historical body, and section SHA-256 are checked before any text is shown;
the original source snapshot checksum is displayed separately. An unsupported
crypto implementation, missing file, oversized response or hash discrepancy
fails closed, including a bounded 15-second local loading attempt. The checks identify exact bytes, not authenticity or accuracy
of the source's historical claims. No unreviewed text is substituted.

Full named Gutenberg reuse terms remain in each extracted document; the
reader displays the prominent notice and immediate access to the included
license. Editions and source-specific terms are preserved in the underlying
archive manifest and NOTICES. Philo and Tacitus digital transcriptions
retain CC BY-SA 4.0 attribution. Hebrew text is displayed right-to-left
without rewriting source wording. All source text is rendered as plain
text, no embedded HTML. No original scan or modern translation copied,
no runtime query to Sefaria or any external source. Links open only on selection.

The app's hash locator identifies the archive file and 1-based section
ordinal (for example, `#learn/archive/antiquities-18/5`). This is **not** a
historical citation; the actual section locator and edition are displayed
alongside each section. Invalid IDs show the local directory; invalid section
numbers select the first verified section. Contextual link cards are a small
explicitly reviewed sample, not a verse-level exhaustive index or textual
alignment. The selected source edition can differ from a card's linked
external edition; each is named separately.

The read-only directory and reader do not add a storage schema or alter
Scripture reading data. The worker caches exact static assets for offline
use. Select a section using the dropdown or previous and next controls.
Search covers source catalogue metadata only. The primary sources are also
available as editable text with exact hashes in
[historical](../documents/historical/README.md) and
[Jewish historical](../documents/jewish-historical/README.md).

Validation: `node --test tests/historical-archive.test.mjs tests/jewishHistoricalArchive.test.mjs tests/historicalArchiveReader.test.mjs`;
the full browser suite tests entrypoints, actual section text against the
checked-in source, exact route, nested Back, responsive layouts, unchanged
legacy state, failed asset verification, and offline revisit. Native wrappers
continue to bundle the same source build and need exact hosted native
verification. No physical phone behavior or worldwide redistribution rights
are established by browser tests.

## Build and release workflow

1. In a clean checkout use the pinned Node.js 22 environment from the source
   workflow: `npm ci --ignore-scripts --no-fund --no-audit`, `npm test`,
   `npm run build`, and `npm run test:browser`. The source archive tests
   verify all checked-in documents; the production build emits one unchanged
   content-addressed text asset per document and its scope-specific service
   worker includes those assets in the offline cache. No archive source is
   fetched at build time.
2. Protected main requires exact successful web, native Android offline
   emulator, unsigned iPhone simulator build, and CodeQL checks. GitHub
   Actions pins, npm audit, redacted secret scan, strict fail-closed security
   policy and synthetic APK upgrade validation remain unchanged. Review/merge
   only the exact checked tree. The browser run does not replace Android
   WebView or iOS simulator verification.
3. The existing Android workflow queues checked main commits. The gate
   has read-only repository/actions access and verifies successful exact
   source checks. Unsigned and synthetic upgrade builds are tested on an
   ephemeral emulator; no production signing credentials are available on
   pull requests or those jobs.
4. Only the signing job on `main` enters the dedicated GitHub environment
   `mappaverbi-release`. Its encrypted environment secrets are
   `MAPPAVERBI_RELEASE_KEYSTORE_B64` and `MAPPAVERBI_RELEASE_PASSWORD`.
   These names identify inputs only; no values belong in source, logs or
   build artifacts. The workflow validates the exact unsigned artifact
   and compares the temporary PKCS12's certificate to the checked-in
   public pin before signing; it cleans up the temporary keystore. The
   signed distribution is checked for package identity, build version,
   source marker, offline permissions, sole signer and checksum. No new
   secrets or GitHub permissions are required by the archive.
5. Only the separate publish job has `contents: write`. It verifies the
   signed artifact, creates an immutable version tag/release for the
   successfully checked main source, and does not overwrite a prior release.
   Pages uses the exact checked main artifact and separately verifies the
   published source marker and static asset bytes. See
   [mobile release instructions](../mobile/README.md) and the existing
   [Android release workflow](../.github/workflows/android-release.yml).
   A stable signed APK upgrade uses the same signer; debug-to-release
   transitions have different signing identities. Physical Pixel/iPhone
   and store-submission behavior are separate acceptance tests.
