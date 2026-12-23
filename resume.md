# 新小岩駅ホーム 引き継ぎメモ（resume.md）

2026-12-23 に会社の Claude が書いた引き継ぎ。家の Claude はここから続ける。

## 0. 最初に読むこと（オーナーのルール）

- 返事は**必ず日本語**。英語の文が混ざると何度も注意されている。
- 目標は「**写真のように美しい**」本物っぽさ。3DCG っぽい「のっぺり」は NG。
- 既定は**画質優先モード**（止まっているときは min(2, dpr) で描き、動いている間の 400ms は軽い解像度に落とす。G キーかボタンで切り替え、`?quality=0` で速度優先）。
- **人を置かない**（嘘っぽく見えるため）。**実在のロゴやブランド名は出さない**（行先表示なども一般的な文字だけ）。
- コマンドの実行に確認はいらない（「コマンドの確認はいらないよ」）。
- 出典を表示する: 国土地理院（出典 国土地理院）、OpenStreetMap、PLATEAU（CC BY 4.0）。
- ライセンスが不明な写真は git に入れない。
- コミットメッセージは日本語で、末尾に `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` を付ける。
- git の名前とメール: `user.name yomeiotani`、`user.email otani.yomei@safie.jp`。
- **force push 禁止**。push の前に `git pull --rebase`。
- 進め方: 1 項目ずつ直し、写真と並べて確かめてからコミット・push する。2〜3 項目ごとに「写真 | 前 | 後」の比較画像を見せる。

## 1. 何を作るか

- 新小岩駅（JR 総武線、葛飾区）のホームを歩ける 3D シーン。
- 他のシーンと同じく、**CPU のソフトウェアラスタライザ（C++ → Emscripten で WASM、WebGL/WebGPU は使わず Canvas2D に出す）**と、**three.js 版**の 2 つを作る。
- まだ未定のこと（オーナーに確認する）:
  - どのホーム（各停 1・2 番線か、快速 3・4 番線か）から、どちら向きの景色にするか。
  - オーナー自身の写真（お手本）。ここが決まれば構図を合わせる。
  - 各停ホームのスマートホームドア（2024年6月〜）は Commons に写真がないので、オーナーの写真で確認する。

## 2. 土台にするリポジトリ

