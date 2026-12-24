// Check the timetable: on each track, no two trains overlap at any time of the period
// (0.5 s steps), and print when the N'EX-like train is at the platform. node timetable.mjs
// node timetable.mjs cars <t> <out>: the cars at time t, as bake.mjs writes cars.bin
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { lines } from '../world/osm'
import { timetable, runSpan, placeCars, MODEL_NAMES, doorMismatch, DOOR } from '../world/trains'
import { carFloats } from '../world/build'

export function check(){
  const osm=JSON.parse(readFileSync(resolve(__dirname,'../../assets/data/osm.json'),'utf8'))
  const L=lines(osm),tt=timetable(L)
  console.log('track lengths',L.tracks.map(p=>p.len.toFixed(0)).join(' '),'period',tt.period)
  let bad=0,minGap=1e9
  for(let t=0;t<tt.period;t+=.5){
    // every train's span on its track, in the track's own (eastbound) arc length
    const spans:{k:number,a:number,b:number,name:string}[]=[]
    tt.runs.forEach((r,i)=>{
      const k=L.tracks.indexOf(r.path),west=k<0,kk=west?L.tracks.findIndex(p=>Math.abs(p.len-r.path.len)<1e-3):k
      for(const q of [t-tt.period,t,t+tt.period]){
        const sp=runSpan(r,q);if(!sp)continue
        let [a,b]=sp;if(west){[a,b]=[r.path.len-b,r.path.len-a]}
        spans.push({k:kk,a,b,name:r.kind+'#'+i})
      }
    })
    for(let i=0;i<spans.length;i++)for(let j=i+1;j<spans.length;j++){
      const p=spans[i],q=spans[j];if(p.k!==q.k)continue
      const gap=Math.max(p.a,q.a)-Math.min(p.b,q.b)
      if(gap<0){bad++;if(bad<20)console.log(`overlap t=${t} track ${p.k+1}: ${p.name} [${p.a.toFixed(0)},${p.b.toFixed(0)}] ${q.name} [${q.a.toFixed(0)},${q.b.toFixed(0)}]`)}
      else minGap=Math.min(minGap,gap)
    }
  }
  console.log(bad?`${bad} overlaps`:'no overlaps','min gap on a track',minGap.toFixed(1),'m')
  // the start (t = 0, the page's start): how far each track's nearest train is from its platform
  // (m; 0 = at the platform), and when each track's first train stops there
  const half=L.tracks.map((_,k)=>k<2?111:161)
  for(let k=0;k<4;k++){
    let near=1e9,first=1e9,who=''
    tt.runs.forEach((r,i)=>{
      const kk=L.tracks.indexOf(r.path)>=0?L.tracks.indexOf(r.path):L.tracks.findIndex(p=>Math.abs(p.len-r.path.len)<1e-3)
      if(kk!==k)return
      for(const q of [-tt.period,0,tt.period]){const sp=runSpan(r,q);if(!sp)continue
        let [a,b]=sp;if(L.tracks.indexOf(r.path)<0){[a,b]=[r.path.len-b,r.path.len-a]}
        const d=Math.max(0,a-(L.mids[k]+half[k]),(L.mids[k]-half[k])-b);if(d<near){near=d;who=r.kind+'#'+i}}
      if(r.kind==='nex')return
      for(let t=0;t<tt.period;t+=.5){const h=r.head(t),h2=r.head(t+.5);if(h!==null&&h===h2){first=Math.min(first,t);break}}
    })
    console.log(`track ${k+1}: at t=0 the nearest train (${who}) is ${near.toFixed(0)} m from the platform; the first stops at t=${first}`)
  }
  // when the nex is in view of the platform (its span over the rapid platform's middle)
  tt.runs.forEach((r,i)=>{if(r.kind!=='nex')return
    let a=NaN,b=NaN
    for(let t=-60;t<tt.period;t+=.5){const sp=runSpan(r,t);if(sp&&sp[0]<L.mids[3]+160&&sp[1]>L.mids[3]-160){if(a!==a)a=t;b=t}}
    console.log(`nex#${i}: over the rapid platform from t=${a} to ${b} (the page starts at t=0)`)
  })
  // the doors at each stop: when they open and close (page time), and how well the train's doors
  // meet the platform doors' openings
  for(const d of doorMismatch(tt)){
    const o0=d.tArr+DOOR.delay,o1=o0+DOOR.move,c0=d.tArr+d.dwell-DOOR.trainClose,c1=d.tArr+d.dwell-DOOR.platformClose+DOOR.move
    console.log(`track ${d.track} ${d.kind} ${d.cars} cars: stops t=${d.tArr}, doors open ${o0}-${o1}, close ${c0}-${c1}, leaves t=${d.tArr+d.dwell}; ${d.opens}/${d.doors} doors at openings, worst ${d.worst.toFixed(2)} m`)
  }
}

// cars.bin for the native shot at time t, without baking the scene (the models' order is
// world/trains.ts MODEL_NAMES)
export function cars(t:number,out:string){
  const osm=JSON.parse(readFileSync(resolve(__dirname,'../../assets/data/osm.json'),'utf8'))
  const tt=timetable(lines(osm))
  const models=MODEL_NAMES.map(name=>({name}))
  writeFileSync(out,Buffer.from(carFloats(models as any,placeCars(tt,t)).buffer))
}

// node timetable.mjs carseq <t0> <n> <out> [fps]: the cars of n frames from time t0 (fps, default
// 30), for build/native/shot CARSEQ=<out> (per frame: a float n, then n x 13 floats)
export function carseq(t0:number,n:number,out:string,fps=30){
  const osm=JSON.parse(readFileSync(resolve(__dirname,'../../assets/data/osm.json'),'utf8'))
  const tt=timetable(lines(osm))
  const models=MODEL_NAMES.map(name=>({name}))
  const parts:Float32Array[]=[]
  for(let k=0;k<n;k++){const f=carFloats(models as any,placeCars(tt,t0+k/fps));parts.push(new Float32Array([f.length/13]),f)}
  writeFileSync(out,Buffer.concat(parts.map(p=>Buffer.from(p.buffer))))
}
