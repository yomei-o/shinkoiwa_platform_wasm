// The ground: GSI elevation (5 m mesh near the station, 10 m farther out)
// draped with the GSI aerial photo. Along the railway the ground is levelled
// to the trackbed, and blended back into the real terrain.
import * as T from 'three'
import { toTrack } from './frame'

export type Dem={n:number,spacing:number,half:number,h:Float32Array}
export function parseDem(b:ArrayBuffer):Dem{
  const dv=new DataView(b)
  const n=dv.getUint32(4,true),spacing=dv.getFloat32(8,true),half=dv.getFloat32(12,true)
  return {n,spacing,half,h:new Float32Array(b,16,n*n)}
}
function sample(d:Dem,x:number,z:number){
  const fx=(x+d.half)/d.spacing,fz=(z+d.half)/d.spacing
  if(fx<0||fz<0||fx>d.n-1.001||fz>d.n-1.001)return NaN
  const i=Math.floor(fx),j=Math.floor(fz),ax=fx-i,az=fz-j,n=d.n
  const a=d.h[j*n+i],b=d.h[j*n+i+1],c=d.h[(j+1)*n+i],e=d.h[(j+1)*n+i+1]
  return (a*(1-ax)+b*ax)*(1-az)+(c*(1-ax)+e*ax)*az
}

export class Ground {
  base=0
  // The modelled canyon and the levelled railway beds override the DEM (world/build.ts).
  override:((x:number,z:number,h:number)=>number)|null=null
  // Terrain triangles for which this is true are left out (the canyon is modelled).
  hole:((x:number,z:number)=>boolean)|null=null
  constructor(public near:Dem,public far:Dem){}
  raw(x:number,z:number){
    let h=sample(this.near,x,z)
    if(!(h===h))h=sample(this.far,x,z)
    if(!(h===h))h=5
    return h
  }
  // The 5 m DEM in town is lumpy (building edges filtered out, a metre up and down from cell to
  // cell): streets and lots are smoothed (two passes of a 5x5 weighted mean, ~10 m), except
  // where keep() says the real shape matters (the gorge and its banks).
  flatten(keep:(x:number,z:number)=>boolean){
    const d=this.near,n=d.n,R=2
    const fixed=new Uint8Array(n*n)
    for(let j=0;j<n;j++)for(let i=0;i<n;i++)fixed[j*n+i]=keep(-d.half+i*d.spacing,-d.half+j*d.spacing)?1:0
    for(let pass=0;pass<2;pass++){
      const src=d.h.slice()
      for(let j=R;j<n-R;j++)for(let i=R;i<n-R;i++){
        if(fixed[j*n+i])continue
        let a=0,c=0
        for(let dj=-R;dj<=R;dj++)for(let di=-R;di<=R;di++){const k=(j+dj)*n+i+di;if(fixed[k])continue;const w=3-Math.max(Math.abs(di),Math.abs(dj));a+=src[k]*w;c+=w}
        if(c)d.h[j*n+i]=a/c
      }
    }
  }
  height(x:number,z:number){
    const h=this.raw(x,z)
    return this.override?this.override(x,z,h):h
  }
}

