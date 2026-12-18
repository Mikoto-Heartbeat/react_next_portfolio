# AI Engineer Portfolio (Next.js)

## 起動

```bash
npm install
npm run dev      # http://localhost:3000
npm run check    # lint + 型検査 + 本番ビルド
```

Node.js 24系を使います（`.nvmrc` 参照）。

## 構成

| 場所 | 役割 |
| --- | --- |
| `data/portfolio.ts` | 名前・経歴・作品・写真URLなど、書き換える内容はここに集約 |
| `app/` | `layout.tsx`（フォント・メタデータ）、`page.tsx`（セクションの並び）、`globals.css`（色の変数） |
| `components/` | 各セクション。スクロール演出が必要なものだけ `"use client"` |
| `hooks/useScrollFrame.ts` | スクロール通知を1つにまとめ、1フレームに1回だけ各部品へ渡すフック |

## スクロール演出の仕組み

- **Hero**: Vanta.js の WAVES を背景に描画（`three` r134 固定。スクロールに合わせて `scale` と `translate` で動かす）
- **ExpandSection**: 高さ300vhの中で `position: sticky` を使い、`clip-path` の切り抜きを広げる
- **ParallaxImage**: 枠の画面内位置から、写真を枠の中でずらしながら拡大する
- **ParallaxBand**: 全幅の写真と、横へ流れる輪郭文字
- **Reveal**: `IntersectionObserver` で画面に入ったら下からフェードイン
- `prefers-reduced-motion` の設定がある人には、動きを止めて静的に表示

## 写真を変える

`data/portfolio.ts` の `unsplash("photo-...")` のIDを、Unsplashで選んだ写真のIDに差し替えます。
画像ホストは `next.config.ts` で `images.unsplash.com` を許可済みです。

## Lab（2ページ目）: 未来の自分から返信が来る

`/lab` は Gemini API を使った体験ページです。

1. [Google AI StudioでGemini APIキーを作成](https://aistudio.google.com/apikey)します。
2. `.env.local` がまだない場合だけ、リポジトリ直下で作成します。

   ```bash
   cp .env.example .env.local
   ```

3. `.env.local` に次の設定を追加します。既存ファイルがある場合は上書きせず、行を追加してください。

   ```env
   GEMINI_API_KEY=ここに取得したAPIキー
   GEMINI_MODELS=gemini-3.5-flash-lite,gemini-3.7-flash,gemini-4-hydrogen
   ```

   `GEMINI_MODELS` は省略可能です。左から順に試し、無料枠の上限（429）やエラーで失敗したら、次のモデルへ自動で切り替えます。省略した場合は上の3つを使用します。1モデルあたり20秒（`GEMINI_TIMEOUT_MS` で変更可）で応答がなければ、次のモデルに切り替えます。`GEMINI_MODEL` を1つだけ指定した場合は、それを先頭に使います。
4. `.env.local` はGitの追跡対象外です。APIキーをブラウザー側のコードや `NEXT_PUBLIC_` 変数に置かず、GitHubにもコミットしないでください。開発サーバーを起動するか、設定変更後に再起動します。

   ```bash
   npm run dev
   ```

- `app/api/future-self/route.ts`: 会話生成と、過去ログの要約・価値観の抽出を並行して呼ぶAPI
- `components/lab/FutureSelf.tsx`: 入力フォームと履歴。記録はブラウザの localStorage に保存
- `lib/futureSelf.ts`: 記録の件数に応じた人格の段階（はじめまして → あなた自身になった）
- APIキーはサーバー側だけで使い、ブラウザには出ません。公開する場合はGoogle AI Studio側で利用状況と利用制限を確認してください。入力内容はGemini APIに送信されるため、個人情報や機密情報は入力しないでください。
