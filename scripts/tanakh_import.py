#!/usr/bin/env python3
"""Validate pinned public-domain JPS 1917 source-native inputs. No network or app writes."""
from __future__ import annotations

import argparse
from contextlib import ExitStack
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import sys
import unicodedata

from original_language_import import directory_fd, file_snapshot

LOCK = Path(__file__).resolve().parents[1] / 'docs/tanakh-import/source-lock.json'
VERSION = 'The Holy Scriptures: A New Translation (JPS 1917)'
GROUPS = (
    ('Torah', (('Genesis','Gen'),('Exodus','Exod'),('Leviticus','Lev'),('Numbers','Num'),('Deuteronomy','Deut'))),
    ('Prophets', (('Joshua','Josh'),('Judges','Judg'),('Samuel','1Sam','2Sam'),('Kings','1Kgs','2Kgs'),('Isaiah','Isa'),('Jeremiah','Jer'),('Ezekiel','Ezek'),('The Twelve','Hos','Joel','Amos','Obad','Jonah','Mic','Nah','Hab','Zeph','Hag','Zech','Mal'))),
    ('Writings', (('Psalms','Ps'),('Proverbs','Prov'),('Job','Job'),('Song of Songs','Song'),('Ruth','Ruth'),('Lamentations','Lam'),('Ecclesiastes','Eccl'),('Esther','Esth'),('Daniel','Dan'),('Ezra–Nehemiah','Ezra','Neh'),('Chronicles','1Chr','2Chr'))),
)
BOOKS = {code: group for group, units in GROUPS for _, *codes in units for code in codes}
REPEATS = {'Mal.3.24','Lam.5.22','Eccl.12.14'}
MAX_INPUT = 1_000_000
MAX_TOTAL = 5_000_000
MAX_OUTPUT = 10_000_000


def need(condition, message):
    if not condition:
        raise ValueError(message)


def unique(pairs):
    result = {}
    for key, value in pairs:
        need(key not in result, 'duplicate JSON member')
        result[key] = value
    return result


def parse(raw):
    return json.loads(raw.decode('utf-8', errors='strict'), object_pairs_hook=unique,
                      parse_constant=lambda _: (_ for _ in ()).throw(ValueError('non-finite JSON')))


def read_source(root, code, expected):
    need(code in BOOKS and type(expected) is int and 0 < expected <= MAX_INPUT, 'invalid source size or code')
    name = code + '.json'
    # Hold parent descriptors and open an already verified regular inode via
    # Linux O_PATH, never a FIFO/device or symlink. Reject multi-link files.
    with directory_fd(root) as parent, ExitStack() as stack:
        handle = os.open(name, os.O_PATH | os.O_NOFOLLOW | os.O_CLOEXEC, dir_fd=parent)
        stack.callback(os.close, handle)
        info = os.fstat(handle)
        need(stat.S_ISREG(info.st_mode) and info.st_nlink == 1 and info.st_size == expected, 'invalid source file')
        initial = file_snapshot(info)
        fd = os.open(f'/proc/self/fd/{handle}', os.O_RDONLY | os.O_NONBLOCK | os.O_CLOEXEC)
        with os.fdopen(fd, 'rb') as stream:
            need(file_snapshot(os.fstat(stream.fileno())) == initial, 'source changed before read')
            raw = stream.read(expected + 1)
            latest = os.stat(name, dir_fd=parent, follow_symlinks=False)
            need(len(raw) == expected and latest.st_nlink == 1 and
                 file_snapshot(latest) == initial and file_snapshot(os.fstat(handle)) == initial and
                 file_snapshot(os.fstat(stream.fileno())) == initial, 'source changed during read')
    return raw


