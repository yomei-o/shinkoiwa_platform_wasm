// Small geometry helpers shared by the railway and the station (after ochanomizu's rail.ts):
// geometry collected per material and merged, boxes, tubes, and a local frame that follows a
// track (a = along, b = across + to the north-west, y = height).
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Path } from './path'
import { toTrack } from './frame'

export type Acc=Map<T.Material,T.BufferGeometry[]>
export const put=(acc:Acc,m:T.Material,g:T.BufferGeometry)=>{
  if(!g.attributes.uv)g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count*2),2))
  let l=acc.get(m);if(!l){l=[];acc.set(m,l)}l.push(g)}
export const boxAt=(w:number,h:number,d:number,x:number,y:number,z:number,ry=0,rx=0,rz=0)=>{
  const g=new T.BoxGeometry(w,h,d);g.rotateZ(rz);g.rotateX(rx);g.rotateY(ry);g.translate(x,y,z);return g}
export const tube=(a:T.Vector3,b:T.Vector3,r:number,sides=4)=>{
  const v=new T.Vector3().subVectors(b,a),g=new T.CylinderGeometry(r,r,v.length(),sides,1,true)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.clone().normalize()))
  g.translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);return g}
export const yawOf=(dx:number,dz:number)=>Math.atan2(dx,dz)   // rotation about y that maps +z to (dx,dz)
export function mergeInto(g:T.Group,m:T.Material,geos:T.BufferGeometry[],chunk=1500){
  for(let i=0;i<geos.length;i+=chunk){
    const mg=mergeGeometries(geos.slice(i,i+chunk).map(x=>{
      const y=x.index?x.toNonIndexed():x
      for(const k of Object.keys(y.attributes))if(k!=='position'&&k!=='normal'&&k!=='uv')y.deleteAttribute(k)
      if(!y.attributes.normal)y.computeVertexNormals()
      return y}),false)
    if(mg){const mesh=new T.Mesh(mg,m);mesh.castShadow=true;mesh.receiveShadow=true;g.add(mesh)}
  }
}
export function flush(g:T.Group,acc:Acc,chunk=800){for(const [m,l] of acc)mergeInto(g,m,l,chunk);acc.clear()}

// arc length on a path where it reaches u (the paths run toward +u)
export function sAtU(p:Path,u:number){
  let lo=0,hi=p.len
  for(let k=0;k<44;k++){const m=(lo+hi)/2;const a=p.at(m);if(toTrack(a.x,a.z).u<u)lo=m;else hi=m}
  return (lo+hi)/2
}

// A frame along a centre line given by two paths (the edges' tracks): at u, the middle point,
// the tangent and the half distance between them.
export type Frame={x:number,z:number,dx:number,dz:number,nx:number,nz:number,half:number}
export function midFrame(A:Path,B:Path,u:number):Frame{
  const a=A.at(sAtU(A,u)),b=B.at(sAtU(B,u))
  const da=A.dir(sAtU(A,u),4),db=B.dir(sAtU(B,u),4)
  let dx=da.dx+db.dx,dz=da.dz+db.dz;const l=Math.hypot(dx,dz);dx/=l;dz/=l
  const nx=dz,nz=-dx
  const half=Math.abs((b.x-a.x)*nx+(b.z-a.z)*nz)/2
  return {x:(a.x+b.x)/2,z:(a.z+b.z)/2,dx,dz,nx,nz,half}
}
// a point in a frame: a along, b across (+ north-west), y up
export const fp=(f:Frame,a:number,b:number,y:number)=>new T.Vector3(f.x+f.dx*a+f.nx*b,y,f.z+f.dz*a+f.nz*b)
// place a geometry built in the local frame (x across = +b, y up, z along = +a)
export function placeIn(g:T.BufferGeometry,f:Frame,a:number,b:number,y:number,turn=0){
  // local basis: x -> n (across), z -> d (along)
  const m=new T.Matrix4().makeBasis(new T.Vector3(f.nx,0,f.nz),new T.Vector3(0,1,0),new T.Vector3(f.dx,0,f.dz))
  if(turn)g.rotateY(turn)
  g.applyMatrix4(m)
  const p=fp(f,a,b,y);g.translate(p.x,p.y,p.z)
  return g
}
export const lbox=(f:Frame,w:number,h:number,d:number,a:number,b:number,y:number,turn=0)=>placeIn(new T.BoxGeometry(w,h,d),f,a,b,y,turn)

// a flat strip between two lateral offsets of a path (lateral + = left), between arc lengths
// s0..s1, at height y; UVs in world metres / tile
export function flatStrip(p:Path,l0:number|((s:number)=>number),l1:number|((s:number)=>number),s0:number,s1:number,y:number|((s:number)=>number),tile=2,step=1.5){
  const L0=typeof l0==='number'?()=>l0:l0,L1=typeof l1==='number'?()=>l1:l1,Y=typeof y==='number'?()=>y:y
  const n=Math.max(1,Math.ceil(Math.abs(s1-s0)/step))
  const pos:number[]=[],uv:number[]=[],idx:number[]=[]
  for(let i=0;i<=n;i++){
    const s=s0+(s1-s0)*i/n,a=p.at(s),t=p.dir(s,2),yy=Y(s)
    for(const l of [L0(s),L1(s)]){const x=a.x+t.dz*l,z=a.z-t.dx*l;pos.push(x,yy,z);uv.push(x/tile,-z/tile)}
  }
  for(let i=0;i<n;i++){const a=i*2,b=a+1,c=a+2,d=a+3;idx.push(a,c,b,b,c,d)}
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx)
  g.computeVertexNormals()
  // face up
  const nn=g.attributes.normal;if(nn.getY(0)<0){for(let k=0;k<idx.length;k+=3){const q=idx[k+1];idx[k+1]=idx[k+2];idx[k+2]=q}g.setIndex(idx);g.computeVertexNormals()}
  return g
}
// a strip between two different paths (for platforms between two tracks): at each u, the
// points of A offset by la and B offset by lb
export function stripBetween(A:Path,la:number,B:Path,lb:number,u0:number,u1:number,y:number,tile=2,step=1.5,hole?:(u:number)=>[number,number]|null){
  void hole
  const n=Math.max(1,Math.ceil((u1-u0)/step))
  const pos:number[]=[],uv:number[]=[],idx:number[]=[]
  for(let i=0;i<=n;i++){
    const u=u0+(u1-u0)*i/n
    for(const [P,l] of [[A,la],[B,lb]] as [Path,number][]){
      const s=sAtU(P,u),a=P.at(s),t=P.dir(s,2),x=a.x+t.dz*l,z=a.z-t.dx*l
      pos.push(x,y,z);uv.push(x/tile,-z/tile)
    }
  }
  for(let i=0;i<n;i++){const a=i*2,b=a+1,c=a+2,d=a+3;idx.push(a,c,b,b,c,d)}
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals()
  const nn=g.attributes.normal;if(nn.getY(0)<0){for(let k=0;k<idx.length;k+=3){const q=idx[k+1];idx[k+1]=idx[k+2];idx[k+2]=q}g.setIndex(idx);g.computeVertexNormals()}
  return g
}
