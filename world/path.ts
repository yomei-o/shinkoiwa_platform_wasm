// Polylines in the ground plane (x, z) with arc length, smoothing, offsets, and
// sweeps of a cross-section along them (rails, ballast, walls, girders).
import * as T from 'three'

export type P2=[number,number]

export class Path {
  pts:P2[];cum:number[];len:number
  constructor(pts:P2[]){
    // drop duplicates
    const q:P2[]=[]
    for(const p of pts)if(!q.length||Math.hypot(p[0]-q[q.length-1][0],p[1]-q[q.length-1][1])>.05)q.push([p[0],p[1]])
    this.pts=q;this.cum=[0]
    for(let i=1;i<q.length;i++)this.cum.push(this.cum[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]))
    this.len=this.cum[this.cum.length-1]
  }
  // Position and unit tangent at arc length s (clamped, extrapolated past the ends).
  at(s:number){
    const c=this.cum,p=this.pts
    let i=1
    if(s<=0)i=1;else if(s>=this.len)i=p.length-1
    else{let lo=1,hi=c.length-1;while(lo<hi){const m=(lo+hi)>>1;if(c[m]<s)lo=m+1;else hi=m}i=lo}
    const a=p[i-1],b=p[i],L=c[i]-c[i-1]||1e-6
    const t=(s-c[i-1])/L
    const dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L
    return {x:a[0]+(b[0]-a[0])*t,z:a[1]+(b[1]-a[1])*t,dx,dz}
  }
  // Smooth tangent (central difference over +-h).
  dir(s:number,h=3){
    const a=this.at(s-h),b=this.at(s+h),l=Math.hypot(b.x-a.x,b.z-a.z)||1
    return {dx:(b.x-a.x)/l,dz:(b.z-a.z)/l}
  }
  // Resampled every `step` metres and smoothed (Chaikin-like averaging), as a new path.
  smooth(step=2,passes=3){
    let q:P2[]=[]
    const n=Math.max(2,Math.ceil(this.len/step))
    for(let i=0;i<=n;i++){const a=this.at(this.len*i/n);q.push([a.x,a.z])}
    for(let k=0;k<passes;k++){
      const r:P2[]=[q[0]]
      for(let i=1;i<q.length-1;i++)r.push([(q[i-1][0]+2*q[i][0]+q[i+1][0])/4,(q[i-1][1]+2*q[i][1]+q[i+1][1])/4])
      r.push(q[q.length-1]);q=r
    }
    return new Path(q)
  }
  // Left (+) / right (-) parallel at distance d (left of the direction of travel, looking down
  // with x east and z south: left = (dz, -dx)).
  offset(d:number|((s:number)=>number),step=1){
    const q:P2[]=[]
    const n=Math.max(2,Math.ceil(this.len/step))
    for(let i=0;i<=n;i++){
      const s=this.len*i/n,a=this.at(s),t=this.dir(s,Math.min(2,step*2)),o=typeof d==='number'?d:d(s)
      q.push([a.x+t.dz*o,a.z-t.dx*o])
    }
    return new Path(q)
  }
  slice(s0:number,s1:number,step=1){
    const q:P2[]=[]
    const n=Math.max(1,Math.ceil(Math.abs(s1-s0)/step))
    for(let i=0;i<=n;i++){const a=this.at(s0+(s1-s0)*i/n);q.push([a.x,a.z])}
    return new Path(q)
  }
  reversed(){return new Path([...this.pts].reverse())}
  // Arc length of the point nearest to (x, z), and its signed lateral distance (+ left).
  project(x:number,z:number){
    let best=1e18,bs=0,bl=0
    for(let i=1;i<this.pts.length;i++){
      const a=this.pts[i-1],b=this.pts[i],dx=b[0]-a[0],dz=b[1]-a[1],L2=dx*dx+dz*dz||1e-9
      let t=((x-a[0])*dx+(z-a[1])*dz)/L2;t=Math.max(0,Math.min(1,t))
      const px=a[0]+dx*t,pz=a[1]+dz*t,d2=(x-px)**2+(z-pz)**2
      if(d2<best){best=d2;bs=this.cum[i-1]+Math.sqrt(L2)*t;const L=Math.sqrt(L2);bl=((x-a[0])*dz-(z-a[1])*dx)/L*-1}
    }
    // left = (dz,-dx): lateral = (p-a).(dz,-dx)/L
    return {s:bs,lat:-bl,dist:Math.sqrt(best)}
  }
}

// Sweep a 2D cross-section along a path. The section is a list of (lateral, y) points
// (lateral + = left); `y(s)` lifts it; the strip between consecutive section points
// becomes quads. UVs: u = arc length / tile, v = section length / tile.
export function sweep(path:Path,section:P2[],y:(s:number)=>number,o:{step?:number,tile?:number,s0?:number,s1?:number,closed?:boolean,lateral?:(s:number)=>number}={}){
  const step=o.step??2,tile=o.tile??2
  const s0=o.s0??0,s1=o.s1??path.len
  const n=Math.max(1,Math.ceil((s1-s0)/step))
  const m=section.length
  const sec=o.closed?[...section,section[0]]:section
  const M=sec.length
  const vlen=[0];for(let j=1;j<M;j++)vlen.push(vlen[j-1]+Math.hypot(sec[j][0]-sec[j-1][0],sec[j][1]-sec[j-1][1]))
  const pos:number[]=[],uv:number[]=[],idx:number[]=[]
  for(let i=0;i<=n;i++){
    const s=s0+(s1-s0)*i/n,a=path.at(s),t=path.dir(s,Math.min(3,step)),yy=y(s),lo=o.lateral?o.lateral(s):0
    for(let j=0;j<M;j++){
      const l=sec[j][0]+lo
      pos.push(a.x+t.dz*l,yy+sec[j][1],a.z-t.dx*l)
      uv.push(s/tile,vlen[j]/tile)
    }
  }
  for(let i=0;i<n;i++)for(let j=0;j<M-1;j++){
    const a=i*M+j,b=a+1,c=a+M,d=c+1
    idx.push(a,b,c,b,d,c)
  }
  void m
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}

// Points every `step` along a path, with the tangent, from s0 to s1.
export function along(path:Path,step:number,s0=0,s1=path.len,jitter?:()=>number){
  const r:{s:number,x:number,z:number,dx:number,dz:number}[]=[]
  for(let s=s0;s<=s1;s+=step){const ss=s+(jitter?jitter():0),a=path.at(ss),t=path.dir(ss,1.5);r.push({s:ss,x:a.x,z:a.z,dx:t.dx,dz:t.dz})}
  return r
}
