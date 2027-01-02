import copy
import io
import json
import unittest
import warnings
import zipfile
import changelog_policy as p

class ChangelogPolicyTests(unittest.TestCase):
    def setUp(self):
        self.config=p.config()
        self.version=self.config["current"]["versionCode"]
        self.meta={"source":"a"*40,"versionCode":self.version,"versionName":f"1.0.{self.version}"}
        self.payload=dict(schema=self.config["schema"],mode="release",source=self.meta["source"],sourceDate="2027-01-01",
                          versionCode=self.version,versionName=self.meta["versionName"],
                          current=self.config["current"],history=self.config["history"],preview=None,skippedVersions=self.config["skippedVersions"])

    def verify(self,payload=None,meta=None,mode="release",duplicate=False):
        data=io.BytesIO()
        with zipfile.ZipFile(data,"w") as z:
            if payload is not None:
                z.writestr(p.MEMBER,json.dumps(payload))
                if duplicate:
                    with warnings.catch_warnings():
                        warnings.simplefilter("ignore",UserWarning)
                        z.writestr(p.MEMBER,json.dumps(payload))
        with zipfile.ZipFile(data) as z:
            return p.verify_member(z,meta or self.meta,mode,source_date=lambda source:"2027-01-01",data=self.config)

    def test_current_exact(self):
        self.assertEqual(self.verify(self.payload),self.payload)
        for key,value in [("mode","fixture"),("source","b"*40),("versionCode",1044),("versionCode",float(self.version)),("sourceDate","2027-01-02"),("preview",self.config["current"]),("current",None),("history",[]),("skippedVersions",[])]:
            bad=copy.deepcopy(self.payload);bad[key]=value
            with self.subTest(key=key),self.assertRaises(ValueError): self.verify(bad)

    def test_missing_duplicate_and_pre_introduction(self):
        with self.assertRaises(ValueError): self.verify()
        with self.assertRaises(ValueError): self.verify(self.payload,duplicate=True)
        old=dict(self.meta,versionCode=1046,versionName="1.0.1046")
        self.assertIsNone(self.verify(meta=old))
        with self.assertRaises(ValueError): self.verify(self.payload,meta=old)
        with self.assertRaises(ValueError): self.verify(meta=old,mode="fixture")

    def test_fixture_never_claims_public_release(self):
        old=dict(self.meta,versionCode=1046,versionName="1.0.1046")
        fixture=dict(self.payload,mode="fixture",versionCode=1046,versionName="1.0.1046",sourceDate=None,current=None,preview=self.config["current"])
        self.assertEqual(self.verify(fixture,old,"fixture"),fixture)
        with self.assertRaises(ValueError): self.verify(dict(fixture,current=self.config["current"]),old,"fixture")
        for part in ("preview","history"):
            bad=copy.deepcopy(fixture)
            entry=bad[part] if part=="preview" else bad[part][0]
            entry["versionCode"]=float(entry["versionCode"])
            with self.subTest(part=part),self.assertRaises(ValueError): self.verify(bad,old,"fixture")
        bad=copy.deepcopy(fixture);bad["history"][0]["source"]=[bad["history"][0]["source"]]
        with self.assertRaises(ValueError): self.verify(bad,old,"fixture")

    def test_plain_text(self):
        for s in ["HTTPS://example.test","www.example.test","@person","[link](url)","**bold**","_italic_","#heading","<tag>","\u202eabc","\u007fabc","a\u200bb","a\ud800b","a\u0000b","mailto:person","javascript://","example.test","a\u2028b","a\u2029b","---","1. item","- item","&commat;"]:
            with self.subTest(text=repr(s)): self.assertFalse(p.plain(s,100))
        self.assertTrue(p.plain("What's new & why.",100))

    def test_duplicate_keys_and_nul_zip_name(self):
        for raw in ['{"schema":1,"schema":1}', '{"outer":{"a":1,"a":2}}', " "*131073]:
            with self.assertRaises(ValueError): p.parse_json(raw)
        bad=dict(self.payload,schema=True)
        with self.assertRaises(ValueError): self.verify(bad)
        data=io.BytesIO()
        with zipfile.ZipFile(data,"w") as z:
            z.writestr(p.MEMBER+"Xjunk",json.dumps(self.payload))
        # ZIP parsing truncates filename at the NUL, but preserves orig_filename.
        data=io.BytesIO(data.getvalue().replace((p.MEMBER+"Xjunk").encode(),(p.MEMBER+"\0junk").encode()))
        with zipfile.ZipFile(data) as z:
            self.assertEqual(z.namelist(),[p.MEMBER])
            with self.assertRaises(ValueError):
                p.verify_member(z,self.meta,data=self.config)

    def test_delayed_retry_exact_selected_source(self):
        newer=copy.deepcopy(self.config)
        previous=dict(newer["current"],source="b"*40,sourceDate="2027-01-01",publishedAt="2027-01-01T23:00:00Z")
        newer["history"].insert(0,previous)
        newer["current"]=dict(newer["current"],versionCode=self.version+1,title="New checked version")
        meta=dict(self.meta,source="c"*40,versionCode=self.version+1,versionName=f"1.0.{self.version+1}")
        answers={("rev-parse",meta["source"]+"^{commit}"):meta["source"],
                 ("rev-list","--first-parent","origin/main"):meta["source"]+"\n"+previous["source"]+"\n"+"\n".join(e["source"] for e in self.config["skippedVersions"]),
                 **{("rev-list","--first-parent","--count",e["source"]):str(e["versionCode"]-1000) for e in self.config["skippedVersions"]},
                 ("rev-list","--first-parent","--count",meta["source"]):str(meta["versionCode"]-1000),
                 ("show",meta["source"]+":release/changelog.json"):json.dumps(newer)}
        git=lambda *args:answers[args]
        exact=p.checked_history_config(meta,self.config,git)
        self.assertEqual(exact,newer)
        payload=dict(self.payload,source=meta["source"],versionCode=meta["versionCode"],versionName=meta["versionName"],current=newer["current"],history=newer["history"])
        old=self.config;self.config=exact
        self.assertEqual(self.verify(payload,meta),payload)
        bad=copy.deepcopy(payload);bad["history"][0]["title"]="Wrong"
        with self.assertRaises(ValueError): self.verify(bad,meta)
        self.config=old
        for key,value in [(("rev-list","--first-parent","origin/main"),""),(("rev-list","--first-parent","--count",meta["source"]),"1"),(("show",meta["source"]+":release/changelog.json"),json.dumps(old))]:
            modified=dict(answers);modified[key]=value
            with self.assertRaises(ValueError): p.checked_history_config(meta,old,lambda *args:modified[args])

    def test_known_historical_source_date(self):
        newer=copy.deepcopy(self.config)
        record=dict(newer["current"],source=self.meta["source"],sourceDate="2027-01-01",publishedAt="2027-01-01T23:00:00Z")
        newer["history"].insert(0,record)
        newer["current"]=dict(newer["current"],versionCode=self.version+1,title="Next version")
        sha=self.meta["source"]
        answers={("rev-parse",sha+"^{commit}"):sha,
                 ("rev-list","--first-parent","origin/main"):sha+"\n"+"\n".join(e["source"] for e in self.config["skippedVersions"]),
                 **{("rev-list","--first-parent","--count",e["source"]):str(e["versionCode"]-1000) for e in self.config["skippedVersions"]},
                 ("rev-list","--first-parent","--count",sha):str(self.version-1000),
                 ("show",sha+":release/changelog.json"):json.dumps(self.config),
                 ("show","-s","--format=%ct",sha):"1798761600"} # 2027-01-01 UTC
        self.assertEqual(p.checked_history_config(self.meta,newer,lambda *args:answers[args]),self.config)
        answers[("show","-s","--format=%ct",sha)]="1798675200"
        with self.assertRaises(ValueError): p.checked_history_config(self.meta,newer,lambda *args:answers[args])


    def test_skipped_version_strict(self):
        latest,skip=self.config["skippedVersions"]
        self.assertEqual((latest["versionCode"],latest["source"]),(1050,"ad44b45e5cc01c59a49373d0da1477c064233d1f"))
        self.assertEqual((skip["versionCode"],skip["source"]),(1049,"55325e1702dd60885a141d5d0579195ce794bd72"))
        variants=[
            ("versionCode",1048),("versionCode",self.version),("versionCode",1049),("versionCode",1049.0),("versionCode","1049"),("versionCode",True),
            ("source",[skip["source"]]),("source",skip["source"]),("source",self.config["history"][0]["source"]),
            ("source","bad"),("reason","https://example.test"),("publishedAt","2027-01-01T00:00:00Z"),("release","fake"),
        ]
        for key,value in variants:
            changed=copy.deepcopy(self.config);changed["skippedVersions"][0][key]=value
            with self.subTest(key=key,value=value),self.assertRaises(ValueError): p.validate_config(changed)
            bad=copy.deepcopy(self.payload);bad["skippedVersions"][0][key]=value
            with self.subTest(key=key,value=value),self.assertRaises(ValueError): self.verify(bad)
        for mode in ("missing","empty","duplicate","uncovered","missing-latest","missing-earlier","reordered"):
            changed=copy.deepcopy(self.config)
            if mode=="missing": del changed["skippedVersions"]
            if mode=="empty": changed["skippedVersions"]=[]
            if mode=="duplicate": changed["skippedVersions"].append(skip)
            if mode=="uncovered": changed["history"].pop(3)
            if mode=="missing-latest": changed["skippedVersions"].pop(0)
            if mode=="missing-earlier": changed["skippedVersions"].pop()
            if mode=="reordered": changed["skippedVersions"].reverse()
            with self.subTest(mode=mode),self.assertRaises(ValueError): p.validate_config(changed)
        bad=copy.deepcopy(self.payload);bad["skippedVersions"][0]["reason"]="Changed but syntactically valid"
        with self.assertRaises(ValueError): self.verify(bad)
        record=next(e for e in self.config["history"] if e["versionCode"]==1048)
        oldhistory=[e for e in self.config["history"] if e["versionCode"]<1048]
        prior=dict(self.config,schema=1,current={k:record[k] for k in ("versionCode","title","changes")},
                   history=oldhistory)
        del prior["skippedVersions"]
        self.assertEqual(p.validate_config(prior),prior)
        oldmeta=dict(source=record["source"],versionCode=1048,versionName="1.0.1048")
        oldpayload=dict(schema=1,mode="release",source=record["source"],sourceDate=record["sourceDate"],
                        versionCode=1048,versionName="1.0.1048",current={k:record[k] for k in ("versionCode","title","changes")},
                        history=oldhistory,preview=None)
        self.assertEqual(self.verify(oldpayload,oldmeta),oldpayload)
        for entry in self.config["skippedVersions"]:
            skippedmeta=dict(source=entry["source"],versionCode=entry["versionCode"],versionName=f'1.0.{entry["versionCode"]}')
            with self.assertRaisesRegex(ValueError,"skipped"):
                self.verify(self.payload,skippedmeta)
            with self.assertRaisesRegex(ValueError,"skipped"):
                p.checked_history_config(skippedmeta,self.config,
                  lambda *args:entry["source"] if args[0] in ("rev-parse","rev-list") else "")
            for wrong in ("48","51"):
                answers={("rev-parse",self.meta["source"]+"^{commit}"):self.meta["source"],
                         ("rev-list","--first-parent","origin/main"):self.meta["source"]+"\n"+"\n".join(e["source"] for e in self.config["skippedVersions"]),
                         **{("rev-list","--first-parent","--count",e["source"]):str(e["versionCode"]-1000) for e in self.config["skippedVersions"]}}
                answers[("rev-list","--first-parent","--count",entry["source"])]=wrong
                with self.assertRaisesRegex(ValueError,"skipped source/version"):
                    p.checked_history_config(self.meta,self.config,lambda *args:answers[args])

if __name__=="__main__": unittest.main()
