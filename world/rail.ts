// The railway on the OSM lines through Shin-Koiwa: the low viaduct (its deck, the concrete side
// walls down to the street and the parapets), the four tracks of the Sobu Line and the freight
// tracks north of them (ballast, sleepers, rails) and the catenary (portal beams and wires).
// Track geometry and catenary after ochanomizu_kandagawa_wasm's world/rail.ts.
import * as T from 'three'
import { sweep, along, type P2, Path } from './path'
import type { Lines } from './osm'
import { RAIL, DECKY, GROUND, RAPID_U, LOCAL_U } from './frame'
import { mat, concrete, canvasMat, random, paintPatina, paintedSteel } from '../scene/kit'
import { put, boxAt, tube, yawOf, flush, sAtU, flatStrip, type Acc } from './common'

// ---- materials
export const railMats=()=>({
  ballast:mat(0xd2c6b6,{map:'ballast_light',rough:.95}),
  sleeper:concrete('#77726a',false),
  rail:mat(0x5d3a28,{rough:.8,metal:.3}),
  head:mat(0xc4c2bc,{rough:.22,metal:.9}),
  steel:paintedSteel('#7c8480'),
  galv:mat(0xc9ccc8,{rough:.45,metal:.35}),
  wire:mat(0x2a2622,{rough:.5,metal:.6}),
  copper:mat(0x5b4a38,{rough:.45,metal:.7}),
  insul:mat(0x6b4a3a,{rough:.4}),
  conc:concrete('#a8a49c'),
  concDark:concrete('#85817a',false),
  // the viaduct's side walls: cast concrete in panels, streaked by decades of rain
  wall:canvasMat(256,256,(c,w,h)=>{c.fillStyle='#a29e95';c.fillRect(0,0,w,h)
    const r=random(23);for(let i=0;i<4000;i++){c.fillStyle=`rgba(${r()<.5?'255,255,255':'40,38,34'},${r()*.07})`;c.fillRect(r()*w,r()*h,1.5,1.5)}
    paintPatina(c,w,h,{streaks:2.2,stains:1.6,cracks:.6,moss:.4,seed:29})
    c.fillStyle='rgba(50,48,44,.35)';c.fillRect(0,0,2,h);c.fillStyle='rgba(50,48,44,.2)';c.fillRect(0,h*.5,w,1.5)},{repeat:true,rough:.9}),
})
export type RailMats=ReturnType<typeof railMats>

// ---- a track: ballast, sleepers, rails; `y` = rail top.
function track(acc:Acc,m:RailMats,p:Path,s0:number,s1:number,y:number,detail:boolean){
  const half=1.067/2,Y=()=>y
  put(acc,m.ballast,sweep(p,[[2.0,DECKY-y],[1.4,-.32],[-1.4,-.32],[-2.0,DECKY-y]],Y,{s0,s1,step:3,tile:3}))
  if(detail)for(const a of along(p,.62,s0+.3,s1))put(acc,m.sleeper,boxAt(2.0,.16,.24,a.x,y-.25,a.z,yawOf(a.dx,a.dz)+Math.PI/2))
  for(const sd of [half,-half]){
    put(acc,m.rail,sweep(p,([[.07,-.17],[.07,-.15],[.012,-.13],[.012,-.04],[-.012,-.04],[-.012,-.13],[-.07,-.15],[-.07,-.17]] as P2[]).map(([l,h])=>[l+sd,h] as P2),Y,{s0,s1,step:4,tile:4}))
    put(acc,m.head,sweep(p,([[.034,-.04],[.034,0],[-.034,0],[-.034,-.04]] as P2[]).map(([l,h])=>[l+sd,h] as P2),Y,{s0,s1,step:4,tile:4}))
  }
}

// ---- catenary: portal masts with a beam across all tracks, and the wires over each.
function catenary(acc:Acc,m:RailMats,tracks:Path[],ref:Path,s0:number,s1:number,spacing:number,y:number,skip:(s:number)=>boolean){
  for(const a of along(ref,spacing,s0,s1)){
    if(skip(a.s))continue
    const nx=a.dz,nz=-a.dx
    const lats=tracks.map(t=>{const p=t.project(a.x,a.z);return p.dist<20?((t.at(p.s).x-a.x)*nx+(t.at(p.s).z-a.z)*nz):NaN}).filter(v=>v===v)
    if(!lats.length)continue
    const lo=Math.min(...lats)-2.6,hi=Math.max(...lats)+2.6,base=y-.4,H=7.0
    const P=(l:number,h:number)=>new T.Vector3(a.x+nx*l,base+h,a.z+nz*l)
    for(const l of [lo,hi]){
      put(acc,m.galv,boxAt(.34,H,.24,a.x+nx*l,base+H/2,a.z+nz*l,yawOf(a.dx,a.dz)))
      for(let h=.6;h<H-.4;h+=.55)put(acc,m.galv,tube(P(l-.15,h),P(l+.15,h+.5),.018))
    }
    for(const h of [H-.15,H-.85])put(acc,m.galv,tube(P(lo,h),P(hi,h),.05,5))
    for(let l=lo;l<hi-.6;l+=.7)put(acc,m.galv,tube(P(l,H-.85),P(l+.7,H-.15),.02))
    for(const l of lats){
      put(acc,m.galv,tube(P(l+.2,H-.85),P(l+.2,5.95),.03))
      put(acc,m.insul,tube(P(l+.2,6.2),P(l+.2,5.85),.05,6))
      put(acc,m.galv,tube(P(l+.2,5.85),P(l,5.25),.022))
    }
  }
  wires(acc,m,tracks,ref,s0,s1,spacing,y)
}
// messenger (sagging) and contact wire on each track, droppers
export function wires(acc:Acc,m:RailMats,tracks:Path[],ref:Path,s0:number,s1:number,spacing:number,y:number){
  for(const t of tracks){
    const a0=t.project(ref.at(s0).x,ref.at(s0).z).s,a1=t.project(ref.at(s1).x,ref.at(s1).z).s
    const step=2.5
    let prev:T.Vector3|null=null,prevC:T.Vector3|null=null
    for(let s=a0;s<=a1;s+=step){
      const a=t.at(s),ph=((s-a0)%spacing)/spacing,sag=4*ph*(1-ph)*.55
      const zig=Math.sin((s-a0)/spacing*Math.PI)*.2,d=t.dir(s),nx=d.dz,nz=-d.dx
      const P=new T.Vector3(a.x+nx*zig*.3,y+6.35-sag,a.z+nz*zig*.3)
      const C=new T.Vector3(a.x+nx*zig,y+5.1,a.z+nz*zig)
      if(prev){put(acc,m.wire,tube(prev,P,.014,3));put(acc,m.copper,tube(prevC!,C,.012,3))}
      if(Math.round(s/step)%2===0)put(acc,m.wire,tube(P,C,.005,3))
      prev=P;prevC=C
    }
  }
}

