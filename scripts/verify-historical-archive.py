"""Read-only verification of fixed source snapshots against archived extracts.

Run with a directory containing the exact download filenames listed in manifest.
No network access, no write mode. Source snapshots are not app assets.
"""
import argparse
import hashlib
import json
import re
from pathlib import Path
from html.parser import HTMLParser
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1] / "documents" / "historical"

def digest(b):
    return hashlib.sha256(b).hexdigest()

def snapshot(directory, item):
    name = item["sourceFile"]
    if not re.fullmatch(r"[A-Za-z0-9.-]+", name):
        raise ValueError("Invalid source filename")
    path = directory / name
    if path.is_symlink() or not path.is_file() or path.stat().st_size > 4_000_000:
        raise ValueError("Unexpected source object")
    raw = path.read_bytes()
    if digest(raw) != item["sourceSha256"]:
        raise ValueError("Wrong source snapshot: " + name)
    return raw.decode("utf-8")

class Paragraphs(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.paragraphs = []
        self.in_p = False

    def handle_starttag(self, tag, attrs):
        if tag == "p":
            if self.in_p:
                raise ValueError("Unexpected nested paragraph")
            self.paragraphs.append([])
            self.in_p = True

    def handle_endtag(self, tag):
        if tag == "p":
            self.in_p = False

    def handle_data(self, text):
        if self.in_p:
            self.paragraphs[-1].append(text)

def extract(source, item):
    kind = item["extraction"]
    if kind == "source-lines":
        lines = source.splitlines(keepends=True)
        start, end = item["sourceLines"]
        body = "".join(lines[start-1:end]).replace("\r\n", "\n").strip("\n") + "\n"
    elif kind == "tei-chapter":
        if "<!DOCTYPE" in source or "<!ENTITY" in source:
            raise ValueError("Unexpected XML entity declarations")
        ns = {"t":"http://www.tei-c.org/ns/1.0"}
        root = ET.fromstring(source)
        chapters = root.findall(".//t:div[@subtype='book'][@n='15']/t:div[@subtype='chapter'][@n='44']", ns)
        if len(chapters) != 1:
            raise ValueError("Ambiguous chapter")
        body = "\n\n".join("".join(p.itertext()).strip() for p in chapters[0].findall("t:p", ns)) + "\n"
    elif kind == "philo-html-chapter":
        start = source.index(">XXXVIII.\n")
        stop = source.index(">XXXIX.\n", start)
        parser = Paragraphs()
        parser.feed(source[source.rfind("<p ", 0, start):source.rfind("<p ", 0, stop)])
        body = "\n\n".join("".join(p).replace("\u200b", "").strip() for p in parser.paragraphs) + "\n"
        if len(parser.paragraphs) != 3 or not body.startswith("XXXVIII.\n"):
            raise ValueError("Unexpected Philo chapter")
    else:
        raise ValueError("Unknown extraction method")
    return body.encode("utf-8")

def license_footer(source):
    # The archive retains the exact license from each named transcription.
    first = source.index("START: FULL LICENSE") if "START: FULL LICENSE" in source else source.index("THE FULL PROJECT GUTENBERG LICENSE")
    return re.sub(r"(?m)^[ \t]+$", "", source[first:].replace("\r\n", "\n")).strip("\n").encode("utf-8") + b"\n"

def verify(directory):
    manifest = json.loads((ROOT / "manifest.json").read_text())
    for item in manifest["documents"]:
        source = snapshot(directory,item)
        body = extract(source,item)
        path = ROOT / item["path"]
        if not re.fullmatch(r"[a-z-]+/[a-z0-9-]+\.txt",item["path"]):
            raise ValueError("Unexpected archive path")
        archived = path.read_bytes()
        if archived[item["bodyByteStart"]:item["bodyByteEnd"]] != body:
            raise ValueError("Source mismatch: " + item["id"])
        if item.get("gutenberg"):
            footer = license_footer(source)
            if archived[-len(footer):] != footer:
                raise ValueError("Source license mismatch")
    print(f"Verified {len(manifest['documents'])} historical extracts against fixed source snapshots.")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source_directory",type=Path)
    verify(parser.parse_args().source_directory)
