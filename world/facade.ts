// Facade textures for the town's mid-rises, by typology, at true scale: one tile is 4 bays x
// 4 storeys of the kind's module (MODULE), so a building's windows are as big as real ones.
// The alpha channel is a glass mask (0.5 glass, 1 wall; the texture name starts "win:" so the
// C++ renderer keeps it as data): there the renderer draws the room behind the pane (interior
// mapping), blinds and lights, and a reflection whose pane leans a hair differently from its
// neighbours. three.js ignores the alpha (opaque material) and shows the painted glass.
import * as T from 'three'
import { paintPatina, random } from '../scene/kit'

export type FKind='flats'|'office'|'tile'|'panel'|'old'|'hotel'|'grid'|'band'
export const FKINDS:FKind[]=['flats','office','tile','panel','old','hotel','grid','band']
// bay width x storey height (m)
export const MODULE:Record<FKind,[number,number]>={
  flats:[3.4,3.0],office:[3.2,3.9],tile:[2.7,3.3],panel:[3.0,3.1],old:[2.6,3.1],hotel:[2.9,3.05],grid:[3.2,3.8],band:[3.6,3.5],
}
// how many rooms lit (the photo: late afternoon, a few), blinds, room depth in bays
export const WIN:Record<FKind,{lit:number,blind:number,depth:number}>={
  flats:{lit:.06,blind:.55,depth:1.4},office:{lit:.3,blind:.35,depth:2},tile:{lit:.12,blind:.4,depth:1.3},panel:{lit:.1,blind:.5,depth:1.4},
  old:{lit:.12,blind:.45,depth:1.3},hotel:{lit:.14,blind:.7,depth:1.6},grid:{lit:.28,blind:.3,depth:2},band:{lit:.22,blind:.4,depth:1.8},
}

const S=512,B=S/4   // px per tile, per bay / storey

