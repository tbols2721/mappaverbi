#!/usr/bin/env python3
"""Fail-closed APK/release identity policy, used with actual Android SDK tools."""
import argparse
import hashlib
import json
import pathlib
import re
import subprocess
import sys
import zipfile
import changelog_policy

APP_ID = "io.github.tbols2721.mappaverbi"
APK_NAME = "MappaVerbi.apk"
ASSETS = frozenset({APK_NAME, APK_NAME + ".sha256", "release-metadata.json"})
OFFSET = 1000
MAX_CODE = 2_100_000_000
SHA_RE = re.compile(r"^[0-9a-f]{40}$")
CERT_RE = re.compile(r"^[0-9a-f]{64}$")
TAG_RE = re.compile(r"^android-v1\.0\.([1-9][0-9]{0,9})$")


def require(ok, message):
    if not ok:
        raise ValueError(message)


def metadata_for(count, source):
    require(type(count) is int and count >= 1, "Invalid first-parent count")
    require(bool(SHA_RE.fullmatch(source)), "Invalid source SHA")
    code = OFFSET + count
    require(code <= MAX_CODE, "Version exceeds Android limit")
    version = f"1.0.{code}"
    return {"source": source, "versionCode": code, "versionName": version, "tag": f"android-v{version}"}


def validate_meta(meta):
    require(type(meta.get("versionCode")) is int, "Version code must be an integer")
    require(OFFSET < meta["versionCode"] <= MAX_CODE, "Version code outside policy")
    require(meta["versionName"] == f"1.0.{meta['versionCode']}", "Version name mismatch")
    require(meta["tag"] == f"android-v{meta['versionName']}", "Tag mismatch")
    require(bool(SHA_RE.fullmatch(meta["source"])), "Invalid source SHA")
    return meta


def pin(path):
    value = pathlib.Path(path).read_text().strip()
    require(bool(CERT_RE.fullmatch(value)), "Invalid public signing certificate pin")
    return value


