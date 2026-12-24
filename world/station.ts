// Shin-Koiwa Station (新小岩駅): two island platforms on the low viaduct, built from the facts in
// resume.md and the Commons photos (2019-2021):
//   - the local island (tracks 1 / 2, Sobu local, JB25, 10 cars) and the rapid island (tracks 3 /
//     4, Sobu rapid, JO23, 15 cars, gently curved: it follows the OSM tracks);
//   - no footbridge: stairs and an escalator go down to the concourse under the platforms;
//   - rapid platform doors: white waist-high cabinets and leaves with a blue band, 2.8 m openings
//     at the doors of a 15-car train; local platform: frame-type "smart" platform doors (2024);
//   - steel canopies on two rows of pale grey-green columns (red / white bands, orange feet),
//     a raised strip of blue translucent skylight along the ridge, blue lights among the white;
//   - mirrors and emergency-stop signs on the columns, blue benches, a white staff room,
//     hanging departure boards, JR East style station-name boards (white, green band).
// Everything is laid out in a frame that follows the two tracks of each island (world/common.ts).
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Path } from './path'
import type { Lines } from './osm'
import { PLAT, RAIL, DECKY, CONC, EDGE, LOCAL_U, LOCAL_WEST, RAPID_U, STAIR_U, toTrack } from './frame'
import { mat, canvasMat, random, paintPatina, concrete, FONT, floor, stairsZ, block, siding } from '../scene/kit'
import { put, tube, flush, midFrame, fp, lbox, placeIn, type Acc, type Frame } from './common'

type Island={name:'local'|'rapid',A:Path,B:Path,u0:number,u1:number,doors:'smart'|'panel',cars:number,
  color:string,code:string,num:string,prev:[string,string],next:[string,string],tracks:[number,number],
  dest:[string,string],berth:[number,number]}

// ---- materials
const M=()=>({
  // the platform deck: light-to-mid grey concrete paving (the photos), fine grain, a few
  // patches and gum marks; a lighter band worn along the middle where people walk
  asphalt:(()=>{const m=paving('#787772',11);m.userData.weather=.08;return m})(),
  worn:(()=>{const m=paving('#83827d',12);m.userData.weather=.05;return m})(),
  coping:concrete('#bdbab2',false),
  white:mat(0xeeeeea,{rough:.7}),
  // tactile blocks: rows of raised dots on ochre tiles, the joints between 0.3 m tiles
  tactile:canvasMat(128,128,(c,w,h)=>{c.fillStyle='#d4ad2e';c.fillRect(0,0,w,h)
    for(let y=8;y<h;y+=16)for(let x=8;x<w;x+=16){c.fillStyle='rgba(255,238,160,.55)';c.beginPath();c.arc(x,y,4.2,0,7);c.fill();c.fillStyle='rgba(90,70,10,.3)';c.beginPath();c.arc(x+1,y+1.6,3.4,0,3.2);c.fill()}
    c.fillStyle='rgba(70,55,10,.35)';c.fillRect(0,0,w,1.5);c.fillRect(0,0,1.5,h);paintPatina(c,w,h,{stains:.5,gum:.4,seed:8})},{repeat:true,rough:.6}),
  edgeTile:canvasMat(128,128,(c,w,h)=>{c.fillStyle='#a9a8a2';c.fillRect(0,0,w,h);c.fillStyle='rgba(60,60,58,.25)';c.fillRect(0,0,w,1.5);c.fillRect(0,0,1.5,h);paintPatina(c,w,h,{stains:.6,gum:.5,seed:9})},{repeat:true,rough:.7}),
  queue:mat(0x2a72d0,{rough:.5}),
  platFace:concrete('#a39f97',false),
  under:mat(0x2b2a28,{rough:.95}),
  pipe:mat(0x5d6264,{rough:.6,metal:.4}),
  trough:concrete('#8f8c85',false),
  column:canvasMat(64,256,(c,w,h)=>{c.fillStyle='#c4d1cd';c.fillRect(0,0,w,h);paintPatina(c,w,h,{stains:.6,streaks:.5,rust:.15,seed:5})},{repeat:true,rough:.55,metal:.15}),
  // the red / white diagonal band at eye height (as on JR columns)
  stripes:canvasMat(128,128,(c,w,h)=>{c.fillStyle='#f2f0ea';c.fillRect(0,0,w,h);c.fillStyle='#d23a2c';for(let i=-4;i<8;i++){c.beginPath();c.moveTo(i*32,0);c.lineTo(i*32+16,0);c.lineTo(i*32+16+h,h);c.lineTo(i*32+h,h);c.fill()}},{repeat:true,rough:.5}),
  orange:mat(0xe08a24,{rough:.55}),
  // the canopy steel: painted a warm grey-brown (the photo: beige girders, brownish underside)
  steel:mat(0x433b33,{rough:.7,metal:.1}),
  girder:mat(0x564c40,{rough:.7,metal:.05}),
  // the local island's canopy, seen from the rapid platform in the photo: grimy dark grey-brown
  // steel under a dark roof (only the sunlit fascia is light)
  steelL:mat(0x3a3631,{rough:.7,metal:.1}),
  girderL:mat(0x4a443d,{rough:.7,metal:.05}),
  deckUnderL:siding('#2a2622',10,{roof:true}),
  ladderL:mat(0x6c6e6c,{rough:.6,metal:.3}),
  steelLight:mat(0xa9aeaa,{rough:.5,metal:.3}),
  deckUnder:siding('#3a322a',10,{roof:true}),
  roofTop:mat(0xd9dad6,{rough:.5,metal:.3}),
  fascia:mat(0xdcdcd6,{rough:.5,metal:.1}),
  skylight:(()=>{const m=mat(0x40b8e8,{rough:.3,emissive:0x5ccaf4,glow:1.3});m.side=T.DoubleSide;m.userData.clean=true;m.userData.giEmit=.1;m.userData.giAlbedo=.2;return m})(),
  // the platform lights are on by day too (the photos), so not night-only 'lamp' materials
  lamp:(()=>{const m=mat(0xfffdf6,{emissive:0xfff8ec,glow:1.5,rough:.4});m.userData.clean=true;return m})(),
  blueLamp:(()=>{const m=mat(0x9fd4ff,{emissive:0x3d9cff,glow:1.3,rough:.4});m.userData.clean=true;return m})(),
  housing:mat(0xd8dad6,{rough:.5,metal:.2}),
  mirror:mat(0xdfe6ea,{rough:.06,metal:1}),
  black:mat(0x161718,{rough:.6}),
  bench:mat(0x2a63b8,{rough:.45}),
  benchFrame:mat(0x9ea3a3,{rough:.4,metal:.6}),
  room:(()=>{const m=canvasMat(256,256,(c,w,h)=>{c.fillStyle='#f1f0eb';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=64){c.fillStyle='rgba(0,0,0,.08)';c.fillRect(x,0,2,h)}paintPatina(c,w,h,{stains:.4,streaks:.3,seed:66})},{repeat:true,rough:.6});m.userData.weather=.06;return m})(),
  // platform doors
  pdWhite:(()=>{const m=mat(0xf2f3f1,{rough:.4,metal:.02});m.userData.clean=true;m.userData.weather=.04;return m})(),
  pdCap:(()=>{const m=mat(0xf6f6f4,{rough:.35,metal:.05});m.userData.clean=true;return m})(),
  pdGlass:(()=>{const m=mat(0xa8bcc0,{opacity:.28,rough:.05,metal:.4});m.side=T.DoubleSide;m.userData.clean=true;return m})(),
  pdGrey:mat(0xb9bcbc,{rough:.4,metal:.3}),
  pdBlue:mat(0x2457b0,{rough:.4}),
  glass:(()=>{const m=mat(0x2b3438,{rough:.08,metal:.6});m.userData.clean=true;return m})(),
  alu:mat(0xd2d5d4,{rough:.3,metal:.7}),
  concFloor:concrete('#c7c3ba',false),
  tile:canvasMat(256,256,(c,w,h)=>{c.fillStyle='#d8d4ca';c.fillRect(0,0,w,h);for(let i=0;i<=8;i++){c.fillStyle='rgba(80,76,70,.25)';c.fillRect(i*32,0,1.5,h);c.fillRect(0,i*32,w,1.5)}paintPatina(c,w,h,{stains:.4,gum:.3,seed:3})},{repeat:true,rough:.5,indoor:true}),
  ceiling:mat(0xf2f1ec,{rough:.8,indoor:true}),
  glassRail:(()=>{const m=mat(0x9fb8bc,{opacity:.35,rough:.1,metal:.3});m.side=T.DoubleSide;return m})(),
  stairStep:concrete('#9e9a92',false),
  nosing:mat(0xd4b03a,{rough:.6}),
  escal:mat(0x3a3d40,{rough:.4,metal:.6}),
  vend:canvasMat(256,512,(c,w,h)=>{
    // a generic drinks machine (no brand): white body, rows of bottles behind glass, buttons
    c.fillStyle='#eceef0';c.fillRect(0,0,w,h);c.fillStyle='#1f6fb8';c.fillRect(0,0,w,40)
    c.fillStyle='#20262a';c.fillRect(18,56,w-36,250)
    const r=random(4);for(let row=0;row<4;row++)for(let k=0;k<7;k++){c.fillStyle=['#e64a3b','#f2c230','#3b9b4a','#f4f4f2','#3a73c9','#9a5a2c'][Math.floor(r()*6)];c.fillRect(28+k*29,70+row*60,18,40);c.fillStyle='#d23';c.fillRect(30+k*29,114+row*60,14,4)}
    c.fillStyle='rgba(255,255,255,.14)';c.fillRect(18,56,(w-36)*.45,250)
    c.fillStyle='#c9ccd0';c.fillRect(18,320,w-36,90);c.fillStyle='#2b2f33';c.fillRect(40,430,w-80,50)},{rough:.4,glow:.25}),
})
type Mats=ReturnType<typeof M>
function paving(tone:string,seed:number){
  return canvasMat(512,512,(c,w,h)=>{
    c.fillStyle=tone;c.fillRect(0,0,w,h)
    const r=random(seed)
    for(let i=0;i<26000;i++){const v=r();c.fillStyle=v<.5?`rgba(0,0,0,${.03+r()*.06})`:`rgba(255,255,255,${.03+r()*.05})`;c.fillRect(r()*w,r()*h,1+r()*1.6,1+r()*1.6)}
    // soft cloudy tone variation of the poured surface
    for(let i=0;i<40;i++){const x=r()*w,y=r()*h,rr=30+r()*90,g=c.createRadialGradient(x,y,0,x,y,rr),k=r()<.5
      g.addColorStop(0,k?`rgba(40,40,42,${.04+r()*.05})`:`rgba(235,235,230,${.04+r()*.05})`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-rr,y-rr,2*rr,2*rr)}
    paintPatina(c,w,h,{stains:.5,cracks:.35,gum:.8,seed})
  },{repeat:true,rough:.8})
}

