# Next.js 学習リポジトリ（WSL環境）

Next.js 学び直し用のリポジトリです。WSL 上の環境構築手順と、学習ダッシュボードで進めた内容のメモをここに残します。あとから見直して復習するための記録です。

- 学習の進め方：ダッシュボードのモジュール順に、1日1時間ペースを目安
- 進捗サマリ：**5 / 14 モジュール完了**（フェーズ1 進行中）

---

## 学習メモ

モジュールごとに「やったこと」「Laravel・Rails との違い」「つまずいた点」を残します。新しいモジュールが終わるたびに、下に追記していきます。

### 1. 環境構築と全体像 — 2026-12-03 ✅ 完了

**やったこと**

- WSL2（Ubuntu）上で、導入済みの mise を使って Node.js 26.14.0（LTS）を使用
- `pnpm dlx create-next-app@latest nextjs-wsl` で Next.js プロジェクトを作成
- `pnpm run dev` で開発サーバーを起動し、ウェルカムページの表示を確認

**Laravel・Rails との違いメモ**

- Next.js はフルスタックフレームワークだが、ORM やマイグレーションは組み込まれていない。Prisma などを別途導入する必要がある
- `pnpm run dev` が Laravel の `php artisan serve` / Rails の `rails server` に相当する
- `pnpm run build` と `pnpm start` が本番ビルド・起動に相当する（Laravel/Rails はインタプリタ型でビルド不要）

**フレームワーク比較**

| 作業内容 | Ruby on Rails | Laravel | Next.js |
| --- | --- | --- | --- |
| プロジェクトの新規作成 | `rails new <app_name>` | `composer create-project laravel/laravel <app_name>` | `pnpm dlx create-next-app@latest <app_name>` |
| コントローラーの生成 | `rails generate controller <Name>` | `php artisan make:controller <Name>` | なし（API Route は手書き） |
| ルートの定義 | `config/routes.rb` に記述 | `routes/web.php` などに記述 | ファイル配置で自動（`app/page.tsx` など） |
| モデルの生成 | `rails generate model <Name>` | `php artisan make:model <Name>` | なし（Prismaなど別途ORMを使う場合あり） |
| マイグレーションの生成 | `rails generate migration <Name>` | `php artisan make:migration <Name>` | なし（Prismaなど別途ORMを使う場合あり） |
| インタラクティブコンソール | `rails console` | `php artisan tinker` | なし（Node.js の `node` コマンドで代替） |
| 開発サーバー起動 | `rails server` | `php artisan serve` | `pnpm run dev` |
| 本番ビルド | なし（インタプリタ型） | なし（インタプリタ） | `pnpm run build` |
| 本番サーバー起動 | `rails server`（productionモード） | `php artisan serve` | `pnpm start` |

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
curl -X POST http://localhost:3000/api/articles   -H "Content-Type: application/json"   -d '{"title":"テスト記事","content":"本文です"}'

# PUT
curl -X PUT http://localhost:3000/api/articles/1   -H "Content-Type: application/json"   -d '{"title":"更新された記事"}'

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
- `pnpm run build` で型・ルートを確認し、ブラウザで `/articles`、`/articles/1`、`/articles/99`（404）を確認

**Laravel・Rails との違いメモ**

- テンプレートエンジンは無く、ビューは **JSX（React コンポーネント）**。レイアウトも部品も同じコンポーネントで書く
- レイアウトは `layout.tsx` を置くだけで、そのフォルダ以下に**自動で適用**される（Rails に近い。Laravel のように `@extends` で宣言しない）。差し込み位置は `{children}`
- 部品のスロットも `children`。Laravel の `<x-card>` + `$slot`、Rails のパーシャル + `yield` に相当する
- 値の出力は `{x}` が自動エスケープ。エスケープなしは `dangerouslySetInnerHTML`（Laravel の `{!! !!}`、Rails の `raw` に相当）
- 繰り返しは `map`、条件分岐は三項演算子や `&&`（Laravel の `@foreach` / `@if`、Rails の `each` / `if` に相当）
- リンクは `next/link` の `<Link href>`（Laravel の `route()`、Rails の `article_path` に相当）
- コントローラ（データを集めてビューに渡す層）は無く、ページコンポーネントが直接データを読む

