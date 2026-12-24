// Read the TKPS scene, cut meshes into clusters, and light every vertex once:
// the sun (direct, shadowed per pixel later) and the sky each vertex can see,
// measured with a few dozen orthographic depth maps from around the hemisphere.
#include "shinkoiwa.h"
#include <algorithm>
#include <chrono>
#include <cmath>
#include <cstdio>
#include <cstring>
#include <cstdlib>
#include <map>
#include <unordered_map>

namespace tp {

static void setupEra(Era& e);

Vec3 normalize(Vec3 v) {
  float l=std::sqrt(dot(v,v));
  return l>0?v*(1/l):Vec3(0,1,0);
}

static inline float srgbToLinear(float c) {
  return c<=.04045f?c/12.92f:std::pow((c+.055f)/1.055f,2.4f);
}

void Texture::buildMips() {
  mw={w};mh={h};
  hasAlpha=false;
  for(uint32_t p:mips[0])if((p>>24)<250){hasAlpha=true;break;}
  // window masks (facades): the alpha is data, averaged plainly, colour not weighted by it
  const bool dataAlpha=name.rfind("win:",0)==0;
  if(dataAlpha)hasAlpha=false;
  // Average in linear light for colour (weighted by alpha, so the clear texels of a leaf
  // card do not darken its edges), plain for alpha and data maps. Cut-out textures keep
  // their coverage at every level: the alpha is rescaled so that as many texels pass the
  // 0.5 test as in the full-size image (else far foliage thins to a few dots).
  float lut[256];
  for(int i=0;i<256;i++)lut[i]=srgb?srgbToLinear(i/255.f):i/255.f;
  float cover0=0;
  if(hasAlpha){size_t n=0;for(uint32_t p:mips[0])n+=(p>>24)>=128;cover0=(float)n/mips[0].size();}
  while(mw.back()>1||mh.back()>1){
    int pw=mw.back(),ph=mh.back();
    int nw=std::max(1,pw/2),nh=std::max(1,ph/2);
    const std::vector<uint32_t>& src=mips.back();
    std::vector<uint32_t> dst(nw*nh);
    std::vector<float> al(nw*nh);
    for(int y=0;y<nh;y++)for(int x=0;x<nw;x++){
      float c[4]={0,0,0,0},wsum=0;
      int n=0;
      for(int dy=0;dy<2;dy++)for(int dx=0;dx<2;dx++){
        int sx=std::min(pw-1,x*2+dx),sy=std::min(ph-1,y*2+dy);
        uint32_t p=src[sy*pw+sx];
        float a=(p>>24)/255.f,wt=hasAlpha?a+1e-3f:1;
        for(int k=0;k<3;k++)c[k]+=lut[(p>>(8*k))&255]*wt;
        wsum+=wt;c[3]+=a;n++;
      }
      uint32_t out=0;
      for(int k=0;k<3;k++){
        float v=c[k]/wsum;
        if(srgb)v=v<=.0031308f?v*12.92f:1.055f*std::pow(v,1/2.4f)-.055f;
        int q=(int)std::lround(std::clamp(v,0.f,1.f)*255);
        out|=(uint32_t)q<<(8*k);
      }
      al[y*nw+x]=c[3]/n;
      dst[y*nw+x]=out;
    }
    float scale=1;
    if(hasAlpha&&cover0>0){
      float lo=.25f,hi=8;
      for(int it=0;it<20;it++){
        float m=(lo+hi)/2;size_t k=0;for(float a:al)k+=a*m>=.5f;
        if((float)k/al.size()<cover0)lo=m;else hi=m;
      }
      scale=(lo+hi)/2;
    }
    for(size_t i=0;i<al.size();i++)dst[i]|=(uint32_t)std::lround(std::clamp(al[i]*scale,0.f,1.f)*255)<<24;
    (void)dataAlpha;
    mips.push_back(std::move(dst));
    mw.push_back(nw);mh.push_back(nh);
  }
}

float Walkway::heightAt(float x,float z) const {
  if(axis<0)return y0;
  float t=axis==0?(x-x0)/(x1-x0):(z-z0)/(z1-z0);
  return y0+(y1-y0)*std::clamp(t,0.f,1.f);
}

namespace {
struct Reader {
  const uint8_t* p;const uint8_t* end;bool bad=false;
  bool need(size_t n){if((size_t)(end-p)<n){bad=true;return false;}return true;}
  uint32_t u32(){if(!need(4))return 0;uint32_t v;memcpy(&v,p,4);p+=4;return v;}
  int32_t i32(){return (int32_t)u32();}
  float f32(){if(!need(4))return 0;float v;memcpy(&v,p,4);p+=4;return v;}
  std::string str(){uint32_t n=u32();if(!need(n))return "";std::string s((const char*)p,n);p+=n;p+=(4-n%4)%4;return s;}
  template<class T> void arr(std::vector<T>& v,size_t n){if(!need(n*sizeof(T)))return;v.resize(n);memcpy(v.data(),p,n*sizeof(T));p+=n*sizeof(T);}
};

std::string jsonString(const std::string& js,const char* key) {
  std::string k=std::string("\"")+key+"\":\"";
  size_t a=js.find(k);
  if(a==std::string::npos)return "";
  a+=k.size();
  size_t b=js.find('"',a);
  return js.substr(a,b-a);
}
bool jsonTrue(const std::string& js,const char* key) {
  return js.find(std::string("\"")+key+"\":true")!=std::string::npos;
}
}

bool parseScene(const uint8_t* data,size_t size,Scene& s,void (*onEras)(Scene&,void*),void* user) {
  Reader r{data,data+size};
  if(size<8||memcmp(data,"TKPS",4)){s.error="not a TKPS scene";return false;}
  r.p+=4;
  uint32_t ver=r.u32(),nEra=r.u32(),nTex=r.u32(),nMat=r.u32(),nMesh=r.u32();
  if(ver!=3){s.error="TKPS version";return false;}
  std::vector<std::string> eraNames;
  for(uint32_t i=0;i<nEra;i++)eraNames.push_back(r.str());
  beginScene(s,eraNames);
  if(onEras)onEras(s,user);
  for(uint32_t i=0;i<nTex&&!r.bad;i++){
    uint32_t w=r.u32(),h=r.u32(),f=r.u32();
    std::string name=r.str();
    std::vector<uint32_t> px;
    r.arr(px,(size_t)w*h);
    if(!r.bad)addTexture(s,w,h,f,name,px.data());
  }
  for(uint32_t i=0;i<nMat&&!r.bad;i++){
    float f[10];int maps[3];
    for(int k=0;k<6;k++)f[k]=r.f32();
    for(int k=0;k<3;k++)maps[k]=r.i32();
    for(int k=6;k<10;k++)f[k]=r.f32();
    uint32_t flags=r.u32();
    std::string info=r.str();
    addMaterial(s,f,maps,flags,info);
  }
  for(uint32_t i=0;i<nMesh&&!r.bad;i++){
    uint32_t era=r.u32(),mat=r.u32(),nv=r.u32(),ni=r.u32(),flags=r.u32();
    std::vector<float> pos,nrm,uv,col,gain;
    std::vector<uint32_t> idx;
    r.arr(pos,(size_t)nv*3);r.arr(nrm,(size_t)nv*3);
    if(flags&1)r.arr(uv,(size_t)nv*2);
    if(flags&2)r.arr(col,(size_t)nv*3);
    if(flags&4)r.arr(gain,nv);
    r.arr(idx,ni);
    if(r.bad)break;
    addMesh(s,era,mat,nv,ni,pos.data(),nrm.data(),uv.empty()?nullptr:uv.data(),col.empty()?nullptr:col.data(),
            gain.empty()?nullptr:gain.data(),idx.data());
  }
  uint32_t nObs=r.u32();
  for(uint32_t i=0;i<nObs&&!r.bad;i++){
    Obstacle o;o.x=r.f32();o.z=r.f32();o.w=r.f32();o.d=r.f32();o.y0=r.f32();o.y1=r.f32();
    s.obstacles.push_back(o);
  }
  uint32_t nWalk=r.u32();
  for(uint32_t i=0;i<nWalk&&!r.bad;i++){
    Walkway w;w.x0=r.f32();w.z0=r.f32();w.x1=r.f32();w.z1=r.f32();w.y0=r.f32();w.y1=r.f32();w.axis=(int)r.f32();
    s.walkways.push_back(w);
  }
  for(int k=0;k<4;k++)s.spawn[k]=r.f32();
  for(int k=0;k<4;k++)s.view[k]=r.f32();
  for(int k=0;k<4;k++)s.region[k]=r.f32();
  s.waterY=r.f32();
  if(r.bad){s.error="truncated scene";return false;}
  return true;
}

void beginScene(Scene& s,const std::vector<std::string>& eraNames) {
  s=Scene();
  for(auto& n:eraNames){
    Era e;e.name=n;
    s.eraModel.push_back(n.rfind("car:",0)==0?s.nModels++:-1);
    setupEra(e);
    s.eras.push_back(e);
  }
  for(auto& e:s.eras)e.modelClusters.resize(s.nModels);
}

int addTexture(Scene& s,int w,int h,uint32_t f,const std::string& name,const uint32_t* rgba) {
  Texture t;
  t.w=w;t.h=h;
  t.repeatS=f&1;t.repeatT=f&2;t.srgb=(f&4)!=0;t.flipY=(f&8)!=0;
  t.name=name;
  t.mips.emplace_back(rgba,rgba+(size_t)w*h);
  t.buildMips();
  s.textures.push_back(std::move(t));
  return (int)s.textures.size()-1;
}

int addMaterial(Scene& s,const float f[10],const int maps[3],uint32_t flags,const std::string& info) {
  Material m;
  m.color={f[0],f[1],f[2]};
  m.emissive={f[3],f[4],f[5]};
  m.map=maps[0];m.emap=maps[1];m.amap=maps[2];
  m.rough=f[6];m.metal=f[7];m.opacity=f[8];m.alphaTest=f[9];
  m.flags=flags;
  m.info=info;
  m.finish=jsonString(info,"finish");
  m.organic=jsonTrue(info,"organic");
  m.thin=m.organic&&m.finish=="grass";
  m.indoor=jsonTrue(info,"indoor");
  m.shade=jsonTrue(info,"shade");
  m.shadowOnly=jsonTrue(info,"shadowOnly");
  m.canopy=jsonTrue(info,"canopy");
  m.cleared=jsonTrue(info,"cleared");
  m.water=jsonTrue(info,"water");
  {size_t a=info.find("\"weather\":");if(a!=std::string::npos)m.weatherAmt=(float)atof(info.c_str()+a+10);}
  {size_t a=info.find("\"gain\":");if(a!=std::string::npos)m.gain=(float)atof(info.c_str()+a+7);}
  auto num=[&](const char* k,float& v){std::string key=std::string("\"")+k+"\":";size_t a=info.find(key);if(a!=std::string::npos)v=(float)atof(info.c_str()+a+key.size());};
  num("winBays",m.winBays);num("winStoreys",m.winStoreys);num("winLit",m.winLit);num("winBlind",m.winBlind);num("winDepth",m.winDepth);
  if(getenv("TP_MATLIST"))fprintf(stderr,"mat %d %.2f %.2f %.2f map %d %s\n",(int)s.materials.size(),m.color.x,m.color.y,m.color.z,m.map,info.c_str());
  s.materials.push_back(m);
  return (int)s.materials.size()-1;
}

// ---- sky (an equirectangular panorama turned so its sun sits at e.sun)
bool loadSky(const uint8_t* data,size_t size,Sky& sky) {
  if(size<12||memcmp(data,"TKSK",4))return false;
  uint32_t w,h;memcpy(&w,data+4,4);memcpy(&h,data+8,4);
  if(size!=12+(size_t)w*h*4)return false;
  sky.w=w;sky.h=h;sky.rgb.resize((size_t)w*h*3);
  float best=0;size_t at=0;
  for(size_t i=0;i<(size_t)w*h;i++){
    const uint8_t* q=data+12+i*4;
    float sc=q[3]?std::ldexp(1.f,(int)q[3]-128-8):0;
    for(int k=0;k<3;k++)sky.rgb[i*3+k]=(q[k]+.5f)*sc;
    float m=sky.rgb[i*3]+sky.rgb[i*3+1]+sky.rgb[i*3+2];
    if(i<(size_t)w*h/2&&m>best){best=m;at=i;}
  }
  // A clear sun (far brighter than the sky) fixes where the panorama's sun is.
  if(best>300){
    sky.uSun=((at%w)+.5f)/w;
    sky.elevSun=(.5f-((at/w)+.5f)/h)*3.14159265f;
  }
  return true;
}

bool loadClouds(Sky& sky,const uint8_t* rgba,int w,int h,float e0,float e1,float scale,
                const uint8_t* clear,size_t clearSize) {
  if(clearSize<12||memcmp(clear,"TKCS",4))return false;
  uint32_t qw,qh;memcpy(&qw,clear+4,4);memcpy(&qh,clear+8,4);
  if(clearSize!=12+(size_t)qw*qh*12)return false;
  sky.clear.resize((size_t)qw*qh*3);memcpy(sky.clear.data(),clear+12,sky.clear.size()*4);
  sky.qw=qw;sky.qh=qh;
  sky.layer.assign(rgba,rgba+(size_t)w*h*4);
  sky.cw=w;sky.ch=h;sky.ce0=e0;sky.ce1=e1;sky.cS=scale;
  return true;
}
float Sky::uOf(Vec3 ray,Vec3 sun) const {
  float u=uSun+(std::atan2(ray.z,ray.x)-std::atan2(sun.z,sun.x))*.15915494f;
  return u-std::floor(u);
}
Vec3 Sky::clearAt(Vec3 ray,Vec3 sun) const {
  float e=std::asin(std::clamp(ray.y,0.f,1.f));
  float fx=uOf(ray,sun)*qw-.5f,fy=(1-e*.63661977f)*qh-.5f;
  int x0=(int)std::floor(fx),y0=std::clamp((int)std::floor(fy),0,qh-2);
  float ax=fx-x0,ay=std::clamp(fy-y0,0.f,1.f);
  Vec3 c;
  for(int k=0;k<4;k++){
    int dx=k&1,dy=k>>1,x=((x0+dx)%qw+qw)%qw;
    const float* p=&clear[((size_t)(y0+dy)*qw+x)*3];
    c=c+Vec3(p[0],p[1],p[2])*((dx?ax:1-ax)*(dy?ay:1-ay));
  }
  return c;
}
float Sky::cloudAt(Vec3 ray,Vec3 sun,Vec3& light) const {
  light={0,0,0};
  float e=std::asin(std::clamp(ray.y,-1.f,1.f));
  if(e<ce0||e>ce1)return 0;
  float fx=uOf(ray,sun)*cw-.5f,fy=(ce1-e)/(ce1-ce0)*ch-.5f;
  int x0=(int)std::floor(fx),y0=std::clamp((int)std::floor(fy),0,ch-2);
  float ax=fx-x0,ay=std::clamp(fy-y0,0.f,1.f);
  // decode table for the 1/2.2 colour (light already weighted by the opacity)
  static const struct D{float t[256];D(){for(int i=0;i<256;i++)t[i]=std::pow(i/255.f,2.2f);}} dec;
  float A=0;Vec3 L;
  for(int k=0;k<4;k++){
    int dx=k&1,dy=k>>1,x=((x0+dx)%cw+cw)%cw;
    const uint8_t* p=&layer[((size_t)(y0+dy)*cw+x)*4];
    float wt=(dx?ax:1-ax)*(dy?ay:1-ay);
    A+=p[3]*(1/255.f)*wt;L=L+Vec3(dec.t[p[0]],dec.t[p[1]],dec.t[p[2]])*wt;
  }
  light=L*cS;
  return A;
}

static float smoothstep(float a,float b,float x) {
  float t=std::clamp((x-a)/(b-a),0.f,1.f);
  return t*t*(3-2*t);
}
static Vec3 mixv(Vec3 a,Vec3 b,float t){return a+(b-a)*t;}

Vec3 Sky::at(Vec3 ray,Vec3 sun,bool tilt) const {
  if(!w)return {.5f,.5f,.5f};
  float elev=std::asin(std::clamp(ray.y,-1.f,1.f));
  float azi=std::atan2(ray.z,ray.x)-std::atan2(sun.z,sun.x);
  // Tilt the panorama so its sun sits at our sun's height; the zenith stays.
  if(tilt&&elevSun>-1){
    float sh=std::asin(std::clamp(sun.y,-1.f,1.f));
    elev-=(sh-elevSun)*(1-smoothstep(sh,1.55f,elev));
  }
  float u=uSun+azi*.15915494f,v=.5f+elev*.31830989f;
  u-=std::floor(u);
  v=std::clamp(v,0.f,1.f);
  // v=1 is the zenith; row 0 is the top of the panorama.
  float fx=u*w-.5f,fy=(1-v)*h-.5f;
  int x0=(int)std::floor(fx),y0=(int)std::floor(fy);
  float ax=fx-x0,ay=fy-y0;
  Vec3 c;
  for(int k=0;k<4;k++){
    int dx=k&1,dy=k>>1;
    int x=((x0+dx)%w+w)%w,y=std::clamp(y0+dy,0,h-1);
    float wt=(dx?ax:1-ax)*(dy?ay:1-ay);
    const float* p=&rgb[((size_t)y*w+x)*3];
    c=c+Vec3(p[0],p[1],p[2])*wt;
  }
  return c;
}

// ---- baked indirect light
bool loadGI(const uint8_t* data,size_t size,GIGrid& g) {
  // HGI1: float32 values; HGI2: float16 (bake/gi.mjs)
  if(size<40||(memcmp(data,"HGI1",4)&&memcmp(data,"HGI2",4)))return false;
  const bool half=data[3]=='2';
  uint32_t n[3];memcpy(n,data+4,12);
  float f[6];memcpy(f,data+16,24);
  size_t count=(size_t)n[0]*n[1]*n[2]*18;
  if(size!=40+count*(half?2:4))return false;
  g.nu=n[0];g.nv=n[1];g.ny=n[2];g.u0=f[0];g.v0=f[1];g.y0=f[2];g.pu=f[3];g.pv=f[4];g.py=f[5];
  g.d.resize(count);
  if(half){
    for(size_t i=0;i<count;i++){
      uint16_t h;memcpy(&h,data+40+i*2,2);
      uint32_t sgn=(uint32_t)(h&0x8000)<<16,e=(h>>10)&31,m=h&1023,x;
      if(e==0)x=sgn;else x=sgn|((e-15+127)<<23)|(m<<13);
      memcpy(&g.d[i],&x,4);
    }
  }else memcpy(g.d.data(),data+40,count*4);
  g.ok=true;
  return true;
}

Vec3 GIGrid::sample(Vec3 p,Vec3 n,float dx,float dz,float& inside) const {
  inside=0;
  if(!ok)return {};
  // Sample clear of the probes inside solids (cells are 1-1.25 m).
  Vec3 q=p+n*.7f;
  float u=q.x*dx+q.z*dz,v=q.x*dz-q.z*dx;
  float fu=(u-u0)/pu,fv=(v-v0)/pv,fy=(q.y-y0)/py;
  float edge=std::min({fu,fv,fy,nu-1-fu,nv-1-fv,ny-1-fy});
  if(edge<=0)return {};
  inside=std::min(1.f,edge/2);inside=inside*inside*(3-2*inside);
  int iu=std::min(nu-2,(int)fu),iv=std::min(nv-2,(int)fv),iy=std::min(ny-2,(int)fy);
  float au=fu-iu,av=fv-iv,ay=fy-iy;
  float nlv=n.x*dz-n.z*dx,nly=n.y,nlu=n.x*dx+n.z*dz;
  int faces[3]={nlv>=0?0:1,nly>=0?2:3,nlu>=0?4:5};
  float w[3]={nlv*nlv,nly*nly,nlu*nlu};
  Vec3 r;
  for(int c=0;c<8;c++){
    int du=c&1,dv=(c>>1)&1,dy=(c>>2)&1;
    float wt=(du?au:1-au)*(dv?av:1-av)*(dy?ay:1-ay);
    const float* k=&d[(((size_t)(iy+dy)*nv+(iv+dv))*nu+(iu+du))*18];
    for(int a=0;a<3;a++){const float* f=k+faces[a]*3;r=r+Vec3(f[0],f[1],f[2])*(wt*w[a]);}
  }
  return r;
}

// ---- eras: a summer afternoon, an evening, a snowy winter day.
// World: x east, z south. The Sobu Line runs south-west to north-east (world/frame.ts).
static void setupEra(Era& e) {
  if(e.name=="clear"){
    // A clear September afternoon at Shin-Koiwa (the Commons photo of the rapid platform,
    // 2019-09-19; the boards show trains at 15:4x, so about 15:35): the sun in the west-south-west
    // (azimuth 248 deg), 29 deg up, ahead and to the right of the view down the platform toward
    // Tokyo: it comes in under the canopy from the track 4 side at a slant, and the gaps between
    // the door cabinets throw long diagonal strips of sun across the deck (also bake/gi.mjs and
    // viewer/main.ts)
    e.sun=normalize({-.811f,.485f,.328f});e.sunPower={70.4f,61.8f,48.8f};   // strong (1.6 x the GI bake's, bake/gi.mjs): the photo's sunlit patches burn out against the shade under the canopy
    if(const char* sp=getenv("TP_SUNK")){float k=(float)atof(sp);e.sunPower=e.sunPower*k;}   // TP_SUNK=k: try a stronger / weaker sun
    if(const char* ts=getenv("TP_SUN")){float az,el;if(sscanf(ts,"%f,%f",&az,&el)==2){az*=.0174533f;el*=.0174533f;e.sun={std::sin(az)*std::cos(el),std::sin(el),-std::cos(az)*std::cos(el)};}}   // TP_SUN=azimuth,elevation (deg): to try the sun in the native shot
    // The look of the photo: warm light, neutral shades, a gentle S-curve (deep blacks, soft
    // highlights), the darks not lifted blue, a light warm haze into the distance.
    e.fog={.78f,.76f,.72f};e.fogDensity=.0007f;e.exposure=1;e.skyGain=1.3f;
    e.skyView=1.25f;e.skySat=2.2f;e.skyPolar=.2f;
    e.groundAlbedo=.2f;e.glow={.14f,.12f,.1f};e.hazeDist=3000;e.bloom=.08f;e.sat=.95f;e.contrast=1.f;
    e.agx=false;e.autoExposure=true;e.aeBias=.15f;   // (.35 before the sun moved to 248 deg: with less of the deck in the sun the meter opens up) the film curve, not AgX: a crisp sunny photo whose sunlit floor clips to white
    e.shadowTint={1.f,1.f,1.02f};e.lightTint={1.07f,1.f,.9f};e.scurve=.35f;e.lift=.25f;
    e.horizonHaze=.8f;e.horizonTint={.85f,1.08f,1.32f};
  }else{
    // Overcast (both reference photos): a bright, even sky, the sun a faint glow through the
    // cloud in the south-west; soft light from above, no hard shadows.
    e.sun=normalize({-.45f,.75f,.48f});e.sunPower={1.1f,1.05f,1.0f};
    e.fog={.66f,.68f,.73f};e.fogDensity=.00045f;e.exposure=1;e.skyGain=1.15f;
    e.skyView=.7f;e.skySat=1.3f;e.skyPolar=0;
    e.groundAlbedo=.18f;e.glow={.05f,.05f,.055f};e.hazeDist=2500;e.bloom=.05f;e.sat=1.08f;e.contrast=1.1f;
    e.agx=true;e.autoExposure=true;e.aeBias=-.15f;
    e.shadowTint={.98f,.99f,1.02f};e.lightTint={1.01f,1.f,.99f};
  }
  // Tuning aid (native tools): TP_ERA="key=v[,v,v];..." overrides the look.
  if(const char* ov=getenv("TP_ERA")){
    std::string all=ov;size_t p=0;
    while(p<all.size()){size_t q=all.find(';',p);if(q==std::string::npos)q=all.size();std::string kv=all.substr(p,q-p);p=q+1;
      size_t eq=kv.find('=');if(eq==std::string::npos)continue;std::string k=kv.substr(0,eq);float v[3]={0,0,0};
      int n=sscanf(kv.c_str()+eq+1,"%f,%f,%f",&v[0],&v[1],&v[2]);Vec3 V{v[0],n>1?v[1]:v[0],n>2?v[2]:v[0]};
      if(k=="sun")e.sun=normalize(V);else if(k=="sunPower")e.sunPower=V;else if(k=="fog")e.fog=V;else if(k=="fogDensity")e.fogDensity=v[0];
      else if(k=="aeBias")e.aeBias=v[0];else if(k=="sat")e.sat=v[0];else if(k=="contrast")e.contrast=v[0];else if(k=="scurve")e.scurve=v[0];
      else if(k=="lift")e.lift=v[0];else if(k=="lightTint")e.lightTint=V;else if(k=="shadowTint")e.shadowTint=V;else if(k=="skyView")e.skyView=v[0];
      else if(k=="skySat")e.skySat=v[0];else if(k=="skyGain")e.skyGain=v[0];else if(k=="glow")e.glow=V;else if(k=="hazeDist")e.hazeDist=v[0];else if(k=="horizonHaze")e.horizonHaze=v[0];else if(k=="horizonTint")e.horizonTint=V;
      else if(k=="bloom")e.bloom=v[0];else if(k=="agx")e.agx=v[0]>.5f;else if(k=="exposure")e.exposure=v[0];else if(k=="skyPolar")e.skyPolar=v[0];else if(k=="groundAlbedo")e.groundAlbedo=v[0];}
  }
}

static uint16_t fix(float v){return (uint16_t)std::clamp((int)std::lround(v*2048),0,65535);}

static void cut(Scene& s,int era,int model,int material,const std::vector<Vtx>& lit,const std::vector<float>& pend,
                size_t ni,const uint32_t* idx) {
  const float CELL=6;
  size_t nv=lit.size();
  std::map<std::pair<int,int>,int> cells;
  std::vector<std::unordered_map<uint32_t,uint32_t>> remap;
  size_t first=s.clusters.size();
  for(size_t t=0;t+2<ni;t+=3){
    uint32_t a=idx[t],b=idx[t+1],c=idx[t+2];
    if(a>=nv||b>=nv||c>=nv)continue;
    float cx=(lit[a].x+lit[b].x+lit[c].x)/3,cz=(lit[a].z+lit[b].z+lit[c].z)/3;
    // Small cells near the station, coarse ones for the town and the mountains.
    float d=std::sqrt(cx*cx+cz*cz);
    bool train=model>=0;
    float cell=train?21.f:d<160?CELL:d<700?36.f:400.f;
    int lvl=train?0:d<160?0:d<700?1:2;
    std::pair<int,int> key{(int)std::floor(cx/cell)*4+lvl,(int)std::floor(cz/cell)};
    auto it=cells.find(key);
    int ci;
    if(it==cells.end()){
      ci=(int)s.clusters.size();
      cells[key]=ci;
      Cluster cl;cl.material=material;cl.era=era;cl.model=model;
      cl.bmin={1e9f,1e9f,1e9f};cl.bmax={-1e9f,-1e9f,-1e9f};
      s.clusters.push_back(std::move(cl));
      remap.emplace_back();
    }else ci=it->second;
    Cluster& cl=s.clusters[ci];
    auto& rm=remap[ci-first];
    for(uint32_t vi:{a,b,c}){
      auto f=rm.find(vi);
      uint32_t nIdx;
      if(f==rm.end()){
        nIdx=(uint32_t)cl.v.size();
        rm[vi]=nIdx;
        cl.v.push_back(lit[vi]);
        cl.pend.insert(cl.pend.end(),&pend[vi*6],&pend[vi*6+6]);
        const Vtx& q=lit[vi];
        cl.bmin={std::min(cl.bmin.x,q.x),std::min(cl.bmin.y,q.y),std::min(cl.bmin.z,q.z)};
        cl.bmax={std::max(cl.bmax.x,q.x),std::max(cl.bmax.y,q.y),std::max(cl.bmax.z,q.z)};
      }else nIdx=f->second;
      cl.idx.push_back(nIdx);
    }
  }
  for(size_t c=first;c<s.clusters.size();c++){
    Cluster& cl=s.clusters[c];
    cl.v.shrink_to_fit();cl.idx.shrink_to_fit();
    if(cl.model>=0)s.eras[cl.era].modelClusters[cl.model].push_back((int)c);
    else s.eras[cl.era].clusters.push_back((int)c);
    s.triangles+=cl.idx.size()/3;
    s.vertices+=cl.v.size();
  }
}

void addMesh(Scene& s,int era,int material,size_t nv,size_t ni,const float* pos,const float* nrm,
             const float* uv,const float* col,const float* gain,const uint32_t* idx) {
  if(era<0||era>=(int)s.eras.size()||material<0||material>=(int)s.materials.size())return;
  const Material& mat=s.materials[material];
  std::vector<Vtx> lit(nv);
  std::vector<float> pend(nv*6);
  for(size_t i=0;i<nv;i++){
    Vtx& v=lit[i];
    Vec3 n=normalize({nrm[i*3],nrm[i*3+1],nrm[i*3+2]});
    if(mat.flags&M_BACK)n=n*-1;
    v.x=pos[i*3];v.y=pos[i*3+1];v.z=pos[i*3+2];
    v.u=uv?uv[i*2]:0;
    v.v=uv?uv[i*2+1]:0;
    v.em=fix(gain?gain[i]:1);
    v.nrm=octEncode(n);
    Vec3 albedo=mat.color;
    if(col)albedo=albedo*Vec3(col[i*3],col[i*3+1],col[i*3+2]);
    float* p=&pend[i*6];
    p[0]=albedo.x;p[1]=albedo.y;p[2]=albedo.z;p[3]=n.x;p[4]=n.y;p[5]=n.z;
  }
  if(s.eraModel[era]>=0){
    // A car model runs in every era: one lit copy each.
    for(int e=0;e<(int)s.eras.size();e++)if(s.isWorldEra(e))cut(s,e,s.eraModel[era],material,lit,pend,ni,idx);
  }else cut(s,era,-1,material,lit,pend,ni,idx);
}

// ---- depth maps (sun shadow and sky visibility)

void renderDepth(const Scene& s,int ei,Vec3 dir,Vec3 lo,Vec3 hi,int w,int h,Shadow& sh,bool withCutouts) {
  const Era& e=s.eras[ei];
  Vec3 fwd=normalize(dir)*-1;       // looking from the light toward the scene
  Vec3 up=std::fabs(fwd.y)>.99f?Vec3(0,0,1):Vec3(0,1,0);
  Vec3 rx=normalize(cross(fwd,up));
  Vec3 ry=cross(rx,fwd);
  // Fit the box in light space.
  float l=1e30f,r=-1e30f,b=1e30f,t=-1e30f;
  for(int k=0;k<8;k++){
    Vec3 p{k&1?hi.x:lo.x,k&2?hi.y:lo.y,k&4?hi.z:lo.z};
    float px=dot(p,rx),py=dot(p,ry);
    l=std::min(l,px);r=std::max(r,px);b=std::min(b,py);t=std::max(t,py);
  }
  sh.w=w;sh.h=h;
  sh.depth.assign((size_t)w*h,1e9f);
  float sx=w/(r-l),sy=h/(t-b);
  sh.m[0]=rx.x*sx;sh.m[1]=rx.y*sx;sh.m[2]=rx.z*sx;sh.m[3]=-l*sx;
  sh.m[4]=-ry.x*sy;sh.m[5]=-ry.y*sy;sh.m[6]=-ry.z*sy;sh.m[7]=t*sy;
  sh.m[8]=fwd.x;sh.m[9]=fwd.y;sh.m[10]=fwd.z;sh.m[11]=0;
  std::vector<float> P;
  for(int ci:e.clusters){
    const Cluster& cl=s.clusters[ci];
    if(cl.model>=0)continue;
    const Material& m=s.materials[cl.material];
    if(m.blend()||m.water)continue;
    if(m.cutout()&&!withCutouts)continue;
    if(m.thin)continue;
    size_t nv=cl.v.size();
    P.resize(nv*3);
    for(size_t i=0;i<nv;i++){
      const Vtx& v=cl.v[i];
      P[i*3]=sh.m[0]*v.x+sh.m[1]*v.y+sh.m[2]*v.z+sh.m[3];
      P[i*3+1]=sh.m[4]*v.x+sh.m[5]*v.y+sh.m[6]*v.z+sh.m[7];
      P[i*3+2]=sh.m[8]*v.x+sh.m[9]*v.y+sh.m[10]*v.z+sh.m[11];
    }
    for(size_t t2=0;t2+2<cl.idx.size();t2+=3){
      const float* p[3]={&P[cl.idx[t2]*3],&P[cl.idx[t2+1]*3],&P[cl.idx[t2+2]*3]};
      float area=(p[1][0]-p[0][0])*(p[2][1]-p[0][1])-(p[2][0]-p[0][0])*(p[1][1]-p[0][1]);
      if(std::fabs(area)<1e-9f)continue;
      float ia=1/area;
      float zdx=((p[1][2]-p[0][2])*(p[2][1]-p[0][1])-(p[2][2]-p[0][2])*(p[1][1]-p[0][1]))*ia;
      float zdy=((p[2][2]-p[0][2])*(p[1][0]-p[0][0])-(p[1][2]-p[0][2])*(p[2][0]-p[0][0]))*ia;
      const float* sp[3]={p[0],p[1],p[2]};
      if(sp[0][1]>sp[1][1])std::swap(sp[0],sp[1]);
      if(sp[1][1]>sp[2][1])std::swap(sp[1],sp[2]);
      if(sp[0][1]>sp[1][1])std::swap(sp[0],sp[1]);
      int y0=std::max(0,(int)std::ceil(sp[0][1]-.5f)),y1=std::min(h,(int)std::ceil(sp[2][1]-.5f));
      for(int y=y0;y<y1;y++){
        float py=y+.5f;
        auto xAt=[&](const float* a,const float* bb){return a[0]+(bb[0]-a[0])*((py-a[1])/(bb[1]-a[1]));};
        float xa=xAt(sp[0],sp[2]);
        float xb=py<sp[1][1]?xAt(sp[0],sp[1]):xAt(sp[1],sp[2]);
        if(xa>xb)std::swap(xa,xb);
        int x0=std::max(0,(int)std::ceil(xa-.5f)),x1=std::min(w,(int)std::ceil(xb-.5f));
        // Thin slivers still cast: widen sub-texel spans to one texel.
        if(x0>=x1){x0=std::max(0,std::min(w-1,(int)std::floor(xa)));x1=x0+1;}
        float dy=py-p[0][1];
        float* row=&sh.depth[(size_t)y*w];
        for(int x=x0;x<x1;x++){
          float z=p[0][2]+zdx*(x+.5f-p[0][0])+zdy*dy;
          if(z<row[x])row[x]=z;
        }
      }
    }
  }
}

static float depthAt(const Shadow& s,Vec3 p,float bias) {
  float x=s.m[0]*p.x+s.m[1]*p.y+s.m[2]*p.z+s.m[3];
  float y=s.m[4]*p.x+s.m[5]*p.y+s.m[6]*p.z+s.m[7];
  float z=s.m[8]*p.x+s.m[9]*p.y+s.m[10]*p.z+s.m[11];
  int xi=(int)x,yi=(int)y;
  if(x<0||y<0||xi>=s.w||yi>=s.h)return 1;
  return z-bias<=s.depth[(size_t)yi*s.w+xi]?1.f:0.f;
}

void finishScene(Scene& s) {
  auto t0=std::chrono::steady_clock::now();
  auto lap=[&](const char* what){
    fprintf(stderr,"%s %.0f ms\n",what,std::chrono::duration<double,std::milli>(std::chrono::steady_clock::now()-t0).count());
  };
  for(auto& e:s.eras)
    std::stable_sort(e.clusters.begin(),e.clusters.end(),[&](int a,int b){
      return s.materials[s.clusters[a].material].blend()<s.materials[s.clusters[b].material].blend();
    });
  // The region of the view: shadows and sky visibility are measured here.
  Vec3 lo{s.region[0],-2,s.region[1]},hi{s.region[2],40,s.region[3]};
  Vec3 sunLo=lo,sunHi=hi+Vec3(0,30,0);
  // The sun's map covers only the station round the spawn point (the whole region at 4096 texels
  // gave 0.2 m texels and soft, smeared shadows of the platform doors and columns); the town
  // beyond is far and hazy enough to go without cast shadows.
  {float R=getenv("TP_SHADOWR")?(float)atof(getenv("TP_SHADOWR")):210.f;
   sunLo.x=std::max(sunLo.x,s.spawn[0]-R);sunHi.x=std::min(sunHi.x,s.spawn[0]+R);
   sunLo.z=std::max(sunLo.z,s.spawn[1]-R);sunHi.z=std::min(sunHi.z,s.spawn[1]+R);}
  Vec3 aoLo=lo,aoHi=hi+Vec3(0,60,0);
  int base=-1;
  for(int i=0;i<(int)s.eras.size();i++)if(s.isWorldEra(i)){base=i;break;}
  if(base<0)return;

  // Sun shadows, one map per era.
  std::vector<int> lit;
  for(int i=0;i<(int)s.eras.size();i++)if(s.isWorldEra(i))lit.push_back(i);
  parallelFor((int)lit.size(),[&](int k){
    Era& e=s.eras[lit[k]];
    int res=4096;
    renderDepth(s,lit[k],e.sun,sunLo,sunHi,res,res,e.shadow,true);
  });
  lap("sun shadows");

  // Sky visibility: K directions spread evenly over the upper hemisphere.
  const int K=48;
  std::vector<Vec3> dirs(K);
  for(int k=0;k<K;k++){
    float y=1-(k+.5f)/K*.94f;              // down to about 3.4 degrees
    float r=std::sqrt(1-y*y),a=k*2.39996323f;
    dirs[k]={r*std::cos(a),y,r*std::sin(a)};
  }
  std::vector<std::vector<uint64_t>> vis(s.clusters.size());
  for(size_t c=0;c<s.clusters.size();c++)vis[c].assign(s.clusters[c].v.size(),0);
  const int BATCH=8,RES=1024;
  std::vector<Shadow> maps(BATCH);
  for(int k0=0;k0<K;k0+=BATCH){
    int nb=std::min(BATCH,K-k0);
    parallelFor(nb,[&](int j){renderDepth(s,base,dirs[k0+j],aoLo,aoHi,RES,RES,maps[j],false);});
    parallelFor((int)s.clusters.size(),[&](int c){
      const Cluster& cl=s.clusters[c];
      if(cl.model>=0){for(auto& b:vis[c])b=~0ull;return;}   // cars: open sky (they move)
      for(size_t i=0;i<cl.v.size();i++){
        const float* p=&cl.pend[i*6];
        Vec3 n{p[3],p[4],p[5]};
        Vec3 q=Vec3(cl.v[i].x,cl.v[i].y,cl.v[i].z)+n*.22f;
        if(q.x<aoLo.x||q.x>aoHi.x||q.z<aoLo.z||q.z>aoHi.z){vis[c][i]|=((1ull<<nb)-1)<<k0;continue;}
        for(int j=0;j<nb;j++){
          // The map's texel is about 0.4 m: lift the lookup by a texel toward the sky.
          if(depthAt(maps[j],q+dirs[k0+j]*.9f,.45f)>0)vis[c][i]|=1ull<<(k0+j);
        }
      }
    });
  }
  maps.clear();
  lap("sky visibility");

  // The city grid for the curtain walls' reflections: every facade's walls, rasterised
  // along their edges onto 5 m cells (max height, its colour).
  {
    CityGrid& G=s.city;G.n=400;G.h.assign((size_t)G.n*G.n,0);G.col.assign((size_t)G.n*G.n,0);
    for(int ci:s.eras[base].clusters){
      const Cluster& cl=s.clusters[ci];
      if(cl.model>=0||cl.pend.empty())continue;
      const Material& mat=s.materials[cl.material];
      if(mat.info.find("\"facade_")==std::string::npos)continue;
      bool gl=mat.info.find("facade_glass")!=std::string::npos;
      for(size_t t=0;t+2<cl.idx.size();t+=3){
        const Vtx* V3[3]={&cl.v[cl.idx[t]],&cl.v[cl.idx[t+1]],&cl.v[cl.idx[t+2]]};
        float top=std::max(V3[0]->y,std::max(V3[1]->y,V3[2]->y)),bot=std::min(V3[0]->y,std::min(V3[1]->y,V3[2]->y));
        if(top-bot<2.5f)continue;
        const float* a=&cl.pend[cl.idx[t]*6];
        uint32_t c=(uint32_t)std::clamp(a[0]*255.f,0.f,255.f)|(uint32_t)std::clamp(a[1]*255.f,0.f,255.f)<<8|(uint32_t)std::clamp(a[2]*255.f,0.f,255.f)<<16|(gl?1u<<24:0);
        for(int e2=0;e2<3;e2++){
          const Vtx& p=*V3[e2];const Vtx& q=*V3[(e2+1)%3];
          float L=std::hypot(q.x-p.x,q.z-p.z);int n=1+(int)(L/(G.cell*.4f));
          for(int k=0;k<=n;k++){
            float x=p.x+(q.x-p.x)*k/n,z=p.z+(q.z-p.z)*k/n;
            int ix=(int)std::floor((x-G.x0)/G.cell),iz=(int)std::floor((z-G.z0)/G.cell);
            if(ix<0||iz<0||ix>=G.n||iz>=G.n)continue;
            size_t i=(size_t)iz*G.n+ix;
            if(top>G.h[i]){G.h[i]=top;G.col[i]=c;}
          }
        }
        G.maxH=std::max(G.maxH,top);
      }
    }
    int nb=G.n/CityGrid::B;G.bmax.assign((size_t)nb*nb,0);
    for(int z=0;z<G.n;z++)for(int x=0;x<G.n;x++){float& m=G.bmax[(size_t)(z/CityGrid::B)*nb+x/CityGrid::B];m=std::max(m,G.h[(size_t)z*G.n+x]);}
  }
  // Light each era's vertices.
  for(int ei:lit){
    Era& e=s.eras[ei];
    // Sky radiance per direction: the panorama averaged over the direction's
    // patch, with the sun disc clipped off (it arrives as direct light).
    std::vector<Vec3> L(K);
    std::vector<float> lum(K);
    for(int k=0;k<K;k++){
      Vec3 d=dirs[k];
      Vec3 t1=normalize(cross(d,std::fabs(d.y)>.9f?Vec3(1,0,0):Vec3(0,1,0))),t2=cross(d,t1);
      Vec3 acc;
      for(int j=0;j<24;j++){
        float rr=.28f*std::sqrt((j+.5f)/24),a=j*2.39996323f;
        Vec3 ray=normalize(d+t1*(rr*std::cos(a))+t2*(rr*std::sin(a)));
        if(ray.y<0)ray.y=0;
        Vec3 v=e.sky.at(normalize(ray),e.sun);
        float m=std::max(v.x,std::max(v.y,v.z));
        if(m>6)v=v*(6/m);
        acc=acc+v;
      }
      L[k]=acc*(e.skyGain/24.f);
      lum[k]=L[k].x*.2126f+L[k].y*.7152f+L[k].z*.0722f;
    }
    std::vector<float> sorted=lum;
    std::sort(sorted.begin(),sorted.end());
    float cap=sorted[K/2]*3.2f;
    Vec3 skyUp;
    for(int k=0;k<K;k++){
      if(lum[k]>cap)L[k]=L[k]*(cap/lum[k]);
      skyUp=skyUp+L[k]*(dirs[k].y*2.f/K);
    }
    Vec3 ground=(e.sunPower*(std::max(0.f,e.sun.y)/3.14159265f*.8f)+skyUp)*e.groundAlbedo;
    e.skyUp=skyUp;
    Vec3 occluded=ground*.75f+skyUp*.04f;
    fprintf(stderr,"era %s: sky %.3f %.3f %.3f ground %.3f %.3f %.3f\n",e.name.c_str(),skyUp.x,skyUp.y,skyUp.z,ground.x,ground.y,ground.z);
    // the cars' light: the open sky on the six axes (render.cpp scales it by the probes)
    {const Vec3 ax[6]={{1,0,0},{-1,0,0},{0,1,0},{0,-1,0},{0,0,1},{0,0,-1}};
      for(int a=0;a<6;a++){Vec3 r=ground*((1-ax[a].y)*.5f);for(int k=0;k<K;k++){float c=dot(ax[a],dirs[k]);if(c>0)r=r+L[k]*(c*2.f/K);}e.openIrr[a]=r;}}
    std::vector<int> list=e.clusters;
    for(auto& mc:e.modelClusters)list.insert(list.end(),mc.begin(),mc.end());
    const bool useGI=s.gi.ok&&!getenv("TP_NOGI");   // the GI file loaded is baked for this season
    parallelFor((int)list.size(),[&](int li){
      Cluster& cl=s.clusters[list[li]];
      const Material& mat=s.materials[cl.material];
      bool dbl=(mat.flags&M_DOUBLE)!=0;
      bool basic=(mat.flags&M_BASIC)!=0;
      bool lamp=jsonTrue(mat.info,"lamp");
      bool glassMat=mat.info.find("facade_glass")!=std::string::npos;
      for(size_t i=0;i<cl.v.size();i++){
        Vtx& v=cl.v[i];
        const float* p=&cl.pend[i*6];
        Vec3 albedo{p[0],p[1],p[2]},n{p[3],p[4],p[5]};
        uint64_t bits=vis[list[li]][i];
        auto irr=[&](Vec3 nn){
          Vec3 r=ground*((1-nn.y)*.5f);
          for(int k=0;k<K;k++){
            float c=dot(nn,dirs[k]);
            if(c<=0)continue;
            r=r+((bits>>k)&1?L[k]:occluded)*(c*2.f/K);
          }
          // Inside the baked grid, the probes (sky, bounced sun, walls) take over.
          if(useGI&&cl.model<0){
            float in;
            Vec3 g=s.gi.sample({v.x,v.y,v.z},nn,s.view[0],s.view[1],in);
            if(in>0)r=r+(g-r)*in;
          }
          // Low in the gorge, a face turned down sees the river: a mirror of the sky,
          // which the diffuse GI bake misses (bridge soffits, girders over the water).
          if(cl.model<0&&nn.y<0&&s.waterY>-1e8f&&v.y<s.waterY+16)
            r=r+skyUp*(.22f*-nn.y*std::min(1.f,(s.waterY+16-v.y)/4));
          return r;
        };
        Vec3 amb,dir;
        if(basic)amb=albedo;
        else{
          Vec3 diffuse=albedo*(1-mat.metal);
          Vec3 f0=mixv({.04f,.04f,.04f},albedo,mat.metal);
          Vec3 rad=irr(n);
          // two-sided sheets; leaves let light through: mostly their own side's light
          if(dbl)rad=mat.organic?irr(n)*.85f+irr(n*-1)*.3f:(rad+irr(n*-1))*.5f;
          if(mat.indoor)rad=rad+e.indoor;
          float gloss=1-mat.rough*.75f;
          // the sheen of the sky in it; smooth surfaces mirror the sky per pixel instead
          // (render.cpp: the same share rw), so it is not counted twice
          float rw=(mat.rough<.62f||mat.metal>.3f)?std::clamp((.35f-std::max(.06f,mat.rough))*4.f,0.f,1.f)*.8f:0.f;
          amb=diffuse*rad+f0*rad*(gloss*(1-rw));
          // curtain walls: the vertex keeps the glass's own tone under an open sky (render.cpp
          // reads the tint back from it and adds the reflections per pixel)
          if(glassMat)amb=albedo*skyUp*.5f;
          float ndl=dot(n,e.sun);
          if(dbl)ndl=std::fabs(ndl)*(ndl>0?1:.55f);
          ndl=std::max(0.f,ndl);
          // a car turns as it runs: its sun term is kept without the angle, and render.cpp
          // (vertexAttrs) applies the angle with the normal as the car is placed
          if(cl.model>=0)ndl=1;
          dir=e.sunPower*diffuse*(ndl/3.14159265f);
          if(mat.shade)dir=Vec3();
          if(mat.gain!=1){amb=amb*mat.gain;dir=dir*mat.gain;}
        }
        v.amb[0]=fix(amb.x);v.amb[1]=fix(amb.y);v.amb[2]=fix(amb.z);
        v.dir[0]=fix(dir.x);v.dir[1]=fix(dir.y);v.dir[2]=fix(dir.z);
        if(lamp&&!e.lampsOn)v.em=0;
        // Shadow lookups are pushed off the surface along this normal. A
        // two-sided sheet is lit on whichever face looks at the sun.
        Vec3 sn=n;
        if(dbl&&dot(sn,e.sun)<0)sn=sn*-1;
        v.nrm=octEncode(sn);
      }
    });
  }
  if(getenv("TP_LIGHTDBG"))for(size_t c=0;c<s.clusters.size();c++){auto& cl=s.clusters[c];if(cl.era!=0||(cl.model<0)!=(getenv("TP_LIGHTDBG")[0]=='s'))continue;
    double a=0,ny=0;for(size_t i=0;i<cl.v.size();i++){a+=cl.v[i].amb[0]/2048.;ny+=cl.pend[i*6+4];}
    fprintf(stderr,"model %d mat %d %s: %zu v, amb %.3f, ny %.2f\n",cl.model,cl.material,s.materials[cl.material].info.substr(0,60).c_str(),cl.v.size(),a/cl.v.size(),ny/cl.v.size());}
  for(auto& cl:s.clusters){cl.pend.clear();cl.pend.shrink_to_fit();}
  lap("vertices lit");
}

} // namespace tp
