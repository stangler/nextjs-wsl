# Next.js 学習リポジトリ（WSL環境）

Next.js 学び直し用のリポジトリです。WSL 上の環境構築手順と、学習ダッシュボードで進めた内容のメモをここに残します。あとから見直して復習するための記録です。

- 学習の進め方：ダッシュボードのモジュール順に、1日1時間ペースを目安
- 進捗サマリ：**2 / 14 モジュール完了**（フェーズ1 進行中）

---

## 学習メモ

モジュールごとに「やったこと」「Laravel・Rails との違い」「つまずいた点」を残します。新しいモジュールが終わるたびに、上に追記していきます。

### 2. ルーティングとコントローラ相当 — 2026-12-03 ✅ 完了

**やったこと**

- `app/articles/page.tsx` を作成し、記事一覧ページ（`GET /articles`）を実装
- `app/articles/new/page.tsx` 作成し、記事作成フォームページ（`GET /articles/new`）を実装
- `app/articles/[id]/page.tsx` を作成し、記事詳細ページ（`GET /articles/:id`）を実装
- `app/articles/[id]/edit/page.tsx` を作成し、記事編集フォームページ（`GET /articles/:id/edit`）を実装
- `app/api/articles/route.ts` を作成し、記事保存API（`POST /api/articles`）を実装
- `app/api/articles/[id]/route.ts` を作成し、記事更新API（`PUT /api/articles/:id`）と記事削除API（`DELETE /api/articles/:id`）を実装
- `curl` で各APIエンドポイントの動作を確認

**Laravel・Rails との違いメモ**

- Next.js（App Router）ではルートをファイル配置で定義する。`page.tsx` が画面、`route.ts` がAPIエンドポイント
- 動的パラメータは `[id]` ディレクトリ名で表現する
- Laravel/Rails の1つのコントローラに7つのアクションをまとめる方式とは異なり、Next.jsではアクションごとに別ファイルになる
- データ保存系（POST/PUT/DELETE）は `route.ts` でAPIとして実装し、画面側（`page.tsx`）から呼び出す形になる

**つまずいた点・注意点**

- Next.js 16では `cacheComponents` がデフォルトで有効になり、`dynamic = 'force-dynamic'` と互換性がない
- 動的ルートでは `generateStaticParams` を定義してプリレンダリング用のパラメータを指定する必要がある
- APIルートでは `NextRequest` と `NextResponse` を使う
- `params` は Promise なので `await` してから使う

#### 生成された7ルート

| HTTPメソッド | URL | ファイル | 役割 |
|---|---|---|---|
| GET | `/articles` | `app/articles/page.tsx` | 記事一覧 |
| GET | `/articles/new` | `app/articles/new/page.tsx` | 記事作成フォーム |
| POST | `/api/articles` | `app/api/articles/route.ts` | 記事保存 |
| GET | `/articles/:id` | `app/articles/[id]/page.tsx` | 記事詳細 |
| GET | `/articles/:id/edit` | `app/articles/[id]/edit/page.tsx` | 記事編集フォーム |
| PUT/PATCH | `/api/articles/:id` | `app/api/articles/[id]/route.ts` | 記事更新 |
| DELETE | `/api/articles/:id` | `app/api/articles/[id]/route.ts` | 記事削除 |

#### 手を動かす課題：記事CRUDの7ルートをファイル配置で定義し、curlで確認する

**1. ページ（画面）を作成**

```bash
# 記事一覧
mkdir -p app/articles

# 記事作成フォーム
mkdir -p app/articles/new

# 記事詳細（動的ルート）
mkdir -p 'app/articles/[id]'

# 記事編集フォーム（動的ルートのネスト）
mkdir -p 'app/articles/[id]/edit'
```

**2. APIエンドポイントを作成**

```bash
# POST /api/articles
mkdir -p app/api/articles

# PUT/PATCH/DELETE /api/articles/:id
mkdir -p 'app/api/articles/[id]'
```

**3. 動作確認（curl）**

