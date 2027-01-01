#!/usr/bin/env python3
"""Offline, source-native OSHB 2.2 / MorphGNT 6.12 validation and scratch export.

No reader integration, mapping to translations, or network access.
"""
from __future__ import annotations

import argparse
import collections
from contextlib import ExitStack, contextmanager
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import sys
import tempfile
import xml.etree.ElementTree as ET

LOCK = Path(__file__).resolve().parents[1] / "docs/original-language-import/source-lock.json"
OSIS = "http://www.bibletechnologies.net/2003/OSIS/namespace"
MAP_NS = "http://www.APTBibleTools.com/namespace"
MAX_FILE = 4 * 1024 * 1024
MAX_TOTAL = 64 * 1024 * 1024
MAX_OUTPUT = 128 * 1024 * 1024
MAX_DEPTH = 12
MAX_NODES = 500_000
MAX_FIELD = 4096
MAX_VERSE_NODES = 256
MAX_ROWS = 100_000
BOOKS = "Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal".split()
GREEK = "Mt Mk Lk Jn Ac Ro 1Co 2Co Ga Eph Php Col 1Th 2Th 1Ti 2Ti Tit Phm Heb Jas 1Pe 2Pe 1Jn 2Jn 3Jn Jud Re".split()
GREEK_BOOKS = "Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev".split()
POS = {"A-", "C-", "D-", "I-", "N-", "P-", "RA", "RD", "RI", "RP", "RR", "V-", "X-"}
PARSE = re.compile(r"[123-][PIFAXY-][AMP-][IDSONP-][NGDAV-][SP-][MFN-][CS-]")
ID = re.compile(r"[0-9]{2}[A-Za-z0-9]{3}")
NATIVE = re.compile(r"([1-3]?[A-Za-z]+)\.([1-9][0-9]{0,2})\.([1-9][0-9]{0,2})(![a-z])?")
SEG_TYPES = {"x-maqqef", "x-sof-pasuq", "x-paseq", "x-samekh", "x-pe", "x-reversednun", "x-suspended", "x-large", "x-small"}
RULES = {
    "verse": ({"osisID"}, {"w", "seg", "note"}),
    "w": ({"id", "lemma", "morph", "n", "type"}, {"seg"}),
    "seg": ({"type", "subType"}, set()),
    "note": ({"type", "n"}, {"catchWord", "rdg"}),
    "catchWord": (set(), set()),
    "rdg": ({"type"}, {"w", "seg"}),
}
HEADER_RULES = {
    "header": (set(), {"revisionDesc", "work", "workPrefix"}),
    "revisionDesc": ({"resp"}, {"date", "p"}),
    "work": ({"osisWork", "{http://www.w3.org/XML/1998/namespace}lang"}, {"title","contributor","identifier","rights","refSystem","description","creator","publisher","source","date"}),
    "workPrefix": ({"path","osisWork"}, set()),
    "title": ({"type"}, set()), "contributor": ({"role"},set()),
    "identifier": ({"type"},set()), "rights": ({"type"},set()),
    "description": ({"resp"},set()), "creator": ({"role"},set()),
    **{s:(set(),set()) for s in ("date","p","refSystem","publisher","source")},
}


def need(condition, message):
    if not condition:
        raise ValueError(message)


def sha(data):
    return hashlib.sha256(data).hexdigest()


def stable_json(obj):
    return (json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(",", ":"), allow_nan=False) + "\n").encode("utf-8")


def identity(info):
    return (info.st_dev, info.st_ino, stat.S_IFMT(info.st_mode))


def file_snapshot(info):
    return (*identity(info), info.st_size, info.st_mtime_ns, info.st_ctime_ns)


@contextmanager
def directory_fd(path):
    """Open every path component without following a user-controlled symlink.

    Retain ancestor descriptors until the operation is complete; validate the
    original directory identities against each parent descriptor on exit.
    """
    path = Path(path)
    need(".." not in path.parts, "parent-traversal components refused")
    path = path.absolute()
    need(path.anchor == "/", "absolute POSIX path required")
    flags = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW | os.O_CLOEXEC
    with ExitStack() as stack:
        fd = os.open("/", flags)
        stack.callback(os.close, fd)
        chain = []
        for part in path.parts[1:]:
            parent = fd
            fd = os.open(part, flags, dir_fd=parent)
            stack.callback(os.close, fd)
            initial = os.fstat(fd)
            need(stat.S_ISDIR(initial.st_mode), "source ancestor must be directory")
            chain.append((parent, part, fd, identity(initial)))
        yield fd
        for parent, part, child, initial in chain:
            need(identity(os.fstat(child)) == initial and
                 identity(os.stat(part, dir_fd=parent, follow_symlinks=False)) == initial,
                 "source directory identity changed")