**つまずいた点・注意点**

- **Tailwind のスタイルが効かなかった**（ヘッダー背景なし・カード枠なし）。`pnpm run build` で `Unknown at rule: @theme` の警告が出ており、原因は `postcss.config.mjs` が無かったこと。`pnpm add -D @tailwindcss/postcss` と下記の設定ファイルで解決
- `params` は Promise なので `await` してから使う（モジュール2と同じ）
- 動的ルートでは `generateStaticParams` を定義する
- `pnpm install` では、`pnpm peers check` で peer 依存の食い違い（eslint 10 と `eslint-plugin-import` 系、`vitest` が求める `@types/node` など）が出る。インストールは成功し、`build`・`lint`・テストも通るので、今回の件とは無関係（npm では `ERESOLVE` 警告として出ていた）
- `dangerouslySetInnerHTML` は信頼できる HTML にだけ使う。ユーザー入力を出すと XSS の原因になる

#### 手を動かす課題：記事一覧・詳細画面を共通レイアウト付きで作る

**1. 準備（ディレクトリ作成と Tailwind の設定）**

```bash
mkdir -p lib components
pnpm add -D @tailwindcss/postcss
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
pnpm run build
```

**8. ブラウザで動作確認**

```bash
pnpm run dev
```

- `http://localhost:3000/articles` → 一覧、リンク3件、共通ヘッダー・フッター
- `http://localhost:3000/articles/1` → 詳細、カード表示`dangerouslySetInnerHTML` は太字、`{article.body}` はタグが文字のまま表示
- `http://localhost:3000/articles/99` → 404

#### Next.js と Laravel・Rails の対応表（ビュー）

| 項目 | Next.js（JSX） | Laravel（Blade） | Rails（ERB） |
|---|---|---|---|
| レイアウトの適用 | `layout.tsx` が自動適用 | 子ビューに `@extends` | コントローラ名と同名のレイアウトが自動適用 |
| 差し込み位置 | `{children}` | `@yield('content')` | `yield` |
| 値の出力（エスケープあり） | `{x}` | `{{ $x }}` | `<%= x %>` |
| 値の出力エスケープなし） | `dangerouslySetInnerHTML` | `{!! $x !!}` | `<%= raw x %>` |
| 繰り返し | `map` | `@foreach` | `each` |
| 条件分岐 | 三項演算子 / `&&` | `@if` | `if` |
| 部品化 | コンポーネント + `children` | `<x-card>` + `$slot` | パーシャル + `render layout:` |
| リンク | `<Link href>` | `route('articles.show', $id)` | `article_path(id)` |

---

### 4. バリデーションとフォーム — 2026-12-06 ✅ 完了

**やったこと**

- `pnpm add zod` で zod を追加（v4.6.7）
- `app/articles/new/actions.ts` を作成し、`articleSchema`（title: 必須・最大100文字、body: 必須）と Server Action `createArticle` を実装。エラーメッセージは zod のスキーマに日本語で記述
- Server Action は `useActionState` のシグネチャに合わせて `(prevState, formData)` を受け取り、NG のときは `{ errors, values, saved: false }` を返す
- `app/articles/new/ArticleForm.tsx` を Client Component として作成。`useActionState` で結果を受け取り、`defaultValue={state.values.title}` で入力値を保持エラーを項目ごとに表示
- `app/articles/new/page.tsx` はフォームを配置するだけの Server Component に変更
- 空送信・title 101文字・title 100文字ちょうど・正常値の4パターンを、Playwright（headless Chrome）で実際にフォームを送信して確認（結果は下の「手を動かす課題」の手順6）
- `pnpm exec tsc --noEmit` と `pnpm run build` が通ることを確認

**Laravel・Rails との違いメモ**

