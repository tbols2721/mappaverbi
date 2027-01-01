# MappaVerbi terminal reader

Read and study Scripture from the terminal using the same offline editions,
reference numbering, study guides and source attribution as the web and mobile
apps. No extra corpus download, account, network request or AI service is used.

## Start

From a local checkout, use Node.js 22.12 or newer and install the existing pinned
dependencies once:

```sh
npm ci --ignore-scripts --no-fund --no-audit
node cli/mappaverbi.mjs
```

The install may need network access if the npm cache is empty. Reading does not.
No build is needed. The reader starts at the same default passage as the web app.
Interactive use needs a terminal; without one, the default command prints help.

## Keyboard commands

Type a command and press Enter. Backspace removes the last character. Invalid
control sequences reject the entire command; cursor-key escape sequences are not
supported. There is no saved command history or reading position.

| Command | Action |
| --- | --- |
| `g John 3:16` | Go to a verse, chapter or within-chapter range |
| `n` / `j` / Enter | Next verse in the selected edition |
| `p` / `k` | Previous verse |
| `nc` / `pc` | Next / previous chapter |
| `c` | Read current chapter |
| `e kjv` | Switch edition at the mapped verse |
| `/good shepherd` | Search the selected edition |
| `x` | Cross-references and separate word matches |
| `s` | Available explanatory notes and sources |
| `h` / `?` | Help |
| `q` / Ctrl-C | Quit |

The reader does not execute shell commands. Other editions: `drc`, `vul`,
`cpdv`, `kjv`, `web`.

## Scriptable commands

```sh
node cli/mappaverbi.mjs read John 3:16
node cli/mappaverbi.mjs read 'John 3:14–21'
node cli/mappaverbi.mjs chapter '2 Maccabees 12'
node cli/mappaverbi.mjs --edition kjv read Psalm 23:2
node cli/mappaverbi.mjs --limit 5 search good shepherd
node cli/mappaverbi.mjs refs John 3:16
node cli/mappaverbi.mjs guide John 3:16
node cli/mappaverbi.mjs editions
node cli/mappaverbi.mjs sources
node cli/mappaverbi.mjs --json --edition web read John 3:16
```

Commands emit plain UTF-8 output by default. Use `--json` for structured output
(without prompts or color). Invalid inputs produce an error on stderr and a
nonzero exit code. Search returns up to 20 rows by default, or 1–100 with
`--limit`; it searches normalized phrases in the selected edition. The total
counts all matches even when the returned rows are limited.

Numbering and absent verses follow the selected edition: the reader does not
silently substitute a different translation. Cross-reference results distinguish
ranked references from Douay–Rheims word matches. Guide results distinguish
editorial and historical commentary, chapter context, linguistic notes and
numbering maps. Explanatory excerpts are bounded and may not exist for every
verse. Sources are printed for reference, not opened automatically.

The CLI reads the existing bundled assets without changing them, does not save
personal reading history, and does not change web/mobile preferences, backups or
shared data. All bundled attribution, licensing and territory-specific notices
remain in [public/NOTICES.txt](../public/NOTICES.txt).

## Verify

```sh
node --test tests/cli.test.mjs
npm test
```

The CLI tests launch the actual entry point as a subprocess. On Linux with
Python 3 installed they also exercise keyboard commands in a synthetic terminal.

## Study Along: The Chosen

The offline study companion includes all bundled seasons and Christmas specials.
The CLI uses the same bundled study cards and prayer glossary as web and mobile.

```sh
npm run cli -- study-along list
npm run cli -- study-along list S3
npm run cli -- study-along list SPECIALS
npm run cli -- study-along S3E2
npm run cli -- study-along SPECIAL-2
npm run cli -- study-along prayers
npm run cli -- study-along prayer prayer-shema
npm --silent run cli -- --json study-along S1E8
```

Inside the interactive reader, use `sa` to list the episodes, or `sa S1E3` to
inspect one. The original numeric aliases 1–8 still select Season 1.
Use `sa prayers` or `sa prayer prayer-shema` for the historical glossary.
Read a listed reference with `read` or `chapter`; the Study Along
command does not change your current verse or edition. Each passage shows the
exact reader reference for the selected edition, or reports unavailable without
substituting another translation.

The episode and available discussion source links are printed, not opened.
Prayer glossary entries include evidence labels, witness dates and source limits. Official
episode-related passages do not establish a scene transcript or that a specific
prayer was spoken. Suggested biblical context, Jewish prayer history and Catholic
interpretation are labeled separately. Each study card includes references,
sources and an original study question. No video files, playback, downloads,
network calls, new corpus, or saved watch/reading history.


## Historical evidence

Run `npm run cli -- history list`, `npm run cli -- history list disputed-artifact`,
`npm run cli -- history search Pilate`, or
`npm run cli -- --edition kjv history josephus-james`. Add `--json` for structured
output. The interactive command `he` opens the same local catalogue. The
result identifies the evidence date, type, what it supports, limitations,
related Scripture and source URLs. Source links are printed only, never
opened or fetched. No study state is written. Historical testimony, material
context and denominational claims are distinct; the catalogue does not claim
to prove miracles or theological truth.