def directory_names(path):
    with directory_fd(path) as fd:
        return set(os.listdir(fd))


def bounded_read(root, rel):
    parts = Path(rel).parts
    need(parts and not Path(rel).is_absolute() and ".." not in parts, "invalid lock path")
    path = Path(root).joinpath(*parts)
    need(".." not in Path(root).parts, "parent-traversal components refused")
    need(hasattr(os, "O_PATH"), "Linux O_PATH required for regular-only descriptor reads")
    with directory_fd(path.parent) as parent:
        # O_PATH obtains a reference without opening a device or FIFO for I/O.
        # NOFOLLOW makes a final symlink itself (not its target) the descriptor.
        handle = os.open(path.name, os.O_PATH | os.O_NOFOLLOW | os.O_CLOEXEC, dir_fd=parent)
        with ExitStack() as stack:
            stack.callback(os.close, handle)
            info = os.fstat(handle)
            need(stat.S_ISREG(info.st_mode) and info.st_size <= MAX_FILE, "source must be bounded regular file")
            initial = file_snapshot(info)
            # Reopen the verified kernel-held regular inode, not the path.
            # Linux procfs provides the intentional descriptor link.
            fd = os.open(f"/proc/self/fd/{handle}", os.O_RDONLY | os.O_NONBLOCK | os.O_CLOEXEC)
            with os.fdopen(fd, "rb") as stream:
                need(file_snapshot(os.fstat(stream.fileno())) == initial, "source changed before read")
                data = stream.read(MAX_FILE+1)
                need(len(data) <= MAX_FILE and len(data) == info.st_size, "source length changed or over limit")
                need(file_snapshot(os.fstat(stream.fileno())) == initial and
                     file_snapshot(os.fstat(handle)) == initial and
                     file_snapshot(os.stat(path.name, dir_fd=parent, follow_symlinks=False)) == initial,
                     "source changed during read")
                return data


def utf8(data):
    need(len(data) <= MAX_FILE, "input too large")
    return data.decode("utf-8", errors="strict")


def xml(data, namespace):
    raw = utf8(data)
    need(not re.search(r"<!\s*(?:DOCTYPE|ENTITY)\b", raw, re.I), "DTD/entity declaration refused")
    # Bounded streaming preflight. End-event text or tails may not be
    # complete until subsequent chunks, so the final tree must be checked too.
    parser = ET.XMLPullParser(events=("start", "end"))
    depth = count = 0
    root = None
    for offset in range(0, len(raw), 8192):
        parser.feed(raw[offset:offset+8192])
        for event, node in parser.read_events():
            if event == "start":
                depth += 1
                count += 1
                if root is None:
                    root = node
                need(depth <= MAX_DEPTH and count <= MAX_NODES, "XML depth or node limit exceeded")
                need(node.tag.startswith("{" + namespace + "}"), "unexpected XML namespace")
                need(all(len(k) <= MAX_FIELD and len(v) <= MAX_FIELD for k,v in node.attrib.items()), "XML attribute too long")
            else:
                depth -= 1
                need(all(len(s or "") <= MAX_FIELD for s in (node.text, node.tail)), "XML text too long")
    parser.close()
    need(depth == 0 and root is not None, "unbalanced XML")
    # Reuse the completed tree rather than allocating a second parse.
    # Recheck all attributes, namespace, text and tails after all chunks.
    pending = [(root, 1)]
    final_count = 0
    while pending:
        node, depth = pending.pop()
        final_count += 1
        need(depth <= MAX_DEPTH and final_count <= MAX_NODES, "XML depth or node limit exceeded")
        need(node.tag.startswith("{" + namespace + "}"), "unexpected XML namespace")
        need(all(len(k) <= MAX_FIELD and len(v) <= MAX_FIELD for k,v in node.attrib.items()), "XML attribute too long")
        need(all(len(s or "") <= MAX_FIELD for s in (node.text, node.tail)), "XML text too long")
        pending.extend((child, depth+1) for child in node)
    need(final_count == count, "XML event/tree count mismatch")
    return root