- **Next.js にはフレームワーク標準のバリデーションが無い。** Laravel は FormRequest の `rules()`、Rails はモデルの `validates`、Django はフォームクラスのフィールド定義が検証を担うが、Next.js（React）にはその層が存在しない。zod のようなスキーマライブラリを自分で足し、検証コードも自分で書く
- **フォームとバリデーションの結合が無い。** Laravel / Rails / Django は「フォームを定義すれば検証と値の復元が付いてくる」が、React では `<input name="title">` と zod スキーマは別物。`formData.get("title")` で取り出して `safeParse` に渡す橋渡しを自分で書く。値の復元も `defaultValue` を自分で書く
- **検証をどこで走らせるかを選べる。** Laravel / Rails はサーバー側で必ず検証する。React はクライアント（`onChange` など）でもサーバー（Server Action）でも書ける。今回は Server Action 側だけに置き、ブラウザ標準の検証は `noValidate` で止めて、サーバーの結果だけを表示する形にした
- **Server Action はコントローラのアクションに近い。** `<form action={formAction}>` で POST され、関数が `FormData` を受け取る。Laravel の `store` メソッド、Rails の `create` アクションに相当する。ただし「ルートを定義する」必要はなく、関数を直接フォームに渡す
- **戻り値で画面の状態を返すのが React 流。** Laravel は 302 リダイレクト＋セッション、Rails / Django は同じテンプレートを再描画する。Next.js は「Server Action の戻り値を `useActionState` が受取り、同じコンポーネントが再レンダリングされる」という形。ページ遷移は起きない
- **`'use server'` を付けたファイルは非同期関数しかエクスポートできない。** スキーマや初期状態のオブジェクトは同じファイルに置けず、クライアント側（`ArticleForm.tsx`）に置くか別ファイルに分ける必要がある。Laravel / Rails には無い制約
- **認可はフレームワークの機能ではなく自前。** Laravel の FormRequest の `authorize()` に相当するものは無い。Server Action は誰でも POST できるエンドポイントなので、認証・認可・入力検証をアクションの中で必ず行う（Next.js のドキュメントにも明記されている）

**つまずいた点・注意点**

- `'use server'` を付けたファイルから、**関数以外（スキーマ・定数）をエクスポートできない**。ビルド時に「Only async functions are allowed to be exported in a "use server" file」で落ちる。型（`interface`）は消えるので問題ないが、値はエクスポートしない
- zod の v4 では、エラーメッセージの指定が `{ message: "..." }` から `{ error: "..." }` に変わった。v3 の記事をそのまま写すと型エラーになる。`z.string({ error: ... })` は型が合わないとき、`min` / `max` は `{ error: ... }` を使う
- **`required` 属性を付けるとブラウザが送信を止めてしまい、Server Action が呼ばれない。** 空送信のテストが通らなくなるので、フォームに `noValidate` を付けてブラウザ検証を無効化し、サーバー側の結果を表示する形にした
- `useActionState` を使うと、Server Action の第1引数に `prevState` が増える。シグネチャを `(prevState, formData)` にしないと値がずれる
- 入力値の保持に `defaultValue` を使っている。`value` + `onChange` の制御コンポーネントにすると、Server Action の結果を受け取るたびに state を同期させる必要が出て複雑になる
- Server Action の戻り値はクライアントへシリアライズされる。DB のレコードをそのまま返さず、UI に必要な形だけを返す
- `z.string().trim()` を入れると、前後の空白だけの入力を必須エラーにできる。`min(1)` より前に置くのがポイント
- 開発サーバーの停止は `lsof -ti:3133 -sTCP:LISTEN | xargs -r kill` では効かないことがある。`pnpm run dev` は、`pnpm run dev` → `sh -c next dev` → `next dev` → `next-server` の4プロセス構成で、ポートを握るのは `next-server` なので、`ss -ltnp` で実際のリスナー PID を確認して `kill` する

#### 手を動かす課題：Server Action と zod で記事投稿フォームを検証し、エラー時に入力値を残す

**1. zod をインストール**

```bash
pnpm add zod
```

**2. Server Action（`app/articles/new/actions.ts`）**

