import Link from "next/link";
import { getAllArticles } from "@/lib/articles-db";

function getStatusLabel(publishedAt: Date | null): { label: string; color: string } {
  if (!publishedAt) {
    return { label: "未公開", color: "bg-gray-200 text-gray-700" };
  }
  if (publishedAt > new Date()) {
    return { label: "公開予定", color: "bg-yellow-100 text-yellow-800" };
  }
  return { label: "公開済み", color: "bg-green-100 text-green-800" };
}

export const metadata = {
  title: "記事一覧（全件）",
};

export default async function ArticlesAllPage() {
  const articles = await getAllArticles();

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">記事一覧（全件・管理用）</h1>
      <p className="mb-2 text-sm text-gray-600">
        <Link href="/articles" className="text-blue-600 underline">
          公開済み一覧へ
        </Link>
      </p>

      {articles.length === 0 ? (
        <p>記事はありません</p>
      ) : (
        <ul className="list-disc pl-6">
          {articles.map((article) => {
            const status = getStatusLabel(article.publishedAt);
            return (
              <li key={article.id}>
                <Link href={`/articles/${article.id}`} className="text-blue-600 underline">
                  {article.title}
                </Link>
                <span className={`ml-2 inline-block rounded px-2 py-0.5 text-xs ${status.color}`}>
                  {status.label}
                </span>
                <span className="ml-2 text-sm text-gray-500">
                  {article.publishedAt?.toLocaleString("ja-JP") ?? "未設定"}
                </span>
              </li>
            );
          })}
        </ul>
      )}

      <p className="mt-4">
        <Link href="/articles/new" className="text-blue-600 underline">
          新規作成
        </Link>
      </p>
    </>
  );
}
