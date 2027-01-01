#!/usr/bin/env python3
"""Reproduce a bounded Levant road comparison from exact licensed snapshots.
No network. Supply the original NDJSON and two Natural Earth GeoJSON files.
Only source vertices and derived rectangular clipping points are retained.
"""
import hashlib, json, math, re, sys
from pathlib import Path

B=[34.2,30.8,36.8,33.7]
SOURCES={
 'itinere.geojson':'01da9b3094bc00f57ffcfa9ae1ddecb94c23b3dd9e38119d48c611ae07ad290a',
 'naturalearth-roads-5.0.0.geojson':'66a0c7b438e92fd124822cc5921cfa11042f48c294ade5e0f03f2c6640fd0248',
 'naturalearth-places-5.0.0.geojson':'1e4eefe1107f27a7a1a0c119b99e0f9292b3c9d776f238da09f81820409ec6a6',
 'pleiades/678326.json':'37cd191d431d48e71326ddff3a440e36a0d537e01df93e7520b2ef8ff164b906',
 'pleiades/678378.json':'1eacf29f60ce60e5204561a97c48aaa9f44b679635daf0b34efc96ea2a41c8fb',
 'pleiades/678387.json':'b97f4ae37db62f199d85ae4b0ec04a7e8951a33e9631f85d7a9875367b2199b0',
 'pleiades/678431.json':'9363977b5a871c50cd82a7a3455512ff7d25daf8effcb901b1baefe763650fa7',
 'pleiades/687902.json':'49e4fa298b36ffab78b57b0f726c359cf6ca76a939f7ae6d48bdeda1b5478050',
 'pleiades/687915.json':'506c2e70b406a9dd52a7857f55863263c11d4a76e45e805cd966da4a99ba9edd',
}
# Additional gazetteer places selected as region context, not exact event sites.
EXTRA={678387,678431,678378,678326,687915,687902}
def valid_point(p):return len(p)==2 and all(isinstance(v,(float,int)) and math.isfinite(v) for v in p) and -180<=p[0]<=180 and -90<=p[1]<=90
def inside(p):return B[0]<=p[0]<=B[2] and B[1]<=p[1]<=B[3]
def segment(a,b):
    # Liang-Barsky rectangular intersection; no route interpolation except
    # a straight clipping point on the original digitized line segment.
    dx,dy=b[0]-a[0],b[1]-a[1]
    lo,hi=0.,1.
    for p,q in [(-dx,a[0]-B[0]),(dx,B[2]-a[0]),(-dy,a[1]-B[1]),(dy,B[3]-a[1])]:
        if p==0:
            if q<0:return None
        else:
            x=q/p
            if p<0:lo=max(lo,x)
            else:hi=min(hi,x)
            if lo>hi:return None
    def at(t):
        if t==0:return a
        if t==1:return b
        return [round(a[0]+dx*t,6),round(a[1]+dy*t,6)]
    return at(lo),at(hi)
def clip(line):
    assert all(valid_point(p) for p in line)
    if max(p[0] for p in line)<B[0] or min(p[0] for p in line)>B[2] or max(p[1] for p in line)<B[1] or min(p[1] for p in line)>B[3]:return []
    result=[]
    for a,b in zip(line,line[1:]):
        part=segment(a,b)
        if part is None:continue
        x,y=part
        if x==y:continue
        if result and result[-1][-1]==x:result[-1].append(y)
        else:result.append([x,y])
    return result
def date(v):return v if isinstance(v,int) and v not in (0,9999) else None
def chronology(p):
    start,end=date(p.get('lowerDate')),date(p.get('upperDate'))
    period=p.get('constructionPeriod') or ''
    # Only explicit CE integer years in the source's own construction label.
    # Do not infer a reign from names or treat a broad BCE–CE label as precise.
    m=re.search(r'\((\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?\s*CE\)$',period)
    a,b=(int(m[1]),int(m[2] or m[1])) if m else (None,None)
    if (start is not None and start>100) or (a is not None and a>100) or (end is not None and end<1):return 'other-dated'
    if (start is not None and 1<=start<=100) or (a is not None and a<=100 and b>=1) or (start is not None and start<1 and end is not None and end>=1):return 'first-dated'
    return 'undated'
