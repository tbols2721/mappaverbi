#!/usr/bin/env python3
"""Original seamless paper-fibre tile; standard library, fixed seed, no source image."""
import argparse
import hashlib
import math
from pathlib import Path
import struct
import zlib

N = 256
SEED = 0x4D415050
state = SEED

def rand():
    global state
    state ^= (state << 13) & 0xffffffff
    state ^= state >> 17
    state ^= (state << 5) & 0xffffffff
    state &= 0xffffffff
    return state / 4294967296

def grid(n):
    return [[rand() for _ in range(n)] for _ in range(n)]

def sample(g, x, y):
    n = len(g)
    fx, fy = x * n / N, y * n / N
    ix, iy = int(fx), int(fy)
    tx, ty = fx - ix, fy - iy
    tx, ty = tx*tx*(3-2*tx), ty*ty*(3-2*ty)
    return (g[iy % n][ix % n]*(1-tx)+g[iy % n][(ix+1) % n]*tx)*(1-ty)+(g[(iy+1) % n][ix % n]*(1-tx)+g[(iy+1) % n][(ix+1) % n]*tx)*ty

def render():
    global state
    state = SEED
    coarse, mid, fine = grid(4), grid(16), grid(64)
    fibre = [[0.0 for _ in range(N)] for _ in range(N)]
    # Short translucent fibres, wrapped across edges to avoid tile seams.
    for _ in range(520):
        x, y = int(rand()*N), int(rand()*N)
        angle, length, strength = rand()*math.tau, 2+rand()*6, 2+rand()*10
        for step in range(math.ceil(length)):
            xx = (x+round(math.cos(angle)*step)) % N
            yy = (y+round(math.sin(angle)*step)) % N
            fibre[yy][xx] += strength * math.sin(math.pi*(step+.4)/(length+.8))
    rows = bytearray()
    for y in range(N):
        rows.append(0)  # PNG row filter: none
        for x in range(N):
            # Maximum opacity is bounded: fine-grain variation, not ink stains.
            a = round(1 + sample(coarse,x,y)*4 + sample(mid,x,y)*4 + sample(fine,x,y)*3 + rand()*3 + fibre[y][x])
            rows.extend((105, 73, 34, min(24,a)))
    def chunk(kind, data):
        return struct.pack('>I',len(data))+kind+data+struct.pack('>I',zlib.crc32(kind+data)&0xffffffff)
    return b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',N,N,8,6,0,0,0))+chunk(b'IDAT',zlib.compress(rows,9))+chunk(b'IEND',b'')

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--output', type=Path, help='Write a new tile to this explicit path')
    p.add_argument('--check', type=Path, help='Compare an existing tile; do not write')
    args=p.parse_args()
    if bool(args.output)==bool(args.check): p.error('choose exactly one of --output or --check')
    data=render()
    if args.output:
        # Never clobber any pre-existing file, including symlinks.
        with args.output.open('xb') as f: f.write(data)
    else:
        if args.check.read_bytes()!=data: raise SystemExit('Tile does not match deterministic source')
    print(f'{len(data)} bytes; SHA256 {hashlib.sha256(data).hexdigest()}')
if __name__=='__main__': main()
