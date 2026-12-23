// The overcast sky of the reference photos, made offline: a deck of stratocumulus at
// 1.2 km (rolls and lumps from 3D-ish noise on the deck plane, thinner seams showing a pale
// blue-lavender sky), brighter toward the hidden sun, hazy toward the horizon.
//   overcast <out sky.bin> <out layer.rgba> <out clear.bin> [clear]
// sky.bin:   'TKSK' 1024x512 RGBE panorama (light for the surfaces; the backdrop above the layer)
// layer:     'TKCL' u32 w h, f32 e0 e1 scale, then w*h RGBA8 (RGB = (light/scale)^(1/2.2), A = opacity)
// clear.bin: 'TKCS' u32 w h, w*h*3 float, the sky under the clouds, rows 90 deg .. 0 deg
// Columns: u = 0.5 + (azimuth - azimuth of the sun) / 2pi (src/scene.cpp Sky::uOf), sun as the
// 'day' era (src/scene.cpp). With 'clear': the owner's photo, a high layered sky (a streaky
// altostratus veil, bands of altocumulus, pale blue between) instead (WA= turns the wind).
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstring>
#include <cstdlib>
#include <fstream>
#include <string>
#include <thread>
#include <vector>
#include <algorithm>

struct V3{float x,y,z;};
static V3 operator+(V3 a,V3 b){return {a.x+b.x,a.y+b.y,a.z+b.z};}
static V3 operator*(V3 a,float s){return {a.x*s,a.y*s,a.z*s};}
static V3 mix(V3 a,V3 b,float t){return a+(b+a*-1)*t;}
static float clamp01(float x){return x<0?0:x>1?1:x;}
static float sstep(float a,float b,float x){float t=clamp01((x-a)/(b-a));return t*t*(3-2*t);}

static float hsh(int i,int j,int k){uint32_t h=(uint32_t)i*1597334677u^(uint32_t)j*3812015801u^(uint32_t)k*2654435761u;h^=h>>16;h*=2246822519u;h^=h>>13;h*=3266489917u;h^=h>>16;return (h&16777215)/16777215.f;}
static float noise3(float x,float y,float z){
  int i=(int)std::floor(x),j=(int)std::floor(y),k=(int)std::floor(z);
  float fx=x-i,fy=y-j,fz=z-k;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);fz=fz*fz*(3-2*fz);
  float r=0;
  for(int c=0;c<8;c++){int dx=c&1,dy=(c>>1)&1,dz=c>>2;r+=hsh(i+dx,j+dy,k+dz)*(dx?fx:1-fx)*(dy?fy:1-fy)*(dz?fz:1-fz);}
  return r;
}
static float fbm(float x,float y,float z,int oct){float s=0,a=.5f,n=0;for(int o=0;o<oct;o++){s+=noise3(x,y,z)*a;n+=a;x=x*2.03f+17.1f;y=y*2.03f+3.7f;z=z*2.03f+9.3f;a*=.5f;}return s/n;}