def name(el):
    return el.tag.rsplit("}", 1)[-1]


def check(el, rules):
    t = name(el)
    need(t in rules, "unexpected element: " + t)
    attrs, children = rules[t]
    need(set(el.attrib) <= attrs and all(name(c) in children for c in el), "invalid schema element: " + t)
    for c in el:
        check(c, rules)


def tree(el):
    # Exact XML parsed character sequences, including word-internal segments and
    # mixed note content. Preserve whitespace; do not NFC-normalize or zip slash fields.
    return {"tag": name(el), "attrs": dict(el.attrib), "text": el.text or "",
            "tail": el.tail or "", "children": [tree(c) for c in el]}


def ref_tuple(ref, book):
    m = NATIVE.fullmatch(ref)
    need(m is not None and m.group(1) == book and m.group(4) is None, "invalid verse reference")
    return int(m.group(2)), int(m.group(3))


def hebrew(data, book, ids):
    root = xml(data, OSIS)
    need(name(root) == "osis" and len(root) == 1 and name(root[0]) == "osisText", "invalid OSHB root")
    need(set(root.attrib) <= {"{http://www.w3.org/2001/XMLSchema-instance}schemaLocation"}, "invalid OSHB root attributes")
    content = root[0]
    need(content.get("osisIDWork") == "OSHB" and content.get("osisRefWork") == "Bible" and set(content.attrib) <= {"osisIDWork","osisRefWork","{http://www.w3.org/XML/1998/namespace}lang"}, "invalid OSHB text attributes")
    need([name(c) for c in content] == ["header","div"], "invalid OSHB file structure")
    check(content[0], HEADER_RULES)
    div = content[1]
    need(div.attrib == {"type":"book","osisID":book}, "OSHB book mismatch")
    rows = []
    counts = collections.Counter()
    previous = (0, 0)
    for chapter in div:
        need(name(chapter) == "chapter" and set(chapter.attrib) == {"osisID"}, "invalid chapter")
        chref = chapter.attrib["osisID"]
        need(re.fullmatch(re.escape(book)+r"\.[1-9][0-9]{0,2}", chref), "invalid chapter reference")
        need(len(chapter) > 0, "empty chapter")
        for verse in chapter:
            check(verse, RULES)
            need(name(verse) == "verse" and set(verse.attrib) == {"osisID"}, "invalid verse")
            ref = verse.attrib["osisID"]
            loc = ref_tuple(ref, book)
            need(ref.rsplit(".",1)[0] == chref and loc > previous, "duplicate or out-of-order OSHB verse")
            previous = loc
            need(sum(1 for _ in verse.iter()) <= MAX_VERSE_NODES, "verse tree too large")
            for el in verse.iter():
                t = name(el)
                if t == "w":
                    key = el.get("id", "")
                    need(ID.fullmatch(key) and key not in ids, "missing or duplicate OSHB word ID")
                    ids.add(key)
                    need(bool(el.get("lemma")) and bool(el.get("morph")), "missing OSHB lemma or morphology")
                    need(el.get("type") in (None,"x-ketiv"), "unknown word variant")
                    need(bool("".join(el.itertext()).strip()), "empty OSHB word")
                    counts["allWords"] += 1
                    counts["aramaicWords"] += el.attrib["morph"].startswith("A")
                    counts["ketivWords"] += el.get("type") == "x-ketiv"
                elif t == "seg":
                    need(el.get("type") in SEG_TYPES and el.get("subType") in (None,"x-ketiv"), "unknown OSHB segment")
                    counts["segments"] += 1
                elif t == "note":
                    need(el.get("type") in (None,"variant","alternative","exegesis"), "unknown OSHB note")
                    counts["notes"] += 1
                elif t == "rdg":
                    need(el.get("type") in (None,"x-qere","x-accent"), "unknown OSHB reading")
                    counts["readings"] += 1
            counts["runningWords"] += sum(name(el) == "w" for el in verse)
            counts["verses"] += 1
            rows.append({"ref": ref, "nodes": [tree(el) for el in verse], "text": verse.text or ""})
    counts["variantWords"] = counts["allWords"] - counts["runningWords"]
    return rows, dict(counts)