// ---- ribbons along the island: at each u, two points from the island's frame
function ribbon(I:Island,u0:number,u1:number,step:number,pts:(f:Frame,u:number)=>[T.Vector3,T.Vector3],tile=2,both:boolean|'down'=true){
  const n=Math.max(1,Math.ceil((u1-u0)/step))
  const pos:number[]=[],uv:number[]=[],idx:number[]=[]
  for(let i=0;i<=n;i++){
    const u=u0+(u1-u0)*i/n,f=midFrame(I.A,I.B,u),[a,b]=pts(f,u)
    pos.push(a.x,a.y,a.z,b.x,b.y,b.z)
    const ab=Math.hypot(b.x-a.x,b.z-a.z)+Math.abs(b.y-a.y)
    uv.push(u/tile,0,u/tile,ab/tile)
  }
  for(let i=0;i<n;i++){const a=i*2,b=a+1,c=a+2,d=a+3;idx.push(a,c,b,b,c,d)}
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals()
  // horizontal ribbons face up; vertical ones get both faces (two sheets, so each side is lit
  // as itself)
  const horizontal=Math.abs(pos[4]-pos[1])<1e-3
  if(horizontal){
    if((g.attributes.normal.getY(0)<0)!==(both==='down')){for(let k=0;k<idx.length;k+=3){const q=idx[k+1];idx[k+1]=idx[k+2];idx[k+2]=q}g.setIndex(idx);g.computeVertexNormals()}
    return g
  }
  if(!both)return g
  const r=g.clone(),ri=[...idx];for(let k=0;k<ri.length;k+=3){const q=ri[k+1];ri[k+1]=ri[k+2];ri[k+2]=q}
  r.setIndex(ri);r.computeVertexNormals()
  return mergeGeometries([g.toNonIndexed(),r.toNonIndexed()],false)!
}
const edgeB=(f:Frame)=>f.half-EDGE     // |b| of the platform edges

// ---- canvases for signs
function nameBoard(I:Island,facing:1|-1){
  // facing +1: the board faces south-east (seen from the A side, west on the left)
  const leftIsWest=facing>0
  const [pk,pr]=I.prev,[nk,nr]=I.next
  return canvasMat(1024,320,(c,w,h)=>{
    c.fillStyle='#fbfbf8';c.fillRect(0,0,w,h)
    // the station number mark
    c.fillStyle='#fff';c.strokeStyle=I.color;c.lineWidth=9;c.beginPath();c.roundRect(40,30,96,96,14);c.fill();c.stroke()
    c.fillStyle='#222';c.font=`700 30px ${FONT}`;c.textAlign='center';c.fillText(I.code,88,72);c.font=`700 40px ${FONT}`;c.fillText(I.num,88,113)
    c.fillStyle='#1b1b1b';c.font=`700 118px ${FONT}`;c.fillText('しんこいわ',w/2+30,128)
    c.font=`500 40px ${FONT}`;c.fillText('新小岩',w/2+30,180);c.font=`500 30px ${FONT}`;c.fillText('Shin-Koiwa',w/2+30,214)
    // the green band with the neighbours
    c.fillStyle='#1f8a4c';c.fillRect(0,232,w,h-232)
    c.fillStyle='#fff';c.font=`600 34px ${FONT}`
    const L=leftIsWest?[pk,pr]:[nk,nr],R=leftIsWest?[nk,nr]:[pk,pr]
    c.textAlign='left';c.fillText('◀ '+L[0],34,276);c.font=`400 22px ${FONT}`;c.fillText(L[1],66,304)
    c.font=`600 34px ${FONT}`;c.textAlign='right';c.fillText(R[0]+' ▶',w-34,276);c.font=`400 22px ${FONT}`;c.fillText(R[1],w-66,304)
    paintPatina(c,w,h,{stains:.15,seed:12})
  },{rough:.45})
}
// the hanging departure board (both faces the same): a dark grey head with the track number in a
// white square at both ends, the line and the direction, then two rows of amber / green LEDs
function departureBoard(I:Island,track:number,dest:string){
  const lab=I.name==='rapid'?'総武線(快速)':'総武線(各駅停車)',en=I.name==='rapid'?'Sōbu Line (Rapid)':'Sōbu Line (Local)'
  return canvasMat(1024,352,(c,w,h)=>{
    c.fillStyle='#34383c';c.fillRect(0,0,w,h)
    for(const x of [8,w-120]){c.fillStyle='#f6f6f3';c.fillRect(x,10,112,128);c.fillStyle='#1e1e1e';c.font=`700 104px ${FONT}`;c.textAlign='center';c.fillText(String(track),x+56,114)}
    c.fillStyle=I.color;c.fillRect(132,16,14,116)
    c.fillStyle='#f4f4f0';c.textAlign='left';c.font=`700 46px ${FONT}`;c.fillText(lab,160,62)
    c.font=`400 24px ${FONT}`;c.fillText(en,162,96)
    c.font=`600 34px ${FONT}`;c.textAlign='right';c.fillText(dest,w-140,62)
    c.font=`400 20px ${FONT}`;c.fillStyle='#d8d8d4';c.fillText('for '+(I.name==='rapid'?(track===3?'Kinshichō, Tōkyō':'Funabashi, Chiba'):(track===1?'Akihabara, Shinjuku':'Funabashi, Chiba')),w-140,96)
    // the LED panel: two rows (kind, cars, time, destination)
    c.fillStyle='#08090a';c.fillRect(10,150,w-20,192)
    const rows=I.name==='rapid'?[['快速','15両','16:12'],['快速','11両','16:24']]:[['各停','10両','16:09'],['各停','10両','16:13']]
    const to=(dest.split('・')[track%2?1:0]??dest).replace('方面','')
    rows.forEach((r,k)=>{const y=210+k*86
      c.font=`700 52px ${FONT}`;c.textAlign='left';c.fillStyle='#ff8a28';c.fillText(r[0],30,y);c.fillText(r[1],170,y)
      c.fillStyle='#ffb33a';c.fillText(r[2],330,y);c.fillStyle='#ff6a3a';c.fillText(to,520,y)})
    c.fillStyle='rgba(0,0,0,.4)';for(let y=150;y<342;y+=4)c.fillRect(10,y,w-20,1.3)
    for(let x=10;x<w-10;x+=4){c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x,150,1.2,192)}
  },{rough:.5,glow:.7})
}
// the yellow guide sign (exit / transfer) hung over the middle of the platform
function guideSign(I:Island){
  return canvasMat(512,160,(c,w,h)=>{
    c.fillStyle='#f3c623';c.fillRect(0,0,w,h)
    c.fillStyle='#1b1b1b';c.font=`700 64px ${FONT}`;c.textAlign='left';c.fillText('↓',22,98)
    c.font=`700 54px ${FONT}`;c.fillText('出口',96,82);c.font=`500 22px ${FONT}`;c.fillText('Exit',100,116)
    c.fillRect(232,22,3,h-44)
    c.font=`700 34px ${FONT}`;c.fillText(I.name==='rapid'?'各駅停車':'快速',254,66);c.font=`600 26px ${FONT}`;c.fillText(I.name==='rapid'?'1・2番線 のりかえ':'3・4番線 のりかえ',254,104)
    c.font=`400 18px ${FONT}`;c.fillText('Transfer',256,136)
  },{rough:.45,glow:.15})
}
// the track number sign hung near the platform edge
function trackSign(I:Island,track:number){
  return canvasMat(128,160,(c,w,h)=>{
    c.fillStyle='#f6f6f2';c.fillRect(0,0,w,h);c.fillStyle=I.color;c.fillRect(0,h-26,w,26)
    c.fillStyle='#1b1b1b';c.font=`700 104px ${FONT}`;c.textAlign='center';c.fillText(String(track),w/2,106)
    c.fillStyle='#fff';c.font=`700 18px ${FONT}`;c.fillText('番線',w/2,h-7)
  },{rough:.45,glow:.1})
}
const stopSign=()=>canvasMat(128,192,(c,w,h)=>{c.fillStyle='#f6f6f2';c.fillRect(0,0,w,h);c.fillStyle='#d32a24';c.fillRect(0,0,w,56)
  c.fillStyle='#fff';c.font=`700 26px ${FONT}`;c.textAlign='center';c.fillText('非常停止',w/2,38)
  c.fillStyle='#222';c.font=`600 22px ${FONT}`;c.fillText('ボタン',w/2,90);c.fillText('▼',w/2,128);c.fillStyle='#e8c42a';c.beginPath();c.arc(w/2,166,16,0,7);c.fill()},{rough:.5})
