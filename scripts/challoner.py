"""Pack the historical Douay–Rheims chapter headings and annotations.

Run after pack.py. Pass the path to the ASCII 8300.txt snapshot. The original
English text is from the Challoner revision (1749–1752), transcribed from
multiple editions by Dennis McCarthy and Tad Book and prepared by David Widger.
The US catalogue identifies the work as public domain. Only the historical
headings and notes are included here, without the electronic edition's marks,
front matter, verse text, or boilerplate.

Catalogue: https://www.gutenberg.org/ebooks/8300
Source: https://github.com/GITenberg/The-Bible-Douay-Rheims-Complete--13-The-Challoner-Revision_8300/blob/master/8300.txt
Git blob: a37484e666923e5b47e3d1098c967e45a73519f0
Secondary witness for the missing headings below: https://drbo.org/chapter/
"""
import argparse
import gzip
import hashlib
import json
import re
from pathlib import Path

PUBLIC = Path(__file__).resolve().parents[1] / "public"
SHA256_LF = "4e7b484387a9996b9f742249e6081df32997a795a60c31f25c34512842284dfd"
CHAPTER = re.compile(r"^((?:[1-4] )?[A-Z][A-Za-z ]+) Chapter (\d+)\.?", re.M)
# The transcription sometimes uses a semicolon, full stop or lower-case L for 1.
VERSE = re.compile(r"^(?:\d+\s*[:;.]\s*)?([\dl]+)[.: ]+")
GAPS = {("Job", 25), ("Lam", 2), ("Lam", 3), ("Lam", 4), ("Hab", 3)}

# Short historical headings missing from this transcription. The source URL for
# each is https://drbo.org/chapter/<five-digit-book-and-chapter>.htm
# The headings for Joel 2 and 3 are excerpts.
HEADINGS = {
    "14032": "Sennacherib invadeth Juda: his army is destroyed by an angel. Ezechias recovereth from his sickness: his other acts.",
    "20001": "Job's virtue and riches. Satan by permission from God strippeth him of all his substance. His patience.",
    "20002": "Satan, by God's permission, striketh Job with ulcers from head to foot: his patience is still invincible.",
    "20003": "Job expresses his sense of the miseries of man's life, by cursing the day of his birth.",
    "20004": "Eliphaz charges Job with impatience, and pretends that God never afflicts the innocent.",
    "20005": "Eliphaz proceeds in his charge, and exhorts Job to acknowledge his sins.",
    "20006": "Job maintains his innocence, and complains of his friends.",
    "20007": "Job declares the miseries of man's life: and addresses himself to God.",
    "20008": "Baldad, under pretence of defending the justice of God, accuses Job, and exhorts him to return to God.",
    "20009": "Job acknowledges God's justice: although He often afflicts the innocent.",
    "20010": "Job laments his afflictions and begs to be delivered.",
    "34002": "The prophet foretells the terrible day of the Lord; exhorts sinners to a sincere conversion […]",
    "34003": "The Lord shall judge all nations in the valley of Josaphat.",
    "37004": "Jonas, repining to see that his prophecy is not fulfilled, is reproved by the type of the ivy.",
}


def source_text(path):
    text = path.read_text(encoding="ascii")
    if hashlib.sha256(text.encode()).hexdigest() != SHA256_LF:
        raise ValueError("Use the 8300.txt revision in this script's source notes.")
    text = text[:text.index("End of the Project Gutenberg")]
    text = text.replace("\n4 Kings 11\n", "\n4 Kings Chapter 11\n")
    text = text.replace("Ecclesiasticus Chapte 48", "Ecclesiasticus Chapter 48")
    # Lamentations 5 has its heading before the chapter number.
    text = text.replace("THE PRAYER OF JEREMIAS THE PROPHET\n\nLamentations Chapter 5",
                        "Lamentations Chapter 5\n\nThe prayer of Jeremias the prophet.")
    # One annotation runs directly into the verse (1 Tim 2:6).
    text = text.replace("in due times, a redemption for all.... He is",
                        "in due times.\n\na redemption for all... He is")
    return text.replace("Alleluia. 115:10.", "Alleluia.\n\n115:10.")


def chapter_parts(text):
    cuts = list(CHAPTER.finditer(text))
    for idx, heading in enumerate(cuts):
        nxt = cuts[idx + 1] if idx + 1 < len(cuts) else None
        part = text[heading.end():nxt.start() if nxt else None]
        if nxt and heading[1] != nxt[1]:
            # Exclude the next book title, description and any section preface.
            part = re.split(r"\n{4,}", part, maxsplit=1)[0]
        yield heading[1], int(heading[2]), [
            " ".join(p.split()) for p in re.split(r"\n\s*\n", part.strip()) if p.strip()
        ]


