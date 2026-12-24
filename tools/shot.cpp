// Native check of the renderer: load a baked scene and write a PNG view.
//   shot <scene.bin> <docs dir> <out.png> [era] [w h] [x y z yaw pitch fovY]
// era: day (overcast) | clear. The cars come from cars.bin next to scene.bin (bake/entry.ts).
#include "shinkoiwa.h"
#include <chrono>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <cmath>
#include <fstream>
#include <string>
#include <thread>
#define STB_IMAGE_WRITE_IMPLEMENTATION
#include "stb_image_write.h"

static std::vector<uint8_t> readFile(const std::string& p) {
  std::ifstream f(p,std::ios::binary);
  return std::vector<uint8_t>((std::istreambuf_iterator<char>(f)),std::istreambuf_iterator<char>());
}

int main(int argc,char** argv) {
  if(argc<4){fprintf(stderr,"shot <scene.bin> <docs> <out.png> [era] [w h] [x y z yaw pitch fovY]\n");return 1;}
  std::string docs=argv[2];
  std::string era=argc>4?argv[4]:"day";
  tp::setThreads(getenv("TP_THREADS")?atoi(getenv("TP_THREADS")):(int)std::thread::hardware_concurrency());
  auto t0=std::chrono::steady_clock::now();
  auto lap=[&](const char* what){
    double s=std::chrono::duration<double>(std::chrono::steady_clock::now()-t0).count();
    printf("%6.2fs %s\n",s,what);fflush(stdout);
  };
  std::vector<uint8_t> data=readFile(argv[1]);
  tp::Scene scene;
  struct Ctx{std::string docs,scene;} ctx{docs,argv[1]};
  auto onEras=[](tp::Scene& sc,void* u){
    Ctx& c=*(Ctx*)u;
    for(size_t i=0;i<sc.eras.size();i++){
      auto& e=sc.eras[i];
      if(!sc.isWorldEra((int)i))continue;
      auto sk=readFile(c.docs+"/data/sky_"+(e.name=="clear"?"clear":"overcast")+".bin");
      if(!tp::loadSky(sk.data(),sk.size(),e.sky))fprintf(stderr,"sky %s?\n",e.name.c_str());
      // the baked cloud layer (optional)
      std::string nm=e.name=="clear"?"clear":"overcast";
      auto L=readFile(c.docs+"/../.cache/clouds_"+nm+".rgba"),C=readFile(c.docs+"/data/clouds_"+nm+"_clear.bin");
      if(L.size()>24&&!C.empty()&&!getenv("NOCLOUDS")){
        uint32_t w,h;float e0,e1,S;memcpy(&w,&L[4],4);memcpy(&h,&L[8],4);memcpy(&e0,&L[12],4);memcpy(&e1,&L[16],4);memcpy(&S,&L[20],4);
        if(tp::loadClouds(e.sky,L.data()+24,w,h,e0,e1,S,C.data(),C.size()))printf("clouds %ux%u\n",w,h);
      }
    }
  };
  if(!tp::parseScene(data.data(),data.size(),scene,onEras,&ctx)){fprintf(stderr,"%s\n",scene.error.c_str());return 1;}
  data.clear();data.shrink_to_fit();
  {auto g=readFile(docs+"/data/gi_"+(era=="clear"?"clear":"overcast")+".bin");if(!g.empty()&&!getenv("NOGI")&&tp::loadGI(g.data(),g.size(),scene.gi))printf("gi grid %dx%dx%d\n",scene.gi.nu,scene.gi.nv,scene.gi.ny);}
  lap("parsed, clustered");
  if(getenv("TEXINFO"))for(auto& t:scene.textures){double r=0,g=0,b=0;for(uint32_t p:t.mips[0]){r+=p&255;g+=(p>>8)&255;b+=(p>>16)&255;}size_t n=t.mips[0].size();printf("tex %s %dx%d flipY%d srgb%d mean %.0f %.0f %.0f\n",t.name.c_str(),t.w,t.h,t.flipY,t.srgb,r/n,g/n,b/n);}
  printf("%zu clusters, %zu triangles, %zu vertices (%.0f MiB)\n",scene.clusters.size(),scene.triangles,
    scene.vertices,scene.vertices*sizeof(tp::Vtx)/1048576.0);
  if(getenv("MATINFO"))for(size_t i=0;i<scene.materials.size();i++)printf("mat %zu %s color %.2f %.2f %.2f map %d\n",i,scene.materials[i].info.c_str(),scene.materials[i].color.x,scene.materials[i].color.y,scene.materials[i].color.z,scene.materials[i].map);
  tp::finishScene(scene);
  lap("lit");
  std::vector<tp::CarInst> cars;
  {
    std::string sb=argv[1];std::string dir=sb.find('/')==std::string::npos?".":sb.substr(0,sb.rfind('/'));
    auto c=readFile(getenv("CARS")?getenv("CARS"):dir+"/cars.bin");
    size_t n=c.size()/(13*4);
    const float* f=(const float*)c.data();
    for(size_t i=0;i<n;i++){tp::CarInst ci;int k0=(int)f[i*13];ci.model=k0&4095;ci.scenery=k0>=4096;for(int k=0;k<12;k++)ci.m[k]=f[i*13+1+k];cars.push_back(ci);}
    printf("%zu cars\n",n);
  }
  tp::Camera cam;
  cam.pos={scene.spawn[0],scene.view[2],scene.spawn[1]};cam.yaw=scene.spawn[2];cam.pitch=scene.spawn[3];
  int W=argc>6?atoi(argv[5]):1400,H=argc>6?atoi(argv[6]):1050;
  cam.fovY=scene.view[3];
  if(argc>12){cam.pos={(float)atof(argv[7]),(float)atof(argv[8]),(float)atof(argv[9])};cam.yaw=(float)atof(argv[10]);cam.pitch=(float)atof(argv[11]);cam.fovY=(float)atof(argv[12]);}
  else{float aspect=(float)W/H;cam.fovY=2*std::atan(std::tan(scene.view[3]*.00872665f)*std::min(1.2f,std::max(.6f,1.333f/aspect)))*57.29578f;}
  int ei=0;
  for(size_t i=0;i<scene.eras.size();i++)if(scene.eras[i].name==era)ei=(int)i;
  tp::Frame f,mirror;f.resize(W,H);
  tp::DrawStats st;
  int frames=getenv("FRAMES")?atoi(getenv("FRAMES")):8;
  // CARSEQ=<file>: the cars frame by frame (bake/timetable.mjs carseq): per frame a float n, then
  // n x 13 floats; the frames run on through the warm-up (FRAMES) and SEQ. NOCARS=1: no cars.
  std::vector<std::vector<tp::CarInst>> seq;
  if(getenv("CARSEQ")){
    auto c=readFile(getenv("CARSEQ"));const float* f=(const float*)c.data();size_t nf=c.size()/4,o=0;
    while(o<nf){size_t n=(size_t)f[o++];std::vector<tp::CarInst> v(n);
      for(size_t i=0;i<n;i++){int k0=(int)f[o+i*13];v[i].model=k0&4095;v[i].scenery=k0>=4096;for(int k=0;k<12;k++)v[i].m[k]=f[o+i*13+1+k];}
      o+=n*13;seq.push_back(std::move(v));}
    printf("%zu car frames\n",seq.size());
  }
  if(getenv("NOCARS"))cars.clear();
  int seqAt=0;
  auto carsNow=[&]()->const std::vector<tp::CarInst>&{
    if(seq.empty()||getenv("NOCARS"))return cars;
    return seq[std::min((size_t)seqAt++,seq.size()-1)];
  };
  for(int k=0;k<frames;k++)st=tp::render(scene,ei,cam,f,carsNow(),&mirror,0);
  f.frameNo=0;
  if(getenv("TP_PIX")){int px,py;sscanf(getenv("TP_PIX"),"%d,%d",&px,&py);size_t i=(size_t)py*W+px;printf("pix %d,%d color %.3f %.3f %.3f depth %.4f amb %.3f %.3f %.3f ao %.2f water %.2f\n",px,py,f.color[i*3],f.color[i*3+1],f.color[i*3+2],f.depth[i],f.amb[i*3],f.amb[i*3+1],f.amb[i*3+2],f.ao[i],f.waterF.empty()?0:f.waterF[i]);}
  tp::tonemap(scene,ei,f);
  printf("render %.1f ms: %d clusters (%d occluded), %lld vertices, %d triangles, %lld px shaded\n",
    st.ms,st.clusters,st.occluded,st.vertices,st.triangles,st.pixels);
  std::vector<uint8_t> px((size_t)W*H*3);
  for(size_t i=0;i<(size_t)W*H;i++){px[i*3]=f.rgba[i]&255;px[i*3+1]=(f.rgba[i]>>8)&255;px[i*3+2]=(f.rgba[i]>>16)&255;}
  stbi_write_png(argv[3],W,H,3,px.data(),W*3);
  if(getenv("SEQ")){
    // SEQ=n: n more frames as the page draws them (TAA jitter), out_0.png .. : to compare for flicker
    int n=atoi(getenv("SEQ"));std::string base=argv[3];base=base.substr(0,base.rfind('.'));
    for(int k=0;k<n;k++){
      tp::render(scene,ei,cam,f,carsNow(),&mirror,0);tp::tonemap(scene,ei,f);
      for(size_t i=0;i<(size_t)W*H;i++){px[i*3]=f.rgba[i]&255;px[i*3+1]=(f.rgba[i]>>8)&255;px[i*3+2]=(f.rgba[i]>>16)&255;}
      stbi_write_png((base+"_"+std::to_string(k)+".png").c_str(),W,H,3,px.data(),W*3);
      // DYNOUT=1: also the pixels that show a moving part this frame (white), base_k_dyn.png
      if(getenv("DYNOUT")){std::vector<uint8_t> dm((size_t)W*H);for(size_t i=0;i<dm.size();i++)dm[i]=f.dyn[i]?255:0;
        stbi_write_png((base+"_"+std::to_string(k)+"_dyn.png").c_str(),W,H,1,dm.data(),W);}
    }
  }
  lap("written");
  return 0;
}