```bash
# POST
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{"title":"テスト記事","content":"本文です"}'

# PUT
curl -X PUT http://localhost:3000/api/articles/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"更新された記事"}'

# DELETE
curl -X DELETE http://localhost:3000/api/articles/1
```

---

### 1. 環境構築と全体像 — 2026-12-03 ✅ 完了

**やったこと**

- WSL2（Ubuntu）上で、導入済みの mise を使って Node.js 26.14.0（LTS）を使用
- `npx create-next-app@latest nextjs-wsl` で Next.js プロジェクトを作成
- `npm run dev` で開発サーバーを起動し、ウェルカムページの表示を確認

**Laravel・Rails との違いメモ**

- Next.js はフルスタックフレームワークだが、ORM やマイグレーションは組み込まれていない。Prisma などを別途導入する必要がある
- `npm run dev` が Laravel の `php artisan serve` / Rails の `rails server` に相当する
- `npm run build` と `npm start` が本番ビルド・起動に相当する（Laravel/Rails はインタプリタ型でビルド不要）

**フレームワーク比較**

| 作業内容 | Ruby on Rails | Laravel | Next.js |
| --- | --- | --- | --- |
| プロジェクトの新規作成 | `rails new <app_name>` | `composer create-project laravel/laravel <app_name>` | `npx create-next-app@latest <app_name>` |
| コントローラーの生成 | `rails generate controller <Name>` | `php artisan make:controller <Name>` | なし（API Route は手書き） |
| ルートの定義 | `config/routes.rb` に記述 | `routes/web.php` などに記述 | ファイル配置で自動（`app/page.tsx` など） |
| モデルの生成 | `rails generate model <Name>` | `php artisan make:model <Name>` | なし（Prismaなど別途ORMを使う場合あり） |
| マイグレーションの生成 | `rails generate migration <Name>` | `php artisan make:migration <Name>` | なし（Prismaなど別途ORMを使う場合あり） |
| インタラクティブコンソール | `rails console` | `php artisan tinker` | なし（Node.js の `node` コマンドで代替） |
| 開発サーバー起動 | `rails server` | `php artisan serve` | `npm run dev` |
| 本番ビルド | なし（インタプリタ型） | なし（インタプリタ型） | `npm run build` |
| 本番サーバー起動 | `rails server`（productionモード） | `php artisan serve` | `npm start` |

**つまずいた点・注意点**

- `create-next-app` 実行時に推奨設定（recommended defaults）を選ぶと、TypeScript + ESLint + Tailwind CSS + App Router が一括で有効になる

#### 手を動かす課題：node REPL で簡単な操作を行う

**1. Node.js REPL を起動**

```bash
node
```

**2. 簡単な変数操作と出力**

```javascript
const user = {
  name: 'Test User',
  email: 'test@example.com'
};
console.log(user);
```

**3. 配列操作**

```javascript
const users = [
  { name: 'Test User', email: 'test@example.com' },
  { name: 'Admin User', email: 'admin@example.com' }
];
users.map(u => u.email);
```

**4. REPL を終了**

```bash
.exit
```

---

## セットアップ手順（モジュール1の詳細記録）

### 1. 前提条件

- WSL2 がインストール済みであること
- Ubuntu（この手順では 22.04 Jammy を想定）がセットアップ済みであること
- mise で Node.js が管理されていること

### 2. Node.js の確認

```bash
mise list
```

`node` が表示され、バージョンが `26.14.0` など LTS 系であることを確認する。

### 3. Next.js プロジェクトの作成

```bash
cd ~/projects
npx create-next-app@latest nextjs-wsl
```

推奨設定（recommended defaults）を選ぶと、以下が自動で設定される：

- TypeScript
- ESLint
- Tailwind CSS
- App Router

### 4. 開発サーバーの起動

```bash
cd nextjs-wsl
npm run dev
```

ブラウザで `http://localhost:3000` にアクセスすると、Next.js のウェルカムページが表示されます。

---

## ライセンス

この README は自由にご利用ください。
