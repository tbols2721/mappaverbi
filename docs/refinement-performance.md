# Study navigation and Atlas refinement: security and performance

## Measured result

This is a local comparison, **not** a Pixel, iPhone, production network or
native WebView benchmark. The original release-only main is
`29ee767063851bcb74cebc20beb42a58e22bb1ad`. The candidate measured after
optimizing parsing and the map renderer is code snapshot
`74e5a0801ca29e79a61605a63ef423abe6ff702b` (documentation-only changes
after that snapshot do not alter runtime). Both used the same locked
dependencies, x86-64 Linux workstation, headless Chrome 159.0.8154.112,
DPR 1, loopback static file previews, three fresh browser contexts per size,
alternating build order. Viewports were 1440×1000 and 393×852; the latter
simulates a mobile viewport, not mobile hardware.

| Median in milliseconds (unless noted) | Desktop baseline | Desktop refinement | Mobile baseline | Mobile refinement |
| --- | ---: | ---: | ---: | ---: |
| Cold load to Scripture reader visible | 221 | 241 | 232 | 240 |
| First-load service worker controlling (complete offline cache install) | 364 | 356 | 357 | 354 |
| Offline reload to reader visible | 133 | 143 | 134 | 144 |
| Atlas first canvas visible | 61 | 81 | 55 | 77 |
| Atlas regional map detail ready | 61 | 84 | 55 | 78 |
| Five-step synthetic drag, including Playwright and two animation frames | 133 | 134 | 133 | 133 |
| Zoom-button action including two animation frames | 64 | 62 | 63 | 63 |
| CDP JS heap after reader ready, MB decimal | 44.6 | 48.3 | 44.6 | 48.2 |
| CDP JS heap after Atlas ready, MB decimal | 100.4 | 104.8 | 100.4 | 104.5 |

Each context completed five drag actions and three zoom-in/out actions.
Timing uses the automation controller's monotonic clock; interaction timing
includes automation and animation-frame overhead. Heap is CDP's JavaScript
heap estimate, not total process memory or native device memory. These small
samples are descriptive medians, not a statistically validated performance
SLA. The baseline's coarse canvas had no detailed asset-loading stage; the
candidate's additional regional geometry and relief take measurable work.
No foreign HTTP(S) requests were observed in these runs.

Static build bytes (files summed, not network transfer):

| Build | Total raw bytes | JavaScript raw | JavaScript gzip sum |
|---|---:|---:|---:|
| Baseline | 17,316,915 | 2,907,355 | 986,641 |
| Refined | 19,715,779 | 2,997,559 | 1,011,375 |

The total increases by 2,398,864 bytes (about 13.9%); most is offline maps
(2,296,499 bytes). Gzip JavaScript sum increases about 2.5%. On the first
iteration before the optimized parser and lazy layer hydration, median
regional map readiness was 91 ms in both viewports. The optimized run
measured 84/78 ms. Cold reader startup and JS heap are modestly higher than
the original baseline, so this is not a claim of no regression.

## Reproduce

Build the trusted baseline and candidate Git worktrees separately with the
same lockfile/platform using `npm ci --ignore-scripts` and `npm run build`.
From the built candidate run:

```sh
CHROME_PATH="$(command -v google-chrome)" node scripts/benchmark-atlas.mjs /path/to/trusted/baseline-worktree
```

Optional `REPEATS=1..5`; `OUT` specifies a local JSON result filename
(default `test-results/atlas-performance.json`). The benchmark uses isolated
synthetic browser contexts and loopback static servers; it does not use a
personal browser profile or network tile services. The original measurement
used the two worktrees' identical configured Vite preview routes; the
reproduction script disables config discovery and serves the built dist
directories directly. Re-run on real Android/iPhone devices for device
performance and thermal/battery conclusions.

## Security and remaining constraints

- Complete offline service-worker precache remains unchanged. The regional
  map loads validated coarse geometry first; detailed vectors and local
  high-resolution image decoding occur only when the viewport needs them.
- The same-origin bundled map loader has streamed byte caps, strict finite
  coordinate/count bounds, bounded image bytes and known WebP dimensions.
  Injected malformed vector and raster assets fail to a labelled coarse
  map rather than crashing the reader. No new network/OS permissions.
- References are curated/imported data with citations; no untrusted HTML or
  executable content is rendered. Place and event uncertainty is explicit.
  Existing storage/backup schema and corpus order are unchanged.
- The additional map cache still consumes storage on first installation.
  Regional paths are cached in memory; the measured JS heap increases.
  Whole-world fine-scale cartography, route reconstruction and native
  device performance remain outside this measurement. Do not infer them.
