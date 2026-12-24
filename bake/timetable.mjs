// node timetable.mjs — check that no two trains overlap on a track (see timetable-entry.ts);
// node timetable.mjs cars <t> <out> — cars.bin at time t for build/native/shot
import { build } from 'esbuild'
import { resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
const here=dirname(fileURLToPath(import.meta.url))
const bundle=resolve(here,'.cache/timetable.cjs')
await build({entryPoints:[resolve(here,'timetable-entry.ts')],bundle:true,platform:'node',format:'cjs',outfile:bundle,
  external:['@napi-rs/canvas'],nodePaths:[resolve(here,'node_modules')],inject:[resolve(here,'stubs/globals.js')],logLevel:'warning'})
const {check,cars}=await import(pathToFileURL(bundle).href)
if(process.argv[2]==='cars')cars(Number(process.argv[3]),process.argv[4]);else check()