// a platform-door cabinet face (the photos): pale silver-grey steel, the blue band near the top
// ending short of the trailing edge, an access panel, the car / door number plate and stickers
const cabinetFace=(car:number)=>canvasMat(256,192,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#e3e5e4');g.addColorStop(1,'#c9cccc');c.fillStyle=g;c.fillRect(0,0,w,h)
  c.fillStyle='#2457b0';c.fillRect(0,16,w*.82,14);c.fillStyle='#8fb0e0';c.fillRect(w*.82,16,w*.18,14)
  c.strokeStyle='rgba(60,64,66,.35)';c.lineWidth=1.5;c.strokeRect(w*.12,46,w*.5,78);c.strokeRect(2,2,w-4,h-4)
  c.fillStyle='rgba(60,64,66,.3)';c.fillRect(0,h*.62,w,1.2)
  // the number plate (white, black text) and two pictogram stickers
  c.fillStyle='#fafaf8';c.fillRect(w*.7,44,58,30);c.fillStyle='#1e1e1e';c.font=`700 20px ${FONT}`;c.textAlign='center';c.fillText(String(car),w*.7+16,66);c.font=`600 11px ${FONT}`;c.fillText('号車',w*.7+42,64)
  for(let k=0;k<3;k++){c.fillStyle='#f4f4f2';c.fillRect(w*.7+k*20,80,17,22);c.fillStyle=k===1?'#d23a2c':'#c0563a';c.beginPath();c.arc(w*.7+k*20+8.5,90,5.5,0,7);c.fill()}
  paintPatina(c,w,h,{stains:.25,streaks:.25,seed:20+car})},{rough:.35,metal:.08})
