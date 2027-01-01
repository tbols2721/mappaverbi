#!/usr/bin/env python3
"""Build factual People & Places catalogue from pinned, openly licensed inputs.

No networking. Supply the four exact source snapshots; raw inputs/AI prose,
images, copyrighted Bible wording and OSM geometry are not bundled.
"""
import argparse
import collections
import hashlib
import json
import math
import re
from pathlib import Path

STEP_COMMIT = "5de0a47f35f0fc13dfe1430d104e5db8a4285f9c"
STEP_HASH = "d595b9163d32a400bb0ef96b27a6de58335a63da840b82531fe9f5e1d16a318c"
OB_COMMIT = "7eb18a5ee62f27b9b93bd6689ea272d76dd23b8f"
OB_ANCIENT_HASH = "b8187aa4737e8517ccc090f765d2be11da4c548cd2a59d3cdcb62e952cb8c0f2"
OB_MODERN_HASH = "da731f6e110bac4ea66a9f037a0a31cfb11c4f1efc1206aa9e109092b2c60087"
OB_SOURCE_HASH = "b93709cfd947430a3befe3a02a82787ef589c3223c903f4f234adaa46727856a"
STEP_FILE = "Proper Nouns/TIPNR - Translators Individualised Proper Names with all References - STEPBible.org CC BY.txt"
BOOKS = dict(zip(
    "Gen Exo Lev Num Deu Jos Jdg Rut 1Sa 2Sa 1Ki 2Ki 1Ch 2Ch Ezr Neh Est Job Psa Pro Ecc Sng Isa Jer Lam Ezk Dan Hos Jol Amo Oba Jon Mic Nam Hab Zep Hag Zec Mal Mat Mrk Luk Jhn Act Rom 1Co 2Co Gal Eph Php Col 1Th 2Th 1Ti 2Ti Tit Phm Heb Jas 1Pe 2Pe 1Jn 2Jn 3Jn Jud Rev".split(),
    "Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev".split()))
BOOK_ALIASES = {**{v:v for v in BOOKS.values()}, **BOOKS}
TYPE = {"Male":"person", "Female":"person", "Place":"place"}
DIRECT = {"– Named", "– Greek", "– Spelled", "– Aramaic"}
REF = re.compile(r"^(LXX\.)?([1-4]?[A-Za-z]{2,8})\.([1-9]\d*)\.(0|[1-9]\d*)([a-e]?)$")
HEADER = re.compile(r"^[^\s].*@[^\s]+=")
ANCHOR = re.compile(r"^(.+)@([1-4]?[A-Za-z]{2,8}\.[1-9]\d*\.[1-9]\d*[a-e]?)(?:-.*)?$")
SAFE_NAME = re.compile(r"^[A-Z][A-Za-z0-9'’ -]{0,79}$")
GEO_OVERRIDE = {"Shechem@Gen.12.6-Act":"adf74d4"} # settlement, not the separately indexed tower
SPECIAL = {
    "Hamor@Gen.33.19-Act":"person-hamor-gen33-19",
    "Shechem@Gen.33.19-":"person-shechem-gen33-19",
    "Shechem@Gen.12.6-Act":"place-shechem-gen12-6",
}

def checked(path, expected, size):
    p = Path(path)
    if p.is_symlink() or not p.is_file() or p.stat().st_size != size:
        raise ValueError("Unexpected source file type or size: " + p.name)
    data = p.read_bytes()
    if hashlib.sha256(data).hexdigest() != expected:
        raise ValueError("Pinned source SHA-256 differs: " + p.name)
    return data.decode("utf-8-sig")

def display(key):
    label = key.split("@",1)[0].replace("_"," ")
    if label.startswith("Unnamed#"):
        return "Unnamed person #" + label.split("#",1)[1]
    return label

def source_id(key, kind):
    if key in SPECIAL:
        return SPECIAL[key]
    return kind + "-step-" + hashlib.sha256(key.encode()).hexdigest()[:24]

def proper_name(value):
    value = " ".join(value.strip().split())
    # Names only, not supplied Bible wording, glosses, bracket variants,
    # markup, generated descriptions or generic lower-case translations.
    return value if SAFE_NAME.fullmatch(value) and len(value.split()) <= 6 else None

def names_for(form):
    forms = {}
    for part in form.split(";"):
        raw, sep, qualifier = part.partition("=")
        tags = [] if not sep else sorted(set(re.findall(r"\b(?:ESV|NIV|KJV)\b", qualifier.upper()))) or ["OTHER"]
        # Only clear proper forms, not slash/parenthetical combined names.
        for variant in raw.split(","):
            name = proper_name(variant)
            if name:
                if name not in forms: forms[name]=set(tags) if tags else None
                elif forms[name] is not None:
                    if tags: forms[name].update(tags)
                    else: forms[name]=None
    return [[name, sorted(tags or [])] for name,tags in sorted(forms.items())]