- **`yomei-o/tokyo_platform_wasm`（高円寺駅）を土台にする**（オーナーと合意済み）。
  - これは norio さんの [norio/tokyo-platform](https://github.com/norio/tokyo-platform)（高円寺駅、three.js）を CPU WASM にしたもの。元作品のクレジットを残す。
  - 同じ JR 東日本の都心の通勤駅で、ホームの小物（屋根、柱、ホームドア、駅名標、点字ブロック、ベンチ、自販機）や黄色帯の電車、まわりの雑居ビルを使い回せる。
  - 構成: `bake/`（TS を組み立てて書き出す。`node bake.mjs ../.cache/scene.bin`）、`build/web.sh`（docs/ を全部作る）、`build/native.sh`（確認用の shot）、`tools/shot.cpp`、`bake/check.mjs`（WebGL/WebGPU を切った Chrome で docs/ を開く）。
  - 2026-12-23 の時点で、tokyo_platform_wasm のちらつき直し（下の 4 の修正の移植）が別のエージェントで進行中。終わってから土台にする。
- 参考にするリポジトリ（どれも yomei-o の下）:
  - `hida_platform_wasm`（飛騨古川駅。完成）: 電車の作り方（半断面を車長方向に掃引し、側面のキャンバスを貼る）、GI プローブの焼き込み、汚れ・古び、雪。
  - `ochanomizu_kandagawa_wasm`（御茶ノ水。改善中）: 8 類型の外壁（`world/facade.ts`、窓の奥の部屋）、ガラスのカーテンウォールの映り込み、丸い樹冠の木、JR（E233風・E231風）と丸ノ内線の電車、写真に合わせた光と色（`TP_ERA`）。
  - `fujiyoshida_honcho_wasm`、`kamakura_crossing_wasm`、`uyuni_mirror_wasm`（雲の焼き込み `tools/clouds.cpp`）。

## 3. 開発環境（会社の Mac での例。家では適宜読み替え）

- emsdk: `~/claude/emsdk`（`EMSDK=$HOME/claude/emsdk`）。pthreads は COOP/COEP のサービスワーカー（sw.js）で有効にする。
- ブラウザ確認は Playwright 付属の chromium-headless-shell を使う。会社の Mac では `CHROME=~/Library/Caches/ms-playwright/chromium_headless_shell-1260/chrome-headless-shell-mac-arm64/chrome-headless-shell node bake/check.mjs`。tokyo_platform_wasm の check.mjs は既定が Windows の Chrome のパスなので、`CHROME` で指定する。`bake/node_modules` がなければ `npm ci`。
- GitHub Pages で docs/ を公開する（Settings → Pages → main / docs）。

## 4. 今日までに分かったエンジンの不具合と直し方（土台に必ず入れる）

1. **TAA の履歴が半画素ずれる**（hida ba6af88）: 前のフレームへの投影を、揺らした標本の位置から始めていたため、毎フレーム違う向きに半画素ずれた所から履歴を取り、細かい所がちらついていた。画素の中心から投影する。同じ面かどうかの判定は 3x3 で見る。
2. **重なった建物の壁が同じ平面で取り合う**（hida 2d45af5、d337608）: 地図データの建物は二重だったり、一部が全体の内側にあったりする。建物ごとに位置から決めた 1〜4cm だけ壁を内側に寄せる（同じ中心ならさらに 3cm）。
3. **薄い看板の縁のちらつき**（hida 9300dde）: 紙のように薄い駅名標の縁が柱からはみ出ていた。裏板を足し、面を 2cm 手前に浮かせ、縁は柱の中に収める。
4. **スレッドプールの競合**（ochanomizu 2c29577）: 前の run() を抜けかけのワーカーが新しい仕事の番号を古い件数で取り、同じ項目を二重に実行していた。pending が早く 0 になり、run() が早く戻って、消えたスタックを読み「memory access out of bounds」になる。run ごとにバッチを持たせる。
5. **横長の画面の画角**（ochanomizu ef043c4）: 画角の数字を 4:3 での縦の角度とし、横長の画面では横の角度を保って上下を切る。
6. **汚れの強さは材質ごと**（ochanomizu abce8d6）: three.js の GLSL と WASM の weatherK で同じ定数を使い、`userData.weather`（現代的なビルは 0.06、古いビルは 0.15、木造は 0.45、ロビーは 0）で強さを変える。都心のビルに田舎の汚れを付けると廃墟に見える。
7. **比較用のネイティブ shot は晴れの空で描く**（御茶ノ水では焼き込みの era が 'day' だけで曇りになっていて、比較を誤った）。
8. 確認用の連続フレーム: shot の `FRAMES=n` / `SEQ=n` でフレーム間の差を測る。

## 5. 見た目で効いたこと（御茶ノ水・古川駅の経験）

- 一番効くのは**光と色**: 写真の影から太陽の向きと高さを合わせる。暖かい白、ゆるい S 字カーブ、遠景の霞、ガラスに太陽が映り込んで白く飛ばない向き。
- 建物は**同じタイル模様の繰り返しが偽物に見える一番の原因**。実寸の類型と棟ごとの seed、窓の奥の部屋、窓ごとの映り込みのずれ、屋上設備、目立つ棟は写真と 1 棟ずつ合わせる。
- 都心の高層は**ガラスのカーテンウォール**（なめらかな映り込み。モザイク状にしない）。
- 木は細い枝に大きな葉カードではなく、**こんもりした丸い樹冠**。
- 地面に芝生やむき出しの土を残さない（都心は舗装・植え込み・縁石）。
- 電車がすぐいなくなると寂しい: **開始時に電車がホームに停車中**から始め、ほぼいつも画面に電車がいるダイヤにする。
- 電車は実寸で: JR は狭軌 1,067mm・20m 車・幅 2.95m（拡幅車体）。前面は曲面で作る。

## 6. 新小岩駅の参考資料

ダウンロードした Commons の画像は、ライセンス（CC BY-SA など）の都合で git に入れていない。家では下の URL から取り直す（`https://commons.wikimedia.org/wiki/File:<ファイル名>`）。取り直した画像は `ref_web/`（.gitignore 済み）に置く。

### 構図の候補（Commons）

1. [JR_Sobu-Main-Line_Shin-Koiwa_Station_Platform_3・4.jpg](https://commons.wikimedia.org/wiki/File:JR_Sobu-Main-Line_Shin-Koiwa_Station_Platform_3%E3%83%BB4.jpg)（Mister0124, CC BY-SA 4.0, 2019）: 快速ホームの中央から西向き。両側に白いホームドア、屋根に青い採光部。人が少ない。
2. [JR_Sobu-Main-Line_Shin-Koiwa_Station_Platform_1・2.jpg](https://commons.wikimedia.org/wiki/File:JR_Sobu-Main-Line_Shin-Koiwa_Station_Platform_1%E3%83%BB2.jpg)（Mister0124, CC BY-SA 4.0, 2019）: 各停ホームから西向き。左に南口のビル、右に快速ホームのホームドア。
3. `JR_Sobu-Main-Line_Shin-Koiwa_Station_Platform_3・4_(20210410).jpg`（Mister0124, CC BY-SA 4.0, 2021 夕方）: 快速ホームの階段口から西向き。案内サイン、発車標、青い照明。
4. [Shin-Koiwa_Station_Platform.jpg](https://commons.wikimedia.org/wiki/File:Shin-Koiwa_Station_Platform.jpg)（Suikotei, CC BY-SA 4.0, 2019）: 各停ホームから線路越しに快速ホームを北向き。ホームドア、屋根の断面、高架の桁。
5. `JR_Sobu-Main-Line_Shin-Koiwa_Station_Platform_1・2_(20210410).jpg`（Mister0124, CC BY-SA 4.0, 2021 夕方）: 各停ホームから西向き。夕方の光。

カテゴリ: https://commons.wikimedia.org/wiki/Category:Platforms_of_Shin-Koiwa_Station 、 https://commons.wikimedia.org/wiki/Category:Shin-Koiwa_Station

### 画像の全一覧（作者・ライセンス・内容）

以下は会社の Claude が集めた `ref_web/SOURCES.md` の写し。

### 新小岩駅ホーム 参考資料一覧

収集日: 2026-12-23。このフォルダ（`ref_web/`）は `.gitignore` で除外してあり、コミットしない。

#### 方角の基準

- 線路はほぼ東西に通っていて、番線は**南から**1→2→3→4の順。
- 1・2番線（総武線各駅停車、JB25）が南側の島式ホーム、3・4番線（総武快速線、JO23）が北側の島式ホーム。
- 「西向き」は錦糸町・東京方面（平井側）、「東向き」は千葉方面（小岩側）。
- 写真の向きは、写っている番線の左右（1・3番線が左なら西向き）から推定した。

#### 1. ダウンロードした画像（Wikimedia Commons, `commons/`）

クレジット表記: 作者名 / ライセンス / Commons のページURL。CC BY-SA の画像を加工して公開するときは、同じライセンスで公開する必要がある。

### A. ホーム上で線路方向を見た写真（ホームドア設置後）

| ファイル | 作者 | ライセンス | 撮影日 | 写っているもの |
|---|---|---|---|---|
| `JR_Sobu-Main-Line_Shin-Koiwa_Station_Platform_1・2_(20210410).jpg` | Mister0124 | CC BY-SA 4.0 | 2021-04-10 夕方 | 1・2番線ホームの中央付近から**西向き**。上屋は鉄骨トラスで、青い採光部と青い間接照明がある。番線ごとのLED発車標、柱には赤白の「非常停止ボタン」表示。右側に3・4番線ホームと白いホームドアが見える。左側は南口側のビル群。各停ホームにはまだホームドアがない。 |
| `JR_Sobu-Main-Line_Shin-Koiwa_Station_Platform_1・2.jpg` | Mister0124 | CC BY-SA 4.0 | 2019-09-19 | 1・2番線ホームを**西向き**に見た日中の写真。左にSEIYUなどのビル、右に快速ホームのホームドアが並ぶ。上屋の軒先から光が強く入る。**構図の候補**。 |
| `JR_Sobu-Main-Line_Shin-Koiwa_Station_Platform_3・4_(20210410).jpg` | Mister0124 | CC BY-SA 4.0 | 2021-04-10 夕方 | 3・4番線ホームの階段口（コンコースへ下りる）付近から**西向き**。両側に白いホームドア（青帯入り）。黄色の出口サインと番線表示。左奥に1・2番線ホーム、右側は北口側のマンション。 |
| `JR_Sobu-Main-Line_Shin-Koiwa_Station_Platform_3・4.jpg` | Mister0124 | CC BY-SA 4.0 | 2019-09-19 | 3・4番線ホームを**西向き**に見た写真。人が少なく、ホームドアの連なりと上屋の青い採光部がよく分かる。右にイトーヨーカドーなどの看板。**構図の候補**。 |
| `Shin-Koiwa_Station_Platform.jpg` | Suikotei | CC BY-SA 4.0 | 2019-07-28 | 1・2番線ホームから2番線の線路越しに3・4番線ホームを**北向き**に見た写真。快速ホームのホームドア（白いパネル）、上屋の側面と屋根の断面、ホーム上の詰所がよく分かる。ホームの床下構造（高架の桁）も見える。 |

### B. ホーム上（ホームドア設置前、2014〜2018年。構造の参考用）

| ファイル | 作者 | ライセンス | 撮影日 | 写っているもの |
|---|---|---|---|---|
| `JREast-Sobu-main-line-JB25-Shin-koiwa-station-platform-20170907-122618.jpg` | LERK | CC BY-SA 4.0 | 2017-09-07 | 1・2番線ホームから**東向き**。下りエスカレーター（コンコースが地下側にある）、駅名標、黄色の案内サイン。左に3・4番線ホームが見える。 |
| `JREast-Sobu-main-line-JO23-Shin-koiwa-station-platform-20170907-123108.jpg` | LERK | CC BY-SA 4.0 | 2017-09-07 | 3・4番線ホームから**東向き**。駅名標（JO23）、天井の青い採光板、発車標。右に1・2番線ホーム。ホームドア設置前。 |
| `Shin-koiwa-dog.jpg` | ぷりぷり娘 | CC BY-SA 4.0 | 2018-07-05 | 3・4番線ホーム中央の青いベンチ列と犬の写真パネル。738px と小さい。 |
| `SobuRapidHome2017.png` | ぷりぷり娘 | CC BY-SA 4.0 | 2017-11-11 | 3・4番線ホームから**西向き**（夕方）。天井の青い採光パネルが目立つ。1334px と小さい。 |
| `Shinkoiwa_20160811130546_(32043364332).jpg` | inunami | CC BY 2.0 | 2016-08-11 | 3・4番線ホームの駅名標と、上屋の青い半透明屋根を見上げた写真。屋根の材質と色の参考になる。 |
| `Shinkoiwa_20160811133800_(32073703241).jpg` | inunami | CC BY 2.0 | 2016-08-11 | 3・4番線ホームの端から**西向き**。工事用の仮囲いがあり、左に1・2番線ホーム。1280px と小さい。 |
| `Shinkoiwa09.jpg` | （記載なし） | パブリックドメイン | 2016-09-09 | 1・2番線側から線路越しに3・4番線ホームを見た写真。4番線にN'EX（E259系）が停まっている。快速ホームの上屋の全景が分かる。 |
| `Shinkoiwa_JR_station_platforms_-_August_2014.jpg` | nesnad | CC BY 3.0 | 2014-08-30 | 3・4番線ホームから**東向き**。4番線にE217系。上屋の青い採光部と柱。 |
| `JRE-shinkoiwa-platform.jpg` | LERK | CC BY 2.5 | 2007-01-18 | 1・2番線ホームから**東向き**。旧塗装（緑帯）の上屋で、改修前の姿。古いので参考程度。 |

### C. 駅名標・サイン

| ファイル | 作者 | ライセンス | 撮影日 | 写っているもの |
|---|---|---|---|---|
| `JREast-Sobu-main-line-JB25-Shin-koiwa-station-sign-20170907-122432.jpg` | LERK | CC BY-SA 4.0 | 2017-09-07 | 1・2番線ホームの駅名標（JB25、隣駅は平井・小岩） |
| `JREast-Sobu-main-line-JO23-Shin-koiwa-station-sign-20170907-123126.jpg` | LERK | CC BY-SA 4.0 | 2017-09-07 | 3・4番線ホームの駅名標（JO23、隣駅は錦糸町・市川） |
| `JR_JB-25_station_number.png` | CrossHatch | CC BY-SA 4.0 | 2016-10-03 | 駅ナンバリング記号 JB25（黄色） |
| `JR_JO-23_station_number.png` | CrossHatch | CC BY-SA 4.0 | 2016-10-03 | 駅ナンバリング記号 JO23（青） |

### D. コンコース・改札・駅舎

| ファイル | 作者 | ライセンス | 撮影日 | 写っているもの |
|---|---|---|---|---|
| `JR_Sobu-Main-Line_Shin-Koiwa_Station_Gates.jpg` | Mister0124 | CC BY-SA 4.0 | 2019-09-19 | 統合後の改札口。緑帯に「JR新小岩駅」、白い天井と円形の照明。 |
| `Shinkoiwa_Station_north-south_corridor.jpg` | Douglerner | CC BY-SA 4.0 | 2018-06-24 | 南北自由通路の開通日の写真。ホームの下を南北に通る通路。縦長の写真。 |
| `Shinkoiwa-Sta-S-202606.JPG` | Nyao148 | CC BY-SA 4.0 | 2026-06-06 | 南口の駅舎（最新） |
| `Shin-Koiwa_station_south_entrance_202508.jpg` | 運動会プロテインパワー | CC BY-SA 4.0 | 2025-08 | 南口（モザイク処理済み） |
| `Shinkoiwa-Sta-N.JPG` | Nyao148 | CC BY-SA 3.0 | 2026-01-17 | 北口の駅舎（最新） |

### E. 周辺（駅の東側にある道路の新小岩陸橋）、車両

| ファイル | 作者 | ライセンス | 撮影日 | 写っているもの |
|---|---|---|---|---|
| `Shin-Koiwa_overpass_Katsushika_Tokyo_20200623_104415.jpg` | LERK | CC BY-SA 4.0 | 2020-06-23 | 新小岩陸橋（水色の桁）を地上から見た写真 |
| `Shin-Koiwa_overpass_east-side_Katsushika_Tokyo_Japan_20161126_145809.jpg` | LERK | CC BY-SA 4.0 | 2016-11-26 | 陸橋の東側のスロープ |
| `Shin-Koiwa_overpass_west-side_Katsushika_Tokyo_Japan_20161126_144842.jpg` | LERK | CC BY-SA 4.0 | 2016-11-26 | 陸橋の西側 |
| `Shin-Koiwa_overpass,_Katsushika,_Tokyo,_Japan.jpg` ほか2枚（east-side, west-side） | LERK | CC BY 3.0 | 2007-10-24 | 陸橋（古い） |
| `Series-E217-Y36.jpg` | MaedaAkihiko | CC BY-SA 4.0 | 2021-03-11 | 新小岩〜市川間を走る総武快速線のE217系15両編成 |
| （未取得）`SeriesE235-1000-F01.jpg` | MaedaAkihiko | CC BY-SA 4.0 | 2021-03-04 | 新小岩〜市川間を走るE235系1000番台。Commons のレート制限（HTTP 429）でダウンロードできなかった。https://commons.wikimedia.org/wiki/File:SeriesE235-1000-F01.jpg |

Commons のURLは `https://commons.wikimedia.org/wiki/File:<ファイル名>` の形。例:
- https://commons.wikimedia.org/wiki/File:JR_Sobu-Main-Line_Shin-Koiwa_Station_Platform_3%E3%83%BB4.jpg
- https://commons.wikimedia.org/wiki/File:JR_Sobu-Main-Line_Shin-Koiwa_Station_Platform_1%E3%83%BB2.jpg
- https://commons.wikimedia.org/wiki/File:Shin-Koiwa_Station_Platform.jpg

カテゴリ: https://commons.wikimedia.org/wiki/Category:Platforms_of_Shin-Koiwa_Station 、 https://commons.wikimedia.org/wiki/Category:Shin-Koiwa_Station

**注意**: Commons にあるのは、2024年6月に各停ホーム（1・2番線）へスマートホームドアが付く**前**の写真だけ。現在の1・2番線の姿は、オーナーが撮る写真で確認する必要がある。
ダウンロードしなかったもの: `Shin-Koiwa_Station_Northeast_Square.jpg`（2011年、バス乗り場）、`JRF-ShinKoiwaSou-station.jpg`（貨物の新小岩信号場で、別の施設）、`N'Ex view from Naka River to Shin-Koiwa Station.ogv`（動画）。

#### 2. リンクのみ（ライセンス不明のため、ダウンロードしていない）

- https://trafficnews.jp/post/82313 — 乗りものニュース（2018-12-08）。快速ホームにホームドアが付いた日の記事で、写真が9枚ある。ホームドア、青い光を通す屋根材、柱の鏡、停止位置目標が写っている。
- https://trafficnews.jp/photo/82313 — 上の記事の写真ギャラリー。
- https://trafficnews.jp/post/38970/ — ホームドアの導入方針が決まったときの記事（2015年）。
- https://trafficnews.jp/post/131546 — 2024年度のホームドア整備計画。新小岩1・2番線に「スマートホームドア」を付けると書いてある。
- https://www.j-cast.com/2015/05/21235794.html?p=2 — 青い光による抑止策の記事（2015年）。
- https://gendai.media/articles/-/45643 — 現地ルポ。階段の天井に半透明の青い板があることなどを書いている。
- https://www.jreast.co.jp/chiba/news/pdf/pre1806_shinkoiwahome.pdf — JR東日本千葉支社のプレスリリース（2018-06）。快速ホーム1面2線、15両分にホームドアを付ける。自動取得は403で読めなかった。
- https://www.jreast.co.jp/press/2014/20150323.pdf — JR東日本のプレスリリース（2015-03）。ホームドア設計の方針。
- https://www.city.katsushika.lg.jp/_res/projects/default_project/_page_/001/018/195/300615-1.pdf — 葛飾区の資料。南北自由通路の暫定開通について。
- https://dic.nicovideo.jp/a/%E6%96%B0%E5%B0%8F%E5%B2%A9%E9%A7%85 — ニコニコ大百科。快速ホームが緩くカーブしていること、沿革。写真はない。

#### 3. モデリング用の事実

### 構造・番線（出典: [Wikipedia 新小岩駅](https://ja.wikipedia.org/wiki/%E6%96%B0%E5%B0%8F%E5%B2%A9%E9%A7%85)）

- **島式ホーム2面4線の高架駅**。ただし高架が低いため、1階（コンコース）は地面より約1m低い半地下になっている。
  → **ホームの上に跨線橋はない**。コンコースと南北自由通路は**ホームの下**にあり、ホームからは階段・エスカレーター・エレベーターで**下りる**。
- 番線は南から順に振られている。
  - 1番線: 総武線各駅停車 西行き（錦糸町・秋葉原・新宿方面）
  - 2番線: 総武線各駅停車 東行き（小岩・市川・船橋・千葉方面）
  - 3番線: 総武快速線 東京・横浜方面
  - 4番線: 総武快速線 船橋・千葉・成田空港方面
- 4番線のさらに北側に、貨物線の越中島支線の線路がある。駅のすぐ東には新小岩信号場（貨物）があり、快速線とだけつながっている。
- 3・4番線に11両編成が停まるとき、東京寄りのホーム端には車両がかからない。快速ホームは**15両分**ある（JRのプレスリリースでは「1面2線（15両編成分）」）。
- 快速ホームは緩くカーブしている（ニコニコ大百科）。
- 通過列車のN'EXは、4番線側を高速（約120km/hと言われる）で通過する。

### ホーム長・幅

- 公式の数値は見つからなかった。車両の長さ（約20m/両）からの推定:
  - 快速ホーム: 15両 × 20m ≒ 300m に余裕を足して、**約310m前後**
  - 各停ホーム: 10両 × 20m ≒ 200m に余裕を足して、**約210m前後**
- 幅は写真からの推定で、中央部が8〜10m程度。階段口付近で両側が狭くなる。

### ホームドア

- 3・4番線（快速）: 2018-12-08 使用開始（当初は2018年10月下旬の予定）。総武快速・横須賀線で初のホームドア。開口幅は**2,800mm**（山手線より800mm広い）。腰高の白いパネルに青帯が入る（写真より）。出典: trafficnews.jp/post/82313、Wikipedia
- 1・2番線（各停）: **2024-06-10 使用開始の「スマートホームドア」**（Wikipedia、ニコニコ大百科。JRの2024年度計画に新小岩1・2番線が載っている＝trafficnews.jp/post/131546）。スマートホームドアは、パネルのない開口部とフレーム構造が特徴の簡易型。Commons にはこれが写った写真がない。

### 上屋・色

- 上屋は鉄骨の梁と母屋を露出した構造。柱は灰色〜白の角柱と丸柱で、赤白の非常停止ボタン表示が付いている。
- 屋根の一部が**青い半透明の採光材**になっていて、昼間は青い光が入る。照明にも青い蛍光灯・LEDがある（trafficnews.jp、J-CAST）。
- 柱に鏡が付けてある（trafficnews.jp）。
- ホーム中央に青い座面のベンチ列、詰所、自動販売機、エスカレーターとエレベーターの出入口がある。

### サイン・ラインカラー

- 総武線各駅停車: ラインカラーは**黄色**（JB、駅番号 JB25）。
- 総武快速線: ラインカラーは**青（紺）**（JO、駅番号 JO23）。
- 駅名標はJR東日本の標準型。白地に緑帯、ひらがなの大きな駅名と、左上に駅ナンバリング記号。隣の駅名: JB側は平井・小岩、JO側は錦糸町・市川。
- 番線ごとの吊り下げ式LED発車標は、黒地に左右端の大きな番線数字。黄色地の出口・乗換サインもある。

### 沿革・改修（Wikipedia）

- 1972年: 複々線化に伴い、快速が停まるようになった。
- 1999年2月: 各ホームとコンコースを結ぶエスカレーターを設置。
- 2011-03-05: 北側の連絡通路「スカイデッキたつみ」と東北広場が開業。
- 2017-10-14: 1・2番線にエレベーター。2018-02-24: 3・4番線にエレベーター。
- 2018-06-24: 南北自由通路が開通し、改札が1か所に統合された。
- 2018-12-08: 快速ホームのホームドアを使用開始。
- 2023-10-01: JR新小岩駅南口ビルが開業。
- 2024-06-10: 各停ホームのスマートホームドアを使用開始。

## 7. 次にやること（家の Claude へ）

1. オーナーに、どのホームからどちら向きの景色にするかと、お手本の写真を確認する。
2. tokyo_platform_wasm（高円寺）のちらつき直しが終わっているか確認する（`git log` で TAA・壁の取り合い・スレッドプールの修正）。
3. 高円寺を土台に、このリポジトリへ構成を持ってくる。元作品（norio/tokyo-platform）と高円寺の WASM 版のクレジットを README に書く。
4. 地形（国土地理院 DEM）、OSM、PLATEAU（葛飾区）から、駅と周辺を作る。高架は低く、コンコースはホームの下で地面より約 1m 低い。ホームの上に跨線橋はない。快速ホームは 15 両分で緩くカーブ、各停ホームは 10 両分。
5. ホームドア（快速は白い腰高パネルに青帯で開口 2,800mm、各停はスマートホームドア）、青い採光の屋根、青い照明、青いベンチ、柱の鏡と非常停止表示、JB25（黄）・JO23（青）の駅名標を作る。ロゴは出さない。
6. 電車: 各停は E231 系風（黄色帯、10両）。快速は E235 系 1000 番台風（青とクリーム色の帯、15両/11両）。E217 系風もある。N'EX 風の通過列車（ロゴなし）を入れるかはオーナーに聞く。
7. 開始時に電車がホームに停車中から始めるダイヤにする。画質優先を既定にする。

## 8. 追記: 高円寺（tokyo_platform_wasm）のちらつき修正が完了（2026-12-23）

土台の tokyo_platform_wasm には、次の修正が入っている（すべて push 済み）。止まっているときのフレーム間の差は 2.1〜3.5 から 0.09〜0.21 に下がった。
- `85db6f4` TAA の履歴を画素の中心から取る（3x3 で同じ面か判定）。`tools/shot` に `FRAMES=n`。build/wasm.sh は em++ を使う（新しい emsdk の emcc は C++ の標準ライブラリをリンクしない）。
- `de93518` スレッドプールの競合を、run ごとのバッチで直した。
- `04b1fb1` 立ち止まっている間に履歴を捨てていた: 近傍で履歴を挟むのは、絵が半画素以上動いたときだけにした。0.2 画素未満なら深さが違っても同じ場所の履歴を使う（電車は除く）。画面の最上段で毎フレーム履歴を捨てていた誤差も直した。
- `9967ff4` 止まっている間は履歴の重みを最大 31/32 まで上げる（架線など画素より細いものの跳ね）。
- `eed8a74` ラスタライズの深さの式の桁落ち: 100〜360m の細長い三角形（架線、レール、梁）で深さが狂い、床に点線、梁の下に偽の縞が出ていた。平面の式を倍精度で、各行の最初の画素を基準に立てる。
- `6bf39f8` ヘッドレスでの requestPointerLock の page error を catch。
- 当てはまらなかったもの: 建物の壁の重なり（シーンは元作品の TS が作る）、画角の式（元作品と同じで問題なし）。
- 残り: 歩いている間は TAA で絵がぼける（ちらつきではない）。向かいのホームの線路側の面が約 3.5mm で重なっていて、歩く間だけ明滅する可能性がある。
- これらの修正（特に 04b1fb1、9967ff4、eed8a74）は、飛騨古川や御茶ノ水にもまだ入っていない。

## 9. 進み具合（2026-12-23 夕方、会社の Claude）

### できたこと（コミット `e480062`、`25d6127`）

- 土台: 高円寺（tokyo_platform_wasm）の構成と元作品のクレジットを移し、macOS でビルドできるようにした（em++、clang、Playwright の headless shell）。
- エンジン: レンダラと組み立ては御茶ノ水（ochanomizu_kandagawa_wasm）の一般化版に入れ替えた（高円寺のちらつき修正 04b1fb1・9967ff4・eed8a74 が入った系統。GI プローブ、雲の空、three.js 版、`world/` のデータ駆動）。高円寺の `src/` は駅固有（固定の daylight.bin、歩ける範囲の決め打ち、電車が z 方向に 1 本）だったため。
- データ: `bake/data.mjs` で 国土地理院 DEM（近く 2m ±640m、遠く 8m ±3000m）、航空写真、OSM（Overpass。混んでいるときは別のミラーに切り替える）、PLATEAU 葛飾区（Indigo Lab の z16 タイル、半径 1500m）。`.cache/` に保存。
- 座標: `world/frame.ts`。線路は南西→北東（東から北へ約 39.6°）。u = 千葉方向、v = 線路と直角で北向き。「西向き」は実際には南西向き。
  - 高さ（T.P.）: 地面 −1.2、コンコース −2.2、高架の床 1.75、レール 2.4、ホーム 3.5。
  - 各停ホーム u −124〜98、快速ホーム u −224〜98（OSM のホームの形から）。階段は u −31〜−17。
  - 開始位置 `START`（快速ホーム中ほど、u −95、錦糸町方面）。`?view=` は three.js 版の `viewer/main.ts`（photo / aerial / local）。
- 線路: `world/osm.ts`（総武緩行線・総武本線・越中島支線・新金貨物線の way をつないで 4 線と貨物線）、`world/rail.ts`（低い高架の床・側壁・バラスト・枕木・架線柱）。
- 駅: `world/station.ts`。島式 2 面、ホームドア（快速: 白い腰高パネルに青帯、各停: スマートホームドアのフレーム）、上屋（柱の赤白帯・橙の足元・非常停止表示・鏡、トラス、青い採光部、白と青の照明）、ベンチ、詰所、自販機（ロゴなし）、エレベーター、発車標、駅名標（JB25 平井/小岩、JO23 錦糸町/市川）、階段とエスカレーターとホーム下のコンコース。
- 電車: `world/trains.ts`。各停は黄色帯、快速は紺とクリームの帯（ロゴなし）。開始時に 4 番線（快速 15 両）と 2 番線（各停 10 両）に停車中、40 秒後に 3 番線、62 秒後に 1 番線に到着。周期 240 秒。2 本目の快速は 11 両。
- 太陽: 写真（快速ホーム 3・4 の Commons 写真）に合わせて西南西、高さ 25°（`src/scene.cpp` の setupEra、`bake/gi.mjs`、`viewer/main.ts` の 3 か所）。
- 確認: `node check.mjs`（WebGL/WebGPU なし）で page error 0、8 スレッド、960x540 で 55〜77ms。three.js 版も表示できる。GitHub Pages（main / docs）を有効にした。

### ビルドの手順（まとめ）

```sh
cd bake && npm ci && node data.mjs        # データ（すでに assets/data と docs/data にある。取り直すときだけ）
sh build/web.sh                           # 空・テクスチャ・app.js・three.js 版・WASM
sh build/native.sh                        # build/native/shot ほか
cd bake && SKY=clear node bake.mjs ../.cache/scene.bin && cd ..
build/native/shot .cache/scene.bin docs out.png clear 1280 720        # 開始位置。引数を足すと x y z yaw pitch fov
cd bake && SKY=clear node gi.mjs && SKY=overcast node gi.mjs && cp ../assets/data/gi_*.bin ../docs/data/
cd bake && node check.mjs                 # ブラウザ（WASM）の確認
cd bake && node viewer.mjs shot photo out.png 1280 720   # three.js 版
H=500 node compare.mjs cmp.png ../ref_web/commons/<写真>.jpg out.png   # 写真と並べる
```

### 写真と比べて次に直すこと

1. 上屋: 写真は屋根がもっと低く暗く、トラス・横梁・照明の列が密。採光部は中央の細い青い帯で、その下にも梁がある。いまは中央が明るく開きすぎ。
2. 床: 写真は明るい灰色のアスファルトで、日なたと日陰がはっきり。いまは暗い。
3. 発車標: 写真は柱から吊った横長の黒い箱（番線数字、行先、オレンジの LED）。いまは小さい。黄色の出口サインがない。
4. ホームドアの戸袋: 写真はもう少し低く、上に青い帯、線路側に L 字の取っ手。開口部の扉はもっと薄い。
5. まわりの建物: 北側（右）の商業ビルの看板（一般的な文字だけ）、南側の駅ビル。PLATEAU の高さはあるので、外壁の類型を写真に合わせる。
6. ホームの端の下の空間（スラブと柱）と、1 番線の外側のコンクリートの壁。
7. 各停ホームのスマートホームドアは写真がない。オーナーの写真で確認する。
8. 電車: 快速は E235 系 1000 番台風にもっと寄せる（前面）。N'EX 風の通過列車を入れるかはオーナーに聞く。
