import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticleById } from "@/lib/articles-db";

interface ArticlesShowPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ArticlesShowPage({ params }: ArticlesShowPageProps) {
  const { id } = await params;
  const article = await getArticleById(Number(id));

  if (!article) {
    notFound();
  }

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">{article.title}</h1>
      <p className="whitespace-pre-wrap">{article.body}</p>
      <p className="mt-4 text-sm text-gray-500">
        公開日時: {article.publishedAt?.toLocaleString("ja-JP") ?? "未公開"}
      </p>
      <p className="mt-4 space-x-4">
        <Link href="/articles" className="text-blue-600 underline">
          一覧へ戻る
        </Link>
        <Link href={`/articles/${article.id}/edit`} className="text-blue-600 underline">
          編集
        </Link>
      </p>
    </>
  );
}