def normalize_ref(token):
    match = REF.fullmatch(token)
    if not match or match[2] not in BOOK_ALIASES:
        return None
    scheme,book,c,v,suffix=match.groups()
    return (scheme or "") + BOOK_ALIASES[book] + "." + c + "." + v + suffix

def base_ref(token):
    m=REF.fullmatch(token)
    return None if not m or m[1] or m[4]=="0" else BOOK_ALIASES.get(m[2],"") + "." + m[3] + "." + m[4]

def anchor_key(key):
    match=ANCHOR.fullmatch(key)
    return match[1]+"@"+match[2] if match else None

def read_tipnr(text):
    headers, rows = {}, []
    for line in text.splitlines():
        fields=line.split("\t")
        if len(fields)==38 and HEADER.match(fields[0]) and fields[8]:
            source_key=fields[0].split("=",1)[0]
            if source_key in headers:
                raise ValueError("Duplicate source identity")
            headers[source_key]=fields[8]
        elif len(fields)==37 and fields[0].startswith("–") and "@" in fields[1]:
            rows.append(fields[:5]) # structural fields only, never prose columns
    entries={}
    for key, typ in headers.items():
        if typ not in TYPE:
            continue
        name=display(key)
        entries[key]={"id":source_id(key,TYPE[typ]),"kind":TYPE[typ],
                      "name":name,"aliases":[name],"sourceKey":key,"sourceType":typ,
                      "readings":[]}
    counts=collections.Counter()
    unresolved=collections.Counter()
    blockers=[]
    for tag,key,_lexeme,form,refs in rows:
        forms=names_for(form)
        source_refs=[]; expansions={}
        for segment in refs.split(";"):
            parts=[x.strip() for x in segment.split(",") if x.strip()]
            previous=None
            for token in parts:
                if previous and re.fullmatch(r"[1-9]\d*[a-e]?",token):
                    # Explicit comma continuation within the preceding chapter:
                    # e.g. Num.13.8,16 -> Num.13.16. Retain the original notation.
                    token=previous.rsplit(".",1)[0]+"."+token
                    expansions[token]=segment.strip()
                if not normalize_ref(token):
                    unresolved[(key,"unparsed-reference")]+=1
                    continue
                source_refs.append(token)
                previous=token
        source_refs=sorted(set(source_refs))
        if key in entries:
            entry=entries[key]
            counts["exactHeaders"]+=1
        elif key in headers:
            entry=None
            counts["otherTypeRows"]+=1
        else:
            base,anchor=key.split("@",1)
            candidates=sorted({n+"@"+anchor for n in base.split("|") if n+"@"+anchor in headers})
            # An explicit combined source alias, with one exact existing header.
            if len(candidates)==1 and candidates[0] in entries and "|" in base:
                entry=entries[candidates[0]]
                counts["combinedUniqueRows"]+=1
            elif len(candidates)==1 and candidates[0] not in entries:
                entry=None
                counts["otherTypeRows"]+=1
            else:
                entry=None
                counts["unresolvedRows"]+=1
                unresolved[(key,"ambiguous-or-unmatched-source-key")]+=1
        if not source_refs:
            continue
        if entry is None:
            if forms:
                blockers.append({"sourceKey":key,"forms":[x[0] for x in forms],"refs":source_refs})
            continue
        kind="direct" if tag in DIRECT else "context" if tag in ("– Group","– Mentioned") else "variant"
        entry["readings"].append({"kind":kind,"tag":tag[2:],"sourceKey":key,"forms":forms,"refs":source_refs,**({"refExpansions":expansions} if expansions else {})})
        if kind=="direct":
            entry["aliases"]=sorted(set(entry["aliases"]+[f[0] for f in forms]))
    ids=[e["id"] for e in entries.values()]
    if len(entries)!=4060 or len(ids)!=len(set(ids)) or len(rows)!=5588:
        raise ValueError("Pinned STEP table shape changed")
    # Namespaces are stable even when many entries share the same display name.
    for e in entries.values():
        e["readings"].sort(key=lambda r:(r["kind"],r["sourceKey"],r["tag"],r["refs"]))
    return entries, blockers, counts, unresolved