def sha256_file(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for block in iter(lambda: f.read(1024 * 1024), b""):
            h.update(block)
    return h.hexdigest()


def run(*args):
    return subprocess.run(args, check=True, capture_output=True, text=True, timeout=60).stdout


def parse_badging(text, version, code):
    packages = re.findall(r"^package: name='([^']+)' versionCode='([^']+)' versionName='([^']+)'", text, re.M)
    require(packages == [(APP_ID, str(code), version)], "APK identity/version mismatch")
    require("application-debuggable" not in text, "Release APK is debuggable")
    # AOSP changed this output label from sdkVersion to minSdkVersion in
    # d228691c8c4e. Accept exactly one of those labels, still requiring 24.
    min_sdks = re.findall(r"^(?:sdkVersion|minSdkVersion):'(.*?)'$", text, re.M)
    require(min_sdks == ["24"], "APK min SDK mismatch")


def parse_signer(text, expected):
    signers = re.findall(r"^Signer #\d+ certificate SHA-256 digest: ([0-9a-fA-F]{64})$", text, re.M)
    require([s.lower() for s in signers] == [expected], "APK sole signer does not match pinned certificate")
    for scheme in ("v2", "v3"):
        require(re.search(rf"^Verified using {scheme} scheme .*: true$", text, re.M), f"Missing verified {scheme} signature")


def read_json_member(z, name):
    item = z.getinfo(name)
    require(item.file_size <= 128 * 1024, "Unexpected large APK metadata")
    return json.loads(z.read(item))


def verify_unsigned_structure(apk, archive):
    # An invalid signature is not an unsigned APK. Check the conventional
    # APK Signing Block footer immediately before the central directory and
    # reject JAR signature entries independently of the verifier's exit code.
    if archive.start_dir >= 16:
        with open(apk, "rb") as raw:
            raw.seek(archive.start_dir-16)
            require(raw.read(16) != b"APK Sig Block 42", "APK signing block present")
    require(not any(re.fullmatch(r"META-INF/(?:[^/]+\.(?:SF|RSA|DSA|EC)|SIG-[^/]+)", name, re.I)
                    for name in archive.namelist()), "APK JAR signature entry present")


def verify_unsigned_result(result):
    # The SDK verifier's ordinary negative verdict is expected for a valid,
    # structurally unsigned APK; executable/tool errors are not that verdict.
    require(result.returncode == 1 and b"DOES NOT VERIFY" in result.stdout+result.stderr,
            "Expected unsigned APK verifier verdict")


def verify_apk(tools, apk, meta, cert=None, changelog_mode="release", changelog_data=None):
    meta = validate_meta(meta)
    apk = pathlib.Path(apk)
    require(apk.is_file() and not apk.is_symlink(), "APK missing")
    # Offline and non-debuggable distribution, actual package and versions.
    parse_badging(run(str(pathlib.Path(tools) / "aapt2"), "dump", "badging", str(apk)), meta["versionName"], meta["versionCode"])
    permissions = run(str(pathlib.Path(tools) / "aapt2"), "dump", "permissions", str(apk))
    require("android.permission.INTERNET" not in permissions, "Network permission present")
    run(str(pathlib.Path(tools) / "zipalign"), "-c", "-P", "16", "4", str(apk))
    with zipfile.ZipFile(apk) as z:
        names = z.namelist()
        require(len(names) == len(set(names)), "Duplicate APK entries")
        require(all(name in names for name in ("assets/public/text/0.bin", "assets/public/study/patristic.bin", "assets/public/release.json", "assets/capacitor.config.json")), "Bundled offline content missing")
        marker = read_json_member(z, "assets/public/release.json")
        require(marker == {"name": "Mappa Verbi", "source": meta["source"]}, "APK source marker mismatch")
        changelog_policy.verify_member(z, meta, changelog_mode, data=changelog_data)
        config = read_json_member(z, "assets/capacitor.config.json")
        require(config.get("appId") == APP_ID, "Capacitor identity mismatch")
        server = config.get("server", {})
        require(server.get("hostname") == "localhost" and not server.get("url") and not server.get("allowNavigation"), "Remote WebView configuration")
        for name in ("CapacitorHttp", "CapacitorCookies"):
            require(config.get("plugins", {}).get(name, {}).get("disabled") is True, f"Native bridge enabled: {name}")
        if cert is None:
            verify_unsigned_structure(apk,z)
    signer = str(pathlib.Path(tools) / "apksigner")
    if cert is None:
        result = subprocess.run([signer, "verify", str(apk)], capture_output=True, timeout=60)
        verify_unsigned_result(result)
    else:
        parse_signer(run(signer, "verify", "--min-sdk-version", "24", "--verbose", "--print-certs", str(apk)), cert)
    print("Verified Android APK identity, version, source, offline boundary, alignment and " + ("unsigned input" if cert is None else "pinned signer"))


def manifest(directory, meta, cert):
    validate_meta(meta)
    directory = pathlib.Path(directory)
    apk = directory / APK_NAME
    digest = sha256_file(apk)
    record = {"schema": 1, "appId": APP_ID, **meta, "apk": APK_NAME, "sha256": digest, "signerSha256": cert}
    (directory / (APK_NAME + ".sha256")).write_text(f"{digest}  {APK_NAME}\n")
    (directory / "release-metadata.json").write_text(json.dumps(record, sort_keys=True, indent=2) + "\n")


def verify_distribution(tools, directory, meta, cert, checked_history=False):
    directory = pathlib.Path(directory)
    require({x.name for x in directory.iterdir()} == ASSETS, "Release asset set mismatch")
    require(all(x.is_file() and not x.is_symlink() for x in directory.iterdir()), "Unexpected release file")
    notes=changelog_policy.checked_history_config(validate_meta(meta)) if checked_history else None
    verify_apk(tools, directory / APK_NAME, meta, cert, changelog_data=notes)
    digest = sha256_file(directory / APK_NAME)
    require((directory / (APK_NAME + ".sha256")).read_text() == f"{digest}  {APK_NAME}\n", "APK stored checksum mismatch")
    record = json.loads((directory / "release-metadata.json").read_text())
    require(record == {"schema": 1, "appId": APP_ID, **meta, "apk": APK_NAME, "sha256": digest, "signerSha256": cert}, "Release metadata mismatch")


def release_plan(releases, meta):
    validate_meta(meta)
    matches = [r for r in releases if r.get("tag_name") == meta["tag"]]
    require(len(matches) <= 1, "Duplicate release tag")
    previous = []
    for item in releases:
        match = TAG_RE.fullmatch(item.get("tag_name", ""))
        if not match or item.get("draft") or item.get("prerelease"):
            continue
        code = int(match[1])
        require(OFFSET < code <= MAX_CODE, "Invalid existing managed release code")
        if code < meta["versionCode"]:
            previous.append((code, item["tag_name"]))
    if not matches:
        return {"action": "sign", "previous": max(previous, default=(0, ""))[1]}
    item = matches[0]
    require(item.get("target_commitish") == meta["source"], "Release source collision")
    names = [asset["name"] for asset in item.get("assets", [])]
    require(len(names) == len(set(names)) and set(names) <= ASSETS, "Unexpected or duplicate release assets")
    require(not item.get("prerelease"), "Unexpected prerelease")
    if not item.get("draft"):
        require(set(names) == ASSETS, "Published release incomplete; never overwrite")
        action = "existing"
    elif APK_NAME in names:
        action = "resume"
    else:
        action = "sign"
    return {"action": action, "previous": max(previous, default=(0, ""))[1]}


def managed_latest(releases):
    published = []
    for item in releases:
        match = TAG_RE.fullmatch(item.get("tag_name", ""))
        if not match or item.get("draft") or item.get("prerelease"):
            continue
        code = int(match[1])
        require(OFFSET < code <= MAX_CODE, "Invalid managed release version")
        names = [asset["name"] for asset in item.get("assets", [])]
        require(len(names) == len(ASSETS) and set(names) == ASSETS, "Incomplete published release")
        published.append((code, item["tag_name"]))
    require(bool(published), "No complete managed releases")
    return max(published)[1]


def verify_jobs(document, wanted):
    jobs = document.get("jobs", [])
    selected = [j for j in jobs if j.get("name") in wanted]
    require(len(selected) == len(wanted) and {j.get("name") for j in selected} == wanted, "Missing or duplicate web/security jobs")
    require(all(j.get("status") == "completed" and j.get("conclusion") == "success" for j in selected), "Required exact jobs did not succeed")


def read_meta(path):
    return validate_meta(json.loads(pathlib.Path(path).read_text()))


def load_releases(path):
    pages = json.loads(pathlib.Path(path).read_text())
    require(isinstance(pages, list) and all(isinstance(x, list) for x in pages), "Invalid release list")
    return [row for page in pages for row in page]


def main():
    p = argparse.ArgumentParser()
    sub = p.add_subparsers(dest="cmd", required=True)
    a = sub.add_parser("version"); a.add_argument("count", type=int); a.add_argument("source")
    a = sub.add_parser("verify-apk"); a.add_argument("tools"); a.add_argument("apk"); a.add_argument("meta"); a.add_argument("--cert"); a.add_argument("--changelog-mode", choices=["release","fixture"], default="release")
    a = sub.add_parser("release-notes"); a.add_argument("apk"); a.add_argument("meta")
    a = sub.add_parser("manifest"); a.add_argument("directory"); a.add_argument("meta"); a.add_argument("cert")
    a = sub.add_parser("verify-distribution"); a.add_argument("tools"); a.add_argument("directory"); a.add_argument("meta"); a.add_argument("cert"); a.add_argument("--checked-history",action="store_true")
    a = sub.add_parser("plan"); a.add_argument("meta"); a.add_argument("releases")
    a = sub.add_parser("latest"); a.add_argument("releases")
    a = sub.add_parser("verify-jobs"); a.add_argument("workflow", choices=["check","mobile"]); a.add_argument("jobs")
    args = p.parse_args()
    if args.cmd == "version": print(json.dumps(metadata_for(args.count, args.source), sort_keys=True))
    elif args.cmd == "verify-apk": verify_apk(args.tools, args.apk, read_meta(args.meta), pin(args.cert) if args.cert else None, args.changelog_mode)
    elif args.cmd == "release-notes": print(changelog_policy.release_notes(args.apk, read_meta(args.meta)), end="")
    elif args.cmd == "manifest": manifest(args.directory, read_meta(args.meta), pin(args.cert))
    elif args.cmd == "verify-distribution": verify_distribution(args.tools, args.directory, read_meta(args.meta), pin(args.cert), args.checked_history)
    elif args.cmd == "plan": print(json.dumps(release_plan(load_releases(args.releases), read_meta(args.meta)), sort_keys=True))
    elif args.cmd == "latest": print(managed_latest(load_releases(args.releases)))
    elif args.cmd == "verify-jobs":
        wanted = {"test", "CodeQL source analysis"} if args.workflow == "check" else {"Android debug APK and offline emulator", "iPhone unsigned simulator build"}
        verify_jobs(json.loads(pathlib.Path(args.jobs).read_text()), wanted)
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (ValueError, KeyError, OSError, subprocess.SubprocessError, zipfile.BadZipFile) as error:
        print("Android release policy rejected input:", str(error), file=sys.stderr)
        sys.exit(1)