int main(int argc,char** argv){
  if(argc<4){fprintf(stderr,"overcast <sky.bin> <layer.rgba> <clear.bin> [clear]\n");return 1;}
  const bool fair=argc>4&&std::string(argv[4])=="clear";
  V3 sun=fair?V3{-.55f,.42f,.72f}:V3{-.45f,.75f,.48f};
  {float l=std::sqrt(sun.x*sun.x+sun.y*sun.y+sun.z*sun.z);sun=sun*(1/l);}
  const float azSun=std::atan2(sun.z,sun.x);
  auto dirOf=[&](float u,float e){float az=azSun+(u-.5f)*6.2831853f;return V3{std::cos(e)*std::cos(az),std::sin(e),std::cos(e)*std::sin(az)};};
  const float K=fair?1.3f:1.0f;    // overall radiance (the engine's units)
  // the sky under/between the clouds
  auto clear=[&](V3 d)->V3{
    float e=std::max(0.f,d.y);
    float mu=d.x*sun.x+d.y*sun.y+d.z*sun.z;
    V3 zen=fair?V3{.34f,.42f,.82f}:V3{.5f,.62f,.92f},hor=fair?V3{.58f,.74f,.92f}:V3{.86f,.88f,.94f};
    V3 c=mix(hor,zen,std::pow(e,.55f));
    c=c+V3{.25f,.22f,.18f}*(std::pow(std::max(0.f,mu),8.f)*(fair?1.2f:.4f));
    return c*K;
  };
  // the deck: where the ray meets a layer at height H over a round earth
  const float R=6371000,H=fair?4200:1200;
  auto deck=[&](V3 d,float& t)->bool{
    float s=std::max(-0.05f,d.y);
    t=std::sqrt((R+H)*(R+H)-R*R*(1-s*s))-R*s;
    return true;
  };
  // The clear day of the owner's photo: not cumulus but a high, thin, layered sky. A streaky
  // veil of altostratus (grey-lavender, the blue showing through it), and under it bands of
  // altocumulus (small flattened cells drawn out along the wind, white with grey-violet bases),
  // the pale blue showing between them low over the roofs.
  const float WA=getenv("WA")?atof(getenv("WA")):2.f;
  auto layered=[&](V3 d,V3& L)->float{
    float t;deck(d,t);
    float px=d.x*t,pz=d.z*t;
    // the wind from the north-north-west: streaks run nearly north-south, across the view east
    const float ca=std::cos(WA),sa=std::sin(WA);
    float a=(px*ca+pz*sa)/1000.f,b=(-px*sa+pz*ca)/1000.f;   // km, a along the streaks
    float mu=d.x*sun.x+d.y*sun.y+d.z*sun.z;
    // the veil: long soft streaks, thicker overhead and to the north
    float big=fbm(a*.035f,b*.09f,2.3f,4);
    float warp=fbm(a*.12f+3,b*.3f,5.1f,3);
    float streak=fbm(a*.09f+warp*1.5f,b*.75f,8.7f,6);
    float fib=fbm(a*.35f+streak*2,b*3.2f,13.f,4);
    float vD=clamp01((big-.42f)*2.4f+(streak-.5f)*1.6f+(fib-.5f)*.5f+.35f);
    float Av=.06f+.82f*sstep(.25f,.85f,vD);
    // the altocumulus: flattened cells in bands, drawn out along the wind
    float band=fbm(a*.06f+7,b*.22f,17.f,4);
    float cells=fbm(a*.9f+warp*2,b*2.4f+streak,21.f,5);
    float tiny=fbm(a*2.8f,b*6.5f,29.f,3);
    float acD=sstep(.55f,.8f,cells*.75f+tiny*.25f+(band-.5f)*1.4f);
    float Aa=acD*.85f;
    // light: the veil a lavender grey lit from within, brighter toward the sun; the cells
    // white on top, grey-violet in their thick middles
    float glow=.3f*std::pow(std::max(0.f,mu),5.f)+.1f*std::max(0.f,mu);
    float lit=sstep(.3f,.75f,fib*.6f+streak*.6f-.1f);
    V3 Lv=mix(V3{.8f,.75f,1.0f},V3{.99f,.96f,1.06f},lit)*((.95f+glow)*K);
    float core=sstep(.6f,1.f,cells*.75f+tiny*.3f+(band-.5f)*1.3f);
    V3 La=mix(V3{.98f,.97f,1.0f},V3{.76f,.76f,.9f},core*.8f)*((.97f+.18f*(tiny-.5f)+glow*1.3f)*K);
    float A=1-(1-Av)*(1-Aa);
    V3 Lp=Lv*(Av*(1-Aa))+La*Aa;
    V3 Lc=A>1e-5f?Lp*(1/A):V3{0,0,0};
    // toward the horizon the layers recede into haze
    float haze=1-std::exp(-t/70000.f);
    V3 hz=clear(V3{d.x,.02f,d.z});
    Lc=mix(Lc,hz,haze*.8f);
    A=A*(1-haze*.8f);
    L=Lc*A;
    return A;
  };
  // cloud at the deck point: opacity and light
  auto cloud=[&](V3 d,V3& L)->float{
    if(fair)return layered(d,L);
    float t;deck(d,t);
    float px=d.x*t,pz=d.z*t;
    // wind-aligned rolls: rotate 35 deg, stretch across
    const float ca=std::cos(.6f),sa=std::sin(.6f);
    float a=(px*ca+pz*sa)/1000.f,b=(-px*sa+pz*ca)/1000.f;   // km
    float big=fbm(a*.18f,b*.18f,1.7f,4);
    float warp=fbm(a*.6f+5,b*.6f,3.1f,3);
    float rolls=fbm(a*.55f+warp*1.6f,b*1.6f+warp*1.2f,7.3f,6);
    float lump=fbm(a*2.2f+rolls,b*2.6f,11.f,5);
    float dens;
    if(fair){
      dens=sstep(.58f,.78f,big*.55f+rolls*.45f+lump*.25f-.06f);
    }else{
      dens=clamp01(.44f+(big-.5f)*2.1f+(rolls-.5f)*1.6f+(lump-.5f)*.9f);
    }
    // overcast with breaks: the thinnest seams open onto a pale blue
    float A=fair?dens*.97f:.08f+.92f*sstep(.12f,.42f,dens);
    // light: thick cores grey-blue, thin edges and seams bright, a silver glow toward the sun
    float mu=d.x*sun.x+d.y*sun.y+d.z*sun.z;
    float thick=sstep(.35f,.95f,dens);
    // thin cloud by the breaks glows (silver, a little warm), the thick masses grey-violet
    float thin=1-sstep(.15f,.55f,dens);
    V3 base=fair?V3{1.02f,1.0f,.98f}:mix(mix(V3{.93f,.93f,.97f},V3{.56f,.58f,.68f},thick),V3{1.08f,1.04f,.98f},thin*.8f);
    float bright=(fair?1.05f-.35f*thick:1.f-.05f*thick+.12f*thin)+(fair?.12f:.24f)*(lump-.5f);
    bright+=.35f*std::pow(std::max(0.f,mu),6.f)+.12f*std::max(0.f,mu);
    if(!fair)bright*=.92f+.16f*(1-std::exp(-std::max(0.f,d.y)*3.f));   // the deck overhead a little brighter (thinner)
    L=base*(bright*K);
    // toward the horizon the deck recedes into haze: lower contrast, the haze colour
    float haze=1-std::exp(-t/(fair?60000.f:38000.f));
    V3 hz=clear(V3{d.x,.02f,d.z})*(fair?1.f:1.02f);
    L=mix(L,hz,haze*.85f);
    A=A*(1-haze*(fair?.85f:.25f));
    L=L*A;   // stored weighted by opacity (the backdrop adds it)
    return A;
  };
  // ---- the layer
  const int CW=6144,CH=1024;const float e0=0,e1=1.0f;
  std::vector<uint8_t> layer((size_t)CW*CH*4);
  std::vector<float> lightL((size_t)CW*CH*3),alpha((size_t)CW*CH);
  int nt=std::max(1u,std::thread::hardware_concurrency());
  std::vector<std::thread> th;
  for(int k=0;k<nt;k++)th.emplace_back([&,k]{
    for(int y=k;y<CH;y+=nt)for(int x=0;x<CW;x++){
      float e=e1-(y+.5f)/CH*(e1-e0);V3 d=dirOf((x+.5f)/CW,e);V3 L;float A=cloud(d,L);
      size_t i=(size_t)y*CW+x;alpha[i]=A;lightL[i*3]=L.x;lightL[i*3+1]=L.y;lightL[i*3+2]=L.z;
    }});
  for(auto& t:th)t.join();th.clear();
  float S=0;for(float v:lightL)S=std::max(S,v);
  for(size_t i=0;i<(size_t)CW*CH;i++){
    for(int c=0;c<3;c++)layer[i*4+c]=(uint8_t)std::lround(std::pow(clamp01(lightL[i*3+c]/S),1/2.2f)*255);
    layer[i*4+3]=(uint8_t)std::lround(clamp01(alpha[i])*255);
  }
  {std::ofstream f(argv[2],std::ios::binary);uint32_t w=CW,h=CH;f.write("TKCL",4);f.write((char*)&w,4);f.write((char*)&h,4);f.write((char*)&e0,4);f.write((char*)&e1,4);f.write((char*)&S,4);f.write((char*)layer.data(),layer.size());}
  // ---- the clear sky
  const int QW=512,QH=128;std::vector<float> cs((size_t)QW*QH*3);
  for(int y=0;y<QH;y++){float e=(1-(y+.5f)/QH)*1.5707963f;for(int x=0;x<QW;x++){V3 c=clear(dirOf((x+.5f)/QW,e));float* o=&cs[((size_t)y*QW+x)*3];o[0]=c.x;o[1]=c.y;o[2]=c.z;}}
  {std::ofstream f(argv[3],std::ios::binary);uint32_t a=QW,b=QH;f.write("TKCS",4);f.write((char*)&a,4);f.write((char*)&b,4);f.write((char*)cs.data(),cs.size()*4);}
  // ---- the panorama (light): clear * (1 - A) + cloud light, ground below
  const int PW=1024,PH=512;std::vector<uint8_t> pano(12+(size_t)PW*PH*4);
  memcpy(pano.data(),"TKSK",4);{uint32_t a=PW,b=PH;memcpy(&pano[4],&a,4);memcpy(&pano[8],&b,4);}
  for(int y=0;y<PH;y++){
    float e=(.5f-(y+.5f)/PH)*3.14159265f;
    for(int x=0;x<PW;x++){
      V3 c;
      if(e<0){c=V3{.11f,.115f,.12f}*K*(1+.3f*std::exp(e*8));}
      else{
        // average a few rays across the pixel
        c={0,0,0};
        for(int s=0;s<4;s++){V3 d=dirOf((x+(s&1)*.5f+.25f)/PW,std::min(1.5707f,e+((s>>1)-.5f)*.006f));V3 L;float A=cloud(d,L);c=c+(clear(d)*(1-A)+L)*.25f;}
        if(fair){float mu=0;V3 d=dirOf((x+.5f)/PW,e);mu=d.x*sun.x+d.y*sun.y+d.z*sun.z;if(mu>.9995f)c=c+V3{40,37,32};}
      }
      float m=std::max(c.x,std::max(c.y,c.z));uint8_t* q=&pano[12+((size_t)y*PW+x)*4];
      if(m<1e-12f){q[0]=q[1]=q[2]=q[3]=0;continue;}
      int ex=(int)std::ceil(std::log2(m)+1e-6);float sc=256/std::ldexp(1.f,ex);
      q[0]=(uint8_t)std::min(255.f,c.x*sc);q[1]=(uint8_t)std::min(255.f,c.y*sc);q[2]=(uint8_t)std::min(255.f,c.z*sc);q[3]=(uint8_t)(ex+128);
    }
  }
  {std::ofstream f(argv[1],std::ios::binary);f.write((char*)pano.data(),pano.size());}
  printf("%s: layer %dx%d (scale %.2f), clear %dx%d, panorama %dx%d\n",fair?"clear":"overcast",CW,CH,S,QW,QH,PW,PH);
  return 0;
}
