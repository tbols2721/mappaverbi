"""Inspect the offline changelog from an actual APK, never execute its code."""
from datetime import date, datetime, timezone
from pathlib import Path
import json
import re
import subprocess
import zipfile
import unicodedata

CANONICAL = Path(__file__).resolve().parents[2] / "release/changelog.json"
MEMBER = "assets/public/whats-new.json"
SHA = re.compile(r"^[a-f0-9]{40}$")
CATEGORIES = {"App", "Reading", "Study", "Sources", "Maps", "Accessibility", "Privacy", "Reliability", "Distribution"}

def require(ok, message):
    if not ok:
        raise ValueError("Changelog: " + message)

def valid_code(n):
    return type(n) is int and 1000 < n <= 2_100_000_000

def day(s):
    try:
        return type(s) is str and date.fromisoformat(s).isoformat() == s
    except (TypeError, ValueError):
        return False

def timestamp(s):
    try:
        return (type(s) is str and s.endswith("Z")
                and datetime.fromisoformat(s).astimezone(timezone.utc).isoformat(timespec="seconds").replace("+00:00","Z") == s)
    except (TypeError, ValueError, AttributeError):
        return False

def plain(s, length):
    return (type(s) is str and 0 < len(s) <= length and s.strip() == s
            and not re.search(r'[<>@#*_`~|\[\]\\]', s)
            and not any(unicodedata.category(c) in {"Cc","Cf","Cs","Zl","Zp"} for c in s)
            and not re.search(r"(?:\b[a-z][a-z0-9+.-]*:(?://|[^ \t])|\b(?:[a-z0-9-]+\.)+[a-z]{2,}\b|&(?:#\d+|#x[0-9a-f]+|[a-z]+);)",s,re.I|re.ASCII)
            and not re.search(r"^(?:[-+]\s|\d+[.)]\s|[-=]{3,}$)",s))

def parse_json(raw):
    require(len(raw)<=128*1024 if isinstance(raw,bytes) else len(raw.encode("utf-8"))<=128*1024,"oversized JSON")
    def unique(pairs):
        result={}
        for key,value in pairs:
            require(key not in result,"duplicate JSON key")
            result[key]=value
        return result
    return json.loads(raw,object_pairs_hook=unique)


def keys(d, *wanted):
    return type(d) is dict and set(d) == set(wanted)

def validate_entry(e, historic=False):
    basic = ("versionCode","title","changes")
    require(keys(e,*basic,* (("source","sourceDate","publishedAt") if historic else ()))
            and valid_code(e["versionCode"]) and plain(e["title"],100), "invalid entry")
    require(type(e["changes"]) is list and 1 <= len(e["changes"]) <= 8, "invalid changes")
    for c in e["changes"]:
        require(keys(c,"category","text") and c["category"] in CATEGORIES and plain(c["text"],360), "invalid change")
    if historic:
        require(type(e["source"]) is str and SHA.fullmatch(e["source"]) and day(e["sourceDate"]) and timestamp(e["publishedAt"])
                and e["sourceDate"] <= e["publishedAt"][:10], "invalid history provenance")
    return e

def history(entries, ceiling):
    require(type(entries) is list and 1 <= len(entries) <= 60, "invalid history length")
    seen=set()
    for e in entries:
        validate_entry(e, True)
        require(e["versionCode"] < ceiling and e["source"] not in seen, "duplicate or unordered history")
        ceiling=e["versionCode"];seen.add(e["source"])
    return entries

def validate_coverage(data):
    latest=data["current"]["versionCode"]
    earliest=data["history"][-1]["versionCode"]
    require(earliest<=data["introducedVersionCode"],"history does not cover changelog introduction")
    covered={e["versionCode"] for e in data["history"]}
    sources={e["source"] for e in data["history"]}
    skips=data.get("skippedVersions",[])
    require(type(skips) is list and len(skips)<=60,"invalid skipped version count")
    previous=latest
    for e in skips:
        require(keys(e,"versionCode","source","reason") and valid_code(e["versionCode"])
                and earliest<e["versionCode"]<previous and type(e["source"]) is str and SHA.fullmatch(e["source"])
                and plain(e["reason"],360),"invalid skipped version")
        require(e["versionCode"] not in covered and e["source"] not in sources,"duplicate or overlapping skipped version")
        covered.add(e["versionCode"]);sources.add(e["source"]);previous=e["versionCode"]
    require(len(covered)==latest-earliest,"unexplained version gap")

