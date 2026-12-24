// Scanline rasterizer: perspective-correct varyings, 1/w depth, mipmapped
// bilinear textures, a static sun shadow map, exp2 fog and the film tone curve.
#include "shinkoiwa.h"
#include <algorithm>
#include <chrono>
#include <cmath>
#include <cstring>
#include <cstdio>
#include <cstdlib>
#include <array>
#include <memory>
#include <atomic>
#include <condition_variable>
#include <functional>
#include <mutex>
#include <memory>
#include <thread>
#include <string>

namespace tp {

void Frame::resize(int W,int H) {
  if(W==w&&H==h)return;
  w=W;h=H;
  color.assign((size_t)w*h*3,0);
  history.clear();prev.valid=false;
  depth.assign((size_t)w*h,0);
  rgba.assign((size_t)w*h,0);
  amb.assign((size_t)w*h*3,0);nrm.assign((size_t)w*h,0);
  ao.assign((size_t)w*h,1);aoTmp.assign((size_t)w*h,1);
}

namespace {

float g_lodNear=getenv("TP_LOD")?(float)atof(getenv("TP_LOD")):14.f;
bool g_flat=getenv("TP_FLAT")!=nullptr;
bool g_noraster=getenv("TP_NORASTER")!=nullptr;
bool g_noshadow=getenv("TP_NOSHADOW")!=nullptr;
bool g_nospec=getenv("TP_NOSPEC")!=nullptr;
int g_debug=getenv("TP_DEBUG")?atoi(getenv("TP_DEBUG")):0;
float g_lut[256];
struct LutInit{LutInit(){for(int i=0;i<256;i++){float c=i/255.f;g_lut[i]=c<=.04045f?c/12.92f:std::pow((c+.055f)/1.055f,2.4f);}}} g_lutInit;
float g_lin[256];
bool g_noweather=getenv("NOWEATHER")!=nullptr;
struct LinInit{LinInit(){for(int i=0;i<256;i++)g_lin[i]=i/255.f;}} g_linInit;

inline float fastLog2(float x) {
  uint32_t b;memcpy(&b,&x,4);
  float e=(float)(int)((b>>23)&255)-128;
  b=(b&0x7fffff)|0x3f800000;
  float m;memcpy(&m,&b,4);
  return e+(-0.34484843f*m+2.02466578f)*m-0.67487759f;
}

struct Sample{float r,g,b,a;};

inline Sample sampleTex(const Texture& t,float u,float v,float lod) {
  int L=std::clamp((int)(lod+.5f),0,(int)t.mips.size()-1);
  int w=t.mw[L],h=t.mh[L];
  const uint32_t* px=t.mips[L].data();
  if(t.repeatS)u-=std::floor(u);else u=std::clamp(u,0.f,1.f);
  if(t.repeatT)v-=std::floor(v);else v=std::clamp(v,0.f,1.f);
  float fy=(t.flipY?1-v:v)*h-.5f,fx=u*w-.5f;
  int x0=(int)std::floor(fx),y0=(int)std::floor(fy);
  float ax=fx-x0,ay=fy-y0;
  int x1=x0+1,y1=y0+1;
  // u,v are in [0,1] here, so x0 is in [-1,w-1] and x1 in [0,w].
  if(t.repeatS){if(x0<0)x0+=w;if(x1>=w)x1-=w;}else{x0=std::max(x0,0);x1=std::min(x1,w-1);}
  if(t.repeatT){if(y0<0)y0+=h;if(y1>=h)y1-=h;}else{y0=std::max(y0,0);y1=std::min(y1,h-1);}
  if(x0>=w)x0=w-1;if(y0>=h)y0=h-1;
  uint32_t p00=px[y0*w+x0],p10=px[y0*w+x1],p01=px[y1*w+x0],p11=px[y1*w+x1];
  const float* lut=t.srgb?g_lut:g_lin;
  float w00=(1-ax)*(1-ay),w10=ax*(1-ay),w01=(1-ax)*ay,w11=ax*ay;
  Sample s;
  s.r=lut[p00&255]*w00+lut[p10&255]*w10+lut[p01&255]*w01+lut[p11&255]*w11;
  s.g=lut[(p00>>8)&255]*w00+lut[(p10>>8)&255]*w10+lut[(p01>>8)&255]*w01+lut[(p11>>8)&255]*w11;
  s.b=lut[(p00>>16)&255]*w00+lut[(p10>>16)&255]*w10+lut[(p01>>16)&255]*w01+lut[(p11>>16)&255]*w11;
  s.a=((p00>>24)*w00+(p10>>24)*w10+(p01>>24)*w01+(p11>>24)*w11)*(1/255.f);
  return s;
}

// Varyings, all divided by w before interpolation.
enum { A_U,A_V,A_AR,A_AG,A_AB,A_DR,A_DG,A_DB,A_EM,A_LX,A_LY,A_LZ,A_WX,A_WY,A_WZ,A_OC,NA };

// Screen x,y, q=1/w and the source vertex (world position = vertex + offset).
struct SV { float x,y,q; const Vtx* v; };

const int TILE=16;

struct DrawCtx {
  Frame* f;
  const Texture* tex;   // albedo
  const Texture* etex;  // emissive (may equal tex)
  const Shadow* shadow;
  Vec3 emissive,fog,off;
  const float* xm=nullptr;   // a placed car: world = R * local + t (row-major 3x4)
  bool mirror=false;         // the reflection pass: nothing below the water is drawn
  float clipY=-1e9f;
  bool water=false;float time=0;float waterY=0;int matIndex=-1;bool organic=false;float weatherAmt=1;bool glass=false;
  const CityGrid* city=nullptr;
  float fogDensity;
  bool blend,additive,cutout,depthWrite,basic,useShadow;
  float alphaTest,opacity;
  float shadowPerDepth;  // half a pixel's footprint in shadow texels, per metre of depth
  float texelM;          // one shadow texel in metres
  uint8_t dynamic;       // a placed object (the train): no grime, snow
  uint8_t dynBits;       // Frame::dyn for its pixels: 1 moving this frame, 2 standing still
  bool canopy=false;     // forest crowns on the aerial photo
  bool weather=false;    // grime and streaks of age (weatherK)
  float snow=0;bool cleared=false;   // winter: snow on surfaces facing up
  float pixM=0;          // one pixel's footprint in metres, per metre of depth
  // facade windows (Material::winBays...): interior mapping and a per-pane reflection
  bool win=false;float winBays=0,winStoreys=0,winLit=0,winBlind=0,winDepth=1.1f;
  // Per-pixel reflections for smooth surfaces (glass, metal, paint): the sky
  // seen in the mirror direction and the sun's highlight (GGX), as in
  // kamakura_crossing_wasm. Rough surfaces keep their per-vertex light only.
  bool spec=false;
  float rough=1,alpha2=1;
  Vec3 f0,cam;
  bool dbl=false;        // two-sided material
  float metal=0;         // per pixel, a metal's reflection takes the texture's tint
  const Era* era=nullptr;
  // The cars are lit once, under an open sky (scene.cpp). Where they stand, the baked probes
  // say how much of that light really arrives (under the canopy, beside the platform):
  // vertexAttrs scales their ambient light by probe / open sky, and the reflections by the same.
  const GIGrid* gi=nullptr;float gdx=1,gdz=0;
  int y0,y1;            // band rows
  uint8_t* tileDirty;
  int tilesW;
  long long* counters;  // tested, shaded, setups
};

// Tree crowns on the forested slopes (the aerial photo is ~5 m a texel and
// mip-blurred at a distance, so the canopy read as felt): value noise in
// world space, a few metres across, lit tops and dark gaps, with a little
// relief toward the sun. Only on dark green texels; it fades out where a
// pixel covers more than a couple of metres (it would only shimmer).
// viewer/main.ts has the same in GLSL.
// March a reflected ray from P along R through the city grid: the first block it meets
// (its lit colour, with floor lines), or false for the sky.
// One level of the grid walk: cells of size `cell` from x0,z0 (n across), from t0 to t1
// along the ray. visit(ix,iz,tEnter,side) returns true to stop.
template<class F>
static bool gridWalk(float x0,float z0,float cell,int n,Vec3 P,Vec3 R,float t0,float t1,F visit){
  float px=P.x+R.x*t0,pz=P.z+R.z*t0;
  float fx=(px-x0)/cell,fz=(pz-z0)/cell;
  int ix=(int)std::floor(fx),iz=(int)std::floor(fz);
  int sx=R.x>0?1:-1,sz=R.z>0?1:-1;
  float ax=std::fabs(R.x)+1e-9f,az=std::fabs(R.z)+1e-9f;
  float dtx=cell/ax,dtz=cell/az;
  float tx=t0+(R.x>0?ix+1-fx:fx-ix)*cell/ax,tz=t0+(R.z>0?iz+1-fz:fz-iz)*cell/az;
  float t=t0;int side=-1;
  for(int k=0;k<256&&t<t1;k++){
    if(ix<0||iz<0||ix>=n||iz>=n)return false;
    float tn=std::min(std::min(tx,tz),t1);
    if(visit(ix,iz,t,tn,side))return true;
    if(tx<tz){t=tx;tx+=dtx;ix+=sx;side=0;}else{t=tz;tz+=dtz;iz+=sz;side=1;}
  }
  return false;
}
// March a reflected ray from P along R through the city grid: the first block it meets
// (its lit colour, with floor lines), or false for the sky. Blocks of 8x8 cells keep
// their tallest top, so the walk skips open air quickly.
static bool cityHit(const CityGrid& G,const Era& e,Vec3 P,Vec3 N,Vec3 R,Vec3& out,float& dist){
  // start a cell and more out from the wall: its own cells are not a neighbour
  {float nl=std::sqrt(N.x*N.x+N.z*N.z);if(nl>.3f){P.x+=N.x/nl*G.cell*1.3f;P.z+=N.z/nl*G.cell*1.3f;}}
  float hl=std::sqrt(R.x*R.x+R.z*R.z);
  if(hl<1e-3f)return false;
  // where the ray leaves the height range [0,maxH]
  float tEnd=900;
  if(R.y>1e-4f)tEnd=std::min(tEnd,(G.maxH-P.y)/R.y);
  else if(R.y<-1e-4f)tEnd=std::min(tEnd,-P.y/R.y);
  if(tEnd<=0)return false;
  const int B=CityGrid::B,nb=G.n/B;
  int hx=0,hz=0,hside=0;float ht=0;
  bool hit=gridWalk(G.x0,G.z0,G.cell*B,nb,P,R,0,tEnd,[&](int bx,int bz,float ta,float tb,int){
    float ylo=P.y+R.y*(R.y>0?ta:tb);
    if(ylo>=G.bmax[(size_t)bz*nb+bx])return false;
    return gridWalk(G.x0,G.z0,G.cell,G.n,P,R,ta,tb,[&](int ix,int iz,float a,float,int sd){
      float y=P.y+R.y*a;
      if(G.h[(size_t)iz*G.n+ix]>y&&sd>=0){hx=ix;hz=iz;ht=a;hside=sd;return true;}
      return false;
    });
  });
  if(!hit)return false;
  float y=P.y+R.y*ht;
  uint32_t c=G.col[(size_t)hz*G.n+hx];
  Vec3 alb{(c&255)/255.f,((c>>8)&255)/255.f,((c>>16)&255)/255.f};
  int sx=R.x>0?1:-1,sz=R.z>0?1:-1;
  {
    // The 5 m cells would mirror as a mosaic of square patches: blend the colour across to
    // the neighbouring cell along the wall that was hit (linear over each cell), so a facade
    // mirrors as one surface.
    float px=P.x+R.x*ht,pz=P.z+R.z*ht;
    float f=hside==0?(pz-G.z0)/G.cell-hz-.5f:(px-G.x0)/G.cell-hx-.5f;
    int nx2=hx,nz2=hz;if(hside==0)nz2+=f>0?1:-1;else nx2+=f>0?1:-1;
    if(nx2>=0&&nz2>=0&&nx2<G.n&&nz2<G.n&&G.h[(size_t)nz2*G.n+nx2]>y){
      uint32_t c2=G.col[(size_t)nz2*G.n+nx2];
      float wq=std::fabs(f);
      alb=alb*(1-wq)+Vec3((c2&255)/255.f,((c2>>8)&255)/255.f,((c2>>16)&255)/255.f)*wq;
      if((c>>24)!=(c2>>24))c=(wq>.5f?c2:c);
    }
  }
  Vec3 n=hside==0?Vec3((float)-sx,0,0):Vec3(0,0,(float)-sz);
  float ndl=std::max(0.f,n.x*e.sun.x+n.z*e.sun.z);
  Vec3 lit=alb*(e.skyUp*.5f)+Vec3(alb.x*e.sunPower.x,alb.y*e.sunPower.y,alb.z*e.sunPower.z)*(ndl*.22f);
  // rows of windows: the floor slabs light, the glazing darker (a glass tower mirrors the sky)
  float fl=y/3.7f-std::floor(y/3.7f);
  float win=fl<.28f?1.f:(c>>24)?.75f:.6f;
  out=lit*win;dist=ht;
  return true;
}
inline float sstepR(float a,float b,float x){float t=std::clamp((x-a)/(b-a),0.f,1.f);return t*t*(3-2*t);}
inline float vhash(int i,int j){
  uint32_t h=(uint32_t)i*1597334677u^(uint32_t)j*3812015801u;
  h^=h>>16;h*=2246822519u;h^=h>>13;
  return (h&65535)/65535.f;
}
inline float vnoise(float x,float y){
  float fi=std::floor(x),fj=std::floor(y);
  int i=(int)fi,j=(int)fj;
  float fx=x-fi,fy=y-fj;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);
  float a=vhash(i,j),b=vhash(i+1,j),c=vhash(i,j+1),d=vhash(i+1,j+1);
  return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy;
}
inline float canopyShade(float x,float z,float sx,float sz,float r,float g,float b,float footM){
  float wg=std::clamp((g-std::max(r,b))/(g+1e-4f)*3,0.f,1.f)*std::clamp((.25f-(r*.2126f+g*.7152f+b*.0722f))/.1f,0.f,1.f);
  float amp=wg*std::clamp(1-(footM-1.2f)/2.5f,0.f,1.f);
  // Everything else on the photo near the camera (yards, lots, verges, which the 0.6 m texels
  // smear): patches of a few metres and a fine grain of gravel and grit.
  float g2=(1-wg)*std::clamp(1-(footM-.04f)/.5f,0.f,1.f);
  float gk=1;
  if(g2>0){
    float m=vnoise(x*.35f+3,z*.35f+9)*.6f+vnoise(x*1.1f,z*1.1f)*.4f;
    float fine=vnoise(x*7.f,z*7.f)*.55f+vnoise(x*19.f+5,z*19.f)*.45f;
    float fa=std::clamp(1-(footM-.02f)/.12f,0.f,1.f);
    gk=1+((m-.5f)*.25f+(fine-.5f)*.35f*fa)*g2;
  }
  if(amp<=0)return gk;
  float n=.65f*vnoise(x*.22f,z*.22f)+.35f*vnoise(x*.09f+17,z*.09f+5);
  float lit=vnoise((x+sx*1.6f)*.22f,(z+sz*1.6f)*.22f)-vnoise(x*.22f,z*.22f);
  float t=std::clamp((n-.2f)/.6f,0.f,1.f);t=t*t*(3-2*t);
  float f=.4f+1.2f*t+lit*.9f;
  return 1+(std::max(.15f,f)-1)*amp;
}

// Age on every built surface (world/gi.ts does the same in GLSL): grime blotches of a metre or
// two and smaller, and on walls rain streaks running down; darker and a little browner.
inline float weatherK(float x,float y,float z,Vec3 n){
  float vert=1-std::fabs(n.y);
  float a=std::fabs(n.x)>std::fabs(n.z)?z:x;
  float px=vert>.5f?a:x,py=vert>.5f?y:z;
  float g=vnoise(px*.7f,py*.7f)*.6f+vnoise(px*2.3f+17,py*2.3f+3)*.4f;
  // (gentle: strong blotches read as CG noise, the photo's concrete is evenly aged)
  float k=.95f-.2f*sstepR(.45f,.85f,g);
  if(vert>.5f){float st=vnoise(a*3.5f,y*.35f+5);k*=1-.22f*sstepR(.5f,.9f,st)*vert;}
  return k;
}

inline float shadowTap(const Shadow& s,float lx,float ly,float z) {
  float fx=lx-.5f,fy=ly-.5f;
  int x0=(int)std::floor(fx),y0=(int)std::floor(fy);
  if(x0<0||y0<0||x0+1>=s.w||y0+1>=s.h)return 1;
  float ax=fx-x0,ay=fy-y0;
  const float* d=&s.depth[(size_t)y0*s.w+x0];
  float l00=z<=d[0],l10=z<=d[1],l01=z<=d[s.w],l11=z<=d[s.w+1];
  return (l00*(1-ax)+l10*ax)*(1-ay)+(l01*(1-ax)+l11*ax)*ay;
}

// Soft PCF like the original (radius 1.58 texels): four bilinear taps. The
// spread grows with the pixel's footprint so distant sun stripes are averaged
// instead of aliasing into crawling bands when the camera moves.
inline float shadowAt(const Shadow& s,float lx,float ly,float lz,float spread) {
  float z=lz-.035f;
  float r=std::max(.8f,spread);
  return .25f*(shadowTap(s,lx-r,ly-r,z)+shadowTap(s,lx+r,ly-r,z)+shadowTap(s,lx-r,ly+r,z)+shadowTap(s,lx+r,ly+r,z));
}


inline Vec3 xfPoint(const DrawCtx& c,float x,float y,float z){
  if(c.xm){const float* m=c.xm;return {m[0]*x+m[1]*y+m[2]*z+m[3],m[4]*x+m[5]*y+m[6]*z+m[7],m[8]*x+m[9]*y+m[10]*z+m[11]};}
  return {x+c.off.x,y+c.off.y,z+c.off.z};
}
inline Vec3 xfDir(const float* m,Vec3 n){
  if(!m)return n;
  return {m[0]*n.x+m[1]*n.y+m[2]*n.z,m[4]*n.x+m[5]*n.y+m[6]*n.z,m[8]*n.x+m[9]*n.y+m[10]*n.z};
}
inline void vertexAttrs(const DrawCtx& c,const Vtx& v,float q,float* a) {
  const float k=q*(1/2048.f);
  a[A_U]=v.u*q;a[A_V]=v.v*q;
  a[A_AR]=v.amb[0]*k;a[A_AG]=v.amb[1]*k;a[A_AB]=v.amb[2]*k;
  a[A_DR]=v.dir[0]*k;a[A_DG]=v.dir[1]*k;a[A_DB]=v.dir[2]*k;
  a[A_EM]=v.em*k;
  const float* m=c.shadow->m;
  // Normal offset: lift the lookup off the surface by about the filter
  // footprint, so the soft PCF taps never land inside the receiver itself.
  Vec3 n=xfDir(c.xm,octDecode(v.nrm));
  if(c.xm&&!c.basic){
    // a placed car: the sun's angle with its normal as it stands now (scene.cpp left it out)
    float ndl=dot(n,c.era->sun);
    if(c.dbl)ndl=std::fabs(ndl)*(ndl>0?1:.55f);
    ndl=std::max(0.f,ndl);
    a[A_DR]*=ndl;a[A_DG]*=ndl;a[A_DB]*=ndl;
  }
  float off=(1.2f+std::max(.8f,c.shadowPerDepth/q))*c.texelM;
  Vec3 P=xfPoint(c,v.x,v.y,v.z);
  float x=P.x+n.x*off,y=P.y+n.y*off,z=P.z+n.z*off;
  a[A_LX]=(m[0]*x+m[1]*y+m[2]*z+m[3])*q;
  a[A_LY]=(m[4]*x+m[5]*y+m[6]*z+m[7])*q;
  a[A_LZ]=(m[8]*x+m[9]*y+m[10]*z+m[11])*q;
  a[A_WX]=P.x*q;a[A_WY]=P.y*q;a[A_WZ]=P.z*q;
  float oc=1;
  if(c.gi){
    float in;
    Vec3 g=c.gi->sample(P,n,c.gdx,c.gdz,in);
    if(in>0){
      const Vec3* O=c.era->openIrr;
      float wx=n.x*n.x,wy=n.y*n.y,wz=n.z*n.z;
      Vec3 o=O[n.x>=0?0:1]*wx+O[n.y>=0?2:3]*wy+O[n.z>=0?4:5]*wz;
      auto rt=[&](float gg,float oo){return std::clamp(gg/std::max(1e-4f,oo),.04f,1.1f);};
      float kr=1+(rt(g.x,o.x)-1)*in,kg=1+(rt(g.y,o.y)-1)*in,kb=1+(rt(g.z,o.z)-1)*in;
      a[A_AR]*=kr;a[A_AG]*=kg;a[A_AB]*=kb;
      oc=kr*.2126f+kg*.7152f+kb*.0722f;
    }
  }
  a[A_OC]=oc*q;
}

void rasterTri(DrawCtx& c,const SV& v0,const SV& v1,const SV& v2) {
  Frame& f=*c.f;
  const int W=f.w;
  // Plane set-up in double, anchored inside the screen: a triangle cut by the near plane can
  // have a vertex tens of thousands of pixels away, and a long thin one (an overhead wire, a
  // rail, a beam) has an area that is a small difference of huge products. In float its depth
  // plane came out wrong by a factor of ten in places (stray dots, false stripes under beams).
  // (from tokyo_platform_wasm eed8a74)
  const double x0=v0.x,y0=v0.y,x1=v1.x,y1=v1.y,x2=v2.x,y2=v2.y;
  const double area=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);
  if(std::fabs(area)<1e-8)return;
  const SV* s[3]={&v0,&v1,&v2};
  if(s[0]->y>s[1]->y)std::swap(s[0],s[1]);
  if(s[1]->y>s[2]->y)std::swap(s[1],s[2]);
  if(s[0]->y>s[1]->y)std::swap(s[0],s[1]);
  int yStart=std::max(c.y0,(int)std::ceil(s[0]->y-.5f));
  int yEnd=std::min(c.y1,(int)std::ceil(s[2]->y-.5f));
  if(yStart>=yEnd)return;
  const double ia=1/area;
  // Reference point for the plane equations near the pixels drawn; values are taken at the
  // start of each row span (in double) and stepped across it.
  const double xr=W*.5,yr=(yStart+yEnd)*.5;
  auto grad=[&](double a0,double a1,double a2,double& gx,double& gy,double& ar){
    gx=((a1-a0)*(y2-y0)-(a2-a0)*(y1-y0))*ia;
    gy=((a2-a0)*(x1-x0)-(a1-a0)*(x2-x0))*ia;
    ar=a0+gx*(xr-x0)+gy*(yr-y0);
  };
  double gqx,gqy,qr;grad(v0.q,v1.q,v2.q,gqx,gqy,qr);
  const float qdx=(float)gqx,qdy=(float)gqy;
  // Attributes only once a pixel survives the depth test: most triangles
  // behind the platform walls never get that far.
  double gax[NA],gay[NA],gar[NA];
  float adx[NA],ady[NA],aRow[NA];   // aRow: attributes at the first pixel of this row's span
  bool setup=false;
  int rowSet=-1;
  const Texture* tex=c.tex;
  const Texture* etex=c.etex;
  float tw=tex?(float)tex->w:0,th=tex?(float)tex->h:0;
  bool hasEm=c.emissive.x>0||c.emissive.y>0||c.emissive.z>0;
  const Vec3 triN=c.spec?xfDir(c.xm,octDecode(v0.v->nrm)):Vec3();
  // Facade windows: this wall's frame (outward normal, the horizontal axis along which u
  // grows), the size of one cell (bay x storey) in metres from the uv's slope over the wall.
  Vec3 fN,wT;float wSu=1,wSv=1,wBay=3,wStorey=3.5f;int wSeed=0;bool winOK=false;
  if(c.win){
    Vec3 p0=xfPoint(c,v0.v->x,v0.v->y,v0.v->z),p1=xfPoint(c,v1.v->x,v1.v->y,v1.v->z),p2=xfPoint(c,v2.v->x,v2.v->y,v2.v->z);
    Vec3 n=cross(p1-p0,p2-p0);float nl=std::sqrt(dot(n,n));
    if(nl>1e-8f){
      n=n*(1/nl);if(dot(n,octDecode(v0.v->nrm))<0)n=n*-1;
      if(std::fabs(n.y)<.5f){
        fN=normalize(Vec3(n.x,0,n.z));wT=Vec3(fN.z,0,-fN.x);
        float s0=dot(p0,wT),a11=dot(p1,wT)-s0,a21=dot(p2,wT)-s0,a12=p1.y-p0.y,a22=p2.y-p0.y,det=a11*a22-a12*a21;
        if(std::fabs(det)>1e-6f){
          float du1=v1.v->u-v0.v->u,du2=v2.v->u-v0.v->u,dv1=v1.v->v-v0.v->v,dv2=v2.v->v-v0.v->v;
          float dus=(du1*a22-du2*a12)/det,dvt=(a11*dv2-a21*dv1)/det;
          if(std::fabs(dus)>1e-5f&&std::fabs(dvt)>1e-5f){
            wSu=dus>0?1.f:-1.f;wSv=dvt>0?1.f:-1.f;wBay=1/(std::fabs(dus)*c.winBays);wStorey=1/(std::fabs(dvt)*c.winStoreys);winOK=true;
            wSeed=(int)(std::lround(std::atan2(fN.z,fN.x)*40)*131+std::lround(dot(p0,fN)*3)*17)&4095;
          }
        }
      }
    }
  }
  const Vec3 wN=(c.weather||c.snow>0)?(c.xm?normalize(xfDir(c.xm,octDecode(v0.v->nrm))):octDecode(v0.v->nrm)):Vec3();
  const uint16_t carNrm=c.xm?std::max<uint16_t>(1,octEncode(normalize(xfDir(c.xm,octDecode(v0.v->nrm))))):0;
  float fd2=c.fogDensity*c.fogDensity;
  float* depth=f.depth.data();
  long long tested=0,shaded=0;
  for(int y=yStart;y<yEnd;y++){
    float py=y+.5f;
    auto xAt=[&](const SV* a,const SV* b){
      float t=(py-a->y)/(b->y-a->y);
      return a->x+(b->x-a->x)*t;
    };
    float xa=xAt(s[0],s[2]);
    float xb=py<s[1]->y?xAt(s[0],s[1]):xAt(s[1],s[2]);
    if(xa>xb)std::swap(xa,xb);
    int xs=std::max(0,(int)std::ceil(xa-.5f)),xe=std::min(W,(int)std::ceil(xb-.5f));
    if(xs>=xe)continue;
    const float pxs=xs+.5f;
    const float qs=(float)(qr+gqx*(pxs-xr)+gqy*(py-yr));
    size_t row=(size_t)y*W;
    uint8_t* dirtyRow=c.tileDirty+(size_t)(y/TILE)*c.tilesW;
    tested+=xe-xs;
    for(int x=xs;x<xe;x++){
      size_t i=row+x;
      float px=x+.5f;
      float q=qs+qdx*(px-pxs);
      if(!(q>depth[i]&&q>0))continue;
      shaded++;
      if(g_flat){depth[i]=q;dirtyRow[x/TILE]=1;continue;}
      if(!setup){
        float A[3][NA];
        vertexAttrs(c,*v0.v,v0.q,A[0]);vertexAttrs(c,*v1.v,v1.q,A[1]);vertexAttrs(c,*v2.v,v2.q,A[2]);
        for(int k=0;k<NA;k++){grad(A[0][k],A[1][k],A[2][k],gax[k],gay[k],gar[k]);adx[k]=(float)gax[k];ady[k]=(float)gay[k];}
        setup=true;
        c.counters[2]++;
      }
      if(rowSet!=y){
        for(int k=0;k<NA;k++)aRow[k]=(float)(gar[k]+gax[k]*(pxs-xr)+gay[k]*(py-yr));
        rowSet=y;
      }
      float a[NA];
      for(int k=0;k<NA;k++)a[k]=aRow[k]+adx[k]*(px-pxs);
      float w=1/q;
      if(c.mirror&&a[A_WY]*w<c.clipY)continue;
      float r=1,g=1,b=1,al=1;
      float er=1,eg=1,eb=1,lodK=0;
      if(tex){
        float u=a[A_U]*w,v=a[A_V]*w;
        // Screen derivatives of u,v from the plane gradients.
        float w2=w*w;
        float dudx=(adx[A_U]*q-a[A_U]*qdx)*w2*tw,dvdx=(adx[A_V]*q-a[A_V]*qdx)*w2*th;
        float dudy=(ady[A_U]*q-a[A_U]*qdy)*w2*tw,dvdy=(ady[A_V]*q-a[A_V]*qdy)*w2*th;
        float rho=std::max(dudx*dudx+dvdx*dvdx,dudy*dudy+dvdy*dvdy);
        float lod=rho>1?.5f*fastLog2(rho):0;
        Sample t=sampleTex(*tex,u,v,lod);lodK=lod;
        r=t.r;g=t.g;b=t.b;al=t.a;
        if(etex==tex){er=r;eg=g;eb=b;}
        else if(etex){Sample e=sampleTex(*etex,u,v,lod);er=e.r;eg=e.g;eb=e.b;}
      }
      if(c.cutout&&al<c.alphaTest)continue;
      if(c.weather){
        float k=1-(1-weatherK(a[A_WX]*w,a[A_WY]*w,a[A_WZ]*w,wN))*c.weatherAmt;
        float t=std::min(1.f,(1-k)*2.2f);
        r*=k;g*=k*(1-.07f*t);b*=k*(1-.18f*t);
      }
      if(c.canopy){
        float k=canopyShade(a[A_WX]*w,a[A_WZ]*w,c.era->sun.x,c.era->sun.z,r,g,b,w*c.pixM);
        r*=k;g*=k;b*=k;
      }
      float cr,cg,cb;
      if(g_debug==1){float* o=&f.color[i*3];o[0]=r*.18f;o[1]=g*.18f;o[2]=b*.18f;depth[i]=q;f.nrm[i]=0;continue;}
      if(g_debug==4){if(getenv("TP_PIX")){int px,py;sscanf(getenv("TP_PIX"),"%d,%d",&px,&py);if(px==x&&py==y)fprintf(stderr,"material %d at %.1f %.1f %.1f\n",c.matIndex,a[A_WX]*w,a[A_WY]*w,a[A_WZ]*w);}}
      if(g_debug==3){float* o=&f.color[i*3];unsigned h=(unsigned)(size_t)c.tex*2654435761u;o[0]=(h&255)/255.f*.3f;o[1]=((h>>8)&255)/255.f*.3f;o[2]=((h>>16)&255)/255.f*.3f;depth[i]=q;f.nrm[i]=0;continue;}
      if(g_debug==2){float* o=&f.color[i*3];o[0]=a[A_AR]*w;o[1]=a[A_AG]*w;o[2]=a[A_AB]*w;depth[i]=q;f.nrm[i]=0;continue;}
      if(c.water){
        // The river: a dark, murky body lit by the sky, and the mirror (the reflection
        // pass, composited later) by Fresnel. Wind ripples tilt the normal a little.
        float wx=a[A_WX]*w,wz=a[A_WZ]*w,t=c.time;
        float nx=(vnoise(wx*.8f+t*.25f,wz*.8f)-.5f)*.05f+(vnoise(wx*2.7f,wz*2.7f-t*.4f)-.5f)*.03f+(vnoise(wx*7.f+t,wz*7.f)-.5f)*.012f;
        float nz=(vnoise(wx*.8f+31,wz*.8f+t*.2f)-.5f)*.05f+(vnoise(wx*2.7f+5,wz*2.7f+t*.35f)-.5f)*.03f+(vnoise(wx*7.f+9,wz*7.f-t)-.5f)*.012f;
        Vec3 V=normalize(c.cam-Vec3(wx,c.waterY,wz));
        float NdV=std::max(.05f,V.y+nx*V.x+nz*V.z);
        float F=.02f+.98f*std::pow(1-NdV,5.f);
        // A calm, murky river: an even mirror over a dark body, as in the three.js page
        // (its Reflector: mix(body, reflection*0x9aa3a0, .82)); Fresnel only adds a little.
        float mir=std::min(.9f,.82f+F*.3f);
        cr=r*a[A_AR]*w*(1-mir);cg=g*a[A_AG]*w*(1-mir);cb=b*a[A_AB]*w*(1-mir);
        float fogF=1-std::exp(-fd2*w*w);
        float* o=&f.color[i*3];
        o[0]=cr+(c.fog.x-cr)*fogF;o[1]=cg+(c.fog.y-cg)*fogF;o[2]=cb+(c.fog.z-cb)*fogF;
        depth[i]=q;dirtyRow[x/TILE]=1;f.dyn[i]=0;f.nrm[i]=0;
        f.waterF[i]=mir*(1-fogF);
        // the reflected image shifts with the slope, more where the water is near
        float k=std::min(40.f,6.f*f.h/std::max(4.f,w))*1.f;
        f.waterOff[i*2]=(int16_t)std::lround(nx*k*.8f);f.waterOff[i*2+1]=(int16_t)std::lround(nz*k*.8f);
        continue;
      }
      if(c.basic){cr=r*a[A_AR]*w;cg=g*a[A_AG]*w;cb=b*a[A_AB]*w;}
      else{
        float sh=c.useShadow&&!g_noshadow?shadowAt(*c.shadow,a[A_LX]*w,a[A_LY]*w,a[A_LZ]*w,w*c.shadowPerDepth):1;
        cr=r*(a[A_AR]+a[A_DR]*sh)*w;
        cg=g*(a[A_AG]+a[A_DG]*sh)*w;
        cb=b*(a[A_AB]+a[A_DB]*sh)*w;
        if(c.spec){
          Vec3 N=triN;
          Vec3 P{a[A_WX]*w,a[A_WY]*w,a[A_WZ]*w};
          Vec3 Vv=normalize(c.cam-P);
          float NdV=dot(N,Vv);
          if(NdV<0){N=N*-1;NdV=-NdV;}
          if(c.glass&&std::fabs(N.y)<.5f){
            // Every pane of a curtain wall sits a hair off true and bows a little (the mirrored
            // blocks and clouds break up pane by pane, as on a real tower).
            Vec3 Tt=normalize(Vec3(N.z,0,-N.x));
            float uq=dot(P,Tt)*(1/1.5f),vq=P.y*(1/1.95f);
            float fu=std::floor(uq),fv=std::floor(vq);int iu=(int)fu,iv=(int)fv;
            // small: the image stays continuous, slightly wavy over tens of metres, and steps
            // only a little at the joints
            float hz=dot(P,Tt);
            float ju=(vhash(iu*13+7,iv*29+3)-.5f)*.01f+(uq-fu-.5f)*.006f+.012f*std::sin(hz*.23f+P.y*.11f)+.006f*std::sin(hz*.61f-P.y*.37f);
            float jv=(vhash(iu*31+5,iv*17+11)-.5f)*.008f+(vq-fv-.5f)*.005f+.008f*std::sin(P.y*.29f+hz*.13f);
            N=normalize(N+Tt*ju+Vec3(0,jv,0));NdV=std::max(.02f,dot(N,Vv));
          }
          // Only near-mirror surfaces: the vertex light already carries a rough sheen.
          float rw=std::clamp((.35f-c.rough)*4.f,0.f,1.f)*.8f;
          // curtain walls: the panes mirror the sky, the mullions and spandrels much less
          if(c.glass)rw=1;
          if(rw>0){
            Vec3 R=N*(2*NdV)-Vv;
            Vec3 env=c.era->sky.at(normalize(R),c.era->sun);
            float m=std::max(env.x,std::max(env.y,env.z));
            if(m>3)env=env*(3/m);
            if(R.y<0)env=env*std::max(.25f,1+R.y*3);   // below the horizon: the ground, darker
            if(c.glass){
              // A curtain wall mirrors the clouds and the blocks round it: the sharp cloud
              // layer over the sky, then the ray marched through the city grid.
              Vec3 Rn=normalize(R);
              const Sky& sky=c.era->sky;
              if(sky.hasClouds()&&Rn.y>0){
                Vec3 Lc;float A=sky.cloudAt(Rn,c.era->sun,Lc);
                if(A>0){float el=std::asin(Rn.y);float k=1-sstepR(sky.ce1-.06f,sky.ce1,el);env=env*(1-A*k)+Lc*k;}
              }
              Vec3 hc;float hd;
              static const bool noCity=getenv("TP_NOCITY")!=nullptr;
              if(!noCity&&c.city&&c.city->ok()&&cityHit(*c.city,*c.era,P,N,Rn,hc,hd)){
                float haze=1-std::exp(-hd*.0016f);
                env=hc+(c.fog-hc)*haze;
              }
            }
            float fw=std::pow(1-NdV,5.f)*(1-c.rough)*(1-c.rough);
            if(c.glass){
              // Coated curtain-wall glass: a strong mirror (~0.25 face-on, Fresnel to 1) tinted by
              // the glass, over a dim interior; the mullions and spandrels keep their paint.
              float pane=1-std::clamp((r*.2126f+g*.7152f+b*.0722f)*6.f,0.f,.85f);
              // the glass's tone: the vertex keeps it under an open sky (scene.cpp)
              const Vec3& su=c.era->skyUp;
              Vec3 tone{a[A_AR]*w/(su.x*.5f+1e-4f),a[A_AG]*w/(su.y*.5f+1e-4f),a[A_AB]*w/(su.z*.5f+1e-4f)};
              float mx=std::max(tone.x,std::max(tone.y,tone.z))+1e-4f;
              float tl=tone.x*.2126f+tone.y*.7152f+tone.z*.0722f;
              float tb=std::clamp(.2f+tl*1.5f,.2f,1.15f);   // dark coated glass reflects less
              Vec3 tint{(.5f+.5f*tone.x/mx)*tb,(.5f+.5f*tone.y/mx)*tb,(.5f+.5f*tone.z/mx)*tb};
              float kk=(.35f+.65f*std::pow(1-NdV,4.f))*pane;
              cr=cr*(1-.85f*pane)+env.x*kk*tint.x;cg=cg*(1-.85f*pane)+env.y*kk*tint.y;cb=cb*(1-.85f*pane)+env.z*kk*tint.z;
            }else{
            // a metal mirrors in its own colour (F0 = its albedo, the texture's too); a car's
            // reflection is darkened where the probes say the sky is hidden (the canopy)
            Vec3 F=c.f0;
            if(c.metal>0)F={.04f+(F.x*r-.04f)*c.metal,.04f+(F.y*g-.04f)*c.metal,.04f+(F.z*b-.04f)*c.metal};
            if(c.gi){float oc=std::clamp(a[A_OC]*w,0.f,1.f);env=env*(oc*oc);}
            cr+=env.x*rw*(F.x+(1-F.x)*fw);cg+=env.y*rw*(F.y+(1-F.y)*fw);cb+=env.z*rw*(F.z+(1-F.z)*fw);
            }
          }
          if(sh>0){
            const Vec3 L=c.era->sun;
            float NdL=dot(N,L);
            if(NdL>0){
              Vec3 Hh=normalize(Vv+L);
              float NdH=std::max(0.f,dot(N,Hh)),VdH=std::max(0.f,dot(Vv,Hh));
              float a2=c.alpha2,dd=NdH*NdH*(a2-1)+1;
              float D=a2/(3.14159265f*dd*dd);
              float vis=.5f/(NdL*std::sqrt(NdV*NdV*(1-a2)+a2)+NdV*std::sqrt(NdL*NdL*(1-a2)+a2)+1e-5f);
              float fw=std::pow(1-VdH,5.f);
              // Painted metal and sheet roofs (rough ~0.5) get only a soft share of the glare.
              float k=D*vis*NdL*sh*std::clamp((.75f-c.rough)*2.5f,0.f,1.f);
              const Vec3& S=c.era->sunPower;
              cr+=S.x*k*(c.f0.x+(1-c.f0.x)*fw);cg+=S.y*k*(c.f0.y+(1-c.f0.y)*fw);cb+=S.z*k*(c.f0.z+(1-c.f0.z)*fw);
            }
          }
        }
        if(c.snow>0){
          // Snow: lies on what faces up, in drifts and gaps; on walked ground only in patches,
          // with dark wet slush between. Lit by the sun (shadowed) and the sky above.
          float wx=a[A_WX]*w,wz=a[A_WZ]*w;
          float up=sstepR(.4f,.8f,wN.y);
          float p=vnoise(wx*.7f,wz*.7f)*.6f+vnoise(wx*2.9f+7,wz*2.9f)*.4f;
          float cov=c.cleared?sstepR(.58f,.8f,p)*.85f:sstepR(.02f,.26f,p);
          float k=c.snow*up*cov;
          if(c.cleared){float wet=1-.3f*c.snow*up*sstepR(.45f,.75f,1-p);cr*=wet;cg*=wet;cb*=wet;}
          if(k>0){
            const Era& E=*c.era;
            float ndl=std::max(0.f,dot(wN,E.sun))*sh*.3183f;
            float fine=vnoise(wx*9.f,wz*9.f);
            float al=(c.cleared?.62f:.9f)*(.9f+.1f*fine);
            float sr=(E.sunPower.x*ndl+E.skyUp.x)*al,sg=(E.sunPower.y*ndl+E.skyUp.y)*al,sb=(E.sunPower.z*ndl+E.skyUp.z*1.04f)*al;
            cr+=(sr-cr)*k;cg+=(sg-cg)*k;cb+=(sb-cb)*k;
          }
        }
        if(hasEm){
          float em=a[A_EM]*w;
          cr+=c.emissive.x*er*em;cg+=c.emissive.y*eg*em;cb+=c.emissive.z*eb*em;
        }
      }
      if(winOK&&al<.985f&&tex){
        // The window is set ~0.25 m into the wall: where the view ray, carried back to the
        // pane's plane, lands on wall, this pixel sees the reveal instead: the sill (lit from
        // above) when looking down, the head (dark) looking up, a jamb (half lit) sideways.
        Vec3 P{a[A_WX]*w,a[A_WY]*w,a[A_WZ]*w};
        Vec3 d=normalize(P-c.cam);
        float dn=-dot(d,fN);
        float foot=w*c.pixM;
        if(dn>.05f&&foot<.2f){
          const float rd=.25f;
          float kt=dot(d,wT)*rd/dn,ky=d.y*rd/dn;
          // (wSu, wSv only give the sign; the slopes per metre from the cell size)
          float dus=wSu/(wBay*c.winBays),dvt=wSv/(wStorey*c.winStoreys);
          float u=a[A_U]*w,v=a[A_V]*w;
          Sample sh=sampleTex(*tex,u+dus*kt,v,lodK),sv=sampleTex(*tex,u,v+dvt*ky,lodK);
          bool hj=sh.a>.985f,vj=sv.a>.985f;
          if(hj||vj){
            float lr=cr/std::max(r,.02f),lg=cg/std::max(g,.02f),lb=cb/std::max(b,.02f);
            const Sample& s2=vj?sv:sh;
            float k=vj?(d.y<0?.85f:.38f):(.42f+.4f*std::max(0.f,dot(wT*(kt>0?-1.f:1.f),c.era->sun)));
            float fade=std::clamp((.2f-foot)/.1f,0.f,1.f);
            cr+=(s2.r*lr*k-cr)*fade;cg+=(s2.g*lg*k-cg)*fade;cb+=(s2.b*lb*k-cb)*fade;
            al=1-(1-al)*(1-fade);
          }
        }
      }
      if(winOK&&al<.985f){
        // A pane: the room behind it (interior mapping: the view ray through a box one bay wide,
        // one storey high and ~1.1 bays deep), blinds on some, a few rooms lit; over it the sky
        // and the town mirrored by glass that leans a hair differently in every pane.
        float gw=std::clamp((1-al)*2.2f,0.f,1.f);
        Vec3 P{a[A_WX]*w,a[A_WY]*w,a[A_WZ]*w};
        Vec3 d=normalize(P-c.cam);
        float uu=a[A_U]*w*c.winBays,vv=a[A_V]*w*c.winStoreys;
        float fi=std::floor(uu),fj=std::floor(vv);
        int ci=(int)fi,cj=(int)fj;float cx=uu-fi,cy=vv-fj;
        if(wSv<0)cy=1-cy;
        const Era& E=*c.era;
        // the daylight in a room: the sky's, mostly neutral (the walls and floor bounce it)
        Vec3 sky=E.skyUp*.5f;{float ls=(sky.x+sky.y+sky.z)*(1/3.f);sky=sky*.35f+Vec3(1.f,.96f,.9f)*(ls*.65f);}
        const Vec3 warm{1.f,.9f,.76f};
        float h1=vhash(ci*7+wSeed,cj*13+1),h2=vhash(ci*3+11,cj*5+wSeed),h3=vhash(ci+wSeed*3,cj*11+7);
        bool lit=h1<c.winLit;
        Vec3 tone=Vec3(.62f,.58f,.52f)*(.7f+.55f*h2);
        Vec3 col{0,0,0};
        float dn=-dot(d,fN);
        if(dn>.01f){
          float dx=dot(d,wT)*wSu/wBay,dy=d.y/wStorey,dz=dn/(wBay*c.winDepth);
          float tx=dx>1e-5f?(1-cx)/dx:dx<-1e-5f?-cx/dx:1e9f;
          float ty=dy>1e-5f?(1-cy)/dy:dy<-1e-5f?-cy/dy:1e9f;
          float tz=1/dz,t=std::min(tx,std::min(ty,tz));
          float hx=cx+dx*t,hy=cy+dy*t,hz=std::min(1.f,dz*t);
          Vec3 alb;bool ceil_=false;
          if(t==tz){alb=tone;if(hy<.36f)alb=alb*(.35f+.35f*h3);                 // the back wall, desks and cupboards low
            if(h2>.6f&&hx>.2f&&hx<.55f&&hy>.45f&&hy<.8f)alb=alb*.6f;}           // a picture, a shelf
          else if(t==ty){if(dy<0)alb=Vec3(.2f,.18f,.16f)*(.8f+.5f*h3);else{alb=Vec3(.72f,.72f,.7f);ceil_=true;}}
          else alb=tone*.85f;
          Vec3 L=sky*(.2f-.12f*hz);
          if(lit)L=L+warm*(.3f-.12f*hz);
          col=alb*L;
          // the ceiling's light panels
          if(ceil_&&lit){float px=hx*2-std::floor(hx*2),pz=hz*3-std::floor(hz*3);if(px>.25f&&px<.75f&&pz>.3f&&pz<.7f)col=warm*1.6f;}
        }
        // blinds or curtains drawn over the upper part of some panes
        if(h3<c.winBlind){float bl=.2f+.75f*vhash(ci*5+2,cj*3+wSeed);if(cy>1-bl){
          Vec3 ba=Vec3(.8f,.78f,.72f)*(.75f+.3f*h2);float sl=.88f+.12f*(std::sin(cy*wStorey*40.f)>0);
          col=ba*(sky*.3f+(lit?warm*.12f:Vec3(0,0,0)))*sl;}}
        // far off a pane is a few pixels: the average room, no shimmer
        float foot=w*c.pixM/std::min(wBay,wStorey);
        float fade=std::clamp((foot-.12f)/.3f,0.f,1.f);
        if(fade>0){Vec3 avg=sky*(.07f+.1f*c.winBlind)+(lit?warm*.1f:Vec3(0,0,0));col=col*(1-fade)+avg*fade;}
        // the reflection
        float jx=(vhash(ci*17+3,cj*29+wSeed)-.5f)*.07f,jy=(vhash(ci*23+wSeed,cj*31+9)-.5f)*.05f;
        Vec3 Nj=normalize(fN+wT*jx+Vec3(0,jy,0));
        float ndv=std::max(.03f,-dot(d,Nj));
        Vec3 Rr=normalize(d+Nj*(2*ndv));
        Vec3 env=E.sky.at(Rr,E.sun);
        {float m=std::max(env.x,std::max(env.y,env.z));if(m>3)env=env*(3/m);}
        if(Rr.y<0)env=env*std::max(.25f,1+Rr.y*3);
        {static const bool noCity=getenv("TP_NOCITY")!=nullptr;Vec3 hc;float hd;
         if(!noCity&&w<500&&c.city&&c.city->ok()&&cityHit(*c.city,E,P+fN*.3f,Nj,Rr,hc,hd)){float hz2=1-std::exp(-hd*.0016f);env=hc+(c.fog-hc)*hz2;}}
        // plain window glass: 4 % face-on (it was 9 %, which mirrored the bright sky and the
        // sunlit blocks across the street into every pane and greyed the windows out)
        float F=.04f+.96f*std::pow(1-ndv,5.f);
        Vec3 g{col.x*(1-F)+env.x*F,col.y*(1-F)+env.y*F,col.z*(1-F)+env.z*F};
        cr+=(g.x-cr)*gw;cg+=(g.y-cg)*gw;cb+=(g.z-cb)*gw;
      }
      float fogF=1-std::exp(-fd2*w*w);
      cr+=(c.fog.x-cr)*fogF;cg+=(c.fog.y-cg)*fogF;cb+=(c.fog.z-cb)*fogF;
      float* o=&f.color[i*3];
      if(c.blend){
        float op=c.opacity*al;
        if(c.additive){o[0]+=cr*op;o[1]+=cg*op;o[2]+=cb*op;}
        else{o[0]+=(cr-o[0])*op;o[1]+=(cg-o[1])*op;o[2]+=(cb-o[2])*op;}
        if(c.depthWrite&&op>.5f){depth[i]=q;dirtyRow[x/TILE]=1;}
        if(c.dynBits)f.dyn[i]|=c.dynBits;
      }else{
        o[0]=cr;o[1]=cg;o[2]=cb;
        depth[i]=q;dirtyRow[x/TILE]=1;
        f.dyn[i]=c.dynBits;
        if(!f.waterF.empty())f.waterF[i]=0;
        // For the AO pass: this pixel's indirect light (through the fog) and normal.
        if(!c.basic){
          float k=(1-fogF)*w*(c.organic?.5f:1.f);
          float* am=&f.amb[i*3];am[0]=r*a[A_AR]*k;am[1]=g*a[A_AG]*k;am[2]=b*a[A_AB]*k;
          f.nrm[i]=c.xm?carNrm:(v0.v->nrm?v0.v->nrm:1);
        }else f.nrm[i]=0;
      }
    }
  }
  c.counters[0]+=tested;c.counters[1]+=shaded;
}

} // namespace

