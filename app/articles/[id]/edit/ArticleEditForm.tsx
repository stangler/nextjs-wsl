"use client";

import { useActionState } from "react";
import Link from "next/link";
import { updateArticleAction, type EditArticleFormState } from "./actions";

const initialState: EditArticleFormState = {
  errors: {},
  values: { title: "", body: "", publishedAt: "" },
  saved: false,
};

function formatDateTimeLocal(date: Date | null): string {
  if (!date) return "";
  const d = new Date(date);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function ArticleEditForm({
  id,
  title,
  body,
  publishedAt,
}: {
  id: number;
  title: string;
  body: string;
  publishedAt: Date | null;
}) {
  const [state, formAction, pending] = useActionState(updateArticleAction, {
    ...initialState,
    values: {
      title,
      body,
      publishedAt: formatDateTimeLocal(publishedAt),
    },
  });

  const errors = Object.values(state.errors).flat();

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

      <form action={formAction} noValidate>
        <input type="hidden" name="id" value={id} />
        <div className="mb-4">
          <label htmlFor="title" className="mb-1 block font-bold">
            タイトル
          </label>
          <input
            type="text"
            id="title"
            name="title"
            defaultValue={state.values.title}
            className={`w-full rounded border px-2 py-1 ${
              state.errors.title ? "border-red-600" : "border-gray-400"
            }`}
          />
          {state.errors.title?.map((error) => (
            <p key={error} className="mt-1 text-sm text-red-700">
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
            className={`w-full rounded border px-2 py-1 ${
              state.errors.body ? "border-red-600" : "border-gray-400"
            }`}
          />
          {state.errors.body?.map((error) => (
            <p key={error} className="mt-1 text-sm text-red-700">
              {error}
            </p>
          ))}
        </div>

        <div className="mb-4">
          <label htmlFor="publishedAt" className="mb-1 block font-bold">
            公開日時（空欄なら未公開）
          </label>
          <input
            type="datetime-local"
            id="publishedAt"
            name="publishedAt"
            defaultValue={state.values.publishedAt}
            className={`w-full rounded border px-2 py-1 ${
              state.errors.publishedAt ? "border-red-600" : "border-gray-400"
            }`}
          />
          {state.errors.publishedAt?.map((error) => (
            <p key={error} className="mt-1 text-sm text-red-700">
              {error}
            </p>
          ))}
        </div>

        <button
          type="submit"
          disabled={pending}
          className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
        >
          {pending ? "更新中..." : "更新する"}
        </button>
      </form>

      <p className="mt-4">
        <Link href={`/articles/${id}`} className="text-blue-600 underline">
          詳細へ戻る
        </Link>
      </p>
    </>
  );
}
