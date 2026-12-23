#!/bin/sh
# Everything the page needs: skies, textures, the JS bundles (scene + loader, three.js viewer), the WASM.
set -e
cd "$(dirname "$0")/.."
(cd bake && [ -d node_modules ] || npm ci)
sh build/sky.sh
(cd bake && node assets.mjs && node web.mjs && node viewer.mjs)
sh build/wasm.sh