namespace {

struct Item { int c; float d; Vec3 off; int slot; const float* xm=nullptr; uint8_t dyn=0; bool scenery=false; };   // dyn: Frame::dyn of its pixels

// Camera-space position of a vertex (x,y pre-scaled by the focal lengths,
// w = depth) and, when in front of the near plane, its screen position.
struct CV { float x,y,w,sx,sy,q; };

struct View {
  const Scene* s;
  const Era* e;
  Camera cam;
  Vec3 right,up,back,fwd;
  float fx,fy,jx=0,jy=0;
  int W,H;
  bool mirror=false;float waterY=0,time=0;
  std::vector<Item> opaque,blended;
  // Vertices are transformed once per frame, by the first band that needs a
  // cluster; other bands wait for it. state: 0 none, 1 busy, 2 ready.
  std::vector<size_t> base;
  CV* cv=nullptr;
  std::unique_ptr<std::atomic<int>[]> state;
};

// Draw rows [y0,y1) of the frame: opaque front to back, sky, then glass back to front.
void drawBand(const View& V,Frame& f,int y0,int y1,DrawStats& st,long long* counters) {
  const Scene& s=*V.s;
  const Era& e=*V.e;
  const int W=V.W,H=V.H;
  const Camera& cam=V.cam;
  for(int y=y0;y<y1;y++)std::fill(f.depth.begin()+(size_t)y*W,f.depth.begin()+(size_t)(y+1)*W,0.f);
  std::fill(f.nrm.begin()+(size_t)y0*W,f.nrm.begin()+(size_t)y1*W,(uint16_t)0);
  std::fill(f.dyn.begin()+(size_t)y0*W,f.dyn.begin()+(size_t)y1*W,(uint8_t)0);
  // Coarse depth: the farthest (smallest q) value in each tile, recomputed when dirty.
  int tilesW=(W+TILE-1)/TILE,tilesH=(H+TILE-1)/TILE;
  std::vector<uint8_t> dirty((size_t)tilesW*tilesH,0);
  std::vector<float> tileMin((size_t)tilesW*tilesH,0);
  auto tileFar=[&](int tx,int ty)->float{
    size_t t=(size_t)ty*tilesW+tx;
    if(dirty[t]){
      float m=1e30f;
      int ya=std::max(y0,ty*TILE),yb=std::min(y1,ty*TILE+TILE),xa=tx*TILE,xb=std::min(W,xa+TILE);
      for(int y=ya;y<yb&&m>0;y++)for(int x=xa;x<xb;x++)m=std::min(m,f.depth[(size_t)y*W+x]);
      tileMin[t]=m;dirty[t]=0;
    }
    return tileMin[t];
  };
  const float nearZ=cam.nearZ;
  std::vector<Vtx> extra;
  extra.reserve(8);
  auto toCam=[&](float x,float y,float z,CV& o){
    float dx=x-cam.pos.x,dy=y-cam.pos.y,dz=z-cam.pos.z;
    o.x=(dx*V.right.x+dy*V.right.y+dz*V.right.z)*V.fx;
    o.y=(dx*V.up.x+dy*V.up.y+dz*V.up.z)*V.fy;
    o.w=-(dx*V.back.x+dy*V.back.y+dz*V.back.z);
  };
  auto drawItem=[&](const Item& it){
    const Cluster& cl=s.clusters[it.c];
    const Material& m=s.materials[cl.material];
    // Screen rectangle and nearest depth of the bounds: skip clusters that are
    // off this band or entirely behind what is already drawn.
    {
      float minx=1e30f,maxx=-1e30f,miny=1e30f,maxy=-1e30f,qmax=0;
      bool crosses=false;
      for(int k=0;k<8;k++){
        CV p;
        float bx=k&1?cl.bmax.x:cl.bmin.x,by=k&2?cl.bmax.y:cl.bmin.y,bz=k&4?cl.bmax.z:cl.bmin.z;
        if(it.xm){const float* m=it.xm;toCam(m[0]*bx+m[1]*by+m[2]*bz+m[3],m[4]*bx+m[5]*by+m[6]*bz+m[7],m[8]*bx+m[9]*by+m[10]*bz+m[11],p);}
        else toCam(bx+it.off.x,by+it.off.y,bz+it.off.z,p);
        if(p.w<=nearZ){crosses=true;break;}
        float q=1/p.w;
        float sx=(p.x*q*.5f+.5f)*W+V.jx,sy=(.5f-p.y*q*.5f)*H+V.jy;
        minx=std::min(minx,sx);maxx=std::max(maxx,sx);miny=std::min(miny,sy);maxy=std::max(maxy,sy);
        qmax=std::max(qmax,q);
      }
      if(!crosses){
        int xa=std::max(0,(int)minx),xb=std::min(W-1,(int)maxx);
        int ya=std::max(y0,(int)miny),yb=std::min(y1-1,(int)maxy);
        if(xa>xb||ya>yb)return;
        if(!m.blend()){
          bool hidden=true;
          for(int ty=ya/TILE;ty<=yb/TILE&&hidden;ty++)
            for(int tx=xa/TILE;tx<=xb/TILE;tx++)
              if(qmax>=tileFar(tx,ty)){hidden=false;break;}
          if(hidden){st.occluded++;return;}
        }
      }
    }
    DrawCtx c;
    c.f=&f;
    c.tex=m.map>=0?&s.textures[m.map]:nullptr;
    c.etex=m.emap>=0?&s.textures[m.emap]:nullptr;
    if(c.etex&&!c.tex)c.tex=c.etex;
    c.shadow=&e.shadow;
    c.emissive=m.emissive;
    c.fog=e.fog;c.fogDensity=e.fogDensity;c.off=it.off;c.xm=it.xm;
    c.matIndex=cl.material;c.organic=m.organic;c.weatherAmt=m.weatherAmt;c.glass=m.info.find("facade_glass")!=std::string::npos;c.city=&s.city;c.mirror=V.mirror;c.clipY=V.waterY-.02f;c.water=m.water&&!V.mirror;c.time=V.time;c.waterY=V.waterY;c.cam=cam.pos;
    c.blend=m.blend();c.additive=(m.flags&M_ADDITIVE)!=0;
    c.cutout=m.cutout()||(c.tex&&c.tex->hasAlpha&&!c.blend&&m.organic);
    c.alphaTest=m.alphaTest>0?m.alphaTest:.5f;
    c.depthWrite=!(m.flags&M_NODEPTHWRITE);
    c.basic=(m.flags&M_BASIC)!=0;
    c.useShadow=!e.shadow.depth.empty();
    c.spec=!c.basic&&!g_nospec&&(m.rough<.62f||m.metal>.3f);
    if(c.spec){
      c.rough=std::max(.06f,m.rough);
      float al=c.rough*c.rough;c.alpha2=std::max(.0025f,al*al);
      c.f0=Vec3(.04f,.04f,.04f)+(m.color-Vec3(.04f,.04f,.04f))*m.metal;
      c.cam=cam.pos;c.era=&e;
    }
    c.opacity=m.opacity;
    {
      // m[0..2] scales metres to shadow texels; one pixel spans 2/(fy*H) m per metre of depth.
      float texPerM=std::sqrt(e.shadow.m[0]*e.shadow.m[0]+e.shadow.m[1]*e.shadow.m[1]+e.shadow.m[2]*e.shadow.m[2]);
      c.shadowPerDepth=texPerM*2/(V.fy*H)*.5f;
      c.texelM=1/texPerM;
    }
    c.canopy=m.canopy;c.era=&e;c.pixM=2/(V.fy*H);
    c.win=m.winBays>0&&m.winStoreys>0&&!c.glass&&c.tex&&!g_nospec;c.winBays=m.winBays;c.winStoreys=m.winStoreys;c.winLit=m.winLit;c.winBlind=m.winBlind;c.winDepth=m.winDepth;
    c.dynamic=(it.xm||it.off.x!=0||it.off.y!=0||it.off.z!=0)?1:0;
    c.dynBits=it.xm?it.dyn:c.dynamic;
    c.metal=c.spec?m.metal:0;
    c.dbl=(m.flags&M_DOUBLE)!=0;
    c.gi=nullptr;
    static const bool noCarGI=getenv("TP_NOCARGI")!=nullptr;
    if(it.xm&&s.gi.ok&&!c.basic&&!noCarGI){c.gi=&s.gi;c.gdx=s.view[0];c.gdz=s.view[1];}
    c.snow=(!c.basic&&!c.blend&&!c.dynamic&&m.metal<.5f&&!m.indoor&&!m.canopy&&m.emissive.x+m.emissive.y+m.emissive.z<=0)?e.snow:0;c.cleared=m.cleared;
    // (a platform door's leaf, a placed part of the station, keeps the station's grime)
    c.weather=!m.organic&&!m.canopy&&!m.indoor&&!c.basic&&!c.blend&&(!c.dynamic||it.scenery)&&m.emissive.x+m.emissive.y+m.emissive.z<=0&&!g_noweather;
    c.y0=y0;c.y1=y1;c.tileDirty=dirty.data();c.tilesW=tilesW;c.counters=counters;
    bool cullBack=!(m.flags&M_DOUBLE);
    size_t nv=cl.v.size();
    CV* cv=V.cv+V.base[it.slot];
    {
      std::atomic<int>& stt=V.state[it.slot];
      int expect=0;
      if(stt.load(std::memory_order_acquire)!=2){
        if(stt.compare_exchange_strong(expect,1)){
          for(size_t i=0;i<nv;i++){
            const Vtx& v=cl.v[i];CV& o=cv[i];
            if(it.xm){const float* mm=it.xm;toCam(mm[0]*v.x+mm[1]*v.y+mm[2]*v.z+mm[3],mm[4]*v.x+mm[5]*v.y+mm[6]*v.z+mm[7],mm[8]*v.x+mm[9]*v.y+mm[10]*v.z+mm[11],o);}
            else toCam(v.x+it.off.x,v.y+it.off.y,v.z+it.off.z,o);
            if(o.w>nearZ){o.q=1/o.w;o.sx=(o.x*o.q*.5f+.5f)*W+V.jx;o.sy=(.5f-o.y*o.q*.5f)*H+V.jy;}
          }
          counters[3]+=nv;
          stt.store(2,std::memory_order_release);
        }else while(stt.load(std::memory_order_acquire)!=2)std::this_thread::yield();
      }
    }
    size_t nIdx=cl.idx.size();
    if(m.thin&&!c.blend){
      // Far grass and pond weed: draw a leading share of the blades only.
      Vec3 n{std::clamp(cam.pos.x,cl.bmin.x+it.off.x,cl.bmax.x+it.off.x),std::clamp(cam.pos.y,cl.bmin.y+it.off.y,cl.bmax.y+it.off.y),
             std::clamp(cam.pos.z,cl.bmin.z+it.off.z,cl.bmax.z+it.off.z)};
      Vec3 d=n-cam.pos;
      float dist=std::sqrt(dot(d,d));
      if(dist>g_lodNear){
        float frac=std::max(.2f,(g_lodNear/dist)*(g_lodNear/dist));
        nIdx=std::min(nIdx,(size_t)(nIdx/3*frac+1)*3);
      }
    }
    auto toScreen=[&](const CV& p,const Vtx* v,SV& o){
      float q=1/p.w;
      o.x=(p.x*q*.5f+.5f)*W+V.jx;o.y=(.5f-p.y*q*.5f)*H+V.jy;o.q=q;o.v=v;
    };
    for(size_t t=0;t+2<nIdx;t+=3){
      uint32_t i0=cl.idx[t],i1=cl.idx[t+1],i2=cl.idx[t+2];
      const CV &p0=cv[i0],&p1=cv[i1],&p2=cv[i2];
      int inside=(p0.w>nearZ)+(p1.w>nearZ)+(p2.w>nearZ);
      if(!inside)continue;
      if(p0.x>p0.w&&p1.x>p1.w&&p2.x>p2.w)continue;
      if(p0.x<-p0.w&&p1.x<-p1.w&&p2.x<-p2.w)continue;
      if(p0.y>p0.w&&p1.y>p1.w&&p2.y>p2.w)continue;
      if(p0.y<-p0.w&&p1.y<-p1.w&&p2.y<-p2.w)continue;
      SV sv[4];int n=0;
      if(inside==3){
        // Rows of this band only.
        if(std::max({p0.sy,p1.sy,p2.sy})<y0-.5f||std::min({p0.sy,p1.sy,p2.sy})>y1+.5f)continue;
        sv[0]={p0.sx,p0.sy,p0.q,&cl.v[i0]};sv[1]={p1.sx,p1.sy,p1.q,&cl.v[i1]};sv[2]={p2.sx,p2.sy,p2.q,&cl.v[i2]};n=3;
      }else{
        // Near-plane clip: new vertices interpolate the source vertices.
        extra.clear();
        const CV* P[3]={&p0,&p1,&p2};
        const Vtx* S[3]={&cl.v[i0],&cl.v[i1],&cl.v[i2]};
        CV pc[4];const Vtx* vc[4];
        for(int k=0;k<3;k++){
          int j=(k+1)%3;
          bool ain=P[k]->w>nearZ,bin=P[j]->w>nearZ;
          if(ain){pc[n]=*P[k];vc[n]=S[k];n++;}
          if(ain!=bin){
            float u=(nearZ-P[k]->w)/(P[j]->w-P[k]->w);
            pc[n]={P[k]->x+(P[j]->x-P[k]->x)*u,P[k]->y+(P[j]->y-P[k]->y)*u,nearZ};
            const Vtx &a=*S[k],&b=*S[j];
            Vtx r;
            r.x=a.x+(b.x-a.x)*u;r.y=a.y+(b.y-a.y)*u;r.z=a.z+(b.z-a.z)*u;
            r.u=a.u+(b.u-a.u)*u;r.v=a.v+(b.v-a.v)*u;
            for(int q=0;q<3;q++){r.amb[q]=(uint16_t)(a.amb[q]+(b.amb[q]-a.amb[q])*u+.5f);r.dir[q]=(uint16_t)(a.dir[q]+(b.dir[q]-a.dir[q])*u+.5f);}
            r.em=(uint16_t)(a.em+(b.em-a.em)*u+.5f);r.nrm=a.nrm;
            extra.push_back(r);
            vc[n]=&extra.back();n++;
          }
        }
        for(int k=0;k<n;k++)toScreen(pc[k],vc[k],sv[k]);
      }
      // Counter-clockwise in three.js = clockwise on our y-down screen.
      float area=(sv[1].x-sv[0].x)*(sv[2].y-sv[0].y)-(sv[2].x-sv[0].x)*(sv[1].y-sv[0].y);
      if(cullBack&&(V.mirror?area<=0:area>=0))continue;
      st.triangles++;
      if(g_noraster)continue;
      rasterTri(c,sv[0],sv[1],sv[2]);
      if(n==4)rasterTri(c,sv[0],sv[2],sv[3]);
    }
    st.clusters++;
  };
  for(auto& it:V.opaque)drawItem(it);
  // Sky behind everything that is still empty. The panorama is smooth, so
  // evaluate rays on a 4-pixel lattice and interpolate between them.
  {
    const int G=4;
    int gx0=0,gx1=W/G+1,gy0=y0/G,gy1=(y1-1)/G+1;
    int gw=gx1-gx0+1;
    std::vector<Vec3> grid((size_t)gw*(gy1-gy0+1));
    for(int gy=gy0;gy<=gy1;gy++)for(int gx=gx0;gx<=gx1;gx++){
      float nx=2*(gx*G+.5f)/W-1,ny=1-2*(gy*G+.5f)/H;
      Vec3 ray=normalize(V.right*(nx/V.fx)+V.up*(ny/V.fy)-V.back);
      // With baked clouds the lattice carries the clear sky (the clouds come per pixel
      // below), turning into the panorama above the layer.
      bool cl=e.sky.hasClouds();
      Vec3 v=e.sky.at(ray,e.sun,false);
      if(cl){
        float el=std::asin(std::clamp(ray.y,-1.f,1.f));
        float wt=sstepR(e.sky.ce1-.06f,e.sky.ce1,el);
        if(wt<1&&ray.y>0)v=e.sky.clearAt(ray,e.sun)*(1-wt)+v*wt;
      }
      float m=std::max(v.x,std::max(v.y,v.z));
      if(m>4)v=v*(4/m);
      // A polariser: blue sky 90 deg from the sun deepens, the clouds keep
      // their white, so they stand out (viewer/main.ts does the same).
      {
        float ca=dot(ray,e.sun),pol=1-ca*ca;
        float blue=std::clamp((v.z-v.x)/(v.z+1e-4f)*2.5f,0.f,1.f);
        float eh=std::clamp(ray.y/.3f,0.f,1.f);eh=eh*eh*(3-2*eh);
        v=v*(1-e.skyPolar*pol*blue*eh);
        // Cloud relief: sunlit tops brighter, the grey bases darker.
        if(e.cloudContrast>0){
          float l=v.x*.2126f+v.y*.7152f+v.z*.0722f;
          float k=std::clamp(std::pow(std::max(l,1e-3f)/1.1f,e.cloudContrast),.55f,1.6f);
          v=v*(1+(k-1)*(1-blue)*eh);
        }
      }
      grid[(size_t)(gy-gy0)*gw+gx]=v;
    }
    for(int y=y0;y<y1;y++){
      int gy=y/G-gy0;float ty=(y%G)/(float)G;
      for(int x=0;x<W;x++){
        size_t i=(size_t)y*W+x;
        if(f.depth[i]>0)continue;
        int gx=x/G;float tx=(x%G)/(float)G;
        const Vec3& a=grid[(size_t)gy*gw+gx];const Vec3& b=grid[(size_t)gy*gw+gx+1];
        const Vec3& c2=grid[(size_t)(gy+1)*gw+gx];const Vec3& d=grid[(size_t)(gy+1)*gw+gx+1];
        Vec3 v=(a*(1-tx)+b*tx)*(1-ty)+(c2*(1-tx)+d*tx)*ty;
        if(e.sky.hasClouds()){
          float nx=2*(x+.5f)/W-1,ny=1-2*(y+.5f)/H;
          Vec3 ray=normalize(V.right*(nx/V.fx)+V.up*(ny/V.fy)-V.back);
          Vec3 Lc;float A=e.sky.cloudAt(ray,e.sun,Lc);
          if(A>0){
            float el=std::asin(std::clamp(ray.y,-1.f,1.f));
            float k=1-sstepR(e.sky.ce1-.06f,e.sky.ce1,el);
            v=v*(1-A*k)+Lc*k;
          }
        }
        float l=v.x*.2126f+v.y*.7152f+v.z*.0722f;
        v=(Vec3(l,l,l)+(v-Vec3(l,l,l))*e.skySat)*e.skyView;
        if(e.horizonHaze>0){
          // the low sky milky and bright (the photo: pale cyan-white just over the roofs)
          float ny=1-2*(y+.5f)/H,nx=2*(x+.5f)/W-1;
          Vec3 ray=normalize(V.right*(nx/V.fx)+V.up*(ny/V.fy)-V.back);
          float wv=e.horizonHaze*std::exp(-std::max(ray.y,0.f)*9.f);
          float l2=v.x*.2126f+v.y*.7152f+v.z*.0722f;
          v=v+(e.horizonTint*l2-v)*wv;
        }
        float* o=&f.color[i*3];
        o[0]=v.x;o[1]=v.y;o[2]=v.z;
      }
    }
  }
  for(auto& it:V.blended)drawItem(it);
}

} // namespace


