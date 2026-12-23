// node data.mjs — fetch the real ground around JR Shin-Koiwa Station (新小岩駅, Katsushika, Tokyo)
// from the Geospatial Information Authority of Japan (GSI tiles, 出典：国土地理院), OpenStreetMap
// (© OpenStreetMap contributors, ODbL) and PLATEAU (国土交通省, CC BY 4.0), and write it in local metres:
// x east, z south, origin at the middle of the station; heights above sea level (T.P.).
//   assets/data/osm.json     buildings (with height / levels), railways, platforms, roads  (Overpass API)
//   assets/data/plateau.json PLATEAU building footprints with measured heights
//   assets/data/dem_far.bin  heights every 8 m over ±3 km   (dem_png z14, DEM10B)
//   assets/data/dem_near.bin heights every 2 m over ±640 m  (dem5a_png z15, 5 m mesh)
//   assets/data/photo_near.jpg, photo_far.jpg  seamlessphoto, on the same square grids
// .bin: 'HDEM' u32 n, f32 spacing, f32 half, then n*n float32 (row = z, from -half).
// Downloads are cached in ../.cache/ (gitignored).
import { createCanvas, loadImage } from '@napi-rs/canvas'
import { VectorTile } from '@mapbox/vector-tile'
import Pbf from 'pbf'
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const here=dirname(fileURLToPath(import.meta.url))
const out=resolve(here,'../assets/data'),cacheRoot=resolve(here,'../.cache'),cache=resolve(cacheRoot,'tiles')
mkdirSync(out,{recursive:true});mkdirSync(cache,{recursive:true})
// The middle of the station (between the two island platforms, at the concourse stairs).
export const LAT0=35.71695,LON0=139.85835
const KX=111320*Math.cos(LAT0*Math.PI/180),KZ=110574
const toLocal=(lat,lon)=>[(lon-LON0)*KX,-(lat-LAT0)*KZ]
const tileOf=(lat,lon,z)=>{const n=2**z;return[(lon+180)/360*n,(1-Math.log(Math.tan(lat*Math.PI/180)+1/Math.cos(lat*Math.PI/180))/Math.PI)/2*n]}
const UA={'User-Agent':'shinkoiwa-scene data bake (https://github.com/yomei-o/shinkoiwa_platform_wasm)'}
const bbox=(hx,hz)=>{const a=hz/KZ,b=hx/KX;return `${(LAT0-a).toFixed(5)},${(LON0-b).toFixed(5)},${(LAT0+a).toFixed(5)},${(LON0+b).toFixed(5)}`}

async function get(url,file){
  const p=resolve(cache,file)
  if(existsSync(p))return readFileSync(p)
  for(let k=0;k<4;k++){
    const r=await fetch(url,{headers:UA})
    if(r.status===404)return null
    if(r.ok){const b=Buffer.from(await r.arrayBuffer());writeFileSync(p,b);await new Promise(s=>setTimeout(s,60));return b}
    await new Promise(s=>setTimeout(s,1000*(k+1)))
  }
  throw Error('fetch failed '+url)
}
const tilesAround=(z,half)=>{
  const [cx,cy]=tileOf(LAT0,LON0,z)
  const m=half/(40075016*Math.cos(LAT0*Math.PI/180)/2**z)
  const r=[]
  for(let y=Math.floor(cy-m);y<=Math.floor(cy+m);y++)for(let x=Math.floor(cx-m);x<=Math.floor(cx+m);x++)r.push([x,y])
  return r
}

