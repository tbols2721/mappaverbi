import hashlib
import json
import pathlib
import tempfile
import struct
from types import SimpleNamespace
import unittest
from unittest.mock import patch
from android_release_policy import *

SOURCE = "a"*40
CERT = "b"*64


class PolicyTests(unittest.TestCase):
    def test_version_is_monotonic_and_bounded(self):
        older = metadata_for(10, SOURCE)
        newer = metadata_for(11, "c"*40)
        self.assertEqual(older["versionCode"], 1010)
        self.assertEqual(newer["versionCode"], older["versionCode"]+1)
        self.assertEqual(older["tag"], "android-v1.0.1010")
        for count, sha in [(0,SOURCE),(-1,SOURCE),(MAX_CODE,SOURCE),(1,"abc")]:
            with self.assertRaises(ValueError): metadata_for(count,sha)

    def test_badging_rejects_wrong_package_debug_and_versions(self):
        good=f"package: name='{APP_ID}' versionCode='1010' versionName='1.0.1010'\nsdkVersion:'24'\n"
        parse_badging(good,"1.0.1010",1010)
        parse_badging(good.replace("sdkVersion", "minSdkVersion"),"1.0.1010",1010)
        for bad in [good.replace("sdkVersion:'24'", "minSdkVersion:'23'"),
                    good+"minSdkVersion:'24'\n", good+"minSdkVersion:'23'\n",
                    good.replace("sdkVersion:'24'", "minSdkVersion:'25'"),
                    good.replace("sdkVersion", "targetSdkVersion")]:
            with self.assertRaises(ValueError): parse_badging(bad,"1.0.1010",1010)
        for bad in [good.replace(APP_ID,"other"),good.replace("1010","1011"),good+"application-debuggable\n",good.replace("'24'","'23'")]:
            with self.assertRaises(ValueError): parse_badging(bad,"1.0.1010",1010)

    def test_signer_must_be_single_and_verified_v2_v3(self):
        good=f"Signer #1 certificate SHA-256 digest: {CERT}\nVerified using v2 scheme (APK Signature Scheme v2): true\nVerified using v3 scheme (APK Signature Scheme v3): true\n"
        parse_signer(good,CERT)
        for bad in [good.replace(CERT,"c"*64),good+"Signer #2 certificate SHA-256 digest: "+"e"*64+"\n",good.replace("v3): true","v3): false"),good.replace("v2): true","v2): false")]:
            with self.assertRaises(ValueError): parse_signer(bad,CERT)

    def test_unsigned_policy_distinguishes_unsigned_from_broken_signature(self):
        with tempfile.TemporaryDirectory() as tmp:
            apk=pathlib.Path(tmp)/"fixture.apk"
            with zipfile.ZipFile(apk,"w") as z:z.writestr("plain.txt",b"fixture")
            with zipfile.ZipFile(apk) as z:
                verify_unsigned_structure(apk,z)
                cd=z.start_dir
            # A fake/invalid block still makes this ineligible as unsigned.
            raw=bytearray(apk.read_bytes())
            raw[cd:cd]=b"APK Sig Block 42"
            eocd=raw.rfind(b"PK\x05\x06")
            struct.pack_into("<I",raw,eocd+16,cd+16)
            apk.write_bytes(raw)
            with zipfile.ZipFile(apk) as z:
                with self.assertRaises(ValueError): verify_unsigned_structure(apk,z)
            with zipfile.ZipFile(apk,"w") as z:z.writestr("META-INF/FAKE.SF",b"invalid")
            with zipfile.ZipFile(apk) as z:
                with self.assertRaises(ValueError): verify_unsigned_structure(apk,z)
        verify_unsigned_result(SimpleNamespace(returncode=1,stdout=b"",stderr=b"DOES NOT VERIFY\nERROR: Missing META-INF/MANIFEST.MF"))
        for result in [SimpleNamespace(returncode=0,stdout=b"Verifies",stderr=b""),
                       SimpleNamespace(returncode=2,stdout=b"",stderr=b"tool error"),
                       SimpleNamespace(returncode=1,stdout=b"",stderr=b"bad invocation")]:
            with self.assertRaises(ValueError): verify_unsigned_result(result)

    def test_exact_job_gates(self):
        required={"test","CodeQL source analysis"}
        good={"jobs":[{"name":name,"status":"completed","conclusion":"success"} for name in required]}
        verify_jobs(good,required)
        with self.assertRaises(ValueError): verify_jobs({"jobs":good["jobs"][:1]},required)
        bad=json.loads(json.dumps(good));bad["jobs"][0]["conclusion"]="skipped"
        with self.assertRaises(ValueError): verify_jobs(bad,required)
        with self.assertRaises(ValueError): verify_jobs({"jobs":good["jobs"]+[good["jobs"][0]]},required)

    def release(self, meta, draft=False, assets=ASSETS):
        return {"tag_name":meta["tag"],"draft":draft,"prerelease":False,"target_commitish":meta["source"],"assets":[{"name":name} for name in assets]}

    def test_per_source_plan_resume_and_latest(self):
        old=metadata_for(10,SOURCE);new=metadata_for(11,"c"*40)
        self.assertEqual(release_plan([],old),{"action":"sign","previous":""})
        self.assertEqual(release_plan([self.release(new)],old)["action"],"sign","Checked older commit is still eligible")
        self.assertEqual(release_plan([self.release(old)],new)["previous"],old["tag"])
        self.assertEqual(release_plan([self.release(old)],old)["action"],"existing")
        self.assertEqual(release_plan([self.release(old,True,{APK_NAME})],old)["action"],"resume")
        self.assertEqual(release_plan([self.release(old,True,set())],old)["action"],"sign")
        self.assertEqual(managed_latest([self.release(new),self.release(old)]),new["tag"])
        self.assertEqual(managed_latest([self.release(new,True),self.release(old)]),old["tag"])
        for bad in [self.release(old,False,{APK_NAME}),{**self.release(old),"target_commitish":"c"*40},self.release(old,True,{"unrecognized"})]:
            with self.assertRaises(ValueError): release_plan([bad],old)

    def test_manifest_checksum_and_source_fields(self):
        with tempfile.TemporaryDirectory() as tmp:
            d=pathlib.Path(tmp);(d/APK_NAME).write_bytes(b"synthetic")
            meta=metadata_for(10,SOURCE)
            manifest(d,meta,CERT)
            rec=json.loads((d/"release-metadata.json").read_text())
            self.assertEqual(rec["source"],SOURCE)
            self.assertEqual(rec["signerSha256"],CERT)
            self.assertEqual(rec["sha256"],hashlib.sha256(b"synthetic").hexdigest())
            self.assertEqual((d/(APK_NAME+".sha256")).read_text(),rec["sha256"]+"  "+APK_NAME+"\n")
            with patch('android_release_policy.verify_apk'):
                verify_distribution('/fixture',d,meta,CERT)
                (d/APK_NAME).write_bytes(b"changed")
                with self.assertRaises(ValueError): verify_distribution('/fixture',d,meta,CERT)
                (d/APK_NAME).write_bytes(b"synthetic")
                with self.assertRaises(ValueError): verify_distribution('/fixture',d,{**meta,'source':"d"*40},CERT)
                (d/'unknown').touch()
                with self.assertRaises(ValueError): verify_distribution('/fixture',d,meta,CERT)

if __name__ == "__main__":
    unittest.main()