// ---- a small pool: run(n, f) calls f(0..n-1) on the workers and the caller.
namespace {
class Pool {
 public:
  void setThreads(int n){
    stop();
    for(int i=0;i<n-1;i++)workers.emplace_back([this]{loop();});
  }
  int threads() const { return (int)workers.size()+1; }
  void run(int n,const std::function<void(int)>& f){
    if(workers.empty()||n<=1){for(int i=0;i<n;i++)f(i);return;}
    // Each run has its own batch (job, counter, pending), held by every worker that takes
    // part. With one shared counter a worker still leaving the last run could take an index
    // of this one against the old count, run an item twice and bring pending to 0 early:
    // run() returned while items were still running on the caller's dead stack frame
    // (the intermittent "memory access out of bounds" in ambientOcclusion).
    auto bt=std::make_shared<Batch>();
    bt->job=&f;bt->count=n;bt->pending=n;
    {
      std::lock_guard<std::mutex> l(m);
      cur=bt;gen++;
    }
    wake.notify_all();
    work(*bt);
    std::unique_lock<std::mutex> l(m);
    done.wait(l,[&]{return bt->pending==0;});
    cur.reset();
  }
  ~Pool(){stop();}
 private:
  struct Batch{
    const std::function<void(int)>* job=nullptr;
    int count=0,pending=0;          // pending: under m
    std::atomic<int> next{0};
  };
  void work(Batch& bt){
    for(;;){
      int i=bt.next.fetch_add(1);
      if(i>=bt.count)break;
      (*bt.job)(i);
      std::lock_guard<std::mutex> l(m);
      if(--bt.pending==0)done.notify_all();
    }
  }
  void loop(){
    int seen=0;
    for(;;){
      std::shared_ptr<Batch> bt;
      {
        std::unique_lock<std::mutex> l(m);
        wake.wait(l,[&]{return quit||gen!=seen;});
        if(quit)return;
        seen=gen;bt=cur;
      }
      if(bt)work(*bt);
    }
  }
  void stop(){
    {std::lock_guard<std::mutex> l(m);quit=true;}
    wake.notify_all();
    for(auto& t:workers)t.join();
    workers.clear();
    quit=false;
  }
  std::vector<std::thread> workers;
  std::mutex m;
  std::condition_variable wake,done;
  std::shared_ptr<Batch> cur;
  int gen=0;
  bool quit=false;
};
Pool g_pool;
}