// ---- OpenStreetMap (Overpass), cached in .cache/. The public servers are often busy: back off
// and try the mirrors.
const OVERPASS=['https://overpass-api.de/api/interpreter','https://overpass.private.coffee/api/interpreter','https://maps.mail.ru/osm/tools/overpass/api/interpreter']
async function overpass(q,file){
  const p=resolve(cacheRoot,file)
  if(existsSync(p))return JSON.parse(readFileSync(p,'utf8'))
  let wait=5000
  for(let k=0;k<12;k++){
    const url=OVERPASS[k%OVERPASS.length]
    try{
      const r=await fetch(url,{method:'POST',headers:{...UA,'Content-Type':'application/x-www-form-urlencoded'},body:'data='+encodeURIComponent(q)})
      const t=await r.text()
      if(r.ok&&t.trimStart().startsWith('{')){writeFileSync(p,t);return JSON.parse(t)}
      console.log('overpass',url,r.status,'retry in',wait/1000,'s')
    }catch(e){console.log('overpass',url,String(e))}
    await new Promise(s=>setTimeout(s,wait));wait=Math.min(60000,wait*1.6)
  }
  throw Error('overpass failed: '+file)
}
{
  const near=bbox(900,700),blds=bbox(1500,1500)
  const a=await overpass(`[out:json][timeout:120];(way["railway"](${near});way["public_transport"="platform"](${near});way["railway"="platform"](${near});way["highway"](${near});way["man_made"](${near});way["barrier"](${bbox(500,300)});way["waterway"](${blds});way["natural"="water"](${blds});way["leisure"="park"](${near});way["landuse"](${near}););out body;>;out skel qt;`,'osm.json')
  const w=await overpass(`[out:json][timeout:120];(relation["route"~"train|railway"](${bbox(600,300)});relation["natural"="water"](${blds}););out body;>;out skel qt;`,'osm_rel.json')
  const b=await overpass(`[out:json][timeout:180];(way["building"](${blds});relation["building"](${blds});way["building:part"](${blds}););out body;>;out skel qt;`,'osm_bld.json')
  const nodes=new Map(),ways=new Map()
  for(const d of [a,w,b])for(const e of d.elements){if(e.type==='node')nodes.set(e.id,e);else if(e.type==='way'&&(!ways.has(e.id)||e.tags))ways.set(e.id,e)}
  const pts=(wy)=>wy.nodes.map(id=>nodes.get(id)).filter(Boolean).map(n=>{const [x,z]=toLocal(n.lat,n.lon);return [Math.round(x*100)/100,Math.round(z*100)/100]})
  // Which route each railway way belongs to (names only kept for reference; world/osm.ts
  // tells the tracks apart by where they lie).
  const line=new Map()
  for(const r of w.elements)if(r.type==='relation'&&r.tags?.route){
    const nm=r.tags.name??''
    const k=nm.match(/快速/)?'rapid':nm.match(/各駅|緩行|中央・総武|Chūō-Sōbu|Sobu Line \(Local/i)?'local':nm.match(/越中島|貨物|freight/i)?'freight':nm.match(/総武/)?'sobu':null
    if(k)for(const m of r.members)if(m.type==='way'&&!line.has(m.ref))line.set(m.ref,k)
  }
  const num=(s)=>{const v=parseFloat(String(s??'').replace(',','.'));return isFinite(v)?v:null}
  const res={origin:[LAT0,LON0],buildings:[],rails:[],platforms:[],water:[],roads:[],bridges:[],barriers:[],landuse:[]}
  const seen=new Set()
  const addB=(ring,t,id)=>{
    if(ring.length<4)return
    res.buildings.push({id,g:ring,h:num(t.height),lv:num(t['building:levels']),mh:num(t.min_height),ml:num(t['building:min_level']),
      part:!!t['building:part'],k:t.building??t['building:part']})
  }
  for(const e of b.elements){
    if(!e.tags||seen.has(e.type+e.id))continue
    seen.add(e.type+e.id)
    if(e.type==='way'&&(e.tags.building||e.tags['building:part']))addB(pts(e),e.tags,e.id)
    if(e.type==='relation'&&e.tags.building)for(const m of e.members)if(m.role==='outer'&&ways.get(m.ref))addB(pts(ways.get(m.ref)),e.tags,e.id)
  }
  for(const e of ways.values()){
    const t=e.tags;if(!t)continue
    if(t.railway&&['rail','subway','light_rail'].includes(t.railway))
      res.rails.push({id:e.id,line:line.get(e.id)??'other',name:t.name??null,tunnel:!!t.tunnel,bridge:t.bridge??null,layer:num(t.layer),svc:t.service??null,usage:t.usage??null,g:pts(e)})
    if(t.railway==='platform'||t.public_transport==='platform')res.platforms.push({id:e.id,ref:t.ref??null,tunnel:!!t.tunnel,layer:num(t.layer),g:pts(e)})
    if(t.highway)res.roads.push({id:e.id,k:t.highway,name:t.name??null,bridge:t.bridge??null,tunnel:!!t.tunnel,layer:num(t.layer),lanes:num(t.lanes),g:pts(e)})
    if(t.barrier)res.barriers.push({k:t.barrier,g:pts(e)})
    if(t.landuse||t.leisure==='park')res.landuse.push({k:t.landuse??'park',g:pts(e)})
    if((t.waterway||t.natural==='water')&&!t.building)res.water.push({k:t.waterway??'water',g:pts(e)})
  }
  writeFileSync(resolve(out,'osm.json'),JSON.stringify(res))
  console.log('osm.json:',res.buildings.length,'buildings',res.rails.length,'rails',res.platforms.length,'platforms',res.roads.length,'roads',res.water.length,'water')
}

// ---- PLATEAU (国土交通省 Project PLATEAU, 東京都23区 2020, CC BY 4.0): building footprints with
// their measured heights (LiDAR), from the vector tiles Indigo Lab made of the data.
{
  const z=16,res=[]
  const lonOf=(x)=>x/2**z*360-180
  const latOf=(y)=>{const n=Math.PI-2*Math.PI*y/2**z;return 180/Math.PI*Math.atan(.5*(Math.exp(n)-Math.exp(-n)))}
  const R=1500,[x0,y0]=tileOf(LAT0+R/KZ,LON0-R/KX,z),[x1,y1]=tileOf(LAT0-R/KZ,LON0+R/KX,z)
  const seen=new Set()
  for(let y=Math.floor(y0);y<=Math.floor(y1);y++)for(let x=Math.floor(x0);x<=Math.floor(x1);x++){
    const b=await get(`https://indigo-lab.github.io/plateau-tokyo23ku-building-mvt-2020/${z}/${x}/${y}.pbf`,`plateau${z}_${x}_${y}.pbf`)
    if(!b)continue
    const t=new VectorTile(new Pbf(new Uint8Array(b)))   // a copy: pbf reads doubles through the whole buffer
    const l=t.layers.bldg;if(!l)continue
    for(let i=0;i<l.length;i++){
      const f=l.feature(i),h=f.properties.measuredHeight,id=f.properties['建物ID']
      if(!(h>0))continue
      const rings=f.loadGeometry().map(r=>r.map(p=>{const L=toLocal(latOf(y+p.y/f.extent),lonOf(x+p.x/f.extent));return [Math.round(L[0]*100)/100,Math.round(L[1]*100)/100]}))
      const key=id+':'+JSON.stringify(rings[0][0])
      if(seen.has(key))continue
      seen.add(key)
      // outer rings only (holes wind the other way)
      const area=(r)=>{let a=0;for(let k=0;k<r.length-1;k++)a+=r[k][0]*r[k+1][1]-r[k+1][0]*r[k][1];return a}
      const sgn=Math.sign(area(rings[0]))
      for(const r of rings)if(r.length>3&&Math.sign(area(r))===sgn){if(r[0][0]!==r[r.length-1][0]||r[0][1]!==r[r.length-1][1])r.push(r[0]);res.push({id,g:r,h:Math.round(h*10)/10})}
    }
  }
  writeFileSync(resolve(out,'plateau.json'),JSON.stringify({buildings:res}))
  console.log('plateau.json:',res.length,'footprints')
}

// ---- heights
async function dem(z,layer,spacing,half,name){
  const n=Math.round(2*half/spacing)+1
  const tiles=new Map()
  for(const [x,y] of tilesAround(z,half+200)){
    const b=await get(`https://cyberjapandata.gsi.go.jp/xyz/${layer}/${z}/${x}/${y}.png`,`${layer}${z}_${x}_${y}.png`)
    if(!b)continue
    const img=await loadImage(b),c=createCanvas(256,256),g=c.getContext('2d')
    g.drawImage(img,0,0)
    const d=g.getImageData(0,0,256,256).data,h=new Float32Array(256*256)
    for(let i=0;i<256*256;i++){
      const v=d[i*4]*65536+d[i*4+1]*256+d[i*4+2]
      h[i]=v===8388608?NaN:(v<8388608?v:v-16777216)*.01
    }
    tiles.set(x+','+y,h)
  }
  const at=(lat,lon)=>{
    const [fx,fy]=tileOf(lat,lon,z)
    const px=(fx-Math.floor(fx))*256-.5,py=(fy-Math.floor(fy))*256-.5
    let s=0,w=0
    for(const [dx,dy] of [[0,0],[1,0],[0,1],[1,1]]){
      let X=Math.floor(fx)*256+Math.floor(px)+dx,Y=Math.floor(fy)*256+Math.floor(py)+dy
      const t=tiles.get(Math.floor(X/256)+','+Math.floor(Y/256))
      if(!t)continue
      const v=t[(Y%256)*256+(X%256)]
      if(!(v===v))continue
      const wx=dx?px-Math.floor(px):1-(px-Math.floor(px)),wy=dy?py-Math.floor(py):1-(py-Math.floor(py))
      s+=v*wx*wy;w+=wx*wy
    }
    return w>0?s/w:NaN
  }
  const grid=new Float32Array(n*n)
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const X=-half+i*spacing,Z=-half+j*spacing
    grid[j*n+i]=at(LAT0-Z/KZ,LON0+X/KX)
  }
  for(let pass=0;pass<80;pass++){let left=0
    for(let k=0;k<n*n;k++)if(!(grid[k]===grid[k])){let s=0,c=0
      for(const o of [-1,1,-n,n]){const v=grid[k+o];if(v===v){s+=v;c++}}
      if(c)grid[k]=s/c;else left++}
    if(!left)break}
  for(let k=0;k<n*n;k++)if(!(grid[k]===grid[k]))grid[k]=0
  const head=Buffer.alloc(16);head.write('HDEM');head.writeUInt32LE(n,4);head.writeFloatLE(spacing,8);head.writeFloatLE(half,12)
  writeFileSync(resolve(out,name),Buffer.concat([head,Buffer.from(grid.buffer)]))
  let lo=1e9,hi=-1e9;for(const v of grid){lo=Math.min(lo,v);hi=Math.max(hi,v)}
  console.log(name,n+'x'+n,'spacing',spacing,'height',lo.toFixed(1),'..',hi.toFixed(1),'origin',at(LAT0,LON0).toFixed(1))
}
await dem(14,'dem_png',8,3000,'dem_far.bin')
await dem(15,'dem5a_png',2,640,'dem_near.bin')