def greek(data, number):
    book = GREEK_BOOKS[number-1]
    rows = []
    missing = []
    previous = None
    count = 0
    for line in utf8(data).splitlines():
        need(len(line) <= MAX_FIELD, "Greek row too long")
        parts = line.split()
        need(len(parts) == 7 and all(len(x) <= MAX_FIELD for x in parts), "invalid Greek row")
        ref, pos, parse, surface, stripped, normalized, lemma = parts
        need(re.fullmatch(r"[0-9]{6}", ref) and int(ref[:2]) == number and 0 < int(ref[2:4]) and 0 < int(ref[4:]), "invalid Greek reference")
        need(pos in POS and PARSE.fullmatch(parse), "unknown Greek POS or parse")
        native = f"{book}.{int(ref[2:4])}.{int(ref[4:])}"
        if ref != previous:
            need(previous is None or ref > previous, "duplicate or out-of-order Greek verse")
            if previous and previous[:4] == ref[:4]:
                missing.extend(f"{book}.{int(ref[2:4])}.{n}" for n in range(int(previous[4:])+1,int(ref[4:])))
            rows.append({"ref":native,"nativeCode":ref,"words":[]})
            previous = ref
        words = rows[-1]["words"]
        need(len(words) < MAX_VERSE_NODES, "Greek verse too large")
        words.append({"ordinal":len(words)+1,"pos":pos,"parse":parse,"surface":surface,
                      "stripped":stripped,"normalized":normalized,"lemma":lemma})
        count += 1
        need(count <= MAX_ROWS, "Greek row count exceeded")
    need(rows, "empty Greek book")
    return rows, {"verses":len(rows),"runningWords":count,"internalNumberGaps":missing}


def verse_map(data):
    root = xml(data, MAP_NS)
    need(name(root) == "verseMap" and not root.attrib, "invalid VerseMap root")
    edges = []
    seen = set()
    seen_books = set()
    for book in root:
        b = book.get("osisID")
        need(name(book) == "book" and set(book.attrib) == {"osisID"} and b in BOOKS and b not in seen_books, "invalid VerseMap book")
        seen_books.add(b)
        for edge in book:
            need(name(edge) == "verse" and len(edge) == 0 and set(edge.attrib) == {"wlc","kjv","type"}, "invalid VerseMap edge")
            a,z,t = edge.get("wlc"),edge.get("kjv"),edge.get("type")
            ma,mz = NATIVE.fullmatch(a),NATIVE.fullmatch(z)
            need(ma and mz and ma.group(1) == b and mz.group(1) == b and t in {"full","partial"}, "invalid VerseMap reference")
            need(t == "partial" or not (ma.group(4) or mz.group(4)), "full mapping cannot be subverse")
            need((a,z) not in seen, "duplicate VerseMap edge")
            seen.add((a,z))
            edges.append({"wlc":a,"kjv":z,"type":t})
    return edges


def expected_files():
    return {
       "oshb": {"LICENSE.md","README.md","wlc/VerseMap.xml",*(f"wlc/{b}.xml" for b in BOOKS)},
       "morphgnt": {"README.md",*(f"{n+60}-{b}-morphgnt.txt" for n,b in enumerate(GREEK,1))},
       "sblRights": {"LICENSE","README.md"},
    }