def split_verse(native, value):
    need(isinstance(value, str) and value.strip() and len(value) <= 4096, 'invalid verse value')
    need(not any(unicodedata.category(ch) in ('Cc','Cf','Cs') and ch != '\n' for ch in value), 'unexpected control')
    if native in REPEATS:
        match = re.fullmatch(r'([^<>]+)<br><small>(\[[^<>]+\])</small>', value, re.DOTALL)
        need(match is not None and match.group(1).strip() and match.group(2)[1:-1].strip(),
             'required closing reading repetition absent or malformed')
        return {'id':native,'text':match.group(1),'closingRepetition':match.group(2)}
    need('<' not in value and '>' not in value, 'unexpected source markup')
    return {'id':native,'text':value}


def validate_book(code, entry, raw):
    need(len(raw) == entry['bytes'] and hashlib.sha256(raw).hexdigest() == entry['sha256'], 'source digest mismatch: '+code)
    d = parse(raw)
    need(type(d) is dict and d.get('versionTitle') == VERSION and d.get('license') == 'Public Domain' and
         d.get('title') == entry['title'] and d.get('language') == 'en' and d.get('actualLanguage') == 'en' and
         d.get('sectionNames') == ['Chapter','Verse'] and d.get('categories') == ['Tanakh',BOOKS[code]] and
         d.get('versionSource') == 'http://opensiddur.org/2010/08/%D7%AA%D7%A0%D7%B4%D7%9A-the-holy-scriptures-a-new-translation-jps-1917/', 'source metadata mismatch: '+code)
    chapters = d.get('text')
    need(type(chapters) is list and len(chapters) == len(entry['chapterCounts']), 'chapter count mismatch: '+code)
    output = []
    for chapter, (rows, count) in enumerate(zip(chapters, entry['chapterCounts']), 1):
        need(type(rows) is list and len(rows) == count and count > 0, 'verse count mismatch: '+code)
        output.append([split_verse(f'{code}.{chapter}.{verse}', value) for verse, value in enumerate(rows, 1)])
    need(sum(map(len, output)) == entry['verses'], 'total mismatch: '+code)
    return {'code':code,'name':entry['title'],'chapters':output}


def load(root, lock):
    need(set(lock) == set(BOOKS), 'locked 39 component book set required')
    need(sum(v['bytes'] for v in lock.values()) <= MAX_TOTAL, 'input total too large')
    books = []
    for code, group in BOOKS.items():
        entry = lock[code]
        need(entry['group'] == group and re.fullmatch('[a-f0-9]{64}', entry['sha256']) is not None, 'invalid lock')
        books.append(validate_book(code, entry, read_source(root,code,entry['bytes'])))
    verse_count = sum(len(ch) for b in books for ch in b['chapters'])
    chapter_count = sum(len(b['chapters']) for b in books)
    repeats = {row['id'] for b in books for ch in b['chapters'] for row in ch if 'closingRepetition' in row}
    need((len(books),chapter_count,verse_count,repeats) == (39,929,23206,REPEATS),'unexpected corpus totals')
    return {'schema':1,'edition':'jps1917','versionTitle':VERSION,'nativeReferenceSystem':'JPS 1917 as transcribed by Open Siddur / Sefaria','rights':'Public Domain','sourceLock':'docs/tanakh-import/source-lock.json','groups':[{'name':g,'books':[{'name':u,'components':codes} for u,*codes in units]} for g,units in GROUPS],'books':books}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source_dir',type=Path,help='directory of exact named source JSON snapshots, not a live service')
    parser.add_argument('--emit',action='store_true',help='emit deterministic native JSON to stdout only; no app integration')
    args=parser.parse_args()
    try:
        corpus=load(args.source_dir,parse(LOCK.read_bytes()))
        if args.emit:
            raw=(json.dumps(corpus,ensure_ascii=False,sort_keys=True,separators=(',',':'),allow_nan=False)+'\n').encode('utf-8')
            need(len(raw)<=MAX_OUTPUT,'output too large')
            sys.stdout.buffer.write(raw)
        else:
            print('JPS 1917: 39 component books, 24 traditional books, 929 chapters, 23206 native verses, 3 separate closing repetitions; no inferred translation crosswalk')
    except (OSError,ValueError,KeyError,TypeError,RecursionError) as error:
        print('Tanakh source validation failed: '+str(error),file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
