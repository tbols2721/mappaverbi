"""Run with python3 -B -m unittest discover -s tests -p original_language_import_test.py.
Fixtures named synthetic are deliberately not claimed to be source witnesses.
Set original-language source roots for immutable actual-source oracle.
"""
import hashlib
import importlib.util
import json
import os
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

ROOT=Path(__file__).resolve().parents[1]
SPEC=importlib.util.spec_from_file_location("source_import", ROOT/"scripts/original_language_import.py")
m=importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(m)


def xml_verse(body, ref="Obad.1.1"):
    return (f'<osis xmlns="{m.OSIS}"><osisText osisIDWork="OSHB" osisRefWork="Bible"><header/><div type="book" osisID="Obad"><chapter osisID="Obad.1"><verse osisID="{ref}">{body}</verse></chapter></div></osisText></osis>').encode()


def nodes(row):
    def walk(n):
        yield n
        for c in n["children"]:
            yield from walk(c)
    return [n for root in row["nodes"] for n in walk(root)]


class Synthetic(unittest.TestCase):
    def test_segment_and_variant_not_duplicate_running(self):
        data=xml_verse('<w id="31aaa" lemma="m" morph="HR/Sp3mp" type="x-ketiv">א/<seg type="x-small">ב</seg>ג</w><note type="variant"><catchWord>אבג</catchWord><rdg type="x-qere"><w id="31aab" lemma="m" morph="HR">ד</w></rdg></note><seg type="x-maqqef">־</seg><w id="31aac" lemma="b/123 a" morph="HR/Ncmsa">ה</w>')
        rows,stats=m.hebrew(data,"Obad",set())
        self.assertEqual(stats["runningWords"],2)
        self.assertEqual(stats["variantWords"],1)
        first=nodes(rows[0])[0]
        self.assertEqual(first["attrs"]["lemma"],"m")
        self.assertEqual(first["attrs"]["morph"],"HR/Sp3mp")
        self.assertEqual(first["children"][0]["tail"],"ג")
        self.assertEqual(nodes(rows[0])[-1]["attrs"]["lemma"],"b/123 a")
    def test_bad_xml(self):
        for raw in (
            b'<!DOCTYPE a [<!ENTITY evil "bad">]>'+xml_verse(""),
            xml_verse('<script/>'),
            xml_verse('<w id="31aaa" lemma="1" morph="HN">א</w><w id="31aaa" lemma="1" morph="HN">ב</w>'),
            xml_verse('<w id="31aaa" lemma="1" morph="HN" extra="bad">א</w>'),
            xml_verse('<w id="31aaa" lemma="1" morph="HN">א</w>',ref="Obad.2.1"),
            xml_verse('<w id="31aaa" morph="HN">א</w>'),
            xml_verse('<seg type="bad">־</seg>'),
        ):
            with self.subTest(raw=raw[:60]),self.assertRaises(ValueError):
                m.hebrew(raw,"Obad",set())
    def test_greek_separate_forms_and_gaps(self):
        rows,stats=m.greek("040101 N- ----NSM- α, α ά α\n040103 V- 3XAI-S-- β β β(ν) β\n".encode(),4)
        self.assertEqual(rows[0]["words"][0]["surface"],"α,")
        self.assertEqual(rows[0]["words"][0]["normalized"],"ά")
        self.assertEqual(stats["internalNumberGaps"],["John.1.2"])
        self.assertEqual(rows[1]["words"][0]["ordinal"],1)
    def test_greek_reject_malformed_and_out_of_order(self):
        for raw in (b"040101 bad -------- a a a a",b"040101 N- ----NSM- a a a",b"050101 N- ----NSM- a a a a",
                    b"040102 N- ----NSM- a a a a\n040101 N- ----NSM- a a a a"):
            with self.subTest(raw=raw),self.assertRaises(ValueError):
                m.greek(raw,4)
    def test_partial_mapping(self):
        raw=f'<verseMap xmlns="{m.MAP_NS}"><book osisID="Ps"><verse wlc="Ps.13.6!a" kjv="Ps.13.5" type="partial"/></book></verseMap>'.encode()
        self.assertEqual(m.verse_map(raw),[{"wlc":"Ps.13.6!a","kjv":"Ps.13.5","type":"partial"}])
        with self.assertRaises(ValueError):
            m.verse_map(raw.replace(b'partial',b'full'))
    def test_regular_file_and_links(self):
        with tempfile.TemporaryDirectory() as temp:
            root=Path(temp)
            (root/"a").write_bytes(b'hello')
            (root/"link").symlink_to(root/"a")
            self.assertEqual(m.bounded_read(root,"a"),b'hello')
            for path in ("link","../a","/etc/passwd"):
                with self.subTest(path=path),self.assertRaises((ValueError,OSError)):
                    m.bounded_read(root,path)
    def test_xml_tail_after_chunk_boundary(self):
        prefix=f'<osis xmlns="{m.OSIS}"><!--'
        suffix="--><w/>"
        raw=(prefix+"x"*(8192-len(prefix)-len(suffix))+suffix+"y"*4097+"</osis>").encode()
        self.assertEqual(raw[8192:8192+4097],b"y"*4097)
        with self.assertRaisesRegex(ValueError,"XML text too long"):
            m.xml(raw,m.OSIS)
        # The exact maximum at the same boundary is allowed.
        accepted=m.xml(raw[:8192]+b"y"*4096+b"</osis>",m.OSIS)
        self.assertEqual(len(accepted[0].tail),4096)
        # Exact independent-review reproducer: ordinary preceding nodes,
        # not comment padding, with the final word end at character 8192.
        head=f'<osis xmlns="{m.OSIS}">'
        fixed=head + ("<a>"+"x"*1000+"</a>")*7
        fill=8192-len(fixed)-len("<a></a><w>word</w>")
        review_raw=(fixed+"<a>"+"x"*fill+"</a><w>word</w>"+"x"*(m.MAX_FIELD+1)+"</osis>").encode()
        self.assertEqual(review_raw[8192:8192+4097],b"x"*4097)
        with self.assertRaisesRegex(ValueError,"XML text too long"):
            m.xml(review_raw,m.OSIS)

    def test_ancestor_symlink_fifo_and_path_replacement(self):
        with tempfile.TemporaryDirectory() as temp:
            p=Path(temp)
            real=p/"real";root=real/"source"
            root.mkdir(parents=True)
            (root/"file").write_bytes(b"test")
            (p/"alias").symlink_to(real,target_is_directory=True)
            with self.assertRaises((ValueError,OSError)):
                m.bounded_read(p/"alias"/"source","file")
            with self.assertRaises((ValueError,OSError)):
                m.directory_names(p/"alias"/"source")
            os.mkfifo(root/"pipe")
            with self.assertRaisesRegex(ValueError,"regular file"):
                m.bounded_read(root,"pipe")
            original=m.os.open
            def swap(path,*args,**kwargs):
                if str(path).startswith("/proc/self/fd/"):
                    (root/"file").rename(root/"old")
                    (root/"file").write_bytes(b"evil")
                return original(path,*args,**kwargs)
            with patch.object(m.os,"open",side_effect=swap),self.assertRaisesRegex(ValueError,"source changed"):
                m.bounded_read(root,"file")
            self.assertEqual((root/"old").read_bytes(),b"test")
            self.assertEqual((root/"file").read_bytes(),b"evil")
            def swap_directory(path,*args,**kwargs):
                if str(path).startswith("/proc/self/fd/"):
                    root.rename(real/"former")
                    root.mkdir()
                    (root/"file").write_bytes(b"evil")
                return original(path,*args,**kwargs)
            with patch.object(m.os,"open",side_effect=swap_directory),self.assertRaisesRegex(ValueError,"directory identity changed"):
                m.bounded_read(root,"file")

    def test_xml_limits(self):
        deep=(f'<osis xmlns="{m.OSIS}">'+"<x>"*12+"</x>"*12+"</osis>").encode()
        with self.assertRaises(ValueError):
            m.xml(deep,m.OSIS)
        with self.assertRaises(ValueError):
            m.xml(xml_verse("x"*(m.MAX_FIELD+1)),m.OSIS)
        with self.assertRaises(ValueError):
            m.utf8(b"x"*(m.MAX_FILE+1))
    def test_no_unicode_normalization(self):
        text="א\u05b1\u05b0"  # synthetic deliberately noncanonical combining order
        rows,_=m.hebrew(xml_verse(f'<w id="31aaa" lemma="1" morph="HN">{text}</w>'),"Obad",set())
        self.assertEqual(rows[0]["nodes"][0]["text"].encode(),text.encode())