```ts
"use server";

import { z } from "zod";

export interface ArticleFormState {
  errors: {
    title?: string[];
    body?: string[];
  };
  // エラー時にフォームへ戻す入力値
  values: {
    title: string;
    body: string;
  };
  saved: boolean;
}

const articleSchema = z.object({
  title: z
    .string({ error: "タイトルは必須です" })
    .trim()
    .min(1, { error: "タイトルは必須です" })
    .max(100, { error: "タイトルは100文字以内で入力してください" }),
  body: z
    .string({ error: "本文は必須です" })
    .trim()
    .min(1, { error: "本文は必須です" }),
});

export async function createArticle(
  _prevState: ArticleFormState,
  formData: FormData,
): Promise<ArticleFormState> {
  const values = {
    title: String(formData.get("title") ?? ""),
    body: String(formData.get("body") ?? ""),
  };

  const result = articleSchema.safeParse(values);

  if (!result.success) {
    return {
      errors: result.error.flatten().fieldErrors,
      values,
      saved: false,
    };
  }

  // 保存処理はまだ無いので、これまでどおりのレスポンスを返す
  return {
    errors: {},
    values: result.data,
    saved: true,
  };
}
```

**3. フォーム（`app/articles/new/ArticleForm.tsx`）**

```tsx
"use client";

import { useActionState } from "react";

import { createArticle, type ArticleFormState } from "./actions";

const initialState: ArticleFormState = {
  errors: {},
  values: { title: "", body: "" },
  saved: false,
};

export default function ArticleForm() {
  const [state, formAction, pending] = useActionState(createArticle, initialState);

  const errors = Object.values(state.errors).flat();

  if (state.saved) {
    return <p>記事を保存しました</p>;
  }

  return (
    <>
      {errors.length > 0 && (
        <div className="mb-4 rounded-lg border border-red-600 bg-red-50 p-4 text-red-700">
          <p>{errors.length} 件のエラーがあります。</p>
          <ul className="mt-2 list-disc pl-5">
            {errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      {/* noValidate: ブラウザの検証を止めて、Server Action の検証結果を表示する */}
      <form action={formAction} noValidate>
        <div className="mb-4">
          <label htmlFor="title" className="mb-1 block font-bold">
            タイトル
          </label>
          <input
            type="text"
            id="title"
            name="title"
            defaultValue={state.values.title}
            aria-invalid={state.errors.title ? true : undefined}
            aria-describedby={state.errors.title ? "title-error" : undefined}
            className={`w-full rounded border px-2 py-1 ${
              state.errors.title ? "border-red-600" : "border-gray-400"
            }`}
          />
          {state.errors.title?.map((error) => (
            <p key={error} id="title-error" className="mt-1 text-sm text-red-700">
              {error}
            </p>
          ))}
        </div>

        <div className="mb-4">
          <label htmlFor="body" className="mb-1 block font-bold">
            本文
          </label>
          <textarea
            id="body"
            name="body"
            rows={6}
            defaultValue={state.values.body}
            aria-invalid={state.errors.body ? true : undefined}
            aria-describedby={state.errors.body ? "body-error" : undefined}
            className={`w-full rounded border px-2 py-1 ${
              state.errors.body ? "border-red-600" : "border-gray-400"
            }`}
          />
          {state.errors.body?.map((error) => (
            <p key={error} id="body-error" className="mt-1 text-sm text-red-700">
              {error}
            </p>
          ))}
        </div>

        <button
          type="submit"
          disabled={pending}
          className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
        >
          {pending ? "保存中..." : "保存する"}
        </button>
      </form>
    </>
  );
}
```

**4. ページ（`app/articles/new/page.tsx`）**

```tsx
import Link from "next/link";

import ArticleForm from "./ArticleForm";

export const metadata = {
  title: "記事作成",
};

export default function ArticlesNewPage() {
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">記事作成</h1>
      <ArticleForm />
      <p className="mt-4">
        <Link href="/articles" className="text-blue-600 underline">
          一覧へ戻る
        </Link>
      </p>
    </>
  );
}
```

**5. 型とビルドの確認**

```bash
pnpm exec tsc --noEmit
pnpm run build
```

**6. ブラウザで動作確認**

```bash
pnpm run dev
```

- `http://localhost:3000/articles/new` → フォームが表示される
- 空のまま送信 → 「タイトルは必須です」「本文は必須です」の2件
- タイトルに101文字入れて送信 → 「タイトルは100文字以内で入力してください」。入力した101文字と本文がフォームに残る
- タイトル100文字ちょうど → 「記事を保存しました」
- 正常な値 → 「記事を保存しました」

