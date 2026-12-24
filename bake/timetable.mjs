// node timetable.mjs — check that no two trains overlap on a track (see timetable-entry.ts);
// node timetable.mjs cars <t> <out> — cars.bin at time t for build/native/shot
// node timetable.mjs carseq <t0> <n> <out> [fps] — n frames of cars from t0 (shot CARSEQ=)
import { build } from 'esbuild'
import { resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
const here=dirname(fileURLToPath(import.meta.url))
const bundle=resolve(here,'.cache/timetable.cjs')
await build({entryPoints:[resolve(here,'timetable-entry.ts')],bundle:true,platform:'node',format:'cjs',outfile:bundle,
  external:['@napi-rs/canvas'],nodePaths:[resolve(here,'node_modules')],inject:[resolve(here,'stubs/globals.js')],logLevel:'warning'})
const {check,cars,carseq}=await import(pathToFileURL(bundle).href)
const a=process.argv
if(a[2]==='cars')cars(Number(a[3]),a[4]);else if(a[2]==='carseq')carseq(Number(a[3]),Number(a[4]),a[5],a[6]?Number(a[6]):30);else check()
