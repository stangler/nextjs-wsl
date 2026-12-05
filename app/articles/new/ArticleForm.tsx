"use client";

import { useActionState } from "react";

import { createArticle, type ArticleFormState } from "./actions";

const initialState: ArticleFormState = {
  errors: {},
  values: { title: "", body: "" },
  saved: false,
};

export default function ArticleForm() {
  const [state, formAction, pending] = useActionState(createArticle, initialState);

  const errors = Object.values(state.errors).flat();

  if (state.saved) {
    return <p>記事を保存しました</p>;
  }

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

      {/* noValidate: ブラウザの検証を止めて、Server Action の検証結果を表示する */}
      <form action={formAction} noValidate>
        <div className="mb-4">
          <label htmlFor="title" className="mb-1 block font-bold">
            タイトル
          </label>
          <input
            type="text"
            id="title"
            name="title"
            defaultValue={state.values.title}
            aria-invalid={state.errors.title ? true : undefined}
            aria-describedby={state.errors.title ? "title-error" : undefined}
            className={`w-full rounded border px-2 py-1 ${
              state.errors.title ? "border-red-600" : "border-gray-400"
            }`}
          />
          {state.errors.title?.map((error) => (
            <p key={error} id="title-error" className="mt-1 text-sm text-red-700">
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
            aria-invalid={state.errors.body ? true : undefined}
            aria-describedby={state.errors.body ? "body-error" : undefined}
            className={`w-full rounded border px-2 py-1 ${
              state.errors.body ? "border-red-600" : "border-gray-400"
            }`}
          />
          {state.errors.body?.map((error) => (
            <p key={error} id="body-error" className="mt-1 text-sm text-red-700">
              {error}
            </p>
          ))}
        </div>

        <button
          type="submit"
          disabled={pending}
          className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
        >
          {pending ? "保存中..." : "保存する"}
        </button>
      </form>
    </>
  );
}
