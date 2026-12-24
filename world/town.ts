// The town from OpenStreetMap building outlines (© OpenStreetMap contributors) with their
// height or number of storeys where mapped (Ochanomizu, Awajicho, Akihabara towers), a
// guess from the footprint otherwise. Facades by kind: glass curtain walls on the towers,
// punched windows on offices, balconies on flats, old tiled mixed-use buildings; all aged.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import type { Ground } from './ground'
import type { OsmBuilding } from './osm'
import { paintPatina, random, FONT } from '../scene/kit'
import { D } from './frame'

// Toward the railway (the line through the station along D): the side of a building that faces
// the platforms carries its signs (Shin-Koiwa; the Ochanomizu code faced a fixed view point)
// (the middle of the four tracks lies at v ~ 21 in the track frame, not v = 0: the station-side
// block south of the local platform stands at v 0-3 and has to face north, toward the tracks)
const RAIL_V=21
const viewVec=(x:number,z:number)=>{const t=x*D.x+z*D.z;return [t*D.x+RAIL_V*D.z-x,t*D.z-RAIL_V*D.x-z]}
import { facadeTex, winData, MODULE, FKINDS, type FKind } from './facade'

function ringArea(r:[number,number][]){let s=0;for(let i=0;i<r.length-1;i++)s+=r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1];return s/2}
const hash=(x:number,z:number,k=0)=>Math.abs(Math.sin(x*12.9898+z*78.233+k*37.719)*43758.5453)%1
// keep the part of a closed ring (first = last) where (p - o) . n >= 0 (Sutherland-Hodgman)
function clipRing(r:[number,number][],ox:number,oz:number,nx:number,nz:number){
  const pts=r.slice(0,-1),out:[number,number][]=[],f=(p:[number,number])=>(p[0]-ox)*nx+(p[1]-oz)*nz
  for(let i=0;i<pts.length;i++){
    const a=pts[i],b=pts[(i+1)%pts.length],fa=f(a),fb=f(b)
    if(fa>=0)out.push(a)
    if((fa>=0)!==(fb>=0)){const t=fa/(fa-fb);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}
  }
  if(out.length<3)return null
  out.push(out[0]);return out
}
export type RiverAxis={tx:number,tz:number,nx:number,nz:number}   // along the river; away from it
// The old riverside row: each footprint cut across the river into narrow lots (4.5-7.5 m
// frontages, as the street really is), each lot its own height, colour and kind.
function splitRow(b:OsmBuilding,ax:RiverAxis):OsmBuilding[]{
  const ring=b.g as [number,number][]
  let u0=1e9,u1=-1e9;for(const p of ring){const u=p[0]*ax.tx+p[1]*ax.tz;u0=Math.min(u0,u);u1=Math.max(u1,u)}
  if(u1-u0<8.5)return [b]
  const hk=(()=>{let h=7;const k=b.key??String(b.id);for(let i=0;i<k.length;i++)h=(h*31+k.charCodeAt(i))|0;return h})()
  const cuts=[u0];let u=u0,k=0
  while(true){const w=4.5+3*hash(hk*.013,k++,140);if(u+w>u1-4)break;u+=w;cuts.push(u)}
  cuts.push(u1)
  const out:OsmBuilding[]=[]
  for(let i=0;i<cuts.length-1;i++){
    let r:[number,number][]|null=ring
    r=clipRing(r,ax.tx*cuts[i],ax.tz*cuts[i],ax.tx,ax.tz);if(!r)continue
    r=clipRing(r,ax.tx*cuts[i+1],ax.tz*cuts[i+1],-ax.tx,-ax.tz);if(!r)continue
    const q=hash(hk*.017,i,141),st=3.05
    const h0=b.h??10
    const hh=Math.max(6.6,Math.min(h0+3.2,h0+(q<.3?-st:q<.75?0:q<.92?st:-2*st)))
    out.push({...b,key:(b.key??'o'+b.id)+'#'+i,g:r,h:hh})
  }
  return out
}

// Facade textures: one tile = 4 bays x 4 storeys (u: 4 bays, v: 4 storeys).
type Kind='glass'|'wood'|FKind
// Vertical sign boards: eight in a strip, coloured boards with generic words written down them
// (the kinds of business round a station: never real names)
const WORDS_V=['カラオケ','居酒屋','歯科','不動産','焼肉','学習塾','整骨院','ラーメン']
function signMaterial(){
  const c=document.createElement('canvas');c.width=512;c.height=512
  const g=c.getContext('2d')!
  const cols=['#f2f0ea','#b8312a','#1f4f8a','#e8c330','#2f6a3c','#eeeeee','#d8641f','#3a3a3a']
  for(let i=0;i<8;i++){
    const x=i*64
    g.fillStyle=cols[i];g.fillRect(x+3,2,58,508)
    g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=3;g.strokeRect(x+4,3,56,506)
    const ink=i===0||i===5||i===3?(i===3?'#b8312a':'#c02a22'):'#f8f6ee'
    g.fillStyle=ink;g.textAlign='center';g.font=`700 46px ${FONT}`
    const w=[...WORDS_V[i]],step=Math.min(62,470/w.length)
    w.forEach((ch,k)=>g.fillText(ch,x+32,52+k*step))
  }
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace
  const m=new T.MeshStandardMaterial({map:t,roughness:.6,side:T.DoubleSide,emissive:new T.Color(0xffffff),emissiveMap:t,emissiveIntensity:.22});m.userData.weather=.1
  return m
}
// Flat sign boards along a wall (rows of an atlas): generic words across them
const WORDS_H=['カラオケ 2F','居酒屋 3F','歯科クリニック','英会話','整体・マッサージ','焼肉','不動産','パーキング']
function flatSignMaterial(k=1,em=.22){
  const c=document.createElement('canvas');c.width=512;c.height=512
  const g=c.getContext('2d')!
  const cols=['#c02a22','#f4f2ea','#1f4f8a','#e8c330','#2f6a3c','#d8641f','#f4f2ea','#2a62b8']
  for(let i=0;i<8;i++){const y=i*64
    g.fillStyle=cols[i];g.fillRect(2,y+3,508,58);g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=3;g.strokeRect(3,y+4,506,56)
    g.fillStyle=i===1||i===6||i===3?'#c02a22':'#f8f6ee';g.font=`700 44px ${FONT}`;g.textAlign='center';g.fillText(WORDS_H[i],256,y+48)}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace
  const m=new T.MeshStandardMaterial({map:t,color:new T.Color(k,k,k),roughness:.55,side:T.DoubleSide,emissive:new T.Color(0xffffff),emissiveMap:t,emissiveIntensity:em});m.userData.weather=.08
  return m
}

