// The trains of Shin-Koiwa, as plain models (no operator marks or logos; generic destination text):
//   local — a stainless EMU with a canary-yellow band (Sobu Line local, E231-like), 10 cars
//   rapid — a stainless EMU with navy-blue and cream bands (Sobu rapid, E235-1000-like), 15 / 11 cars
//   nex   — a white airport limited express with a black window band, red accents and a long
//           nose (E259-like), 6 + 6 cars, passing track 4 without stopping; text '特急' only
// (the 'maru' subway car of ochanomizu_kandagawa_wasm is kept in the code but not used here)
// Each model is one car in its own frame: x across, y up (0 = rail top), z along (+z front).
// trainCars(t) places every car on its line at time t (seconds; t = 0 is the photo's moment).
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { random, mat, canvasMat, paintPatina, FONT } from '../scene/kit'
import type { Path } from './path'
import type { Lines } from './osm'
import { doorSlots, platformLeafModels, PD, type DoorSlot } from './station'
import { toTrack, N as NV } from './frame'

export type Kind='rapid'|'local'|'maru'|'nex'
export type CarModel={name:string,kind:Kind,cab:boolean,len:number,group:T.Group}
// The doors that open (the JR commuter cars): each leaf slides 0.65 m (a 1.3 m opening, E231 /
// E235); the car's floor is 1.13 m over the rail; the opening runs from it up to 3.08 m
const DW=.65,FLOOR_Y=1.13,DOOR_TOP=3.08
const opens=(k:Kind)=>k==='rapid'||k==='local'
// the profile with rows at the floor and the door's top (points on its segments: the shape is the same)
function withRows(P:[number,number][],ys:number[]){
  const o:[number,number][]=[P[0]]
  for(let i=1;i<P.length;i++){const [x0,y0]=P[i-1],[x1,y1]=P[i]
    for(const y of ys)if(y>y0+1e-6&&y<y1-1e-6)o.push([x0+(x1-x0)*(y-y0)/(y1-y0),y])
    o.push(P[i])}
  return o
}

// ---- the car bodies (after hida_platform_wasm's train): a half cross-section swept along the car
// (tumblehome sides, the roof curving into them), windows, doors and bands painted on a canvas
// laid over the profile; the cab nose lofted as a curved surface; real-scale bogies, underfloor
// equipment and roof kit as small parts.
// Half profiles (x, y over the rail): the JR wide bodies (E231/E233: 2.95 m, the sides bulge out
// above the floor) and the Marunouchi's narrower, straighter 2.8 m body with a lower roof.
const PROF:Record<'jr'|'maru',[number,number][]>={
  jr:[[1.36,.98],[1.42,1.1],[1.468,1.45],[1.475,1.9],[1.466,2.5],[1.44,3.0],[1.39,3.22],[1.28,3.4],[1.08,3.53],[.7,3.62],[.3,3.66],[0,3.67]],
  maru:[[1.34,.98],[1.38,1.08],[1.395,1.5],[1.398,2.4],[1.385,2.95],[1.34,3.18],[1.22,3.34],[1.0,3.44],[.6,3.5],[.25,3.53],[0,3.535]],
}
const ROOF_Y={jr:3.22,maru:3.18}
const HW={jr:1.475,maru:1.398}
const profOf=(k:Kind)=>k==='maru'?PROF.maru:PROF.jr
const fam=(k:Kind)=>k==='maru'?'maru':'jr'
function profLen(P:[number,number][]){let s=0;for(let i=1;i<P.length;i++)s+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return s}
// the profile resampled to segments of at most 8 cm: a smooth sweep and cab face
function dense(P:[number,number][]){const o:[number,number][]=[P[0]];for(let i=1;i<P.length;i++){const [x0,y0]=P[i-1],[x1,y1]=P[i],n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/.16));for(let k=1;k<=n;k++)o.push([x0+(x1-x0)*k/n,y0+(y1-y0)*k/n])}return o}
const BAND={rapid:'#1f3f8f',local:'#f5c81a'}
const CREAM='#e6d7a6'
const carLen=(k:Kind)=>k==='maru'?18:20
// door centres (z, + = the front end)
const doorsOf=(k:Kind,cab:boolean)=>k==='nex'?[-8.75]:k==='maru'?(cab?[-5.9,-.3,4.95]:[-5.9,0,5.9]):[-7.0,-2.35,2.35,7.0]

// The cab face: how far the front surface stands out past the body's end (m) at (x, y).
function noseZ(kind:Kind,x:number,y:number){
  const q=Math.min(1,Math.abs(x)/HW[fam(kind)])
  if(kind==='maru'){
    // the 2000 series: a deep round nose in plan (the corners ~0.85 m behind the middle), the
    // top rolling over into the roof, a slight rake, the skirt tucked in
    const plan=.85*(1-Math.sqrt(Math.max(0,1-q*q)))
    const t=Math.max(0,(y-2.9)/.64),top=.42*(1-Math.sqrt(Math.max(0,1-t*t)))
    return .62-plan-top-Math.max(0,y-1.4)*.07-Math.max(0,1.15-y)*.35
  }
  if(kind==='nex'){
    // E259-like: a long nose (the coupler cover at y ~ 1.35 the farthest forward), the bonnet
    // rising in a long slope to the windscreen and the roof; round in plan
    const NL=NEX_NOSE,yt=1.35
    const prof=y<yt?NL-(yt-y)*1.6:NL*(1-Math.pow(Math.min(1,(y-yt)/2.32),1.6))
    return Math.max(0,prof)*Math.pow(Math.max(0,1-Math.pow(q,2.4)),.62)
  }
  // E231/E233: a near-flat face with rounded corners, raked back above the waist
  const plan=.3*(1-Math.sqrt(Math.max(0,1-Math.pow(q,6))))+.06*q*q
  const t=Math.max(0,(y-3.2)/.47),top=.28*(1-Math.sqrt(Math.max(0,1-t*t)))
  return .32-plan-top-Math.max(0,y-2.0)*.12-Math.max(0,1.2-y)*.2
}

// a pane with the car's inside showing: the far side's windows, the ceiling's light strip,
// straps, seat backs; the sky's reflection over the top
function pane(c:CanvasRenderingContext2D,x0:number,t:number,x1:number,bt:number,rad:number,sc:number,seat:string,frame='#0e1113'){
  if(x1<x0)[x0,x1]=[x1,x0]
  c.fillStyle=frame;c.beginPath();c.roundRect(x0-4*sc,t-4*sc,x1-x0+8*sc,bt-t+8*sc,rad+3*sc);c.fill()
  c.save();c.beginPath();c.roundRect(x0,t,x1-x0,bt-t,rad);c.clip()
  const g=c.createLinearGradient(0,t,0,bt);g.addColorStop(0,'#3c464a');g.addColorStop(.5,'#283034');g.addColorStop(1,'#1a2124')
  c.fillStyle=g;c.fillRect(x0,t,x1-x0,bt-t)
  c.fillStyle='rgba(150,170,175,.32)';c.fillRect(x0,t+(bt-t)*.2,x1-x0,(bt-t)*.42)
  c.fillStyle='rgba(255,250,235,.6)';c.fillRect(x0,t+2*sc,x1-x0,3.5*sc)
  for(let x=x0+7*sc;x<x1-4*sc;x+=13*sc){c.fillStyle='rgba(20,22,24,.7)';c.fillRect(x,t+7*sc,1.4*sc,9*sc);c.beginPath();c.arc(x+.7*sc,t+19*sc,2.6*sc,0,7);c.strokeStyle='rgba(30,30,30,.7)';c.lineWidth=1.1*sc;c.stroke()}
  c.fillStyle=seat;c.fillRect(x0,bt-(bt-t)*.2,x1-x0,(bt-t)*.2)
  const sg=c.createLinearGradient(x0,t,x1,bt);sg.addColorStop(0,'rgba(225,235,242,.34)');sg.addColorStop(.45,'rgba(225,235,242,.08)');sg.addColorStop(.6,'rgba(225,235,242,.16)');sg.addColorStop(1,'rgba(225,235,242,0)')
  c.fillStyle=sg;c.fillRect(x0,t,x1-x0,bt-t)
  c.restore()
}