def validate_config(data):
    basic=("schema","introducedVersionCode","current","history")
    require((keys(data,*basic) and type(data["schema"]) is int and data["schema"]==1
             or keys(data,*basic,"skippedVersions") and type(data["schema"]) is int and data["schema"]==2)
            and valid_code(data["introducedVersionCode"]),"invalid canonical schema")
    cur=validate_entry(data["current"])
    require(cur["versionCode"]>=data["introducedVersionCode"],"invalid current version")
    history(data["history"],cur["versionCode"])
    validate_coverage(data)
    return data

def config():
    return validate_config(parse_json(CANONICAL.read_bytes()))

def git_text(*args):
    return subprocess.check_output(["git",*args],cwd=CANONICAL.parent.parent,text=True,timeout=20).strip()

def checked_history_config(meta, current=None, read_git=git_text):
    """Resolve historical notes from the selected checked first-parent source, not the retry's checkout."""
    current=config() if current is None else validate_config(current)
    source=meta["source"]
    require(type(source) is str and SHA.fullmatch(source),"invalid selected source")
    require(read_git("rev-parse",source+"^{commit}")==source,"selected commit mismatch")
    main=set(read_git("rev-list","--first-parent","origin/main").splitlines())
    require(source in main,"selected source is not on checked main")
    require(not any(e["source"]==source or e["versionCode"]==meta["versionCode"] for e in current.get("skippedVersions",[])),
            "selected source was skipped and must not be released")
    for e in current.get("skippedVersions",[]):
        require(e["source"] in main and read_git("rev-list","--first-parent","--count",e["source"])==str(e["versionCode"]-1000),
                "skipped source/version is not exact checked first-parent")
    count=read_git("rev-list","--first-parent","--count",source)
    require(count.isdigit() and 1000+int(count)==meta["versionCode"],"selected historical version mismatch")
    if meta["versionCode"]<current["introducedVersionCode"]:
        return current
    historical=validate_config(parse_json(read_git("show",source+":release/changelog.json")))
    require(historical["introducedVersionCode"]==current["introducedVersionCode"]
            and historical["current"]["versionCode"]==meta["versionCode"],"selected historical canonical entry mismatch")
    # Earlier source snapshots legitimately precede later skipped builds.
    require(historical.get("skippedVersions",[])==[e for e in current.get("skippedVersions",[]) if e["versionCode"]<meta["versionCode"]],
            "selected historical skipped versions conflict with recorded policy")
    # If the retry's checkout already knows this release, its record must agree.
    known=[e for e in current["history"] if e["versionCode"]==meta["versionCode"]]
    if known:
        record=known[0]
        stamp=read_git("show","-s","--format=%ct",source)
        require(stamp.isdigit() and stamp and record["sourceDate"]==datetime.fromtimestamp(int(stamp),timezone.utc).date().isoformat(),"recorded historical source date mismatch")
        require(record["source"]==source and {k:record[k] for k in ("versionCode","title","changes")}==historical["current"],
                "selected historical notes conflict with recorded release")
    return historical

def expected_source_date(source):
    # A current source's committer timestamp is deterministic across builders.
    timestamp_value=subprocess.check_output(["git","show","-s","--format=%ct",source],
        cwd=CANONICAL.parent.parent, text=True, timeout=10).strip()
    require(timestamp_value.isdigit(), "invalid source timestamp")
    return datetime.fromtimestamp(int(timestamp_value),timezone.utc).date().isoformat()

