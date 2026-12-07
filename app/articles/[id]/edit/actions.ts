"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { updateArticle, getArticleById } from "@/lib/articles-db";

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

export interface EditArticleFormState {
  errors: {
    title?: string[];
    body?: string[];
    publishedAt?: string[];
    _form?: string[];
  };
  values: {
    title: string;
    body: string;
    publishedAt: string;
  };
  saved: boolean;
}

export async function updateArticleAction(
  _prevState: EditArticleFormState,
  formData: FormData,
): Promise<EditArticleFormState> {
  const id = Number(formData.get("id"));
  const article = await getArticleById(id);

  if (!article) {
    return {
      errors: { _form: ["記事が見つかりません"] },
      values: { title: "", body: "", publishedAt: "" },
      saved: false,
    };
  }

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

  // publishedAt が送られなかった場合は元の値を保持する
  const finalPublishedAt = formData.get("publishedAt") === null
    ? article.publishedAt
    : (publishedAt ?? null);

  await updateArticle(id, {
    title,
    body,
    publishedAt: finalPublishedAt,
  });

  redirect(`/articles/${id}`);
}
