import { notFound } from "next/navigation";
import { getArticleById } from "@/lib/articles-db";
import ArticleEditForm from "./ArticleEditForm";

interface ArticlesEditPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ArticlesEditPage({ params }: ArticlesEditPageProps) {
  const { id } = await params;
  const article = await getArticleById(Number(id));

  if (!article) {
    notFound();
  }

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">記事編集</h1>
      <ArticleEditForm
        id={article.id}
        title={article.title}
        body={article.body}
        publishedAt={article.publishedAt}
      />
    </>
  );
}