def verify_member(archive, meta, mode="release", *, source_date=expected_source_date, data=None):
    data=config() if data is None else validate_config(data)
    require(mode in ("release","fixture"),"invalid APK mode")
    version=meta["versionCode"]
    require(valid_code(version) and meta["versionName"]==f"1.0.{version}", "invalid version")
    require(mode=="fixture" or not any(e["source"]==meta["source"] or e["versionCode"]==version for e in data.get("skippedVersions",[])),
            "skipped source must not be released")
    # Older actual published APKs predate this feature. Never waive it for a fixture
    # or for a current release at/after the fixed introduction version.
    if mode=="release" and version < data["introducedVersionCode"]:
        require(MEMBER not in archive.namelist(),"unexpected pre-introduction changelog")
        return None
    require(archive.namelist().count(MEMBER)==1,"missing or duplicate APK payload")
    info=archive.getinfo(MEMBER)
    require(info.file_size<=128*1024,"oversized payload")
    require(info.orig_filename==MEMBER and "\0" not in info.orig_filename,"invalid exact member filename")
    payload=parse_json(archive.read(info))
    basic=("schema","mode","source","sourceDate","versionCode","versionName","current","history","preview")
    require((keys(payload,*basic) and type(payload["schema"]) is int and payload["schema"]==1
             or keys(payload,*basic,"skippedVersions") and type(payload["schema"]) is int and payload["schema"]==2)
            and payload["mode"]==mode and payload["source"]==meta["source"]
            and valid_code(payload["versionCode"]) and payload["versionCode"]==version and payload["versionName"]==meta["versionName"],"APK changelog mode/version/source mismatch")
    if mode=="fixture":
        validate_entry(payload["preview"])
        history(payload["history"],data["current"]["versionCode"])
        fixture_config=dict(schema=payload["schema"],introducedVersionCode=data["introducedVersionCode"],current=payload["preview"],history=payload["history"])
        if payload["schema"]==2: fixture_config["skippedVersions"]=payload["skippedVersions"]
        validate_config(fixture_config)
        require(payload["current"] is None and payload["sourceDate"] is None and payload["preview"]==data["current"]
                and payload["history"]==data["history"] and payload["schema"]==data["schema"] and payload.get("skippedVersions",[])==data.get("skippedVersions",[]),"fixture falsely claims release or notes mismatch")
        return payload
    require(payload["preview"] is None and day(payload["sourceDate"]), "invalid release date or preview")
    cur=validate_entry(payload["current"])
    require(cur["versionCode"]==version,"current notes version mismatch")
    hist=history(payload["history"],version)
    artifact_config=dict(schema=payload["schema"],introducedVersionCode=data["introducedVersionCode"],current=cur,history=hist)
    if payload["schema"]==2: artifact_config["skippedVersions"]=payload["skippedVersions"]
    validate_config(artifact_config)
    expected_skips=[e for e in data.get("skippedVersions",[]) if e["versionCode"]<version]
    require(payload.get("skippedVersions",[])==expected_skips,"APK skipped versions differ from canonical")

    if version==data["current"]["versionCode"]:
        require(cur==data["current"] and hist==data["history"] and payload["schema"]==data["schema"] and payload["sourceDate"]==source_date(meta["source"]),
                "current APK notes/date differ from canonical")
    else:
        # On verification of a prior post-introduction signed APK, canonical
        # history records that version's exact public source/date/notes.
        matches=[e for e in data["history"] if e["versionCode"]==version]
        require(len(matches)==1,"post-introduction prior notes are not recorded")
        prior=matches[0]
        require(prior["source"]==meta["source"] and prior["sourceDate"]==payload["sourceDate"]
                and cur=={k:prior[k] for k in ("versionCode","title","changes")},"prior APK notes don't match verified history")
    return payload

def release_notes(apk,meta):
    with zipfile.ZipFile(apk) as z:
        payload=verify_member(z,meta)
    require(payload is not None,"no current release changelog")
    cur=payload["current"]
    lines=[f"## What's new in {meta['versionName']}", "", cur["title"], ""]
    lines.extend(f"- **{item['category']}:** {item['text']}" for item in cur["changes"])
    lines += ["",f"Source date (UTC): {payload['sourceDate']}.",
              "",f"Signed Android APK from checked main source {meta['source']} (versionCode {meta['versionCode']}). Update an existing installation only if its signing certificate matches. Old debug APKs use a different certificate; back up the journal before changing signing lineage; device-local Study Along completion and interface preferences are not in that backup. No iPhone package is included."]
    return "\n".join(lines)+"\n"
