// Coordinates. World: metres, x east, z south, y up = height above sea level (T.P.).
// Origin: the middle of Shin-Koiwa Station, 35.71695 N 139.85835 E (bake/data.mjs).
// The Sobu Line runs from south-west (Hirai, Kinshicho, Tokyo) to north-east (Koiwa, Chiba),
// about 39.6 degrees north of east. The "track frame": u along the line toward Chiba (D),
// v across it, + toward the north-west (N, the left of D). Tracks 1-4 lie from v ~ 4 (track 1,
// south) to v ~ 36 (track 4); the freight lines are north of them (v ~ 40-50).
import * as T from 'three'

const DL=Math.hypot(2385,-1970)
export const D={x:2385/DL,z:-1970/DL}     // along (u), toward Chiba
export const N={x:D.z,z:-D.x}              // across (v), toward the north-west
export const toWorld=(u:number,v:number)=>({x:u*D.x+v*N.x,z:u*D.z+v*N.z})
export const toTrack=(x:number,z:number)=>({u:x*D.x+z*D.z,v:x*N.x+z*N.z})

// Levels (T.P. metres). The town round the station is low (GSI DEM: about -1.2 m, the
// zero-metre zone of Katsushika). The viaduct is low: the concourse and the north-south
// passage under the tracks are about 1 m below the street, the platforms one storey up.
export const GROUND=-1.2         // the streets round the station
export const CONC=GROUND-1.0      // the concourse floor, under the platforms
export const DECKY=1.75           // top of the viaduct's slab (under the ballast)
export const RAIL=2.4             // rail top
export const PLAT=RAIL+1.1        // platform top

// The platforms along the line (u, from the OSM platform outlines): the local island (tracks 1, 2)
// for 10 cars, the rapid island (tracks 3, 4) for 15 cars, both ending at u ~ 98 on the Koiwa side.
export const LOCAL_U=[-124,98] as const
export const RAPID_U=[-224,98] as const
// The local island runs on west of its 10-car berth, narrowing between tracks 1 and 2: the
// Commons photo from the rapid platform (the start view) shows its canopy far ahead toward Tokyo.
export const LOCAL_WEST=-185
export const EDGE=1.62            // platform edge from the track's centre line
// The stairs / escalators down to the concourse, in the middle of each island (u range).
export const STAIR_U=[-31,-17] as const

// The start view (provisional: resume.md hero candidate #1): on the rapid island (tracks 3/4),
// mid-platform, looking west (toward Hirai and Tokyo) along the platform.
// u, v in the track frame; yaw: radians from +x toward +z (world); pitch down negative;
// fov: vertical at 4:3 (wider windows keep the width). Change START to move the camera.
export const START={u:-99,v:28.6,eyeH:1.55,look:Math.PI,pitch:.05,fov:70}
// world-space start view
export const PHOTO_VIEW=(()=>{
  const w=toWorld(START.u,START.v)
  // look: angle in the track frame (0 = along +u, toward Chiba; PI = toward Tokyo)
  const dx=Math.cos(START.look)*D.x+Math.sin(START.look)*N.x,dz=Math.cos(START.look)*D.z+Math.sin(START.look)*N.z
  return {x:w.x,z:w.z,y:PLAT+START.eyeH,yaw:Math.atan2(dz,dx),pitch:START.pitch,fov:START.fov}
})()
export const fovFor=(aspect:number,fov=PHOTO_VIEW.fov)=>aspect<1?fov*1.6:2*Math.atan(Math.tan(fov*Math.PI/360)*Math.min(1.2,Math.max(.6,1.333/aspect)))*180/Math.PI

// Indirect light probes (bake/gi.mjs): a grid in the track frame over the station.
export const GI={u0:-260,v0:-14,y0:GROUND-1.5,nu:126,nv:36,ny:9,pu:3,pv:2,py:1.6}

export function viewDir(yaw:number,pitch:number){
  return new T.Vector3(Math.cos(yaw)*Math.cos(pitch),Math.sin(pitch),Math.sin(yaw)*Math.cos(pitch))
}
// water level (the viewer's mirror pass; Shin-Koiwa has no river in view)
export const WATER=GROUND-1.5