// ---- aerial photos (seamlessphoto), resampled onto the local square grid.
async function photo(z,half,size,name){
  const tiles=new Map()
  for(const [x,y] of tilesAround(z,half+300)){
    const b=await get(`https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/${z}/${x}/${y}.jpg`,`ph${z}_${x}_${y}.jpg`)
    if(!b)continue
    const img=await loadImage(b),c=createCanvas(256,256),g=c.getContext('2d')
    g.drawImage(img,0,0)
    tiles.set(x+','+y,g.getImageData(0,0,256,256).data)
  }
  const c=createCanvas(size,size),g=c.getContext('2d'),im=g.createImageData(size,size)
  for(let j=0;j<size;j++)for(let i=0;i<size;i++){
    const X=-half+(i+.5)/size*2*half,Z=-half+(j+.5)/size*2*half
    const [fx,fy]=tileOf(LAT0-Z/KZ,LON0+X/KX,z)
    const px=fx*256-.5,py=fy*256-.5,x0=Math.floor(px),y0=Math.floor(py),ax=px-x0,ay=py-y0
    const o=(j*size+i)*4
    for(let k=0;k<3;k++){
      let s=0
      for(const [dx,dy,w] of [[0,0,(1-ax)*(1-ay)],[1,0,ax*(1-ay)],[0,1,(1-ax)*ay],[1,1,ax*ay]]){
        const X2=x0+dx,Y2=y0+dy,t=tiles.get(Math.floor(X2/256)+','+Math.floor(Y2/256))
        s+=(t?t[((Y2%256)*256+(X2%256))*4+k]:128)*w
      }
      im.data[o+k]=s
    }
    im.data[o+3]=255
  }
  g.putImageData(im,0,0)
  writeFileSync(resolve(out,name),c.toBuffer('image/jpeg',85))
  console.log(name,size,'px, ±'+half+' m')
}
await photo(15,3000,2048,'photo_far.jpg')
await photo(18,640,2048,'photo_near.jpg')