def attach_geography(entries, ancient, sources, modern):
    source_map={x["friendly_id"]:x["id"] for x in map(json.loads,sources.splitlines()) if x.get("friendly_id")}
    tipnr=source_map["tipnr"]
    pleiades=source_map["pleiades"]
    modern_places={d["id"]:d for d in map(json.loads,modern.splitlines())}
    by_anchor=collections.defaultdict(list)
    for key,entry in entries.items():
        if entry["kind"]=="place":
            by_anchor[anchor_key(key)].append(entry)
    candidate=collections.defaultdict(list)
    stats=collections.Counter()
    for record in map(json.loads,ancient.splitlines()):
        linked=record.get("linked_data",{}).get(tipnr,{})
        tag=linked.get("id")
        # Explicit single upstream crosswalk; no automatic/string-only merge.
        if not isinstance(tag,str) or linked.get("review") in ("automatic","uncertain"):
            if linked: stats["ambiguousSourceLinks"]+=1
            continue
        matches=by_anchor.get(anchor_key(tag),[])
        if len(matches)!=1:
            stats["unmatchedSourceLinks"]+=1
            continue
        entry=matches[0]
        local_refs={base_ref(ref) for r in entry["readings"] if r["kind"]=="direct" for ref in r["refs"]}
        source_refs={base_ref(v.get("osis","")) for v in record.get("verses",[]) if isinstance(v,dict)}
        common=sorted((local_refs & source_refs)-{None})
        if not common:
            stats["noSharedReference"]+=1
            continue
        shared="Gen.33.18" if entry["sourceKey"]=="Shechem@Gen.12.6-Act" and "Gen.33.18" in common else common[0]
        candidate[entry["id"]].append((entry,record,tag,shared))
    for matches in candidate.values():
        if len(matches)!=1:
            override=GEO_OVERRIDE.get(matches[0][0]["sourceKey"])
            reviewed=[m for m in matches if m[1]["id"]==override]
            if len(reviewed)!=1:
                stats["multiplePlaceRecords"]+=1
                continue
            matches=reviewed
            stats["reviewedPlaceOverrides"]+=1
        entry, record, tag, shared=matches[0]
        rid=record["id"]
        if not re.fullmatch(r"a[0-9a-f]{6}",rid):
            raise ValueError("Invalid OpenBible place ID")
        geo={"sourceId":rid,"url":"https://www.openbible.info/geo/ancient/"+rid,
             "linkedSourceKey":tag,"sharedVerse":shared,"status":"unlocated"}
        plid=record.get("linked_data",{}).get(pleiades,{}).get("id")
        if isinstance(plid,str) and re.fullmatch(r"[0-9]{1,12}",plid):
            geo["pleiades"]="https://pleiades.stoa.org/places/"+plid
        associations=record.get("modern_associations",{})
        if associations:
            geo["status"]="uncertain"
        # Preserve no shapes, images, quoted text, or OSM-derived precise
        # geometry. A point is a conservative display anchor, not proof.
        resolutions=[r for i in record.get("identifications",[]) for r in i.get("resolutions",[])]
        if len(associations)==1 and resolutions:
            mid, assoc=next(iter(associations.items()))
            checked_points=[]
            eligible=True
            for r in resolutions:
                if (r.get("modern_basis_id")!=mid or r.get("lonlat_type")!="point"
                    or r.get("special") or r.get("precise_geometry_id") or r.get("geometry_id")
                    or r.get("geometry_radius_meters") or type(r.get("best_path_score")) is not int
                    or r["best_path_score"]<500):
                    eligible=False
                    break
                try:
                    lon,lat=map(float,r["lonlat"].split(","))
                except (ValueError,TypeError,KeyError):
                    eligible=False
                    break
                if not math.isfinite(lon) or not math.isfinite(lat) or not -180<=lon<=180 or not -90<=lat<=90:
                    eligible=False
                    break
                checked_points.append((lon,lat))
            name=assoc.get("name")
            modern_record=modern_places.get(mid,{})
            coordinate_source=modern_record.get("coordinates_source",{}) or {}
            coordinate_id=coordinate_source.get("id")
            coordinate_kind=coordinate_source.get("type")
            if coordinate_kind=="wikidata" and isinstance(coordinate_id,str) and re.fullmatch(r"Q[1-9]\d*",coordinate_id):
                coordinate_provenance={"label":"Wikidata structured data","url":"https://www.wikidata.org/wiki/"+coordinate_id,"license":"CC0"}
            elif coordinate_kind=="pleiades" and isinstance(coordinate_id,str) and re.fullmatch(r"[0-9]{1,12}",coordinate_id):
                coordinate_provenance={"label":"Pleiades gazetteer","url":"https://pleiades.stoa.org/places/"+coordinate_id,"license":"CC BY 3.0"}
            else:
                coordinate_provenance=None
            try: modern_point=tuple(map(float,modern_record.get("lonlat","").split(",")))
            except (ValueError,TypeError): modern_point=()
            eligible=eligible and coordinate_provenance is not None and modern_record.get("geometry")=="point" and bool(checked_points) and modern_point==checked_points[0]
            if eligible and len(set(checked_points))==1 and type(assoc.get("score")) is int and assoc["score"]>=900 and isinstance(name,str) and len(name)<=150 and not any(ord(c)<32 for c in name):
                geo.update(status="approximate",point=list(checked_points[0]),modernName=name,score=assoc["score"],coordinateSource=coordinate_provenance)
                stats["approximatePoints"]+=1
        entry["geography"]=geo
        stats["linkedPlaces"]+=1
    return stats