def normalize(s):
    # Match historical spelling variants and one misprint only for validation.
    value = re.sub("[^a-z]", "", s.lower())
    for old, new in (("josue", "joshua"), ("aggeus", "haggai"), ("jeremias", "jeremiah"),
                     ("jonas", "jonah"), ("habacuc", "habakkuk"), ("whenthonshalt", "whenthoushalt")):
        value = value.replace(old, new)
    return value


def parse(key, parts, verses):
    """Only accept notes after a verse verified in the reader's own DRC."""
    if key in {("2Chr", 32), ("Job", 25)}:
        # Each repeats the entire previous chapter under a new number.
        return ["", {}]
    intro, notes = [], {}
    verse = None
    for p in parts:
        match = VERSE.match(p)
        if match:
            verse = int(match[1].replace("l", "1"))
            if key == ("Ps", 147):
                # The transcription continues numbering from Psalm 146.
                verse -= 11
            witness = p[match.end():]
        elif key == ("Ps", 118) and p.isupper():
            continue  # Hebrew alphabet stanza headings
        elif verse is None:
            intro.append(p)
        elif (key, p) in {
            (("Job", 31), "The words of Job are ended."),
            (("Ps", 9), "(Psalm Chapter 10 according to the Hebrews.)"),
            (("Ps", 121), "I rejoiced at the things that were said to me: We shall go into the house of the Lord."),
        }:
            continue  # A colophon, a running heading, and the rest of a verse
        else:
            assert 1 <= verse <= len(verses) and verses[verse - 1][0], (key, verse)
            reader = normalize(verses[verse - 1][0])
            source = normalize(witness)
            assert reader[:16] == source[:16], (key, verse, reader[:32], source[:32])
            notes.setdefault(str(verse), []).append(p)
    return [" ".join(intro), notes]


def extract(text):
    books = [book for idx in range(19)
             for book in json.loads(gzip.decompress((PUBLIC / "text" / f"{idx}.gz").read_bytes()))]
    assert len(books) == 73
    data, names, missing = {}, {}, set()
    for name, chapter, parts in chapter_parts(text):
        if name not in names:
            names[name] = len(names)
        ix = names[name]
        book = books[ix]
        code = book["code"]
        key = (code, chapter)
        chapters = data.setdefault(code, [])
        assert chapter == len(chapters) + 1, key
        verses = book["chapters"][chapter - 1]
        assert any(row[0] for row in verses), key
        summary, notes = parse(key, parts, verses)
        ref = f"{ix + 1:02d}{chapter:03d}"
        if ref in HEADINGS:
            assert not summary
            summary = HEADINGS[ref]
        if code == "Prov" and 11 <= chapter <= 29:
            # Chapter 10 expressly introduces the entire twenty-chapter collection.
            summary = "[Proverbs 10–29] " + chapters[9][0]
        if code == "3John":
            # The one-chapter letter has only a book heading.
            summary = " ".join(text.split("THE THIRD EPISTLE OF ST. JOHN THE APOSTLE\n", 1)[1]
                               .split("3 John Chapter 1", 1)[0].split())
        if not summary:
            missing.add(key)
        chapters.append([summary, notes])
    assert missing == GAPS, missing
    assert len(data) == 73 and sum(map(len, data.values())) == 1334
    assert {k for k, chs in data.items() if not any(notes for _, notes in chs)} == {"Phlm"}
    return data


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("source", type=Path)
    data = extract(source_text(cli.parse_args().source))
    raw = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    assert not re.search(r"gutenberg|https?://|www\.", raw, re.I)
    packed = gzip.compress(raw.encode(), compresslevel=9, mtime=0)
    assert len(packed) < 800_000
    target = PUBLIC / "study" / "challoner-0.gz"
    target.parent.mkdir(exist_ok=True)
    target.write_bytes(packed)
    entries = [entry for book in data.values() for entry in book]
    print(len(data), "books,", sum(bool(s) for s, _ in entries), "headings,",
          sum(bool(notes) for _, notes in entries), "chapters with annotations,",
          sum(len(notes) for _, notes in entries), "annotated verses,",
          sum(len(a) for _, notes in entries for a in notes.values()), "paragraphs,",
          len(packed), "bytes")


if __name__ == "__main__":
    main()
