# Versevale

[Open Versevale](https://tbols2721.github.io/versevale/) to read Scripture, pray the Rosary and study the early Church in its Roman setting. This independent Catholic study tool runs in your browser without an account.

## Apostles and witnesses

Select **Apostles** and choose a person from the dropdown. The 22 profiles cover the original Twelve, Matthias, Paul, Barnabas and seven women in the Gospels and Acts. See [Matthew 10](https://bible.usccb.org/bible/matthew/10), [Acts 1](https://bible.usccb.org/bible/acts/1), [Acts 14](https://bible.usccb.org/bible/acts/14) and [Benedict XVI on women at the service of the Gospel](https://www.vatican.va/content/benedict-xvi/en/audiences/2007/documents/hf_ben-xvi_aud_20070214.html).

- Open [Peter](https://tbols2721.github.io/versevale/#apostles/peter) and compare his Gospel story with the testimony of early Christian writers under **History**.
- On [Mary’s map](https://tbols2721.github.io/versevale/#apostles/mary/map), choose Ephesus. The pin represents the council of 431. Map symbols distinguish Scripture, later tradition and historical context. A place associated with a person does not establish a travel route.
- Read [Mary Magdalene’s Gospel passages](https://tbols2721.github.io/versevale/#apostles/magdalene/scripture) alongside [Mary of Bethany’s](https://tbols2721.github.io/versevale/#apostles/bethany/scripture). See the [2021 decree](https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2021/02/02/210202c.html) on the Bethany siblings.
- Open [Paul’s sources](https://tbols2721.github.io/versevale/#apostles/paul/sources) for Church teaching, historical texts, books and scholarship. Entries indicate what a source can help you investigate. External books and papers may require library access.
- Use **Copy link** to share a person and section. Reading notes and bookmarks stay private to the browser profile.

Profiles, maps and Bible text are included in the offline library. External references require a connection. Map locations are approximate. For geographic research, consult [Pleiades](https://pleiades.stoa.org/) and [OpenBible](https://www.openbible.info/geo/).

## Start with St. Leo the Great

1. Open **History → St. Leo and the Tome**. Select **I. How do you test a teaching?**
2. Read [Psalm 35:4 in the Douay–Rheims](https://tbols2721.github.io/versevale/#Ps.35.4/drc). Consider which sources Leo asks a teacher to consult.
3. Switch from **Study guide** to **Letter text**. Select a footnote number to read the translator’s note. Each of the six sections has its own guide and progress marker.
4. Return to the Tome and select **Leo’s world** to locate Rome, Constantinople and Chalcedon. Select **Chalcedon** in the Tome overview to see how the council received the letter in 451.

The letter and notes use [Charles Lett Feltoe’s 1895 translation](https://github.com/kyle-mirich/church-fathers-schaff-set/blob/7297825d520102f640c86b5798282e7570456c68/ccel_fathers_complete/downloads/NPNF2_12/NPNF2_12.txt). The guides are separate editorial commentary. For context, see [Benedict XVI on Leo](https://www.vatican.va/content/benedict-xvi/en/audiences/2008/documents/hf_ben-xvi_aud_20080305.html) and the [proceedings of Chalcedon](https://www.newadvent.org/fathers/3811.htm).

## Explore and pray

- Select the **sunrise** for reading plans, the day’s suggested mysteries, [Mass readings from the USCCB](https://bible.usccb.org/) and study paths linked to the [Catechism](https://www.vatican.va/content/catechism/en.html).
- Press `/` to search for words or a reference such as `2 Maccabees 12:46`. Use the arrow keys or swipe to change verses. Select **Compare** to see a second edition.
- Open **Rosary** to pray in English or Latin. Choose from all 20 mysteries and resume at your last step. See the [USCCB prayer order](https://www.usccb.org/how-to-pray-the-rosary) and [Rosarium Virginis Mariae](https://www.vatican.va/content/john-paul-ii/en/apost_letters/2002/documents/hf_jp-ii_apl_20021016_rosarium-virginis-mariae.html).
- Search **Saints** by place or name. Dates are customary Roman observances. Local calendars can differ.
- In **Atlas**, select a place on the map or in the list. Nine layers connect places to Scripture, saints and events. Coastlines are modern, routes are schematic and the map omits political boundaries.

## Editions and sources

| Included edition | Language | Books |
| --- | --- | ---: |
| Douay–Rheims, Challoner revision (default) | English | 73 |
| Clementine Vulgate | Latin | 73 |
| Catholic Public Domain Version | English | 73 |
| King James Version | English | 66 |
| World English Bible | English | 66 |

Numbering follows each source. Parallel passages are approximate where editions divide chapters or verses differently. Check the surrounding chapter before citing a passage. Versevale claims no ecclesiastical approval.

See the [source directory](src/links.json) and [credits, data revisions and rights notices](public/NOTICES.txt). Special rights apply to the King James Version in the United Kingdom.

## Offline use and personal data

Stay connected on the first visit until **Settings → Offline reading** confirms readiness. External references require a connection. Listening depends on available speech voices.

Notes, bookmarks, prayer position and progress stay in the browser profile. Use **Journal → Backup → Export backup** before clearing site data or switching devices. Local records and JSON backups are unencrypted. Other users of the profile and scripts on the same web origin can read local records.

## Run locally

Use Node.js 20.19.x or 22.12.0 and later with npm. The repository includes the Scripture data, map geometry, fonts and artwork.

```sh
npm ci
npm run dev
```

To test and preview the production build, run these commands from the project root.

```sh
npm test
npm run build
npx playwright install chromium
npm run test:browser
npm run preview
```

The browser test starts its own preview server and saves screenshots in `test-results/`. Serve the contents of `dist/` over HTTPS or localhost to enable the offline worker.

## Rebuild the data (optional)

Use Python 3 with the standard library. Run the scripts from the project root. Both replace generated assets.

- For Scripture, put `DRC.csv`, `VulgClementine.csv` and `CPDV.csv` from [Scrollmapper](https://github.com/scrollmapper/bible_databases/tree/59b18c5af5845728c275d5b7178ad0d024172b1f/formats/csv) in an input directory. Copy the [Midvash](https://github.com/midvash/bible-data/tree/9586bd8228a747962df1ee8692730422fb7eb2ec/versions/en) folders `versions/en/kjv/books` and `versions/en/web/books` under the same directory, preserving those paths. Run `python3 scripts/pack.py /path/to/input` to write the 19 compressed files in `public/text/`. The script fills three gaps in the Challoner export documented in the credits.
- For the atlas, save [Natural Earth’s 1:50m land data](https://github.com/nvkelso/natural-earth-vector/blob/ca96624a56bd078437bca8184e78163e5039ad19/geojson/ne_50m_land.geojson) as `land.geojson` in the input directory. To retain the existing lake outlines, run `node -p 'JSON.stringify(require("./src/coast.json")[1].map(ring => [ring]))' > /path/to/input/water.json`. Run `python3 scripts/coast.py /path/to/input` to regenerate `src/coast.json`.
