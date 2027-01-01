import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const tile=readFileSync(new URL('../public/paper-grain.png',import.meta.url))
const lum=rgb=>rgb.map(v=>v/255).reduce((sum,x,i)=>sum+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4),0)
const rgb=hex=>[...Buffer.from(hex,'hex')]
const mix=(a,b,t)=>a.map((v,i)=>Math.floor(v*(1-t)+b[i]*t))
test('original parchment tile has fixed pixel size and bounded transfer bytes',()=>{
 assert.equal(tile.subarray(0,8).toString('hex'),'89504e470d0a1a0a')
 assert.equal(tile.readUInt32BE(16),256);assert.equal(tile.readUInt32BE(20),256)
 assert.ok(tile.length<=40_000)
 assert.equal(createHash('sha256').update(tile).digest('hex'),'ed9dfb66a82eecb4d659fd4f560b1260bd5d343b4fb3670a6d48429f2640d757')
})
test('paper text contrast conservatively exceeds 4.5:1 at darkest bounded composite',()=>{
 const worst=mix(mix(rgb('f6ead0'),rgb('946125'),25/255),[105,73,34],24/255)
 for(const fg of ['14271c','465748','1c543f','77470f'])assert.ok((lum(worst)+.05)/(lum(rgb(fg))+.05)>=4.5,fg)
})
