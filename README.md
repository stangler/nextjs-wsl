# Next.js 学習リポジトリ（WSL環境）

Next.js 学び直し用のリポジトリです。WSL 上の環境構築手順と、学習ダッシュボードで進めた内容のメモをここに残します。あとから見直して復習するための記録です。

- 学習の進め方：ダッシュボードのモジュール順に、1日1時間ペースを目安
- 進捗サマリ：**3 / 14 モジュール完了**（フェーズ1 進行中）

---

## 学習メモ

モジュールごとに「やったこと」「Laravel・Rails との違い」「つまずいた点」を残します。新しいモジュールが終わるたびに、下に追記していきます。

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
  email: 'test@example.com',
  password: 'password'
};
console.log(user);
```

**3. 配列操作**

```javascript
const users = [
  { name: 'Test User', email: 'test@example.com', password: 'password' },
  { name: 'Admin User', email: 'admin@example.com', password: 'password' }
];
users.map(u => u.email);
```

**4. REPL を終了**

```bash
.exit
```

---

### 2. ルーティングとコントローラ相当 — 2026-12-03 ✅ 完了

**やったこと**

- `app/articles/page.tsx` を作成し、記事一覧ページ（`GET /articles`）を実装
- `app/articles/new/page.tsx` を作成し、記事作成フォームページ（`GET /articles/new`）を実装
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

### 3. ビュー・テンプレート相当 — 2026-12-04 ✅ 完了

**やったこと**

- `app/articles/layout.tsx` に共通レイアウトを作成（`/articles` 配下の全ページに自動で適用される）
- `components/Card.tsx` にコンポーネントを作成（`children` で中身を受け取る）
- `lib/articles.ts` に記事データ（配列）と検索関数を作成
- `app/articles/page.tsx`（一覧）と `app/articles/[id]/page.tsx`（詳細）を、共通レイアウトとコンポーネントを使う形に作り直し（存在しない ID は `notFound()` で 404）
- Tailwind のスタイルが効かなかったため、`@tailwindcss/postcss` を導入し `postcss.config.mjs` を作成して解決
- `npm run build` で型・ルートを確認し、ブラウザで `/articles`、`/articles/1`、`/articles/99`（404）を確認

**Laravel・Rails との違いメモ**

- テンプレートエンジンは無く、ビューは **JSX（React コンポーネント）**。レイアウトも部品も同じコンポーネントで書く
- レイアウトは `layout.tsx` を置くだけで、そのフォルダ以下に**自動で適用**される（Rails に近い。Laravel のように `@extends` で宣言しない）。差し込み位置は `{children}`
- 部品のスロットも `children`。Laravel の `<x-card>` + `$slot`、Rails のパーシャル + `yield` に相当する
- 値の出力は `{x}` が自動エスケープ。エスケープなしは `dangerouslySetInnerHTML`（Laravel の `{!! !!}`、Rails の `raw` に相当）
- 繰り返しは `map`、条件分岐は三項演算子や `&&`（Laravel の `@foreach` / `@if`、Rails の `each` / `if` に相当）
- リンクは `next/link` の `<Link href>`（Laravel の `route()`、Rails の `article_path` に相当）
- コントローラ（データを集めてビューに渡す層）は無く、ページコンポーネントが直接データを読む

**つまずいた点・注意点**

- **Tailwind のスタイルが効かなかった**（ヘッダー背景なし・カード枠なし）。`npm run build` で `Unknown at rule: @theme` の警告が出ており、原因は `postcss.config.mjs` が無かったこと。`npm install -D @tailwindcss/postcss` と下記の設定ファイルで解決
- `params` は Promise なので `await` してから使う（モジュール2と同じ）
- 動的ルートでは `generateStaticParams` を定義する
- `npm install` 時の `ERESOLVE` 警告は、eslint 10 と `eslint-config-next` 系プラグインの peer 依存の食い違い。インストールは成功しており、今回の件とは無関係
- `dangerouslySetInnerHTML` は信頼できる HTML にだけ使う。ユーザー入力を出すと XSS の原因になる

#### 手を動かす課題：記事一覧・詳細画面を共通レイアウト付きで作る

**1. 準備（ディレクトリ作成と Tailwind の設定）**

```bash
mkdir -p lib components
npm install -D @tailwindcss/postcss
```

`postcss.config.mjs`：

```js
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