def import_sources(roots, output=None):
    lock = json.loads(LOCK.read_text(encoding="utf-8"))
    need(set(lock["sources"]) == set(expected_files()), "unexpected source set")
    for source, paths in expected_files().items():
        need(set(lock["sources"][source]["files"]) == paths, "unexpected lock file set")
    need(directory_names(Path(roots["oshb"])/"wlc") == {Path(p).name for p in expected_files()["oshb"] if p.startswith("wlc/")}, "unexpected OSHB source file")
    need({p for p in directory_names(roots["morphgnt"]) if p.endswith(".txt")} == {p for p in expected_files()["morphgnt"] if p.endswith(".txt")}, "unexpected Greek source file")
    total=0
    def read(source,rel):
        nonlocal total
        data=bounded_read(roots[source],rel)
        total+=len(data)
        need(total<=MAX_TOTAL, "aggregate input limit")
        file=lock["sources"][source]["files"][rel]
        need(len(data)==file["bytes"] and sha(data)==file["sha256"], "source hash mismatch: "+source+"/"+rel)
        return data
    notices = {}
    # Verify source notice bytes before parsing any text.
    for source in lock["sources"]:
        for rel in lock["sources"][source]["files"]:
            if rel in ("LICENSE","LICENSE.md","README.md"):
                notice = read(source,rel)
                notices[f"{source}-{Path(rel).name}"] = notice
    manifest={"schema":1,"sourceLockSha256":sha(LOCK.read_bytes()),"sources":{},
              "translationAlignment":"none","mappingScope":"WLC to KJV exception table only"}
    output_size=0
    def emit(rel,obj):
        nonlocal output_size
        data=stable_json(obj)
        output_size+=len(data)
        need(output_size<=MAX_OUTPUT,"aggregate output exceeds bound")
        if output is not None:
            (output/rel).write_bytes(data)
        return {"bytes":len(data),"sha256":sha(data)}
    ids=set()
    for kind in ("oshb","morphgnt"):
        entry={"revision":lock["sources"][kind]["revision"],"books":{}}
        manifest["sources"][kind]=entry
        for i,book in enumerate(BOOKS if kind=="oshb" else GREEK_BOOKS,1):
            if kind=="oshb":
                rows,counts=hebrew(read(kind,f"wlc/{book}.xml"),book,ids)
            else:
                rows,counts=greek(read(kind,f"{i+60}-{GREEK[i-1]}-morphgnt.txt"),i)
            rel=f"{kind}-{book}.json"
            entry["books"][book]={**counts,"file":rel,**emit(rel,{"schema":1,"source":kind,"revision":entry["revision"],"book":book,"verses":rows})}
    edges=verse_map(read("oshb","wlc/VerseMap.xml"))
    manifest["verseMap"]={"file":"oshb-kjv-exceptions.json","full":sum(e["type"]=="full" for e in edges),
        "partial":sum(e["type"]=="partial" for e in edges),**emit("oshb-kjv-exceptions.json",edges)}
    manifest["notices"]={key:{"bytes":len(data),"sha256":sha(data)} for key,data in sorted(notices.items())}
    manifest["rawBytes"]=total
    manifest["assetBytes"]=output_size
    if output is not None:
        for key,data in sorted(notices.items()):
            (output/key).write_bytes(data)
        (output/"manifest.json").write_bytes(stable_json(manifest))
        (output/"source-lock.json").write_bytes(LOCK.read_bytes())
    return manifest


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--oshb",required=True,type=Path)
    parser.add_argument("--morphgnt",required=True,type=Path)
    parser.add_argument("--sbl-rights",required=True,type=Path)
    parser.add_argument("--output",type=Path,help="new empty scratch directory, outside any repository")
    args=parser.parse_args()
    roots={"oshb":args.oshb,"morphgnt":args.morphgnt,"sblRights":args.sbl_rights}
    try:
       if args.output:
           need(not args.output.exists() and not args.output.is_symlink(),"output must not exist")
           parent=args.output.parent.resolve(strict=True)
           need(not any((p/".git").exists() for p in (parent,*parent.parents)),"output inside a repository refused")
           with tempfile.TemporaryDirectory(prefix=".original-language-",dir=parent) as tmp:
               staged=Path(tmp)/"data"
               staged.mkdir()
               manifest=import_sources(roots,staged)
               # Atomic rename of a complete output; no pre-existing target replaced.
               args.output.mkdir()
               try:
                   staged.rename(args.output)
               except BaseException:
                   args.output.rmdir()
                   raise
       else:
           manifest=import_sources(roots)
       print(stable_json(manifest).decode("utf-8"),end="")
    except (ValueError,OSError,ET.ParseError,UnicodeError) as exc:
       print("original-language import rejected: "+str(exc),file=sys.stderr)
       return 1
    return 0

if __name__=="__main__":
    raise SystemExit(main())