void setThreads(int n){ g_pool.setThreads(std::max(1,n)); }
int threadCount(){ return g_pool.threads(); }
void parallelFor(int n,const std::function<void(int)>& f){ g_pool.run(n,f); }

// From kamakura_crossing_wasm (same author's engine).
static inline float fract(float x){return x-std::floor(x);}
static inline float length(Vec3 v){return std::sqrt(dot(v,v));}
// ---- ambient occlusion: GTAO (Jimenez et al. 2016) on the depth buffer, two slices per pixel
// with a per-pixel, per-frame rotation (TAA averages it), a depth-aware blur, then the occluded
// share of each pixel's indirect light is taken away. Only the indirect term is touched: the sun
// already has its shadow map. See also norio/three-gtvbao (MIT) for the same idea on the GPU.
static inline float fastAcos(float x){
  float a=std::fabs(x);
  float r=((-.0187293f*a+.0742610f)*a-.2121144f)*a+1.5707288f;
  r*=std::sqrt(std::max(0.f,1-a));
  return x<0?3.14159265f-r:r;
}
static void ambientOcclusion(const Frame::View& V,Frame& f) {
  const int W=f.w,H=f.h;
  if(f.aoStrength<=0)return;
  // Half resolution: one pixel of each 2x2 block, a different one every frame.
  const int hw=(W+1)/2,hh=(H+1)/2;
  const int ox=f.frameNo&1,oy=(f.frameNo>>1)&1;
  const float R=f.aoRadius,R2=R*R,invR2=1/R2;
  const float pxPerM=V.fx*W*.5f;     // pixels per metre at depth 1
  const float PI=3.14159265f;
  const int STEPS=6,SL=2;
  const float fr=(f.frameNo%64)*.618034f;
  const float kx=2/(W*V.fx),ky=2/(H*V.fy);
  const float bx=(.5f-V.jx)*kx-1/V.fx,by=1/V.fy-(.5f-V.jy)*ky;
  f.aoTmp.resize((size_t)hw*hh*2);   // [ao, depth of the pixel it was taken at]
  int nb=std::min(hh,g_pool.threads()*4);
  g_pool.run(nb,[&](int b){
    for(int hy=hh*b/nb;hy<hh*(b+1)/nb;hy++)for(int hx=0;hx<hw;hx++){
      float* out=&f.aoTmp[((size_t)hy*hw+hx)*2];
      int x=std::min(W-1,hx*2+ox),y=std::min(H-1,hy*2+oy);
      size_t i=(size_t)y*W+x;
      float q=f.depth[i];
      uint16_t ne=f.nrm[i];
      out[1]=ne?q:0;
      if(q<=0||!ne){out[0]=1;continue;}
      float rPx=R*pxPerM*q;
      if(rPx<2){out[0]=1;continue;}
      rPx=std::min(rPx,90.f);
      float w=1/q;
      Vec3 P{(x*kx+bx)*w,(by-y*ky)*w,-w};
      float il=1/length(P);
      Vec3 Vd=P*-il;
      Vec3 Nw=octDecode(ne);
      Vec3 N{dot(Nw,V.right),dot(Nw,V.up),dot(Nw,V.back)};
      // A two-sided sheet keeps the normal of its face toward the sun (scene.cpp: the shadow
      // offset); seen from its other face that normal points away and the whole sheet came out
      // fully occluded (signs on faces in the shade went grey): turn it toward the eye
      if(dot(N,Vd)<0)N=N*-1;
      float ign=fract(52.9829189f*fract(.06711056f*x+.00583715f*y));
      float rot=fract(ign+fr),jit=fract(ign*7.13f+fr*1.71f);
      float vis=0;
      for(int sl=0;sl<SL;sl++){
        float ang=(sl+rot)*PI/SL;
        float dx=std::cos(ang),dy=std::sin(ang);
        Vec3 dir{dx,-dy,0};
        Vec3 ortho=dir-Vd*dot(dir,Vd);
        Vec3 axis=normalize(cross(dir,Vd));
        Vec3 pn=N-axis*dot(N,axis);
        float pl=length(pn);
        if(pl<1e-4f){vis+=1;continue;}
        float cosN=std::clamp(dot(pn,Vd)/pl,-1.f,1.f);
        float n=(dot(pn,ortho)<0?-1.f:1.f)*fastAcos(cosN);
        float hc[2];
        for(int side=0;side<2;side++){
          float sgn=side?1.f:-1.f;
          float best=-1;
          for(int k=0;k<STEPS;k++){
            float t=(k+jit)/STEPS;t=t*t*rPx+1.5f;
            int sx=(int)(x+.5f+dx*t*sgn),sy=(int)(y+.5f+dy*t*sgn);
            if(sx<0||sy<0||sx>=W||sy>=H)break;
            float qs=f.depth[(size_t)sy*W+sx];
            if(qs<=0)continue;
            float ws=1/qs;
            Vec3 d{(sx*kx+bx)*ws-P.x,(by-sy*ky)*ws-P.y,-ws-P.z};
            float l2=dot(d,d);
            if(l2<1e-8f||l2>=R2)continue;
            float c=dot(d,Vd)/std::sqrt(l2);
            float fall=1-l2*invR2;
            best=std::max(best,-1+(c+1)*fall);
          }
          hc[side]=best;
        }
        float h0=-fastAcos(hc[0]),h1=fastAcos(hc[1]);
        h0=n+std::max(h0-n,-PI*.5f);h1=n+std::min(h1-n,PI*.5f);
        float sn=std::sin(n);
        float a=.25f*(-std::cos(2*h0-n)+cosN+2*h0*sn)+.25f*(-std::cos(2*h1-n)+cosN+2*h1*sn);
        vis+=pl*a;
      }
      out[0]=std::clamp(vis/SL,0.f,1.f);
    }
  });
  // Depth-aware upsample and blur (the 4x4 half-res neighbourhood), then take the occluded
  // share of the indirect light away.
  const float st=f.aoStrength;
  int nf=std::min(H,g_pool.threads()*4);
  g_pool.run(nf,[&](int b){
    for(int y=H*b/nf;y<H*(b+1)/nf;y++)for(int x=0;x<W;x++){
      size_t i=(size_t)y*W+x;
      float q=f.depth[i];
      if(q<=0||!f.nrm[i]){f.ao[i]=1;continue;}
      int cx=(x-ox)>>1,cy=(y-oy)>>1;
      float sum=0,ws=0;
      for(int j=-1;j<=2;j++){
        int yy=cy+j;if(yy<0||yy>=hh)continue;
        for(int k=-1;k<=2;k++){
          int xx=cx+k;if(xx<0||xx>=hw)continue;
          const float* h=&f.aoTmp[((size_t)yy*hw+xx)*2];
          if(h[1]<=0)continue;
          float dz=(q-h[1])/q;                // relative depth difference
          float wd=1/(1+dz*dz*4000.f);
          float ddx=(xx*2+ox)-x,ddy=(yy*2+oy)-y;
          float wgt=wd/(1+.15f*(ddx*ddx+ddy*ddy));
          sum+=h[0]*wgt;ws+=wgt;
        }
      }
      float a=ws>1e-4f?sum/ws:1;
      f.ao[i]=a;
      if(a>=1)continue;
      float kk=(1-a)*st;
      float* o=&f.color[i*3];const float* am=&f.amb[i*3];
      o[0]=std::max(0.f,o[0]-am[0]*kk);o[1]=std::max(0.f,o[1]-am[1]*kk);o[2]=std::max(0.f,o[2]-am[2]*kk);
    }
  });
}

