"""Reproduce cropped public-domain Natural Earth map assets from verified local files.
No network or installation. Usage: python3 scripts/prepare-atlas-data.py INPUT_DIR
Requires Pillow for raster crop/recolor; all source SHA256 values are in the manifest.
"""
import hashlib
import json
import math
import sys
import tempfile
import zipfile
from pathlib import Path

from PIL import Image, ImageOps

ROOT=Path(__file__).resolve().parents[1]
DEST=ROOT/"public/maps"
BOUNDS=(-18,18,58,58) # W,S,E,N; modern regional context
PIN="ca96624a56bd078437bca8184e78163e5039ad19"
INPUTS={
    "ne_10m_land.geojson":"1ac90796408bc6ad6911d69448485d3c4dbf2190370080368a09976e1c9f7416",
    "ne_10m_lakes.geojson":"2d036f53dedec578001c5c30c2959ee7d4eebc1306900fa4367c49929ec8f2d9",
    "ne_10m_rivers_lake_centerlines.geojson":"bb854a900ecbd3b408df46d5e16e3e0f974ba55993f9d8b5c26e855273c0905a",
    "ne_50m_land.geojson":"e874b27a51d146452be360cafb3cc50c86001074a67d534113e6534682f9826b",
    "ne_50m_lakes.geojson":"d350b75978b26fe839b797c2c529b2fb8f47fb3983c03f4964e36d5df9378a52",
    "ne_50m_rivers_lake_centerlines.geojson":"f286e0ce978fde999ca2d7a78c764be08542e19b63cded52b05c12d5173ccc51",
    "ne_10m_geography_marine_polys.geojson":"53f865e8ffa966cdd402145c82c5cd14ee7ce974cd0eb9a3f59f03a4cfd2d66c",
    "N31E035.tif":"684ce41b42be8c020c721c7f92c7f5f02df482633df3897c0496b016a39311fa",
    "N32E035.tif":"0396c10a3a11df637e12b90034c1b68158f7abf3c402f61dca81c7c3bf2dfe32",
    "SR_LR.zip":"e3aa47b13aff26e1b4b3792a94100d8667d3147046aeac7840be00a15f839d18",
}
def digest(p):
    with p.open("rb") as f: return hashlib.file_digest(f,"sha256").hexdigest()
def verify(source):
    for name,expected in INPUTS.items():
        if digest(source/name)!=expected: raise ValueError("Unexpected source checksum: "+name)
def xy(point): return [round(point[0],4),round(point[1],4)]
def box(points):
    xs,ys=zip(*points)
    return [min(xs),min(ys),max(xs),max(ys)]
def intersects(b):
    w,s,e,n=BOUNDS
    return b[0]<=e and b[2]>=w and b[1]<=n and b[3]>=s
def clipped_ring(points):
    # Sutherland-Hodgman rectangle clipping. Artificial cut edges lie on the
    # regional crop boundary; renderer retains a coarse global fallback there.
    pts=[list(p[:2]) for p in points]
    if pts and pts[0]==pts[-1]: pts.pop()
    for axis,edge,sign in [(0,BOUNDS[0],1),(0,BOUNDS[2],-1),(1,BOUNDS[1],1),(1,BOUNDS[3],-1)]:
        if not pts: break
        result=[]; prev=pts[-1]; prior=(prev[axis]-edge)*sign>=0
        for curr in pts:
            inside=(curr[axis]-edge)*sign>=0
            if inside!=prior:
                t=(edge-prev[axis])/(curr[axis]-prev[axis])
                result.append([prev[0]+t*(curr[0]-prev[0]),prev[1]+t*(curr[1]-prev[1])])
            if inside: result.append(curr)
            prev,prior=curr,inside
        pts=result
    pts=[xy(p) for p in pts]
    return pts+[pts[0]] if len(pts)>=3 else []
def polygons(data):
    out=[]
    for feature in data["features"]:
        geom=feature["geometry"]
        if geom["type"] not in ("Polygon","MultiPolygon"): continue
        for poly in ([geom["coordinates"]] if geom["type"]=="Polygon" else geom["coordinates"]):
            if not intersects(box(poly[0])): continue
            rings=[r for coords in poly if (r:=clipped_ring(coords))]
            if rings: out.append([box(rings[0]),rings])
    return out
