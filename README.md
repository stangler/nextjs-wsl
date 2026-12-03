# Next.js 学習リポジトリ（WSL環境）

Next.js 学び直し用のリポジトリです。WSL 上の環境構築手順と、学習ダッシュボードで進めた内容のメモをここに残します。あとから見直して復習するための記録です。

- 学習の進め方：ダッシュードのモジュール順に、1日1時間ペースを目安
- 進捗サマリ：**1 / 14 モジュール完了**（フェーズ1 進行中）

---

## 学習メモ

モジュールごとに「やったこと」「Laravel・Rails との違い」「つまずいた点」を残します。新しいモジュールが終わるたびに、上に追記していきます。

### 1. 環境構築と全体像 — 2026-12-03 🔄 学習中

**やったこと**

- WSL2（Ubuntu）上で、導入済みの mise を使って Node.js 26.14.0（LTS）を使用
- `npx create-next-app@latest nextjs-wsl` で Next.js プロジェクトを作成
- `npm run dev` で開発サーバーを起動し、ウェルカムページの表示を確認

**Laravel・Rails との違いメモ**

- Next.js はフルスタックフレームワークだが、ORM やマイグレーションは組み込まれていない。Prisma などを別途導入する必要がある
- `npm run dev` が Laravel の `php artisan serve` / Rails の `rails server` に相当する
- `npm run build` と `npm start` が本番ビルド・起動に相当する（Laravel/Rails はンタプリタ型でビルド不要）

**フレームワーク比較**

| 作業内容 | Ruby on Rails | Laravel | Next.js |
| --- | --- | --- | --- |
| プロジェクトの新規作成 | `rails new <app_name>` | `composer create-project laravel/laravel <app_name>` | `npx create-next-app@latest <app_name>` |
| コントローラーの生成 | `rails generate controller <Name>` | `php artisan make:controller <Name>` | なし（API Route は手書き） |
| ルートの定義 | `config/routes.rb` に記述 | `routes/web.php` などに記述 | ファイル配置で自動（`app/page.tsx` など） |
| モデルの生成 | `rails generate model <Name>` | `php artisan make:model <Name>` | なし（Prismaなど別途ORMを使う場合あり） |
| マイグレーションの生成 | `rails generate migration <Name>` | `php artisan make:migration <Name>` | なし（Prismaなど別途ORMを使う場合あり） |
| インタラクティブコンソール | `rails console` | `php artisan tinker` | なし（Node.js の `node` コマンドで代替） |
| 開発ーバー起動 | `rails server` | `php artisan serve` | `npm run dev` |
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

推奨設定（recommended defaults）を選ぶと、以が自動で設定される：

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
