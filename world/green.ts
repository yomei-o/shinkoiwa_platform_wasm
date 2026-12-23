// Trees: street trees along the bigger streets and in the parks (OSM). After ochanomizu_kandagawa_wasm. Crowns are
// clumps of leaf cards (never spheres), with trunks and a few branches.
import * as T from 'three'
import { leafy, leafMat, random, at as place, bunch } from '../scene/kit'
import type { Osm } from './osm'
import type { Ground } from './ground'
import { Path } from './path'

export const greenStats:{kept:number,dropped:number,trees:[number,number][]}={kept:0,dropped:0,trees:[]}
type Tree={x:z,z:number,h:number,w:number,tone:'green'|'autumn'|'dark'}
type z=number

export function buildGreen(osm:Osm,ground:Ground,clear:(x:number,z:number,r:number)=>boolean=()=>true){
  const r=random(91)
  const trees:Tree[]=[]
  // street trees along the bigger streets round the station (zelkova, ginkgo: Katsushika's
  // avenues), both sides, every 11-17 m; and trees scattered in the parks
  for(const rd of osm.roads){
    const w=({primary:14,secondary:12,tertiary:9} as Record<string,number>)[rd.k];if(!w||rd.bridge)continue
    const P=new Path(rd.g as [number,number][]);if(P.len<20)continue
    for(const sd of [1,-1]){const f=P.offset(sd*(w/2+1.3),2)
      for(let s=6+r()*8;s<f.len;s+=11+r()*6){const a=f.at(s);if(Math.hypot(a.x,a.z)>700)continue
        trees.push({x:a.x,z:a.z,h:6.5+r()*3.5,w:2.2+r()*1.2,tone:r()<.15?'autumn':'green'})}}
  }
  for(const lu of osm.landuse??[]){
    if(!['park','grass','recreation_ground'].includes(lu.k))continue
    let x0=1e9,z0=1e9,x1=-1e9,z1=-1e9;for(const [x,z] of lu.g){x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}
    if(Math.hypot((x0+x1)/2,(z0+z1)/2)>800)continue
    const inside=(x:number,z:number)=>{let c=false;const g=lu.g;for(let i=0,j=g.length-1;i<g.length;j=i++){const [xi,zi]=g[i],[xj,zj]=g[j];if((zi>z)!==(zj>z)&&x<(xj-xi)*(z-zi)/(zj-zi)+xi)c=!c}return c}
    for(let x=x0;x<x1;x+=9)for(let z=z0;z<z1;z+=9){const jx=x+r()*6,jz=z+r()*6;if(!inside(jx,jz)||r()<.35)continue
      trees.push({x:jx,z:jz,h:5+r()*5,w:2+r()*1.6,tone:r()<.2?'autumn':'green'})}
  }
  // only where a tree can stand: off the carriageways, the tracks, the river and the buildings
  // (the crown's trunk clear by a metre; world/build.ts treeClear)
  const n0=trees.length
  for(let i=trees.length-1;i>=0;i--)if(!clear(trees[i].x,trees[i].z,1))trees.splice(i,1)
  greenStats.kept=trees.length;greenStats.dropped=n0-trees.length;greenStats.trees=trees.map(t=>[t.x,t.z])
  const out:T.BufferGeometry[][]=[[],[],[],[]]
  const outA:T.BufferGeometry[][]=[[],[],[],[]]
  const trunks:T.BufferGeometry[]=[]
  const tr=new T.CylinderGeometry(.09,.16,1,6);tr.translate(0,.5,0)
  const CARD=new T.PlaneGeometry(1,1);CARD.userData.keepUV=true
  for(const t of trees){
    const y=ground.height(t.x,t.z)
    trunks.push(place(tr,t.x,y,t.z,1.6,t.h*.55,1.6))
    const tgt=t.tone==='autumn'?outA:out
    if(t.h>=5){
      // A full, rounded crown (zelkova, cherry): a dome of many small leaf cards over a shell
      // of the crown's ellipsoid, thick at the skin and thinning inside, the inner ones dark and
      // the sunlit skin bright; lit as one crown (normals from its centre). A few main limbs show
      // under it. Autumn crowns: thinner, the twigs between.
      const R=t.w,ch=t.h*.62,cy=y+t.h-ch*.55,cx=t.x,cz=t.z
      const keep=t.tone==='autumn'?.6:1
      const nCard=Math.round(R*R*ch*5.5*keep)
      const sun=new T.Vector3(.45,.75,.48).normalize()
      for(let k=0;k<nCard;k++){
        // lumpy ellipsoid: radius modulated by a few lobes
        const a=r()*6.283,u=1-r()*1.75,sb=Math.sqrt(Math.max(0,1-u*u))
        const lobe=.86+.14*Math.sin(a*3+t.x)*Math.cos(u*4+t.z)
        const depth=Math.pow(r(),.35)            // most cards near the skin
        const rr=(.55+.45*depth)*lobe
        const dx=Math.cos(a)*sb*rr,dy=u*rr,dz=Math.sin(a)*sb*rr
        const X=cx+dx*R,Y=cy+dy*ch*.55,Z=cz+dz*R
        const nrm=new T.Vector3(dx,dy*1.3+.15,dz).normalize()
        const lit=nrm.dot(sun)
        const cls=depth<.55?0:lit<-.1?1:lit<.45?2:3
        const sz=.55+r()*.45
        for(const extra of [0,1.5708]){
          const q=place(CARD,X,Y,Z,sz,sz,sz,r()*6.283+extra,(r()-.5)*1.4,(r()-.5)*1.4)
          const na=q.attributes.normal;for(let i=0;i<na.count;i++)na.setXYZ(i,nrm.x,nrm.y,nrm.z)
          tgt[cls].push(q)
        }
      }
      // main limbs from the trunk top into the crown
      for(let k=0;k<6;k++){
        const a=r()*6.283,reach=R*(.4+r()*.35),up=ch*(.2+r()*.3)
        const len=Math.hypot(reach,up)
        const b=new T.CylinderGeometry(.05,.11,len,5);b.translate(0,len/2,0)
        trunks.push(place(b,t.x,y+t.h*.42,t.z,1,1,1,-a,-Math.atan2(reach,up)))
      }
      continue
    }
    // shrubs: a few clumps
    const nb=3+Math.floor(r()*3)
    for(let k=0;k<nb;k++){
      const a=r()*6.283,reach=t.w*(.2+r()*.4)
      const bx=t.x+Math.cos(a)*reach,bz=t.z+Math.sin(a)*reach,by=y+t.h*(.3+r()*.4)
      const cw=t.w*(.4+r()*.3),ch=t.h*(.4+r()*.3)
      leafy(tgt,r,bx,by-ch*.3,bz,cw,ch,cw*(.7+r()*.5))
    }
  }
  const g=new T.Group()
  const greens=[0x24331c,0x3a4f2a,0x4f6636,0x67784a],autumns=[0x4a3626,0x6e4c30,0x8a6638,0x7a7046]
  out.forEach((l,i)=>bunch(g,leafMat(greens[i]),l))
  outA.forEach((l,i)=>bunch(g,leafMat(autumns[i]),l))
  bunch(g,new T.MeshStandardMaterial({color:0x3b3128,roughness:.9}),trunks)
  g.traverse(o=>{if(o instanceof T.Mesh){o.castShadow=true;o.receiveShadow=true}})
  return g
}
