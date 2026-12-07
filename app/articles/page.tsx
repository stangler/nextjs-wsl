import Link from "next/link";
import { getPublishedArticles } from "@/lib/articles-db";

export const metadata = {
  title: "記事一覧",
};

export default async function ArticlesIndexPage() {
  const articles = await getPublishedArticles();

  // コレクション操作の例（map / filter）
  // Laravel の $articles->map(...)->all() / $articles->filter(...) に相当
  const titles = articles.map((article) => article.title);
  const longBodies = articles.filter((article) => article.body.length >= 30);

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">記事一覧（公開済み）</h1>
      <p className="mb-2 text-sm text-gray-600">
        <Link href="/articles/all" className="text-blue-600 underline">
          全件一覧（管理用）
        </Link>
      </p>

      {articles.length === 0 ? (
        <p>公開済みの記事はありません</p>
      ) : (
        <ul className="list-disc pl-6">
          {articles.map((article) => (
            <li key={article.id}>
              <Link href={`/articles/${article.id}`} className="text-blue-600 underline">
                {article.title}
              </Link>
              <span className="ml-2 text-sm text-gray-500">
                {article.publishedAt?.toLocaleString("ja-JP")}
              </span>
            </li>
          ))}
        </ul>
      )}

      {titles.length > 0 && (
        <div className="mt-6 rounded border border-gray-300 p-4">
          <h2 className="font-bold">タイトル一覧（map の例）</h2>
          <p className="text-sm text-gray-600">{JSON.stringify(titles)}</p>
        </div>
      )}

      {longBodies.length > 0 && (
        <div className="mt-4 rounded border border-gray-300 p-4">
          <h2 className="font-bold">本文が30文字以上の記事（filter の例）</h2>
          <ul className="list-disc pl-6">
            {longBodies.map((article) => (
              <li key={article.id}>{article.title}</li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-4">
        <Link href="/articles/new" className="text-blue-600 underline">
          新規作成
        </Link>
      </p>
    </>
  );
}
