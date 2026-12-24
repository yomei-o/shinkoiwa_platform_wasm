// Everything on the real ground, shared by the three.js viewer and the WASM page: GSI elevation
// and aerial photo, PLATEAU / OSM buildings, OSM streets and tracks, the viaduct, the station and
// the trains. `io` hides fetch (browser) versus files (Node).
import * as T from 'three'
import { loadSurfaces, record, walkways, obstacles, setSeason } from '../scene/kit'
import { Ground, parseDem, buildGround, processPhoto } from './ground'
import { lines, type Osm, type Lines } from './osm'
import { buildRail, LINE_U } from './rail'
import { buildStation } from './station'
import { buildTown } from './town'
import { buildGreen } from './green'
import { buildRoads, WIDTH } from './roads'
import { buildModels, timetable, placeCars, type CarModel } from './trains'
import { PHOTO_VIEW, D, GROUND, toTrack } from './frame'

export type IO={
  bin:(name:string)=>Promise<ArrayBuffer>
  json:(name:string)=>Promise<any>
  image:(name:string)=>Promise<HTMLCanvasElement>
  texture:(name:string)=>Promise<T.Texture>
}

export { PHOTO_VIEW }

// The railway corridor in the track frame (u along, v across): the viaduct from 3.4 m south of
// track 1 to the freight tracks. Buildings and trees are kept out of it.
function corridor(L:Lines){
  return (x:number,z:number,m=0)=>{
    const t=toTrack(x,z)
    if(t.u<LINE_U[0]-20||t.u>LINE_U[1]+20)return false
    const v1=L.vAt(0,t.u)
    if(!(v1===v1))return false
    return t.v>v1-3.6-m&&t.v<v1+50+m
  }
}

// Where a tree may stand: not on a carriageway, the railway, or in a building.
export function treeClear(osm:Osm,inRail:(x:number,z:number,m:number)=>boolean,blds:{g:[number,number][]}[]){
  const roads=osm.roads.filter(r=>WIDTH[r.k]&&!r.bridge).map(r=>({w:WIDTH[r.k],g:r.g}))
  const segDist=(x:number,z:number,g:[number,number][])=>{let d=1e9;for(let i=1;i<g.length;i++){const ax=g[i-1][0],az=g[i-1][1],bx=g[i][0]-ax,bz=g[i][1]-az,l=bx*bx+bz*bz||1;const t=Math.max(0,Math.min(1,((x-ax)*bx+(z-az)*bz)/l));d=Math.min(d,Math.hypot(x-ax-bx*t,z-az-bz*t))}return d}
  const inside=(x:number,z:number,g:[number,number][])=>{let c=false;for(let i=0,j=g.length-1;i<g.length;j=i++){const [xi,zi]=g[i],[xj,zj]=g[j];if((zi>z)!==(zj>z)&&x<(xj-xi)*(z-zi)/(zj-zi)+xi)c=!c}return c}
  const near=blds.filter(b=>Math.hypot(b.g[0][0],b.g[0][1])<900)
  return (x:number,z:number,m:number)=>{
    if(inRail(x,z,m+1))return false
    for(const r of roads)if(segDist(x,z,r.g as [number,number][])<r.w/2+m)return false
    for(const b of near)if(Math.abs(b.g[0][0]-x)<150&&Math.abs(b.g[0][1]-z)<150&&inside(x,z,b.g as [number,number][]))return false
    return true
  }
}

export async function loadWorld(io:IO,step:(s:string)=>void|Promise<void>=()=>{},opts:{normals?:boolean,detail?:number}={}){
  setSeason('summer')
  const [nearB,farB,osm,plateau,nearP,farP]=await Promise.all([
    io.bin('dem_near.bin'),io.bin('dem_far.bin'),io.json('osm.json') as Promise<Osm>,io.json('plateau.json'),io.image('photo_near.jpg'),io.image('photo_far.jpg')])
  await loadSurfaces(io.texture,opts.normals)
  walkways.length=0;obstacles.length=0
  record(true)
  await step('data')
  const ground=new Ground(parseDem(nearB),parseDem(farB))
  const L=lines(osm)
  const inRail=corridor(L)
  // the town is flat (the zero-metre zone): smooth the 5 m DEM's lumps everywhere, and lay the
  // streets round the viaduct at the street level (the DEM reads the embankment there)
  ground.flatten(()=>false)
  ground.override=(x,z,h)=>inRail(x,z,6)?GROUND:h
  const world=new T.Group()
  world.add(buildGround(ground,processPhoto(nearP,640,ground),processPhoto(farP,3000,ground),opts.detail??1))
  await step('ground')
  world.add(buildRail(L))
  world.add(buildStation(L))
  await step('rail')
  // PLATEAU footprints with their measured heights; PLATEAU also has the station's canopies as
  // 'buildings': the railway corridor is modelled, leave it out
  const skip=(x:number,z:number)=>inRail(x,z,0)
  const pb=(plateau.buildings as {id:string,g:[number,number][],h:number}[]).map((b,i)=>({id:-1-i,key:b.id,g:b.g,h:b.h,lv:null,mh:null,ml:null,part:false,k:'yes'}))
  record(false)
  world.add(buildTown(pb,ground,skip,{radius:1400,keep:()=>true}))
  world.add(buildGreen(osm,ground,treeClear(osm,inRail,pb)))
  world.add(buildRoads(osm,L,ground,(x,z)=>inRail(x,z,0)))
  await step('town')
  const tt=timetable(L)
  const models:CarModel[]=buildModels()
  return {world,ground,lines:L,models,timetable:tt,walkways:[...walkways],obstacles:[...obstacles]}
}

// What the WASM renderer needs besides meshes: where to start, the track frame, the eye
// height and the lens, the region for shadows and sky visibility.
export function wasmLayout(){
  const p=PHOTO_VIEW
  // The WASM camera: yaw about y with 0 looking along -z; our yaw: from +x toward +z.
  const dx=Math.cos(p.yaw),dz=Math.sin(p.yaw)
  return {spawn:[p.x,p.z,Math.atan2(-dx,-dz),p.pitch],view:[D.x,D.z,p.y,p.fov],region:[-420,-380,420,380,-1e9]}
}

// The cars for the WASM renderer: model index (the order of `models`, + 4096 for the station's
// own parts: CarPlace.scenery) and a row-major 3x4.
export function carFloats(models:{name:string}[],places:ReturnType<typeof placeCars>){
  const out=new Float32Array(places.length*13)
  const idx=new Map(models.map((m,i)=>[m.name,i]))
  places.forEach((c,i)=>{
    const k=(idx.get(c.name)??-1)+(c.scenery?4096:0),e=c.m.elements
    out[i*13]=k
    for(let r=0;r<3;r++)for(let q=0;q<4;q++)out[i*13+1+r*4+q]=e[q*4+r]
  })
  return out
}
