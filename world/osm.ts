// The OpenStreetMap features the scene is laid out from (bake/data.mjs → osm.json), chained
// into whole tracks. © OpenStreetMap contributors (ODbL).
// The tracks are told apart by where they lie across the line (the track frame of frame.ts),
// not by name: from the south, track 1 and 2 (Sobu local), 3 and 4 (Sobu rapid), then the
// freight lines (the Etchujima branch and the Shinkin line) to the north.
import { Path, type P2 } from './path'
import { toTrack, toWorld, RAIL, LOCAL_U, RAPID_U } from './frame'

export type OsmBuilding={id:number,key?:string,g:P2[],h:number|null,lv:number|null,mh:number|null,ml:number|null,part:boolean,k:string,n?:string}
export type OsmRail={id:number,line:string,name:string|null,tunnel:boolean,bridge:string|null,layer:number|null,svc:string|null,g:P2[]}
export type Osm={buildings:OsmBuilding[],rails:OsmRail[],
  platforms:{id:number,ref:string|null,tunnel:boolean,g:P2[]}[],water:{k:string,g:P2[]}[],
  roads:{id:number,k:string,name:string|null,bridge:string|null,tunnel?:boolean,layer:number|null,lanes:number|null,g:P2[]}[],
  landuse?:{k:string,g:P2[]}[]}

export type Lines={
  tracks:Path[]          // tracks 1..4, all running south-west → north-east (toward Chiba)
  freight:Path[]         // the freight tracks north of track 4 (same direction)
  mids:number[]          // per track: arc length of its platform's middle
  railY:(x:number,z:number)=>number   // rail top (flat through the station)
  // v of a track at u (track frame), for laying out the platforms between them
  vAt:(k:number,u:number)=>number
}

const key=(p:P2)=>Math.round(p[0]*10)+','+Math.round(p[1]*10)

// Grow a polyline from a seed way through ways of the same class that share its end points,
// keeping to the straightest continuation, until it is `reach` metres from the station.
function grow(osm:Osm,seed:OsmRail,same:(r:OsmRail)=>boolean,reach=1100){
  const pool=osm.rails.filter(r=>r!==seed&&same(r)&&r.g.length>1)
  const used=new Set<number>([seed.id])
  let pts:P2[]=[...seed.g]
  for(const end of [1,0]){
    for(let it=0;it<60;it++){
      const tip=end?pts[pts.length-1]:pts[0],prev=end?pts[pts.length-2]:pts[1]
      if(Math.hypot(tip[0],tip[1])>reach)break
      const k=key(tip),dx=tip[0]-prev[0],dz=tip[1]-prev[1],dl=Math.hypot(dx,dz)||1
      let best:OsmRail|null=null,bestDot=-2,bestRev=false
      for(const r of pool){
        if(used.has(r.id))continue
        for(const rev of [false,true]){
          const g=rev?[...r.g].reverse():r.g
          if(key(g[0])!==k)continue
          const ex=g[1][0]-g[0][0],ez=g[1][1]-g[0][1],el=Math.hypot(ex,ez)||1
          const d=(dx*ex+dz*ez)/(dl*el)
          if(d>bestDot){bestDot=d;best=r;bestRev=rev}
        }
      }
      if(!best||bestDot<.9)break
      used.add(best.id)
      const g=bestRev?[...best.g].reverse():best.g
      pts=end?[...pts,...g.slice(1)]:[...[...g].reverse().slice(0,-1),...pts]
    }
  }
  // orient south-west → north-east
  const a=toTrack(pts[0][0],pts[0][1]).u,b=toTrack(pts[pts.length-1][0],pts[pts.length-1][1]).u
  return new Path(a<b?pts:[...pts].reverse())
}

// v of a path where it crosses u (linear search over its points)
function vOf(p:Path,u:number){
  const q=p.pts.map(t=>toTrack(t[0],t[1]))
  for(let i=1;i<q.length;i++){const a=q[i-1],b=q[i];if((a.u-u)*(b.u-u)<=0&&a.u!==b.u){const t=(u-a.u)/(b.u-a.u);return a.v+(b.v-a.v)*t}}
  return NaN
}

export function lines(osm:Osm):Lines{
  // main-line ways crossing the station's cross-section (u = -60), sorted by v
  const main=osm.rails.filter(r=>!r.tunnel&&r.svc===null&&(r.name??'').match(/総武|越中島|新金/))
  const at0=main.map(r=>({r,v:vOf(new Path(r.g),-60)})).filter(o=>o.v===o.v&&Math.abs(o.v)<70).sort((a,b)=>a.v-b.v)
  const cls=(r:OsmRail)=>(r.name??'').match(/緩行/)?'local':(r.name??'').match(/総武本線|快速/)?'rapid':'freight'
  const local=at0.filter(o=>cls(o.r)==='local'),rapid=at0.filter(o=>cls(o.r)==='rapid'),freight=at0.filter(o=>cls(o.r)==='freight')
  if(local.length<2||rapid.length<2)throw Error('tracks not found in osm.json')
  const sameName=(a:OsmRail)=>(r:OsmRail)=>r.name===a.name&&r.svc===null
  const raw=[local[0],local[1],rapid[0],rapid[1]].map(o=>grow(osm,o.r,sameName(o.r)))
  // smooth (the OSM ways are a few long segments: kinks at every node)
  const tracks=raw.map(p=>p.smooth(2,8))
  const fr=freight.map(o=>grow(osm,o.r,r=>cls(r)==='freight',700).smooth(2,8))
  const mid=(p:Path,u0:number,u1:number)=>{const w=toWorld((u0+u1)/2,vOf(p,(u0+u1)/2));return p.project(w.x,w.z).s}
  const vAt=(k:number,u:number)=>vOf(tracks[k],u)
  return {tracks,freight:fr,mids:tracks.map((p,k)=>k<2?mid(p,LOCAL_U[0],LOCAL_U[1]):mid(p,RAPID_U[0],RAPID_U[1])),
    railY:()=>RAIL,vAt}
}
