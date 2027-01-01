# Road atlas · first-century focus with modern comparison
Open **Atlas → Modern & historical roads**. Choose Modern, Historical, or Blend
and adjust the historical road opacity with the native range control. Both
layers share the existing approximate north-up geographic projection and same
center/zoom. Search separately labeled modern and ancient places, zoom/pan/pinch,
or choose a place or historical segment from the exact source-backed list;
tapping an ancient line selects its record if no nearby place takes precedence.
The map defaults to a first-century focus plus undated Roman-period context.
Open **Layers & historical dates** to hide either road layer, restrict to the
13 source records with dates/formalization overlapping 1–100 CE, or deliberately
show all dated periods in the extract. Neither the slider nor a road line maps
a biblical journey, political border, traffic, exact walking route, or
travel duration. Map coverage outline marks the data extract only.

## Evidence and licensing (data is not MIT code)
- **Itiner-e**, Brughmans, de Soto, Pažout & Bjerregaard Vahlstrup (2024),
  [official live export](https://itiner-e.org/route-segments/download),
  [attribution & CC BY 4.0](https://www.itiner-e.org/about),
  [license](https://creativecommons.org/licenses/by/4.0/).
  Retrieved Jan 1, 2027; NDJSON 17,211 records of multiple transport types;
  exact SHA-256 `01da9b3094bc00f57ffcfa9ae1ddecb94c23b3dd9e38119d48c611ae07ad290a`.
  The 2025 data paper [de Soto et al.](https://doi.org/10.1038/s41597-025-06140-z)
  documents certainty categories and serious chronology gaps (Table 2).
  Static Zenodo release access was rate limited, so this is the hash-identified
  **live export**, not a claim to have retrieved the static release.
  Source road IDs, author, bibliography, certainty, date/uncertainty fields,
  construction/formalization labels and digitized geometry are preserved, with
  the clipping transformation described below. Four geographic records
  (22245, 22246, 22361, 22423) lack bibliography in this export and are excluded.
  Sea lanes/ferries are excluded. Individual citation:
  [Itiner-e 6806](https://itiner-e.org/route-segment/6806), Adam Pažout,
  Caesarea Maritima–Legio, Vespasian (69–70 CE), source lower date 70 CE,
  lower-date uncertainty 1, bibliography Isaac and Roll 1982, TIR
  Iudaea-Palaestina, HA 120, HA 128. The certainty category is the source's
  geometry assessment, not an assertion that a person used this road.
- **Natural Earth** v5.0.0 tagged [road GeoJSON](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.0.0/geojson/ne_10m_roads.geojson)
  SHA-256 `66a0c7b438e92fd124822cc5921cfa11042f48c294ade5e0f03f2c6640fd0248`
  and [populated-place GeoJSON](https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.0.0/geojson/ne_10m_populated_places.geojson)
  SHA-256 `1e4eefe1107f27a7a1a0c119b99e0f9292b3c9d776f238da09f81820409ec6a6`,
  [public domain terms](https://www.naturalearthdata.com/about/terms-of-use/).
  The actual tagged global file contains generalized Near East road data
  (the download page includes older North America coverage notes); only 399
  terrestrial records from this regional extract are displayed. Source
  record indexes, RWDB IDs where present, types, rank and original
  modern names are retained; source index is scoped to this exact input hash.
  Road names and live current coverage are incomplete. No OSM/Google
  tiles, copied maps, or network basemap used. Both views reuse existing
  modern Natural Earth physical geometry and SRTM relief (existing credits).
- **Pleiades** [gazetteer reuse/attribution](https://pleiades.stoa.org/help/using-pleiades-data),
  [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
  Nine previously reviewed exact coordinates/details and citations are reused
  from `romanMapPlaces` (see existing [provenance](roman-atlas-provenance.md)).
  Six additional location point records are directly linked by the
  official Itiner-e export: Pella 678326, Scythopolis 678378, Sepphoris
  678387, Tiberias 678431, Gaza 687902 and Hebron 687915. Full source names,
  dates where present and exact place IDs preserved. Individual Pleiades
  pages currently present an access challenge, but each point, title, creator(s), date range and exact location ID was independently matched to the same published [pinned Pleiades dataset commit](https://github.com/isawnyu/pleiades.datasets/tree/b6a6790f71c45e4a4ef60fce296c506f28f458bf/data/json) used by the existing atlas. Hebron is an un-dated location (point rounded to six places in export). The exact six file SHA-256s are pinned by the offline extractor; the source card links each record and credits place/location creators. This is not a new precise archaeological identification. The first
  name component is the display label; alternate names may be later.
  Modern place markers are a separate 24 Natural Earth points, not
  automatically cross-mapped or geocoded to ancient places. For example,
  ancient Jerusalem and modern Jerusalem have different source identities
  and coordinates. Featured Scripture links are selected contextual passages
  only, not a complete mention index; no selected-edition fallback. In the integrated place-reference feature, only the independently reviewed ancient Pleiades Bethlehem identity 687856 receives the shared name-occurrence index in place of the separate featured card; modern and other ancient locations are not inferred by name.

## Extraction and bounds
`scripts/extract-road-atlas.py <directory-of-3-original-files-and-six-pleiades-json-records> <output.json>`
is an offline Python standard library tool. It refuses differing input hashes.
Geographic rectangle 34.2–36.8°E, 30.8–33.7°N. Linear rectangular clipping
retains source vertices and calculates intersection endpoints rounded to six
decimals; no new connections or interpolation outside existing source
segments. Numeric precision is not surveying accuracy. Output SHA-256
`cefaaacc0022ff1ad9ee10a810f42ff16ac6e6e8217ecb92d69b2fdd65f3e85c`,
532,857 bytes. 445 historical records, 399 modern, 24 modern places, 6 new
gazetteer points. The app validates strict schema, IDs, numeric ranges,
geometry bounds, text lengths and total vertices before displaying local
data. A corrupt/lost lazy chunk leaves the other atlas collections available.
No automatic source download, location permission, user GPS, map tile
requests, router, or external service.

Geometric certainty uses original solid (certain), dashed (conjectured),
and dotted (hypothetical) styles. The source documents lower/start and
upper/end dates plus uncertainty; `0`, null and 9999 are treated as unusable
years. The paper documents 9999 as missing; the live export also uses 0
and null. No year zero is inferred. Uncertainty fields are displayed separately: null not supplied, 9999 the documented unknown sentinel, numeric zero as the original source value with meaning not established (not silently converted to unknown or exact). Positive values preserve the paper’s possible earlier/later span in years. A date classification is a conservative
display aid: exact numeric first-century lower date, explicit simple CE
construction/formalization year/range overlapping 1–100 CE, or explicit
source range crossing the first century qualifies; other known later starts
or formalization or earlier termination are not shown in the default focus.
Undated records remain visibly faded; broad/missing dates do not establish
use in the first century. No exact reconstruction of the lifetime of Jesus,
and a later formalization does not disprove an older route. Modern map date
is the tagged dataset version, not an as-of-today road observation.

## Next periods
1. Independently audit a pinned static Itiner-e subset if accessible, and
   additional georeferenced sources for securely dated road developments.
2. Extend to the wider Roman world with spatial tiles of licensed source
   vectors, exact source/date records and fixed bounded assets. Historical
   coastlines/urban extent need independently dated, rights-cleared evidence.
3. Add ancient Near Eastern and other periods only via separately reviewed
   editions, explicit chronology uncertainty and actual geometry; keep
   current borders/places distinct, no historical territorial inference.

Mobile/desktop/browser evidence covers separate modes, fixed map center/zoom,
keyboard and real touch pinch, exact source ID selection, date filters,
selected-edition Study Back, 200% reflow, no foreign requests and cached
offline use. Native app and physical display/network acceptance are separate
release gates. The urgent fullscreen safe-area correction is independently
staged and must be integrated/retested on the final combined branch.
