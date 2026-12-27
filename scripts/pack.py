"""Repack the five editions from the data snapshots described in README."""
import csv
import gzip
import json
import sys
from pathlib import Path

root = Path(sys.argv[1])
out = Path("public/text")
out.mkdir(exist_ok=True)
codes = """Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh
Tob Jdt Esth Job Ps Prov Eccl Song Wis Sir Isa Jer Lam Bar Ezek Dan Hos Joel Amos
Obad Jonah Mic Nah Hab Zeph Hag Zech Mal 1Macc 2Macc Matt Mark Luke John Acts Rom
1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet
1John 2John 3John Jude Rev""".split()
titles = {}
data = {code: {} for code in codes}

def insert(code, chapter, verse, column, text):
    assert text.strip() and chapter > 0 and verse > 0
    lines = data[code].setdefault(chapter, {})
    row = lines.setdefault(verse, [None] * 5)
    assert row[column] is None
    row[column] = text

for column, version in enumerate(["DRC", "VulgClementine", "CPDV"]):
    mapping = {}
    with (root / (version + ".csv")).open(encoding="utf-8-sig", newline="") as stream:
        table = csv.reader(stream)
        next(table)
        for name, chapter, verse, text in table:
            if not text.strip():
                continue
            if name not in mapping:
                code = codes[len(mapping)]
                mapping[name] = code
                label = name.replace("III ", "3 ").replace("II ", "2 ").replace("I ", "1 ")
                label = label.replace("Revelation of John", "Revelation")
                assert titles.setdefault(code, label) == label
            insert(mapping[name], int(chapter), int(verse), column, text)
    assert len(mapping) == 73
assert titles["Matt"] == "Matthew" and titles["Ps"] == "Psalms"

# Three empty records in the DRC export, independently checked against the
# public-domain Challoner text. Keep their native verse numbers.
insert("1Kgs", 17, 19, 0, "And Elias said to her: Give me thy son. And he took him out of her bosom, and carried him into the upper chamber where he abode, and laid him upon his own bed.")
insert("Prov", 30, 29, 0, "There are three things, which go well, and the fourth that walketh happily:")
insert("Bar", 6, 37, 0, "They shall not pity the widow, nor do good to the fatherless.")

deutero = {"Tob", "Jdt", "Wis", "Sir", "Bar", "1Macc", "2Macc"}
for column, edition in enumerate(["kjv", "web"], 3):
    for code in codes:
        if code in deutero:
            continue
        path = root / "versions" / "en" / edition / "books" / (code + ".json")
        book = json.loads(path.read_text())
        assert book["book"] == code and book["version"] == edition
        for chapter in book["chapters"]:
            for v in chapter["verses"]:
                insert(code, chapter["chapter"], v["number"], column, v["text"])

books = []
for code in codes:
    chapters = data[code]
    rows = [[chapters[c][n] for n in range(1, max(chapters[c]) + 1)]
            for c in range(1, max(chapters) + 1)]
    books.append(dict(code=code, name=titles[code], chapters=rows))
print("Verses by edition", [sum(bool(row[i]) for b in books for ch in b["chapters"]
                                  for row in ch) for i in range(5)])
for i, start in enumerate(range(0, len(books), 4)):
    raw = json.dumps(books[start:start + 4], ensure_ascii=False, separators=(",", ":"))
    (out / f"{i}.gz").write_bytes(gzip.compress(raw.encode(), compresslevel=9, mtime=0))