def lines(data):
    out=[]
    for feature in data["features"]:
        p=feature["properties"]; geom=feature["geometry"]
        # Lake centerlines are not visible streams.
        if p.get("featurecla")!="River": continue
        name=p.get("name_en") or p.get("name") or ""
        rank=int(p.get("scalerank") or 0)
        for line in ([geom["coordinates"]] if geom["type"]=="LineString" else geom["coordinates"]):
            if len(line)<2 or not intersects(box(line)): continue
            out.append([box(line),name,rank,[xy(point) for point in line]])
    return out
def point_in_ring(x,y,ring):
    inside=False
    for a,b in zip(ring,ring[1:]+ring[:1]):
        if (a[1]>y)!=(b[1]>y) and x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]: inside=not inside
    return inside

def water_labels(data):
    selected={"Mediterranean Sea":0,"Black Sea":0,"Red Sea":0,"Aegean Sea":1,"Adriatic Sea":1,
              "Gulf of Suez":2,"Gulf of Aqaba":2,"Sea of Galilee":4,"Dead Sea":4,"Ionian Sea":1}
    result=[]
    for f in data["features"]:
        name=f["properties"].get("name_en") or f["properties"].get("name")
        if name not in selected: continue
        geom=f["geometry"]; polygons_=([geom["coordinates"]] if geom["type"]=="Polygon" else geom["coordinates"])
        for polygon in polygons_:
            w,s,e,n=box(polygon[0]); w=max(w,BOUNDS[0]);s=max(s,BOUNDS[1]);e=min(e,BOUNDS[2]);n=min(n,BOUNDS[3])
            if w>=e or s>=n: continue
            # Representative label positions sampled inside actual marine
            # polygons; no centroid fabricated in a neighbouring land area.
            points=[]
            for i in range(1,9):
                for j in range(1,9):
                    x=w+(e-w)*i/9;y=s+(n-s)*j/9
                    if point_in_ring(x,y,polygon[0]) and not any(point_in_ring(x,y,hole) for hole in polygon[1:]): points.append(xy([x,y]))
            if points: result.append([name,selected[name],points])
    return result

def high_relief(source,name,tile_north,w,s,e,n,output):
    # GeoTIFF pixel-is-point, WGS84 (confirmed tags). Derive exact crop edges
    # from pixel centers and original 1 arc-second spacing.
    step=1/3600
    with Image.open(source/name) as grid:
        if grid.mode!="I" or grid.size!=(3601,3601) or grid.tag_v2.get(33922)!=(0.,0.,0.,35.,tile_north,0.): raise ValueError("Unexpected elevation tile metadata")
        if grid.tag_v2.get(33550)!=(step,step,0.): raise ValueError("Unexpected elevation spacing")
        left,top,right,bottom=tuple(round(v*3600) for v in (w-35,tile_north-n,e-35,tile_north-s))
        crop=grid.crop((left,top,right,bottom));width,height=crop.size
        values=list(crop.getdata()); pixels=bytearray(width*height*4)
        dx=111200*step*math.cos(math.radians((s+n)/2));dy=111200*step
        for y in range(height):
            for x in range(width):
                i=y*width+x;v=values[i]
                if v < -1000 or v > 9000: shade=.72
                else:
                    neighbours=[values[y*width+max(0,x-1)],values[y*width+min(width-1,x+1)],values[max(0,y-1)*width+x],values[min(height-1,y+1)*width+x]]
                    if any(k < -1000 or k > 9000 for k in neighbours): shade=.72
                    else:
                        gx=(neighbours[1]-neighbours[0])/(2*dx);gy=(neighbours[3]-neighbours[2])/(2*dy)
                        # NW light at 45° elevation; purely illustrative shade
                        # of modern measured terrain, not historical structures.
                        dot=(0.5*gx+0.5*gy+math.sqrt(.5))/math.sqrt(1+gx*gx+gy*gy)
                        shade=min(1,max(.18,.3+.64*dot))
                rgb=tuple(round(a+(b-a)*shade) for a,b in zip((102,85,55),(249,237,202)))
                # Feather at data boundaries (about 16% of the smaller crop).
                # Preserve full measured shade in its interior.
                edge=min(x,y,width-1-x,height-1-y)
                alpha=round(255*min(1,edge/max(16,min(width,height)*.16)))
                pixels[i*4:i*4+4]=bytes((*rgb,alpha))
        Image.frombytes("RGBA",(width,height),bytes(pixels)).save(DEST/output,format="WEBP",quality=83,method=6)
    return [35+(left-.5)*step,tile_north-(bottom-.5)*step,35+(right-.5)*step,tile_north-(top-.5)*step]