// the fixed panels and the leaves: pale grey with a big window framed in dark grey (the window
// itself is a separate see-through pane)
const panelFrame=()=>mat(0xc6caca,{rough:.35,metal:.3})
function island(I:Island,m:Mats,acc:Acc,g:T.Group){
  if(I.name==='local')m={...m,steel:m.steelL,girder:m.girderL,deckUnder:m.deckUnderL,steelLight:m.ladderL}
  const {u0,u1}=I
  const [su0,su1]=STAIR_U
  const SW=2.35                 // half width of the stairwell (stairs + escalator)
  const Y=PLAT
  // ---- the deck: asphalt, with the stairwell left open
  // in strips about 0.8 m wide: the renderer lights per vertex (sky visibility, indirect
  // light), so the deck needs vertices across it, not just at the bright edges
  const deck=(a:number,b:number,step:number,lo:(f:Frame)=>number,hi:(f:Frame)=>number)=>{
    const n=8
    for(let k=0;k<n;k++)put(acc,m.asphalt,ribbon(I,a,b,step,f=>{const l=lo(f),h=hi(f);return [fp(f,0,l+(h-l)*k/n,Y),fp(f,0,l+(h-l)*(k+1)/n,Y)]},3))
  }
  deck(u0,su0,2,f=>-edgeB(f)+.25,f=>edgeB(f)-.25)
  deck(su1,u1,2,f=>-edgeB(f)+.25,f=>edgeB(f)-.25)
  deck(su0,su1,1,f=>-edgeB(f)+.25,()=>-SW)
  deck(su0,su1,1,()=>SW,f=>edgeB(f)-.25)
  for(const [a,b] of [[u0+2,su0-.3],[su1+.3,u1-2]] as [number,number][])
    for(let k=0;k<4;k++)put(acc,m.worn,ribbon(I,a,b,2,f=>{const w=Math.max(.3,Math.min(1.7,edgeB(f)-2.6));return [fp(f,0,-w+w*k/2,Y+.002),fp(f,0,-w+w*(k+1)/2,Y+.002)]},3))
  for(const s of [-1,1]){
    // coping and the white edge line, the yellow tactile strip inside the doors
    put(acc,m.coping,ribbon(I,u0,u1,2,f=>[fp(f,0,s*edgeB(f),Y),fp(f,0,s*(edgeB(f)-.25),Y)],1))
    put(acc,m.white,ribbon(I,u0,u1,2,f=>[fp(f,0,s*(edgeB(f)-.05),Y+.003),fp(f,0,s*(edgeB(f)-.15),Y+.003)],1))
    // the strip between the doors and the tactile blocks in lighter grey tiles, then the tactile
    // blocks (0.4 m: dotted, the inner line at the platform side)
    put(acc,m.edgeTile,ribbon(I,u0,u1,2,f=>[fp(f,0,s*(edgeB(f)-.25),Y+.003),fp(f,0,s*(edgeB(f)-.8),Y+.003)],.6))
    put(acc,m.tactile,ribbon(I,u0,u1,2,f=>[fp(f,0,s*(edgeB(f)-.8),Y+.004),fp(f,0,s*(edgeB(f)-1.2),Y+.004)],.4))
    // blue queue marks on the deck by each door opening (a pair of short lines, slanting)
    {const n=I.cars,mid0=(I.berth[0]+I.berth[1])/2
      for(let c=0;c<n;c++)for(const d of [-7.0,-2.35,2.35,7.0]){const u=mid0+(c-(n-1)/2)*20.5+d
        for(const e of [-1.0,1.0]){const f=midFrame(I.A,I.B,u+e),b0=s*(edgeB(f)-1.35),b1=s*(edgeB(f)-2.2)
          const g=new T.PlaneGeometry(.07,Math.abs(b1-b0));g.rotateX(-Math.PI/2);g.rotateY(e*.35)
          put(acc,m.queue,placeIn(g,f,0,(b0+b1)/2,Y+.005))}}}
    // the edge face, the lip's underside and the dark recess under the platform
    put(acc,m.platFace,ribbon(I,u0,u1,2,f=>[fp(f,0,s*edgeB(f),Y),fp(f,0,s*edgeB(f),Y-.3)],1,true))
    put(acc,m.under,ribbon(I,u0,u1,2,f=>[fp(f,0,s*edgeB(f),Y-.3),fp(f,0,s*(edgeB(f)-.6),Y-.3)],1))
    put(acc,m.under,ribbon(I,u0,u1,2,f=>[fp(f,0,s*(edgeB(f)-.6),Y-.3),fp(f,0,s*(edgeB(f)-.6),DECKY)],1,true))
    // in the dark space under the edge (the photos): cable conduits and a pipe along it on
    // brackets, posts carrying the edge beam every 3.6 m, a cable trough on the deck
    for(const [db,dy,r] of [[.25,-.5,.05],[.38,-.62,.04],[.3,-.78,.06]] as [number,number,number][])
      put(acc,m.pipe,ribbon(I,u0+.5,u1-.5,2,f=>[fp(f,0,s*(edgeB(f)-db),Y+dy+r),fp(f,0,s*(edgeB(f)-db),Y+dy-r)],1,true))
    for(let u=u0+1.8;u<u1-1;u+=1.8){const f=midFrame(I.A,I.B,u)
      put(acc,m.steel,lbox(f,.5,.04,.05,0,s*(edgeB(f)-.35),Y-.45))
      if(Math.round((u-u0-1.8)/1.8)%2===0)put(acc,m.platFace,lbox(f,.26,Y-.3-DECKY,.26,0,s*(edgeB(f)-.42),(Y-.3+DECKY)/2))}
    put(acc,m.trough,ribbon(I,u0+.5,u1-.5,2,f=>[fp(f,0,s*(edgeB(f)+.05),DECKY+.25),fp(f,0,s*(edgeB(f)+.4),DECKY+.25)],1))
    put(acc,m.trough,ribbon(I,u0+.5,u1-.5,2,f=>[fp(f,0,s*(edgeB(f)+.4),DECKY+.25),fp(f,0,s*(edgeB(f)+.4),DECKY)],1,true))
  }
  // fix the faces' winding: the two sides were built the same way; let both be double-sided
  // ends of the platform
  for(const [u,dir] of [[u0,-1],[u1,1]] as [number,number][]){
    const f=midFrame(I.A,I.B,u),w=edgeB(f)*2
    put(acc,m.platFace,lbox(f,w,Y-DECKY,.3,dir*.15,0,(Y+DECKY)/2))
    // the end fence
    for(let b=-edgeB(f)+.2;b<=edgeB(f)-.2;b+=1.2)put(acc,m.steelLight,lbox(f,.05,1.1,.05,dir*-.2,b,Y+.55))
    for(const h of [.5,1.05])put(acc,m.steelLight,lbox(f,w-.4,.04,.04,dir*-.2,0,Y+h))
  }
  const mid=(I.berth[0]+I.berth[1])/2   // the train's berth: doors, columns and furniture are laid out from its middle
  // ---- canopy (after the Commons photos): low and dark, a shallow butterfly roof on two rows
  // of columns, the underside crowded with steel: deep cross girders every 6 m with bracing
  // between them, purlins, a cable tray (a ladder) along each side, rows of lights; only a
  // narrow strip of blue skylight along the middle
  const cu0=u0+(I.name==='rapid'?10:6),cu1=u1-4
  const colB=(f:Frame)=>Math.max(1.1,Math.min(2.4,edgeB(f)-.95),edgeB(f)-1.95)   // (on the narrow west tail of the local island, kept off the tactile strips)   // the column rows stand just inside the tactile strips
  const H0=3.45            // eaves girders (the column tops) over the platform
  // the local island's roof stands higher over its eaves girders (the photo from the rapid
  // platform: a deep, dark underside over the local platform, its girders and lights well below the sheets)
  const RAISE=I.name==='local'?.9:0
  const roofY=(f:Frame,b:number)=>{const RW=edgeB(f)+.45;return Y+H0+.62+RAISE+.3*Math.min(1,Math.abs(b)/RW)}
  const SK=1.35             // half width of the skylight (the photo: a wide bright lantern over the middle)
  const SKY_H=.4            // the lantern stands this much over the roof at its edge
  // The skylight is in bays, not one strip (the Commons photos: blue panels over every other bay,
  // dark roof sheets between; seen down the platform the far ones hide behind the girders):
  // 6 m of lantern in every 12 m, and the dark roof carried over the middle in between
  const lit:[number,number][]=[],dark:[number,number][]=[]
  {const m0=(I.berth[0]+I.berth[1])/2
    for(let a=m0+Math.floor((cu0-m0)/12)*12-6;a<cu1;a+=12){
      const l0=Math.max(cu0,a),l1=Math.min(cu1,a+6),d0=Math.max(cu0,a+6),d1=Math.min(cu1,a+12)
      if(l1-l0>.5)lit.push([l0,l1]);if(d1-d0>.5)dark.push([d0,d1])}}
  // roof sheets (underside dark corrugated, top light), both slopes
  for(const s of [-1,1]){
    const P=(f:Frame,b:number,dy=0)=>fp(f,0,s*b,roofY(f,b)+dy)
    put(acc,m.deckUnder,ribbon(I,cu0,cu1,3,f=>[P(f,SK),P(f,edgeB(f)+.45)],2))
    // the top (faces up): built the other way round, lifted a little
    put(acc,m.roofTop,ribbon(I,cu0,cu1,3,f=>[P(f,edgeB(f)+.45,.12),P(f,SK,.12)],3))
    // the fascia board along the outer edge
    put(acc,m.fascia,ribbon(I,cu0,cu1,3,f=>[P(f,edgeB(f)+.45,.18),P(f,edgeB(f)+.45,-.3)],2,true))
    // the lantern's side glazing
    for(const [a,b] of lit)put(acc,m.skylight,ribbon(I,a,b,3,f=>[P(f,SK,0),P(f,SK,SKY_H)],2,true))
    // lights: long fluorescent rows near the edges and over the column rows (white), and blue
    // ones by the skylight
    for(const bb of [(f:Frame)=>edgeB(f)-.62,(f:Frame)=>colB(f)-.75]){
      put(acc,m.housing,ribbon(I,cu0+1,cu1-1,3,f=>[fp(f,0,s*(bb(f)+.1),Y+H0-.1),fp(f,0,s*(bb(f)-.1),Y+H0-.1)],1))
      put(acc,m.housing,ribbon(I,cu0+1,cu1-1,3,f=>[fp(f,0,s*(bb(f)+.1),Y+H0-.1),fp(f,0,s*(bb(f)+.1),Y+H0-.02)],1,true))
      put(acc,m.lamp,ribbon(I,cu0+1,cu1-1,3,f=>[fp(f,0,s*(bb(f)+.06),Y+H0-.11),fp(f,0,s*(bb(f)-.06),Y+H0-.11)],1,'down'))
      for(let u=cu0+2;u<cu1-1;u+=3){const f=midFrame(I.A,I.B,u);put(acc,m.steel,tube(fp(f,0,s*bb(f),Y+H0-.1),fp(f,0,s*bb(f),roofY(f,bb(f))),.012,4))}
    }
    put(acc,m.blueLamp,ribbon(I,cu0+3,cu1-3,3,f=>[fp(f,0,s*(SK+.2),roofY(f,SK+.2)-.4),fp(f,0,s*(SK+.32),roofY(f,SK+.32)-.4)],1,'down'))
    // the cable tray: two side rails and the rungs of a ladder, hung under the girders
    const tb=(f:Frame)=>colB(f)+.45
    for(const d of [-.22,.22])put(acc,m.steelLight,ribbon(I,cu0+1,cu1-1,3,f=>[fp(f,0,s*(tb(f)+d),Y+H0+.02),fp(f,0,s*(tb(f)+d),Y+H0+.12)],1,true))
    for(let u=cu0+1.2;u<cu1-1;u+=.5){const f=midFrame(I.A,I.B,u);put(acc,m.steelLight,lbox(f,.44,.02,.04,0,s*tb(f),Y+H0+.03))}
    // a second, higher cable ladder under the roof between the lantern and the column row (the
    // photo: long ladders run along both sides of the skylight)
    const tb2=(f:Frame)=>SK+1.05
    for(const d of [-.25,.25])put(acc,m.steelLight,ribbon(I,cu0+1,cu1-1,3,f=>[fp(f,0,s*(tb2(f)+d),roofY(f,tb2(f))-.62),fp(f,0,s*(tb2(f)+d),roofY(f,tb2(f))-.52)],1,true))
    for(let u=cu0+1.2;u<cu1-1;u+=.45){const f=midFrame(I.A,I.B,u);put(acc,m.steelLight,lbox(f,.5,.025,.04,0,s*tb2(f),roofY(f,tb2(f))-.6))}
    // purlins along under the sheets
    for(const t of [.12,.3,.48,.66,.84,.97]){
      const bb=(f:Frame)=>SK+(edgeB(f)+.45-SK)*t
      put(acc,m.steel,ribbon(I,cu0,cu1,3,f=>[fp(f,0,s*bb(f),roofY(f,bb(f))-.01),fp(f,0,s*bb(f),roofY(f,bb(f))-.17)],2,true))
      put(acc,m.steel,ribbon(I,cu0,cu1,3,f=>[fp(f,0,s*(bb(f)-.05),roofY(f,bb(f))-.17),fp(f,0,s*(bb(f)+.05),roofY(f,bb(f))-.17)],2,'down'))
    }
  }
  // the skylight's roof (blue translucent)
  for(const [a,b] of lit){
    put(acc,m.skylight,ribbon(I,a,b,3,f=>[fp(f,0,-SK,roofY(f,SK)+SKY_H),fp(f,0,SK,roofY(f,SK)+SKY_H)],2))
    put(acc,m.skylight,ribbon(I,a,b,3,f=>[fp(f,0,-SK,roofY(f,SK)+SKY_H-.01),fp(f,0,SK,roofY(f,SK)+SKY_H-.01)],2,'down'))
    // the skylight's glazing bars, across every 1.5 m, and two along it
    for(let u=a+.75;u<b;u+=1.5){const f=midFrame(I.A,I.B,u);put(acc,m.steel,tube(fp(f,0,-SK,roofY(f,SK)+SKY_H-.04),fp(f,0,SK,roofY(f,SK)+SKY_H-.04),.025,4))}
    for(const bb of [-.7,.7])put(acc,m.steel,ribbon(I,a,b,3,f=>[fp(f,0,bb-.03,roofY(f,SK)+SKY_H-.03),fp(f,0,bb+.03,roofY(f,SK)+SKY_H-.03)],2,'down'))
    // the lantern's ends: glazed panels closing it against the dark bays
    for(const u of [a,b]){const f=midFrame(I.A,I.B,u);put(acc,m.skylight,lbox(f,2*SK,SKY_H,.03,0,0,roofY(f,SK)+SKY_H/2))}
  }
  // between the lit bays the dark roof runs on over the middle (flat, at the lantern's foot)
  for(const [a,b] of dark){
    put(acc,m.deckUnder,ribbon(I,a,b,3,f=>[fp(f,0,-SK,roofY(f,SK)),fp(f,0,SK,roofY(f,SK))],2,'down'))
    put(acc,m.roofTop,ribbon(I,a,b,3,f=>[fp(f,0,SK,roofY(f,SK)+.12),fp(f,0,-SK,roofY(f,SK)+.12)],3))
    for(const t of [-.6,0,.6])put(acc,m.steel,ribbon(I,a,b,3,f=>[fp(f,0,t,roofY(f,SK)-.01),fp(f,0,t,roofY(f,SK)-.15)],2,true))
  }
  // cross girders every 6 m (deeper at the columns): an I-section following the roof's
  // underside from eave to eave, the lantern's posts on it; X-bracing in the roof between them
  {
    // a sloped beam from (b0, y0) to (b1, y1), its top on that line
    const sbeam=(mm:T.Material,f:Frame,b0:number,y0:number,b1:number,y1:number,h:number,w:number)=>{
      if(b1<b0)[b0,y0,b1,y1]=[b1,y1,b0,y0]
      const l=Math.hypot(b1-b0,y1-y0),g=new T.BoxGeometry(l,h,w);g.translate(0,-h/2,0);g.rotateZ(Math.atan2(y1-y0,b1-b0))
      put(acc,mm,placeIn(g,f,0,(b0+b1)/2,(y0+y1)/2))}
    const mid0=mid
    for(let u=mid0+Math.ceil((cu0+1-mid0)/6)*6;u<cu1-.5;u+=6){
      const f=midFrame(I.A,I.B,u),RW=edgeB(f)+.45,atCol=Math.abs(((u-mid0)%12+12)%12)<.5
      const h=atCol?.62:.46
      for(const s of [-1,1]){
        const y0=roofY(f,0)-.01,y1=roofY(f,RW)-.01
        sbeam(m.girder,f,0,y0,s*RW,y1,h,.025)                             // the web
        sbeam(m.girder,f,0,y0-h+.02,s*RW,y1-h+.02,.03,.28)                // the bottom flange
        sbeam(m.girder,f,0,y0,s*RW,y1,.03,.28)                            // the top flange
        put(acc,m.steel,tube(fp(f,0,s*SK,roofY(f,SK)-.02),fp(f,0,s*SK,roofY(f,SK)+SKY_H),.04,4))
        if(u+6<cu1){const g=midFrame(I.A,I.B,u+6)
          put(acc,m.steel,tube(fp(f,0,s*(SK+.2),roofY(f,SK+.2)-.2),fp(g,0,s*(RW-.4),roofY(g,RW-.4)-.2),.03,4))
          put(acc,m.steel,tube(fp(g,0,s*(SK+.2),roofY(g,SK+.2)-.2),fp(f,0,s*(RW-.4),roofY(f,RW-.4)-.2),.03,4))}
        // a light truss half way between the girders (the photo: lattice under the dark sheets):
        // top and bottom chords and zig-zag diagonals
        if(u+3<cu1-.5){const q=midFrame(I.A,I.B,u+3),hq=.4
          const yb=(b:number)=>roofY(q,b)-.03
          put(acc,m.steel,tube(fp(q,0,0,yb(0)),fp(q,0,s*RW,yb(RW)),.025,4))
          put(acc,m.steel,tube(fp(q,0,0,yb(0)-hq),fp(q,0,s*(RW-.3),yb(RW-.3)-hq),.025,4))
          for(let k=0;k<8;k++){const b0=(RW-.3)*k/8,b1=(RW-.3)*(k+1)/8
            put(acc,m.steel,tube(fp(q,0,s*b0,yb(b0)-(k%2?0:hq)),fp(q,0,s*b1,yb(b1)-(k%2?hq:0)),.018,4))}}
      }
      put(acc,m.steel,tube(fp(f,0,-SK,roofY(f,SK)+SKY_H),fp(f,0,SK,roofY(f,SK)+SKY_H),.04,4))
    }
  }
  // columns, frames and girders every 12 m
  const bay=12
  const k0=Math.ceil((cu0+2-mid)/bay),k1=Math.floor((cu1-2-mid)/bay)
  const stop=stopSign()
  let ci=0
  for(let k=k0;k<=k1;k++){
    const u=mid+k*bay
    if(u>su0-1&&u<su1+1)continue
    const f=midFrame(I.A,I.B,u),cb=colB(f),RW=edgeB(f)+.45
    for(const s of [-1,1]){
      const b=s*cb
      put(acc,m.column,lbox(f,.3,H0,.3,0,b,Y+H0/2))
      put(acc,m.stripes,lbox(f,.32,.62,.32,0,b,Y+2.55))
      put(acc,m.orange,lbox(f,.32,.38,.32,0,b,Y+.55))
      put(acc,m.steelLight,lbox(f,.5,.12,.5,0,b,Y+.06))
      block(...rectVU(f,0,b,.3,.3),Y-.5,Y+3)
      // an emergency-stop sign and (every other column) a convex mirror, facing along the platform
      if(ci%2===0)put(acc,stop,placeIn(new T.PlaneGeometry(.26,.39),f,.16,b,Y+1.85,0))
      if(ci%3===1){const d=new T.CylinderGeometry(.28,.28,.05,20);d.rotateX(Math.PI/2);put(acc,m.mirror,placeIn(d,f,-.2,b+s*.05,Y+2.95));put(acc,m.steelLight,lbox(f,.04,.04,.25,-.08,b,Y+2.95))}
      ci++
    }
    // the frame at the columns: a tie between them and knee braces up to the girder
    for(const s of [-1,1]){
      put(acc,m.steel,tube(fp(f,0,s*cb,Y+H0-.5),fp(f,0,s*(cb-1.1),roofY(f,cb-1.1)-.55),.05,4))
      put(acc,m.steel,tube(fp(f,0,s*cb,Y+H0-.5),fp(f,0,s*(cb+1.1),roofY(f,cb+1.1)-.55),.05,4))
    }
    put(acc,m.steel,tube(fp(f,0,-cb,Y+H0),fp(f,0,cb,Y+H0),.08,4))
  }
  // eaves girders over the column rows, the whole canopy length (a deep box: web and flanges)
  for(const s of [-1,1]){
    put(acc,m.girder,ribbon(I,cu0,cu1,3,f=>[fp(f,0,s*colB(f),roofY(f,colB(f))),fp(f,0,s*colB(f),Y+H0-.12)],2,true))
    put(acc,m.girder,ribbon(I,cu0,cu1,3,f=>[fp(f,0,s*(colB(f)-.12),Y+H0-.12),fp(f,0,s*(colB(f)+.12),Y+H0-.12)],2,'down'))
  }
  // the ridge beam along the middle, under the lantern (the photo: a dark spine splits the skylight)
  for(const s of [-1,1])put(acc,m.steel,ribbon(I,cu0,cu1,3,f=>[fp(f,0,s*.12,roofY(f,0)+SKY_H-.05),fp(f,0,s*.12,roofY(f,0)-.35)],2,true))
  put(acc,m.steel,ribbon(I,cu0,cu1,3,f=>[fp(f,0,-.12,roofY(f,0)-.35),fp(f,0,.12,roofY(f,0)-.35)],2,'down'))
  // ---- platform doors
  platformDoors(I,m,acc)
  // ---- the stairs and the escalator down to the concourse
  stairs(I,m,acc)
  // ---- furniture: benches, the staff room, vending machines, the elevator
  const fr=random(I.name.length*7)
  for(const u of [mid-58,mid+30,mid+54,...(I.name==='rapid'?[mid-112,mid-136]:[])]){
    if(u<cu0+4||u>cu1-4||(u>su0-6&&u<su1+6))continue
    const f=midFrame(I.A,I.B,u)
    // a row of four seats each side of the centre line, backs together
    for(const s of [-1,1]){
      for(let k=0;k<4;k++){
        const a=-1.35+k*.9
        put(acc,m.bench,lbox(f,.42,.05,.46,a,s*.42,Y+.43))
        put(acc,m.bench,lbox(f,.06,.42,.46,a,s*.18,Y+.66))
      }
      put(acc,m.benchFrame,lbox(f,.05,.42,3.6,0,s*.42,Y+.21))
      block(...rectVU(f,0,s*.42,.9,3.6),Y-.5,Y+1)
    }
    void fr
  }
  {
    // the staff room (a white box on the centre line)
    const u=I.name==='rapid'?mid-64:mid+18,f=midFrame(I.A,I.B,u)
    put(acc,m.room,lbox(f,2.4,3.4,5.2,0,0,Y+1.7))
    put(acc,m.black,lbox(f,.9,2.0,.03,-.0,0,Y+1.0).translate(0,0,0))
    put(acc,m.steelLight,lbox(f,2.6,.12,5.4,0,0,Y+3.46))
    block(...rectVU(f,0,0,2.5,5.3),Y-.5,Y+3)
    // two vending machines by it
    const va=I.name==='rapid'?-1:1,v=placeIn(new T.BoxGeometry(.95,1.83,.75),f,va*4.2,-.6,Y+.92,Math.PI/2)
    put(acc,m.vend,v)
    put(acc,m.vend,placeIn(new T.BoxGeometry(.95,1.83,.75),f,va*5.2,-.6,Y+.92,Math.PI/2))
    block(...rectVU(f,va*4.7,-.6,.8,2.0),Y-.5,Y+2)
  }
  if(I.name==='local'){
    // on the local island west of the berth's middle (the photo from the rapid platform): glazed
    // waiting rooms on the centre line, aluminium frames, and drinks machines beside them
    for(const [ua,len] of [[-150,8.4],[-126,10.8],[-104,7.2]] as [number,number][]){
      const f=midFrame(I.A,I.B,ua+len/2),w=Math.min(2.6,2*(edgeB(f)-1.45)),H=2.55
      if(w<1.2)continue
      put(acc,m.pdGlass,lbox(f,w-.06,H-1.05,len-.06,0,0,Y+.95+(H-1.05)/2))
      put(acc,m.pdGrey,lbox(f,w-.08,.9,len-.08,0,0,Y+.5))
      for(let a=-len/2;a<=len/2+.01;a+=len/Math.round(len/1.2))for(const sb of [-1,1])put(acc,m.alu,lbox(f,.07,H,.07,a,sb*w/2,Y+H/2))
      for(const a of [-len/2,len/2])put(acc,m.alu,lbox(f,w,H,.07,a,0,Y+H/2))
      for(const sb of [-1,1])for(const hh of [.05,.95,H-.05])put(acc,m.alu,lbox(f,.08,.08,len,0,sb*w/2,Y+hh))
      put(acc,m.white,lbox(f,w+.2,.14,len+.2,0,0,Y+H+.07))
      put(acc,m.bench,lbox(f,.42,.05,len-1.2,0,0,Y+.43))
      block(...rectVU(f,0,0,w+.1,len+.1),Y-.5,Y+3)
      // two drinks machines at its west end
      for(const k of [0,1]){const g=midFrame(I.A,I.B,ua-.7),bb=(k?.5:-.5)*Math.min(1,w/2)
        put(acc,m.vend,placeIn(new T.BoxGeometry(.95,1.83,.75),g,-.1,bb,Y+.92,-Math.PI/2))}
      block(...rectVU(midFrame(I.A,I.B,ua-.7),0,0,w,1),Y-.5,Y+2)
    }
  }
  {
    // the elevator (2017 / 2018): a glazed shaft east of the stairs
    const u=su1+7,f=midFrame(I.A,I.B,u)
    put(acc,m.alu,lbox(f,2.2,3.6,2.4,0,0,Y+1.8))
    put(acc,m.glass,lbox(f,1.9,2.6,2.42,0,0,Y+1.6))
    put(acc,m.steelLight,lbox(f,2.4,.25,2.6,0,0,Y+3.7))
    block(...rectVU(f,0,0,2.3,2.5),Y-.5,Y+3)
  }
  // ---- hanging departure boards over the column rows (a large box hung from the eaves girder,
  // the track number at both ends), yellow exit / transfer signs over the middle, track number
  // signs near the edges, and the name boards
  const boardU=[su1+16,su0-22,I.name==='rapid'?mid-48:mid-56,...(I.name==='rapid'?[mid-118]:[])].filter(u=>u>cu0+3&&u<cu1-3)
  const guide=guideSign(I)
  for(const u of boardU){
    const f=midFrame(I.A,I.B,u)
    put(acc,m.black,lbox(f,1.42,.44,.08,0,0,Y+2.62))
    for(const d of [1,-1])put(acc,guide,placeIn(new T.PlaneGeometry(1.36,.42),f,d*.045,0,Y+2.62,d>0?0:Math.PI))
    for(const c of [-.55,.55])put(acc,m.steelLight,tube(fp(f,0,c,Y+2.84),fp(f,0,c,roofY(f,c)-.02),.015,4))
  }
  for(const [s,t,dest] of [[-1,I.tracks[0],I.dest[0]],[1,I.tracks[1],I.dest[1]]] as [number,number,string][]){
    const bm=departureBoard(I,t,dest)
    for(const u of boardU){
      const f=midFrame(I.A,I.B,u),b=s*colB(f)
      // the boards face along the platform (both ways)
      // big and low (the photos: the boards hang just above head height)
      const BY=Y+2.7
      put(acc,m.black,lbox(f,3.55,1.26,.2,0,b,BY))
      put(acc,bm,placeIn(new T.PlaneGeometry(3.44,1.18),f,.105,b,BY,0))
      put(acc,bm,placeIn(new T.PlaneGeometry(3.44,1.18),f,-.105,b,BY,Math.PI))
      for(const c of [-1.4,1.4])put(acc,m.steelLight,tube(fp(f,0,b+c,BY+.63),fp(f,0,b+c,Y+H0-.12),.025,4))
    }
    const ts=trackSign(I,t)
    for(let u=mid-100;u<cu1-4;u+=24){if(u<cu0+4||(u>su0-3&&u<su1+3))continue
      const f=midFrame(I.A,I.B,u),b=s*(edgeB(f)-.95)
      put(acc,m.black,lbox(f,.5,.62,.05,0,b,Y+2.72))
      for(const d of [1,-1])put(acc,ts,placeIn(new T.PlaneGeometry(.46,.58),f,d*.03,b,Y+2.72,d>0?0:Math.PI))
      put(acc,m.steelLight,tube(fp(f,0,b,Y+3.03),fp(f,0,b,roofY(f,Math.abs(b))-.02),.015,4))
    }
    // station-name boards facing each track, under the canopy near the edges
    const nb=nameBoard(I,(s<0?1:-1) as 1|-1)
    for(const u of [mid-48,mid+42,...(I.name==='rapid'?[mid-110]:[])]){
      const f=midFrame(I.A,I.B,u),b=s*(edgeB(f)-1.75)
      put(acc,m.black,lbox(f,.08,.72,2.0,0,b,Y+2.6))
      put(acc,nb,placeIn(new T.PlaneGeometry(1.94,.62),f,0,b+s*.045,Y+2.6,s<0?Math.PI/2:-Math.PI/2))
      for(const a of [-.8,.8])put(acc,m.steelLight,tube(fp(f,a,b,Y+2.95),fp(f,a,b,Y+H0),.02,4))
    }
  }
  // ---- walkways: the deck between the door lines (or the edges), in strips of 4 m
  const inner=I.doors==='panel'?.75:.7
  for(let u=u0+.3;u<u1-.3;u+=4){
    const ua=u,ub=Math.min(u1-.3,u+4)
    const f=midFrame(I.A,I.B,(ua+ub)/2),e=edgeB(f)-inner
    const c=toTrack(f.x,f.z)
    const vAt=(b:number)=>c.v+b*(f.nx*nX()+f.nz*nZ())
    if(ub>su0&&ua<su1){
      // beside the stairwell
      floor(vAt(-e),ua,vAt(-SW-.15),ub,Y);floor(vAt(SW+.15),ua,vAt(e),ub,Y)
      if(ub>su1)floor(vAt(-SW-.15),Math.max(ua,su1-.85),vAt(SW+.15),ub,Y)
      if(ua<su0)floor(vAt(-SW-.15),ua,vAt(SW+.15),su0,Y)
      continue
    }
    floor(vAt(-e),ua,vAt(e),ub,Y)
  }
  void g;void RAIL
}
// the across-direction of the track frame in world terms (for converting b to v)
import { N } from './frame'
const nX=()=>N.x,nZ=()=>N.z
// an obstacle rectangle (v, u) round a point given in an island frame (a along, b across)
function rectVU(f:Frame,a:number,b:number,wb:number,wa:number):[number,number,number,number]{
  const p=fp(f,a,b,0),c=toTrack(p.x,p.z)
  return [c.v-wb/2,c.u-wa/2,c.v+wb/2,c.u+wa/2]
}

