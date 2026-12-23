#!/bin/sh
# Native build of build/native/shot for checking the renderer without a browser.
# macOS / Linux: clang or g++ (CXX=...). Windows (Git Bash with MSVC): the cl path below.
set -e
. "$(dirname "$0")/lowpri.sh"
cd "$(dirname "$0")/.."
mkdir -p build/native
if [ -x "/c/Program Files (x86)/Microsoft Visual Studio/Installer/vswhere.exe" ] && [ -z "$CXX" ]; then
  VS="$("/c/Program Files (x86)/Microsoft Visual Studio/Installer/vswhere.exe" -latest -products '*' -property installationPath)"
  ARCH="${ARCH:-$( [ "$PROCESSOR_ARCHITECTURE" = ARM64 ] && echo arm64 || echo x64 )}"
  cat > build/native/build.bat <<BAT
@call "$VS\\VC\\Auxiliary\\Build\\vcvarsall.bat" $ARCH >nul
cl /nologo /utf-8 /O2 /EHsc /std:c++17 /fp:fast /MP /Isrc /Ithird_party src\\scene.cpp src\\render.cpp tools\\shot.cpp /Fobuild\\native\\ /Fe:build\\native\\shot.exe
BAT
  cmd //c build\\native\\build.bat
  echo built build/native/shot.exe
else
  ${CXX:-c++} -O2 -std=c++17 -ffast-math -pthread -Isrc -Ithird_party src/scene.cpp src/render.cpp tools/shot.cpp -o build/native/shot
  echo built build/native/shot
fi
