# Next.js Static Site Template

Next.jsを使用した静的Webサイト制作向けのテンプレートです。

企業のホームページや個人サイトなど、さまざまなWebサイトのベースとして使用できます。

特定のCMSやホスティングサービスに依存せず、用途に合わせて自由に拡張できる構成にしています。

## 特徴

- ヘッダー・フッターの共通化
- 設定データを使用したナビゲーションリンクの生成
- サイト設定の一元管理
- メタデータの共通設定
- 静的サイト生成（Static Export）
- CMS・ホスティングサービスに依存しない構成

## 使用技術

- Next.js（App Router）
- React
- TypeScript
- CSS Modules

## 使用方法

### プロジェクトの作成

`create-next-app` を使用する場合

```bash
npx create-next-app@latest my-website --example https://github.com/aristosptolemy/nextjs-static-site-template
```

`git clone` を使用する場合

```bash
git clone https://github.com/aristosptolemy/nextjs-static-site-template.git my-website
cd my-website
npm install
```

### 開発サーバーの起動

プロジェクトのディレクトリ内で以下のコマンドを実行してください。

```bash
npm run dev
```

ブラウザで `http://localhost:3000` にアクセスすることで、Webサイトを確認できます。

### サイト設定の変更

設定ファイルから、サイト名やURL、説明文、ナビゲーションリンクなどを変更してください。

必要に応じて、各ページやコンポーネント、スタイルを編集してください。

### ビルド

```bash
npm run build
```

`output: 'export'` を設定しているため、ビルド後は `out` ディレクトリに静的ファイルが生成されます。

生成されたファイルを静的ホスティングサービスやWebサーバーに配置することで、Webサイトを公開できます。

## 注意事項

本テンプレートは静的サイト生成を前提としています。

リクエスト時のサーバー処理など、Next.jsのStatic Exportに対応していない機能を使用する場合は、別途設定の変更が必要です。

## 今後の追加予定

- サイトマップの自動生成
- その他、Webサイト制作で共通して使用する機能の追加

## ライセンス

MIT License