// ---- platform doors at the doors of a stopping train
// The door leaves open and close with the trains (world/trains.ts placeCars): they are drawn as
// placed models (platformLeafModels), one per leaf, at the slots of doorSlots. The station keeps
// a copy of each leaf, closed, that only casts the sun's shadow and takes part in the GI bake
// (userData.shadowOnly: the WASM renderer and the three.js viewer do not draw it), so the shadows
// and the indirect light stay as they were with the doors shut.
const OW=2.8                               // the opening (m)
const LEAF_A=.7,LEAF_OPEN=1.4              // a leaf's middle from the opening's middle; how far it slides
const SMART_OFF=.11                        // smart-door leaves run this far inside the fixed frames (toward the deck)
const doorUs=(I:Island)=>{const mid=(I.berth[0]+I.berth[1])/2,n=I.cars,o:number[]=[]
  for(let c=0;c<n;c++)for(const d of [-7.0,-2.35,2.35,7.0])o.push(mid+(c-(n-1)/2)*20.5+d);return o}
// one leaf in its own frame (x across = +b, y up from the deck, z along = +a), centred on the leaf
function leafGeo(kind:'panel'|'smart'){
  const black=mat(0x161718,{rough:.6}),alu=mat(0xd2d5d4,{rough:.3,metal:.7}),frame=panelFrame()
  const glass=(()=>{const m=mat(0xa8bcc0,{opacity:.28,rough:.05,metal:.4});m.side=T.DoubleSide;m.userData.clean=true;return m})()
  const out:[T.Material,T.BufferGeometry][]=[]
  const bx=(m:T.Material,w:number,h:number,d:number,z:number,y:number)=>{const g=new T.BoxGeometry(w,h,d);g.translate(0,y,z);out.push([m,g])}
  if(kind==='panel'){
    // a framed panel with a window (as the fixed panels), thin
    const L=1.36,h0=.04,h1=1.24,thick=.04,hh=h1-h0,wa=L*.56,wh=hh*.5,wy=h0+hh*.6
    bx(frame,thick,hh,(L-wa)/2,-(L+wa)/4,(h0+h1)/2);bx(frame,thick,hh,(L-wa)/2,(L+wa)/4,(h0+h1)/2)
    bx(frame,thick,wy-wh/2-h0,wa,0,h0+(wy-wh/2-h0)/2);bx(frame,thick,h1-(wy+wh/2),wa,0,(wy+wh/2+h1)/2)
    bx(black,thick+.004,.025,wa,0,wy+wh/2);bx(black,thick+.004,.025,wa,0,wy-wh/2)
    bx(black,thick+.004,wh,.025,-wa/2,wy);bx(black,thick+.004,wh,.025,wa/2,wy)
    bx(glass,.012,wh,wa,0,wy)
    // the rubber edge at the -z end: where the two leaves meet (the one at -a is turned round)
    // they close the gap between them, a dark seam
    bx(black,.05,1.2,.02,-(L/2+.01),.64)
  }else{
    // smart doors: a light frame with three bars, no panel
    for(const h of [.2,.62,1.04,1.28])bx(alu,.04,.04,1.34,0,h)
    for(const e of [-.66,.66])bx(alu,.045,1.1,.045,e,.73)
  }
  return out
}
export type DoorSlot={track:number,u:number,leaf:'panel'|'smart',
  at:(a:number)=>T.Matrix4}          // a leaf's transform with its middle a metres along from the opening's middle (turned round for a < 0)