#### Next.js と Laravel・Rails の対応表（バリデーション）

| 項目 | Next.js（Server Action + zod） | Laravel | Rails |
|---|---|---|---|
| 検証の置き場所 | Server Action + zod スキーマ（自作） | FormRequest の `rules()` | モデルの `validates` |
| 必須 | `z.string().trim().min(1, ...)` | `'required'` | `presence: true` |
| 最大文字数 | `.max(100, ...)` | `'max:100'` | `length: { maximum: 100 }` |
| 許可する属性の制限 | スキーマに定義（`formData.get` で明示的に取り出す） | モデルの `$fillable` / `$guarded` | Strong Parameters（`permit`） |
| 認可 | Server Action 内で自前（`auth()` など） | FormRequest の `authorize()` | Pundit / CanCanCan |
| 検証済みデータ | `result.data` | `$request->validated()` | `article_params` |
| 検証失敗時の応答 | Server Action が `{ errors, values }` を返す | 302 リダイレクト＋セッション | `render :new, status: :unprocessable_content` |
| 入力値の復元 | `defaultValue={state.values.title}` | `old('title')` を明示 | `form_with` が自 |
| エラーの表示 | `useActionState` の `state.errors` | `$errors` / `@error` | `@article.errors` |
| エラーメッセージの言語 | zod スキーマに直接書く | `lang/ja/validation.php` | `config/locales/ja.yml` |

---

### 5. Eloquent基礎 — 2026-12-06 ✅ 完了

**やったこと**

- Prisma 7 + SQLite + driver adapter (`@prisma/adapter-better-sqlite3`) を導入。`prisma@7.10.1` と `@prisma/client@7.10.1` のバージョンを揃えた（`prisma@latest` は v8 RC だったため）
- `prisma/schema.prisma` に `Article` モデルを定義（`title` / `body` / `publishedAt` / `createdAt` / `updatedAt`）。`publishedAt` に `@@index` を付けた
- `prisma migrate dev --name init` でマイグレーションを作成・適用し、`prisma generate` で Prisma Client を生成
- `lib/prisma.ts` に PrismaClient + driver adapter のシングルトンを作成し、Prisma Client 拡張で `article.published()` スコープを実装（`publishedAt` が null でなく、現在時刻以前のものだけ）
- `lib/articles-db.ts` に DB アクセス関数を集約（`getPublishedArticles` / `getAllArticles` / `getArticleById` / `createArticle` / `updateArticle` / `deleteArticle`）
- `app/articles/new/actions.ts` の zod スキーマに `publishedAt` を追加し、`createArticle` Server Action で Prisma 経由で保存するように変更
- `app/articles/new/ArticleForm.tsx` に `publishedAt`（`datetime-local`）入力を追加
- `app/articles/[id]/edit/actions.ts` と `ArticleEditForm.tsx` を新規作成。更新時に `publishedAt` が送られなかった場合は元の値を保持する
- `app/articles/page.tsx` を Prisma ベースに書き換え。公開済み記事を `publishedAt` の新しい順で表示し、`map`（タイトル一覧の配列化）と `filter`（本文30文字以上の抽出）の例を追加
- `app/articles/all/page.tsx`（新規）に全件管理画面を作成。公開状態バッジ（公開済み / 公開予定 / 未公開）を表示
- `app/articles/[id]/page.tsx` を Prisma ベースに書き換え。詳細画面に編集リンクを追加
- `app/api/articles/route.ts` と `[id]/route.ts` を Prisma ベースに書き換え
- Vitest + jsdom + vite を導入し、`vitest.config.ts` と `vitest.setup.ts` を作成
- `lib/prisma-test.ts` にテスト用 PrismaClient を作成し、テスト用 DB（`test.db`）を別ファイルに分離
- `app/articles/articles.test.ts` に 3 グループ 10 件のテストを作成（CRUD 3件 / 公開スコープ 6件 / マスアサインメント 1件）。全件通過
- `pnpm run build` と `pnpm run lint` が通ることを確認
- `.gitignore` に `*.db` と IDE/AI agent 関連ディレクトリを追加

**他フレームワークとの違いメモ**

