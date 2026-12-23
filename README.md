# shinkoiwa_platform_wasm

JR 総武線 **新小岩駅**（東京都葛飾区）のホームを歩ける 3D シーンです（作業中）。
**WebGL も WebGPU も使わず**、C++ のソフトウェアラスタライザ（Emscripten で WASM）で描いて Canvas 2D に転送します。
同じシーンを three.js で描く版も作ります。目標は「写真のように美しい」本物っぽさです。

デモ（GitHub Pages、`docs/`）: https://yomei-o.github.io/shinkoiwa_platform_wasm/

- WASM 版: https://yomei-o.github.io/shinkoiwa_platform_wasm/ （WASD で歩く、マウスで見回す、G で画質優先／速度優先、Y で晴れ／曇り）
- three.js 版: https://yomei-o.github.io/shinkoiwa_platform_wasm/three/

快速ホーム（3・4 番線）の中ほどから、錦糸町・東京方面を見るところから始まります（`world/frame.ts` の `START` で変えられます）。
作業の状況と次にやることは `resume.md` にあります。

## 土台と元作品

- 元作品: [norio/tokyo-platform](https://github.com/norio/tokyo-platform)（高円寺駅を歩く three.js 作品、© 2026 norio、MIT License）。
  `upstream/` に元リポジトリのファイルと `upstream/LICENSE`（MIT の全文と著作権表示）をそのまま残しています。
  ホームの小物の部品（`upstream/src`）と表面のテクスチャを使い回しています。
- 土台: [yomei-o/tokyo_platform_wasm](https://github.com/yomei-o/tokyo_platform_wasm)（上の作品を CPU の WASM で描く版）。
  リポジトリの構成、`docs/sw.js` の COOP/COEP、画質優先モードを持ってきました。
- レンダラ（`src/`）と組み立て（`world/`、`bake/`、`viewer/`）は、同じ系統の
  [yomei-o/ochanomizu_kandagawa_wasm](https://github.com/yomei-o/ochanomizu_kandagawa_wasm)（地図データから町を作る一般化版。高円寺のちらつき修正を含む）から持ってきました。

## ビルド（macOS の例）

Node.js と [Emscripten](https://emscripten.org/)（既定は `~/claude/emsdk`。`EMSDK=` で変えられます）が要ります。

```sh
cd bake && npm ci && node data.mjs       # 地図データを取り直す（.cache/ に保存。assets/data と docs/data に書く）
sh build/web.sh                          # docs/ を全部作る（空、テクスチャ、app.js、three.js 版、shinkoiwa{,_mt}.wasm）
cd bake && SKY=clear node gi.mjs && SKY=overcast node gi.mjs && cp ../assets/data/gi_*.bin ../docs/data/   # 間接光（数分）
sh build/native.sh                       # 確認用の build/native/shot（macOS は clang、Windows は MSVC）
cd bake && node bake.mjs ../.cache/scene.bin   # シーンをファイルに書き出す
build/native/shot .cache/scene.bin docs out.png
cd bake && node check.mjs                # WebGL/WebGPU を切った Chromium で docs/ を開いてスクリーンショット
cd bake && node viewer.mjs shot photo out.png 1280 720   # three.js 版のスクリーンショット
```

`check.mjs` は macOS では Playwright の chromium-headless-shell（`~/Library/Caches/ms-playwright/chromium_headless_shell-1260/...`）を使います。別の場所なら `CHROME=` で指定します。

## 出典・ライセンス

- 地形・航空写真: 出典 [国土地理院](https://maps.gsi.go.jp/development/ichiran.html)（DEM5A・DEM10B、シームレス空中写真）
- 建物: [国土交通省 PLATEAU](https://www.mlit.go.jp/plateau/)（葛飾区、CC BY 4.0。Indigo Lab のベクトルタイル経由）
- 線路・道路・建物（補い）: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors（ODbL）
- コード: MIT（元作品と同じ。`upstream/LICENSE`）
- 表面と空の素材: [Poly Haven](https://polyhaven.com/license)（CC0）。一覧は `upstream/CREDITS.md`
- 写真（Wikimedia Commons など）はリポジトリに含めていません（`ref_web/` は .gitignore で除外）。
