# 100 Games

5歳児でも遊べるゲームを100本つくるプロジェクト。ブラウザだけで動くミニゲーム集。
素の HTML / JavaScript（ES Modules）のみ、ビルド不要。

## 構成

```
100games/
├── index.html          # 一覧ページ（games.json から自動生成）
├── games.json          # ゲームの一覧データ
├── games/
│   ├── _template/      # 新しいゲームの雛形
│   └── 001-grass-mowing/
│       ├── index.html
│       ├── main.js
│       ├── icon.svg    # 一覧カードの背景に出すアイコン（64×64）
│       └── README.md   # テーマ・学んだこと・反省
├── shared/             # 共通処理
│   ├── canvas.js       # 高解像度対応の canvas 準備
│   ├── loop.js         # ゲームループ（dt 付き）
│   ├── input.js        # キーボード・ポインター入力
│   ├── storage.js      # ハイスコア保存（localStorage）
│   ├── ui.js           # 読み上げ・一時停止・canvas 用フォント
│   ├── back.js         # ゲーム画面の左上に「もどる」ボタンを出す
│   └── game.css        # 共通スタイル・デザイントークン（ダークモード対応）
└── .github/workflows/deploy.yml  # GitHub Pages へ自動公開
```

## 新しいゲームを作る手順

1. `games/_template` をコピーして `games/002-xxx` のように名前を付ける
   ```sh
   cp -r games/_template games/002-xxx
   ```
2. `index.html` のタイトルと `main.js` を書き換える
3. `games.json` に1件追加する（`no` が一覧での位置になる）
4. `icon.svg`（`viewBox="0 0 64 64"` のアイコン）を置く。一覧のカードの背景に表示される
5. `index.html` の `</body>` の前に `<script src="../../shared/back.js" defer></script>` があることを確認する（テンプレートには入っている）
6. `README.md` に振り返りを書く

## ローカルで動かす

ES Modules と `fetch` を使うため、`index.html` をダブルクリックで開くと動きません。簡易サーバーを使ってください。

```sh
python3 -m http.server 8000
# または
npx serve .
```

ブラウザで http://localhost:8000 を開く。

## 公開（GitHub Pages）

初回だけ GitHub の **Settings → Pages → Build and deployment → Source** を **GitHub Actions** にする。
以降は `main` に push するたびに自動で公開される。

## 進捗

