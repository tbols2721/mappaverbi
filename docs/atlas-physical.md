# Offline physical atlas

The basemap is modern geography: Natural Earth land, lakes, river centerlines,
water labels and a shaded-relief raster. It is not a reconstruction of biblical
shorelines, ancient vegetation, settlement footprints, roads or political
borders. The scale is approximate (north-up local equirectangular projection,
scaled at the center latitude). The Roman-world overlays use separately cited
places and regional labels; Old Testament event anchors distinguish a known
place from regional or narrative context. Numbered stops do not show a route.

## Data provenance

[Made with Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/)
(public domain). The exact vector files are from the existing repository's
pinned Natural Earth revision; the regional raster was downloaded from the
official Natural Earth archive. The raster archive itself reports version 2.0.0
even though the current download page labels its release 3.2.0. Preserve
the actual checksums, not an inferred version. See the
[manifest](../public/maps/provenance.json) for URLs, SHA-256 values, output
sizes, geographic extent and exact local raster boundaries.

Jerusalem and Galilee also have two bounded 1-arc-second (approximately 30 m)
NASA SRTM Global 1 v3 terrain crops from OpenTopography's open archive.
[NASA SRTM GL1 DOI](https://doi.org/10.5067/MEaSUREs/SRTM/SRTMGL1.003);
[OpenTopography SRTM GL1](https://portal.opentopography.org/raster?jobId=rt1764923541120);
[USGS public-domain SRTM data](https://data.usgs.gov/datacatalog/data/USGS%3AEROS5e83a3ee1af480c5).
Modern elevations were measured in 2000, with later void filling. Terrain
shading is generated locally from these elevations; it does not identify
individual ancient structures. Outside the two local crops, detailed city
terrain is not claimed. Natural Earth is general-purpose regional cartography.

To regenerate, obtain only the exact input files listed in the manifest and
place them in an isolated local directory; verify the checksums using
`python3 scripts/prepare-atlas-data.py INPUT_DIR`. This script verifies each
input before parsing, uses Python and Pillow, writes deterministic geographic
crops and records output checksums. WebP encoding may vary by Pillow/libwebp
version; inspect and verify the intended result. No runtime external map tiles,
geolocation permission, map API key, historical-claim inference or data upload
is used. All map assets enter the existing service worker cache and native
app bundle, with the original coast geometry as a coarse fallback.

## Interaction

Open the Atlas from its reader entry or from a related study map. Pick a
collection, a sourced event or period, and a place. Drag/touch pan; use
two-finger pinch, mouse wheel, keyboard +/− or buttons to zoom. Arrow keys pan
when the canvas has focus, Home fits the view, and center-selected-place
re-centers without changing zoom. All places are selectable from the accessible
list. Turning off terrain and rivers reduces visual detail; uncertainty halos
are constant screen markers rather than distance or measured error radius.
No exact Exodus crossing or ancient route is drawn.

## Runtime bounds and hydration

Regional views use 1:50m geometry; the 1:10m geometry is loaded for tighter
zoom levels. Both remain available offline. Only relevant high-zoom Jerusalem
or Galilee terrain is decoded, instead of decoding both tiles when opening the
regional Atlas. Cached, validated geographic paths avoid reprocessing every
vertex on each pan. These are rendering optimizations, not a claim that
historical or modern geography is more precise than its source.

The service worker still precaches the complete bundle on initial installation,
including the offline map assets. WebView/native packages include all assets.
Lazy hydration reduces work when the Atlas is actually opened; it does not
remove the initial offline cache download. No online tile fallback is used.

Map JSON is read through a streamed byte cap (300 KB coarse, 2 MB detailed).
Only the expected finite coordinate/ring/line/label shape and bounded number
of vertices are accepted. Terrain WebP files have independent byte caps,
fixed file identities and exact verified dimensions before decoding. A missing,
oversized or corrupt bundled asset falls back to coarse geography (or regional
relief if only a local tile is unavailable), with a visible notice. The reader
remains usable; no input is evaluated as code or inserted as raw HTML.