- **ORM の導入**。Laravel は Eloquent が標準、Rails は ActiveRecord が標準、Django は Django ORM が標準だが、Next.js には ORM が組み込まれていない。Prisma を別途導入する必要がある
- **スコープ**。Laravel は `scopePublished()`、Rails は `scope :published`、Django は `ArticleQuerySet.published()` + `as_manager()`。Next.js + Prisma では Prisma Client 拡張 (`$extends`) で `article.published()` のように呼べる形にする。どれも「呼び出したクエリにだけ効くローカルスコープ」
- **マスアサインメントの保護**。Laravel はモデルの `$fillable`（モデル側）、Rails はコントローラの Strong Parameters（`permit`）、Django はフォームの `Meta.fields` で実装する。Next.js には標準の保護が無いので、zod スキーマで `title` / `body` / `publishedAt` だけを取り出し、それ以外は Prisma に渡さない。スキーマに無いキーは `safeParse` の結果から消える。一方、`prisma.article.create({ data: リクエスト全体 })` のようにリクエストをそのまま渡す書き方には保護が無く、`id` などの余計な項目もそのまま渡ってしまう
- **コレクション操作**。Laravel は `$articles->map(...)->all()` / `$articles->filter(...)`、Rails は `@articles.map { ... }` / `@articles.select { ... }` をテンプレート側で直接書ける。Next.js（JSX）も同様に `map` / `filter` をコンポーネント内で直接書ける
- **日時の扱い**。`datetime-local` 入力は `YYYY-MM-DDTHH:MM` 形式。Prisma の `DateTime?` は JS の `Date` オブジェクトとして扱われる。保存時は Prisma が自動変換する

**つまずいた点・注意点**

- **`prisma@latest` は v8 RC で、`@prisma/client@latest` は v7.10.1**。バージョンが合わないと `prisma init` / `migrate` / `generate` が動作しない。`prisma@7.10.1` を明示的に指定する必要がある
- **Prisma 7 の `schema.prisma` では `datasource db` に `url = env("DATABASE_URL")` を書けない**。`prisma7.config.ts` の `datasource.url` で指定する。`schema.prisma` には `datasource db { provider = "sqlite" }` だけ書く
- **Prisma Client 拡張 (`$extends`) は型が複雑**。`basePrisma.$extends({ model: { article: { published() {...} } } })` とすると、`prisma.article.published()` で呼べる。ただし拡張後の型は Prisma が自動生成する
- **`publishedAt` が送られなかった場合の保持**。Server Action の `formData.get("publishedAt") === null` で判定し、元の値を保持する。zod の `optional()` と `transform` の組み合わせで空文字 → `null` に変換する
- **テスト用 DB は開発用と別ファイルにする**。`DATABASE_URL="file:./test.db"` で別の SQLite ファイルを使う。`vitest.setup.ts` で `prisma migrate deploy` を実行してテーブルを作成
- **Vitest の `@/` パス解決**。`vitest.config.ts` の `resolve.alias` に `"@": path.resolve(__dirname, ".")` を設定しないと `@/lib/prisma-test` が解決できない
- **開発サーバーの停止**。`kill` だけでは `next-server` が残ることがある。`ss -ltnp` で PID を確認して `kill` する

#### 手を動かす課題：Article モデルに CRUD と公開済みスコープを実装する

**1. Prisma 7 + SQLite をインストール**

```bash
pnpm add -D prisma@7.10.1 @types/better-sqlite3
pnpm add @prisma/client@7.10.1 @prisma/adapter-better-sqlite3@7.10.1 better-sqlite3 dotenv
pnpm approve-builds --all   # @prisma/engines・prisma・better-sqlite3 のビルドスクリプトを許可する
```

**2. Prisma を初期化**

```bash
pnpm exec prisma init --datasource-provider sqlite --output ../generated/prisma
```

**3. `prisma/schema.prisma` に Article モデルを定義**

```prisma
generator client {
  provider = "prisma-client"
  output   = "../generated/prisma"
}

datasource db {
  provider = "sqlite"
}

model Article {
  id           Int       @id @default(autoincrement())
  title        String
  body         String
  publishedAt  DateTime?  @map("published_at")
  createdAt    DateTime   @default(now()) @map("created_at")
  updatedAt    DateTime   @updatedAt @map("updated_at")

  @@index([publishedAt])
  @@map("articles")
}
```

