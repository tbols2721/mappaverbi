"""Adapt selected historical and linguistic observations into separate CC BY-SA 4.0 files.
Run with the local path of a pinned TSV checkout, or omit it to fetch that revision.
The original work by unfoldingWord is available from https://www.unfoldingword.org/utn .
"""
from pathlib import Path
import sys, gzip, re, json, urllib.request, collections
revision='b37199ee5efa8aff74cffd0f1994c44865b6a217'
source=f'https://raw.githubusercontent.com/ding0t/en_tn/{revision}/'
usfm="GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV".split()
codes="Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev".split()
books={b['code']:b['chapters'] for file in Path('public/text').glob('*.gz') for b in json.loads(gzip.decompress(file.read_bytes()))}
def read(code):
    if len(sys.argv)>1:
        path=Path(sys.argv[1]) / ('tn_'+code+'.tsv')
        if not path.exists():path=path.with_name(code+'.tsv')
        return path.read_text()
    return urllib.request.urlopen(source+'tn_'+code+'.tsv',timeout=80).read().decode()

def clean(s):
    s=re.sub(r'\[([^\[\]]+)\]\([^)]+\)',r'\1',s)
    s=re.sub(r'\(See:? (?:\[\[|rc:).*?\)','',s,flags=re.I)
    s=s.replace('**','').replace('*','').replace('\\n',' ').replace('\\r',' ')
    return ' '.join(s.split()).strip()

def prose(s):
    s=clean(s.split('Alternate translation:')[0])
    # Keep complete observations. Drop translation instructions, fragments, and internal links.
    keep=[]
    for line in re.split(r'(?<=[.!?]) +(?=[A-Z])',s):
        if not line or re.search(r'\b(?:you|your|yours|translator|translate|translation|translating|ULT|UST|OET|UHB|GLT|GNT|T4T|see how|see the|see note|see if|see what|see also|see introduction|see [0-9]|see discussion|footnote|chapter introduction|abstract noun|explicitly state|introduced above|alternate rendering|the next note)\b|\[|\]|rc:|http|^\d+\.|^#|[<>#*\\]|\|',line,re.I):break
        if re.match(r'(?:Use|Choose|Try|Consider|Make sure|Retain|State|See |Notice how|Include|Be sure|Express|Refer|Check|Indicate|If |Avoid |In some languages|In the ULT|Compare how|Write this|For example,|Some versions|Do not|In many languages|Follow|Copy|Include|Keep|When translating)',line):break
        if len(' '.join(keep+[line]))>520:break
        keep.append(line)
    text=' '.join(keep)
    if re.search(r'\b(?:represent|refer to|the|because|in order to|that is|such as)\.$',text):return ''
    if not 46<=len(text)<=520 or text[-1:] not in '.?!’”' or text.count('(')!=text.count(')') or text.count('“')!=text.count('”'):return ''
    return text

def pack(code,slug):
    records=collections.defaultdict(lambda:collections.defaultdict(list))
    alternatives=collections.defaultdict(list)
    for line in read(slug).splitlines()[1:]:
        row=line.split('\t')
        if len(row)!=7:continue
        ref,key,_,cat,quote,_,body=row
        hit=re.fullmatch(r'(\d+):(\d+|intro)(?:-(\d+))?',ref)
        if not hit:continue
        c=int(hit[1])
        if not 1<=c<=len(books[code]):continue
        chapter=books[code][c-1]
        if hit[2]=='intro':
            for p in body.split('\\n\\n')[1:5]:
                if p.startswith(('## Religious','## Translation','## Special','## Cultural','## General')):break
                if p.startswith(('#','*','1.','-')):continue
                intro=prose(p)
                if intro and chapter[0][3]:
                    records[c][0].append((1,'',intro,key));break
            continue
        text=prose(body)
        quote=quote.replace('⁠','').replace('&','…')
        if len(quote)>135 or 'rc:' in quote or '\\' in quote:quote=''
        if not re.search('[\u0370-\u03ff\u1f00-\u1fff\u0590-\u05ff]',quote):quote=''
        if not text:
            option=re.search(r'Alternate translation: +\[([^\[\]]{14,155})\]',body)
            n=int(hit[2])
            if option and quote and '…' not in quote and n and n<=len(chapter) and chapter[n-1][3]:
                alternate=clean(option[1])
                if not re.search(r'[<>#*\\]|rc:|http|\.\.\.|…|\bULT\b',alternate) and len(alternate.split())>=3:
                    alternatives[(c,n)].append((len(alternate),quote,alternate,key,'gloss'))
            continue
        score=(bool(quote)*20 + int(bool(re.search(r'culture|custom|often|ancient|purpose|time of|sign of|emphasiz|refers to|means|represent|image of|figure of speech|literally|word for',text,re.I)))*50+min(225,len(text))*.12)
        n=int(hit[2])
        for i in range(n,min(n+5,int(hit[3] or n)+1)):
            if 0<i<=len(chapter) and chapter[i-1][3]:
                records[c][i].append((score,quote,text,key))
    for (c,n),choices in alternatives.items():
        if not records[c].get(n):records[c][n]=choices
    return {c:{n:[r[1:] for r in sorted(entries,reverse=True)[:2]] for n,entries in ch.items()} for c,ch in records.items()}
index={}
parts=[]
part={}
size=total=intros=0
for code,slug in zip(codes,usfm,strict=True):
    book=pack(code,slug)
    length=len(json.dumps(book,ensure_ascii=False).encode())
    if size+length>1300000 and part:
        parts.append(part);part={};size=0
    index[code]=len(parts)
    part[code]=book
    size+=length
    total+=sum(len(a)-(0 in a) for a in book.values())
    intros+=sum(0 in a for a in book.values())
parts.append(part)
Path('src/languageIndex.json').write_text(json.dumps(index,separators=(',',':'))+'\n')
out=Path('public/study')
out.mkdir(parents=True,exist_ok=True)
sizes=[]
for i,p in enumerate(parts):
    data=gzip.compress(json.dumps(p,ensure_ascii=False,separators=(',',':')).encode(),mtime=0)
    (out/f'language-{i}.gz').write_bytes(data)
    sizes.append(len(data))
print(total,'verses,',intros,'chapter notes, compressed file sizes',sizes)