@unittest.skipUnless(all(os.environ.get(x) for x in ("OSHB_FIXTURE_ROOT","MORPHGNT_FIXTURE_ROOT","SBL_RIGHTS_FIXTURE_ROOT")),"exact pinned source checkouts not supplied")
class ActualPinned(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.roots={"oshb":Path(os.environ["OSHB_FIXTURE_ROOT"]),
                   "morphgnt":Path(os.environ["MORPHGNT_FIXTURE_ROOT"]),
                   "sblRights":Path(os.environ["SBL_RIGHTS_FIXTURE_ROOT"])}
        cls.temp=tempfile.TemporaryDirectory()
        cls.manifest=m.import_sources(cls.roots,Path(cls.temp.name))
    @classmethod
    def tearDownClass(cls):
        cls.temp.cleanup()
    def read(self,kind,book):
        return json.loads((Path(self.temp.name)/f"{kind}-{book}.json").read_bytes())["verses"]
    def test_hash_mismatch_rejected_before_import(self):
        original=m.bounded_read
        def corrupt(root,rel):
            data=original(root,rel)
            return bytes([data[0]^1])+data[1:] if rel=="LICENSE.md" else data
        with patch.object(m,"bounded_read",side_effect=corrupt),self.assertRaisesRegex(ValueError,"source hash mismatch"):
            m.import_sources(self.roots)
    def test_exact_counts_and_assets(self):
        totals={"oshb":(39,23213,305507),"morphgnt":(27,7927,137554)}
        for k,(books,verses,words) in totals.items():
            d=self.manifest["sources"][k]["books"]
            self.assertEqual((len(d),sum(v["verses"] for v in d.values()),sum(v["runningWords"] for v in d.values())),(books,verses,words))
            for v in d.values():
                self.assertEqual(hashlib.sha256((Path(self.temp.name)/v["file"]).read_bytes()).hexdigest(),v["sha256"])
        h=self.manifest["sources"]["oshb"]["books"]
        self.assertEqual(sum(x["variantWords"] for x in h.values()),1278)
        self.assertEqual(sum(x["notes"] for x in h.values()),4499)
        self.assertEqual(sum(x["aramaicWords"] for x in h.values()),4948)
    def test_actual_oshb_variant_and_lemma_fields(self):
        obad={r["ref"]:r for r in self.read("oshb","Obad")}
        verse=obad["Obad.1.11"]
        words={n["attrs"]["id"]:n for n in nodes(verse) if n["tag"]=="w"}
        self.assertEqual(words["31B2d"]["attrs"]["morph"],"HNcmsc/Sp3ms")
        self.assertEqual(words["31B2d"]["attrs"]["type"],"x-ketiv")
        self.assertEqual(words["31ewe"]["attrs"]["morph"],"HNcmpc/Sp3ms")
        self.assertEqual(words["31B2d"]["attrs"]["lemma"],words["31ewe"]["attrs"]["lemma"])
        self.assertEqual(words["31C32"]["attrs"]["lemma"],"m")
        self.assertEqual(words["31C32"]["attrs"]["morph"],"HR/Sp3mp")
        seq=obad["Obad.1.7"]["nodes"]
        self.assertEqual([seq[0]["attrs"]["id"],seq[1]["attrs"]["type"],seq[2]["attrs"]["id"]],["31tKT","x-maqqef","31NRT"])
        self.assertIn("5971 a",[n["attrs"]["lemma"] for n in nodes(obad["Obad.1.13"]) if n["tag"]=="w"])
    def test_actual_john_and_gaps(self):
        rows=self.read("morphgnt","John")
        self.assertEqual(len(rows[0]["words"]),17)
        words=rows[0]["words"]
        self.assertEqual([w["ordinal"] for w in words if w["lemma"]==words[4]["lemma"]],[5,8,17])
        self.assertEqual([w["parse"] for w in words if w["ordinal"] in [3,9,15]],["3IAI-S--"]*3)
        refs=[r["ref"] for r in rows]
        self.assertEqual(refs[refs.index("John.7.52")+1],"John.8.12")
        self.assertEqual(len([w for w in rows[2]["words"] if "(" in w["normalized"]]),1)
        self.assertIn("Acts.8.37",self.manifest["sources"]["morphgnt"]["books"]["Acts"]["internalNumberGaps"])
    def test_actual_source_map(self):
        self.assertEqual((self.manifest["verseMap"]["full"],self.manifest["verseMap"]["partial"]),(1971,7))
        edges=json.loads((Path(self.temp.name)/self.manifest["verseMap"]["file"]).read_bytes())
        for a,b,kind in [("Gen.32.1","Gen.31.55","full"),("Joel.3.1","Joel.2.28","full"),("Ps.3.2","Ps.3.1","full"),("Ps.13.6!a","Ps.13.5","partial"),("Ps.13.6!b","Ps.13.6","partial")]:
            self.assertIn({"wlc":a,"kjv":b,"type":kind},edges)

if __name__=="__main__":
    unittest.main()