// The extent of the modelled railway (u)
export const LINE_U=[-720,520] as const

export function buildRail(L:Lines){
  const g=new T.Group(),acc:Acc=new Map(),m=railMats()
  const [t1,t2,t3,t4]=L.tracks
  const north=L.freight.length?L.freight:[t4]
  // the viaduct deck: from 3.4 m south of track 1 to 3 m north of the northmost freight track
  // (or of track 4 where the freight lines have turned away); its top under the ballast
  const sN=(u:number)=>{let v=-1e9;for(const P of [t4,...north]){const s=sAtU(P,u),a=P.at(s);const t=toV(a.x,a.z);if(Math.abs(toU(a.x,a.z)-u)<3)v=Math.max(v,t)}return v}
  const u0=LINE_U[0],u1=LINE_U[1]
  const s10=sAtU(t1,u0),s11=sAtU(t1,u1)
  // lateral of the north edge measured from track 1
  const northLat=(s:number)=>{const a=t1.at(s),u=toU(a.x,a.z),vN=sN(u),v1=toV(a.x,a.z);return vN-v1+3.0}
  put(acc,m.concDark,flatStrip(t1,-3.4,northLat,s10,s11,DECKY-.02,4,4))
  // side walls: concrete from the street up to a parapet 1.1 m over the rails
  const wallTop=RAIL+1.1
  const sideWall=(lat:(s:number)=>number,out:number)=>{
    const pos:number[]=[],uv:number[]=[],idx:number[]=[]
    const n=Math.ceil((s11-s10)/4)
    for(let i=0;i<=n;i++){
      const s=s10+(s11-s10)*i/n,a=t1.at(s),d=t1.dir(s,2),l=lat(s)
      const x=a.x+d.dz*l,z=a.z-d.dx*l
      for(const [yy,k] of [[GROUND-.3,0],[wallTop,1],[wallTop,2],[wallTop,3]] as [number,number][]){
        const o=k>=2?-out*.25:0,ox=d.dz*o,oz=-d.dx*o
        pos.push(x+ox,k===3?DECKY:yy,z+oz);uv.push(s/3,(k===3?DECKY:yy)/3)
      }
    }
    for(let i=0;i<n;i++)for(let j=0;j<3;j++){const a=i*4+j,b=a+1,c=a+4,dd=c+1;if(out>0)idx.push(a,c,b,b,c,dd);else idx.push(a,b,c,b,dd,c)}
    const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(pos,3));gg.setAttribute('uv',new T.Float32BufferAttribute(uv,2));gg.setIndex(idx);gg.computeVertexNormals()
    put(acc,m.wall,gg)
  }
  sideWall(()=>-3.4,-1)
  sideWall(northLat,1)
  // the tracks: detail (sleepers) near the station only
  for(const P of [t1,t2,t3,t4]){
    const a=sAtU(P,u0),b=sAtU(P,u1)
    for(const [x0,x1,det] of [[a,sAtU(P,-420),false],[sAtU(P,-420),sAtU(P,300),true],[sAtU(P,300),b,false]] as [number,number,boolean][])
      track(acc,m,P,x0,x1,RAIL,det)
  }
  for(const P of L.freight){
    const a=Math.max(0,sAtU(P,u0)),b=Math.min(P.len,sAtU(P,u1))
    if(b>a)track(acc,m,P,a,b,RAIL,false)
  }
  // catenary: portal beams outside the canopies; under them the wires hang from the canopies
  // (world/station.ts adds the brackets)
  const inCanopy=(s:number)=>{const a=t4.at(s),u=toU(a.x,a.z);return u>RAPID_U[0]-6&&u<RAPID_U[1]+6}
  const all=[t1,t2,t3,t4,...L.freight]
  catenary(acc,m,all,t4,sAtU(t4,u0),sAtU(t4,u1),50,RAIL,inCanopy)
  void LOCAL_U
  flush(g,acc)
  return g
}
import { toTrack } from './frame'
const toU=(x:number,z:number)=>toTrack(x,z).u
const toV=(x:number,z:number)=>toTrack(x,z).v