def build(tipnr,ancient,sources,modern):
    entries,blockers,counts,unresolved=read_tipnr(tipnr)
    geo=attach_geography(entries,ancient,sources,modern)
    books=collections.defaultdict(set)
    for entry in entries.values():
        for reading in entry["readings"]:
            for ref in reading["refs"]:
                key=base_ref(ref)
                if key:
                    books[key.split(".")[0]].add((entry["id"],ref))
    coverage={"rawTypedEntities":len(entries),
      "people":sum(e["kind"]=="person" for e in entries.values()),
      "places":sum(e["kind"]=="place" for e in entries.values()),
      "unreferencedEntities":sorted(e["id"] for e in entries.values() if not e["readings"]),
      "sourceBookReferenceCounts":{b:len(books[b]) for b in sorted(books)},
      "sourceBookCount":len(books),
      "unmappedHeadingOrLXXReferences":sum(1 for e in entries.values() for r in e["readings"] for ref in r["refs"] if base_ref(ref) is None),
      "sourceRows":dict(counts),"geography":dict(geo),
      "unresolved":[{"sourceKey":key,"reason":why,"count":count} for (key,why),count in sorted(unresolved.items())],
      "scope":"STEP 66-book source index; no verified complete Catholic deuterocanonical coverage"}
    if len(books)!=66:
        raise ValueError("Unexpected pinned STEP book coverage")
    return {"schema":1,"provenance":[
      {"id":"step-tipnr","label":"STEP Bible · TIPNR","url":"https://github.com/STEPBible/STEPBible-Data/tree/"+STEP_COMMIT,
       "publisher":"STEP Bible (based on work at Tyndale House Cambridge)","license":"CC BY 4.0","revision":STEP_COMMIT,
       "file":STEP_FILE,"sha256":STEP_HASH,"changes":"Structured IDs, proper-name forms and reference fields only; AI descriptions and Bible text excluded. Namespaces, explicit comma shorthand expansion and source mapping statuses added."},
      {"id":"openbible-geocoding","label":"OpenBible.info · Bible Geocoding","url":"https://github.com/openbibleinfo/Bible-Geocoding-Data/tree/"+OB_COMMIT,
       "publisher":"OpenBible.info","license":"CC BY 4.0","revision":OB_COMMIT,"sha256":OB_ANCIENT_HASH,
       "sourceMetadataSha256":OB_SOURCE_HASH,"modernMetadataSha256":OB_MODERN_HASH,"changes":"Explicit unique TIPNR crosswalk and shared reference. Conservative approximate point only with explicit Wikidata/Pleiades coordinate provenance, no shapes, images or quoted text."}],
      "coverage":coverage,"entries":sorted(entries.values(),key=lambda e:e["id"]),
      "blockers":sorted(blockers,key=lambda e:(e["sourceKey"],e["refs"]))}

def write_catalogue(path, data):
    # Deterministic, diff-readable generated data: one compact entity per line.
    p=Path(path)
    if p.is_symlink():
        raise ValueError("Refusing output symlink")
    def encoded(x): return json.dumps(x,ensure_ascii=False,separators=(",",":"),sort_keys=True)
    prefix={k:v for k,v in data.items() if k not in ("entries","blockers")}
    with p.open("w",encoding="utf-8",newline="\n") as out:
        out.write(encoded(prefix)[:-1]+',\n"entries":[\n')
        for i,entry in enumerate(data["entries"]):
            out.write(encoded(entry)+("," if i+1<len(data["entries"]) else "")+"\n")
        out.write('],\n"blockers":[\n')
        for i,entry in enumerate(data["blockers"]):
            out.write(encoded(entry)+("," if i+1<len(data["blockers"]) else "")+"\n")
        out.write("]}\n")

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--tipnr",required=True);p.add_argument("--ancient",required=True);p.add_argument("--sources",required=True);p.add_argument("--modern",required=True);p.add_argument("--output",required=True)
    a=p.parse_args()
    data=build(checked(a.tipnr,STEP_HASH,8202454),checked(a.ancient,OB_ANCIENT_HASH,11550193),checked(a.sources,OB_SOURCE_HASH,225544),checked(a.modern,OB_MODERN_HASH,3224520))
    write_catalogue(a.output,data)
    print(json.dumps(data["coverage"],ensure_ascii=False,sort_keys=True))

if __name__=="__main__":
    main()