| No. | タイトル | ジャンル | 日付 |
|---|---|---|---|
| 001 | [草刈りゲーム](games/001-grass-mowing/) | アクション | 2026-11-26 |
| 002 | [たこやき](games/002-takoyaki/) | 反射 | 2026-11-26 |
| 003 | [おつかい すごろく](games/003-otsukai-sugoroku/) | テーブル／数ボードゲーム | 2026-11-26 |
| 004 | [おかたづけ](games/004-okatazuke/) | マッチング／分類パズル | 2026-11-26 |
| 005 | [りょうり まねっこ](games/005-ryouri-manekko/) | リズム／音楽 | 2026-11-27 |
| 006 | [しょっき あらい](games/006-shokki-arai/) | パズル（連鎖消し） | 2026-11-27 |
| 007 | [おえかき スタンプ](games/007-oekaki-stamp/) | サンドボックス／創作 | 2026-11-27 |
| 008 | [まどふき](games/008-madofuki/) | おそうじ／なぞり | 2026-11-27 |
| 009 | [さがしもの](games/009-sagashimono/) | 探し絵 | 2026-11-28 |
| 010 | [ドミノ たおし](games/010-domino-taoshi/) | 連鎖／しかけづくり | 2026-11-28 |
| 011 | [ぷちぷち](games/011-puchipuchi/) | 手ざわり／つぶし | 2026-11-28 |
| 012 | [くつした ペアあわせ](games/012-kutsushita-pea/) | 記憶／マッチング | 2026-11-29 |
| 013 | [せんたくもの たたみ](games/013-sentakumono-tatami/) | 手順／生活 | 2026-11-29 |
| 014 | [にわの みずやり](games/014-niwa-mizuyari/) | お世話／観察 | 2026-11-29 |
| 015 | [ゆきだるま づくり](games/015-yukidaruma/) | そだてる／つくる | 2026-11-29 |
| 016 | [おさら つみ](games/016-osara-tsumi/) | バランス | 2026-11-29 |
| 017 | [ポップコーン](games/017-popcorn/) | ふる／ためる | 2026-11-29 |
| 018 | [やさい しゅうかく](games/018-yasai-shukaku/) | ひっぱる／しゅうかく | 2026-11-29 |
| 019 | [つみき タワー](games/019-tsumiki-tower/) | タイミング／つみあげ | 2026-11-29 |
| 020 | [ふうせん](games/020-fuusen/) | がまん／リスクとリターン | 2026-11-29 |
| 021 | [おちば あつめ](games/021-ochiba-atsume/) | よせる／あつめる | 2026-11-29 |
| 022 | [フルーツ ジュース](games/022-fruit-juice/) | きる／てじゅん | 2026-11-29 |
| 023 | [かみひこうき](games/023-kamihikouki/) | なげる／とばす | 2026-11-29 |
| 024 | [ほし つなぎ](games/024-hoshi-tsunagi/) | 点つなぎ／かず | 2026-11-29 |
| 025 | [はなび](games/025-hanabi/) | うちあげ／サンドボックス | 2026-11-29 |
| 026 | [きんぎょすくい](games/026-kingyo-sukui/) | すくう／かげん | 2026-11-29 |
| 027 | [パンに ジャムを ぬる](games/027-jamu-nuru/) | ぬる／なぞる | 2026-11-29 |
| 028 | [ジュースを つぐ](games/028-juice-tsugu/) | つぐ／タイミング | 2026-11-29 |
| 029 | [くつを ならべる](games/029-kutsu-naraberu/) | ならべる／順番 | 2026-11-29 |
| 030 | [ツリーを かざる](games/030-tree-kazaru/) | かざる／創作 | 2026-11-29 |
| 031 | [ごはんを よそる](games/031-gohan-yosoru/) | よそる／量 | 2026-11-29 |
| 032 | [みかんを むく](games/032-mikan-muku/) | むく／手先 | 2026-11-29 |
| 033 | [スープを まぜる](games/033-soup-mazeru/) | まぜる／回転 | 2026-11-29 |
| 034 | [おべんとうを つめる](games/034-obento-tsumeru/) | つめる／空間 | 2026-11-29 |
| 035 | [たねを うえる](games/035-tane-ueru/) | うえる／手順 | 2026-11-29 |
| 036 | [せんたくもの ほす](games/036-sentakumono-hosu/) | ほす／順番 | 2026-11-29 |
| 037 | [こぐま ラン](games/037-koguma-run/) | 横スクロール／ジャンプ | 2026-11-29 |
| 038 | [おみせやさん たしざん](games/038-omise-tashizan/) | 足し算／おかね | 2026-11-29 |
| 039 | [せんすいかん たんけん](games/039-sensuikan/) | 横スクロール／そうじゅう | 2026-11-29 |
| 040 | [りんご たしざん](games/040-ringo-tashizan/) | 足し算／かぞえる | 2026-11-29 |
| 041 | [でんしゃ うんてん](games/041-densha-unten/) | 横スクロール／うんてん | 2026-11-29 |
| 042 | [あわせて 10](games/042-awasete-10/) | 足し算／10のごうせい | 2026-11-29 |
| 043 | [いろ まぜまぜ](games/043-iro-mazemaze/) | いろ／じっけん | 2026-11-29 |
| 044 | [かげ あわせ](games/044-kage-awase/) | かたち／パズル | 2026-11-29 |
| 045 | [めいろ](games/045-meiro/) | めいろ | 2026-11-29 |
| 046 | [ジグソー パズル](games/046-jigsaw/) | パズル／ジグソー | 2026-11-29 |
| 047 | [プレゼントを つつむ](games/047-present-tsutsumu/) | つつむ／手順 | 2026-11-29 |
| 048 | [たまごを わる](games/048-tamago-waru/) | わる／料理 | 2026-11-29 |
| 049 | [ぞうきんを しぼる](games/049-zoukin-shiboru/) | しぼる／掃除 | 2026-11-29 |
| 050 | [ねこを なでる](games/050-neko-naderu/) | なでる／動物 | 2026-11-29 |
| 051 | [アイロンを かける](games/051-iron-kakeru/) | かける／家事 | 2026-11-29 |
| 052 | [おりがみを おる](games/052-origami-oru/) | おる／創作 | 2026-11-29 |
| 053 | [おきがえ](games/053-okigae/) | きがえる／身支度 | 2026-11-29 |
| 054 | [のりまきを まく](games/054-norimaki-maku/) | まく／料理 | 2026-11-29 |
| 055 | [ふとんを たたく](games/055-futon-tataku/) | たたく／家事 | 2026-11-29 |
| 056 | [さかな つり](games/056-sakana-tsuri/) | つる／タイミング | 2026-11-29 |
| 057 | [とけい あわせ](games/057-tokei-awase/) | とけい／じかん | 2026-11-29 |
| 058 | [まるばつ](games/058-marubatsu/) | たいせん／かんがえる | 2026-11-29 |
| 059 | [ミニゴルフ](games/059-mini-golf/) | スポーツ／ゴルフ | 2026-11-29 |
| 060 | [ことば つくり](games/060-kotoba-tsukuri/) | ことば／もじならべ | 2026-11-29 |
| 061 | [ブロック くずし](games/061-block-kuzushi/) | アーケード／ブロックくずし | 2026-11-29 |
| 062 | [てんびん くらべ](games/062-tenbin-kurabe/) | おもさくらべ／てんびん | 2026-11-29 |
| 063 | [ロボット プログラム](games/063-robot-program/) | プログラミング／じゅんばん | 2026-11-29 |
| 064 | [まとあて](games/064-matoate/) | ねらう／まとあて | 2026-11-29 |
