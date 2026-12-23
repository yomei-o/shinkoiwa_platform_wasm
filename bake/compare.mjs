// node compare.mjs out.png a.png b.png [c.png] — images side by side at the same height
// (the reference photo first), for comparing the renders with it.
import { createCanvas, loadImage } from '@napi-rs/canvas'
import { readFileSync, writeFileSync } from 'node:fs'
const [out,...ins]=process.argv.slice(2)
const H=Number(process.env.H??600)
const imgs=await Promise.all(ins.map(f=>loadImage(readFileSync(f))))
const ws=imgs.map(i=>Math.round(i.width*H/i.height))
const c=createCanvas(ws.reduce((a,b)=>a+b+6,-6),H),g=c.getContext('2d')
g.fillStyle='#000';g.fillRect(0,0,c.width,H)
let x=0;imgs.forEach((im,i)=>{g.drawImage(im,x,0,ws[i],H);x+=ws[i]+6})
writeFileSync(out,c.toBuffer('image/png'))
