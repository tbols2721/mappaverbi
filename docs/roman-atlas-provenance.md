# Roman Atlas data provenance

This independent, offline view provides 30 selected places, 15 regional label
anchors, three chronological study contexts, and three selected waypoint
lists. It is not an ancient survey, a historical border reconstruction, or a
complete itinerary. The base geography is the app's existing modern physical
map, not an assertion that the coastline, harbors or rivers had the same
shape in antiquity.

## Source, attribution and modifications

Place coordinates and selected descriptive metadata are derived from
[Pleiades: a gazetteer of past places](https://pleiades.stoa.org/), a joint
project of the Institute for the Study of the Ancient World (New York
University) and the Ancient World Mapping Center (University of North
Carolina at Chapel Hill). Source data copyright the creators/contributors;
licensed [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
See [Pleiades credits](https://pleiades.stoa.org/credits) and
[download and reuse terms](https://pleiades.stoa.org/downloads).

- Source edition: [Pleiades datasets v4.1](https://github.com/isawnyu/pleiades.datasets/releases/tag/v4.1),
  published 28 May 2025; immutable Git revision
  `b6a6790f71c45e4a4ef60fce296c506f28f458bf`, reviewed 1 January 2027.
- Each of the 30 gazetteer source records has the original creator names,
  canonical Pleiades URI, pinned per-place JSON archive link and SHA-256 of
  exact archived content. The live pages may require a browser challenge;
  the official archive provides reproducible access without live scraping.
- Source files checked against Git blob identities:
  `data/gis/places.csv` (`03bf26952b79f09000125d37a79c4ebb2191b658`);
  `data/gis/location_points.csv` (`e60d583320582b6ff2c5c5a33f3d30b1b8e11d65`);
  `data/gis/location_polygons.csv` (`01dd6f094b19a1b9de3d4ca61d01c1a7bb36c909`).
- Only a small extract of place titles, representative coordinates, source
  location identifiers, dated association, source-reported precision and
  accuracy metadata, and attribution are retained in
  [atlasRomanData.js](../src/atlasRomanData.js). The selection, renamed display
  labels, time-period groupings, biblical links, original contextual
  descriptions, regional label anchors and waypoint lists are editorial
  modifications. No gazetteer prose, map images, full original records,
  polygons or copyrighted cartography are bundled. The CC BY 3.0 notice
  covers the extracted Pleiades data, not the entire application.

## Reading coordinate evidence

A place can have multiple published locations or a representative point
without a discrete published location. We use the full archived record
together with its GIS tables, not merely a modern city search.

- **Dated gazetteer location (21):** an individual Pleiades representative
  Point with source association marked `certain`, location identifier
  and broad source time bounds including the study period. Dates describe
  the location record's assigned time span, not the date of the biblical
  event. The source accuracy radius is recorded as metadata, not a measured
  uncertainty circle for the historical event.
- **Gazetteer representative point (4):** a place-level representative
  coordinate on the source record. The source may preserve an undated point
  or a line/polygon location; we do not manufacture a dated point or claim
  a particular original structure. For Tarsus, Perga, Corinth and Ephesus,
  the record's representative coordinate is retained and the specific
  location metadata remains null.
- **Rough city/island representative point (4):** Athens, Rome, Syracuse
  and Malta have a rough location precision in the gazetteer release.
  No individual location record is selected. Malta is an island orientation
  point, not a shipwreck site.
- **Modern geographic reference (1):** Fair Havens uses the archive's
  modern GeoNames-linked bay point (1700–2100 CE), not a surveyed ancient
  harbor; it is treated as a modern reference for the traditional name.

The Roman view preserves its own source coordinates and must not silently
modify the existing Atlas place list, location data, links or storage.
For example, the source-backed Lystra Roman marker differs from the older
overview coordinate. Regional label positions are independently authored
screen-placement anchors only; they are not source-derived ancient borders.

## Time contexts and biblical waypoints

- Herodian-era settings: Gospel birth narratives and Josephus
  [Antiquities 17](https://penelope.uchicago.edu/josephus/ant-17.html),
  with chronology qualified. The map does not resolve inconsistencies
  between historical dating and narrative accounts.
- Tiberian period: [Luke 3](https://bible.usccb.org/bible/luke/3),
  [Josephus Jewish War 2](https://penelope.uchicago.edu/josephus/war-2.html)
  and [Antiquities 18](https://penelope.uchicago.edu/josephus/ant-18.html)
  distinguish Roman Judea and Herodian tetrarchies. No exact borders plotted.
- Acts/Paul: [Antiquities 20](https://penelope.uchicago.edu/josephus/ant-20.html)
  contextualizes Roman administration after Agrippa I. The text-selected
  waypoints refer to Acts 13–14, 16–18 and 27–28, in narrative order with
  omitted intermediate sites explicitly acknowledged. They are not
  geographic routes, durations or reconstructed ship positions. English
  edition names can vary, e.g. Myra/Lystra in Lycia at Acts 27:5.

All Scripture links are chapter or verse navigation into the existing corpus,
not copies of the linked USCCB text. No new corpus, scriptural translation,
audio, map tile service or remote network call is required at runtime.
The historical references and UNESCO Appian Way record are link-only.

## Exclusions

Do not label 117 CE empire extent or 200 CE province polygons as Jesus-period
or Pauline borders. The [AWMC GeoJSON repository](https://github.com/AWMC/geodata)
has ODbL-licensed later-period layers and other historical layers. It has
no first-century 14/69 CE province file in its current political-shading
directory. Separate ArcGIS copies of 14/69 CE layers had no explicit reuse
license or attribution in their public item metadata. No such outlines are
included. [Itiner-e](https://www.itiner-e.org/about) offers CC BY 4.0 Roman
road data, but no exact first-century road or individual journey geometry
is implied or imported here. A future evidence-labelled roads overlay must
verify chronology and segment certainty separately.