function grid(g:Ground,half:number,step:number,hole:number,drop:number){
  const n=Math.round(2*half/step)+1
  const pos=new Float32Array(n*n*3),uv=new Float32Array(n*n*2)
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const x=-half+i*step,z=-half+j*step,k=j*n+i
    let y=g.height(x,z)
    // The far mesh dips under the near one so the two never fight.
    if(hole>0&&Math.abs(x)<hole&&Math.abs(z)<hole)y-=drop
    pos[k*3]=x;pos[k*3+1]=y;pos[k*3+2]=z
    uv[k*2]=i/(n-1);uv[k*2+1]=1-j/(n-1)
  }
  const idx:number[]=[]
  for(let j=0;j<n-1;j++)for(let i=0;i<n-1;i++){
    const a=j*n+i,b=a+1,c=a+n,d=c+1
    if(g.hole){const x=-half+(i+.5)*step,z=-half+(j+.5)*step,e=step*.5
      if(g.hole(x-e,z-e)||g.hole(x+e,z-e)||g.hole(x-e,z+e)||g.hole(x+e,z+e)||g.hole(x,z))continue}
    idx.push(a,c,b,b,c,d)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(pos,3))
  geo.setAttribute('uv',new T.BufferAttribute(uv,2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  return geo
}

// The aerial photo, adjusted on the CPU so WebGL and the software renderer
// see the same thing: its shadows lifted and contrast calmed, and on the
// slopes (where the photo was taken in winter, with snow) a painted forest
// that keeps the photo's light and dark as the canopy's texture.
function hsh(x:number,y:number){const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)}
function vn(x:number,y:number){
  const i=Math.floor(x),j=Math.floor(y);let fx=x-i,fy=y-j;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy)
  const a=hsh(i,j),b=hsh(i+1,j),c=hsh(i,j+1),d=hsh(i+1,j+1)
  return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy
}
const lin=(v:number)=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)}
const srgb=(v:number)=>{v=Math.max(0,Math.min(1,v));return 255*(v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055)}
export function processPhoto(src:CanvasImageSource&{width:number,height:number},half:number,g:Ground){
  const W=src.width,H=src.height
  const c=document.createElement('canvas') as HTMLCanvasElement
  c.width=W;c.height=H
  const ctx=c.getContext('2d')!
  ctx.drawImage(src as CanvasImageSource,0,0)
  const im=ctx.getImageData(0,0,W,H),d=im.data
  const L=new Float32Array(256);for(let i=0;i<256;i++)L[i]=lin(i)
  for(let j=0;j<H;j++){
    for(let i=0;i<W;i++){
      const o=(j*W+i)*4
      let r=L[d[o]],gg=L[d[o+1]],b=L[d[o+2]]
      const l=.2126*r+.7152*gg+.0722*b
      // calmer colour; the bright roofs and lots of an aerial photo pulled down to aged albedos
      r=(l+(r-l)*.8)*.9+.012;gg=(l+(gg-l)*.8)*.9+.013;b=(l+(b-l)*.8)*.9+.013
      const l2=.2126*r+.7152*gg+.0722*b
      if(l2>.1){const k=(.1+(l2-.1)*.35)/l2;r*=k;gg*=k;b*=k}
      // central Tokyo has no bare ground: what is not planting is paved (sidewalks, forecourts,
      // plazas): light concrete pavers, block to block a little different, a trace of the photo
      if(half<1000&&!(gg>r*1.1&&gg>b*1.06&&gg>.02)){
        const x=-half+(i+.5)*2*half/W,z=-half+(j+.5)*2*half/H
        const blk=hsh(Math.floor(x/3),Math.floor(z/3)),v=.95+.1*hsh(i,j)
        const pl=(.2+.035*blk)*v
        r=pl*1.02*.8+r*.2;gg=pl*.8+gg*.2;b=pl*.94*.8+b*.2
      }else if(half<1000&&(()=>{const x=-half+(i+.5)*2*half/W,z=-half+(j+.5)*2*half/H;if(x<-10||x>120||z<-50||z>35)return false;const h=g.height(x,z);return h>4.5&&h<12})()){
        // the left bank's slope down to the Marunouchi Line (the photo): not a lawn but a stepped
        // concrete slope and leaf litter under the trees, clumps of dark shrubs
        const x=-half+(i+.5)*2*half/W,z=-half+(j+.5)*2*half/H
        const v=.85+.3*hsh(i,j),bush=vn(x*.35,z*.35)
        if(bush>.5){r=.034*v;gg=.058*v;b=.022*v}
        else{const st=(Math.floor((g.height(x,z))*2.5)%2)?1:.86;r=.13*st*v;gg=.118*st*v;b=.098*st*v}
      }else if(half<1000){
        // The photo's green between the buildings is mostly the trees over paving: forecourts and
        // sidewalks with planting beds (granite kerbs round them), not lawns. Beds where a slow
        // noise is high, a kerb at their edge, pavers elsewhere.
        const x=-half+(i+.5)*2*half/W,z=-half+(j+.5)*2*half/H
        const bed=vn(x*.22+11,z*.22+5)*.7+vn(x*.6,z*.6)*.3
        const v=.8+.4*hsh(i,j)
        if(bed>.6){r=(.045*.7+r*.3)*v;gg=(.085*.7+gg*.3)*v;b=(.03*.7+b*.3)*v}
        else if(bed>.57){const k=.26*(.95+.1*hsh(i,j));r=k*1.01;gg=k;b=k*.96}
        else{
          const blk=hsh(Math.floor(x/3),Math.floor(z/3)),w2=.95+.1*hsh(i,j)
          const pl=(.2+.035*blk)*w2
          r=pl*1.02*.85+r*.15;gg=pl*.85+gg*.15;b=pl*.94*.85+b*.15
        }
      }
      d[o]=srgb(r);d[o+1]=srgb(gg);d[o+2]=srgb(b);d[o+3]=255
    }
  }
  void half;void g;void hsh;void vn
  ctx.putImageData(im,0,0)
  return c
}
function photoMaterial(c:HTMLCanvasElement,name:string){
  const tex=new T.CanvasTexture(c)
  tex.colorSpace=T.SRGBColorSpace
  tex.anisotropy=8
  tex.name=name
  const m=new T.MeshStandardMaterial({map:tex,roughness:.95,metalness:0})
  // Tree crowns on the forest texels: the WASM renderer does the same per
  // pixel (src/render.cpp canopyShade); here for the WebGL viewer.
  m.userData.canopy=name==="photo_far"   // near the gorge the trees are modelled
  m.onBeforeCompile=s=>{
    s.uniforms.canSun={value:new T.Vector2(-.709,.497)}   // the sun's x,z (src/scene.cpp, day)
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vCanW;')
      .replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvCanW=(modelMatrix*vec4(transformed,1.)).xyz;')
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      varying vec3 vCanW;uniform vec2 canSun;
      float vhash(ivec2 p){
        uint h=uint(p.x)*1597334677u^uint(p.y)*3812015801u;
        h^=h>>16;h*=2246822519u;h^=h>>13;
        return float(h&65535u)/65535.;
      }
      float vnoise(vec2 x){
        vec2 i=floor(x),f=x-i;f=f*f*(3.-2.*f);ivec2 k=ivec2(i);
        float a=vhash(k),b=vhash(k+ivec2(1,0)),c=vhash(k+ivec2(0,1)),d=vhash(k+ivec2(1,1));
        return a+(b-a)*f.x+(c-a)*f.y+(a-b-c+d)*f.x*f.y;
      }`)
    .replace('#include <map_fragment>',`#include <map_fragment>
      {
        vec3 c=diffuseColor.rgb;
        float wg=clamp((c.g-max(c.r,c.b))/(c.g+1e-4)*3.,0.,1.)*clamp((.25-dot(c,vec3(.2126,.7152,.0722)))/.1,0.,1.);
        float footM=length(vViewPosition)*.00055;   // ~ the start view (31 deg, 1000 px)
        float amp=wg*clamp(1.-(footM-1.2)/2.5,0.,1.);
        float g2=(1.-wg)*clamp(1.-(footM-.04)/.5,0.,1.);
        if(g2>0.){   // yards, lots, verges: patches and a fine grit (as render.cpp)
          vec2 p=vCanW.xz;
          float m=vnoise(p*.35+vec2(3,9))*.6+vnoise(p*1.1)*.4;
          float fine=vnoise(p*7.)*.55+vnoise(p*19.+vec2(5,0))*.45;
          float fa=clamp(1.-(footM-.02)/.12,0.,1.);
          diffuseColor.rgb*=1.+((m-.5)*.45+(fine-.5)*.55*fa)*g2;
        }
        if(amp>0.){
          vec2 p=vCanW.xz;
          float n0=vnoise(p*.22);
          float n=.65*n0+.35*vnoise(p*.09+vec2(17,5));
          float lit=vnoise((p+canSun*1.6)*.22)-n0;
          float t=smoothstep(.2,.8,n);
          diffuseColor.rgb*=1.+(max(.15,.4+1.2*t+lit*.9)-1.)*amp;
        }
      }`)
  }
  m.customProgramCacheKey=()=>'canopy'
  return m
}

export function buildGround(g:Ground,nearPhoto:HTMLCanvasElement,farPhoto:HTMLCanvasElement,detail=1){
  const group=new T.Group()
  const far=new T.Mesh(grid(g,3000,25*detail,630,4),photoMaterial(farPhoto,'photo_far'))
  far.receiveShadow=true
  group.add(far)
  const near=new T.Mesh(grid(g,640,2.5*detail,0,0),photoMaterial(nearPhoto,'photo_near'))
  near.receiveShadow=true
  group.add(near)
  return group
}
