#!/usr/bin/env python3
"""Synthetic bounded intake tests. No network or generated app assets."""
import hashlib
import json
import os
from pathlib import Path
import sys
import tempfile
import unittest

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'scripts'))
from tanakh_import import BOOKS, GROUPS, LOCK, VERSION, parse, read_source, split_verse, validate_book


def example(**overrides):
    document={'versionTitle':VERSION,'license':'Public Domain','title':'Genesis','language':'en','actualLanguage':'en',
        'sectionNames':['Chapter','Verse'],'categories':['Tanakh','Torah'],
        'versionSource':'http://opensiddur.org/2010/08/%D7%AA%D7%A0%D7%B4%D7%9A-the-holy-scriptures-a-new-translation-jps-1917/',
        'text':[['A synthetic  first verse.','Second.']]}
    document.update(overrides)
    raw=json.dumps(document).encode()
    entry={'bytes':len(raw),'sha256':hashlib.sha256(raw).hexdigest(),'chapterCounts':[2],'verses':2,'title':'Genesis'}
    return entry,raw


class Synthetic(unittest.TestCase):
    def test_lock_and_groups(self):
        lock=parse(LOCK.read_bytes())
        self.assertEqual(set(lock),set(BOOKS));self.assertEqual(len(BOOKS),39)
        self.assertEqual(sum(len(units) for _,units in GROUPS),24)
        self.assertEqual(sum(x['verses'] for x in lock.values()),23206)
        self.assertEqual(sum(len(x['chapterCounts']) for x in lock.values()),929)
        self.assertEqual(len({x['sha256'] for x in lock.values()}),39)
        self.assertEqual(sum(x['bytes'] for x in lock.values()),3645065)
    def test_text_and_native_ids(self):
        entry,raw=example(); result=validate_book('Gen',entry,raw)
        self.assertEqual(result['chapters'][0],[{'id':'Gen.1.1','text':'A synthetic  first verse.'},{'id':'Gen.1.2','text':'Second.'}])
    def test_digest_and_metadata(self):
        entry,raw=example()
        with self.assertRaisesRegex(ValueError,'digest'):validate_book('Gen',entry,raw[:-1]+b' ')
        for fields in [{'license':'CC-BY-NC'},{'versionTitle':'Other'},{'title':'Exodus'},{'actualLanguage':'he'},{'categories':['Tanakh','Prophets']},{'versionSource':'https://example.invalid'}]:
            with self.subTest(fields=fields),self.assertRaisesRegex(ValueError,'metadata'):
                validate_book('Gen',*example(**fields))
    def test_structure(self):
        for text in [[],[[1,'x']],[['x']],[['x','']],[['x','<script>bad</script>']]]:
            with self.subTest(text=text),self.assertRaises(ValueError):validate_book('Gen',*example(text=text))
    def test_repetitions(self):
        source='Test ending.<br><small>[Prior line.]</small>'
        self.assertEqual(split_verse('Mal.3.24',source),{'id':'Mal.3.24','text':'Test ending.','closingRepetition':'[Prior line.]'})
        for native,value in [('Gen.1.1',source),('Mal.3.24','test'),('Mal.3.24','  <br><small>[Prior.]</small>'),('Mal.3.24','Text.<br><small>[ ]</small>'),('Mal.3.24',source+'<a>x</a>'),('Gen.1.1','x\x00'),('Gen.1.1','  ')]:
            with self.subTest(native=native,value=value),self.assertRaises(ValueError):split_verse(native,value)
    def test_duplicate_keys_and_invalid_json(self):
        for raw in [b'{"license":"Public Domain","license":"other"}',b'{"x": NaN}', b'{"x":"\xff"}']:
            with self.subTest(raw=raw),self.assertRaises((ValueError,UnicodeError)):parse(raw)
    def test_regular_input_only(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp); file=root/'Gen.json'; file.write_bytes(b'abc')
            self.assertEqual(read_source(root,'Gen',3),b'abc')
            with self.assertRaises(ValueError):read_source(root,'Gen',2)
            other=root/'other'; os.link(file,other)
            with self.assertRaises(ValueError):read_source(root,'Gen',3)
            other.unlink(); file.unlink(); other.write_bytes(b'abc'); file.symlink_to(other)
            with self.assertRaises(ValueError):read_source(root,'Gen',3)
            file.unlink(); os.mkfifo(file)
            with self.assertRaises(ValueError):read_source(root,'Gen',3)
            file.unlink(); real=root/'real'; real.mkdir(); (real/'Gen.json').write_bytes(b'abc'); alias=root/'alias';alias.symlink_to(real,target_is_directory=True)
            with self.assertRaises(OSError):read_source(alias,'Gen',3)


if __name__=='__main__':unittest.main()
