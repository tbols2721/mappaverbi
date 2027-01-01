import copy
import hashlib
import json
from pathlib import Path
import stat
import tempfile
import unittest
import zipfile
from published_audit import identify, extract, REPO_ID, CHECK_WORKFLOW

SOURCE = "a" * 40
RUN = 123
def fixtures():
    run = dict(id=RUN, path=CHECK_WORKFLOW, head_sha=SOURCE, head_branch="main", event="push",
               status="completed", conclusion="success", repository={"id":REPO_ID},head_repository={"id":REPO_ID})
    jobs = {"total_count":2,"jobs":[dict(name=name,head_sha=SOURCE,run_id=RUN,status="completed",conclusion="success")
                    for name in ("test","CodeQL source analysis")]}
    artifact = dict(name="mappaverbi-site-"+SOURCE,id=42,expired=False,size_in_bytes=123,digest="sha256:"+"b"*64,
                    workflow_run=dict(id=RUN,head_sha=SOURCE,head_branch="main",head_repository_id=REPO_ID,repository_id=REPO_ID))
    return run,jobs,{"total_count":1,"artifacts":[artifact]}

class PublishedAuditTest(unittest.TestCase):
    def test_exact_identity(self):
        self.assertEqual(identify(SOURCE,RUN,*fixtures()),dict(id=42,size=123,sha256="b"*64,source=SOURCE))
    def test_reject_wrong_run(self):
        for key,value in [("event","pull_request"),("head_sha","c"*40),("head_branch","other"),
                          ("conclusion","failure"),("path",".github/workflows/mobile.yml"),("status","in_progress"),
                          ("head_repository",{"id":1}),("repository",{"id":1}),("id",RUN+1)]:
            run,jobs,artifacts=fixtures();run[key]=value
            with self.subTest(key=key),self.assertRaises(ValueError):identify(SOURCE,RUN,run,jobs,artifacts)
    def test_reject_missing_failed_or_duplicate_jobs(self):
        for mutation in ("missing","duplicate","incomplete-page","failure","wrong-source","wrong-run","skipped"):
            run,jobs,artifacts=fixtures()
            if mutation=="missing":
                jobs["jobs"].pop();jobs["total_count"]=1
            elif mutation=="duplicate":
                jobs["jobs"].append(jobs["jobs"][0]);jobs["total_count"]=3
            elif mutation=="incomplete-page":jobs["total_count"]=101
            elif mutation=="wrong-source":jobs["jobs"][0]["head_sha"]="c"*40
            elif mutation=="wrong-run":jobs["jobs"][0]["run_id"]=RUN+1
            else:jobs["jobs"][0]["conclusion"]=mutation
            with self.subTest(mutation=mutation),self.assertRaises(ValueError):identify(SOURCE,RUN,run,jobs,artifacts)
    def test_reject_missing_expired_ambiguous_or_wrong_artifact(self):
        for key,value in [("name","other"),("expired",True),("digest",None),("size_in_bytes",129*1024*1024),
                          ("workflow_run",{"id":RUN}),("id","42")]:
            run,jobs,artifacts=fixtures();artifacts["artifacts"][0][key]=value
            with self.subTest(key=key),self.assertRaises(ValueError):identify(SOURCE,RUN,run,jobs,artifacts)
        run,jobs,artifacts=fixtures();artifacts["artifacts"]*=2;artifacts["total_count"]=2
        with self.assertRaises(ValueError):identify(SOURCE,RUN,run,jobs,artifacts)
        run,jobs,artifacts=fixtures();artifacts["total_count"]=2
        with self.assertRaises(ValueError):identify(SOURCE,RUN,run,jobs,artifacts)
    def archive(self, root, extra=None, wrong_marker=False, missing=None):
        archive=root/"site.zip"
        with zipfile.ZipFile(archive,"w") as z:
            for name,data in {".nojekyll":b"","index.html":b"<html>", "sw.js":b"worker",
                              "assets/script-abcdefgh.js":b"x",
                              "release.json":json.dumps({"name":"Mappa Verbi","source":("c"*40 if wrong_marker else SOURCE)})}.items():
                if name != missing:z.writestr(name,data)
            if extra:extra(z)
        b=archive.read_bytes()
        return archive,dict(id=42,size=len(b),sha256=hashlib.sha256(b).hexdigest(),source=SOURCE)
    def test_extract_exact_and_fail_closed_digest(self):
        with tempfile.TemporaryDirectory() as d:
            root=Path(d);archive,meta=self.archive(root);output=root/"dist"
            bad=copy.copy(meta);bad["sha256"]="0"*64
            with self.assertRaises(ValueError):extract(archive,bad,output)
            self.assertFalse(output.exists())
            extract(archive,meta,output)
            self.assertEqual((output/"assets/script-abcdefgh.js").read_bytes(),b"x")
            with self.assertRaises(ValueError):extract(archive,meta,output)
    def test_reject_embedded_nul_in_local_and_central_names(self):
        # ZipInfo's constructor normalizes NUL on write, so patch both
        # same-length raw local/central names after writing a valid fixture.
        with tempfile.TemporaryDirectory() as d:
            root=Path(d);archive,meta=self.archive(root,extra=lambda z:z.writestr("assets/visible.jsXX",b"x"))
            raw=archive.read_bytes()
            original=b"assets/visible.jsXX";malformed=b"assets/visible.js\x00X"
            self.assertEqual(raw.count(original),2)
            raw=raw.replace(original,malformed)
            archive.write_bytes(raw);meta["sha256"]=hashlib.sha256(raw).hexdigest()
            with zipfile.ZipFile(archive) as z:
                info=next(x for x in z.infolist() if x.orig_filename.startswith("assets/visible"))
                self.assertEqual(info.orig_filename,"assets/visible.js\x00X")
                self.assertEqual(info.filename,"assets/visible.js")
            with self.assertRaisesRegex(ValueError,"truncated or normalized"):extract(archive,meta,root/"dist")
            self.assertFalse((root/"dist").exists())
    def test_reject_traversal_link_duplicate_wrong_marker_incomplete(self):
        def link(z):
            info=zipfile.ZipInfo("assets/link");info.create_system=3
            info.external_attr=(stat.S_IFLNK | 0o777)<<16;z.writestr(info,"/tmp")
        cases=[dict(extra=lambda z:z.writestr("../outside","bad")),dict(extra=link),
               dict(extra=lambda z:z.writestr("assets","bad")),
               dict(extra=lambda z:z.writestr("assets/../inside","bad")),
               dict(extra=lambda z:z.writestr("/outside","bad")),
               dict(wrong_marker=True),dict(missing="sw.js")]
        for kw in cases:
            with tempfile.TemporaryDirectory() as d:
                root=Path(d);archive,meta=self.archive(root,**kw);out=root/"dist"
                with self.subTest(kw=kw),self.assertRaises(ValueError):extract(archive,meta,out)
                self.assertFalse(out.exists())

if __name__ == "__main__":
    unittest.main()