export function facadeTex(kind:FKind,seed:number){
  const c=document.createElement('canvas');c.width=c.height=S
  const m=document.createElement('canvas');m.width=m.height=S
  const g=c.getContext('2d')!,k=m.getContext('2d')!
  const r=random(seed)
  k.fillStyle='#fff';k.fillRect(0,0,S,S)
  // a pane: painted glass (what three.js and the far view show: sky-grey with the room dim
  // behind) and the mask; mullions are drawn over both afterwards
  const pane=(x:number,y:number,w:number,h:number)=>{
    const v=r(),gr=g.createLinearGradient(0,y,0,y+h)
    gr.addColorStop(0,`rgb(${120+v*30|0},${130+v*30|0},${140+v*28|0})`);gr.addColorStop(1,`rgb(${92+v*26|0},${100+v*26|0},${108+v*24|0})`)
    g.fillStyle=gr;g.fillRect(x,y,w,h)
    if(r()<.4){g.fillStyle=`rgba(232,228,216,${.5+r()*.3})`;g.fillRect(x,y,w,h*(.15+r()*.5))}   // a blind
    k.fillStyle='#000';k.fillRect(x,y,w,h)
  }
  const frame=(x:number,y:number,w:number,h:number,col:string)=>{g.fillStyle=col;g.fillRect(x,y,w,h);k.fillStyle='#fff';k.fillRect(x,y,w,h)}
  const noise=(n:number,a:number)=>{for(let i=0;i<n;i++){g.fillStyle=`rgba(${r()<.5?'0,0,0':'255,255,255'},${r()*a})`;g.fillRect(r()*S,r()*S,2,2)}}
  const alu=r()<.5?'#b4b8bb':'#8a8e90'     // the sashes: silver or dark bronze-grey
  if(kind==='flats'){
    // balcony bands: slab edge, a solid or glass balustrade, the recess with full-height sliding
    // doors, partitions between flats, AC units and the odd plant
    g.fillStyle='#ebe8e1';g.fillRect(0,0,S,S);noise(1200,.03)
    const glassRail=seed%2===0
    for(let f=0;f<4;f++){
      const y=f*B
      g.fillStyle='#7d8288';g.fillRect(0,y+8,S,B-44)                  // the recess in shade
      for(let b=0;b<4;b++){
        const x=b*B
        pane(x+12,y+14,B-24,B-62)
        frame(x+B/2-2,y+14,4,B-62,alu);frame(x+12,y+12,B-24,3,alu)
        frame(x,y+8,7,B-40,'#d9d6ce')                                    // the partition
      }
      if(glassRail){g.fillStyle='rgba(168,184,196,.85)';g.fillRect(0,y+B-38,S,32);for(let b=0;b<8;b++){g.fillStyle='#c8ccd0';g.fillRect(b*B/2,y+B-38,2,32)}g.fillStyle='#d4d8dc';g.fillRect(0,y+B-40,S,4)}
      else{g.fillStyle='#f2f0ea';g.fillRect(0,y+B-38,S,32);g.fillStyle='rgba(0,0,0,.06)';for(let b=0;b<4;b++)g.fillRect(b*B,y+B-38,1.5,32)}
      g.fillStyle='rgba(0,0,0,.2)';g.fillRect(0,y+B-38,S,3);g.fillStyle='rgba(0,0,0,.28)';g.fillRect(0,y+B-5,S,5)
      for(let b=0;b<4;b++)if(r()<.5){g.fillStyle='#d2d0c8';g.fillRect(b*B+B-48,y+B-60,34,22);g.fillStyle='#9a9892';g.fillRect(b*B+B-44,y+B-56,14,14)}
    }
  }else if(kind==='office'){
    // ribbon windows between precast spandrels, a mullion every 1.6 m (half a bay)
    g.fillStyle='#e2e0da';g.fillRect(0,0,S,S);noise(1000,.03)
    for(let f=0;f<4;f++){
      const y=f*B,wy=y+B*.3,wh=B*.5
      for(let b=0;b<16;b++){g.fillStyle='rgba(0,0,0,.07)';g.fillRect(b*B/4,y,1.5,wy-y-4);g.fillRect(b*B/4,wy+wh+4,1.5,y+B-wy-wh-4)}
      frame(0,wy-4,S,wh+8,alu)
      for(let b=0;b<8;b++)pane(b*B/2+3,wy+2,B/2-6,wh-4)
      g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,wy-4,S,4)
      g.fillStyle='rgba(255,255,255,.3)';g.fillRect(0,wy+wh+4,S,3)
    }
  }else if(kind==='tile'){
    // brown-beige tiles (45 x 95 mm courses), paired sashes with a transom, a tiled sill band
    g.fillStyle='#d6ccba';g.fillRect(0,0,S,S)
    for(let y=0;y<S;y+=4){g.fillStyle='rgba(0,0,0,.06)';g.fillRect(0,y,S,1)}
    for(let y=0;y<S;y+=4)for(let x=(y/4%2)*5;x<S;x+=10){g.fillStyle='rgba(0,0,0,.035)';g.fillRect(x,y,1,4)}
    for(let i=0;i<3000;i++){const v=r();g.fillStyle=`rgba(${v<.5?'90,70,50':'255,250,240'},${r()*.06})`;g.fillRect(r()*S,(r()*S/4|0)*4,9,3)}
    for(let f=0;f<4;f++){
      const y=f*B,wy=y+B*.26,wh=B*.5
      for(let b=0;b<4;b++){
        const ww=B*.7,x=b*B+(B-ww)/2
        frame(x-4,wy-4,ww+8,wh+8,alu)
        pane(x,wy,ww/2-2,wh*.78);pane(x+ww/2+2,wy,ww/2-2,wh*.78);pane(x,wy+wh*.82,ww,wh*.18)
        g.fillStyle='rgba(20,22,24,.4)';g.fillRect(x,wy,ww,5)
        g.fillStyle='#c8bca6';g.fillRect(x-8,wy+wh+4,ww+16,6)
      }
    }
  }else if(kind==='panel'){
    // big precast panels (a joint grid of 1.5 x 1.55 m), slim tall windows set irregularly,
    // two per bay (the hotel left of the photo)
    g.fillStyle='#e4e2e6';g.fillRect(0,0,S,S);noise(1500,.035)
    for(let x=0;x<S;x+=B/2){g.fillStyle='rgba(0,0,0,.09)';g.fillRect(x,0,1.5,S)}
    for(let y=0;y<S;y+=B/2){g.fillStyle='rgba(0,0,0,.08)';g.fillRect(0,y,S,1.5)}
    for(let f=0;f<4;f++){
      const y=f*B
      for(let b=0;b<4;b++){
        const n=1+(r()<.6?1:0)
        for(let q=0;q<n;q++){
          const ww=B*(.14+r()*.06),x=b*B+B*(n===1?.43:.18+q*.46)+(r()-.5)*6,wy=y+B*.16,wh=B*.68
          frame(x-3,wy-3,ww+6,wh+6,alu);pane(x,wy,ww,wh)
          g.fillStyle='rgba(20,22,24,.35)';g.fillRect(x,wy,ww,6)
        }
      }
    }
  }else if(kind==='old'){
    // 1960s-70s mixed-use: painted render, punched aluminium windows, AC units, louvres, rain lines
    g.fillStyle='#d8d2c6';g.fillRect(0,0,S,S);noise(2500,.05)
    for(let f=0;f<4;f++){
      const y=f*B
      for(let b=0;b<4;b++){
        if(r()<.08)continue
        const ww=B*(.5+r()*.15),x=b*B+(B-ww)/2,wy=y+B*.24,wh=B*.48
        frame(x-4,wy-4,ww+8,wh+8,alu)
        pane(x,wy,ww/2-1.5,wh);pane(x+ww/2+1.5,wy,ww/2-1.5,wh)
        g.fillStyle='rgba(20,22,24,.45)';g.fillRect(x,wy,ww,wh*.14)
        g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x-6,wy+wh+4,ww+12,4)
        if(r()<.35){g.fillStyle='#c4c3bd';g.fillRect(x+ww+8,wy+wh*.55,30,20);g.fillStyle='#8a8985';g.fillRect(x+ww+10,wy+wh*.55+4,12,12)}
        if(r()<.35){const gr=g.createLinearGradient(0,wy+wh,0,wy+wh+44);gr.addColorStop(0,'rgba(70,66,60,.16)');gr.addColorStop(1,'rgba(70,66,60,0)');g.fillStyle=gr;g.fillRect(x+r()*ww,wy+wh+8,2.5,44)}
      }
      g.fillStyle='rgba(60,55,50,.12)';g.fillRect(0,y+B-5,S,5)
    }
  }else if(kind==='hotel'){
    // white, small square rooms' windows in a tight regular grid, a vertical fin between pairs
    g.fillStyle='#f0efea';g.fillRect(0,0,S,S);noise(900,.025)
    for(let f=0;f<4;f++){
      const y=f*B
      for(let b=0;b<4;b++){
        const ww=B*.42,x=b*B+(B-ww)/2,wy=y+B*.3,wh=B*.42
        frame(x-3,wy-3,ww+6,wh+6,'#c0c2c4');pane(x,wy,ww,wh)
        g.fillStyle='rgba(20,22,24,.35)';g.fillRect(x,wy,ww,5);g.fillRect(x,wy,4,wh)
      }
    }
    for(let b=0;b<=4;b+=2){g.fillStyle='rgba(0,0,0,.08)';g.fillRect(b*B-3,0,6,S)}
  }else if(kind==='grid'){
    // dark grey square grid: deep frame of columns and slabs, a full-width window in each cell
    g.fillStyle='#d4d6d8';g.fillRect(0,0,S,S);noise(1200,.04)
    for(let f=0;f<4;f++)for(let b=0;b<4;b++){
      const x=b*B,y=f*B
      pane(x+16,y+14,B-32,B-40)
      frame(x+B/2-2,y+14,4,B-40,'#6a6e72')
      g.fillStyle='rgba(0,0,0,.4)';g.fillRect(x+16,y+14,B-32,6);g.fillRect(x+16,y+14,5,B-40)
      g.fillStyle='rgba(255,255,255,.15)';g.fillRect(x+12,y+B-26,B-24,4)
    }
  }else{
    // 'band': horizontal bands of glass and white aluminium panels, deep sunshade fins at each floor
    g.fillStyle='#eeeeec';g.fillRect(0,0,S,S);noise(800,.025)
    for(let f=0;f<4;f++){
      const y=f*B,wy=y+B*.22,wh=B*.6
      for(let b=0;b<12;b++)pane(b*S/12+2,wy,S/12-4,wh)
      for(let b=0;b<=12;b++)frame(b*S/12-2,wy,4,wh,'#9ea4a8')
      g.fillStyle='rgba(0,0,0,.3)';g.fillRect(0,wy,S,8)
      g.fillStyle='#f6f6f4';g.fillRect(0,y+B-14,S,10);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,y+B-4,S,4)
    }
  }
  paintPatina(g,S,S,{streaks:kind==='old'?.25:kind==='tile'?.12:.05,stains:kind==='old'?.15:.03,cracks:0,seed:seed+3})
  // the mask into the alpha: glass 0.5, wall 1
  const id=g.getImageData(0,0,S,S),md=k.getImageData(0,0,S,S).data
  for(let i=0;i<S*S;i++)id.data[i*4+3]=128+(md[i*4]>>1)
  g.putImageData(id,0,0)
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8
  t.name='win:'+kind+seed;t.premultiplyAlpha=false
  return t
}

// The material userData that turns the renderer's windows on for a facade of this kind.
export function winData(kind:FKind){
  const w=WIN[kind]
  return {winBays:4,winStoreys:4,winLit:w.lit,winBlind:w.blind,winDepth:w.depth}
}
