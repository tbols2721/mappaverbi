# Original-language source contract: Milestone A

This is an offline source validator and scratch exporter. It is intentionally
not part of the application, the service worker, the CLI reader, the APK, or
Pages. No Bible corpus or generated pack is committed. Existing translation
notes in `scripts/language.py` are unrelated to this native-source contract.
Nothing in this tool aligns source tokens with English or Latin words.

## Sources and rights

`source-lock.json` contains SHA-256 and byte counts for every permitted input
file, checked against immutable upstream revisions. Input files are read from
explicit local checkouts. No network or dependencies are required at runtime.

| Layer | Source and edition | License |
|---|---|---|
| Hebrew/Aramaic | [OSHB 2.2, WLC 4.20](https://github.com/openscriptures/morphhb/releases/tag/v.2.2), commit [6a5db284](https://github.com/openscriptures/morphhb/commit/6a5db284c715c18b239422e57bb89684e6a19f00) | WLC text public domain; OSHB lemma/morphology [CC BY 4.0](https://github.com/openscriptures/morphhb/blob/6a5db284c715c18b239422e57bb89684e6a19f00/LICENSE.md). Preserve the specified attribution. |
| Greek | [MorphGNT SBLGNT 6.12](https://doi.org/10.5281/zenodo.376200), exact [a2afca0e](https://github.com/morphgnt/sblgnt/commit/a2afca0e96e367fb2ca113395bae978115942dfb) | James Tauber (2017); [morphology and lemmatization CC BY-SA 3.0](https://github.com/morphgnt/sblgnt/blob/a2afca0e96e367fb2ca113395bae978115942dfb/README.md). Greek text © 2010 Society of Biblical Literature and Logos Bible Software. |
| Greek text rights evidence only | [SBLGNT v1.2](https://github.com/Faithlife/SBLGNT/blob/c4d241a9c1c479a55b989ba35a4976c1d0b8052c/README.md), exact [c4d241a9](https://github.com/Faithlife/SBLGNT/commit/c4d241a9c1c479a55b989ba35a4976c1d0b8052c) | [CC BY 4.0](https://github.com/Faithlife/SBLGNT/blob/c4d241a9c1c479a55b989ba35a4976c1d0b8052c/LICENSE). This input provides rights evidence only; no changed v1.2 text or apparatus is imported. |

The older MorphGNT README predates the SBLGNT rights-holder's 2022 license
change. The locked SBLGNT README documents it. Keep original notice files
and attribution with any proposed data distribution. A reconstructed source
pack may require ShareAlike terms; it does not relicense unrelated app
code or assets. The generated output copies the locked license/README
documents as well as the lock manifest for review. Distribution and
storefront clearance are separate decisions. Technical restrictions
incompatible with Creative Commons terms cannot be assumed permissible
because an app is free. Do not distribute until independent data and rights
review of the exact intended distribution is complete.

## Reproduce

Use trusted local source checkouts at the full commits above. Fetch those
specific repositories and revisions yourself in an isolated work directory;
do not run upstream scripts, install packages, or use an existing user
working tree. The tool verifies all 72 input files by exact raw hash/length
before using each file.

From the MappaVerbi source root on Linux with Python 3.10 or later and
mounted procfs (for regular-inode descriptor reopening):

```sh
python3 -B scripts/original_language_import.py \
  --oshb /path/to/oshb --morphgnt /path/to/morphgnt \
  --sbl-rights /path/to/sbl-rights
```

Without `--output`, stdout is the deterministic manifest and no data
files are written. To generate an experimental pack, explicitly select
a **new directory outside every Git working tree**, in an existing
scratch parent that you own and that other users cannot modify. Input paths
may be absolute or relative without parent-traversal components; do not use
symbolic links in any source path component. For example, add
`--output /path/to/scratch/pack`. The tool refuses existing output
directories, verifies source bytes as it reads them, creates temporary
output in that parent, and publishes the complete new directory only
after validation. It never overwrites app files. Treat the result as a
scratch artifact, not a production package.

Run the synthetic negative/contract checks independently of any sources:

```sh
python3 -B -m unittest discover -s tests -p original_language_import_test.py -v
```

The existing hosted Check workflow explicitly selects only the synthetic
class with `python3 -B tests/original_language_import_test.py Synthetic -v`.
That step performs no upstream download and reports only synthetic tests,
not a corpus validation. The existing CodeQL configuration scans JavaScript
and TypeScript, not this offline Python importer. Source review and actual
pinned-source validation remain separate gates.

Actual pinned-source tests are explicitly skipped unless all three local
source roots are supplied:

```sh
OSHB_FIXTURE_ROOT=/path/to/oshb \
MORPHGNT_FIXTURE_ROOT=/path/to/morphgnt \
SBL_RIGHTS_FIXTURE_ROOT=/path/to/sbl-rights \
python3 -B -m unittest discover -s tests -p original_language_import_test.py -v
```

## Data contract and security boundaries

* OSHB book shard has native OSIS verse references and ordered parsed XML
  nodes. Each node has `tag`, raw `attrs`, text, tail and ordered children.
  Mixed content and source word-internal size/suspension segments survive.
  Primary and nested reading words retain immutable source IDs. The exact
  raw file remains authoritative; XML serialization, comments and XML
  header markup are not reconstructed. Raw source SHA and source license
  are in the lock. No Unicode normalization is applied (see the
  [source README](https://github.com/openscriptures/morphhb/blob/6a5db284c715c18b239422e57bb89684e6a19f00/README.md)).
* A variant word inside a reading note is not an extra running-text
  token. Preserve the tree relationship, not a guessed flat alignment.
  Lemma and morphology slash counts can differ. Obad.1.11 includes a
  ketiv word 31B2d and qere 31ewe with different number morphology;
  31C32 illustrates unequal slash segmentation. Obad.1.7 contains
  a separate maqqef segment between 31tKT and 31NRT. The actual tests
  pin these facts to [Obad.xml](https://github.com/openscriptures/morphhb/blob/6a5db284c715c18b239422e57bb89684e6a19f00/wlc/Obad.xml).
* Greek book shard stores original six-digit native reference code,
  source-native OSIS-like display identifier, and exactly the six
  remaining fields of each row, including raw punctuation, stripped
  form, normalized form and lemma separately. Token ordinal is 1-based
  within this pinned verse. It is **not** a manuscript or cross-edition
  identifier. A future stable citation includes edition revision, native
  reference and ordinal, not a translation word position.
* WLC/KJV exception map is independent and contains only explicit raw
  edges. [Pinned VerseMap.xml](https://github.com/openscriptures/morphhb/blob/6a5db284c715c18b239422e57bb89684e6a19f00/wlc/VerseMap.xml)
  distinguishes full and partial edges and does not disambiguate Psalm
  pre-verse material. An absent map row is unresolved, not an inferred
  identity match. Partial suffixes are labels, not token offsets. No
  mapping to DRC, CPDV, VUL or WEB is attempted.
* Unknown XML tags, attributes, schema relationships, invalid references,
  duplicate IDs, unrecognized morphology format, malformed UTF-8,
  unrecognized source files, DTD/entity declarations, excessive XML
  depth/nodes/length, non-regular files, symbolic links, and raw hash
  mismatches are rejected. Declared limits: 4 MiB per source file,
  64 MiB aggregate source bytes, 128 MiB aggregate generated content,
  12 XML nesting levels, 500,000 XML nodes per file, 256 verse nodes
  or Greek words per verse, 100,000 Greek rows per book and 4,096
  characters per field. XML streaming preflight is followed by a complete
  tree validation (including text and tails that can arrive in later
  parser chunks). Every source directory component is opened with
  descriptor-relative no-follow traversal; directory identities are
  checked again after reads or listings. Linux O_PATH checks the final
  regular inode before it is reopened through the kernel-held descriptor
  under /proc/self/fd; size, identity and timestamps are checked before
  and after reading and against the original directory entry. FIFOs and
  device files are refused before opening for I/O. The validator is for
  explicitly authorized local source files and a trusted, owner-writable
  scratch output parent, not a public uploads endpoint. A future
  user-import surface needs its own adversarial archive/path/race review.
* Text fields remain inert JSON; no HTML injection, runtime execution,
  network dependency, AI glosses, guessed join keys, or translation
  alignment. No source ingestion into existing study/reading state.
  Future rendering must treat these strings as text and isolate RTL.

## Measured result, exact revisions

Actual validation on 2027-01-01: 39 OSHB books, 23,213 source verses,
305,507 running words, 1,278 variant words, 1,258 ketiv word nodes,
4,948 Aramaic-tagged word nodes **including variants**, 4,499 notes,
1,388 reading nodes and 71,229 segment nodes. Greek: 27 books, 7,927
source verse references, 137,554 rows. WLC/KJV exception table: 1,971
full and seven partial edges. Total raw checked bytes 37,598,901;
generated uncompressed content 68,870,604 bytes before notices and
manifest. These are import counts, not audited theological completeness.

Greek intra-chapter reference discontinuities: Matt 17:21; 18:11;
23:14; Mark 7:16; 9:44, 46; 11:26; 15:28; Luke 17:36; 23:17;
John 5:4; Acts 8:37; 15:34; 24:7; 28:29. This list measures gaps
between adjacent numbered verses *within* a chapter, not every
possible edition difference. The actual fixture confirms John 7:52
is followed by 8:12 in this edition. The
[MorphGNT maintainer confirms the earlier edition omission](https://github.com/morphgnt/sblgnt/issues/70);
current SBLGNT v1.2 added John 7:53–8:11. Do not synthesize those
rows or retag them from a different edition. Mark's final verse range
extends to 16:20 in the pinned file; treatment of source-designated
variant brackets/apparatus remains separate. No claims about manuscript
priority, original autograph or exhaustive target-translation differences.

The exact-source test suite also verifies that John 1:1 contains 17 rows,
three separate occurrences of the same lemma in that verse, three
identical verb-parsing codes, and the normalized movable-nu field in
John 1:3 remains distinct. Actual raw source:
[John file](https://raw.githubusercontent.com/morphgnt/sblgnt/a2afca0e96e367fb2ca113395bae978115942dfb/64-Jn-morphgnt.txt).

## Deferred work, independent review required

1. Review exact licenses, book/reference inventory and real raw samples.
   This phase does not validate every word's scholarly morphology.
2. Review publication-safe shard format, size targets, deterministic
   compression and concordance index. Keep sources separate by edition
   and license. No runtime pack has been committed or performance-tested.
3. Independently validate actual translation verse ranges and mapping
   exceptions against the existing five editions. No inferred word
   alignment. Distinguish unavailable, partial, split and ambiguous.
4. Optional Research pane: independent native reference, edition,
   source-linked token/morphology, local concordance with clear scope,
   reversible verse-only sync; keep Read and Study unchanged. Original
   search fold must not modify display bytes. No cloud or new Android
   INTERNET permission. Test actual desktop/mobile, offline query
   limits, Hebrew bidi, Greek diacritics, navigation, notes/backup and
   signed Android upgrade/Pages gates before any production release.
5. Septuagint, Nestle 1904, manuscript witnesses and deuterocanonical
   comparative reading are deferred: separate provenance, rights,
   recension and versification verification. OSHB does not include
   Catholic deuterocanonical books. No fictional missing witnesses.