// Lettered bands across a shop building's floors: big red characters, each in a white square on
// a light frame (the photo's building across the freight tracks), four rows of generic words;
// the texture repeats along the band (12 m a repeat)
const BAND_WORDS=['フィットネス','ダンス教室','カラオケ','英会話']
function bandSignMaterial(){
  const c=document.createElement('canvas');c.width=1024;c.height=512
  const g=c.getContext('2d')!
  g.fillStyle='#e8e6e0';g.fillRect(0,0,1024,512)
  for(let r=0;r<4;r++){const w=BAND_WORDS[r],n=w.length,y=r*128,cell=Math.min(118,1024/(n+1))
    const x0=(1024-cell*n)/2
    for(let i=0;i<n;i++){const x=x0+i*cell
      g.fillStyle='#fbfaf6';g.fillRect(x+4,y+8,cell-8,112);g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;g.strokeRect(x+4,y+8,cell-8,112)
      g.fillStyle=r===3?'#1f4f8a':'#c8261e';g.font=`900 ${Math.round(cell*.78)}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(w[i],x+cell/2,y+66)}}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping
  const m=new T.MeshStandardMaterial({map:t,roughness:.55,side:T.DoubleSide,emissive:new T.Color(0xffffff),emissiveMap:t,emissiveIntensity:.12});m.userData.weather=.1
  return m
}

// Street level: an atlas of three rows (v 0-1/3, 1/3-2/3, 2/3-1), each 4 bays of 3 m:
// 0 shop fronts (a coloured fascia with abstract lettering, awnings, goods behind the glass),
// 1 an office lobby (tall glass, aluminium, a lit ceiling), 2 closed (shutters, a dark door,
// a vending machine). Lit inside, no real names.
function lobbyMaterial(){
  const W=512,RH=128,c=document.createElement('canvas');c.width=W;c.height=RH*3
  const g=c.getContext('2d')!,r=random(303)
  const fas=['#b8312a','#1f4f8a','#2f6a3c','#e8c330','#3a3a3a','#d8641f','#f2f0ea','#6a3a6a']
  // rows from the top of the canvas: v=1 is the top, so row k sits at y=(2-k)*RH
  const row=(k:number)=>(2-k)*RH
  { // 0: shops
    const y0=row(0)
    g.fillStyle='#c8c6c0';g.fillRect(0,y0,W,RH)
    for(let b=0;b<4;b++){
      const x=b*128,f=fas[Math.floor(r()*fas.length)]
      g.fillStyle=f;g.fillRect(x+2,y0+2,124,22)                         // the fascia
      g.fillStyle=f==='#f2f0ea'||f==='#e8c330'?'#2a2a2a':'#f4f2ea'
      for(let k=0;k<5+r()*4;k++){g.fillRect(x+10+k*12+r()*3,y0+7,8,3);g.fillRect(x+12+k*12,y0+9+r()*4,3,8)}
      const gr=g.createLinearGradient(0,y0+30,0,y0+RH);gr.addColorStop(0,'#8c867a');gr.addColorStop(1,'#5a564e')
      g.fillStyle=gr;g.fillRect(x+6,y0+34,116,RH-38)
      for(let k=0;k<14;k++){g.fillStyle=`hsl(${r()*360|0},${30+r()*40|0}%,${45+r()*30|0}%)`;g.fillRect(x+10+r()*100,y0+60+r()*50,6+r()*10,8+r()*14)}  // goods
      g.fillStyle='rgba(255,245,225,.5)';g.fillRect(x+6,y0+34,116,5)
      if(r()<.5){g.fillStyle=f;for(let k=0;k<8;k++){g.fillStyle=k%2?f:'#f2f0ea';g.fillRect(x+6+k*14.5,y0+24,14.5,10)}}   // a striped awning
      g.fillStyle='#b0b2b4';g.fillRect(x+62,y0+34,3,RH-38);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x+8,y0+36,40,RH-42)
    }
  }
  { // 1: office lobby
    const y0=row(1)
    g.fillStyle='#c4c8cc';g.fillRect(0,y0,W,RH)
    for(let b=0;b<8;b++){
      const x=b*64
      const gr=g.createLinearGradient(0,y0+10,0,y0+RH);gr.addColorStop(0,'#5a5e60');gr.addColorStop(.5,'#8a8274');gr.addColorStop(1,'#4a4844')
      g.fillStyle=gr;g.fillRect(x+3,y0+10,58,RH-12)
      g.fillStyle='rgba(255,240,210,.55)';g.fillRect(x+3,y0+10,58,6)
      if(r()<.5){g.fillStyle=`rgba(${180+r()*60|0},${170+r()*50|0},${150+r()*40|0},.5)`;g.fillRect(x+8+r()*20,y0+70+r()*20,20+r()*20,30)}
      g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x+3,y0+10,58*.4,RH-12)
    }
    g.fillStyle='#d0d4d8';g.fillRect(0,y0,W,10)
  }
  { // 2: closed: shutters, a door, a vending machine
    const y0=row(2)
    g.fillStyle='#b4b2ac';g.fillRect(0,y0,W,RH)
    for(let b=0;b<4;b++){
      const x=b*128,t=r()
      if(t<.5){g.fillStyle='#a8aaac';g.fillRect(x+6,y0+20,116,RH-20);for(let k=y0+20;k<y0+RH;k+=4){g.fillStyle='rgba(0,0,0,.12)';g.fillRect(x+6,k,116,1.5)}}
      else if(t<.8){g.fillStyle='#3a3c3e';g.fillRect(x+40,y0+30,44,RH-30);g.fillStyle='#8a8c8e';g.fillRect(x+44,y0+34,36,RH-38)}
      else{g.fillStyle='#e8e8e4';g.fillRect(x+30,y0+40,34,RH-40);g.fillStyle='#3a6aa8';g.fillRect(x+33,y0+44,28,40);for(let k=0;k<6;k++){g.fillStyle=`hsl(${r()*360|0},60%,55%)`;g.fillRect(x+35+(k%3)*8,y0+48+Math.floor(k/3)*14,6,10)}}
      g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x,y0+12,128,4)
    }
  }
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.anisotropy=8
  const m=new T.MeshStandardMaterial({map:t,roughness:.3,metalness:.05,emissive:new T.Color(.2,.18,.15),emissiveMap:t})
  m.name='lobby';m.userData.weather=0
  return m
}

function facade(kind:Kind,seed:number){
  const S=512
  const c=document.createElement('canvas');c.width=S;c.height=S
  const g=c.getContext('2d')!
  const r=random(seed)
  const W=S,H=S,sh=H/4          // 4 storeys a tile
  // window glass: the overcast sky and the room behind, mid grey-blue (never black)
  const glass=()=>{const v=r();return v<.2?`rgb(${160+r()*25|0},${166+r()*25|0},${172+r()*25|0})`:`rgb(${108+v*30|0},${116+v*30|0},${124+v*30|0})`}   // calm: grey glass, the sky in it
  if(kind==='glass'){
    // curtain wall: near-uniform tinted glass (the reflections do the work), thin mullions,
    // a faint spandrel line per floor, an odd pane with blinds
    g.fillStyle='#38434b';g.fillRect(0,0,W,H)
    for(let f=0;f<4;f++)for(let b=0;b<8;b++){
      const x=b*W/8,y=f*sh,v=r()
      g.fillStyle=`rgb(${52+v*8|0},${63+v*8|0},${72+v*9|0})`
      g.fillRect(x+2,y+3,W/8-4,sh-6)
      if(r()<.015){g.fillStyle='rgba(120,124,120,.25)';g.fillRect(x+2,y+3,W/8-4,(sh-6)*(.3+r()*.5))}
    }
    // the floor bands: opaque spandrel panels, matt and lighter than the glass
    for(let f=0;f<4;f++){g.fillStyle='rgb(112,122,128)';g.fillRect(0,f*sh+sh-9,W,7)}   // slim spandrels: the floor lines
    for(let b=0;b<=8;b++){g.fillStyle='rgba(150,158,164,.5)';g.fillRect(b*W/8-1,0,2,H)}   // thin aluminium mullions
  }else if(kind==='wood'){
    // old wooden houses: mortar or corrugated sheet over the frame, small aluminium sashes with
    // frosted glass, a balcony door, a vent, rain marks under the sills; one tile is 4 storeys
    const sheet=seed%3===0
    g.fillStyle='#ddd6c8';g.fillRect(0,0,W,H)
    if(sheet)for(let x=0;x<W;x+=6){g.fillStyle='rgba(0,0,0,.08)';g.fillRect(x,0,2,H);g.fillStyle='rgba(255,255,255,.08)';g.fillRect(x+3,0,1,H)}
    else for(let i=0;i<2500;i++){g.fillStyle=`rgba(${r()<.5?'0,0,0':'255,255,255'},${r()*.06})`;g.fillRect(r()*W,r()*H,3,3)}
    for(let f=0;f<4;f++){
      const y=f*sh
      for(let b=0;b<4;b++){
        const x=b*W/4,kind2=r()
        if(kind2<.35){   // a sliding window, frosted, with a grille
          const ww=W/4*.6,wx=x+(W/4-ww)/2,wy=y+sh*.3,wh=sh*.35
          g.fillStyle='#b4b6b4';g.fillRect(wx-3,wy-3,ww+6,wh+6)
          g.fillStyle=r()<.5?'#c8ccc8':'#8e969c';g.fillRect(wx,wy,ww,wh)
          g.fillStyle='#a2a4a2';g.fillRect(wx+ww/2-1.5,wy,3,wh)
          for(let k=wx+6;k<wx+ww;k+=8){g.fillStyle='rgba(90,90,88,.5)';g.fillRect(k,wy,1.5,wh)}
          const gr=g.createLinearGradient(0,wy+wh,0,wy+wh+50);gr.addColorStop(0,'rgba(60,56,50,.22)');gr.addColorStop(1,'rgba(60,56,50,0)');g.fillStyle=gr;g.fillRect(wx+r()*ww,wy+wh+4,3,50)
        }else if(kind2<.6){   // a tall glazed door to a balcony
          const ww=W/4*.7,wx=x+(W/4-ww)/2,wy=y+sh*.12,wh=sh*.72
          g.fillStyle='#a8aaa8';g.fillRect(wx-3,wy-3,ww+6,wh+6)
          g.fillStyle='#6e767c';g.fillRect(wx,wy,ww,wh)
          if(r()<.6){g.fillStyle='rgba(225,220,205,.85)';g.fillRect(wx,wy,ww*.5,wh)}
          g.fillStyle='#9a9c9a';g.fillRect(wx+ww/2-1.5,wy,3,wh)
        }else if(kind2<.7){g.fillStyle='#8a8c8a';g.fillRect(x+W/8-8,y+sh*.3,16,16)}   // a vent
      }
      g.fillStyle='rgba(50,46,40,.18)';g.fillRect(0,y+sh-4,W,4)
    }
    paintPatina(g,W,H,{streaks:.35,stains:.22,cracks:sheet?0:.15,seed:seed+3})
  }else{
    const base=kind==='tile'?'#d8cfbe':kind==='old'?'#d2ccbf':kind==='flats'?'#e6e3dc':'#dcd9d2'
    g.fillStyle=base;g.fillRect(0,0,W,H)
    if(kind==='tile'||kind==='old')for(let y=0;y<H;y+=6){g.fillStyle='rgba(0,0,0,.05)';g.fillRect(0,y,W,1)}
    for(let i=0;i<1500;i++){g.fillStyle=`rgba(${r()<.5?'0,0,0':'255,255,255'},${r()*.025})`;g.fillRect(r()*W,r()*H,2,2)}
    for(let f=0;f<4;f++){
      const y=f*sh
      if(kind==='flats'){
        // balconies: the slab edge and a solid parapet (white), the dark recess behind with
        // sliding windows, partition panels, AC units on the floor
        g.fillStyle='#8c9196';g.fillRect(0,y+6,W,sh-40)
        for(let b=0;b<4;b++){const x=b*W/4;g.fillStyle=glass();g.fillRect(x+14,y+12,W/4-28,sh-56)
          g.fillStyle='rgba(230,230,225,.8)';g.fillRect(x+W/8-2,y+12,4,sh-56)
          if(r()<.35){g.fillStyle='rgba(235,230,215,.85)';g.fillRect(x+14,y+12,(W/4-28)*.5,sh-56)}
          g.fillStyle='#d9d6ce';g.fillRect(x,y+6,6,sh-40)}
        if(seed%2===0){
          // glass balustrades: the recess shows through, pale and bluish, an aluminium top rail
          g.fillStyle='rgba(176,192,204,.8)';g.fillRect(0,y+sh-36,W,32)
          for(let b=0;b<8;b++){g.fillStyle='rgba(200,206,210,.9)';g.fillRect(b*W/8,y+sh-36,2,32)}
          g.fillStyle='#d4d8dc';g.fillRect(0,y+sh-38,W,4)
        }else{g.fillStyle='#f0eee8';g.fillRect(0,y+sh-36,W,32)}
        g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,y+sh-36,W,3);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,y+sh-4,W,4)
        for(let b=0;b<4;b++)if(r()<.5){g.fillStyle='#cfcdc6';g.fillRect(b*W/4+W/4-46,y+sh-58,34,22)}
      }else if(kind==='office'){
        // ribbon windows with mullions every 1.6 m, a spandrel band
        const wy=y+sh*.28,wh=sh*.5
        g.fillStyle='#b8bdc2';g.fillRect(0,wy-3,W,wh+6)   // aluminium frames
        // panel joints in the spandrels (metal or precast panels, 1.6 m)
        for(let b=0;b<16;b++){g.fillStyle='rgba(0,0,0,.07)';g.fillRect(b*W/16,y,1.5,wy-y-3);g.fillRect(b*W/16,wy+wh+3,1.5,y+sh-wy-wh-3)}
        g.fillStyle='rgba(0,0,0,.06)';g.fillRect(0,y+(wy-y)*.5,W,1.5)
        g.fillStyle='rgba(20,22,24,.4)';g.fillRect(0,wy-3,W,8)
        for(let b=0;b<8;b++){g.fillStyle=glass();g.fillRect(b*W/8+3,wy+5,W/8-6,wh-5)
          if(r()<.3){g.fillStyle='rgba(235,232,222,.75)';g.fillRect(b*W/8+3,wy,W/8-6,wh*(.15+r()*.5))}}
        g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,wy,W,4)
        g.fillStyle='rgba(60,55,50,.15)';g.fillRect(0,y+sh-5,W,5)
      }else{
        // punched windows with aluminium frames, AC units, a few vents
        for(let b=0;b<4;b++){
          if(kind==='old'&&r()<.1)continue
          const ww=W/4*.58,x=b*W/4+(W/4-ww)/2,wy=y+sh*.24,wh=sh*.48
          g.fillStyle='#a9aca9';g.fillRect(x-4,wy-4,ww+8,wh+8)
          g.fillStyle=glass();g.fillRect(x,wy,ww,wh)
          g.fillStyle='#b9bcba';g.fillRect(x+ww/2-2,wy,4,wh)
          // the reveal: the window sits back in the wall (shadow under the head and one jamb), a lit sill
          g.fillStyle='rgba(20,22,24,.45)';g.fillRect(x,wy,ww,wh*.16);g.fillRect(x,wy,ww*.06,wh)
          g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x-5,wy+wh+4,ww+10,4)
          if(r()<.3){g.fillStyle='rgba(235,230,215,.8)';g.fillRect(x,wy,ww,wh*(.2+r()*.5))}
          if(r()<.35){g.fillStyle='#c4c3bd';g.fillRect(x+ww+8,wy+wh*.55,30,20);g.fillStyle='#8a8985';g.fillRect(x+ww+10,wy+wh*.55+4,12,12)}
          else if(r()<.25){   // an aluminium louvre over the AC recess
            g.fillStyle='#c9ccce';g.fillRect(x+ww+8,wy+wh*.2,26,wh*.7)
            for(let k=0;k<wh*.7;k+=5){g.fillStyle='rgba(60,62,64,.35)';g.fillRect(x+ww+8,wy+wh*.2+k,26,2)}}
          // rust run from the AC/railing
          // a thin rain line under the sill on the older ones (no rust: central Tokyo is kept up)
          if(kind==='old'&&r()<.3){const gr=g.createLinearGradient(0,wy+wh,0,wy+wh+40);gr.addColorStop(0,'rgba(70,68,64,.12)');gr.addColorStop(1,'rgba(70,68,64,0)');g.fillStyle=gr;g.fillRect(x+r()*ww,wy+wh+8,2,40)}
        }
        g.fillStyle='rgba(60,55,50,.12)';g.fillRect(0,y+sh-5,W,5)
      }
    }
    paintPatina(g,W,H,{streaks:kind==='old'?.25:.08,stains:kind==='old'?.15:.04,cracks:0,seed:seed+3})
  }
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8
  return t
}

const TONES:Record<Kind,number[]>={
  glass:[0x5f8484,0x9cb4b8,0xc0ccd4,0x7a96a8,0x8aa0b8,0x4f7474,0xb8c4cc,0x688a90],
  // clean panels and tiles: whites, light greys, warm beige, a pale blue
  office:[0xd8d6d0,0xc0c2c3,0xb4b8ba,0xd0c8ba,0xa2a6aa,0xc6c0b4,0xbcc4cc,0x8e9294,0x9c9286],
  flats:[0xe2dccd,0xd4c6ae,0xc2b49c,0xdaceb8,0xb2a28c,0x96806a,0xcac2b6,0xc0c8d0,0x8a7464,0xb8a08c],
  old:[0xd4c6ac,0xc0b49c,0xb4ac9e,0xd8ccb2,0xa29684,0xbeae96,0xb6babc,0x9a8c7c,0x8e8a86],
  wood:[0xe0d8c8,0xd0c8bc,0xece6da,0xb4a898,0xc4beb4,0xa89480,0xdcd0bc,0xbcb0a0],
  tile:[0xccbca0,0xbaa68a,0xaa947a,0xd4c2a8,0x968472,0xc2b29e,0xb2a494,0x8c7262,0xa48a76],
  panel:[0xd8d6da,0xcac8ce,0xbebcc2,0xdcd8d0,0xb8bcc0,0xcfcbc2,0xa8a6b4],
  hotel:[0xeceae6,0xe2e0da,0xd8dadc,0xe6e2d8,0xcdcfcf],
  grid:[0x8a8e92,0x6e7276,0x9a9894,0x5c6064,0xa8aaa8,0x7a7468],
  band:[0xf0f0ee,0xe2e4e6,0xd6dadc,0xeae6de],
}
const ROW_TONES=[0x9c8572,0x8a7464,0x7a685a,0xa89886,0xb4a690,0x8e8c88,0xa2a09a,0x7c7a76,0xc0b6a4,0x6e625a,0xb8b2a6,0x94806c]
// Hand-matched to the photo (PLATEAU keys): kind and colour of the buildings that matter most.
const HAND:Record<string,{kind?:Kind,tone?:number,fins?:number,signWall?:boolean,sunlit?:boolean,bands?:boolean,h?:number,ur?:boolean}>={
  // the shopping building across the freight tracks, right in the start view: in the 2019 photo a
  // white block of about seven floors hung with big red-lettered boards, one a floor (PLATEAU
  // has it 47.5 m high, the later survey); kept to the photo's height
  // (the owner: from the platform the big blocks north of the line toward the Arakawa are UR
  // public housing, not shops: no signboards; PLATEAU's height kept)
  '13122-bldg-2492':{kind:'flats',tone:0xd6d0c2,ur:true},
  // Shin-Koiwa (Katsushika): the station-side block south of the local platform, top left in the
  // start view; the photo: beige over tan tile, hung with a cluster of colourful shop boards
  '13122-bldg-2122':{kind:'tile',tone:0x645a4c,signWall:true,sunlit:true},
  '13101-bldg-9607':{fins:0x4a4e54},                  // the black glass tower on the far left: pale vertical fins
  '13101-bldg-9349':{kind:'panel',tone:0x46526c},     // the hotel on the left: blue-grey panels (the photo: about rgb 123 128 144 in the sun), slim windows
  '13101-bldg-8475':{kind:'grid',tone:0x6a6e72},      // dark grey square grid
  '13101-bldg-8174':{kind:'grid',tone:0x5a5e62},      // tall dark grey, black crown
  '13101-bldg-9348':{kind:'grid',tone:0x707478},      // dark grey, a steel lattice on the roof
  '13101-bldg-8372':{kind:'hotel',tone:0xf2f0ea},     // white, small square windows
  '13101-bldg-9230':{kind:'office',tone:0xc8cacc},    // grey offices with ribbon windows
  '13101-bldg-9019':{kind:'office',tone:0xbcc0c2},
  '13101-bldg-9315':{kind:'flats',tone:0xe4d8c4},     // beige flats, balcony bands
  '13101-bldg-9265':{kind:'flats',tone:0xdcd0bc},
  '13101-bldg-9016':{kind:'flats',tone:0x9a7c64},     // brown, balconies
  '13101-bldg-11664':{kind:'band',tone:0xe6e6e2},     // by the station
  '13101-bldg-11666':{kind:'office',tone:0xd6d6d2},
  '13105-bldg-35587':{kind:'old',tone:0xa08a78},      // the near old four-storey with a roof sign: mid brown-taupe
  '13105-bldg-42':{kind:'old',tone:0xe0d4bc},         // the low beige row on the left
  '13105-bldg-66002':{kind:'tile',tone:0xd8c8ac},
  '13101-bldg-9438':{kind:'old',tone:0xd4cab6},
  '13101-bldg-9380':{kind:'tile',tone:0xccbca2},
}

export function buildTown(list:OsmBuilding[],ground:Ground,skip:(x:number,z:number)=>boolean,o:{radius:number,keep:(x:number,z:number)=>boolean,riverside?:(x:number,z:number)=>RiverAxis|null}){
  const geos:Record<string,T.BufferGeometry[]>={}
  for(const k of ['glass','wood',...FKINDS])for(let v=0;v<3;v++)geos[k+v]=[]
  const signs:T.BufferGeometry[]=[],flatSigns:T.BufferGeometry[]=[],sunSigns:T.BufferGeometry[]=[],bandSigns:T.BufferGeometry[]=[],lobbies:T.BufferGeometry[]=[],woodRoofs:T.BufferGeometry[]=[]
  const roofs:T.BufferGeometry[]=[],clutter:T.BufferGeometry[]=[]
  // parts replace their outline
  const parts=list.filter(b=>b.part)
  const outlineHasParts=new Set<number>()
  const inside=(p:[number,number],ring:[number,number][])=>{let c=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const a=ring[i],b=ring[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
  for(const p of parts){
    let cx=0,cz=0;for(const q of p.g){cx+=q[0];cz+=q[1]}cx/=p.g.length;cz/=p.g.length
    for(const b of list)if(!b.part&&Math.abs(b.g[0][0]-cx)<300&&Math.abs(b.g[0][1]-cz)<300&&inside([cx,cz],b.g as [number,number][]))outlineHasParts.add(b.id)
  }
  // the riverside row: cut into lots (not the near beige-brown block, kept whole as in the photo)
  if(o.riverside){
    const out:OsmBuilding[]=[]
    for(const b of list){
      if(b.part||b.key==='13105-bldg-35587'){out.push(b);continue}
      let cx=0,cz=0;for(const q of b.g){cx+=q[0];cz+=q[1]}cx/=b.g.length;cz/=b.g.length
      const ax=o.riverside(cx,cz)
      if(ax&&(b.h??0)<20)out.push(...splitRow(b,ax));else out.push(b)
    }
    list=out
  }
  const col=new T.Color()
  let count=0
  for(const b of list){
    if(!b.part&&outlineHasParts.has(b.id))continue
    const ring=b.g as [number,number][]
    if(ring.length<4)continue
    let cx=0,cz=0;for(const p of ring){cx+=p[0];cz+=p[1]};cx/=ring.length;cz/=ring.length
    const d=Math.hypot(cx,cz)
    if(d>o.radius||!o.keep(cx,cz)||skip(cx,cz))continue
    const area=Math.abs(ringArea(ring))
    if(area<8)continue
    // the ground under it: a low corner, but not one that falls into the gorge or a cutting
    const hs=ring.map(p=>ground.height(p[0],p[1])).sort((a,b)=>a-b);let y0=hs[Math.floor(hs.length/4)]
    // one building cut by the tiles keeps one look: hash its id
    const hk=b.key?((()=>{let h=7;for(let i=0;i<b.key.length;i++)h=(h*31+b.key.charCodeAt(i))|0;return h})()):0
    const hx=b.key?hk*.0137:cx,hz=b.key?hk*.0071:cz
    const hr=hash(hx,hz)
    let h=b.h??(b.lv?b.lv*3.35+1.2:0)
    if(b.key&&HAND[b.key]?.h)h=HAND[b.key].h!
    if(!h){
      // unmapped: small lots 2-4 storeys, mid 4-8, large 6-12 (central Tokyo)
      const st=area<60?2+Math.floor(hr*3):area<250?3+Math.floor(hr*5):area<900?5+Math.floor(hr*6):6+Math.floor(hr*7)
      h=st*3.3+1
    }
    const minH=b.mh??(b.ml?b.ml*3.35:0)
    if(h-minH<1)continue
    // curtain walls are the towers; the mid-rises are tiled, painted or panelled with windows and balconies
    // the row on the north bank between the river and the street: old wooden houses and shops
    const rowAx=h<20&&area<420?o.riverside?.(cx,cz)??null:null
    const row=!!rowAx&&!b.key?.startsWith('13105-bldg-35587')
    // in the row: small old concrete blocks mostly, some tiled, some flats, a few wooden houses
    const rowKind:Kind=hash(hx,hz,142)<.42?'old':hash(hx,hz,143)<.4?'tile':hash(hx,hz,144)<.6||h>10.5?'flats':'wood'
    const wood=row&&rowKind==='wood'
    if(wood)h=Math.min(10,Math.max(6,h))
    // the towers and the big modern blocks are glass curtain walls
    // the white stone tower right of the big glass one in the photo (vertical ribs, not glass)
    const whiteTower=b.key==='13101-bldg-7903'
    const pick=(t:[Kind,number][])=>{let a=0;for(const [k,w] of t){a+=w;if(hr<a)return k}return t[t.length-1][0]}
    const hand=b.key?HAND[b.key]:undefined
    // North of the line, away from the north exit's square, the blocks seen from the platforms are
    // UR housing estates (the owner): flats with balconies, no shop signs. Signs stay on the
    // commercial buildings round the north exit (the stairs at u -31..-17) and south of the line
    const cu=cx*D.x+cz*D.z,cv=cx*D.z-cz*D.x
    const plaza=Math.abs(cu+24)<45&&cv<95
    const northRes=cv>RAIL_V+18&&!plaza&&!hand?.signWall
    const urBlock=northRes&&!row&&h>12&&area>400&&!hand?.kind
    const ur=urBlock||hand?.ur===true   // an estate block: balconies on every face toward the line, no shops below
    const kind:Kind=hand?.kind??(whiteTower?'office':urBlock?'flats':row?rowKind:h>55||(h>35&&area>1500)?'glass'
      :h>24?pick([['office',.28],['band',.18],['grid',.14],['flats',.24],['tile',.16]])
      :area<200?pick([['old',.42],['tile',.25],['flats',.15],['hotel',.18]])
      :pick([['office',.2],['tile',.2],['flats',.2],['old',.15],['panel',.1],['hotel',.1],['grid',.05]]))
    let pts=ring.slice(0,-1)
    if(ringArea(ring)<0)pts=[...pts].reverse()
    const variant=Math.floor(hash(hx,hz,8)*3)
    // true-scale modules (world/facade.ts), each building a few per cent off the type's
    const mod=kind==='glass'?[1.6,3.9]:kind==='wood'?[2.6,3.1]:MODULE[kind]
    const storey=mod[1]*(kind==='glass'?1:.96+.08*hash(hx,hz,6))
    const bay=mod[0]*(kind==='glass'?1:.92+.16*hash(hx,hz,5))
    // and its own phase across the tile, so neighbours do not line up
    const uo=Math.floor(hash(hx,hz,4)*4)/4
    const tones=TONES[kind]
    let tone=tones[Math.floor(hash(hx,hz,2)*tones.length)]
    // the towers in the photo: the big one on the right dark blue-green, the slim ones on the left silver-blue
    const PHOTO_TONES:Record<string,number>={'13101-bldg-8611':0x30565a,'13101-bldg-11322':0x86a0bc,'13101-bldg-9067':0xbcd0d8,'13101-bldg-9607':0x303438,'13101-bldg-9346':0x34383c}
    if(kind==='glass'&&b.key&&PHOTO_TONES[b.key]!==undefined)tone=PHOTO_TONES[b.key]
    if(hand?.tone!==undefined)tone=hand.tone
    if(urBlock)tone=[0xd6d0c2,0xdedad0,0xcfcbc2,0xd8ccb6][Math.floor(hash(hx,hz,177)*4)]   // UR: beige, off-white, pale grey
    // the row: browns, greys and dull beiges (the photo: brown tile, grey render, faded cream)
    if(row)tone=ROW_TONES[Math.floor(hash(hx,hz,145)*ROW_TONES.length)]
    if(whiteTower)tone=0xe6e4de
    // kept up: only a slight dulling on some
    col.setHex(tone).lerp(new T.Color(0xa8a49c),.1*hash(hx,hz,3))
    // the mid-rises in the photo are a shade darker than their paint suggests: decades of grime,
    // the deep reveals, things on every balcony (the hand-matched ones keep their tone)
    if(kind!=='glass'&&!row&&hand?.tone===undefined&&!whiteTower)col.multiplyScalar(.86+.08*hash(hx,hz,171))
    if(kind==='wood')col.lerp(new T.Color(0x8a857b),.12+.2*hash(hx,hz,3))   // these are old
    const rc=new T.Color(kind==='glass'?0x55585a:0x77736c).multiplyScalar(.8+.3*hash(cx,cz,4))
    const top=y0+h,base=y0+minH-(minH>0?0:.5)
    // walls from base to top on the footprint pts (x,z), and the roof cap
    const extrude=(pp0:[number,number][],b0:number,b1:number)=>{
      // Footprints overlap (PLATEAU and its parts, a building drawn twice): their walls lie in one
      // plane and fought for the pixel, flickering in a grid. Each building's walls come in by its
      // own 1-4 cm (from its position), so one always wins.
      const kIn=.01+.03*(Math.abs(Math.sin(cx*12.7+cz*4.3)*9631.7)%1),sIn=1-kIn/(Math.sqrt(area)/2)
      const pp=pp0.map(p=>[cx+(p[0]-cx)*sIn,cz+(p[1]-cz)*sIn] as [number,number])
      const shape=new T.Shape()
      shape.moveTo(pp[0][0],-pp[0][1]);for(const p of pp.slice(1))shape.lineTo(p[0],-p[1])
      const wg=new T.ExtrudeGeometry(shape,{depth:b1-b0,bevelEnabled:false})
      wg.rotateX(-Math.PI/2);wg.translate(0,b0,0)
      const p=wg.attributes.position,n=wg.attributes.normal,uv=wg.attributes.uv
      for(let i=0;i<p.count;i++){
        const nx=n.getX(i),nz=n.getZ(i)
        if(Math.abs(n.getY(i))>.5){uv.setXY(i,0,0);continue}
        const along=Math.abs(nx)>Math.abs(nz)?p.getZ(i)*Math.sign(nx):-p.getX(i)*Math.sign(nz)
        uv.setXY(i,along/(bay*4)+uo,(p.getY(i)-y0-.8)/(storey*4))
      }
      const ng=wg.index?wg.toNonIndexed():wg,P=ng.attributes.position,N=ng.attributes.normal,U=ng.attributes.uv
      const wp:number[]=[],wn:number[]=[],wu:number[]=[],rp:number[]=[]
      for(let t=0;t<P.count;t+=3){
        const up=N.getY(t)
        if(Math.abs(up)>.5){if(up>0)for(let k=0;k<3;k++)rp.push(P.getX(t+k),P.getY(t+k),P.getZ(t+k));continue}
        for(let k=0;k<3;k++){wp.push(P.getX(t+k),P.getY(t+k),P.getZ(t+k));wn.push(N.getX(t+k),N.getY(t+k),N.getZ(t+k));wu.push(U.getX(t+k),U.getY(t+k))}
      }
      const W=new T.BufferGeometry()
      W.setAttribute('position',new T.Float32BufferAttribute(wp,3));W.setAttribute('normal',new T.Float32BufferAttribute(wn,3));W.setAttribute('uv',new T.Float32BufferAttribute(wu,2))
      W.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(wp.length).map((_,i)=>[col.r,col.g,col.b][i%3]),3))
      geos[kind+variant].push(W)
      const R=new T.BufferGeometry();R.setAttribute('position',new T.Float32BufferAttribute(rp,3));R.computeVertexNormals()
      R.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(rp.length).map((_,i)=>[rc.r,rc.g,rc.b][i%3]),3))
      R.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(rp.length/3*2),2))
      roofs.push(R)
    }
    // a setback: the top floors stepped in (many mid-rises keep the slant-line limit this way)
    const rowStep=row&&kind!=='wood'&&h>9&&area>25&&hash(hx,hz,146)<.5
    const setback=kind!=='glass'&&!row&&h>17&&area>150&&!b.part&&hash(hx,hz,7)<.45
    if(setback){
      const sb=storey*(1+Math.floor(hash(hx,hz,9)*2)),rad=Math.sqrt(area/Math.PI),k=Math.max(.55,1-1.8/rad)
      extrude(pts,base,top-sb)
      extrude(pts.map(p=>[cx+(p[0]-cx)*k,cz+(p[1]-cz)*k] as [number,number]),top-sb,top)
    }else if(rowStep){
      // the row: the top floor stepped back from the river (a terrace with a railing)
      let vmin=1e9;for(const p of pts)vmin=Math.min(vmin,(p[0]-cx)*rowAx!.nx+(p[1]-cz)*rowAx!.nz)
      const dep=1.4+hash(hx,hz,147)*1.4
      const cl=clipRing([...pts,pts[0]],cx+rowAx!.nx*(vmin+dep),cz+rowAx!.nz*(vmin+dep),rowAx!.nx,rowAx!.nz)
      extrude(pts,base,top-storey)
      if(cl)extrude(cl.slice(0,-1),top-storey,top)
    }else extrude(pts,base,top)
    // the wooden houses: a pitched roof (gable or lean-to) of tile or sheet over the footprint's box
    if(kind==='wood'){
      let bi=0,bl=0;for(let i=0;i<pts.length;i++){const a=pts[i],c2=pts[(i+1)%pts.length],l=Math.hypot(c2[0]-a[0],c2[1]-a[1]);if(l>bl){bl=l;bi=i}}
      const a0=pts[bi],a1=pts[(bi+1)%pts.length],ux=(a1[0]-a0[0])/bl,uz=(a1[1]-a0[1])/bl,vx=-uz,vz=ux
      let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9
      for(const p of pts){const u=(p[0]-cx)*ux+(p[1]-cz)*uz,v=(p[0]-cx)*vx+(p[1]-cz)*vz;u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v)}
      const ov=.35;u0-=ov;u1+=ov;v0-=ov;v1+=ov
      const W2=(p:[number,number],y:number)=>[cx+ux*p[0]+vx*p[1],y,cz+uz*p[0]+vz*p[1]]
      const shed=hash(hx,hz,60)<.3,rise=Math.min(2.2,(v1-v0)*(shed?.18:.3))
      const pos:number[]=[]
      const tri=(A:number[],B:number[],C:number[])=>{pos.push(...A,...B,...C,...A,...C,...B)}   // both sides
      const e=top-.1
      if(shed){
        const p00=W2([u0,v0],e),p10=W2([u1,v0],e),p11=W2([u1,v1],e+rise),p01=W2([u0,v1],e+rise)
        tri(p00,p10,p11);tri(p00,p11,p01)
        tri(W2([u0,v0],e),W2([u0,v1],e),p01);tri(W2([u1,v0],e),p11,W2([u1,v1],e))
        tri(W2([u0,v1],e),W2([u1,v1],e),p11);tri(W2([u0,v1],e),p11,p01)
      }else{
        const vm=(v0+v1)/2,r0=W2([u0,vm],e+rise),r1=W2([u1,vm],e+rise)
        tri(W2([u0,v0],e),W2([u1,v0],e),r1);tri(W2([u0,v0],e),r1,r0)
        tri(W2([u1,v1],e),W2([u0,v1],e),r0);tri(W2([u1,v1],e),r0,r1)
        tri(W2([u0,v0],e),r0,W2([u0,v1],e));tri(W2([u1,v0],e),W2([u1,v1],e),r1)
      }
      const rg=new T.BufferGeometry();rg.setAttribute('position',new T.Float32BufferAttribute(pos,3));rg.computeVertexNormals()
      rg.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(pos.length/3*2),2))
      const rcol=new T.Color([0x8e9294,0x7d8084,0xa4a8aa,0x5c6670,0x4a4c50,0x6e5e52,0x9a9e9c,0x7a6a5e][Math.floor(hash(hx,hz,61)*8)]).multiplyScalar(.85+.3*hash(hx,hz,62))
      rg.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(pos.length).map((_,i)=>[rcol.r,rcol.g,rcol.b][i%3]),3))
      woodRoofs.push(rg)
    }
    // pipes down the face toward the gorge and, on some, an external steel stair
    if(d<380&&kind!=='glass'&&!b.part&&h<40&&area>40){
      let best=-1,bi=0
      for(let i=0;i<pts.length;i++){const a=pts[i],c2=pts[(i+1)%pts.length],ex=c2[0]-a[0],ez=c2[1]-a[1],l=Math.hypot(ex,ez);if(l<5)continue
        const nx=ez/l,nz=-ex/l,vv=viewVec(a[0],a[1]),vx=vv[0],vz=vv[1],dt=(nx*vx+nz*vz)/Math.hypot(vx,vz);if(dt>best){best=dt;bi=i}}
      if(best>0){
        const a=pts[bi],c2=pts[(bi+1)%pts.length],l=Math.hypot(c2[0]-a[0],c2[1]-a[1]),tx=(c2[0]-a[0])/l,tz=(c2[1]-a[1])/l,nx=tz,nz=-tx
        const cbox=(w:number,hh:number,dd:number,x:number,y:number,z:number,hex:number)=>{
          const bx=new T.BoxGeometry(w,hh,dd);bx.rotateY(Math.atan2(tx,tz)-Math.PI/2);bx.translate(x,y,z)
          bx.deleteAttribute('uv');bx.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(bx.attributes.position.count*2),2))
          const cc=new T.Color(hex);bx.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(bx.attributes.position.count*3).map((_,i)=>[cc.r,cc.g,cc.b][i%3]),3))
          clutter.push(bx)}
        for(const f of [.15+hash(hx,hz,15)*.2,.6+hash(hx,hz,16)*.3]){
          const px=a[0]+tx*l*f+nx*.18,pz=a[1]+tz*l*f+nz*.18
          cbox(.12,h,.12,px,y0+h/2,pz,hash(hx,hz,17)<.5?0x8c8c86:0x6e706c)
        }
        if(hash(hx,hz,18)<.4&&h<26){
          // the stair hangs off the end of the face: landings, posts, solid balustrades
          const ex=a[0]+tx*(l-1.3)+nx*1.0,ez=a[1]+tz*(l-1.3)+nz*1.0,col2=hash(hx,hz,19)<.5?0x6f7a74:0x8a8880
          const nst=Math.max(1,Math.floor(h/3.1))
          for(let k=1;k<=nst;k++){const yy=y0+k*3.1;cbox(2.4,.12,1.6,ex,yy,ez,col2);cbox(2.4,1.0,.06,ex+nx*.8,yy+.55,ez+nz*.8,col2)}
          for(const [u,v] of [[-1.15,-.75],[1.15,-.75],[-1.15,.75],[1.15,.75]])cbox(.1,h,.1,ex+tx*u+nx*v,y0+h/2,ez+tz*u+nz*v,col2)
        }
      }
    }
    // street-level glass round mid-rises and towers near the view (not the small old ones)
    if(d<500&&!b.part&&minH===0&&kind!=='wood'&&!row&&!ur&&b.key!=='13105-bldg-35587'&&area>(kind==='old'?40:80)&&h>6){
      for(let i=0;i<pts.length;i++){const a=pts[i],c2=pts[(i+1)%pts.length],l=Math.hypot(c2[0]-a[0],c2[1]-a[1]);if(l<2.5)continue
        const tx=(c2[0]-a[0])/l,tz=(c2[1]-a[1])/l,nx=tz,nz=-tx
        const hh=kind==='glass'?5.5:3.6,mx=(a[0]+c2[0])/2+nx*.08,mz=(a[1]+c2[1])/2+nz*.08
        const pg=new T.PlaneGeometry(l,hh+.6);pg.rotateY(Math.atan2(nx,nz));pg.translate(mx,y0-.6+(hh+.6)/2,mz)
        // the row: towers and offices a lobby, the rest mostly shops, some closed
        const lr=kind==='glass'||kind==='office'||kind==='band'||kind==='grid'?(hash(hx,hz,80)<.75?1:0):(hash(hx+i,hz,81)<.7?0:hash(hx+i,hz,82)<.5?2:1)
        const uv=pg.attributes.uv;for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)*l/12+hash(hx+i,hz,83),(lr+uv.getY(k))/3)
        lobbies.push(pg.toNonIndexed())
      }
    }
    // a vertical sign board on the corner facing the gorge (blank boards and abstract marks,
    // no real names), on the older mid-rises near the view
    if(d<480&&h<45&&h>7&&kind!=='glass'&&!b.part&&!northRes&&hash(hx,hz,12)<(d<260?.85:kind==='old'||kind==='tile'?.7:.45)){
      let best=-1,bi=0
      for(let i=0;i<pts.length;i++){const a=pts[i],c2=pts[(i+1)%pts.length],ex=c2[0]-a[0],ez=c2[1]-a[1],l=Math.hypot(ex,ez);if(l<4)continue
        const nx=ez/l,nz=-ex/l,vv=viewVec(a[0],a[1]),vx=vv[0],vz=vv[1],dt=(nx*vx+nz*vz)/Math.hypot(vx,vz);if(dt>best){best=dt;bi=i}}
      if(best>.2){
        const a=pts[bi],c2=pts[(bi+1)%pts.length],l=Math.hypot(c2[0]-a[0],c2[1]-a[1]),tx=(c2[0]-a[0])/l,tz=(c2[1]-a[1])/l,nx=tz,nz=-tx
        const len=Math.min(h-5,3+hash(hx,hz,13)*5),sy=y0+3.2+len/2,px=a[0]+tx*.7+nx*.55,pz=a[1]+tz*.7+nz*.55
        const sg=new T.PlaneGeometry(.9,len);sg.rotateY(Math.atan2(tx,tz));sg.translate(px,sy,pz)
        const slot=Math.floor(hash(hx,hz,14)*8),uv=sg.attributes.uv
        for(let i=0;i<uv.count;i++)uv.setXY(i,(slot+uv.getX(i))/8,uv.getY(i))
        signs.push(sg.toNonIndexed())
      }
    }
    // flat sign boards on the face toward the railway: near the station several, one a floor
    // (the photo's mid-rises are hung with them), farther out one high up; generic words only
    if(d<420&&h>8&&h<60&&kind!=='glass'&&kind!=='wood'&&!b.part&&!northRes&&(d<260?hash(hx,hz,90)<.8:hash(hx,hz,90)<.35)){
      let best=-1,bi=0
      for(let i=0;i<pts.length;i++){const a=pts[i],c2=pts[(i+1)%pts.length],ex=c2[0]-a[0],ez=c2[1]-a[1],l=Math.hypot(ex,ez);if(l<5)continue
        const nx=ez/l,nz=-ex/l,vv=viewVec(a[0],a[1]),vx=vv[0],vz=vv[1],dt=(nx*vx+nz*vz)/Math.hypot(vx,vz);if(dt>best){best=dt;bi=i}}
      if(best>.3){
        const a=pts[bi],c2=pts[(bi+1)%pts.length],l=Math.hypot(c2[0]-a[0],c2[1]-a[1]),tx=(c2[0]-a[0])/l,tz=(c2[1]-a[1])/l,nx=tz,nz=-tx
        const nb=d<260?Math.min(4,Math.max(1,Math.floor((h-4)/3.2))):1
        for(let k=0;k<nb;k++){
          const bw=Math.min(l*.8,3.5+hash(hx+k,hz,91)*5),bh=k?.9:1.2,t=l*(.15+.7*hash(hx,hz+k,92))
          const tc=Math.max(bw/2+.2,Math.min(l-bw/2-.2,t))
          const sg=new T.PlaneGeometry(bw,bh);sg.rotateY(Math.atan2(nx,nz));sg.translate(a[0]+tx*tc+nx*.26,top-1.4-k*3.2,a[1]+tz*tc+nz*.26)
          const slot=Math.floor(hash(hx+k*7,hz,93)*8),uv=sg.attributes.uv
          for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i),1-(slot+1)/8+uv.getY(i)/8)
          flatSigns.push(sg.toNonIndexed())
        }
      }
    }
    // near the station the faces toward the railway carry signboards (the photos: big shop and
    // clinic boards on the lower floors, vertical ones on the corners; not a board on every window,
    // which read as a wall of stickers): generic words only
    if((d<230||hand?.signWall||hand?.bands)&&h>8&&kind!=='glass'&&!b.part&&!northRes){
      for(let i=0;i<pts.length;i++){const a=pts[i],c2=pts[(i+1)%pts.length],l=Math.hypot(c2[0]-a[0],c2[1]-a[1]);if(l<5)continue
        const tx=(c2[0]-a[0])/l,tz=(c2[1]-a[1])/l,nx=tz,nz=-tx,vv=viewVec(a[0],a[1])
        if((nx*vv[0]+nz*vv[1])/Math.hypot(vv[0],vv[1])<(hand?.bands?.15:.5))continue
        const many=!!hand?.signWall
        if(hand?.bands){
          // a lettered band along each floor from the second up (the photo: big red letters, one
          // in each white square, right across the front); generic words only
          const nb=Math.min(5,Math.floor((h-4)/3.4))
          for(let k=0;k<nb;k++){const bw=Math.min(l-1.5,26),t=l/2
            const sg=new T.PlaneGeometry(bw,1.5);sg.rotateY(Math.atan2(nx,nz));sg.translate(a[0]+tx*t+nx*.3,y0+5.2+k*3.4,a[1]+tz*t+nz*.3)
            const uv=sg.attributes.uv;for(let q=0;q<uv.count;q++)uv.setXY(q,uv.getX(q)*bw/12,1-((k%4)+1)/4+uv.getY(q)/4)
            bandSigns.push(sg.toNonIndexed())}
          continue
        }
        const nfl=Math.min(many?7:4,Math.floor((h-3.5)/3.2)),ncol=Math.max(1,Math.floor(l/(many?4.4:5.5)))
        for(let k=0;k<nfl;k++)for(let j=0;j<ncol;j++){
          const hr=hash(hx+i*13+j,hz+k*7,140);if(hr>(many?(k>1?.75:.4):k<2?.5:.3))continue
          const bw=3.4+hash(hx+j,hz+k,141)*1.8,bh=1.0+hash(hx+k,hz+j,142)*.4,t=(j+.5)*l/ncol
          const sg=new T.PlaneGeometry(Math.min(bw,l/ncol-.3),bh);sg.rotateY(Math.atan2(nx,nz));sg.translate(a[0]+tx*t+nx*.28,y0+4.4+k*3.2,a[1]+tz*t+nz*.28)
          const slot=Math.floor(hash(hx+j*3,hz+k*5,143)*8),uv=sg.attributes.uv
          for(let q=0;q<uv.count;q++)uv.setXY(q,uv.getX(q),1-(slot+1)/8+uv.getY(q)/8)
          ;(hand?.sunlit?sunSigns:flatSigns).push(sg.toNonIndexed())
        }
        if(many){
          // a long band across the top floor (the photo: a wide red name board over the shop boards)
          const bw=Math.min(l-1,12),sg=new T.PlaneGeometry(bw,1.3);sg.rotateY(Math.atan2(nx,nz));sg.translate(a[0]+tx*(bw/2+.5)+nx*.3,y0+4.4+nfl*3.2,a[1]+tz*(bw/2+.5)+nz*.3)
          const uv=sg.attributes.uv;for(let q=0;q<uv.count;q++)uv.setXY(q,uv.getX(q),1-1/8+uv.getY(q)/8)
          ;(hand?.sunlit?sunSigns:flatSigns).push(sg.toNonIndexed())
        }
        // vertical boards standing off the face every ~7 m
        for(let t=1.2;t<l-1;t+=7){if(hash(hx+t,hz+i,144)>.6)continue
          const len=Math.min(h-4.5,3.5+hash(hx,hz+t,145)*5)
          const sg=new T.PlaneGeometry(.85,len);sg.rotateY(Math.atan2(tx,tz));sg.translate(a[0]+tx*t+nx*.6,y0+3.6+len/2,a[1]+tz*t+nz*.6)
          const slot=Math.floor(hash(hx+t*3,hz,146)*8),uv=sg.attributes.uv
          for(let q=0;q<uv.count;q++)uv.setXY(q,(slot+uv.getX(q))/8,uv.getY(q))
          signs.push(sg.toNonIndexed())
        }
      }
    }
    // roof clutter near the view: plant rooms, AC units, water tanks, a parapet rail
    // (LOD: past ~450 m the roof clutter and parapets are a pixel or two: left out)
    if(d<450&&area>40&&!b.part){
      const nb=Math.min(10,2+Math.floor(area/90))
      for(let k=0;k<nb;k++){
        const q=pts[Math.floor(hash(cx,cz,10+k)*pts.length)],t=.25+.5*hash(cx,cz,20+k)
        const x=cx+(q[0]-cx)*t,z=cz+(q[1]-cz)*t
        const big=k===0&&area>200
        const w=big?3+hash(cx,cz,30)*4:.8+hash(cx,cz,31+k)*1.2,hh=big?2.4+hash(cx,cz,32)*1.5:.7+hash(cx,cz,33+k)*.6
        const bx=new T.BoxGeometry(w,hh,big?w*.8:w*.6);bx.rotateY(hash(cx,cz,34)*3);bx.translate(x,top+hh/2,z)
        const cc=new T.Color(big?0xa09c94:0xc2c0b8).multiplyScalar(.85+.2*hash(cx,cz,35+k))
        bx.deleteAttribute('uv');bx.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(bx.attributes.position.count*2),2))
        bx.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(bx.attributes.position.count*3).map((_,i)=>[cc.r,cc.g,cc.b][i%3]),3))
        clutter.push(bx)
      }
    }
    const cbox=(w:number,hh:number,dd:number,x:number,y:number,z:number,ry:number,hex:number|T.Color)=>{
      const bx=new T.BoxGeometry(w,hh,dd);bx.rotateY(ry);bx.translate(x,y,z)
      bx.deleteAttribute('uv');bx.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(bx.attributes.position.count*2),2))
      const cc=hex instanceof T.Color?hex:new T.Color(hex);bx.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(bx.attributes.position.count*3).map((_,i)=>[cc.r,cc.g,cc.b][i%3]),3))
      clutter.push(bx)}
    const cyl=(r1:number,hh:number,x:number,y:number,z:number,hex:number)=>{
      const c3=new T.CylinderGeometry(r1,r1,hh,10);c3.translate(x,y,z)
      c3.deleteAttribute('uv');c3.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(c3.attributes.position.count*2),2))
      const cc=new T.Color(hex);c3.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(c3.attributes.position.count*3).map((_,i)=>[cc.r,cc.g,cc.b][i%3]),3))
      clutter.push(c3.toNonIndexed())}
    if((d<450||(kind==='glass'&&d<900))&&!b.part){
      // the parapet round the roof (glass towers: a metal crown)
      const roofPts=setback?pts.map(p=>{const rad=Math.sqrt(area/Math.PI),k=Math.max(.55,1-1.8/rad);return [cx+(p[0]-cx)*k,cz+(p[1]-cz)*k] as [number,number]}):pts
      const pc=kind==='glass'?new T.Color(0x6a7074):col.clone().multiplyScalar(.9)
      const ph=kind==='glass'?2.2:.9+.4*hash(hx,hz,40)
      for(let i=0;i<roofPts.length;i++){const a=roofPts[i],c2=roofPts[(i+1)%roofPts.length],l=Math.hypot(c2[0]-a[0],c2[1]-a[1]);if(l<.5)continue
        cbox(l+.2,ph,.22,(a[0]+c2[0])/2,top+ph/2,(a[1]+c2[1])/2,Math.atan2(c2[0]-a[0],c2[1]-a[1])+Math.PI/2,pc)}
      if(kind!=='glass'&&area>40&&area<500&&hash(hx,hz,41)<.4){   // an elevated water tank
        const x=cx+(hash(hx,hz,42)-.5)*2,z=cz+(hash(hx,hz,43)-.5)*2
        cyl(.85,1.5,x,top+1.2+.75,z,0xb8b6ae);for(const [u,v] of [[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]])cbox(.1,1.2,.1,x+u,top+.6,z+v,0,0x6c6c68)
      }
      if(h>24&&hash(hx,hz,44)<.35){const x=cx+(hash(hx,hz,45)-.5)*3,z=cz+(hash(hx,hz,46)-.5)*3,ah=3+hash(hx,hz,47)*6;cyl(.05,ah,x,top+ah/2,z,0x8a8a86)}
      if(kind!=='glass'&&d<600&&h<40&&!northRes&&hash(hx,hz,48)<.2){   // a rooftop billboard frame (blank panel)
        const ry=hash(hx,hz,49)*3;cbox(5.5,2.4,.15,cx,top+2.6,cz,ry,[0xe8e6e0,0xb83a2e,0x2a5a8a][Math.floor(hash(hx,hz,50)*3)])
        for(const u of [-2.2,0,2.2])cbox(.12,1.4,.12,cx+Math.cos(ry)*u,top+.7,cz-Math.sin(ry)*u,ry,0x5a5a56)
      }
    }
    // vertical fins up the whole face, every 1.5 m (the black tower on the photo's left edge)
    if(hand?.fins!==undefined){
      for(let i=0;i<pts.length;i++){const a=pts[i],c2=pts[(i+1)%pts.length],l=Math.hypot(c2[0]-a[0],c2[1]-a[1]);if(l<3)continue
        const tx=(c2[0]-a[0])/l,tz=(c2[1]-a[1])/l,nx=tz,nz=-tx,ry=Math.atan2(tx,tz)-Math.PI/2
        for(let t=.75;t<l-.3;t+=1.5)cbox(.12,h,.55,a[0]+tx*t+nx*.28,y0+h/2,a[1]+tz*t+nz*.28,ry,hand.fins)}
    }
    // a steel lattice frame on the roof (the dark grey building in the photo): posts, rings, braces
    if(b.key==='13101-bldg-9348'){
      const lw=Math.min(9,Math.sqrt(area)*.5),lh=9,st=0x5a5c5e
      for(const [u,v] of [[-1,-1],[1,-1],[-1,1],[1,1]])cbox(.18,lh,.18,cx+u*lw/2,top+lh/2,cz+v*lw/2,0,st)
      for(let yy=top+1.5;yy<=top+lh;yy+=1.5){
        for(const v of [-1,1]){cbox(lw,.1,.1,cx,yy,cz+v*lw/2,0,st);cbox(.1,.1,lw,cx+v*lw/2,yy,cz,0,st)}
        const dl=Math.hypot(lw,1.5)
        for(const v of [-1,1]){const bx=new T.BoxGeometry(.07,dl,.07);bx.rotateZ(Math.atan2(lw,1.5)*(v>0?1:-1));bx.translate(cx,yy-.75,cz+v*lw/2)
          bx.deleteAttribute('uv');bx.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(bx.attributes.position.count*2),2))
          const cc=new T.Color(st);bx.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(bx.attributes.position.count*3).map((_,i)=>[cc.r,cc.g,cc.b][i%3]),3));clutter.push(bx)}
      }
    }
    // The mansion on the left of the photo (PLATEAU 13101-bldg-9349): pale lavender-grey walls, a
    // pointed (pyramid) roof, and the blue steel stair climbing its west side
    if(b.key==='13101-bldg-9349'){
      const pos:number[]=[],apex=[cx,top+6.5,cz]
      for(let i=0;i<pts.length;i++){const a=pts[i],c2=pts[(i+1)%pts.length];pos.push(a[0],top,a[1],c2[0],top,c2[1],apex[0],apex[1],apex[2])}
      const rg=new T.BufferGeometry();rg.setAttribute('position',new T.Float32BufferAttribute(pos,3));rg.computeVertexNormals()
      rg.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(pos.length/3*2),2))
      const rc=new T.Color(0x8c9096);rg.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(pos.length).map((_,i)=>[rc.r,rc.g,rc.b][i%3]),3))
      woodRoofs.push(rg)
      // the west face: the edge whose outward normal points most to -x
      let bi=0,bn=1;for(let i=0;i<pts.length;i++){const a=pts[i],c2=pts[(i+1)%pts.length],l=Math.hypot(c2[0]-a[0],c2[1]-a[1]);if(l<3)continue;const nx=(c2[1]-a[1])/l;if(nx<bn){bn=nx;bi=i}}
      const a=pts[bi],c2=pts[(bi+1)%pts.length],l=Math.hypot(c2[0]-a[0],c2[1]-a[1]),tx=(c2[0]-a[0])/l,tz=(c2[1]-a[1])/l,nx=tz,nz=-tx,ry=Math.atan2(tx,tz)-Math.PI/2
      const blue=0x6f9ccc,u0=l*.22
      const sx=a[0]+tx*u0+nx*1.1,sz=a[1]+tz*u0+nz*1.1
      for(let yy=y0+3;yy<top-.5;yy+=3){
        cbox(3.2,.12,2.0,sx,yy,sz,ry,0x7d8288)                       // landing
        cbox(3.2,1.1,.05,sx+nx*1.0,yy+.6,sz+nz*1.0,ry,blue)          // the blue balustrade panels
        cbox(.05,1.1,2.0,sx+tx*1.6,yy+.6,sz+tz*1.6,ry,blue)
        cbox(.05,1.1,2.0,sx-tx*1.6,yy+.6,sz-tz*1.6,ry,blue)
      }
      for(const [u,v] of [[-1.6,-1],[1.6,-1],[-1.6,1],[1.6,1]])cbox(.12,top-y0,.12,sx+tx*u+nx*v,y0+(top-y0)/2,sz+tz*u+nz*v,ry,blue)
    }
    // Facade relief on the ordinary blocks near the view: pilasters on the bay lines, a slab band at
    // each floor and a cornice, standing proud of the wall (the texture's grid in depth, so the
    // sun and the AO pick it out instead of a flat print)
    if((d<320&&!b.part&&minH===0&&h<70&&(kind==='office'||kind==='tile'||kind==='old'||kind==='flats'||kind==='grid'||kind==='hotel'))||whiteTower){
      // the wall is the tone times its texture (a light render, tile or paint: about .62 in linear
      // light), the relief only the tone (vertex colours): it came out half again as bright as the
      // wall round it, white bars across a sunlit face (the station-side block, top left)
      const paint=col.clone().multiplyScalar(.62)
      const light=paint.clone().multiplyScalar(1.15),dark=paint.clone().multiplyScalar(.92)
      for(let i=0;i<pts.length;i++){
        const a=pts[i],c2=pts[(i+1)%pts.length],l=Math.hypot(c2[0]-a[0],c2[1]-a[1]);if(l<4)continue
        const tx=(c2[0]-a[0])/l,tz=(c2[1]-a[1])/l,nx=tz,nz=-tx,ry=Math.atan2(tx,tz)-Math.PI/2
        // only the faces turned toward the gorge's side of town (the rest are seldom seen)
        const vv=viewVec(a[0],a[1]),vx=vv[0],vz=vv[1];if((nx*vx+nz*vz)/Math.hypot(vx,vz)<-.25)continue
        const al=(px:number,pz:number)=>Math.abs(nx)>Math.abs(nz)?pz*Math.sign(nx):-px*Math.sign(nz)
        const a0=al(a[0],a[1]),a1=al(c2[0],c2[1])
        // pilasters where the texture's bays meet (along = k * bay)
        if(kind!=='flats'||hash(hx,hz,70)<.5){
          const lo=Math.min(a0,a1),hi=Math.max(a0,a1)
          const ph=-uo*4*bay
          for(let k=Math.ceil((lo+.4-ph)/bay);k*bay+ph<hi-.4;k++){
            const t=(k*bay+ph-a0)/(a1-a0)*l;if(t<.4||t>l-.4)continue
            cbox(.32,h-.4,.2,a[0]+tx*t+nx*.1,y0+(h-.4)/2,a[1]+tz*t+nz*.1,ry,light)
          }
        }
        // slab bands at the floor lines, the cornice on top
        if(!whiteTower)for(let yy=y0+.8+storey;yy<top-1.5;yy+=storey)cbox(l,.22,.16,(a[0]+c2[0])/2+nx*.08,yy-.11,(a[1]+c2[1])/2+nz*.08,ry,dark)
        cbox(l+.3,.45,.4,(a[0]+c2[0])/2+nx*.18,top-.25,(a[1]+c2[1])/2+nz*.18,ry,light)
      }
    }
    // wall-hung AC units on brackets under some windows of the old blocks and offices facing the
    // view, and a few on the shade sides (the photo: every older mid-rise has them)
    if(d<320&&!b.part&&!row&&(kind==='old'||kind==='tile'||kind==='office'||kind==='grid')&&h<45){
      let n=0
      for(let i=0;i<pts.length&&n<36;i++){
        const a=pts[i],c2=pts[(i+1)%pts.length],l=Math.hypot(c2[0]-a[0],c2[1]-a[1]);if(l<4)continue
        const tx=(c2[0]-a[0])/l,tz=(c2[1]-a[1])/l,nx=tz,nz=-tx,ry=Math.atan2(tx,tz)-Math.PI/2
        const vv=viewVec(a[0],a[1]),vx=vv[0],vz=vv[1];if((nx*vx+nz*vz)/Math.hypot(vx,vz)<-.1)continue
        const nf=Math.floor((h-.8)/storey)
        for(let f=1;f<nf&&n<36;f++)for(let t=bay*.5;t<l-.6&&n<36;t+=bay){
          if(hash(hx+t*1.3,hz+f*2.1+i,176)>.16)continue
          const px=a[0]+tx*t+nx*.22,pz=a[1]+tz*t+nz*.22,yy=y0+.8+f*storey-storey*.08
          cbox(.78,.56,.3,px,yy,pz,ry,0xcac8c0);cbox(.7,.04,.45,px+nx*.02,yy-.3,pz+nz*.02,ry,0x5a5a56);n++
        }
      }
    }
    // balconies with solid parapets and clutter on the flats facing the gorge
    if((kind==='flats'||kind==='wood')&&d<360&&!b.part){
      let best=-1,bi=0
      for(let i=0;i<pts.length;i++){const a=pts[i],c2=pts[(i+1)%pts.length],ex=c2[0]-a[0],ez=c2[1]-a[1],l=Math.hypot(ex,ez);if(l<(kind==='wood'?3:5))continue
        const nx=ez/l,nz=-ex/l,vv=viewVec(a[0],a[1]),vx=vv[0],vz=vv[1],dt=(nx*vx+nz*vz)/Math.hypot(vx,vz);if(dt>best){best=dt;bi=i}}
      // an estate block: every long face turned toward the line, not only the most direct one
      const faces:number[]=[]
      if(ur){for(let i=0;i<pts.length;i++){const a=pts[i],c2=pts[(i+1)%pts.length],ex=c2[0]-a[0],ez=c2[1]-a[1],l=Math.hypot(ex,ez);if(l<6)continue
        const nx=ez/l,nz=-ex/l,vv=viewVec(a[0],a[1]),dt=(nx*vv[0]+nz*vv[1])/Math.hypot(vv[0],vv[1]);if(dt>.15)faces.push(i)}}
      else if(best>0)faces.push(bi)
      for(const bi of faces){
        const a=pts[bi],c2=pts[(bi+1)%pts.length],l=Math.hypot(c2[0]-a[0],c2[1]-a[1]),tx=(c2[0]-a[0])/l,tz=(c2[1]-a[1])/l,nx=tz,nz=-tx
        const ry=Math.atan2(tx,tz)-Math.PI/2,mx=(a[0]+c2[0])/2,mz=(a[1]+c2[1])/2
        const nf=Math.floor((top-y0)/storey)
        for(let f=1;f<nf;f++){
          const yy=y0+.8+f*storey
          if(kind==='wood'){
            // a small steel balcony: deck, a thin railing, a laundry pole, an AC unit
            if(hash(hx,hz+f,52)<.3)continue
            const bl2=Math.min(l-.6,3.6)
            cbox(bl2,.08,.8,mx+nx*.4,yy,mz+nz*.4,ry,0x8a8a84)
            cbox(bl2,.05,.05,mx+nx*.8,yy+.95,mz+nz*.8,ry,0x9a9c98)
            for(const u of [-bl2/2,0,bl2/2])cbox(.04,.95,.04,mx+tx*u+nx*.8,yy+.48,mz+tz*u+nz*.8,ry,0x9a9c98)
            cbox(bl2*.9,.035,.035,mx+nx*.55,yy+1.75,mz+nz*.55,ry,0xc8c8c0)
            if(hash(hx,hz+f,53)<.6)cbox(.75,.55,.28,mx+tx*(bl2/2-.5)+nx*.3,yy+.32,mz+tz*(bl2/2-.5)+nz*.3,ry,0xd4d2ca)
            continue
          }
          cbox(l-.4,.16,1.0,mx+nx*.5,yy,mz+nz*.5,ry,0xd8d6d0)
          // (an estate's parapets are the wall's paint: the vertex colour alone, so times the facade texture's ~.7)
          cbox(l-.4,1.0,.1,mx+nx*1.0,yy+.55,mz+nz*1.0,ry,ur?col.clone().multiplyScalar(.72):col.clone().lerp(new T.Color(0xf0eee8),.5))
          if(ur){
            // the estate's repeated units: a fire partition every two bays, a handrail on the
            // parapet, a laundry pole under the slab above
            for(let u=-l/2+.2;u<l/2-.1;u+=bay*2)cbox(.05,storey-.2,.95,mx+tx*u+nx*.5,yy+(storey-.2)/2,mz+tz*u+nz*.5,ry,col.clone().multiplyScalar(.6))
            cbox(l-.4,.05,.05,mx+nx*1.02,yy+1.1,mz+nz*1.02,ry,0x8c8e8a)
            cbox(l-.6,.03,.03,mx+nx*.7,yy+storey-.45,mz+nz*.7,ry,0xa8aaa6)
          }
          for(let u=-l/2+1;u<l/2-1;u+=bay){
            if(hash(hx+u,hz+f,51)<.45)cbox(.8,.55,.3,mx+tx*u+nx*.35,yy+.36,mz+tz*u+nz*.35,ry,0xd0cec6)
            // laundry, a bicycle cover, boxes: something over the parapet on some bays
            const q=hash(hx+u,hz+f,172)
            if(q<.3&&d<300){const cw=.5+q*1.2,ch=.4+hash(hx+u,hz+f,173)*.5;cbox(cw,ch,.04,mx+tx*(u+.6)+nx*.75,yy+1.6-ch/2,mz+tz*(u+.6)+nz*.75,ry,[0xe8e6e0,0xa8bcd0,0xd8a8a8,0x8a8c90,0x3a4660,0xd8ccb0][Math.floor(hash(hx+u,hz+f,174)*6)])}
            else if(q<.45)cbox(.6,.7,.5,mx+tx*(u-.5)+nx*.45,yy+.43,mz+tz*(u-.5)+nz*.45,ry,[0x6a6c70,0x8a7a62,0x4a5a6a][Math.floor(hash(hx+u,hz+f,175)*3)])
          }
        }
      }
    }
    // the riverside row's faces toward the water and the bridge: small steel balconies with
    // railings, AC units, laundry on poles, wall units on brackets, pipes, a small sign
    if(row&&d<420&&kind!=='wood'){
      const LAUNDRY=[0xe8e6e0,0xa8bcd0,0xd8a8a8,0x8a8c90,0x3a4660,0xd8ccb0,0xf0f0ea,0x6a7a5a]
      for(let i=0;i<pts.length;i++){
        const a=pts[i],c2=pts[(i+1)%pts.length],l=Math.hypot(c2[0]-a[0],c2[1]-a[1]);if(l<3)continue
        const tx=(c2[0]-a[0])/l,tz=(c2[1]-a[1])/l,nx=tz,nz=-tx,ry=Math.atan2(tx,tz)-Math.PI/2
        const toRiver=-(nx*rowAx!.nx+nz*rowAx!.nz),vv=viewVec(a[0],a[1]),vx=vv[0],vz=vv[1],toCam=(nx*vx+nz*vz)/Math.hypot(vx,vz)
        if(toRiver<.5&&toCam<.4)continue
        const mx=(a[0]+c2[0])/2,mz=(a[1]+c2[1])/2,nf=Math.floor((h-.8)/storey)
        const hf=(f:number,k:number)=>hash(hx+i*3.1,hz+f*1.7,k)
        for(let f=1;f<=nf-(rowStep&&toRiver>.5?1:0);f++){
          const yy=y0+.8+f*storey-storey+.05
          if(f===1)continue
          const r0=hf(f,150)
          if(toRiver>.5&&r0<.62){
            // balcony: slab, railing (bars or a solid panel), an AC unit, laundry
            const bl=Math.min(l-.5,2.4+hf(f,151)*3),u=(hf(f,152)-.5)*(l-bl)*.8,bx=mx+tx*u,bz=mz+tz*u
            const dep=.75+hf(f,153)*.35
            cbox(bl,.14,dep,bx+nx*dep/2,yy,bz+nz*dep/2,ry,0x9a968e)
            const solid=hf(f,154)<.45,rc=solid?col.clone().lerp(new T.Color(0xd8d4cc),.4):new T.Color(0x5e605e)
            if(solid)cbox(bl,1.0,.06,bx+nx*dep,yy+.55,bz+nz*dep,ry,rc)
            else{cbox(bl,.05,.06,bx+nx*dep,yy+1.05,bz+nz*dep,ry,rc);for(let q=-bl/2;q<=bl/2+.01;q+=.12)cbox(.025,1.0,.025,bx+tx*q+nx*dep,yy+.55,bz+tz*q+nz*dep,ry,rc)
              for(const sd of [-1,1])cbox(.05,1.0,dep,bx+tx*sd*bl/2+nx*dep/2,yy+.55,bz+tz*sd*bl/2+nz*dep/2,ry,rc)}
            if(hf(f,155)<.75){const q=bl/2-.5;cbox(.78,.58,.3,bx+tx*q+nx*.3,yy+.36,bz+tz*q+nz*.3,ry,0xcfccc4)}
            if(hf(f,156)<.6){
              const pl=bl*.85,pz=dep*.55;cbox(pl,.035,.035,bx+nx*pz,yy+1.85,bz+nz*pz,ry,0xb8b8b0)
              const nc=2+Math.floor(hf(f,157)*4)
              for(let c=0;c<nc;c++){const q=-pl/2+.3+(pl-.6)*(c+.5)/nc,cw=.35+hf(f+c,158)*.35,ch=.45+hf(f+c,159)*.5
                cbox(cw,ch,.03,bx+tx*q+nx*pz,yy+1.83-ch/2,bz+tz*q+nz*pz,ry,LAUNDRY[Math.floor(hf(f+c,160)*LAUNDRY.length)])}
            }
          }else if(r0<.85){
            // an AC unit on a wall bracket under a window
            const u=(hf(f,161)-.5)*(l-1.2)
            cbox(.78,.56,.3,mx+tx*u+nx*.2,yy+.45,mz+tz*u+nz*.2,ry,0xcac8c0)
            cbox(.7,.04,.4,mx+tx*u+nx*.22,yy+.15,mz+tz*u+nz*.22,ry,0x6a6a66)
          }
        }
        // a pair of drain and gas pipes down the face, a small sign board on some
        if(toRiver>.5||toCam>.6){
          const u=(hash(hx+i,hz,162)-.5)*(l-.6)
          cbox(.1,h-.4,.1,mx+tx*u+nx*.1,y0+(h-.4)/2,mz+tz*u+nz*.1,ry,0x8a8a84)
          cbox(.06,h*.6,.06,mx+tx*(u+.25)+nx*.08,y0+h*.3,mz+tz*(u+.25)+nz*.08,ry,0x9a8a6a)
          if(hash(hx+i,hz,163)<.35&&l>3.5&&!northRes){
            const sg=new T.PlaneGeometry(.55,1.4+hash(hx+i,hz,164)*1.2);sg.rotateZ(Math.PI/2);sg.rotateY(Math.atan2(nx,nz))
            sg.translate(mx+tx*(-u*.5)+nx*.08,y0+3.4+hash(hx+i,hz,165)*1.5,mz+tz*(-u*.5)+nz*.08)
            const slot=Math.floor(hash(hx+i,hz,166)*8),uv=sg.attributes.uv
            for(let q=0;q<uv.count;q++)uv.setXY(q,(slot+uv.getX(q))/8,uv.getY(q))
            signs.push(sg.toNonIndexed())
          }
        }
      }
      // the terrace railing at the step, a stair hut on some roofs
      if(rowStep){
        let best=1e9,bi=0;for(let i=0;i<pts.length;i++){const a=pts[i],c2=pts[(i+1)%pts.length],l=Math.hypot(c2[0]-a[0],c2[1]-a[1]);if(l<2)continue;const v=((a[0]+c2[0])/2-cx)*rowAx!.nx+((a[1]+c2[1])/2-cz)*rowAx!.nz;if(v<best){best=v;bi=i}}
        const a=pts[bi],c2=pts[(bi+1)%pts.length],l=Math.hypot(c2[0]-a[0],c2[1]-a[1]),tx=(c2[0]-a[0])/l,tz=(c2[1]-a[1])/l,nx=tz,nz=-tx,ry=Math.atan2(tx,tz)-Math.PI/2
        const mx=(a[0]+c2[0])/2,mz=(a[1]+c2[1])/2,yy=top-storey
        cbox(l,.05,.05,mx+nx*.1,yy+1.1,mz+nz*.1,ry,0x6a6c6a);for(let q=-l/2;q<=l/2;q+=1.2)cbox(.04,1.1,.04,mx+tx*q+nx*.1,yy+.55,mz+tz*q+nz*.1,ry,0x6a6c6a)
        if(hash(hx,hz,167)<.5)cbox(.9,.6,.35,mx+tx*l*.25+nx*.6,yy+.3,mz+tz*l*.25+nz*.6,ry,0xc8c6be)
      }
      if(hash(hx,hz,168)<.45&&area>30){const sw=2.2,ox=(hash(hx,hz,169)-.5)*2,oz=(hash(hx,hz,170)-.5)*2;cbox(sw,2.5,sw*1.2,cx+ox,top+1.25,cz+oz,Math.atan2(rowAx!.tx,rowAx!.tz),col.clone().multiplyScalar(.92))}
    }
    count++
  }
  const group=new T.Group()
  const add=(list:T.BufferGeometry[],m:T.Material)=>{
    for(let i=0;i<list.length;i+=500){
      const g=mergeGeometries(list.slice(i,i+500).map(x=>x.index?x.toNonIndexed():x),false)
      if(!g)continue
      const mesh=new T.Mesh(g,m);mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh)
    }
  }
  const kinds:Kind[]=['glass','wood',...FKINDS]
  kinds.forEach((k,i)=>{for(let v=0;v<3;v++){
    if(!geos[k+v].length)continue
    const map=k==='glass'||k==='wood'?facade(k,11+i*7+v*101):facadeTex(k,11+i*7+v*101)
    const m=new T.MeshStandardMaterial({vertexColors:true,map,roughness:k==='glass'?.06:.85,metalness:k==='glass'?.75:0})
    m.name='facade_'+k;m.userData.weather=k==='wood'?.45:k==='old'?.15:k==='tile'?.1:.06
    if(k!=='glass'&&k!=='wood')Object.assign(m.userData,winData(k))
    add(geos[k+v],m)
  }})
  {const wm=new T.MeshStandardMaterial({vertexColors:true,roughness:.75,metalness:.15,side:T.DoubleSide});wm.userData.weather=.8;add(woodRoofs,wm)}
  add(signs,signMaterial())
  add(flatSigns,flatSignMaterial())
  // the boards on the sunlit station-side block: dimmer paint, so they keep their colours in the
  // low afternoon sun instead of burning out pale
  add(sunSigns,flatSignMaterial(.42,.06))
  add(bandSigns,bandSignMaterial())
  add(lobbies,lobbyMaterial())
  {const rm=new T.MeshStandardMaterial({vertexColors:true,roughness:.9});rm.userData.weather=.3;add(roofs,rm)}
  {const cm=new T.MeshStandardMaterial({vertexColors:true,roughness:.7,metalness:.1});cm.userData.weather=.15;add(clutter,cm)}
  console.log('town:',count,'buildings')
  return group
}