def box(lines):
    points=[p for l in lines for p in l]
    return [min(p[0] for p in points),min(p[1] for p in points),max(p[0] for p in points),max(p[1] for p in points)]
def main(directory,out):
    for name,digest in SOURCES.items():assert hashlib.file_digest((directory/name).open('rb'),'sha256').hexdigest()==digest,name
    hist=[];extra={}
    for line in (directory/'itinere.geojson').open():
        r=json.loads(line);p=r['properties']
        if p['type'] not in ('Main Road','Secondary Road') or not p['bibliography']:continue
        assert r['geometry']['type']=='LineString'
        lines=clip(r['geometry']['coordinates'])
        if not lines:continue
        assert p['segmentCertainty'] in ('Certain','Conjectured','Hypothetical') and r['id']==p['_id']
        hist.append(dict(id=r['id'],name=p['name'],type=p['type'],certainty=p['segmentCertainty'],chronology=chronology(p),dates=[p.get(k) for k in ('lowerDate','lowerDateError','upperDate','upperDateError')],period=p.get('constructionPeriod'),author=p['author'],bibliography=p['bibliography'],box=box(lines),lines=lines))
        for place in r.get('pleiadesPlaces') or []:
            if place['id'] not in EXTRA:continue
            q=place['properties'];pt=place['geometry']['coordinates']
            assert valid_point(pt) and inside(pt) and q['url']==f"https://pleiades.stoa.org/places/{place['id']}"
            item=dict(id=place['id'],name=q['name'],point=pt,start=q['startYear'],end=q['endYear'])
            if place['id'] in extra:assert extra[place['id']]==item
            extra[place['id']]=item
    assert set(extra)==EXTRA
    for pid,item in extra.items():
        name=f'pleiades/{pid}.json'
        record=json.load((directory/name).open())
        assert record['id']==str(pid) and record['title']==item['name'] and 'Creative Commons Attribution 3.0' in record['rights']
        matches=[l for l in record['locations'] if l['geometry']['type']=='Point' and [round(v,6) for v in l['geometry']['coordinates']]==item['point']]
        assert len(matches)==1
        location=matches[0]
        assert location['start']==item['start'] and location['end']==item['end'] and location['associationCertainty']=='certain'
        item.update(locationId=location['id'],creators=list(dict.fromkeys([p['name'] for p in record['creators']+location['creators']])),accuracy=location['accuracy_value'],archiveHash=SOURCES[name])
    modern=[]
    for i,r in enumerate(json.load((directory/'naturalearth-roads-5.0.0.geojson').open())['features']):
        p=r['properties'];g=r['geometry']
        if p['featurecla']!='Road':continue
        raw=[g['coordinates']] if g['type']=='LineString' else g['coordinates']
        lines=[part for l in raw for part in clip(l)]
        if not lines:continue
        modern.append(dict(id=i,sourceId=p['rwdb_rd_id'],name=p['name'],type=p['type'],rank=p['scalerank'],box=box(lines),lines=lines))
    places=[]
    for r in json.load((directory/'naturalearth-places-5.0.0.geojson').open())['features']:
        p=r['properties'];point=r['geometry']['coordinates']
        if inside(point):places.append(dict(id=p['NE_ID'],name=p['NAME'],point=point))
    # Any future snapshot or schema requires independent review, not silently
    # substituting geometry or editing these immutable source identities.
    result=dict(schema=1,bounds=B,historical=sorted(hist,key=lambda r:r['id']),modern=modern,modernPlaces=sorted(places,key=lambda r:r['id']),extraAncient=sorted(extra.values(),key=lambda r:r['id']))
    out.write_text(json.dumps(result,ensure_ascii=False,separators=(',',':'))+'\n')
    for key in ('historical','modern','modernPlaces','extraAncient'):print(key,len(result[key]))
    print('bytes',out.stat().st_size)
if __name__=='__main__':
    assert len(sys.argv)==3,'Usage: extract-road-atlas.py <directory of three source files> <output.json>'
    main(Path(sys.argv[1]),Path(sys.argv[2]))