// every platform-door opening on tracks 1-4 (index 0-3), in the order of doorUs
export function doorSlots(L:Lines):DoorSlot[]{
  const [t1,t2,t3,t4]=L.tracks,out:DoorSlot[]=[]
  const isl:{A:Path,B:Path,doors:'smart'|'panel',cars:number,berth:[number,number],tracks:[number,number]}[]=[
    {A:t1,B:t2,doors:'smart',cars:10,berth:[LOCAL_U[0],LOCAL_U[1]],tracks:[0,1]},
    {A:t3,B:t4,doors:'panel',cars:15,berth:[RAPID_U[0],RAPID_U[1]],tracks:[2,3]}]
  for(const I of isl)for(const s of [-1,1])for(const u of doorUs(I as Island)){
    const f=midFrame(I.A,I.B,u),b=s*(edgeB(f)-.42)+(I.doors==='smart'?-s*SMART_OFF:0)
    const basis=new T.Matrix4().makeBasis(new T.Vector3(f.nx,0,f.nz),new T.Vector3(0,1,0),new T.Vector3(f.dx,0,f.dz))
    const turn=new T.Matrix4().makeRotationY(Math.PI)
    out.push({track:I.tracks[s<0?0:1],u,leaf:I.doors,at:(a:number)=>{const p=fp(f,a,b,PLAT),m=basis.clone().setPosition(p);return a<0?m.multiply(turn):m}})
  }
  return out
}
export const PD={OW,LEAF_A,LEAF_OPEN}
// the leaves as models for the trains' list (world/trains.ts): pd_panel (rapid), pd_smart (local)
export function platformLeafModels(){
  return (['panel','smart'] as const).map(k=>{
    const g=new T.Group()
    for(const [m,geo] of leafGeo(k)){const mesh=new T.Mesh(geo,m);mesh.castShadow=true;mesh.receiveShadow=true;g.add(mesh)}
    return {name:'pd_'+k,group:g}
  })
}
const shadowOnly=new Map<T.Material,T.Material>()
const shadowCopy=(m:T.Material)=>{let c=shadowOnly.get(m);if(!c){c=m.clone();c.userData={...m.userData,shadowOnly:true};c.name=(m.name||'')+'_shadow';shadowOnly.set(m,c)}return c}
function platformDoors(I:Island,m:Mats,acc:Acc){
  const mid=(I.berth[0]+I.berth[1])/2,n=I.cars
  const opens=doorUs(I)
  const cabs=new Map<number,T.Material>(),cabOf=(u:number)=>{const car=Math.max(1,Math.min(n,Math.round((u-mid)/20.5+(n-1)/2)+1));let c=cabs.get(car);if(!c){c=cabinetFace(car);cabs.set(car,c)}return c}
  const frame=panelFrame()
  // a framed panel with a window, a along the line from ua to ub, at line b, height h0..h1
  const panel=(ua:number,ub:number,b:number,h0:number,h1:number,thick:number)=>{
    const f=midFrame(I.A,I.B,(ua+ub)/2),L=ub-ua,hh=h1-h0,yc=PLAT+(h0+h1)/2
    const wa=L*.56,wh=hh*.5,wy=PLAT+h0+hh*.6
    put(acc,frame,lbox(f,thick,hh,(L-wa)/2,-(L+wa)/4,b,yc));put(acc,frame,lbox(f,thick,hh,(L-wa)/2,(L+wa)/4,b,yc))
    put(acc,frame,lbox(f,thick,wy-wh/2-PLAT-h0,wa,0,b,PLAT+h0+(wy-wh/2-PLAT-h0)/2));put(acc,frame,lbox(f,thick,PLAT+h1-(wy+wh/2),wa,0,b,(wy+wh/2+PLAT+h1)/2))
    put(acc,m.black,lbox(f,thick+.004,.025,wa,0,b,wy+wh/2));put(acc,m.black,lbox(f,thick+.004,.025,wa,0,b,wy-wh/2))
    put(acc,m.black,lbox(f,thick+.004,wh,.025,-wa/2,b,wy));put(acc,m.black,lbox(f,thick+.004,wh,.025,wa/2,b,wy))
    put(acc,m.pdGlass,lbox(f,.012,wh,wa,0,b,wy))
  }
  for(const s of [-1,1]){
    const line=(f:Frame)=>s*(edgeB(f)-.42)
    // the doors in each opening, closed (two leaves meeting in the middle): shadow-only copies of
    // the placed leaves (doorSlots, platformLeafModels)
    const lg=leafGeo(I.doors)
    for(const u of opens){
      const f=midFrame(I.A,I.B,u),b=line(f)+(I.doors==='smart'?-s*SMART_OFF:0)
      for(const a of [-LEAF_A,LEAF_A])for(const [mm,g] of lg){if(mm.transparent)continue;put(acc,shadowCopy(mm),placeIn(g.clone(),f,a,b,PLAT,a<0?Math.PI:0))}
    }
    // between the openings: cabinets (panel doors) or posts and fixed frames (smart doors)
    const edges=[I.u0+1.5,...opens.flatMap(u=>[u-OW/2,u+OW/2]),I.u1-1.5]
    for(let i=0;i+1<edges.length;i+=2){
      const a0=edges[i],a1=edges[i+1];if(a1-a0<.3)continue
      if(I.doors==='panel'){
        // a cabinet at each end of the gap (the leaves' pockets), fixed panels between
        const cabs:[number,number][]=a1-a0>3.6?[[a0,a0+1.55],[a1-1.55,a1]]:[[a0,a1]]
        for(const [c0,c1] of cabs){
          const f=midFrame(I.A,I.B,(c0+c1)/2),b=line(f)
          const cab=cabOf((c0+c1)/2)
          put(acc,m.pdWhite,lbox(f,.34,1.3,c1-c0,0,b,PLAT+.65))
          for(const sd of [-1,1])put(acc,cab,placeIn(new T.PlaneGeometry(c1-c0,1.28),f,0,b+sd*.172,PLAT+.65,sd>0?Math.PI/2:-Math.PI/2))
          put(acc,m.pdCap,lbox(f,.37,.04,c1-c0+.02,0,b,PLAT+1.32))
          // the L-shaped grab handle on the track side (for anyone caught between door and train)
          for(const ac of [-(c1-c0)/2+.3,(c1-c0)/2-.3]){const bb=b+s*.185
            put(acc,m.pdWhite,lbox(f,.04,.42,.07,ac,bb,PLAT+.86));put(acc,m.pdWhite,lbox(f,.04,.07,.26,ac+Math.sign(ac)*-.1,bb,PLAT+1.04))}
          // the plinth: a dark recess along the foot
          put(acc,m.black,lbox(f,.35,.05,c1-c0-.02,0,b,PLAT+.025))
        }
        if(a1-a0>3.6){
          for(let u=a0+1.55;u<a1-1.55-.05;u+=2.2){
            const ue=Math.min(a1-1.55,u+2.2),f=midFrame(I.A,I.B,(u+ue)/2),b=line(f)
            panel(u+.02,ue-.02,b,.06,1.24,.07)
          }
        }
      }else{
        const f0=midFrame(I.A,I.B,a0),f1=midFrame(I.A,I.B,a1)
        for(const [ff,a] of [[f0,0],[f1,0]] as [Frame,number][])put(acc,m.alu,lbox(ff,.14,1.38,.14,a,line(ff),PLAT+.69))
        // fixed frames with three bars and a top rail, posts every ~2 m
        const nseg=Math.max(1,Math.round((a1-a0)/2))
        for(let k=0;k<nseg;k++){
          const ua=a0+(a1-a0)*k/nseg,ub=a0+(a1-a0)*(k+1)/nseg,f=midFrame(I.A,I.B,(ua+ub)/2),b=line(f)
          for(const h of [.25,.7,1.15])put(acc,m.alu,lbox(f,.04,.04,ub-ua,0,b,PLAT+h))
          put(acc,m.pdGrey,lbox(f,.1,.06,ub-ua,0,b,PLAT+1.36))
          if(k>0)put(acc,m.alu,lbox(f,.06,1.34,.06,-(ub-ua)/2,b,PLAT+.67))
        }
      }
    }
  }
}