**4. マイグレーションと Prisma Client 生成**

```bash
pnpm exec prisma migrate dev --name init
pnpm exec prisma generate
```

**5. `lib/prisma.ts`（PrismaClient + スコープ拡張）**

```ts
import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@/generated/prisma/client";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});

const basePrisma = new PrismaClient({ adapter });

const prisma = basePrisma.$extends({
  model: {
    article: {
      async published() {
        return basePrisma.article.findMany({
          where: {
            publishedAt: { not: null, lte: new Date() },
          },
          orderBy: { publishedAt: "desc" },
        });
      },
    },
  },
});

export { prisma };
```

**6. `lib/articles-db.ts`（DB アクセス集約）**

```ts
import { prisma } from "./prisma";

export type Article = {
  id: number;
  title: string;
  body: string;
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export async function getPublishedArticles(): Promise<Article[]> {
  return prisma.article.published();
}

export async function getAllArticles(): Promise<Article[]> {
  return prisma.article.findMany({
    orderBy: { publishedAt: "desc" },
  });
}

export async function getArticleById(id: number): Promise<Article | null> {
  return prisma.article.findUnique({
    where: { id },
  });
}

export async function createArticle(data: {
  title: string;
  body: string;
  publishedAt?: Date | null;
}): Promise<Article> {
  return prisma.article.create({ data });
}

export async function updateArticle(
  id: number,
  data: {
    title: string;
    body: string;
    publishedAt?: Date | null;
  },
): Promise<Article> {
  return prisma.article.update({
    where: { id },
    data,
  });
}

export async function deleteArticle(id: number): Promise<Article> {
  return prisma.article.delete({
    where: { id },
  });
}
```

**7. zod スキーマ（マスアサインメント対策）**

```ts
const articleSchema = z.object({
  title: z
    .string({ error: "タイトルは必須です" })
    .trim()
    .min(1, { error: "タイトルは必須です" })
    .max(100, { error: "タイトルは100文字以内で入力してください" }),
  body: z
    .string({ error: "本文は必須です" })
    .trim()
    .min(1, { error: "本文は必須です" }),
  publishedAt: z
    .string()
    .transform((val) => (val === "" ? null : new Date(val)))
    .optional(),
});
```

**8. ビルド・lint・テストの確認**

```bash
pnpm run build
pnpm run lint
DATABASE_URL="file:./test.db" pnpm exec vitest run
```

#### Next.js と Laravel・Rails・Django の対応表（ORM / スコープ）

| 項目 | Next.js（Prisma） | Laravel（Eloquent） | Rails（ActiveRecord） | Django |
|---|---|---|---|---|
| モデル定義 | `schema.prisma` の `model` | `php artisan make:model` | `rails generate model` | `models.py` の `class Article` |
| マイグレーション | `prisma migrate dev` | `php artisan migrate` | `rails db:migrate` | `python manage.py migrate` |
| スコープ | Prisma Client 拡張 (`$extends`) | `scopePublished()` | `scope :published` | `ArticleQuerySet.published()` + `as_manager()` |
| マスアサインメント保護 | zod スキーマ（`safeParse`） | `$fillable`（モデル側） | Strong Parameters（`permit`） | `ModelForm.Meta.fields` |
| コレクション操作 | `map` / `filter`（JS 配列） | `->map()` / `->filter()` | `.map` / `.select` | ビュー側で内包表記 |
| 日時入力 | `datetime-local` | `datetime-local` | `datetime_field` | `DateTimeInput` |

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
pnpm dlx create-next-app@latest nextjs-wsl
```

推奨設定（recommended defaults）を選ぶと、以下が自動で設定される：

- TypeScript
- ESLint
- Tailwind CSS
- App Router

### 4. 開発サーバーの起動

```bash
cd nextjs-wsl
pnpm run dev
```

ブラウザで `http://localhost:3000` にアクセスすると、Next.js のウェルカムページが表示されます。

---

## ライセンス

この README は自由にご利用ください。
