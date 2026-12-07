"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createArticle as createArticleDb } from "@/lib/articles-db";

// マスアサインメント対策: zod スキーマで title / body / publishedAt だけを許可する。
// Laravel の $fillable、Rails の Strong Parameters、Django の Meta.fields と同じ
// 「許可する属性の制限」。スキーマに無いキーは result.data から消えるので、
// Prisma にはそのまま渡さない。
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

export interface ArticleFormState {
  errors: {
    title?: string[];
    body?: string[];
    publishedAt?: string[];
  };
  values: {
    title: string;
    body: string;
    publishedAt: string;
  };
  saved: boolean;
}

export async function createArticle(
  _prevState: ArticleFormState,
  formData: FormData,
): Promise<ArticleFormState> {
  const values = {
    title: String(formData.get("title") ?? ""),
    body: String(formData.get("body") ?? ""),
    publishedAt: String(formData.get("publishedAt") ?? ""),
  };

  const result = articleSchema.safeParse(values);

  if (!result.success) {
    const fieldErrors = result.error.flatten().fieldErrors;
    return {
      errors: {
        title: fieldErrors.title,
        body: fieldErrors.body,
        publishedAt: fieldErrors.publishedAt,
      },
      values,
      saved: false,
    };
  }

  const { title, body, publishedAt } = result.data;

  const article = await createArticleDb({
    title,
    body,
    publishedAt: publishedAt ?? null,
  });

  redirect(`/articles/${article.id}`);
}
