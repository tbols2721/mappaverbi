"""Validate the exact checked public build before read-only live-site verification."""
import argparse
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import shutil
import stat
import zipfile

REPO_ID = 1513168547
CHECK_WORKFLOW = ".github/workflows/check.yml"
MAX_ARCHIVE = 128 * 1024 * 1024
MAX_TOTAL = 256 * 1024 * 1024
MAX_ENTRY = 32 * 1024 * 1024
MAX_ENTRIES = 8192
REQUIRED = {".nojekyll", "index.html", "release.json", "sw.js"}
JOBS = {"test", "CodeQL source analysis"}

def require(condition, message):
    if not condition:
        raise ValueError(message)

def identify(source, run_id, run, jobs, artifacts):
    require(re.fullmatch(r"[a-f0-9]{40}", source), "Invalid source SHA")
    require(type(run_id) is int and run_id > 0, "Invalid run ID")
    require(run.get("id") == run_id and run.get("path") == CHECK_WORKFLOW
            and run.get("head_sha") == source and run.get("head_branch") == "main"
            and run.get("event") == "push" and run.get("status") == "completed"
            and run.get("conclusion") == "success"
            and run.get("repository", {}).get("id") == REPO_ID
            and run.get("head_repository", {}).get("id") == REPO_ID,
            "Not an exact successful main source check")
    job_rows = jobs.get("jobs", [])
    require(jobs.get("total_count") == len(job_rows) <= 100, "Job listing incomplete")
    selected = [j for j in job_rows if j.get("name") in JOBS]
    require(len(selected) == len(JOBS) and {j["name"] for j in selected} == JOBS
            and all(j.get("head_sha") == source and j.get("run_id") == run_id
                    and j.get("status") == "completed" and j.get("conclusion") == "success"
                    for j in selected), "Exact required source checks are missing or failed")
    rows = artifacts.get("artifacts", [])
    require(artifacts.get("total_count") == len(rows) <= 100, "Artifact listing incomplete")
    matching = [row for row in rows if row.get("name") == "mappaverbi-site-" + source]
    require(len(matching) == 1, "Expected exactly one source site artifact")
    row = matching[0]
    provenance = row.get("workflow_run", {})
    size = row.get("size_in_bytes")
    digest = row.get("digest")
    require(type(row.get("id")) is int and row["id"] > 0 and row.get("expired") is False
            and type(size) is int and 0 < size <= MAX_ARCHIVE
            and isinstance(digest, str) and re.fullmatch(r"sha256:[a-f0-9]{64}", digest)
            and provenance.get("id") == run_id and provenance.get("head_sha") == source
            and provenance.get("head_branch") == "main"
            and provenance.get("head_repository_id") == REPO_ID
            and provenance.get("repository_id") == REPO_ID,
            "Artifact expired, oversized, missing digest or wrong provenance")
    return {"id": row["id"], "size": size, "sha256": digest.split(":")[1], "source": source}

def extract(archive, metadata, output):
    require(not output.exists() and not output.is_symlink(), "Output must be new")
    require(re.fullmatch(r"[a-f0-9]{40}", metadata["source"]), "Invalid artifact source")
    require(archive.is_file() and archive.stat().st_size == metadata["size"] <= MAX_ARCHIVE,
            "Archive size differs from verified metadata")
    with archive.open("rb") as inp:
        require(hashlib.file_digest(inp, "sha256").hexdigest() == metadata["sha256"], "Artifact digest mismatch")
    with zipfile.ZipFile(archive) as zip_file:
        members = zip_file.infolist()
        require(0 < len(members) <= MAX_ENTRIES, "Too many artifact members")
        files, directories, total = set(), set(), 0
        for member in members:
            # ZipInfo.filename silently truncates names at NUL. Reject the
            # archive identity before using the normalized/truncated path.
            require(member.orig_filename == member.filename and "\x00" not in member.orig_filename,
                    "Archive member has a truncated or normalized name")
            path = member.filename.rstrip("/") if member.is_dir() else member.filename
            name = PurePosixPath(path)
            require(re.fullmatch(r"[A-Za-z0-9._/-]+", path) is not None
                    and bool(name.parts) and str(name) == path and not name.is_absolute()
                    and all(part not in (".", "..") for part in name.parts), "Invalid artifact path")
            mode = stat.S_IFMT(member.external_attr >> 16)
            require(mode in (0, stat.S_IFDIR if member.is_dir() else stat.S_IFREG)
                    and not member.flag_bits & 1, "Nonregular or encrypted artifact member")
            require(path not in files and path not in directories, "Duplicate artifact member")
            if member.is_dir():
                require(member.file_size == 0, "Invalid artifact directory")
                directories.add(path)
            else:
                require(0 <= member.file_size <= MAX_ENTRY, "Oversized artifact member")
                total += member.file_size
                require(total <= MAX_TOTAL, "Expanded artifact too large")
                files.add(path)
        require(REQUIRED <= files and any(p.startswith("assets/") for p in files), "Incomplete site artifact")
        require(not any(str(parent) in files for name in files | directories
                        for parent in PurePosixPath(name).parents), "File used as artifact directory")
        require(zip_file.getinfo("release.json").file_size <= 1024, "Oversized release marker")
        raw = zip_file.read("release.json")
        require(json.loads(raw) == {"name": "Mappa Verbi", "source": metadata["source"]},
                "Expected exact release marker")
        output.mkdir(mode=0o700)
        for member in members:
            target = output / member.filename
            if member.is_dir():
                target.mkdir(parents=True, exist_ok=True)
            else:
                target.parent.mkdir(parents=True, exist_ok=True)
                with zip_file.open(member) as source, target.open("xb") as dest:
                    shutil.copyfileobj(source, dest, length=65536)
        print(f"Verified exact artifact {metadata['id']}: {len(files)} regular files, {total} bytes; source {metadata['source']}")

def main():
    p = argparse.ArgumentParser()
    sub = p.add_subparsers(dest="cmd", required=True)
    a = sub.add_parser("identify")
    a.add_argument("source"); a.add_argument("run_id", type=int)
    for name in ("run", "jobs", "artifacts"): a.add_argument(name, type=Path)
    b = sub.add_parser("extract")
    for name in ("archive", "metadata", "output"): b.add_argument(name, type=Path)
    args = p.parse_args()
    if args.cmd == "identify":
        print(json.dumps(identify(args.source, args.run_id, json.loads(args.run.read_text()),
                                  json.loads(args.jobs.read_text()), json.loads(args.artifacts.read_text()))))
    else:
        extract(args.archive, json.loads(args.metadata.read_text()), args.output)

if __name__ == "__main__":
    main()