// Blend this frame with the previous one, reprojected through the depth buffer.
// The station does not move, so where the previous frame saw the same surface
// (its depth there matches) the history is kept as is: sub-pixel slivers such
// as a sunlit flange edge then settle into a faint steady line instead of
// blinking. Elsewhere (disocclusion, the passing train) the history is
// clipped to this frame's 3x3 neighbourhood so nothing smears.
static void resolveTemporal(Frame& f) {
  const uint8_t FRESH=64;   // histN flag: history restarted where a train uncovered the surface
  const int W=f.w,H=f.h;
  size_t n=(size_t)W*H*3;
  if(f.history.size()!=n||!f.prev.valid||f.histW.size()!=(size_t)W*H){
    f.history=f.color;
    f.histW.resize((size_t)W*H);
    for(size_t i=0;i<(size_t)W*H;i++)f.histW[i]=f.depth[i]>0?1/f.depth[i]:0;
    f.histDyn=f.dyn;
    f.histN.assign((size_t)W*H,1);
    return;
  }
  if(f.histN.size()!=(size_t)W*H)f.histN.assign((size_t)W*H,1);
  f.scratch.resize(n);
  std::vector<float> newW((size_t)W*H);
  std::vector<uint8_t> newN((size_t)W*H,1);
  const Frame::View& c=f.cur;const Frame::View& p=f.prev;
  int nb=std::min(H,g_pool.threads()*2);
  g_pool.run(nb,[&](int b){
    for(int y=H*b/nb;y<H*(b+1)/nb;y++)for(int x=0;x<W;x++){
      size_t i=(size_t)y*W+x;
      const float* cc=&f.color[i*3];
      float* out=&f.scratch[i*3];
      float q=f.depth[i];
      newW[i]=q>0?1/q:0;
      auto keep=[&]{out[0]=cc[0];out[1]=cc[1];out[2]=cc[2];};
      // World point (or direction, for the sky) under this pixel's unjittered centre: the history
      // is the average of the jittered samples, centred on the pixel. (Taking the jittered sample
      // point fetched the history half a pixel off, a different way each frame: fine detail flickered.)
      float nx=(2*(x+.5f)/W-1)/c.fx,ny=(1-2*(y+.5f)/H)/c.fy;
      Vec3 dir=c.right*nx+c.up*ny-c.back;
      float px,py,pw;
      if(q>0){
        Vec3 d=c.pos+dir*(1/q)-p.pos;
        pw=-dot(d,p.back);
        if(pw<=1e-4f){keep();continue;}
        px=(dot(d,p.right)*p.fx/pw*.5f+.5f)*W-.5f;py=(.5f-dot(d,p.up)*p.fy/pw*.5f)*H-.5f;
      }else{
        float dw=-dot(dir,p.back);
        if(dw<=1e-4f){keep();continue;}
        pw=0;
        px=(dot(dir,p.right)*p.fx/dw*.5f+.5f)*W-.5f;py=(.5f-dot(dir,p.up)*p.fy/dw*.5f)*H-.5f;
      }
      // Half a pixel of slack at the borders: with the camera still, the top row reprojects to
      // py = -1e-6 or so, and dropping its history made the whole row blink.
      if(px<-.5f||py<-.5f||px>W-.5f||py>H-.5f){keep();continue;}
      px=std::clamp(px,0.f,(float)(W-1));py=std::clamp(py,0.f,(float)(H-1));
      int xi=(int)px,yi=(int)py;
      // How far the picture moved here since the last frame, in pixels.
      float mx=px-x,my=py-y,motion=std::sqrt(mx*mx+my*my);
      float moving=std::clamp((motion-.25f)*2.f,0.f,1.f);
      // Did the previous frame see this same surface here?
      bool same=!f.dyn[i];
      // Uncovered: a moving train was here in the last frame and has gone (fujiyoshida_honcho_wasm 0ac87b3).
      // (Not round a standing train: the jitter moves its outline over a pixel back and forth.)
      // Its history is the train, not this surface. Thin parts (a pantograph, the roof's wires,
      // the AC units' edges) leave the neighbourhood of the reprojected point mostly on other
      // surfaces, so the 3x3 depth test passed and the still-camera weights (up to 31/32, no
      // neighbourhood bound) held a dark trail of them for seconds. Start a fresh running
      // average there (FRESH): a single sample on an edge then does not linger under the 0.94 floor.
      if(same&&(f.histDyn[(size_t)std::min(H-1,(int)(py+.5f))*W+std::min(W-1,(int)(px+.5f))]&1)){keep();newN[i]=1|FRESH;continue;}
      if(same){
        // any of the 3x3 history pixels round the reprojected point (a bar a pixel wide lands on
        // the neighbour as often as on the nearest pixel with the jitter)
        int xr=std::min(W-1,(int)(px+.5f)),yr=std::min(H-1,(int)(py+.5f));
        bool depthOk=false,train=false;
        for(int dy=-1;dy<=1;dy++)for(int dx=-1;dx<=1;dx++){
          int xx=std::clamp(xr+dx,0,W-1),yy=std::clamp(yr+dy,0,H-1);
          size_t h=(size_t)yy*W+xx;
          float hw=f.histW[h];
          train|=f.histDyn[h]!=0;
          depthOk|=!f.histDyn[h]&&(pw==0?hw==0:(hw>0&&std::fabs(hw-pw)<.02f*pw+.02f));
        }
        // Standing still nothing can be uncovered, so the history here is this same spot
        // whatever depth the last jittered sample hit (fine structure seen edge-on samples a
        // different member at a different depth every frame and blinked).
        // (from tokyo_platform_wasm 04b1fb1)
        same=depthOk||(motion<.2f&&!train);
      }
      // History weight: walking or looking around a fixed 0.94; standing still a running average
      // of the frames seen so far, up to 32 (one jitter cycle), so sub-pixel wires settle
      // (tokyo_platform_wasm 9967ff4).
      float keepW=.86f;
      if(same){
        int xr=std::min(W-1,(int)(px+.5f)),yr=std::min(H-1,(int)(py+.5f));
        const uint8_t hn=f.histN[(size_t)yr*W+xr];
        const bool fresh=(hn&FRESH)!=0;
        int nn=std::min(31,hn&(FRESH-1));
        if(motion<.2f){
          keepW=fresh?nn/(nn+1.f):std::max(.94f,nn/(nn+1.f));
          newN[i]=(uint8_t)(nn+1);
        }else{keepW=fresh?std::min(.94f,nn/(nn+1.f)):.94f;newN[i]=16;}
        if(fresh&&nn+1<16)newN[i]=(uint8_t)((nn+1)|FRESH);
      }
      // Catmull-Rom history fetch: bilinear would soften the picture a
      // little more on every frame while walking.
      float tx=px-xi,ty=py-yi;
      auto cr=[](float t,float* w){
        float t2=t*t,t3=t2*t;
        w[0]=-.5f*t3+t2-.5f*t;w[1]=1.5f*t3-2.5f*t2+1;w[2]=-1.5f*t3+2*t2+.5f*t;w[3]=.5f*t3-.5f*t2;
      };
      float wx[4],wy[4];cr(tx,wx);cr(ty,wy);
      float hs[3]={0,0,0};
      float hlo[3]={1e30f,1e30f,1e30f},hhi[3]={-1e30f,-1e30f,-1e30f};   // the 2x2 nearest taps
      for(int j=0;j<4;j++){
        int yy=std::clamp(yi-1+j,0,H-1);
        for(int k2=0;k2<4;k2++){
          int xx=std::clamp(xi-1+k2,0,W-1);
          const float* hv=&f.history[((size_t)yy*W+xx)*3];
          float wgt=wx[k2]*wy[j];
          hs[0]+=hv[0]*wgt;hs[1]+=hv[1]*wgt;hs[2]+=hv[2]*wgt;
          if((j==1||j==2)&&(k2==1||k2==2))
            for(int k=0;k<3;k++){hlo[k]=std::min(hlo[k],hv[k]);hhi[k]=std::max(hhi[k],hv[k]);}
        }
      }
      float lo[3]={1e30f,1e30f,1e30f},hi[3]={-1e30f,-1e30f,-1e30f};
      for(int dy=-1;dy<=1;dy++)for(int dx=-1;dx<=1;dx++){
        int xx=std::clamp(x+dx,0,W-1),yy=std::clamp(y+dy,0,H-1);
        const float* v=&f.color[((size_t)yy*W+xx)*3];
        for(int k=0;k<3;k++){lo[k]=std::min(lo[k],v[k]);hi[k]=std::max(hi[k],v[k]);}
      }
      for(int k=0;k<3;k++){
        float h=std::max(0.f,hs[k]);
        if(same){
          // Same surface: bound by the four history pixels it was interpolated from (against
          // Catmull-Rom overshoot) and, once the picture moves by about half a pixel or more,
          // loosely by this frame's 3x3 neighbourhood too so nothing trails. Standing still that
          // bound threw the history away wherever a patch changed at once with the jitter.
          h=std::clamp(h,hlo[k],hhi[k]);
          float r=hi[k]-lo[k];
          h+=(std::clamp(h,lo[k]-r,hi[k]+r)-h)*moving;
          out[k]=cc[k]+(h-cc[k])*keepW;
        }else{
          h=std::clamp(h,lo[k],hi[k]);
          out[k]=cc[k]+(h-cc[k])*.86f;
        }
      }
    }
  });
  f.color.swap(f.scratch);
  f.history=f.color;
  f.histW.swap(newW);
  f.histN.swap(newN);
  f.histDyn=f.dyn;
}

