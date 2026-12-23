#!/bin/sh
# The skies (tools/overcast.cpp), made offline: for each of overcast (default) and clear,
#   docs/data/sky_<name>.bin            the panorama (light on the surfaces, the backdrop above the layer)
#   docs/data/clouds_<name>.webp/.json  the cloud layer the backdrop draws (sharper)
#   docs/data/clouds_<name>_clear.bin   the sky under the clouds
#   .cache/clouds_<name>.rgba           the layer, raw, for the native tools
set -e
cd "$(dirname "$0")/.."
mkdir -p .cache build/native docs/data
${CXX:-c++} -O2 -std=c++17 -ffast-math -pthread tools/overcast.cpp -o build/native/overcast
for n in overcast clear; do
  build/native/overcast docs/data/sky_$n.bin .cache/clouds_$n.rgba docs/data/clouds_${n}_clear.bin $n
  (cd bake && node clouds-webp.mjs ../.cache/clouds_$n.rgba ../docs/data/clouds_$n.webp)
done