// the side canvas: u along the car (0 = rear end, 1 = front end), v up the profile; one per
// model, shared with the door leaves (doorLeafModel)
const sideMats=new Map<string,T.MeshStandardMaterial>()
function sideMat(kind:Kind,cab:boolean){
  const key=kind+(cab?'_cab':'');let m=sideMats.get(key);if(!m){m=sideMatNew(kind,cab);sideMats.set(key,m)}return m
}
function sideMatNew(kind:Kind,cab:boolean){
  const P=profOf(kind),L=profLen(P),len=carLen(kind),maru=kind==='maru'
  const m=canvasMat(4096,1024,(c,W,H)=>{
    const sc=W/2048,r=random(kind.length*13+(cab?5:0))
    const vy=(y:number)=>{let s=0;for(let i=1;i<P.length;i++){const [x0,y0]=P[i-1],[x1,y1]=P[i],sg=Math.hypot(x1-x0,y1-y0);if(y<=y1){s+=sg*Math.max(0,Math.min(1,(y-y0)/(y1-y0)));break}s+=sg}return H-s/L*H}
    const ux=(z:number)=>(z/len+.5)*W           // z: -len/2 (rear) .. +len/2 (front)
    const roofY=ROOF_Y[fam(kind)]
    const doors=doorsOf(kind,cab),dw=maru?.64:DW
    const seat=maru?'rgba(150,40,50,.8)':kind==='rapid'?'rgba(50,80,140,.75)':'rgba(60,90,140,.75)'
    if(kind==='nex'){
      // glossy white paint (a touch of the sky's blue up top), light grey roof
      const g=c.createLinearGradient(0,vy(3.2),0,vy(1.0));g.addColorStop(0,'#eef1f3');g.addColorStop(.45,'#f3f4f2');g.addColorStop(1,'#d9dbd9')
      c.fillStyle=g;c.fillRect(0,0,W,H)
      c.fillStyle='#9ea2a4';c.fillRect(0,0,W,vy(roofY))
      for(let i=0;i<300;i++){c.fillStyle=`rgba(60,60,58,${.03+r()*.05})`;c.fillRect(r()*W,r()*vy(roofY),20+r()*200,2+r()*6)}
    }else if(maru){
      // glossy red paint, a touch lighter up where the sky falls on it; light silver-grey roof
      const g=c.createLinearGradient(0,vy(3.15),0,vy(1.0));g.addColorStop(0,'#d72d24');g.addColorStop(.55,'#c9261e');g.addColorStop(1,'#b0201a')
      c.fillStyle=g;c.fillRect(0,0,W,H)
      c.fillStyle='#5a5754';c.fillRect(0,0,W,vy(roofY))
      for(let i=0;i<300;i++){c.fillStyle=`rgba(60,60,58,${.03+r()*.05})`;c.fillRect(r()*W,r()*vy(roofY),20+r()*200,2+r()*6)}
    }else{
      // brushed stainless: fine horizontal grain, the soft sheen bands of the bulging side
      const g=c.createLinearGradient(0,vy(3.2),0,vy(1.0));g.addColorStop(0,'#d9dcde');g.addColorStop(.3,'#c6cacd');g.addColorStop(.48,'#d6d9db');g.addColorStop(.62,'#bfc3c6');g.addColorStop(1,'#a9adb0')
      c.fillStyle=g;c.fillRect(0,0,W,H)
      for(let i=0;i<5000;i++){c.fillStyle=`rgba(${r()<.5?'255,255,255':'70,72,74'},${.025+r()*.045})`;c.fillRect(r()*W,r()*H,40+r()*300,sc*.8)}
      // the panel joints (spot-welded seams), faint
      for(let z=-len/2+1.6;z<len/2;z+=2.4){c.fillStyle='rgba(60,62,64,.10)';c.fillRect(ux(z),vy(3.15),1.2*sc,vy(1.05)-vy(3.15))}
      c.fillStyle='#8e9295';c.fillRect(0,0,W,vy(roofY))
      for(let i=0;i<300;i++){c.fillStyle=`rgba(50,50,48,${.03+r()*.05})`;c.fillRect(r()*W,r()*vy(roofY),20+r()*200,2+r()*6)}
    }
    c.fillStyle='rgba(30,30,30,.4)';c.fillRect(0,vy(roofY),W,2.5*sc)        // the gutter line
    const wy0=maru?2.88:2.86,wy1=maru?1.96:1.92
    if(kind==='nex'){
      // the black window band right along the car, the windows in it every 1.02 m (one a seat
      // row), the thin red line over it, a grey line at the floor
      c.fillStyle='#08090b';c.fillRect(0,vy(2.92),W,vy(1.88)-vy(2.92))
      c.fillStyle='rgba(255,255,255,.07)';c.fillRect(0,vy(2.92),W,3*sc)
      const zEndW=len/2-(cab?2.2:1.2)
      for(let z=-len/2+1.9;z<zEndW;z+=1.02){if(Math.abs(z-doors[0])<1.05)continue
        pane(c,ux(z),vy(2.78),ux(z+.86),vy(2.02),6*sc,sc,'rgba(120,40,45,.75)','#0c0e10')}
      c.fillStyle='#b5141e';c.fillRect(0,vy(3.03),W,vy(2.96)-vy(3.03))
      c.fillStyle='#8a8f93';c.fillRect(0,vy(1.2),W,vy(1.14)-vy(1.2))
      // the plug door: white, a tall window, the black seal round it
      for(const d of doors){const x0=ux(d-.46),x1=ux(d+.46),top=vy(2.98),bot=vy(1.02)
        c.fillStyle='#eceeed';c.fillRect(x0,top,x1-x0,bot-top)
        c.strokeStyle='rgba(15,15,15,.85)';c.lineWidth=2.6*sc;c.beginPath();c.roundRect(x0,top,x1-x0,bot-top,6*sc);c.stroke()
        pane(c,ux(d-.2),vy(2.8),ux(d+.2),vy(1.75),6*sc,sc,'rgba(120,40,45,.7)','#0c0e10')
        // the destination LED by the door: generic text only
        const lx=ux(d+.8),ly=vy(2.8),lw=ux(d+1.45)-lx,lh=vy(2.62)-vy(2.8)
        c.fillStyle='#050607';c.fillRect(lx,ly,lw,lh)
        c.fillStyle='#ff9a2a';c.font=`700 ${lh*.78}px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText('特急',lx+lw/2,ly+lh*.54)
        c.textBaseline='alphabetic'}
      if(cab){
        // the cab: the crew door behind the nose, the red sweep over the shoulder toward the front
        const cd=len/2-1.45,x0=ux(cd-.28),x1=ux(cd+.28)
        c.strokeStyle='rgba(20,20,20,.75)';c.lineWidth=2.4*sc;c.strokeRect(x0,vy(3.0),x1-x0,vy(1.1)-vy(3.0))
        c.fillStyle='#b5141e';c.beginPath()
        c.moveTo(ux(len/2-7.5),vy(3.03));c.bezierCurveTo(ux(len/2-4.5),vy(3.03),ux(len/2-2.0),vy(3.2),ux(len/2),vy(3.4))
        c.lineTo(ux(len/2),vy(2.96));c.bezierCurveTo(ux(len/2-2.5),vy(2.96),ux(len/2-5),vy(2.96),ux(len/2-7.5),vy(2.96));c.fill()
      }
    }else{
    // windows between the doors (two panes a bay, a pillar between), small ones at the ends
    const ends=[-len/2+(maru?1.75:.7),len/2-(cab?(maru?2.35:2.6):(maru?1.75:.7))]
    const edges=[ends[0],...doors.flatMap(d=>[d-dw-.32,d+dw+.32]),ends[1]]
    for(let i=0;i<edges.length;i+=2){
      const a=edges[i]+.2,b=edges[i+1]-.2;if(b-a<.45)continue
      const n=Math.max(1,Math.round((b-a)/1.75))
      for(let k=0;k<n;k++){const pa=a+(b-a)*k/n+(k?.07:0),pb=a+(b-a)*(k+1)/n-(k<n-1?.07:0);pane(c,ux(pa),vy(wy0),ux(pb),vy(wy1),(maru?9:5)*sc,sc,seat)}
    }
    // doors: two leaves with the seam, tall narrow windows, the rubber edges
    for(const d of doors){
      const x0=ux(d-dw),x1=ux(d+dw),top=vy(maru?3.0:3.08),bot=vy(opens(kind)?FLOOR_Y:1.0)
      // under the opening: the aluminium sill (the leaves are separate models, door leaves)
      if(opens(kind)){c.fillStyle='#8f9395';c.fillRect(x0,bot,x1-x0,vy(1.0)-bot);c.fillStyle='rgba(20,20,20,.6)';c.fillRect(x0,bot,x1-x0,2*sc)}
      c.fillStyle=maru?'#c4241d':'#bcc0c3';c.fillRect(x0,top,x1-x0,bot-top)
      if(!maru){const g=c.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'rgba(255,255,255,.08)');g.addColorStop(.5,'rgba(0,0,0,.06)');g.addColorStop(1,'rgba(255,255,255,.08)');c.fillStyle=g;c.fillRect(x0,top,x1-x0,bot-top)}
      c.strokeStyle='rgba(20,20,20,.8)';c.lineWidth=2.4*sc;c.strokeRect(x0,top,x1-x0,bot-top)
      c.lineWidth=2*sc;c.beginPath();c.moveTo((x0+x1)/2,top);c.lineTo((x0+x1)/2,bot);c.stroke()
      for(const s of [-1,1])pane(c,ux(d+s*dw*.5-.15),vy(maru?2.92:2.88),ux(d+s*dw*.5+.15),vy(maru?1.6:1.7),5*sc,sc,seat)
    }
    }
    if(kind==='nex'){}
    else if(maru){
      // the white line under the roof with its fine sine wave
      const ya=vy(3.115),yb=vy(3.025)
      c.fillStyle='#f4f2ec';c.fillRect(0,ya,W,yb-ya)
      c.strokeStyle='#c9261e';c.lineWidth=1.5*sc;c.beginPath()
      for(let x=0;x<=W;x+=2){const y=(ya+yb)/2+Math.sin(x/W*len/.5*Math.PI*2)*(yb-ya)*.26;x?c.lineTo(x,y):c.moveTo(x,y)}
      c.stroke()
      // the small round windows at the car ends (not at the cab)
      for(const z of [-len/2+.95,...(cab?[]:[len/2-.95])]){const cx=ux(z),cy=vy(2.42),rr=(vy(2.18)-vy(2.66))/2
        c.fillStyle='#e8e6e0';c.beginPath();c.arc(cx,cy,rr+7*sc,0,7);c.fill()
        c.fillStyle='#0f1214';c.beginPath();c.arc(cx,cy,rr+3*sc,0,7);c.fill()
        const g=c.createLinearGradient(cx-rr,cy-rr,cx+rr,cy+rr);g.addColorStop(0,'#5c6a70');g.addColorStop(.5,'#283236');g.addColorStop(1,'#1a2023')
        c.fillStyle=g;c.beginPath();c.arc(cx,cy,rr,0,7);c.fill()}
      if(cab){
        // the cab's big black window surround wraps round onto the side
        const z0=len/2-1.15
        c.fillStyle='#0e1012';c.beginPath();c.roundRect(ux(z0),vy(3.28),W-ux(z0)+60*sc,vy(1.34)-vy(3.28),[80*sc,0,0,80*sc]);c.fill()
        const g=c.createLinearGradient(0,vy(3.0),0,vy(2.0));g.addColorStop(0,'#55636b');g.addColorStop(.5,'#232d33');g.addColorStop(1,'#151b1f')
        c.fillStyle=g;c.beginPath();c.roundRect(ux(z0+.28),vy(2.98),W-ux(z0+.28)+40*sc,vy(2.02)-vy(2.98),[50*sc,0,0,50*sc]);c.fill()
        // the crew door with its window and grab rail
        const cd=len/2-1.5,x0=ux(cd-.27),x1=ux(cd+.27)
        c.strokeStyle='rgba(20,20,20,.8)';c.lineWidth=2.4*sc;c.beginPath();c.roundRect(x0,vy(3.0),x1-x0,vy(1.05)-vy(3.0),8*sc);c.stroke()
        pane(c,ux(cd-.19),vy(2.88),ux(cd+.19),vy(2.1),8*sc,sc,seat)
        c.fillStyle='#cfd1d2';c.fillRect(x1+6*sc,vy(2.2),4*sc,vy(1.4)-vy(2.2))
        // the broad white swoosh behind the cab: from the roof line down to the skirt, leaning back
        c.fillStyle='#f4f2ec';c.beginPath()
        c.moveTo(ux(len/2-3.15),vy(3.11));c.lineTo(ux(len/2-2.8),vy(3.11))
        c.bezierCurveTo(ux(len/2-2.6),vy(2.4),ux(len/2-2.1),vy(1.6),ux(len/2-1.95),vy(.98))
        c.lineTo(ux(len/2-2.75),vy(.98))
        c.bezierCurveTo(ux(len/2-2.85),vy(1.6),ux(len/2-3.05),vy(2.4),ux(len/2-3.15),vy(3.11))
        c.fill()
        c.strokeStyle='#f4f2ec';c.lineWidth=5*sc;c.beginPath();c.moveTo(ux(len/2-3.4),vy(3.07));c.bezierCurveTo(ux(len/2-3.32),vy(2.4),ux(len/2-3.1),vy(1.6),ux(len/2-3.0),vy(.98));c.stroke()
      }
    }else{
      const band=BAND[kind as 'rapid'|'local']
      if(kind==='rapid'){
        // E235-1000: a navy band under the windows with a cream stripe below it, a navy line over the doors
        c.fillStyle=band;c.fillRect(0,vy(1.88),W,vy(1.7)-vy(1.88))
        c.fillStyle=CREAM;c.fillRect(0,vy(1.7),W,vy(1.62)-vy(1.7))
        c.fillStyle='rgba(255,255,255,.16)';c.fillRect(0,vy(1.88),W,2*sc)
        c.fillStyle=band;c.fillRect(0,vy(3.1),W,vy(3.02)-vy(3.1))
        c.fillStyle=CREAM;c.fillRect(0,vy(3.02),W,vy(2.99)-vy(3.02))
      }else{
        c.fillStyle=band;c.fillRect(0,vy(1.86),W,vy(1.64)-vy(1.86))      // under the windows
        c.fillStyle='rgba(255,255,255,.18)';c.fillRect(0,vy(1.86),W,2*sc)
        c.fillStyle=band;c.fillRect(0,vy(3.08),W,vy(2.99)-vy(3.08))
      }
      // the destination display by the door (dark, a few amber marks)
      c.fillStyle='#141617';c.fillRect(ux(doors[1]+1.2),vy(3.04),70*sc,vy(2.9)-vy(3.04))
      c.fillStyle='rgba(255,170,60,.85)';c.fillRect(ux(doors[1]+1.2)+8*sc,vy(3.0),50*sc,4*sc)
      if(cab){
        // the cab end: the black glazed corner and the crew door
        const z0=len/2-.75
        c.fillStyle='#0e1012';c.fillRect(ux(z0),vy(3.12),W,vy(1.95)-vy(3.12))
        const cd=len/2-1.6,x0=ux(cd-.3),x1=ux(cd+.3)
        c.strokeStyle='rgba(20,20,20,.75)';c.lineWidth=2.4*sc;c.strokeRect(x0,vy(3.05),x1-x0,vy(1.05)-vy(3.05))
        pane(c,ux(cd-.22),vy(2.86),ux(cd+.22),vy(2.1),5*sc,sc,seat)
      }
    }
    // the floor line, brake dust low down, faint streaks
    c.fillStyle='rgba(25,25,25,.45)';c.fillRect(0,vy(1.02),W,3*sc)
    const d=c.createLinearGradient(0,vy(1.45),0,vy(.98));d.addColorStop(0,'rgba(70,58,48,0)');d.addColorStop(1,'rgba(70,58,48,.32)');c.fillStyle=d;c.fillRect(0,vy(1.45),W,vy(.98)-vy(1.45))
    paintPatina(c,W,H,{streaks:kind==='nex'?.12:.35,stains:kind==='nex'?.08:.25,rust:kind==='nex'?0:.05,seed:71+kind.length})
  },{rough:maru?.3:kind==='nex'?.22:.2,metal:maru?.08:kind==='nex'?.05:.5,clean:true})
  m.map!.userData.maxTex=4096;m.map!.anisotropy=8
  return m
}

// the cab faces (u across, v up from the floor)
function frontMat(kind:Kind){
  return canvasMat(1024,1024,(c,w,h)=>{
    const sc=w/512,hw=HW[fam(kind)]
    const X=(x:number)=>(x/(2*hw)+.5)*w,Y=(y:number)=>h-(y-.95)/2.75*h
    if(kind==='nex'){
      // the long nose, unrolled: u runs round the nose from the left side (0) over the tip (.5)
      // to the right side (1), so the side's black window band runs straight on round it
      const U=(u:number)=>u*w
      const g0=c.createLinearGradient(0,Y(3.6),0,Y(1));g0.addColorStop(0,'#eef1f3');g0.addColorStop(.5,'#f4f5f3');g0.addColorStop(1,'#dcdedc')
      c.fillStyle=g0;c.fillRect(0,0,w,h)
      c.fillStyle='#9ea2a4';c.fillRect(0,0,w,Y(3.22))
      // red over the top of the nose, sweeping back into the thin red line along the side
      c.fillStyle='#b5141e';c.beginPath();c.moveTo(0,Y(3.03));c.bezierCurveTo(U(.22),Y(3.03),U(.3),Y(3.5),U(.5),Y(3.62))
      c.bezierCurveTo(U(.7),Y(3.5),U(.78),Y(3.03),w,Y(3.03));c.lineTo(w,Y(2.96));c.bezierCurveTo(U(.76),Y(2.96),U(.64),Y(3.1),U(.5),Y(3.12))
      c.bezierCurveTo(U(.36),Y(3.1),U(.24),Y(2.96),0,Y(2.96));c.fill()
      // the black band round the nose, rising into the windscreen's surround
      c.fillStyle='#0c0e10';c.beginPath();c.moveTo(0,Y(2.92));c.bezierCurveTo(U(.25),Y(2.92),U(.32),Y(3.06),U(.5),Y(3.07))
      c.bezierCurveTo(U(.68),Y(3.06),U(.75),Y(2.92),w,Y(2.92));c.lineTo(w,Y(1.88));c.bezierCurveTo(U(.75),Y(1.88),U(.66),Y(2.12),U(.5),Y(2.16))
      c.bezierCurveTo(U(.34),Y(2.12),U(.25),Y(1.88),0,Y(1.88));c.fill()
      // the windscreen in it
      const gw=c.createLinearGradient(0,Y(3.0),0,Y(2.25));gw.addColorStop(0,'#62727c');gw.addColorStop(.4,'#2a3741');gw.addColorStop(1,'#151b20')
      c.fillStyle=gw;c.beginPath();c.roundRect(U(.37),Y(2.99),U(.26),Y(2.28)-Y(2.99),[40*sc,40*sc,24*sc,24*sc]);c.fill()
      c.fillStyle='rgba(230,238,245,.16)';c.beginPath();c.ellipse(U(.45),Y(2.85),70*sc,18*sc,-.1,0,7);c.fill()
      // the lamps low on the bonnet: a slim head lamp and tail lamp each side of the coupler cover
      for(const sg of [-1,1]){
        c.fillStyle='#1a1c1e';c.beginPath();c.roundRect(U(.5+sg*.17)-36*sc,Y(1.66)-9*sc,72*sc,18*sc,8*sc);c.fill()
        c.fillStyle='#fffbe8';c.beginPath();c.roundRect(U(.5+sg*.15)-18*sc,Y(1.66)-5*sc,36*sc,10*sc,4*sc);c.fill()
        c.fillStyle='#6a1512';c.beginPath();c.roundRect(U(.5+sg*.205)-9*sc,Y(1.66)-4*sc,18*sc,8*sc,3*sc);c.fill()
      }
      c.fillStyle='rgba(0,0,0,.25)';c.fillRect(U(.47),Y(1.42),U(.06),2*sc)            // the coupler cover's seam
      c.fillStyle='#8a8f93';c.fillRect(0,Y(1.2),w,Y(1.14)-Y(1.2))
      const d=c.createLinearGradient(0,Y(1.4),0,Y(.95));d.addColorStop(0,'rgba(60,50,40,0)');d.addColorStop(1,'rgba(50,42,35,.3)');c.fillStyle=d;c.fillRect(0,Y(1.4),w,Y(.95)-Y(1.4))
    }else if(kind==='maru'){
      const g0=c.createLinearGradient(0,Y(3.5),0,Y(1));g0.addColorStop(0,'#d42c23');g0.addColorStop(1,'#b3211b')
      c.fillStyle=g0;c.fillRect(0,0,w,h)
      c.fillStyle='#5a5754';c.fillRect(0,0,w,Y(3.5))
      // the big black rounded surround over the whole face, the windscreen in it
      c.fillStyle='#0e1012';c.beginPath();c.roundRect(X(-1.36),Y(3.4),X(1.36)-X(-1.36),Y(1.3)-Y(3.4),[170*sc,170*sc,110*sc,110*sc]);c.fill()
      const g=c.createLinearGradient(0,Y(3.0),0,Y(2.0));g.addColorStop(0,'#62717a');g.addColorStop(.35,'#2c3840');g.addColorStop(1,'#141a1e')
      c.fillStyle=g;c.beginPath();c.roundRect(X(-1.14),Y(3.0),X(1.14)-X(-1.14),Y(2.02)-Y(3.0),[110*sc,110*sc,40*sc,40*sc]);c.fill()
      c.fillStyle='rgba(0,0,0,.6)';c.fillRect(X(-.42),Y(3.0),5*sc,Y(2.02)-Y(3.0))           // the front door's edge
      c.fillStyle='rgba(230,238,245,.18)';c.beginPath();c.ellipse(X(-.4),Y(2.8),110*sc,34*sc,-.15,0,7);c.fill()
      // the destination and run-number displays across the top
      c.fillStyle='#050607';c.fillRect(X(-.75),Y(3.24),X(.75)-X(-.75),Y(3.05)-Y(3.24))
      c.fillStyle='#ffb43a';c.font=`700 ${20*sc}px ${FONT}`;c.textAlign='center';c.fillText('池袋',X(.25),Y(3.09))
      c.fillStyle='#ff8a2a';c.font=`700 ${14*sc}px ${FONT}`;c.fillText('A',X(-.55),Y(3.09))
      // head lamps (two LEDs) and tail lamps in the lower corners of the surround
      for(const s of [-1,1]){
        c.fillStyle='#24272a';c.beginPath();c.roundRect(X(s*.98)-34*sc,Y(1.58)-13*sc,68*sc,26*sc,12*sc);c.fill()
        for(const k of [-1,1]){c.fillStyle='#fffbe8';c.beginPath();c.arc(X(s*.98)+k*12*sc,Y(1.58),7.5*sc,0,7);c.fill()}
        c.fillStyle='#5a1210';c.beginPath();c.arc(X(s*.72),Y(1.58),6*sc,0,7);c.fill()
      }
      c.fillStyle='#e9e7e2';c.fillRect(X(-.18),Y(1.25),X(.18)-X(-.18),4*sc)
      const d=c.createLinearGradient(0,Y(1.3),0,Y(.95));d.addColorStop(0,'rgba(60,45,35,0)');d.addColorStop(1,'rgba(40,30,25,.45)');c.fillStyle=d;c.fillRect(0,Y(1.3),w,Y(.95)-Y(1.3))
    }else{
      // white FRP mask below, the black glazed upper face, the band across with the lamps
      c.fillStyle='#cfd2d4';c.fillRect(0,0,w,h)
      c.fillStyle='#8e9295';c.fillRect(0,0,w,Y(3.5))
      c.fillStyle='#101315';c.beginPath();c.roundRect(X(-1.42),Y(3.42),X(1.42)-X(-1.42),Y(1.95)-Y(3.42),30*sc);c.fill()
      const g=c.createLinearGradient(0,Y(3.2),0,Y(2.1));g.addColorStop(0,'#5a6870');g.addColorStop(.45,'#25303a');g.addColorStop(1,'#141a1d')
      c.fillStyle=g;c.fillRect(X(-1.3),Y(3.12),X(1.3)-X(-1.3),Y(2.05)-Y(3.12))
      c.fillStyle='#0a0b0c';c.fillRect(X(-.36),Y(3.12),X(.36)-X(-.36),Y(2.05)-Y(3.12))       // the front door
      c.fillStyle='rgba(60,72,80,.8)';c.fillRect(X(-.3),Y(3.0),X(.3)-X(-.3),Y(2.3)-Y(3.0))
      c.fillStyle='#050607';c.fillRect(X(-.78),Y(3.37),X(.78)-X(-.78),Y(3.17)-Y(3.37))
      c.fillStyle=kind==='rapid'?'#ff9a3a':'#ffd23a';c.font=`700 ${20*sc}px ${FONT}`;c.textAlign='center';c.fillText(kind==='rapid'?'快速':'各駅停車',X(0),Y(3.21))
      c.fillStyle=BAND[kind as 'rapid'|'local'];c.fillRect(0,Y(1.95),w,Y(1.62)-Y(1.95))
      if(kind==='rapid'){c.fillStyle=CREAM;c.fillRect(0,Y(1.66),w,Y(1.58)-Y(1.66))}
      for(const s of [-1,1]){c.fillStyle='#1d1f21';c.beginPath();c.roundRect(X(s*1.02)-34*sc,Y(1.47)-13*sc,68*sc,26*sc,6*sc);c.fill();c.fillStyle='#fff6dc';c.fillRect(X(s*1.02)-26*sc,Y(1.47)-7*sc,28*sc,14*sc);c.fillStyle='#6a1512';c.fillRect(X(s*1.02)+8*sc,Y(1.47)-6*sc,16*sc,12*sc)}
      const d=c.createLinearGradient(0,Y(1.4),0,Y(.95));d.addColorStop(0,'rgba(60,50,40,0)');d.addColorStop(1,'rgba(50,42,35,.4)');c.fillStyle=d;c.fillRect(0,Y(1.4),w,Y(.95)-Y(1.4))
    }
    paintPatina(c,w,h,{streaks:kind==='nex'?.1:.3,stains:kind==='nex'?.06:.2,seed:81})
  },{rough:kind==='maru'?.3:kind==='nex'?.22:.32,metal:kind==='maru'?.08:kind==='nex'?.05:.3,clean:true})
}

// ---- the doors that open
// materials of the cars' insides: not lit by the sun (the car shades them; userData.shade, WASM),
// the sky's light through the doors weak (gain); the ceiling's lights lit by day
const inMats=new Map<string,T.MeshStandardMaterial>()
function inMat(name:string,color:number,o:{rough?:number,metal?:number,emissive?:number,glow?:number}={}){
  let m=inMats.get(name)
  if(!m){m=new T.MeshStandardMaterial({color,roughness:o.rough??.75,metalness:o.metal??0})
    if(o.emissive!==undefined){m.emissive=new T.Color(o.emissive);m.emissiveIntensity=o.glow??1}
    m.name='car_'+name;m.userData={shade:true,gain:.25,clean:true,indoor:true};m.envMapIntensity=.35
    inMats.set(name,m)}
  return m
}
// a vestibule behind the doors at z = d (both sides of the car): what shows through the opening
function vestibule(d:number,Pd:[number,number][],box:(mm:T.Material,x:number,y:number,z:number,w:number,h:number,dd:number)=>void,
  add:(mm:T.Material,g:T.BufferGeometry)=>void){
  const floor=inMat('floor',0x6e7174,{rough:.8}),wall=inMat('wall',0xcdcfcc,{rough:.6}),ceil=inMat('ceiling',0xe6e6e2,{rough:.7})
  const lamp=inMat('lamp',0xfffdf6,{rough:.4,emissive:0xfff8ec,glow:1.2}),pole=inMat('pole',0xc8ccce,{rough:.3,metal:.7}),edge=inMat('edge',0xc9a227,{rough:.6})
  const ZV=1.15,XL=1.335,CY=3.26
  box(floor,0,FLOOR_Y-.015,d,2.84,.03,2*ZV)
  // the yellow edge of the floor at each doorway
  for(const s of [-1,1])box(edge,s*1.36,FLOOR_Y+.001,d,.1,.004,2*DW)
  box(ceil,0,CY+.015,d,2*XL,.03,2*ZV)
  for(const x of [-.62,.62])box(lamp,x,CY-.008,d,.14,.016,2*ZV-.1)
  // the seat-end screens and the grab poles by them
  for(const e of [-1,1]){
    box(wall,0,(FLOOR_Y+CY)/2,d+e*ZV,2*XL,CY-FLOOR_Y,.03)
    for(const s of [-1,1]){const c=new T.CylinderGeometry(.018,.018,CY-FLOOR_Y,8);c.translate(s*1.0,(FLOOR_Y+CY)/2,d+e*(ZV-.12));add(pole,c)}
  }
  for(const s of [-1,1]){
    // the lining over the door pockets (the leaves slide in behind it) and over the opening
    for(const e of [-1,1])box(wall,s*(XL-.01),(FLOOR_Y+DOOR_TOP)/2,d+e*(DW+ZV)/2,.02,DOOR_TOP-FLOOR_Y,ZV-DW)
    box(wall,s*(XL-.01),(DOOR_TOP+CY)/2,d,.02,CY-DOOR_TOP,2*ZV)
    box(wall,s*(XL+.0175),DOOR_TOP+.01,d,.035,.02,2*DW)
    // the jambs: from the lining out to the leaves' slot, following the side
    const rows=Pd.filter(p=>p[1]>=FLOOR_Y-1e-6&&p[1]<=DOOR_TOP+1e-6)
    for(const e of [-1,1]){
      const pos:number[]=[]
      for(let j=0;j+1<rows.length;j++){const [xa,ya]=rows[j],[xb,yb]=rows[j+1],z=d+e*DW
        const q=[[s*XL,ya],[s*(xa-.05),ya],[s*(xb-.05),yb],[s*XL,yb]]
        for(const k of [0,1,2,0,2,3])pos.push(q[k][0],q[k][1],z)}
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
      // face the door's middle
      const ax=pos[3]-pos[0],ay=pos[4]-pos[1],bx=pos[6]-pos[0],by=pos[7]-pos[1]
      if(Math.sign(ax*by-ay*bx)!==-e){for(let t=0;t<pos.length;t+=9)for(let k=0;k<3;k++){const q=pos[t+3+k];pos[t+3+k]=pos[t+6+k];pos[t+6+k]=q}g.setAttribute('position',new T.Float32BufferAttribute(pos,3))}
      g.computeVertexNormals();add(wall,g)
    }
  }
}

// One door leaf, on the car's +x side, for a door at z = 0: 'A' covers z -0.65..0 (opens toward
// -z), 'B' z 0..0.65. It follows the side's curve 1.5-4.5 cm inside the skin, painted with the
// side's own canvas (the door as painted there: windows, the seam). placeCars turns it to the
// -x side and slides it.
export function doorLeafModel(kind:Kind,which:'A'|'B'):CarModel{
  const P=withRows(profOf(kind),[FLOOR_Y,DOOR_TOP]),Pd=dense(P),L=profLen(P),len=carLen(kind)
  const ps:number[]=[0];for(let i=1;i<Pd.length;i++)ps.push(ps[i-1]+Math.hypot(Pd[i][0]-Pd[i-1][0],Pd[i][1]-Pd[i-1][1]))
  const xAt=(y:number)=>{for(let i=1;i<Pd.length;i++)if(Pd[i][1]>=y){const t=(y-Pd[i-1][1])/(Pd[i][1]-Pd[i-1][1]);return [Pd[i-1][0]+(Pd[i][0]-Pd[i-1][0])*t,ps[i-1]+(ps[i]-ps[i-1])*t]}return [Pd[Pd.length-1][0],ps[ps.length-1]]}
  const ys=[FLOOR_Y+.005,...Pd.map(p=>p[1]).filter(y=>y>FLOOR_Y+.01&&y<DOOR_TOP+.02),DOOR_TOP+.03]
  const rows=ys.map(y=>{const [x,sv]=xAt(y);return {x,y,v:sv/L}})
  const zr=which==='A'?[-(DW+.03),0]:[0,DW+.03],zRef=doorsOf(kind,false)[1]
  const side=sideMat(kind,false),rubber=mat(0x1a1b1c,{rough:.7})
  const g=new T.Group()
  const sheet=(inset:number,outward:boolean)=>{
    const pos:number[]=[],uv:number[]=[]
    for(let j=0;j+1<rows.length;j++){const a=rows[j],b=rows[j+1]
      const q=[[a,zr[0]],[a,zr[1]],[b,zr[1]],[b,zr[0]]] as [{x:number,y:number,v:number},number][]
      for(const k of [0,1,2,0,2,3]){const [r,z]=q[k];pos.push(r.x-inset,r.y,z);uv.push((zRef+z)/len+.5,r.v)}}
    // facing +x (outward) or -x
    const ax=pos[3]-pos[0],ay=pos[4]-pos[1],az=pos[5]-pos[2],bx=pos[6]-pos[0],by=pos[7]-pos[1],bz=pos[8]-pos[2]
    const nx=ay*bz-az*by
    if((nx>0)!==outward)for(let t=0,u=0;t<pos.length;t+=9,u+=6){for(let k=0;k<3;k++){const q=pos[t+3+k];pos[t+3+k]=pos[t+6+k];pos[t+6+k]=q}for(let k=0;k<2;k++){const q=uv[u+2+k];uv[u+2+k]=uv[u+4+k];uv[u+4+k]=q}}
    const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(pos,3));gg.setAttribute('uv',new T.Float32BufferAttribute(uv,2));gg.computeVertexNormals()
    return gg
  }
  const m1=new T.Mesh(mergeGeometries([sheet(.015,true),sheet(.045,false)],false)!,side)
  // the leading edge (the rubber where the two leaves meet)
  {const ze=which==='A'?zr[1]:zr[0],pos:number[]=[]
    for(let j=0;j+1<rows.length;j++){const a=rows[j],b=rows[j+1],q=[[a.x-.015,a.y],[a.x-.045,a.y],[b.x-.045,b.y],[b.x-.015,b.y]]
      for(const k of [0,1,2,0,2,3])pos.push(q[k][0],q[k][1],ze)}
    const want=which==='A'?1:-1,ax=pos[3]-pos[0],ay=pos[4]-pos[1],bx=pos[6]-pos[0],by=pos[7]-pos[1]
    if(Math.sign(ax*by-ay*bx)!==want)for(let t=0;t<pos.length;t+=9)for(let k=0;k<3;k++){const q=pos[t+3+k];pos[t+3+k]=pos[t+6+k];pos[t+6+k]=q}
    const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(pos,3));gg.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(pos.length/3*2),2));gg.computeVertexNormals()
    g.add(new T.Mesh(gg,rubber))}
  g.add(m1)
  g.traverse(o=>{if(o instanceof T.Mesh){o.castShadow=true;o.receiveShadow=true}})
  return {name:`leaf${which}_${kind}`,kind,cab:false,len,group:g}
}

export function carModel(kind:Kind,cab:boolean):CarModel{
  const P=opens(kind)?withRows(profOf(kind),[FLOOR_Y,DOOR_TOP]):profOf(kind),Pd=dense(P),L=profLen(P),len=carLen(kind),body=len-.5,hz=body/2,maru=kind==='maru'
  const roofY=ROOF_Y[fam(kind)],hw=HW[fam(kind)]
  const g=new T.Group()
  const geo:Map<T.Material,T.BufferGeometry[]>=new Map()
  const add=(mm:T.Material,gg:T.BufferGeometry)=>{if(!gg.attributes.uv)gg.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(gg.attributes.position.count*2),2));let l=geo.get(mm);if(!l){l=[];geo.set(mm,l)}l.push(gg.index?gg.toNonIndexed():gg)}
  const box=(mm:T.Material,x:number,y:number,z:number,w:number,h:number,d:number,rx=0)=>{const b=new T.BoxGeometry(w,h,d);if(rx)b.rotateX(rx);b.translate(x,y,z);add(mm,b)}
  const rbox=(mm:T.Material,x:number,y:number,z:number,w:number,h:number,d:number,r:number)=>{   // a box with rounded vertical edges (plan)
    const s=new T.Shape(),a=w/2-r,b=d/2-r;s.moveTo(-a,-d/2);s.lineTo(a,-d/2);s.absarc(a,-b,r,-Math.PI/2,0,false);s.lineTo(w/2,b);s.absarc(a,b,r,0,Math.PI/2,false);s.lineTo(-a,d/2);s.absarc(-a,b,r,Math.PI/2,Math.PI,false);s.lineTo(-w/2,-b);s.absarc(-a,-b,r,Math.PI,Math.PI*1.5,false)
    const e=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelSize:Math.min(.04,h*.3),bevelThickness:Math.min(.04,h*.3),bevelSegments:2,curveSegments:4});e.rotateX(-Math.PI/2);e.translate(x,y-h/2,z);add(mm,e)}
  const cyl=(mm:T.Material,x:number,y:number,z:number,r:number,l:number,axis:'x'|'y'|'z',n=12)=>{const c=new T.CylinderGeometry(r,r,l,n);if(axis==='x')c.rotateZ(Math.PI/2);else if(axis==='z')c.rotateX(Math.PI/2);c.translate(x,y,z);add(mm,c)}
  // an indexed grid (smooth normals), turned so its normals agree with `out`
  const grid=(ni:number,nj:number,V:(i:number,j:number)=>[number,number,number,number,number],m:T.Material,out:(p:T.Vector3,n:T.Vector3)=>number)=>{
    const pos:number[]=[],uv:number[]=[],idx:number[]=[]
    for(let j=0;j<nj;j++)for(let i=0;i<ni;i++){const v=V(i,j);pos.push(v[0],v[1],v[2]);uv.push(v[3],v[4])}
    for(let j=0;j+1<nj;j++)for(let i=0;i+1<ni;i++){const a=j*ni+i,b=a+1,c=a+ni,d=c+1;idx.push(a,b,d,a,d,c)}
    const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(pos,3));gg.setAttribute('uv',new T.Float32BufferAttribute(uv,2));gg.setIndex(idx);gg.computeVertexNormals()
    // vote over all vertices: flip the winding if most normals point inward
    let vote=0;const N=gg.attributes.normal,Pp=gg.attributes.position,pv=new T.Vector3(),nv=new T.Vector3()
    for(let k=0;k<N.count;k++){pv.fromBufferAttribute(Pp,k);nv.fromBufferAttribute(N,k);vote+=Math.sign(out(pv,nv))}
    if(vote<0){for(let k=0;k<idx.length;k+=3){const q=idx[k+1];idx[k+1]=idx[k+2];idx[k+2]=q}gg.setIndex(idx);gg.computeVertexNormals()}
    add(m,gg)
  }
  const side=sideMat(kind,cab),roofM=mat(maru?0x5a5754:0x8a8e91,{rough:.6,metal:maru?.15:.35})
  const zEnd=(x:number,y:number,e:number)=>e>0&&cab?hz+noseZ(kind,x,y):e*hz
  // the shell: the profile swept from end to end (the cab end's ring follows the nose); the
  // painted side below the gutter, the plain roof above it
  {
    const ps:number[]=[0];for(let i=1;i<Pd.length;i++)ps.push(ps[i-1]+Math.hypot(Pd[i][0]-Pd[i-1][0],Pd[i][1]-Pd[i-1][1]))
    const jr=Pd.findIndex(p=>p[1]>=roofY-.01)
    const nz=4
    for(const sg of [1,-1])for(const [j0,j1,m] of [[0,jr,side],[jr,Pd.length-1,roofM]] as [number,number,T.Material][]){
      if(m===side&&opens(kind)){
        // the side with the door openings: between the doors the whole height, at a door only
        // under the floor (the sill) and over the opening's top
        const jF=Pd.findIndex(p=>Math.abs(p[1]-FLOOR_Y)<1e-6),jT=Pd.findIndex(p=>Math.abs(p[1]-DOOR_TOP)<1e-6)
        const zs=[-hz,...doorsOf(kind,cab).flatMap(d=>[d-DW,d+DW]),hz]
        for(let q=0;q+1<zs.length;q++){
          const za=zs[q],zb=zs[q+1],door=q%2===1
          for(const [r0,r1] of (door?[[j0,jF],[jT,j1]]:[[j0,j1]]) as [number,number][])
            grid(2,r1-r0+1,(i,j)=>{const p=Pd[r0+j],z=i===0?(q===0?zEnd(p[0],p[1],-1):za):(q+1===zs.length-1?zEnd(p[0],p[1],1):zb)
              return [sg*p[0],p[1],z,Math.min(1,z/len+.5),ps[r0+j]/L]},m,(p,n)=>n.x*p.x+n.y*(p.y-2.0))
        }
        continue
      }
      grid(nz+1,j1-j0+1,(i,j)=>{const p=Pd[j0+j],f=i/nz,z=f<=0?zEnd(p[0],p[1],-1):f>=1?zEnd(p[0],p[1],1):-hz+body*f
        return [sg*p[0],p[1],z,Math.min(1,z/len+.5),ps[j0+j]/L]},m,(p,n)=>n.x*p.x+n.y*(p.y-2.0))
    }
    // behind each door: the vestibule (floor, ceiling with its lights, the seat-end screens, the
    // lining round the door pockets), seen when the doors are open
    if(opens(kind))for(const d of doorsOf(kind,cab))vestibule(d,Pd,box,add)
  }
  // the ends: the cab face as a curved surface (rows along the profile, columns across), or a
  // plain end with the bellows
  const endM=mat(maru?0xb8231d:0xb4b8bb,{rough:.45,metal:maru?.1:.5})
  const front=frontMat(kind)
  for(const e of [-1,1]){
    const isCab=cab&&e>0
    if(isCab&&kind==='nex'){
      // the long nose: rows along the profile, columns round it, u by the arc length round each
      // row (so the front canvas is the nose unrolled); x spaced by the sine so the round
      // corners get more columns
      const M=36,rows:[number,number,number][][]=[]
      for(const [px,py] of Pd){const row:[number,number,number][]=[];for(let i=0;i<=M;i++){const x=-px*Math.cos(Math.PI*i/M);row.push([x,py,zEnd(x,py,1)])}rows.push(row)}
      const us=rows.map(row=>{const c=[0];for(let i=1;i<row.length;i++)c.push(c[i-1]+Math.hypot(row[i][0]-row[i-1][0],row[i][2]-row[i-1][2]));return c.map(v=>v/c[c.length-1])})
      grid(M+1,Pd.length,(i,j)=>{const p=rows[j][i];return [p[0],p[1],p[2],us[j][i],(p[1]-.95)/2.75]},front,(p,n)=>n.z*.3+n.x*Math.sign(p.x)*.7+n.y*.2)
      // the skirt under the nose, following it; no coupler showing
      const skirt=mat(0x55595c,{rough:.55,metal:.3})
      grid(M+1,2,(i,j)=>{const x=-Pd[0][0]*.94*Math.cos(Math.PI*i/M),y=j?1.0:.42;return [x,y,hz+Math.max(.05,noseZ(kind,x,1.0)-.08-(1-j)*.25),0,0]},skirt,(p,n)=>n.z+n.x*Math.sign(p.x))
    }else if(isCab){
      const M=22
      grid(M+1,Pd.length,(i,j)=>{const [px,py]=Pd[j],x=px*(-1+2*i/M);return [x,py,zEnd(x,py,1),x/(2*hw)+.5,(py-.95)/2.75]},front,(p,n)=>n.z)
      // under the face: close it down to the floor
      const skirt=mat(0x2a2c2e,{rough:.6,metal:.4})
      if(maru){
        // the skirt (obstacle deflector) following the nose, the coupler in its cut-out
        grid(M+1,2,(i,j)=>{const x=Pd[0][0]*.92*(-1+2*i/M),y=j?1.0:.42;return [x,y,zEnd(x,1.0,1)-.06-(1-j)*.05,0,0]},skirt,(p,n)=>n.z)
        box(mat(0x3a3836,{rough:.5,metal:.6}),0,.78,hz+.55,.28,.2,.5)
      }else{
        box(skirt,0,.6,hz+.12,2.4,.5,.1,.3)
        box(mat(0x3a3836,{rough:.5,metal:.6}),0,.82,hz+.35,.3,.22,.55)
      }
      for(const s of [-1,1])box(mat(0x111111),s*.55,2.12,zEnd(s*.55,2.12,1)+.02,.03,.5,.02)
    }else{
      const ring:[number,number][]=[...P.map(([x,y])=>[-x,y] as [number,number]),...[...P].reverse().map(([x,y])=>[x,y] as [number,number])]
      ring.push(ring[0])
      const pos:number[]=[],uv:number[]=[],cx=0,cy=2.2
      for(let i=0;i+1<ring.length;i++){
        const A=ring[i],B=ring[i+1],quad=[A,B,[cx,cy]],ord=e>0?[0,1,2]:[0,2,1]
        for(const o of ord){const p=quad[o];pos.push(p[0],p[1],e*hz);uv.push(0,0)}
      }
      for(let t=0;t<pos.length;t+=9){const ax=pos[t+3]-pos[t],ay=pos[t+4]-pos[t+1],bx=pos[t+6]-pos[t],by=pos[t+7]-pos[t+1];if((ax*by-ay*bx)*e<0){for(let k=0;k<3;k++){const q=pos[t+3+k];pos[t+3+k]=pos[t+6+k];pos[t+6+k]=q}}}
      const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(pos,3));gg.setAttribute('uv',new T.Float32BufferAttribute(uv,2));gg.computeVertexNormals()
      add(endM,gg)
      // the gangway: bellows narrower than the body, so the gap between cars shows
      box(mat(0x1c1d1e,{rough:.9}),0,2.0,e*(hz+.12),1.05,2.05,.24)
      for(let k=0;k<4;k++)box(mat(0x2c2d2e,{rough:.8}),0,2.0,e*(hz+.03+k*.055),1.09,2.09,.015)
    }
  }
  // roof kit. Marunouchi: low grey AC shrouds, no pantograph (third rail). JR: AC units, the
  // single-arm pantograph on intermediate cars
  {
    const top=P[P.length-1][1]
    if(maru){
      const ac=mat(0x7d8081,{rough:.6,metal:.2}),louv=mat(0x6a6e71,{rough:.6,metal:.3})
      for(const z of [-4.4,4.4]){rbox(ac,0,top+.08,z,1.9,.16,3.3,.35);for(let k=-5;k<=5;k++)box(louv,0,top+.165,z+k*.26,1.4,.01,.07)}
    }else{
      const ac=mat(0xb9bdc0,{rough:.45,metal:.55}),grill=mat(0x4a4e51,{rough:.6,metal:.4})
      for(const z of [-4.6,4.6]){rbox(ac,0,top+.14,z,1.9,.28,2.6,.2);for(const s of [-1,1])cyl(grill,s*.45,top+.29,z,.32,.03,'y',16)}
    }
    for(const s of [-1,1])box(mat(0x6e7275,{rough:.5,metal:.6}),s*(P[5][0]-.02),roofY,0,.05,.05,body)
    if(!maru&&!cab&&kind!=='nex'){
      const pm=mat(0x3c3f41,{rough:.5,metal:.6}),ins=mat(0xd6d2c8,{rough:.4})
      const z0=1.2
      for(const s of [-1,1])cyl(ins,s*.5,top+.12,z0,.08,.22,'y',8)
      box(pm,0,top+.26,z0,1.2,.06,.6)
      const arm=(x0:number,y0:number,z1:number,x1:number,y1:number,z2:number,r:number)=>{const a=new T.Vector3(x0,y0,z1),b=new T.Vector3(x1,y1,z2),l=a.distanceTo(b);const c=new T.CylinderGeometry(r,r,l,6);c.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),b.clone().sub(a).normalize()));c.translate((x0+x1)/2,(y0+y1)/2,(z1+z2)/2);add(pm,c)}
      const yH=4.95
      arm(0,top+.3,z0-.3,0,top+.85,z0+.9,.05);arm(0,top+.85,z0+.9,0,yH-.05,z0-.2,.035)
      box(pm,0,yH,z0-.2,1.8,.05,.1);box(pm,0,yH-.06,z0-.2,1.4,.04,.3)
    }
  }
  // underfloor: control boxes in dark grey along both sides, the dark space under the body
  {
    const black=mat(0x17181a,{rough:.85}),grey=mat(0x4c4f51,{rough:.6,metal:.4}),dark=mat(0x2a2b2c,{rough:.7,metal:.3})
    box(black,0,.94,0,2.5,.1,body-6.4)
    const rr=random(kind.length*3+(cab?1:0))
    for(let z=-hz+4.6;z<hz-4.6;){const d=.8+rr()*1.8,x=(rr()<.5?-1:1)*(.55+rr()*.35);box(rr()<.5?grey:dark,x,.68,z+d/2,.7+rr()*.4,.45+rr()*.15,d);z+=d+.2+rr()*.6}
    if(maru)box(mat(0x3c3e40,{rough:.6,metal:.3}),0,.9,0,P[0][0]*2-.04,.16,body-5.6)
    if(kind==='nex')for(const sg of [-1,1])box(mat(0x5d6164,{rough:.6,metal:.3}),sg*(P[0][0]-.06),.72,0,.04,.5,body-6.2)   // the side skirts between the bogies   // the low dark skirt between the bogies
  }
  // bogies: side frames, axle boxes with springs, wheels with a bright tread, the bolster;
  // collector shoes on the Marunouchi's (third rail)
  {
    const iron=mat(0x2d2b29,{rough:.6,metal:.5}),wheel=mat(0x3a3430,{rough:.4,metal:.7}),tread=mat(0x9a9896,{rough:.25,metal:.9}),spring=mat(0x4a4744,{rough:.5,metal:.5})
    const gw=maru?.7175:.5335
    for(const bz of [-hz+2.6,hz-2.6]){
      for(const s of [-1,1]){
        box(iron,s*(gw+.3),.62,bz,.14,.22,2.5)
        for(const w of [-1.05,1.05]){box(iron,s*(gw+.3),.46,bz+w,.2,.24,.36);cyl(spring,s*(gw+.3),.66,bz+w,.09,.22,'y',8)
          cyl(wheel,s*(gw+.02),.43,bz+w,.43,.1,'x',18);cyl(tread,s*gw,.43,bz+w,.43,.04,'x',18)}
        if(maru){box(iron,s*1.25,.45,bz,.5,.08,.35);box(mat(0x5a5650,{rough:.5,metal:.6}),s*1.45,.22,bz,.3,.05,.4)}
      }
      for(const w of [-1.05,1.05])cyl(iron,0,.43,bz+w,.08,2*gw,'x',8)
      box(iron,0,.78,bz,2.0,.16,.5)
    }
  }
  for(const [mm,list] of geo){const mg=mergeGeometries(list.map(x=>{const y=x.clone();for(const k of Object.keys(y.attributes))if(k!=='position'&&k!=='normal'&&k!=='uv')y.deleteAttribute(k);return y}),false);if(mg)g.add(new T.Mesh(mg,mm))}
  g.traverse(o=>{if(o instanceof T.Mesh){o.castShadow=true;o.receiveShadow=true}})
  return {name:kind+(cab?'_cab':''),kind,cab,len,group:g}
}

export type Run={kind:Kind,path:Path,y:(s:number)=>number,cars:number,len:number,gap:number,
  // two units coupled nose to nose (the N'EX's 6 + 6): cars from `split` on are `splitGap` m further back
  split?:number,splitGap?:number,
  visible?:(s:number)=>boolean,   // cars deep in a tunnel are not drawn
  head:(t:number)=>number|null,   // arc length of the front at time t, or null (not in view)
  // a train that stops at the platform: when it comes to rest, for how long, on which track (0-3);
  // side: the platform's side of the car (+1 = the model's +x) when it runs forward
  stop?:{tArr:number,dwell:number,track:number,side:number}}

// The doors at a stop (timetable time, s, from the moment the train comes to rest): about 1.5 s
// later the train's doors and the platform doors open together (2.5 s); they stand open through
// most of the stop; the train's doors close 8 s before it leaves and the platform doors half a
// second after them (each 2.5 s, shut 5.5 / 5 s before it leaves). The N'EX-like train does not stop.
export const DOOR={delay:1.5,move:2.5,trainClose:8,platformClose:7.5}
const ease=(x:number)=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
// how far open (0..1) at u s after the train came to rest, for a stop of `dwell` s
export function doorOpen(u:number,dwell:number,close:number){
  if(u<0||u>dwell)return 0
  return Math.min(ease((u-DOOR.delay)/DOOR.move),1-ease((u-(dwell-close))/DOOR.move))
}

// Accelerate/brake profile: position along a run that stops at sStop for `dwell` seconds.
function stopping(sIn:number,sStop:number,sOut:number,v:number,a:number,tArr:number,dwell:number,vm=22){
  // tArr: time the train comes to rest at sStop
  const dBrake=v*v/(2*a),tBrake=v/a
  return (t:number)=>{
    const u=t-tArr
    if(u< -tBrake){const s=sStop-dBrake+(u+tBrake)*v;return s<sIn?null:s}
    if(u<0){const q=u+tBrake;return sStop-dBrake+v*q-.5*a*q*q}
    if(u<dwell)return sStop
    // pull away, accelerating to vm
    const q=u-dwell,tq=vm/a
    const s=q<tq?sStop+.5*a*q*q:sStop+.5*a*tq*tq+vm*(q-tq)
    return s>sOut?null:s
  }
}

// Both directions on both lines, each on its own track (left-hand running): track 1 local westbound,
// 2 local eastbound, 3 rapid westbound (to Tokyo), 4 rapid eastbound (to Chiba). Every train stops
// at its platform; t = 0 is the page's start, with the platforms empty. Each track
// has a train every half period, so the view is seldom empty.
export function timetable(L:Lines):{runs:Run[],period:number}{
  const period=240
  const y=(P:Path)=>(s:number)=>L.railY(P.at(s).x,P.at(s).z)
  // a path running the other way (westbound), and where its stop is (front of the train)
  const west=(P:Path)=>P.reversed()
  const stopFront=(P:Path,cars:number,pCenter:number,dir:1|-1,bias=0)=>{
    // pCenter: arc length of the platform's middle on the eastbound path P; the train's middle
    // stops there (+bias metres toward its front)
    const sMid=dir>0?pCenter:P.len-pCenter
    return sMid+cars*20.5/2+bias
  }
  const runs:Run[]=[]
  const TR=L.tracks
  const add=(kind:'local'|'rapid',k:number,dir:1|-1,cars:number,tArr:number,dwell:number,bias=0)=>{
    const P=TR[k],pc=L.mids[k]
    const path=dir>0?P:west(P),sStop=stopFront(P,cars,pc,dir,bias)
    // the rapids come in at 90 km/h and pull away to 90 km/h, the locals at 58 / 80 km/h (the
    // braking is the same, so the trains stand where they did at the start)
    const v=kind==='rapid'?25:16,vm=kind==='rapid'?25:22
    // the platform's side of the car: the island's middle against the track, at the stop
    const pa=path.at(sStop-cars*10),pd=path.dir(sStop-cars*10,4),tc=toTrack(pa.x,pa.z),mate=k^1
    const toIsland=Math.sign((L.vAt(k,tc.u)+L.vAt(mate,tc.u))/2-L.vAt(k,tc.u))
    const side=Math.sign((pd.dz*NV.x-pd.dx*NV.z)*toIsland)      // the model's +x is (dz, -dx) in the world
    runs.push({kind,path,y:y(path),cars,len:20,gap:.5,head:stopping(80,sStop,path.len-40,v,.9,tArr,dwell,vm),stop:{tArr,dwell,track:k,side}})
  }
  // t = 0 (the page's start) is the photo's moment: no train at either platform, so the local
  // platform's canopy shows across track 3 and the sun falls across track 4's side. Then a local
  // comes in at track 2 (stops at 25 s), a rapid at track 3 (32 s), a local at track 1 (55 s)
  // and a rapid at track 4 (62 s, after the N'EX-like pass at 18 s)
  add('rapid',2,-1,15,36,36)
  add('local',1,1,10,30,30)
  add('rapid',3,1,15,62,24)
  add('local',0,-1,10,55,30)
  // the followers, half a period later (the rapids as 11 cars, stopping toward the Chiba end: on
  // track 4 the front stays where the 15 cars' front stops; on track 3 the front moves up 4 cars.
  // Track 4's used to be moved 4 cars on as well, past the platform's end)
  for(const r of [...runs]){const h=r.head,cars=r.kind==='rapid'?11:r.cars
    const shift=r.kind==='rapid'&&r.path!==TR[3]?-(15-11)*20.5/2:0
    runs.push({...r,cars,head:(t:number)=>{const v=h(t-period/2);return v===null?null:v+shift},stop:r.stop&&{...r.stop,tArr:r.stop.tArr+period/2}})}
  // the airport limited express (N'EX-like, 6 + 6 cars) runs through track 4 without stopping,
  // at about 120 km/h, twice a period, each time between two rapids on track 4: just after the
  // page opens (before the rapid at track 4) and again about two minutes later (bake/timetable.mjs checks it)
  for(const t0 of NEX_T){
    const P=TR[3],v=NEX_V,cars=12,splitGap=2*NEX_NOSE,total=cars*20.5+splitGap
    const sMid=L.mids[3]
    runs.push({kind:'nex',path:P,y:y(P),cars,len:20,gap:.5,split:6,splitGap,
      head:(t:number)=>{const s=sMid+v*(t-t0);return s<80||s-total>P.len+50?null:s}})
  }
  return {runs,period,slots:doorSlots(L),opensAt:new Map<Run,number[]>()}
}
export type Timetable=ReturnType<typeof timetable>

// The N'EX-like train: its speed (m/s), when its front passes the rapid platform's middle (s,
// timetable time; the page starts at 0), and its nose length (m, past the end of the body)
export const NEX_V=33.3,NEX_T=[18,132],NEX_NOSE=3.4
// the arc lengths [rear, front] a run's train covers at time t (not wrapped), or null
export function runSpan(r:Run,t:number):[number,number]|null{
  const h=r.head(t);if(h===null)return null
  const nose=r.kind==='nex'?NEX_NOSE:.4
  return [h-r.cars*(r.len+r.gap)-(r.split?r.splitGap!:0)-nose,h+nose]
}

// Every car's transform at time t (wrapped into the timetable's period): model kind/cab,
// and a matrix (column-major 4x4 as three.js). `name` is the model (MODEL_NAMES); the door leaves
// are in the list too: the platform doors' first (always the same number, in the same order),
// then each car followed by its leaves. scenery: a part of the station (the platform doors'
// leaves), drawn as still scenery while it does not move (the WASM renderer's history).
export type CarPlace={kind:Kind,cab:boolean,front:boolean,m:T.Matrix4,name:string,scenery?:boolean}
// The models in the order the WASM renderer gets them (world/build.ts buildModels)
export const MODEL_NAMES=['local','local_cab','rapid','rapid_cab','nex','nex_cab',
  'leafA_local','leafB_local','leafA_rapid','leafB_rapid','pd_panel','pd_smart']
export function buildModels():CarModel[]{
  const out:CarModel[]=[]
  for(const k of ['local','rapid','nex'] as const)for(const cab of [false,true])out.push(carModel(k,cab))
  for(const k of ['local','rapid'] as const)for(const w of ['A','B'] as const)out.push(doorLeafModel(k,w))
  for(const pm of platformLeafModels())out.push({name:pm.name,kind:'rapid',cab:false,len:1.4,group:pm.group})
  if(out.map(m=>m.name).join()!==MODEL_NAMES.join())throw Error('model order')
  return out
}

// the platform-door openings a stopping run's train stands at: its doors' u when it is at rest,
// against the openings on its track (within 0.6 m)
function opensOf(tt:Timetable,r:Run){
  let o=tt.opensAt.get(r);if(o)return o
  o=[]
  const st=r.stop!,us:number[]=[]
  const h=r.head(st.tArr+.5)!
  for(let i=0;i<r.cars;i++){const sf=h-i*(r.len+r.gap)-1.6,sb=sf-r.len+3.2
    const a=r.path.at(sf),b=r.path.at(sb),cx=(a.x+b.x)/2,cz=(a.z+b.z)/2,l=Math.hypot(a.x-b.x,a.z-b.z),fx=(a.x-b.x)/l,fz=(a.z-b.z)/l
    for(const d of doorsOf(r.kind,false))us.push(toTrack(cx+fx*d,cz+fz*d).u)}
  tt.slots.forEach((sl,k)=>{if(sl.track===st.track&&us.some(u=>Math.abs(u-sl.u)<.6))o!.push(k)})
  tt.opensAt.set(r,o)
  return o
}
// the largest distance (m, along the line) between a stopped train's doors and the platform-door
// openings they stand at, per stopping run (bake/timetable.mjs prints it)
export function doorMismatch(tt:Timetable){
  return tt.runs.filter(r=>r.stop).map(r=>{
    const st=r.stop!,h=r.head(st.tArr+.5)!,us:number[]=[]
    for(let i=0;i<r.cars;i++){const sf=h-i*(r.len+r.gap)-1.6,sb=sf-r.len+3.2
      const a=r.path.at(sf),b=r.path.at(sb),cx=(a.x+b.x)/2,cz=(a.z+b.z)/2,l=Math.hypot(a.x-b.x,a.z-b.z),fx=(a.x-b.x)/l,fz=(a.z-b.z)/l
      for(const d of doorsOf(r.kind,false))us.push(toTrack(cx+fx*d,cz+fz*d).u)}
    const sl=tt.slots.filter(q=>q.track===st.track)
    const worst=Math.max(...us.map(u=>Math.min(...sl.map(q=>Math.abs(q.u-u)))))
    return {kind:r.kind,track:st.track+1,cars:r.cars,tArr:st.tArr,dwell:st.dwell,doors:us.length,opens:opensOf(tt,r).length,worst}
  })
}

export function placeCars(tt:Timetable,t:number):CarPlace[]{
  const out:CarPlace[]=[]
  const t0=((t%tt.period)+tt.period)%tt.period
  // the platform doors: how far each opening is open now
  const pdOpen=new Float32Array(tt.slots.length)
  for(const r of tt.runs){if(!r.stop)continue
    for(const q of [t0-tt.period,t0,t0+tt.period]){const u=q-r.stop.tArr;if(u<0||u>r.stop.dwell)continue
      const o=doorOpen(u,r.stop.dwell,DOOR.platformClose);if(o<=0)continue
      for(const k of opensOf(tt,r))pdOpen[k]=Math.max(pdOpen[k],o)}}
  tt.slots.forEach((sl,k)=>{const o=pdOpen[k],a=PD.LEAF_A+o*PD.LEAF_OPEN
    for(const sg of [-1,1])out.push({kind:'rapid',cab:false,front:false,m:sl.at(sg*a),name:'pd_'+sl.leaf,scenery:true})})
  const Ry=new T.Matrix4().makeRotationY(Math.PI)
  for(const r of tt.runs){
    // this period's train and its neighbours (a run straddles the wrap)
    for(const tt0 of [t0-tt.period,t0,t0+tt.period]){
    const h=r.head(tt0)
    if(h===null)continue
    // standing at the platform: how far its doors on the platform's side are open
    const ud=r.stop?tt0-r.stop.tArr:-1,open=r.stop?doorOpen(ud,r.stop.dwell,DOOR.trainClose):0
    for(let i=0;i<r.cars;i++){
      const sf=h-i*(r.len+r.gap)-(r.split&&i>=r.split?r.splitGap!:0)-1.6,sb=sf-r.len+3.2     // bogie centres
      if(sb<-50||sf>r.path.len+50)continue
      if(r.visible&&!r.visible((sf+sb)/2))continue
      const a=r.path.at(sf),b=r.path.at(sb)
      const ya=r.y(sf),yb=r.y(sb)
      const c=new T.Vector3((a.x+b.x)/2,(ya+yb)/2,(a.z+b.z)/2)
      const fwd=new T.Vector3(a.x-b.x,ya-yb,a.z-b.z).normalize()
      const right=new T.Vector3().crossVectors(fwd,new T.Vector3(0,1,0)).normalize()   // car +x
      const up=new T.Vector3().crossVectors(right,fwd)
      // car frame: x across (+x = right of travel? model's +x), y up, z forward
      const mm=new T.Matrix4().makeBasis(right.multiplyScalar(-1),up,fwd).setPosition(c)
      const cabEnd=i===0||i===r.cars-1||(!!r.split&&(i===r.split-1||i===r.split))
      const turn=i===r.cars-1||(!!r.split&&i===r.split-1)      // the rear cabs face backward
      if(turn)mm.multiply(new T.Matrix4().makeRotationY(Math.PI))
      out.push({kind:r.kind,cab:cabEnd,front:i===0,m:mm,name:r.kind+(cabEnd?'_cab':'')})
      if(!opens(r.kind))continue
      // the door leaves: both sides, the platform's side open while it stands there
      const pside=r.stop?(turn?-r.stop.side:r.stop.side):0
      for(const d of doorsOf(r.kind,cabEnd))for(const sx of [1,-1]){
        const o=sx===pside?open:0
        for(const w of ['A','B'] as const){
          const lm=mm.clone().multiply(new T.Matrix4().makeTranslation(0,0,d))
          if(sx<0)lm.multiply(Ry)
          lm.multiply(new T.Matrix4().makeTranslation(0,0,(w==='A'?-1:1)*o*DW))
          out.push({kind:r.kind,cab:false,front:false,m:lm,name:`leaf${w}_${r.kind}`})
        }
      }
    }
    }
  }
  return out
}