// ---- stairs and escalator from the platform down to the concourse, going down toward Tokyo
function stairs(I:Island,m:Mats,acc:Acc){
  const [su0,su1]=STAIR_U,SW=2.35
  const f=midFrame(I.A,I.B,(su0+su1)/2),Lr=su1-su0
  const drop=PLAT-CONC,nSteps=Math.round(drop/.165),run=Lr-1.6,tread=run/nSteps
  // the stairs: b from -SW to .8 (the escalator beside them, b .95 .. SW)
  for(let i=0;i<nSteps;i++){
    const a=Lr/2-.8-(i+.5)*tread,yTop=PLAT-(i+1)*(drop/nSteps)
    put(acc,m.stairStep,lbox(f,SW+.8,drop/nSteps,tread,a,(-SW+.8)/2,yTop+drop/nSteps/2))
    put(acc,m.nosing,lbox(f,SW+.8,.012,.05,a+tread/2-.03,(-SW+.8)/2,yTop+drop/nSteps+.006))
  }
  // the landing at the foot (concourse) and the escalator as a sloping band
  {
    const a0=Lr/2-.8,a1=a0-run
    const p0=fp(f,a0,1.6,PLAT),p1=fp(f,a1,1.6,CONC)
    const e=new T.BoxGeometry(1.25,.4,Math.hypot(run,drop))
    e.rotateX(Math.atan2(drop,run));const ee=placeIn(e,f,(a0+a1)/2,1.6,(PLAT+CONC)/2)
    put(acc,m.escal,ee);void p0;void p1
    // its balustrades (glass) and handrails
    for(const b of [.95,2.25]){
      const g=new T.BoxGeometry(.03,.9,Math.hypot(run,drop));g.rotateX(Math.atan2(drop,run));put(acc,m.glassRail,placeIn(g,f,(a0+a1)/2,b,(PLAT+CONC)/2+.6))
    }
  }
  // the well's walls down to the concourse and the glass parapets round the opening
  for(const s of [-1,1]){
    put(acc,m.platFace,lbox(f,.2,PLAT-CONC+1.2,Lr,0,s*(SW+.1),(PLAT+CONC)/2-.6))
    put(acc,m.glassRail,lbox(f,.03,1.0,Lr,0,s*(SW+.05),PLAT+.55))
    put(acc,m.alu,lbox(f,.06,.06,Lr,0,s*(SW+.05),PLAT+1.08))
  }
  put(acc,m.glassRail,lbox(f,SW*2,1.0,.03,-Lr/2,0,PLAT+.55))
  put(acc,m.alu,lbox(f,SW*2,.06,.06,-Lr/2,0,PLAT+1.08))
  // the concourse under the platform: a tiled floor, a white ceiling with round lamps
  const cf=midFrame(I.A,I.B,su0-6)
  put(acc,m.tile,lbox(cf,14,.1,26,0,0,CONC-.05))
  put(acc,m.ceiling,lbox(cf,14,.1,26,0,0,DECKY-1.3))
  for(const s of [-1,1])put(acc,m.ceiling,lbox(cf,.2,DECKY-1.3-CONC,26,0,s*7,(DECKY-1.3+CONC)/2))
  put(acc,m.ceiling,lbox(cf,14,DECKY-1.3-CONC,.2,-13,0,(DECKY-1.3+CONC)/2))
  for(let a=-10;a<=10;a+=4)for(const b of [-4,0,4]){const d=new T.CylinderGeometry(.3,.3,.04,16);put(acc,m.lamp,placeIn(d,cf,a,b,DECKY-1.37))}
  // walkways: the stairs (in the track frame's v, u) and the concourse floor
  const c=toTrack(f.x,f.z),vA=c.v+(-SW+.1)*nb(f),vB=c.v+(.7)*nb(f)
  const ua=c.u+(Lr/2-.8)*na(f),ub=c.u+(Lr/2-.8-run)*na(f)
  stairsZ(Math.min(vA,vB),Math.max(vA,vB),ua,ub,PLAT,CONC)
  const cc=toTrack(cf.x,cf.z)
  floor(cc.v-6.5,cc.u-12.5,cc.v+6.5,ub+.5,CONC)
}
const nb=(f:Frame)=>f.nx*N.x+f.nz*N.z      // how b maps onto v (≈ 1)
const na=(f:Frame)=>f.dx*D2().x+f.dz*D2().z
import { D } from './frame'
const D2=()=>D

