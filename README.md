# shinkoiwa_platform_wasm

JR 総武線 **新小岩駅**（東京都葛飾区）のホームを歩ける 3D シーンです（作業中）。
**WebGL も WebGPU も使わず**、C++ のソフトウェアラスタライザ（Emscripten で WASM）で描いて Canvas 2D に転送します。
同じシーンを three.js で描く版も作ります。目標は「写真のように美しい」本物っぽさです。

デモ（GitHub Pages、`docs/`）: https://yomei-o.github.io/shinkoiwa_platform_wasm/

> いまは土台（高円寺駅）を移した段階です。新小岩駅のシーンに順に置き換えています。引き継ぎの詳細は `resume.md` にあります。

## 土台と元作品

- 元作品: [norio/tokyo-platform](https://github.com/norio/tokyo-platform)（高円寺駅を歩く three.js 作品、© 2026 norio、MIT License）。
  `upstream/` に元リポジトリのファイルと `upstream/LICENSE`（MIT の全文と著作権表示）をそのまま残しています。
  ホームの小物の部品（`upstream/src`）と表面のテクスチャを使い回しています。
- 土台: [yomei-o/tokyo_platform_wasm](https://github.com/yomei-o/tokyo_platform_wasm)（上の作品を CPU の WASM で描く版）。
  C++ のレンダラ（`src/`）、書き出し（`bake/`）、ページ（`web/`、`docs/sw.js` の COOP/COEP、画質優先モード）を持ってきました。

## ビルド（macOS の例）

Node.js と [Emscripten](https://emscripten.org/)（既定は `~/claude/emsdk`。`EMSDK=` で変えられます）が要ります。

```sh
sh build/web.sh                          # docs/ を全部作る（空、テクスチャ、app.js、shinkoiwa{,_mt}.wasm）
sh build/native.sh                       # 確認用の build/native/shot（macOS は clang、Windows は MSVC）
cd bake && node bake.mjs ../.cache/scene.bin   # シーンをファイルに書き出す
build/native/shot .cache/scene.bin docs out.png
cd bake && node check.mjs                # WebGL/WebGPU を切った Chromium で docs/ を開いてスクリーンショット
```

`check.mjs` は macOS では Playwright の chromium-headless-shell（`~/Library/Caches/ms-playwright/chromium_headless_shell-1260/...`）を使います。別の場所なら `CHROME=` で指定します。

## 出典・ライセンス

- コード: MIT（元作品と同じ。`upstream/LICENSE`）
- 表面と空の素材: [Poly Haven](https://polyhaven.com/license)（CC0）。一覧は `upstream/CREDITS.md`
- 写真（Wikimedia Commons など）はリポジトリに含めていません（`ref_web/` は .gitignore で除外）。