// One view of the scene into f, rows [rowLo,rowHi). mirror: the camera reflected in the
// water plane (a left-handed view: the winding flips; nothing under the water is drawn).
static DrawStats renderView(const Scene& s,int ei,const Camera& cam0,Frame& f,const std::vector<CarInst>& cars,
                            const std::vector<uint8_t>& carStill,float time,bool mirror,int rowLo,int rowHi,float jx,float jy) {
  DrawStats st;
  View V;
  Camera cam=cam0;
  V.s=&s;V.e=&s.eras[ei];V.W=f.w;V.H=f.h;V.mirror=mirror;V.waterY=s.waterY;V.time=time;
  // Camera basis, rotation order YXZ like three.js: R = Ry * Rx * Rz.
  float cy=std::cos(cam.yaw),sy=std::sin(cam.yaw),cp=std::cos(cam.pitch),sp=std::sin(cam.pitch);
  float cr=std::cos(cam.roll),sr=std::sin(cam.roll);
  auto rx=[&](Vec3 v){return Vec3(v.x,v.y*cp-v.z*sp,v.y*sp+v.z*cp);};
  auto ry=[&](Vec3 v){return Vec3(v.x*cy+v.z*sy,v.y,-v.x*sy+v.z*cy);};
  V.right=ry(rx({cr,sr,0}));V.up=ry(rx({-sr,cr,0}));V.back=ry(rx({0,0,1}));
  if(mirror){
    V.right.y=-V.right.y;V.up.y=-V.up.y;V.back.y=-V.back.y;
    cam.pos.y=2*s.waterY-cam.pos.y;
  }
  V.cam=cam;
  V.fwd=V.back*-1;
  V.fy=1/std::tan(cam.fovY*3.14159265f/360);
  V.fx=V.fy/((float)f.w/f.h);
  V.jx=jx;V.jy=jy;
  if(!mirror)f.cur={cam.pos,V.right,V.up,V.back,V.fx,V.fy,V.jx,V.jy,true};
  // Frustum planes (inward normals through the eye; in the mirror the basis is left-handed,
  // the planes stay inward as they are built from fwd and the axes).
  Vec3 planes[4]={
    normalize(V.fwd*(1/V.fx)+V.right),normalize(V.fwd*(1/V.fx)-V.right),
    normalize(V.fwd*(1/V.fy)+V.up),normalize(V.fwd*(1/V.fy)-V.up)};
  auto visible=[&](Vec3 mn,Vec3 mx)->bool{
    if(mirror&&mx.y<s.waterY)return false;
    for(const Vec3& n:planes){
      Vec3 pv{n.x>0?mx.x:mn.x,n.y>0?mx.y:mn.y,n.z>0?mx.z:mn.z};
      if(dot(pv-cam.pos,n)<0)return false;
    }
    Vec3 nv{V.fwd.x>0?mn.x:mx.x,V.fwd.y>0?mn.y:mx.y,V.fwd.z>0?mn.z:mx.z};
    return dot(nv-cam.pos,V.fwd)<=cam.farZ;
  };
  size_t total=0;
  auto push=[&](int ci,Vec3 mn,Vec3 mx,const float* xm,uint8_t dyn,bool scenery=false){
    const Cluster& cl=s.clusters[ci];
    const Material& mt=s.materials[cl.material];
    if(mirror&&mt.water)return;
    if(mt.shadowOnly)return;
    {static const char* hm=getenv("TP_HIDEMAT");if(hm){std::string h=std::string(",")+hm+",";if(h.find(","+std::to_string(cl.material)+",")!=std::string::npos)return;}}
    if(!visible(mn,mx))return;
    Vec3 n{std::clamp(cam.pos.x,mn.x,mx.x),std::clamp(cam.pos.y,mn.y,mx.y),std::clamp(cam.pos.z,mn.z,mx.z)};
    Vec3 c=n-cam.pos;
    float d=dot(c,c);
    int slot=(int)V.base.size();
    V.base.push_back(total);total+=cl.v.size();
    Item it{ci,d,{0,0,0},slot,xm,dyn,scenery};
    if(mt.blend()){Vec3 m=(mn+mx)*.5f-cam.pos;it.d=dot(m,m);V.blended.push_back(it);}
    else V.opaque.push_back(it);
  };
  for(int ci:V.e->clusters){const Cluster& cl=s.clusters[ci];push(ci,cl.bmin,cl.bmax,nullptr,0);}
  for(size_t cn=0;cn<cars.size();cn++){
    const CarInst& ci=cars[cn];
    const bool still=cn<carStill.size()&&carStill[cn];
    // a platform door's leaf standing still is scenery for the history (0); a train standing still 2
    const uint8_t dyn=still?(ci.scenery?0:2):1;
    if(ci.model<0||ci.model>=(int)V.e->modelClusters.size())continue;
    const float* m=ci.m;
    for(int k:V.e->modelClusters[ci.model]){
      const Cluster& cl=s.clusters[k];
      Vec3 mn{1e30f,1e30f,1e30f},mx{-1e30f,-1e30f,-1e30f};
      for(int q=0;q<8;q++){
        float bx=q&1?cl.bmax.x:cl.bmin.x,by=q&2?cl.bmax.y:cl.bmin.y,bz=q&4?cl.bmax.z:cl.bmin.z;
        Vec3 p{m[0]*bx+m[1]*by+m[2]*bz+m[3],m[4]*bx+m[5]*by+m[6]*bz+m[7],m[8]*bx+m[9]*by+m[10]*bz+m[11]};
        mn={std::min(mn.x,p.x),std::min(mn.y,p.y),std::min(mn.z,p.z)};mx={std::max(mx.x,p.x),std::max(mx.y,p.y),std::max(mx.z,p.z)};
      }
      push(k,mn,mx,m,dyn,ci.scenery);
    }
  }
  std::sort(V.opaque.begin(),V.opaque.end(),[](const Item& a,const Item& b){return a.d<b.d;});
  static std::vector<CV> cvStore[2];   // kept between frames: tens of MB
  std::vector<CV>& store=cvStore[mirror?1:0];
  if(store.size()<total)store.resize(total+total/4);
  V.cv=store.data();
  V.state.reset(new std::atomic<int>[V.base.size()]);
  for(size_t i=0;i<V.base.size();i++)V.state[i].store(0);
  std::sort(V.blended.begin(),V.blended.end(),[](const Item& a,const Item& b){return a.d>b.d;});
  // Horizontal bands, a few per thread; band edges sit on tile rows.
  int t0r=rowLo/TILE,t1r=(rowHi+TILE-1)/TILE;
  int nTiles=std::max(1,t1r-t0r);
  int nb=g_pool.threads()==1?1:std::min(g_pool.threads()*3,nTiles);
  int rows=(nTiles+nb-1)/nb*TILE;
  nb=(nTiles*TILE+rows-1)/rows;
  std::vector<DrawStats> bs(nb);
  std::vector<std::array<long long,4>> bc(nb,{0,0,0,0});
  g_pool.run(nb,[&](int b){
    int y0=t0r*TILE+b*rows,y1=std::min(std::min(f.h,rowHi+TILE),t0r*TILE+(b+1)*rows);
    y1=std::min(y1,f.h);
    if(y0<y1)drawBand(V,f,y0,y1,bs[b],bc[b].data());
  });
  for(int b=0;b<nb;b++){
    st.clusters+=bs[b].clusters;st.triangles+=bs[b].triangles;st.occluded+=bs[b].occluded;
    st.tested+=bc[b][0];st.pixels+=bc[b][1];st.setup+=(int)bc[b][2];st.vertices+=bc[b][3];
  }
  return st;
}

