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
