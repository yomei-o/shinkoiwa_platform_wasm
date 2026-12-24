// node gi.mjs — bake indirect light for the station area (two bounces) into
// assets/data/gi.bin, on all cores. Units are the WASM renderer's ('day' era):
// sun irradiance (10.8, 8.9, 6.6), sky = the summer panorama x 1.38.
// gi_<sky>.bin: 'HGI2', u32 nu nv ny, f32 u0 v0 y0 pu pv py, then
//   float16 [iy][iv][iu][face 6][rgb]  (radiance-equivalent: irradiance / pi; -1 = inside a solid)
import { build } from 'esbuild'
import { Worker } from 'node:worker_threads'
import { resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { cpus } from 'node:os'

const here=dirname(fileURLToPath(import.meta.url))
mkdirSync(resolve(here,'.cache'),{recursive:true})
await build({entryPoints:[resolve(here,'gi-entry.ts')],bundle:true,platform:'node',format:'cjs',
  outfile:resolve(here,'.cache/gi.cjs'),external:['@napi-rs/canvas'],nodePaths:[resolve(here,'node_modules')],
  inject:[resolve(here,'stubs/globals.js')],logLevel:'warning'})
const {gather}=await import(pathToFileURL(resolve(here,'.cache/gi.cjs')).href)
const frame=await import(pathToFileURL(resolve(here,'.cache/gi.cjs')).href)
const t0=Date.now(),log=s=>console.log(((Date.now()-t0)/1000).toFixed(1)+'s',s)
const {pos,alb,emi}=await gather()
log(`${pos.length/9} triangles`)

// Sky panorama (RGBE) as floats.
// The day panorama with the baked clouds (build/clouds.sh), as the WASM page lights with.
const SKY=process.env.SKY??'overcast'
const sk=readFileSync(resolve(here,`../docs/data/sky_${SKY}.bin`))
const skyW=sk.readUInt32LE(4),skyH=sk.readUInt32LE(8)
const sky=new SharedArrayBuffer(skyW*skyH*12),sf=new Float32Array(sky)
let best=0,at=0
for(let i=0;i<skyW*skyH;i++){
  const e=sk[12+i*4+3],s=e?Math.pow(2,e-136):0
  for(let k=0;k<3;k++)sf[i*3+k]=(sk[12+i*4+k]+.5)*s
  const m=sf[i*3]+sf[i*3+1]+sf[i*3+2];if(i<skyW*skyH/2&&m>best){best=m;at=i}
}
const uSun=((at%skyW)+.5)/skyW
let elevSun=(.5-(Math.floor(at/skyW)+.5)/skyH)*Math.PI
const share=a=>{const s=new SharedArrayBuffer(a.byteLength);new Uint8Array(s).set(new Uint8Array(a.buffer,a.byteOffset,a.byteLength));return s}
const posS=share(pos),albS=share(alb),emiS=share(emi)
const {GI:G}=frame
const S0=SKY==="clear"?[-.811,.485,.328]:[-.45,.75,.48],sunL=Math.hypot(...S0),sun=S0.map(v=>v/sunL)
// SEASON=winter: the overcast snow era (src/scene.cpp 'snow'), written to gi_winter.bin.
const WINTER=true   // the engine finds no sun in our panoramas: never tilt them
if(WINTER)elevSun=Math.asin(sun[1])   // an overcast sky has no sun to line up: no tilt   // an overcast sky has no sun to line up: no tilt
const P={...G,D:[frame.D.x,frame.D.z],N:[frame.N.x,frame.N.z],sun,sunE:SKY==='clear'?[70.4,61.8,48.8]:[1.1,1.05,1.0],skyGain:SKY==='clear'?1.3:1.15,uSun:.5,elevSun,
  rays:Number(process.env.RAYS??64),ambient:[1.9,2.05,2.3]}
const total=G.nu*G.nv*G.ny
async function pass(n,prev){
  const out=new SharedArrayBuffer(total*18*4),counter=new SharedArrayBuffer(4)
  const W=cpus().length
  await Promise.all(Array.from({length:W},()=>new Promise((ok,bad)=>{
    const w=new Worker(resolve(here,'gi-worker.mjs'),{workerData:{pos:posS,alb:albS,emi:emiS,sky,skyW,skyH,P:{...P,pass:n},out,prev,counter}})
    w.on('message',ok);w.on('error',bad)
  })))
  log(`pass ${n} done (${W} workers)`)
  return out
}
const p1=await pass(1,null)
const p2=await pass(2,p1)
// Fill probes inside solids from their valid neighbours.
const g=new Float32Array(p2)
for(let it=0;it<6;it++)for(let k=0;k<total;k++)if(g[k*18]<0){
  const iu=k%G.nu,iv=Math.floor(k/G.nu)%G.nv,iy=Math.floor(k/(G.nu*G.nv))
  const acc=new Float32Array(18);let c=0
  for(const [du,dv,dy] of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){
    const a=iu+du,b=iv+dv,y=iy+dy
    if(a<0||b<0||y<0||a>=G.nu||b>=G.nv||y>=G.ny)continue
    const j=(y*G.nv+b)*G.nu+a
    if(g[j*18]<0)continue
    for(let q=0;q<18;q++)acc[q]+=g[j*18+q];c++
  }
  if(c)for(let q=0;q<18;q++)g[k*18+q]=acc[q]/c*(it===5?1:1)
}
for(let k=0;k<total;k++)if(g[k*18]<0)for(let q=0;q<18;q++)g[k*18+q]=0
const head=Buffer.alloc(40);head.write('HGI2');head.writeUInt32LE(G.nu,4);head.writeUInt32LE(G.nv,8);head.writeUInt32LE(G.ny,12)
;[G.u0,G.v0,G.y0,G.pu,G.pv,G.py].forEach((v,i)=>head.writeFloatLE(v,16+i*4))
const giOut=`gi_${SKY}.bin`
// half floats (HGI2): the same values at half the size
const half=new Uint16Array(g.length)
{const f=new Float32Array(1),u=new Uint32Array(f.buffer)
 for(let i=0;i<g.length;i++){f[0]=g[i];const x=u[0],sgn=(x>>>16)&0x8000;let e=((x>>>23)&255)-127+15,m=x&0x7fffff
  if(e<=0){half[i]=sgn;continue}if(e>=31){half[i]=sgn|0x7bff;continue}half[i]=sgn|Math.min(0x7bff,(e<<10)+((m+0x1000)>>>13))}}
writeFileSync(resolve(here,'../assets/data/'+giOut),Buffer.concat([head,Buffer.from(half.buffer)]))
log('assets/data/'+giOut+' written')
void frame