def main(source):
    verify(source)
    DEST.mkdir(parents=True,exist_ok=True)
    def read(n): return json.loads((source/(n+".geojson")).read_text())
    labels=water_labels(read("ne_10m_geography_marine_polys"))
    for level in (10,50):
        payload={"scale":level,"bounds":BOUNDS,"land":polygons(read(f"ne_{level}m_land")),"lakes":polygons(read(f"ne_{level}m_lakes")),"rivers":lines(read(f"ne_{level}m_rivers_lake_centerlines")),"waterLabels":labels}
        (DEST/f"physical-{level}.json").write_text(json.dumps(payload,separators=(",",":"),ensure_ascii=True)+"\n")
    # The archive world file gives 0.02222222 degrees/pixel, pixel-center
    # origin (-179.9888889,89.9888889), WGS84. Actual archive version 2.0.0.
    with zipfile.ZipFile(source/"SR_LR.zip") as z, tempfile.TemporaryDirectory() as tmp:
        info=z.getinfo("SR_LR.tif")
        if info.file_size!=131322598: raise ValueError("Unexpected raster length")
        target=Path(tmp)/"SR_LR.tif"
        with z.open(info) as inp,target.open("wb") as dst:
            while chunk:=inp.read(65536): dst.write(chunk)
        # Fixed, verified size; raise the Pillow bomb threshold only for this source.
        Image.MAX_IMAGE_PIXELS=140_000_000
        with Image.open(target) as raster:
            if raster.size!=(16200,8100): raise ValueError("Unexpected raster geometry")
            w,s,e,n=BOUNDS
            crop=raster.crop(tuple(round(x*45) for x in (w+180,90-n,e+180,90-s))).convert("L")
            # Preserve relative shade; warm parchment palette makes relief clear.
            tinted=ImageOps.colorize(crop,black="#9a835c",white="#f5e8c6")
            tinted.save(DEST/"relief.webp",format="WEBP",quality=83,method=6)
    local_relief=[
        {"file":"jerusalem-relief.webp","bounds":high_relief(source,"N31E035.tif",32.,35.15,31.68,35.34,31.9,"jerusalem-relief.webp")},
        {"file":"galilee-relief.webp","bounds":high_relief(source,"N32E035.tif",33.,35.15,32.60,35.80,32.99,"galilee-relief.webp")},
    ]
    files={name:{"sha256":digest(DEST/name),"bytes":(DEST/name).stat().st_size} for name in ("physical-10.json","physical-50.json","relief.webp","jerusalem-relief.webp","galilee-relief.webp")}
    provenance={"version":1,"bounds":BOUNDS,"license":"Public domain (Natural Earth)","terms":"https://www.naturalearthdata.com/about/terms-of-use/","vectorRevision":PIN,"rasterVersionInArchive":"2.0.0","sourceFiles":{name:{"sha256":value,"url":("https://naturalearth.s3.amazonaws.com/10m_raster/SR_LR.zip" if name.endswith(".zip") else (f"https://opentopography.s3.sdsc.edu/raster/SRTM_GL1/SRTM_GL1_srtm/{name}" if name.endswith(".tif") else f"https://raw.githubusercontent.com/nvkelso/natural-earth-vector/{PIN}/geojson/{name}"))} for name,value in INPUTS.items()},"generated":files,"localRelief":local_relief,"localReliefSource":"NASA SRTM GL1 v3 via OpenTopography, acquired 2000, public distribution; https://doi.org/10.5067/MEaSUREs/SRTM/SRTMGL1.003","localReliefLicenseSource":"https://data.usgs.gov/datacatalog/data/USGS%3AEROS5e83a3ee1af480c5"}
    (DEST/"provenance.json").write_text(json.dumps(provenance,indent=2)+"\n")
if __name__=="__main__":
    if len(sys.argv)!=2: raise SystemExit("Provide local verified Natural Earth source directory")
    main(Path(sys.argv[1]))
