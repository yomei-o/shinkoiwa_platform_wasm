// node overlay.mjs out.png photo.jpg render.png [alpha] — the render over the photo (same size).
import { createCanvas, loadImage } from '@napi-rs/canvas'
import { readFileSync, writeFileSync } from 'node:fs'
const [out,a,b,al]=process.argv.slice(2)
const A=await loadImage(readFileSync(a)),B=await loadImage(readFileSync(b))
const W=B.width,H=B.height,c=createCanvas(W,H),g=c.getContext('2d')
g.drawImage(A,0,0,W,H);g.globalAlpha=Number(al??.5);g.drawImage(B,0,0,W,H)
writeFileSync(out,c.toBuffer('image/png'))
