// three.js (WebGL) viewer of Shin-Koiwa Station (新小岩駅): the same scene the
// WASM software renderer draws (world/), here with WebGL as the reference look.
import * as T from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js'
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { loadWorld, PHOTO_VIEW } from '../world/build'
import { fovFor } from '../world/frame'
import { placeCars } from '../world/trains'
import { browserIO } from '../web/io'
import { base } from '../web/surfaces'
import { viewDir, WATER } from '../world/frame'
import { parseGI, applyGI } from '../world/gi'

const params=new URLSearchParams(location.search)
const status=document.getElementById('status')!
const say=(s:string)=>{status.textContent=s}
const bin=async(u:string)=>{const r=await fetch(u);if(!r.ok)throw Error(u);return r.arrayBuffer()}

// An RGBE panorama (bake/sky.mjs) as a float texture.
function skyTexture(b:ArrayBuffer){
  const dv=new DataView(b),w=dv.getUint32(4,true),h=dv.getUint32(8,true),q=new Uint8Array(b,12)
  const f=new Float32Array(w*h*4)
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=y*w+x,o=((h-1-y)*w+x)*4,e=q[i*4+3],s=e?Math.pow(2,e-136):0
    f[o]=(q[i*4]+.5)*s;f[o+1]=(q[i*4+1]+.5)*s;f[o+2]=(q[i*4+2]+.5)*s;f[o+3]=1
  }
  const t=new T.DataTexture(f,w,h,T.RGBAFormat,T.FloatType)
  t.mapping=T.EquirectangularReflectionMapping;t.colorSpace=T.LinearSRGBColorSpace
  t.magFilter=t.minFilter=T.LinearFilter;t.generateMipmaps=false;t.wrapS=T.RepeatWrapping;t.needsUpdate=true
  return t
}

// The backdrop as the WASM page draws it: the baked cloud layer (tools/overcast.cpp) over
// the sky under it, the panorama above the layer; skyView / skySat as src/scene.cpp.
async function cloudSky(pano:T.Texture,sun:T.Vector3,name:string,view:number,sat:number){
  const meta=await (await fetch(`../data/clouds_${name}.json`)).json()
  const layer=await new T.TextureLoader().loadAsync(`../data/clouds_${name}.webp`)
  layer.colorSpace=T.NoColorSpace;layer.premultiplyAlpha=false;layer.generateMipmaps=false
  layer.minFilter=layer.magFilter=T.LinearFilter;layer.wrapS=T.RepeatWrapping
  const cb=await bin(`../data/clouds_${name}_clear.bin`),dv=new DataView(cb)
  const qw=dv.getUint32(4,true),qh=dv.getUint32(8,true),q=new Float32Array(cb,12,qw*qh*3)
  const qa=new Float32Array(qw*qh*4);for(let i=0;i<qw*qh;i++){qa[i*4]=q[i*3];qa[i*4+1]=q[i*3+1];qa[i*4+2]=q[i*3+2];qa[i*4+3]=1}
  const clear=new T.DataTexture(qa,qw,qh,T.RGBAFormat,T.FloatType)
  clear.magFilter=clear.minFilter=T.LinearFilter;clear.wrapS=T.RepeatWrapping;clear.needsUpdate=true
  const m=new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,fog:false,
    uniforms:{pano:{value:pano},layer:{value:layer},clear:{value:clear},sun:{value:sun},
      e0:{value:meta.e0},e1:{value:meta.e1},S:{value:meta.scale},view:{value:view},sat:{value:sat}},
    vertexShader:`varying vec3 vDir;void main(){vDir=(modelMatrix*vec4(position,0.)).xyz;
      vec4 p=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);gl_Position=p.xyww;}`,
    fragmentShader:`precision highp float;varying vec3 vDir;
      uniform sampler2D pano,layer,clear;uniform vec3 sun;uniform float e0,e1,S,view,sat;
      void main(){
        vec3 d=normalize(vDir);float el=asin(clamp(d.y,-1.,1.));
        float u=fract(.5+(atan(d.z,d.x)-atan(sun.z,sun.x))/6.2831853);
        vec3 v=texture2D(pano,vec2(u,.5+el/3.14159265)).rgb;
        float wt=smoothstep(e1-.06,e1,el);
        if(d.y>0.&&wt<1.)v=mix(texture2D(clear,vec2(u,1.-el/1.5707963)).rgb,v,wt);
        if(el>=e0&&el<=e1){
          float f=(el-e0)/(e1-e0);
          vec3 c=texture2D(layer,vec2(u,.5+.5*f)).rgb;float a=texture2D(layer,vec2(u,.5*f)).r;
          float k=1.-wt;
          v=v*(1.-a*k)+pow(c,vec3(2.2))*S*k;
        }
        float l=dot(v,vec3(.2126,.7152,.0722));
        v=(vec3(l)+(v-vec3(l))*sat)*view;
        gl_FragColor=vec4(v,1.);
      }`})
  const mesh=new T.Mesh(new T.SphereGeometry(8000,64,32),m)
  mesh.frustumCulled=false;mesh.renderOrder=-1
  return mesh
}

