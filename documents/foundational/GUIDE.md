# Reading, citing and verifying the archive

The files are an offline archive of the selected historical English translation bodies. They are not new translations or modern critical editions.

- Each document has an original printed edition, editor, source page range, first-page scan link and entry explaining its scope.
- Each section has its printed page and CCEL XML paragraph identifier(s), a direct scan link and exact translation text.
- A section's manifest byte range `[byteStart, byteEnd)` identifies only its UTF-8 text body, with its own SHA-256. The file's SHA-256 covers the full text file including added metadata. Application section IDs are navigation aids, not a substitute for printed references.
- The source-level extraction and one documented scan-verified correction are described in [provenance](../../docs/church-documents-provenance.md). This archive regenerates from that validated source catalogue without making network requests. It preserves the exact normalized translation bodies, not pixel-identical facsimiles or original typesetting.
- Cite historical editor/edition, document, canon or chapter, printed page and the source scan link. Always distinguish ancient author, later editor/translator, and editorial note.

## Verify or regenerate

From the repository root:

```sh
node scripts/foundational-archive.mjs --check
node --test tests/foundational-archive.test.mjs
```

After a reviewed change to the anthology source, regenerate on a clean branch:

```sh
node scripts/foundational-archive.mjs --write
node scripts/foundational-archive.mjs --check
```

No external sources are fetched during regeneration. The generator refuses unrecognized managed archive paths or symlinks. Inspect the diff and source rights before committing an updated archive.

The original source scan PDFs and entire XML source volumes are **not included**. Those volumes contain substantially more than the selected texts, including material not independently reviewed for redistribution or identity. The direct archived scan links and source-volume SHA-256 values preserve verification and discovery without duplicating unreviewed material. The actual selected text is stored here rather than merely linked.

The archive lives outside `public/` and is not imported by the application. Web and native releases use the existing compact reading catalogue; no duplicate archive is added to either application.
