import { NextRequest, NextResponse } from "next/server";
import { createArticle } from "@/lib/articles-db";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const article = await createArticle({
    title: body.title,
    body: body.body,
    publishedAt: body.publishedAt ? new Date(body.publishedAt) : null,
  });
  return NextResponse.json({ message: "記事を保存しました", data: article });
}