async function main(){
  const renderer=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:true})
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  renderer.setSize(innerWidth,innerHeight)
  renderer.toneMapping=T.AgXToneMapping
  renderer.toneMappingExposure=Number(params.get('exposure')??1.6)
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  document.body.prepend(renderer.domElement)
  say('地形と建物のデータを読み込み中')
  base.path='../'
  const SKY=params.get('sky')==='overcast'?'overcast':'clear'
  const skyB=await bin(`../data/sky_${SKY}.bin`)
  const {world,models,timetable}=await loadWorld(browserIO,s=>say('組み立て中: '+s),{normals:true})
  const scene=new T.Scene()
  const sky=skyTexture(skyB)
  scene.environment=sky;scene.environmentIntensity=1
  // overcast: a faint, high sun from the south-west through the cloud (clear: low, bright)
  const sunDir=SKY==="clear"?new T.Vector3(-.811,.485,.328).normalize():new T.Vector3(-.45,.75,.48).normalize()
  // the panorama's columns start at the sun's azimuth (u = .5 there): turn the environment to match
  scene.environmentRotation.set(0,Math.atan2(sunDir.z,sunDir.x),0)
  const skyDome=await cloudSky(sky,sunDir,SKY,SKY==='clear'?1.35:.62,SKY==='clear'?1.4:1.3)
  scene.add(skyDome)
  const sun=new T.DirectionalLight(0xfff2e0,SKY==='clear'?16.0:.6)
  sun.castShadow=true;sun.shadow.mapSize.set(4096,4096)
  const S=220;Object.assign(sun.shadow.camera,{left:-S,right:S,top:S,bottom:-S,near:1,far:1200})
  sun.shadow.bias=-.0004;sun.shadow.normalBias=.06;sun.shadow.radius=6
  scene.add(sun,sun.target)
  scene.fog=new T.FogExp2(0xb8bcc4,.0006)
  scene.add(world)
  // the station's closed door leaves that only cast the sun's shadow (userData.shadowOnly; the
  // leaves seen are the placed ones below): on layer 1, which only the sun's shadow camera sees
  sun.shadow.camera.layers.enable(1)
  world.traverse(o=>{if(o instanceof T.Mesh&&(o.material as T.Material).userData?.shadowOnly)o.layers.set(1)})
  if(params.get('gi')!=='0'){
    try{const gi=parseGI(await bin(`../data/gi_${SKY}.bin`));console.log('gi materials',applyGI(world,gi,Number(params.get('gis')??.5)))}catch(e){console.warn('no gi',e)}
  }
  // the river as a mirror (the WASM renderer draws a reflection pass the same way)
  world.traverse(o=>{if(o instanceof T.Mesh&&(o.material as any).userData?.water){
    const rg=o.geometry.clone();rg.translate(0,-WATER,0);rg.rotateX(Math.PI/2)
    const refl=new Reflector(rg,{textureWidth:innerWidth,textureHeight:innerHeight,color:0x9aa3a0,clipBias:.003})
    const m=refl.material as T.ShaderMaterial
    m.fragmentShader=m.fragmentShader.replace('gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );',
      'vec3 body=vec3(.028,.036,.03);gl_FragColor=vec4(mix(body,base.rgb*color,.82),1.);')
    refl.rotation.x=-Math.PI/2;refl.position.y=WATER
    o.visible=false;o.parent!.add(refl)
  }})
  // curtain walls mirror the city round them, not just the sky: one cube map rendered
  // among the towers (the WASM renderer marches the reflected ray through a city grid)
  {
    const glass:T.MeshStandardMaterial[]=[]
    world.traverse(o=>{if(o instanceof T.Mesh&&(o.material as T.Material).name==='facade_glass')glass.push(o.material as T.MeshStandardMaterial)})
    if(glass.length){
      const rt=new T.WebGLCubeRenderTarget(512,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
      const cc=new T.CubeCamera(4,4000,rt);cc.position.set(40,55,25);scene.add(cc)
      world.traverse(o=>{if(o instanceof T.Mesh&&(o.material as T.Material).name==='facade_glass')o.visible=false})
      cc.update(renderer,scene)
      world.traverse(o=>{if(o instanceof T.Mesh&&(o.material as T.Material).name==='facade_glass')o.visible=true})
      for(const m of glass){
        m.envMap=rt.texture;m.envMapIntensity=.4
        // as render.cpp: the panes (dark in the texture) a tinted mirror, the frames paint
        const prev=m.onBeforeCompile,pk=m.customProgramCacheKey()
        m.onBeforeCompile=(sh,r)=>{
          prev?.call(m,sh,r)
          sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>',`
            float glassPane=1.-clamp(dot(diffuseColor.rgb,vec3(.2126,.7152,.0722))*6.,0.,.85);
            #include <color_fragment>
            { vec3 tn=vColor.rgb;float mx=max(tn.r,max(tn.g,tn.b))+1e-4;
              float tb=clamp(.38+dot(tn,vec3(.2126,.7152,.0722))*1.2,.38,1.15);
              diffuseColor.rgb=mix(diffuseColor.rgb,(.5+.5*tn/mx)*tb*.38,glassPane); }`)
            .replace('#include <metalness_fragment>','#include <metalness_fragment>\nmetalnessFactor=mix(.1,1.,glassPane);')
            // the Fresnel sheen at a slant keeps the glass's tint (a coated pane)
            .replace('#include <opaque_fragment>',`{ vec3 tn=vColor.rgb;float mx=max(tn.r,max(tn.g,tn.b))+1e-4;float tl=dot(tn,vec3(.2126,.7152,.0722));
              outgoingLight*=mix(vec3(1.),(.25+.75*tn/mx)*mix(.6,1.,clamp(tl*2.5,0.,1.)),glassPane); }
            #include <opaque_fragment>`)
        }
        m.customProgramCacheKey=()=>pk+'|glass'
        m.needsUpdate=true
      }
    }
  }
  // trains
  const proto=new Map<string,T.Group>();for(const mm of models)proto.set(mm.name,mm.group)
  const trainGroup=new T.Group();scene.add(trainGroup)
  let tTrain=Number(params.get('t')??0)   // the photo's moment: both platforms empty; T restarts it
  // the cars and the door leaves: clones kept per model and reused frame to frame
  const pool=new Map<string,T.Group[]>()
  const placeTrains=()=>{
    const used=new Map<string,number>()
    for(const c of placeCars(timetable,tTrain)){
      let list=pool.get(c.name);if(!list){list=[];pool.set(c.name,list)}
      const k=used.get(c.name)??0;used.set(c.name,k+1)
      let g=list[k]
      if(!g){g=proto.get(c.name)!.clone();g.matrixAutoUpdate=false;list.push(g);trainGroup.add(g)}
      g.visible=true;g.matrix.copy(c.m);g.matrixWorldNeedsUpdate=true
    }
    for(const [name,list] of pool)for(let k=used.get(name)??0;k<list.length;k++)list[k].visible=false
  }
  placeTrains()

  const camFov=()=>params.get('fov')?Number(params.get('fov')):fovFor(innerWidth/innerHeight)
  const camera=new T.PerspectiveCamera(camFov(),innerWidth/innerHeight,.1,9000)
  const look={yaw:PHOTO_VIEW.yaw,pitch:PHOTO_VIEW.pitch}
  camera.position.set(PHOTO_VIEW.x,PHOTO_VIEW.y,PHOTO_VIEW.z)
  const views:Record<string,{x:number,y:number,z:number,yaw:number,pitch:number}>={
    photo:PHOTO_VIEW,
    aerial:{x:-178.0,y:120,z:302.7,yaw:-1.154,pitch:-.35},
    // the local platform (1 / 2), looking toward Chiba
    local:{x:-38.0,y:5.05,z:16.8,yaw:-0.690,pitch:-.02},
  }
  const v=views[params.get('view')??'photo']??PHOTO_VIEW
  camera.position.set(v.x,v.y,v.z);look.yaw=v.yaw;look.pitch=v.pitch
  if(params.get('yaw'))look.yaw=Number(params.get('yaw'));if(params.get('pitch'))look.pitch=Number(params.get('pitch'))

  const composer=new EffectComposer(renderer)
  composer.addPass(new RenderPass(scene,camera))
  const gtao=new GTAOPass(scene,camera,innerWidth,innerHeight)
  gtao.updateGtaoMaterial({radius:1.2,distanceExponent:1.4,thickness:1.2,scale:1.0,samples:16})
  gtao.blendIntensity=.9
  if(params.get('ao')!=='0')composer.addPass(gtao)
  composer.addPass(new OutputPass())
  // the grade of the WASM page (src/render.cpp): warm light, a gentle S-curve, a soft vignette
  composer.addPass(new ShaderPass({
    uniforms:{tDiffuse:{value:null},warm:{value:SKY==='clear'?new T.Vector3(1.035,1,.95):new T.Vector3(1,1,1)},curve:{value:SKY==='clear'?.35:.15}},
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`uniform sampler2D tDiffuse;uniform vec3 warm;uniform float curve;varying vec2 vUv;
      void main(){vec4 c=texture2D(tDiffuse,vUv);vec3 v=clamp(c.rgb*warm,0.,1.);v+=(v*v*(3.-2.*v)-v)*curve;
        vec2 d=vUv-.5;v*=1.-.35*dot(d,d);gl_FragColor=vec4(v,c.a);}`}))
  composer.addPass(new SMAAPass())
  addEventListener('resize',()=>{
    camera.aspect=innerWidth/innerHeight;camera.fov=camFov();camera.updateProjectionMatrix()
    renderer.setSize(innerWidth,innerHeight);composer.setSize(innerWidth,innerHeight)
  })
  const keys=new Set<string>()
  addEventListener('keydown',e=>{keys.add(e.code);if(e.code==='KeyT'){tTrain=0;placeTrains()}
    if(e.code==='KeyY'){const p=new URLSearchParams(location.search);if(SKY==='clear')p.set('sky','overcast');else p.delete('sky');location.search=p.toString()}})
  addEventListener('keyup',e=>keys.delete(e.code))
  renderer.domElement.addEventListener('click',()=>renderer.domElement.requestPointerLock?.())
  addEventListener('mousemove',e=>{
    if(document.pointerLockElement!==renderer.domElement)return
    look.yaw+=e.movementX*.0022;look.pitch=Math.max(-1.4,Math.min(1.4,look.pitch-e.movementY*.0022))
  })
  const animate=params.get('still')===null
  let last=performance.now(),frames=0
  function frame(now:number){
    const dt=Math.min(.05,(now-last)/1000);last=now
    const sp=(keys.has('ShiftLeft')?14:4)*dt
    const f=viewDir(look.yaw,0),r=new T.Vector3(-f.z,0,f.x)
    if(keys.has('KeyW'))camera.position.addScaledVector(f,sp)
    if(keys.has('KeyS'))camera.position.addScaledVector(f,-sp)
    if(keys.has('KeyD'))camera.position.addScaledVector(r,sp)
    if(keys.has('KeyA'))camera.position.addScaledVector(r,-sp)
    if(keys.has('KeyE'))camera.position.y+=sp
    if(keys.has('KeyQ'))camera.position.y-=sp
    camera.lookAt(camera.position.clone().add(viewDir(look.yaw,look.pitch)))
    if(animate&&frames>4){tTrain+=dt;placeTrains()}
    const c=camera.position.clone().addScaledVector(f,S*.6)
    sun.target.position.copy(c);sun.position.copy(c).addScaledVector(sunDir,500)
    skyDome.position.copy(camera.position)
    composer.render(dt)
    if(++frames===4){document.body.classList.add('ready');(window as any).__ready=true}
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}
main().catch(e=>{console.error(e);say('エラー: '+(e?.message??e))})