DrawStats render(const Scene& s,int ei,const Camera& cam,Frame& f,const std::vector<CarInst>& cars,Frame* mirror,float time) {
  auto t0=std::chrono::steady_clock::now();
  float jx=0,jy=0;
  if(f.taa){
    // Halton (2,3) sub-pixel offsets, in pixels.
    auto halton=[](unsigned i,unsigned b){float r=0,fr=1;while(i){fr/=b;r+=fr*(i%b);i/=b;}return r;};
    unsigned n=f.frameNo%32+1;
    jx=halton(n,2)-.5f;jy=halton(n,3)-.5f;
  }
  if(f.era!=ei){f.prev.valid=false;f.era=ei;}
  f.dyn.resize((size_t)f.w*f.h);
  const bool hasWater=mirror&&s.waterY>-1e8f;
  if(hasWater){
    f.waterF.assign((size_t)f.w*f.h,0.f);f.waterOff.assign((size_t)f.w*f.h*2,0);
  }else{f.waterF.clear();f.waterOff.clear();}
  // Which cars stand still since the last frame (the same model and transform at the same place
  // in the list): their pixels keep Frame::dyn 2, the moving ones 1 (resolveTemporal).
  std::vector<uint8_t> still(cars.size(),0);
  for(size_t i=0;i<cars.size()&&i<f.lastCars.size();i++)
    still[i]=cars[i].model==f.lastCars[i].model&&!std::memcmp(cars[i].m,f.lastCars[i].m,sizeof cars[i].m);
  f.lastCars=cars;
  DrawStats st=renderView(s,ei,cam,f,cars,still,time,false,0,f.h,jx,jy);
  if(hasWater){
    // Rows that show water: the reflection pass draws only those (plus the ripple's reach).
    int y0=f.h,y1=0;
    for(int y=0;y<f.h;y++){const float* w=&f.waterF[(size_t)y*f.w];for(int x=0;x<f.w;x++)if(w[x]>0){y0=std::min(y0,y);y1=y+1;break;}}
    if(y0<y1){
      Frame& M=*mirror;
      M.taa=false;M.resize(f.w,f.h);M.dyn.resize((size_t)f.w*f.h);
      int lo=std::max(0,y0-48),hi=std::min(f.h,y1+48);
      DrawStats ms=renderView(s,ei,cam,M,cars,still,time,true,lo,hi,jx,jy);
      st.triangles+=ms.triangles;st.pixels+=ms.pixels;
      const int W=f.w,H=f.h;
      int nb=std::min(H,g_pool.threads()*2);
      static const float WSKY=getenv("WSKY")?atof(getenv("WSKY")):1.4f,WBANK=getenv("WBANK")?atof(getenv("WBANK")):.55f;
      static const float WK0=getenv("WK")?atof(getenv("WK")):.17f,WK1=WK0*.97f,WK2=WK0*.64f;
      g_pool.run(nb,[&](int b){
        for(int y=std::max(y0,H*b/nb);y<std::min(y1,H*(b+1)/nb);y++)for(int x=0;x<W;x++){
          size_t i=(size_t)y*W+x;float k=f.waterF[i];
          if(k<=0)continue;
          int mx=std::clamp(x+f.waterOff[i*2],0,W-1),my=std::clamp(y+f.waterOff[i*2+1],lo,hi-1);
          size_t j=(size_t)my*W+mx;
          // the reflected scene, dimmed by the water's tint: a murky olive river, so the
          // reflected blue sky comes back grey-green as in the photo
          // (the photo: the body rgb ~69 68 54, the sky's reflection only ~108 108 98: a dull,
          // greyed mirror, the blue mostly gone)
          const float* m=&M.color[j*3];float* o=&f.color[i*3];
          float lm=m[0]*.3f+m[1]*.59f+m[2]*.11f,ds=.6f;
          float m0=m[0]+(lm-m[0])*ds,m1=m[1]+(lm-m[1])*ds,m2=m[2]+(lm-m[2])*ds;
          // The murky water flattens what it mirrors: the sky (and its clouds) comes back as
          // an even grey, and the banks much darker than they look in air (the photo: the
          // ivy wall mirrors as a dark olive band, the leaves seen from under their shade).
          float g;
          const bool bank=M.depth[j]>0;
          if(!bank)g=std::pow(WSKY/std::max(lm,1e-3f),.6f);
          else{
            g=WBANK*std::pow(WSKY/std::max(lm,1e-3f),.5f);
            m0+=(lm-m0)*.6f;m1+=(lm-m1)*.6f;m2+=(lm-m2)*.6f;
          }
          m0*=g;m1*=g;m2*=g;
          o[0]+=m0*k*WK0;o[1]+=m1*k*WK1;o[2]+=m2*k*WK2;
        }
      });
    }
  }
  if(!getenv("TP_NOAO"))ambientOcclusion(f.cur,f);
  if(f.taa)resolveTemporal(f);
  f.prev=f.cur;f.frameNo++;
  st.ms=std::chrono::duration<double,std::milli>(std::chrono::steady_clock::now()-t0).count();
  return st;
}

