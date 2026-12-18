# Mikoto Nakamura — Portfolio

深いターコイズ × ホワイトを基調にした、**6ページ構成のポートフォリオサイト**です。
「挑戦する / 過集中 / 管理が苦手 → 自作で乗り越える / 好奇心」という人柄が、ページを開いた瞬間から伝わることを目指しています。

- グリッチ演出のローディング、液体のように動くナビ、モザイク状のページ遷移
- Vanta.js（three.js）の波が流れるヒーローと、スクロールに連動する写真演出
- 作品のケーススタディを開くと、Gemini を使った対話デモ「1年後の自分」を試せる

> 想定している読み手：学校の講評者・企業の採用担当

---

## 目次

1. [技術スタック](#技術スタック)
2. [セットアップ](#セットアップ)
3. [npm スクリプト](#npm-スクリプト)
4. [ディレクトリ構成](#ディレクトリ構成)
5. [ページ構成（ルーティング）](#ページ構成ルーティング)
6. [全ページ共通の UI](#全ページ共通の-ui)
7. [Home ページの演出](#home-ページの演出)
8. [下層ページ](#下層ページ)
9. [デモ機能「1年後の自分」（Future Self）](#デモ機能1年後の自分future-self)
10. [API：`/api/future-self`](#apiapifuture-self)
11. [内容を書き換える方法](#内容を書き換える方法)
12. [環境変数](#環境変数)
13. [Gemini の接続確認スクリプト](#gemini-の接続確認スクリプト)
14. [アクセシビリティ](#アクセシビリティ)
15. [プライバシーとセキュリティ](#プライバシーとセキュリティ)
16. [デプロイ](#デプロイ)
17. [設計資料](#設計資料)

---

## 技術スタック

| 分類 | 使っているもの |
| --- | --- |
| フレームワーク | Next.js 16（App Router） |
| UI | React 19（**React Compiler 有効**：`useCallback` / `useMemo` は基本的に書かない） |
| 言語 | TypeScript 5.9 |
| スタイル | CSS Modules（`*.module.css`）＋ `app/globals.css` |
| フォント | `next/font/google` の **Sora**（英字・`--font-sora`）と **Noto Sans JP**（和文・`--font-noto`） |
| アニメーション | GSAP（ナビ・遷移・ケーススタディ）、自作の `useScrollFrame` / `useSpring` |
| 3D 背景 | three.js **0.134.0（固定）** ＋ Vanta.js（WAVES） |
| アイコン | lucide-react |
| AI | `@google/genai`（Gemini Interactions API） |
| 計測 | `@vercel/speed-insights` |
| 実行環境 | **Node.js 24**（`.nvmrc` と `package.json` の `engines` で `>=24 <25` を指定） |

> three.js は Vanta.js が対応している 0.134.0 に固定しています。`@types/three` も同じバージョンにそろえているので、上げるときは両方いっしょに、Vanta が動くか確かめてからにしてください。

---

## セットアップ

```bash
# 1. Node 24 を使う（nvm を使っている場合）
nvm use

# 2. 依存パッケージを入れる
npm install

# 3. 環境変数ファイルを作る（Gemini のデモを動かすときだけ必要）
cp .env.example .env.local
#   → .env.local の GEMINI_API_KEY に自分のキーを入れる

# 4. 開発サーバーを起動
npm run dev
```

http://localhost:3000 を開くと表示されます。
`GEMINI_API_KEY` がなくてもサイトは表示されます。その場合、「1年後の自分」デモだけが「GEMINI_API_KEY が設定されていません」というエラー（503）を返します。

---

## npm スクリプト

| コマンド | 内容 |
| --- | --- |
| `npm run dev` | 開発サーバーを起動 |
| `npm run build` | 本番用にビルド |
| `npm run start` | ビルドしたものを起動 |
| `npm run lint` | ESLint（`eslint .`） |
| `npm run typecheck` | 型チェック（`tsc --noEmit`） |
| `npm run check` | lint → typecheck → build をまとめて実行（提出・デプロイ前の確認用） |

---

## ディレクトリ構成

```
react-next-portfolio/
├── app/
│   ├── layout.tsx            # 全ページ共通の枠（フォント・ローダー・ナビ・遷移・フッター）
│   ├── page.tsx              # Home
│   ├── globals.css           # 色の変数・共通スタイル
│   ├── traits/page.tsx       # Traits
│   ├── works/page.tsx        # Selected Works
│   ├── skills/page.tsx       # Skills
│   ├── activities/page.tsx   # Activities
│   ├── contact/page.tsx      # Contact
│   └── api/future-self/route.ts   # Gemini を呼ぶ API（サーバー側）
├── components/
│   ├── GlitchLoader.tsx      # 初回だけ出るグリッチ・ローディング
│   ├── ScrollProgress.tsx    # 画面上部のスクロール進捗バー
│   ├── Footer.tsx
│   ├── Hero.tsx              # Vanta WAVES のヒーロー
│   ├── ExpandSection.tsx     # スクロールで写真が全面に広がる演出
│   ├── About.tsx
│   ├── ParallaxBand.tsx      # 地球の写真＋流れる文字＋信条の引用
│   ├── ParallaxImage.tsx     # 汎用パララックス画像
│   ├── Reveal.tsx            # 画面に入ったらフェードインさせるラッパー
│   ├── Traits.tsx / Works.tsx / Skills.tsx / Activities.tsx / Contact.tsx
│   ├── nav/
│   │   ├── LiquidNav.tsx     # 液体のように動くナビ
│   │   └── useSpring.ts      # ナビの「ブロブ」を動かすばね計算
│   ├── transition/
│   │   ├── TransitionProvider.tsx  # ページ遷移の状態管理
│   │   ├── TransitionLink.tsx      # 遷移演出つきの Link
│   │   └── MosaicTransition.tsx    # モザイクで画面を覆う演出
│   ├── works/CaseStudyPanel.tsx    # 作品の詳細パネル（ダイアログ）
│   └── lab/FutureSelf.tsx          # 「1年後の自分」デモ本体
├── data/portfolio.ts         # ★サイトの文章・作品・画像はほぼすべてここ
├── lib/
│   ├── useScrollFrame.ts     # スクロール監視の共通フック
│   ├── futureSelf.ts         # デモの型・定数・成長段階
│   └── animals.ts            # 誕生日から決まる動物タイプ（遊び）
├── public/images/            # 作品のスクリーンショット
├── scripts/check-gemini.mjs  # Gemini の接続確認スクリプト
├── types/vanta.d.ts          # Vanta WAVES の型定義
├── docs/superpowers/         # 設計書・実装計画
├── next.config.ts
├── .env.example
└── .nvmrc
```

---

## ページ構成（ルーティング）

| パス | ページ | 主な内容 | 使っているコンポーネント |
| --- | --- | --- | --- |
| `/` | Home | ヒーロー、自己紹介、信条、各ページへの入口 | `Hero` `ExpandSection` `About` `ParallaxBand` |
| `/traits` | Traits | 4つの人柄と、その根拠になる作品 | `Traits` |
| `/works` | Selected Works | 作品6件とケーススタディ | `Works` `CaseStudyPanel` |
| `/skills` | Skills | 得意分野3つとキーワードの帯 | `Skills` |
| `/activities` | Activities | 企業プロジェクト・授業・学校行事の年表 | `Activities` |
| `/contact` | Contact | メールと SNS | `Contact` |
| `/api/future-self` | API | デモ用の Gemini 呼び出し（POST） | `route.ts` |

- 各ページの `<title>` は `layout.tsx` のテンプレート `%s | Mikoto Nakamura` で作られます（Home は `Mikoto Nakamura — Portfolio`）。
- ナビの並び順と表示名は `data/portfolio.ts` の `navItems` で決まります。

---

## 全ページ共通の UI

`app/layout.tsx` で、すべてのページに次の順で組み込んでいます。

```
GlitchLoader → ScrollProgress → TransitionProvider（MosaicTransition / LiquidNav / main / Footer）→ SpeedInsights
```

### GlitchLoader（ローディング）
- 「MIKOTO NAKAMURA」の文字が横にずれるグリッチ演出と、0→100% のカウンター（約2秒）。
- **ページ読み込みから3秒で必ず消えます**（読み込みが遅くても待たせない）。
- **1回のセッションで最初の1回だけ**出ます。`sessionStorage` の `mn-loader-seen` で記録します。
- 2回目以降にちらつかないよう、`<head>` のインラインスクリプトが描画前に `data-loader="off"` を付けて隠します（そのため `<html>` に `suppressHydrationWarning` を付けています）。

### LiquidNav（ナビゲーション）
- **PC**：画面上端に直径 72px の丸いボタンがあり、押すと `clip-path` で液体が広がるようにパネルが開きます（GSAP でゼリーのように弾む動き）。
- **モバイル（768px 以下）**：画面下部のナビになります。
- 項目の背景には「ブロブ」が1つあり、**ホバー → タップ → フォーカス → 現在のページ**の優先順で追いかけます。`useSpring`（stiffness 0.05 / damping 0.78）で動き、速さに応じて伸び縮みします。ホバーを外すと 450ms 待ってから現在のページに戻ります。
- 現在のページには薄いミント色（`#D7FFF3`）の背景と `aria-current="page"` が付きます。
- 大きさが変わったときは `ResizeObserver` で位置を計算し直します。GitHub へのリンクもここにあります。

### ページ遷移（MosaicTransition / TransitionLink / TransitionProvider）
- サイト内リンクは `TransitionLink`（`next/link` のラッパー）を使います。押すと**画面がモザイクのマスで覆われ**、ページが切り替わってからマスが抜けていきます。
- マスの数は PC が 12×8、スマホが 6×10。約6分の1のマスに `0x1a2b` のような16進数の文字が出ます。
- 状態は `idle → covering → revealing` の3段階で、`TransitionProvider` が管理します。
- 演出しない場合：同じページ内（ハッシュだけ違うリンクを含む）、Ctrl/⌘ などを押しながらのクリック、外部リンク。
- 安全策：覆ったまま 1.5秒たってもページが変わらないとき、抜けるアニメが 0.7秒で終わらないときは、自動で元の状態に戻します。

### ScrollProgress / Footer
- `ScrollProgress`：画面上部に、どこまで読んだかを横に伸びるバーで表示。
- `Footer`：© 年と名前、写真のクレジット（Unsplash）。

---

## Home ページの演出

上から順に次のセクションが並びます。

1. **Hero**
   - Vanta.js の WAVES（色 `0x0a6f77`）を three.js といっしょに**必要になったときだけ読み込み**（動的 import）。
   - 標準の波は角ばって見えるため、`smoothWaves` でポリゴンの向きをそろえてなめらかな陰影にし、高さを正弦波で上書きしています。
   - スクロールすると波は拡大しながら下へ流れ、見出し「Curious enough to build it.」は上へ動きながら消えます。
   - ボタンは **View Works**（`/works`）と **Get in touch**（`/contact`）。下に SCROLL の案内。
   - WebGL が使えないなどで失敗した場合は CSS のグラデーションを表示します。
2. **ExpandSection（Mindset）**
   - 画面に固定（sticky）された写真が、スクロールの前半 62% で小さな枠から画面いっぱいに広がります（同時に 1.55 倍 → 1 倍に縮小）。
   - 見出し「Mindset」は消えていき、途中（58% 以降）から文章が現れます。
3. **About**
   - パララックスの人物写真、見出し「弱点も、つくる理由になる。」、自己紹介文、数字（企業PJ・自作アプリ・学校行事）。
4. **ParallaxBand**
   - 地球の写真を背景に、縁取りだけの大きな文字が横に流れ、信条（MY PRINCIPLE）の引用を表示します。
5. **Explore**
   - Home 以外の5ページへの入口。番号・ページ名・日本語の説明・矢印アイコンを並べ、順番に少しずつ遅れて表示します。

### スクロール演出のしくみ
- `lib/useScrollFrame.ts` が**スクロールの監視を1か所にまとめ**、`requestAnimationFrame` で各コンポーネントに `{ y, vh }`（スクロール量・画面の高さ）を配ります。演出が増えてもリスナーは1つだけなので重くなりにくい作りです。
- 同じファイルに、`prefersReducedMotion`・`clamp`・`easeInOutCubic` などの共通関数もあります。
- `ParallaxImage` は画面の外（上下 200px より外）にあるときは計算を省きます。`amount`（動く量、既定 10）や `extent`（画像の大きさ %、既定 130）で調整できます。
- `Reveal` は画面に 15% 入ったら `data-in` を付けてフェードインさせます。`delay`（0〜3、1段階 0.12秒）で順番に出せます。

---

## 下層ページ

### Traits（What drives me）
4つの人柄をカードで紹介します：**挑戦（challenge）/ 過集中（focus）/ 管理が苦手→自作で乗り越える（manage）/ 好奇心（curiosity）**。
各カードの「根拠となる作品」から `/works#作品id` へ飛べます。

### Selected Works（Projects）
- 作品6件を、写真と文章が左右交互になるレイアウトで並べます。
- 作品ごとの特徴タグ（`# 挑戦` など）から `/traits` へ戻れます。**Traits と Works は互いにリンクし合う**作りです。
- `/works#id` で来た場合は、その作品までスクロールして 1.6秒ハイライトします（ページ内でハッシュが変わったときも同じ）。
- **Case study** ボタンを押すと `CaseStudyPanel` が開きます。
  - 押したカードの位置から広がるアニメーション（GSAP）で開き、閉じるときはカードの位置へ縮みます。
  - 内容は「課題（challenge）/ やったこと（approach）/ 結果（result）」の3つ。
  - Esc キーで閉じる、Tab キーのフォーカスはパネルの中だけを回る、閉じたら押したボタンにフォーカスを戻す。
  - `demo: "future-self"` が付いた作品（Web基礎ポートフォリオ）では、パネルの中に**「1年後の自分」デモ**が表示されます。

| id | 作品 | 画像 |
| --- | --- | --- |
| `microsoft` | 薬の読み上げアシスト | `/images/Eyesapo.png` |
| `nke` | 育児 × 人工筋肉 | `/images/nke.png` |
| `dia` | Quick Diaries | `/images/Dia-CharacterSeat.png` |
| `review-quest` | 復習クエスト | `/images/hukusyu-kuesuto.png` |
| `lost-archive` | ビューティフルアーカイブ | `/images/Beautiful-Archive.png` |
| `web-portfolio` | Web基礎ポートフォリオ（デモつき） | `/images/portfolio.png` |

### Skills（Toolbox）
キーワード8語が横に流れ続ける帯（同じ列を2つ並べて -50% ずつ動かし、つなぎ目なくループ）と、得意分野3つ（AI × Product / Web Frontend / Prototype First）のカード。

### Activities（Beyond Code）
企業プロジェクト2件、授業、体育祭の実行委員、学園祭での授業講師の5件を年表で表示します。

### Contact
「Let's build something together.」の見出しと、メール（`mailto:`）・SNS へのリンク。

---

## デモ機能「1年後の自分」（Future Self）

`components/lab/FutureSelf.tsx` にある、**今の自分の言葉に「1年後の自分」が返事をくれる**対話デモです。話すほど相手が「あなたらしく」なっていきます。

### 使い方
1. （任意）名前と誕生月日を入れると、**動物タイプ**が決まります。
2. 今考えていることを入力（800文字まで。例文ボタン3つからも選べます）。
3. 「1年後の自分に送る」を押すと、Gemini が返事を作ります（送信中は「1年後から届いています…」）。

### 画面の構成
- **履歴**：最大50件を新しい順に表示（`aria-live` で読み上げ対応）。
- **Persona**：会話の回数で4段階に育ちます（`lib/futureSelf.ts` の `stageOf`）。

  | 会話数 | 段階 |
  | --- | --- |
  | 0 | はじめまして |
  | 1〜2 | 輪郭が見えてきた |
  | 3〜6 | 対話できる |
  | 7〜 | あなた自身になった |

- **Values**：会話から読み取った大切にしていること（最大5個）。
- **Memory**：これまでの会話の要約（400字以内）。
- **全消去**ボタン（確認つき）と、プライバシーの注意書き。

### データの保存
- すべて**ブラウザの `localStorage`**（キー `future-self:v1`）に保存します。サーバーには残しません。
- 同じページ内の別コンポーネントにも変更を伝えるため、独自イベント `future-self:change` を出し、`useSyncExternalStore` で読み取ります。
- `localStorage` が使えない環境（プライベートブラウズなど）では、メモリ上で代わりに動きます（リロードで消えます）。
- 誕生日は「月-日」だけを保存し、**年は保存しません**。

### 動物タイプ（`lib/animals.ts`）
- 12種類：フクロウ・カワウソ・ハリネズミ・キツネ・クジラ・ペンギン・ハチドリ・カメ・リス・イルカ・ワシ・ヤギ。
- 誕生月日から `((月-1)*31 + (日-1)) % 12` で決まる**遊びの診断で、科学的な根拠はありません**。
- 返事の口調に少し影響しますが、段階が上がるほど動物の性格より「会話から分かったあなた」が優先されます。

---

## API：`/api/future-self`

`app/api/future-self/route.ts`（Node.js ランタイム）。**API キーはサーバー側だけで使い、ブラウザには出しません。**

### リクエスト（POST, JSON）

| フィールド | 内容 |
| --- | --- |
| `message` | 今回の入力（1〜800文字） |
| `memory` | これまでの要約・Values・会話数 |
| `recent` | 直近の会話（最大4件） |
| `profile` | `name` と `animalId` だけ（**誕生日は送らない**） |

### レスポンス
Gemini に JSON 形式（`{ reply, summary, values }`）で返させ、サーバーで整えてから返します。
- `reply`：1年後の自分からの返事（2〜4文。口調は段階で変わる）
- `memory`：更新された要約（最大1200文字に切り詰め）・Values（最大6個・各30文字まで）・会話数（+1）

### 処理の流れと安全策
- **レート制限**：IP ごとに 1分6回まで（サーバーのメモリ上で数える）。
- **モデルのフォールバック**：先頭のモデルが使えなければ次を試します。既定の順番は `gemini-3.5-flash-lite` → `gemini-3.7-flash` → `gemini-4-hydrogen`。
- **タイムアウト**：既定 20秒（`GEMINI_TIMEOUT_MS`）。自動の再試行はしません。
- 1回の呼び出しで返事と記憶の更新をまとめて行います（`thinking_level: "low"`、最大出力 3000 トークン、`store: false` で Google 側に会話を保存させない）。
- **プロンプトインジェクション対策**：ユーザーの入力や記憶は「データ」として渡し、指示としては扱わないようプロンプトで明示しています。

### エラー

| ステータス | 起きる条件 |
| --- | --- |
| 400 | JSON が壊れている / メッセージが空・800文字超 |
| 429 | レート制限に達した / すべてのモデルが利用上限 |
| 502 | Gemini の呼び出しに失敗（`GEMINI_DEBUG=1` で詳しい理由を返す） |
| 503 | `GEMINI_API_KEY` が設定されていない |

---

## 内容を書き換える方法

**文章・作品・画像を変えるときは、基本的に `data/portfolio.ts` だけを編集します。**

| 変えたいもの | `data/portfolio.ts` の項目 |
| --- | --- |
| 名前・肩書き・リード文・メール・SNS | `profile` |
| ナビの項目 | `navItems` |
| 自己紹介文 / 数字 | `aboutParagraphs` / `stats` |
| 作品（ケーススタディ・タグ・画像） | `projects` |
| 人柄と根拠の作品 | `traits` |
| 信条の引用 | `quote` |
| 流れるキーワード / 得意分野 | `skillWords` / `skills` |
| 活動の年表 | `activities` |
| 背景写真（Unsplash） | `photos` |

### 作品を追加するとき
1. スクリーンショットを `public/images/` に置く。
2. `projects` に `id`・`num`・`title`・`jp`・`description`・`tags`・`traits`・`photo`・`caseStudy` を追加する。
3. 人柄の根拠にしたいときは、`traits` の該当項目の作品 id にも追加する（Traits ↔ Works のリンクが自動でつながります）。

> 画像のパスは**大文字・小文字まで正確に**書いてください。Mac では動いても、本番（Linux）では見つからないことがあります。

### 背景写真を変えるとき
`photos` は Unsplash の写真 ID を `unsplash(id)` に渡して URL（幅 2400・品質 80）を作っています。
写真ページの URL `https://unsplash.com/photos/xxxx-<ID>` の末尾の ID を入れ替えるだけで変わります。
Unsplash 以外のサイトの画像を使う場合は、`next.config.ts` の `images.remotePatterns` にそのドメインを追加してください。

### 色を変えるとき
色は `app/globals.css` の CSS 変数にまとめています。Hero の波の色だけは `components/Hero.tsx` の Vanta の設定（`color: 0x0a6f77`）で指定しています。

---

## 環境変数

`.env.example` をコピーして `.env.local` を作ります（`.env*` は Git に含めません。`.env.example` だけ例外）。

| 変数 | 必須 | 内容 |
| --- | --- | --- |
| `GEMINI_API_KEY` | デモを使うなら必須 | Gemini の API キー（[Google AI Studio](https://aistudio.google.com/) で発行） |
| `GEMINI_MODELS` | 任意 | 試すモデルの順番（カンマ区切り）。未設定なら既定の3モデル |
| `GEMINI_MODEL` | 任意 | 指定すると `GEMINI_MODELS` より先に試す |
| `GEMINI_TIMEOUT_MS` | 任意 | 1回の呼び出しのタイムアウト（既定 20000） |
| `GEMINI_DEBUG` | 任意 | `1` にすると 502 エラーの詳細をレスポンスに含める（開発時のみ） |
| `NEXT_PUBLIC_SITE_URL` | 任意 | サイトの URL（例：`http://localhost:3000`） |
| `MICROCMS_SERVICE_DOMAIN` / `MICROCMS_API_KEY` | 今は不要 | 授業（第8回）の microCMS 連携の準備用。現時点のコードでは使っていません |

---

## Gemini の接続確認スクリプト

API キーが正しいか、どのモデルが使えるかを確認できます。

```bash
node --env-file=.env.local scripts/check-gemini.mjs
```

- キーの形式をチェックします（**キーそのものは表示しません**）。
- 使えるモデルの一覧を取得し、モデルごとの応答時間を測ります。
- 環境変数 `CHECK_LEVELS`（カンマ区切り、既定 `low`）で、試す thinking のレベルを変えられます。

---

## アクセシビリティ

- **動きを減らす設定（`prefers-reduced-motion`）**に対応：Hero の波は止まり、ExpandSection は最初から全面表示、パララックスやばねの動きも抑えます。
- ナビは `aria-current`・`aria-expanded` を使い、キーボードでも操作できます。
- ケーススタディは `aria-haspopup="dialog"` のボタンから開き、フォーカスをパネル内に閉じ込め、Esc で閉じ、閉じたら元のボタンにフォーカスを戻します。
- デモの履歴は `aria-live` で、新しい返事を読み上げます。
- 画像の読み込みに失敗したときは、その画像を非表示にしてレイアウトが崩れないようにしています。

---

## プライバシーとセキュリティ

- Gemini の API キーは**サーバー側（Route Handler）だけ**で使います。
- デモの会話・記憶は利用者のブラウザにだけ保存されます。Gemini に送るのは「入力・要約・Values・直近4件・名前・動物タイプ」で、誕生日は送りません。`store: false` で Google 側にも保存させません。
- 画面上でも「個人情報は入れないでください」と案内しています。
- 1分6回のレート制限、入力の長さの制限、返ってきた JSON の検証と切り詰めで、悪用や想定外のデータを防ぎます。

---

## デプロイ

Vercel を想定しています。

1. GitHub のリポジトリを Vercel に読み込む（Node.js は 24 を選ぶ）。
2. 「Environment Variables」に `GEMINI_API_KEY`（必要なら `GEMINI_MODELS` など）を設定する。
3. デプロイ前に手元で `npm run check` が通ることを確認する。

表示速度は `@vercel/speed-insights` で計測しています（Vercel のダッシュボードで確認）。

> レート制限はサーバーのメモリで数えているため、サーバーレス環境ではインスタンスごとに別々に数えられます。厳密な制限が必要になったら、外部ストア（Redis など）に移してください。

---

## 設計資料

`docs/superpowers/` に、今の6ページ構成にしたときの資料があります。

- `specs/2026-12-05-portfolio-restructure-design.md`：設計書（目的・ゴール・ページ構成・演出の方針）
- `plans/2026-12-05-portfolio-restructure.md`：実装計画