export function buildStation(L:Lines){
  const g=new T.Group(),acc:Acc=new Map(),m=M()
  const [t1,t2,t3,t4]=L.tracks
  const islands:Island[]=[
    {name:'local',A:t1,B:t2,u0:LOCAL_WEST,u1:LOCAL_U[1],berth:[LOCAL_U[0],LOCAL_U[1]],doors:'smart',cars:10,color:'#f2c51c',code:'JB',num:'25',
      prev:['ひらい','Hirai'],next:['こいわ','Koiwa'],tracks:[1,2],dest:['秋葉原・新宿方面','小岩・船橋・千葉方面']},
    {name:'rapid',A:t3,B:t4,u0:RAPID_U[0],u1:RAPID_U[1],berth:[RAPID_U[0],RAPID_U[1]],doors:'panel',cars:15,color:'#1f4fa8',code:'JO',num:'23',
      prev:['きんしちょう','Kinshichō'],next:['いちかわ','Ichikawa'],tracks:[3,4],dest:['錦糸町・東京・横浜方面','船橋・津田沼・千葉方面']},
  ]
  for(const I of islands)island(I,m,acc,g)
  flush(g,acc)
  g.traverse(o=>{if(o instanceof T.Mesh){o.castShadow=true;o.receiveShadow=true}})
  return g
}