**2. 記事データ（`lib/articles.ts`）**

```ts
export type Article = {
  id: number;
  title: string;
  body: string;
};

export const articles: Article[] = [
  { id: 1, title: "レイアウトの基本", body: "ネストレイアウトは <strong>layout.tsx</strong> を使う" },
  { id: 2, title: "コンポーネント", body: "<em>Card</em> と children で部品化" },
  { id: 3, title: "条件分岐と繰り返し", body: "map と三項演算子で繰り返しと分岐" },
];

export function findArticle(id: number): Article | undefined {
  return articles.find((article) => article.id === id);
}
```

**3. コンポーネント（`components/Card.tsx`）**

```tsx
import type { ReactNode } from "react";

type CardProps = {
  title: string;
  children: ReactNode;
};

export default function Card({ title, children }: CardProps) {
  return (
    <div className="rounded-lg border border-gray-300 p-4">
      <h2 className="mb-2 text-xl font-bold">{title}</h2>
      <div>{children}</div>
    </div>
  );
}
```

**4. 共通レイアウト（`app/articles/layout.tsx`）**

```tsx
import Link from "next/link";
import type { ReactNode } from "react";

export default function ArticlesLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-black px-6 py-3">
        <Link href="/articles" className="font-bold text-white">
          Articles
        </Link>
      </header>
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-6">{children}</main>
      <footer className="p-6 text-center text-gray-500">nextjs-wsl</footer>
    </div>
  );
}
```

**5. 一覧（`app/articles/page.tsx`）**

```tsx
import Link from "next/link";

import { articles } from "@/lib/articles";

export const metadata = {
  title: "記事一覧",
};

export default function ArticlesIndexPage() {
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">記事一覧</h1>
      {articles.length === 0 ? (
        <p>記事なし</p>
      ) : (
        <ul className="list-disc pl-6">
          {articles.map((article) => (
            <li key={article.id}>
              <Link href={`/articles/${article.id}`} className="text-blue-600 underline">
                {article.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
```

**6. 詳細（`app/articles/[id]/page.tsx`）**

```tsx
import Link from "next/link";
import { notFound } from "next/navigation";

import Card from "@/components/Card";
import { articles, findArticle } from "@/lib/articles";

export async function generateStaticParams() {
  return articles.map((article) => ({ id: String(article.id) }));
}

interface ArticlesShowPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ArticlesShowPage({ params }: ArticlesShowPageProps) {
  const { id } = await params;
  const article = findArticle(Number(id));

  if (!article) {
    notFound();
  }

  return (
    <>
      <Card title={article.title}>
        <p dangerouslySetInnerHTML={{ __html: article.body }} />
        <p>エスケープ表示: {article.body}</p>
      </Card>
      <p className="mt-4">
        <Link href="/articles" className="text-blue-600 underline">
          一覧へ戻る
        </Link>
      </p>
    </>
  );
}
```

**7. ビルドで型・ルートを確認**

```bash
npm run build
```

**8. ブラウザで動作確認**

```bash
npm run dev
```

- `http://localhost:3000/articles` → 一覧、リンク3件、共通ヘッダー・フッター
- `http://localhost:3000/articles/1` → 詳細、カード表示。`dangerouslySetInnerHTML` は太字、`{article.body}` はタグが文字のまま表示
- `http://localhost:3000/articles/99` → 404

#### Next.js と Laravel・Rails の対応表（ビュー）

| 項目 | Next.js（JSX） | Laravel（Blade） | Rails（ERB） |
|---|---|---|---|
| レイアウトの適用 | `layout.tsx` が自動適用 | 子ビューに `@extends` | コントローラ名と同名のレイアウトが自動適用 |
| 差し込み位置 | `{children}` | `@yield('content')` | `yield` |
| 値の出力（エスケープあり） | `{x}` | `{{ $x }}` | `<%= x %>` |
| 値の出力（エスケープなし） | `dangerouslySetInnerHTML` | `{!! $x !!}` | `<%= raw x %>` |
| 繰り返し | `map` | `@foreach` | `each` |
| 条件分岐 | 三項演算子 / `&&` | `@if` | `if` |
| 部品化 | コンポーネント + `children` | `<x-card>` + `$slot` | パーシャル + `render layout:` |
| リンク | `<Link href>` | `route('articles.show', $id)` | `article_path(id)` |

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
