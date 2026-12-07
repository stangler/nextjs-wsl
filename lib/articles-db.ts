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
  }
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