// ---- the look: sunlit haze, bloom, then the tone curve, grade and grain.

// Sunlight scattered toward the eye: strong around the sun, growing with
// distance. Sky pixels count as far away.
static void sunHaze(const Era& e,Frame& f){
  if(e.glow.x+e.glow.y+e.glow.z<=0)return;
  const int W=f.w,H=f.h;
  const Frame::View& c=f.cur;
  int nb=std::min(H,g_pool.threads()*2);
  g_pool.run(nb,[&](int b){
    for(int y=H*b/nb;y<H*(b+1)/nb;y++){
      float ny=(1-2*(y+.5f)/H)/c.fy;
      for(int x=0;x<W;x++){
        size_t i=(size_t)y*W+x;
        float nx=(2*(x+.5f)/W-1)/c.fx;
        Vec3 d=normalize(c.right*nx+c.up*ny-c.back);
        float mu=std::max(0.f,dot(d,e.sun));
        // Henyey-Greenstein-ish lobes: a wide one and a tight one.
        float m2=mu*mu,m4=m2*m2,m8=m4*m4;
        float phase=.10f+.45f*m4+.45f*m8*m8*m2;
        float q=f.depth[i];
        float dist=q>0?1/q:4000;
        float amt=1-std::exp(-dist/e.hazeDist);
        if(q<=0)amt*=.3f;   // the backdrop already has its own haze
        // Less haze looking up: the air thins.
        amt*=1-.6f*std::max(0.f,d.y);
        float* o=&f.color[i*3];
        float k=phase*amt;
        o[0]+=e.glow.x*k;o[1]+=e.glow.y*k;o[2]+=e.glow.z*k;
      }
    }
  });
}

// Bloom: bright parts bleed light into their surroundings. A quarter-size
// bright pass, blurred at two sizes, added back.
static float g_bloomCap=getenv("TP_BLOOMCAP")?(float)atof(getenv("TP_BLOOMCAP")):2.f;
static void bloom(const Era& e,Frame& f){
  if(e.bloom<=0)return;
  const int W=f.w,H=f.h;
  const int S=4,bw=(W+S-1)/S,bh=(H+S-1)/S;
  if(bw<4||bh<4)return;
  static std::vector<float> a,t,b2;
  a.assign((size_t)bw*bh*3,0);t.assign(a.size(),0);
  float ex=e.exposure;
  for(int y=0;y<bh;y++)for(int x=0;x<bw;x++){
    float s[3]={0,0,0};int n=0;
    for(int dy=0;dy<S;dy++)for(int dx=0;dx<S;dx++){
      int xx=std::min(W-1,x*S+dx),yy=std::min(H-1,y*S+dy);
      const float* p=&f.color[((size_t)yy*W+xx)*3];
      s[0]+=p[0];s[1]+=p[1];s[2]+=p[2];n++;
    }
    float r=s[0]/n*ex,g=s[1]/n*ex,bl=s[2]/n*ex;
    float l=r*.2126f+g*.7152f+bl*.0722f;
    // Soft knee from 0.75 up, and a cap: a film or a sensor clips, so a sunlit white wall many
    // times over white glows no more than a little over it (the low, strong sun of the clear
    // era made whole sunlit facades spill a haze of white over everything near them)
    float k=std::max(0.f,std::min(l,g_bloomCap)-.75f);k=k*k/(k+.35f);
    float sc=l>0?k/l:0;
    float* o=&a[((size_t)y*bw+x)*3];o[0]=r*sc;o[1]=g*sc;o[2]=bl*sc;
  }
  auto blur=[&](std::vector<float>& img,int rad){
    std::vector<float> w(rad+1);float sum=0;
    for(int i=0;i<=rad;i++){w[i]=std::exp(-(float)(i*i)/(2*(rad*.45f)*(rad*.45f)));sum+=i?2*w[i]:w[i];}
    for(auto& v:w)v/=sum;
    for(int y=0;y<bh;y++)for(int x=0;x<bw;x++)for(int k=0;k<3;k++){
      float s=0;for(int i=-rad;i<=rad;i++){int xx=std::clamp(x+i,0,bw-1);s+=img[((size_t)y*bw+xx)*3+k]*w[std::abs(i)];}
      t[((size_t)y*bw+x)*3+k]=s;
    }
    for(int y=0;y<bh;y++)for(int x=0;x<bw;x++)for(int k=0;k<3;k++){
      float s=0;for(int i=-rad;i<=rad;i++){int yy=std::clamp(y+i,0,bh-1);s+=t[((size_t)yy*bw+x)*3+k]*w[std::abs(i)];}
      img[((size_t)y*bw+x)*3+k]=s;
    }
  };
  b2=a;
  int r1=std::max(2,bw/80),r2=std::max(4,bw/18);
  blur(a,r1);blur(b2,r2);
  float s1=e.bloom*.6f/ex,s2=e.bloom/ex;
  int nb=std::min(H,g_pool.threads()*2);
  g_pool.run(nb,[&](int b){
    for(int y=H*b/nb;y<H*(b+1)/nb;y++){
      float fy=std::clamp((y+.5f)/S-.5f,0.f,(float)bh-1.001f);int y0=(int)fy;float ay=fy-y0;int y1=std::min(bh-1,y0+1);
      for(int x=0;x<W;x++){
        float fx=std::clamp((x+.5f)/S-.5f,0.f,(float)bw-1.001f);int x0=(int)fx;float ax=fx-x0;int x1=std::min(bw-1,x0+1);
        float* o=&f.color[((size_t)y*W+x)*3];
        for(int k=0;k<3;k++){
          auto at=[&](const std::vector<float>& m){
            return (m[((size_t)y0*bw+x0)*3+k]*(1-ax)+m[((size_t)y0*bw+x1)*3+k]*ax)*(1-ay)+
                   (m[((size_t)y1*bw+x0)*3+k]*(1-ax)+m[((size_t)y1*bw+x1)*3+k]*ax)*ay;
          };
          o[k]+=at(a)*s1+at(b2)*s2;
        }
      }
    }
  });
}

// optics.ts: vignette, exposure, the "shoulder" curve, saturation and sRGB.
// AgX (Blender's, as in kamakura_crossing_wasm): a filmic curve whose
// highlights roll off toward white without skewing hue. Out: display-referred.
static inline void agx(float c[3]){
  static const float inM[9]={0.842479062253094f,0.0423282422610123f,0.0423756549057051f,
                             0.0784335999999992f,0.878468636469772f,0.0784336f,
                             0.0792237451477643f,0.0791661274605434f,0.879142973793104f};
  static const float outM[9]={1.19687900512017f,-0.0528968517574562f,-0.0529716355144438f,
                              -0.0980208811401368f,1.15190312990417f,-0.0980434501171241f,
                              -0.0990297440797205f,-0.0989611768448433f,1.15107367264116f};
  auto mul=[](const float* M,const float* v,float* o){
    for(int k=0;k<3;k++)o[k]=M[k]*v[0]+M[3+k]*v[1]+M[6+k]*v[2];
  };
  // The curve per channel, tabulated over its log2 domain.
  static float lut[4097];
  static bool init=[]{
    for(int i=0;i<=4096;i++){
      float x=i/4096.f,x2=x*x,x4=x2*x2;
      float y=15.5f*x4*x2-40.14f*x4*x+31.96f*x4-6.868f*x2*x+.4298f*x2+.1191f*x-.00232f;
      lut[i]=std::pow(std::max(y,0.f),1.12f);
    }
    return true;
  }();
  (void)init;
  float a[3];
  mul(inM,c,a);
  for(float& x:a){
    float t=std::clamp((fastLog2(std::max(x,1e-10f))+12.47393f)*(4096/16.5f),0.f,4095.999f);
    int i=(int)t;float f=t-i;
    x=lut[i]+(lut[i+1]-lut[i])*f;
  }
  mul(outM,a,c);
  for(int k=0;k<3;k++)c[k]=std::clamp(c[k],0.f,1.f);
}
// Display (sRGB) to linear, tabulated.
static inline float srgbToLin(float v){
  static float lut[1025];
  static bool init=[]{for(int i=0;i<=1024;i++){float x=i/1024.f;lut[i]=x<=.04045f?x/12.92f:std::pow((x+.055f)/1.055f,2.4f);}return true;}();
  (void)init;
  float t=std::clamp(v,0.f,1.f)*1024;int i=std::min(1023,(int)t);float f=t-i;
  return lut[i]+(lut[i+1]-lut[i])*f;
}

// Meter the frame: log average of luminance, weighted to the centre and a
// little below it, the sky counted at a third.
static float meter(const Frame& f){
  const int W=f.w,H=f.h,st=std::max(2,std::min(W,H)/90);
  double sl=0,sw=0;
  for(int y=st/2;y<H;y+=st)for(int x=st/2;x<W;x+=st){
    size_t i=(size_t)y*W+x;
    const float* c=&f.color[i*3];
    float l=c[0]*.2126f+c[1]*.7152f+c[2]*.0722f;
    float u=(x+.5f)/W-.5f,v=(y+.5f)/H-.58f;
    float w=std::exp(-(u*u+v*v)*4)*(f.depth[i]>0?1.f:.35f);
    sl+=std::log(std::clamp(l,1e-4f,12.f))*w;sw+=w;
  }
  return sw>0?(float)(sl/sw):std::log(.18f);
}

void tonemap(const Scene& s,int ei,Frame& f) {
  const Era& E=s.eras[ei];
  sunHaze(E,f);
  bloom(E,f);
  float exposure=E.exposure,ab=E.grade;
  if(E.autoExposure){
    static const float aeAdj=getenv("TP_AEBIAS")?(float)atof(getenv("TP_AEBIAS")):0.f;
    float target=std::clamp(std::log(.18f)-meter(f)+(E.aeBias+aeAdj)*.6931472f,std::log(.05f),std::log(6.f));
    if(f.evEra!=ei||f.frameNo==0){f.ev=target;f.evEra=ei;}
    else f.ev+=(target-f.ev)*.06f;
    {static const char* fev=getenv("TP_EV");if(fev)f.ev=(float)atof(fev);}   // a fixed exposure (to compare renders)
    exposure=std::exp(f.ev);
  }
  const int W=f.w,H=f.h;
  unsigned seed=f.frameNo*2654435761u;
  int nb=std::min(H,g_pool.threads()*2);
  g_pool.run(nb,[&](int b){
  for(int y=H*b/nb;y<H*(b+1)/nb;y++)for(int x=0;x<W;x++){
    size_t i=(size_t)y*W+x;
    float lx=2*(x+.5f)/W-1,ly=2*(y+.5f)/H-1;
    float r2=lx*lx+ly*ly;
    float vig=1-(.204f-ab*.095f)*r2;
    float c[3];
    for(int k=0;k<3;k++)c[k]=std::max(0.f,f.color[i*3+k]*vig*exposure-.004f);
    float o[3];
    if(E.agx){
      // AgX, then back to linear so the grade below works as before.
      for(int k=0;k<3;k++)o[k]=c[k];
      agx(o);
      for(int k=0;k<3;k++)o[k]=srgbToLin(o[k]);
    }else{
      float Y=c[0]*.24f+c[1]*.68f+c[2]*.08f;
      float t=std::clamp((Y-1)/3,0.f,1.f);t=t*t*(3-2*t)*.09f;
      for(int k=0;k<3;k++){
        float v=c[k]+(Y-c[k])*t;
        v=v*(v*2.46f+.04f)/(v*(v*2.43f+.76f)+.147f);
        o[k]=std::clamp(v,0.f,1.f);
      }
    }
    float luma=o[0]*.23f+o[1]*.69f+o[2]*.08f;
    // Grade: cool shadows, warm light, a little more colour and contrast.
    {
      float tl=std::clamp(luma*1.6f,0.f,1.f);tl=tl*tl*(3-2*tl);
      float tint[3]={E.shadowTint.x+(E.lightTint.x-E.shadowTint.x)*tl,E.shadowTint.y+(E.lightTint.y-E.shadowTint.y)*tl,
                     E.shadowTint.z+(E.lightTint.z-E.shadowTint.z)*tl};
      for(int k=0;k<3;k++)o[k]*=tint[k];
      luma=o[0]*.23f+o[1]*.69f+o[2]*.08f;
      for(int k=0;k<3;k++)o[k]=std::max(0.f,luma+(o[k]-luma)*E.sat);
      for(int k=0;k<3;k++)o[k]=std::clamp(.5f+(o[k]-.5f)*E.contrast,0.f,1.f);
      luma=o[0]*.23f+o[1]*.69f+o[2]*.08f;
    }
    float sat=E.agx?1.f:.868f+(1.086f-.868f)*ab;
    for(int k=0;k<3;k++)o[k]=luma+(o[k]-luma)*sat;
    if(ab>0){
      float sm=std::clamp((luma-.03f)/.52f,0.f,1.f);sm=sm*sm*(3-2*sm);
      const float lo[3]={.78f,.996f,1.17f},hi[3]={1.014f,1.005f,.978f};
      for(int k=0;k<3;k++)o[k]*=1+((lo[k]+(hi[k]-lo[k])*sm)-1)*ab;
    }
    float dark=std::clamp(luma/.32f,0.f,1.f);dark=1-dark*dark*(3-2*dark);
    const float lift[3]={.0015f+.006f*ab,.006f+.012f*ab,.012f+.013f*ab};
    uint32_t px=0xff000000u;
    for(int k=0;k<3;k++){
      float v=std::max(0.f,o[k]+lift[k]*dark*E.lift);
      v=v<=.0031308f?v*12.92f:1.055f*std::pow(v,1/2.4f)-.055f;
      if(E.scurve>0){float u=std::clamp(v,0.f,1.f);v+=(u*u*(3-2*u)-u)*E.scurve;}
      // Fine film grain (also hides banding in the sky).
      unsigned hsh=(unsigned)i*747796405u+seed+k*2891336453u;hsh^=hsh>>15;hsh*=2246822519u;hsh^=hsh>>13;
      v+=((hsh&1023)/1023.f-.5f)*(2.2f/255);
      px|=(uint32_t)std::clamp((int)(v*255+.5f),0,255)<<(8*k);
    }
    f.rgba[i]=px;
  }
  });
}

} // namespace tp
