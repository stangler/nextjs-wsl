import { NextRequest, NextResponse } from "next/server";
import { updateArticle, deleteArticle } from "@/lib/articles-db";

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const body = await request.json();
  const article = await updateArticle(Number(id), {
    title: body.title,
    body: body.body,
    publishedAt: body.publishedAt ? new Date(body.publishedAt) : null,
  });
  return NextResponse.json({ message: `記事を更新しました: ID = ${id}`, data: article });
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const article = await deleteArticle(Number(id));
  return NextResponse.json({ message: `記事を削除しました: ID = ${id}`, data: article });
}
