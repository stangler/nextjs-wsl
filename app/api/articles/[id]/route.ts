import { NextRequest, NextResponse } from 'next/server';

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const body = await request.json();
  return NextResponse.json({ message: `記事を更新しました: ID = ${id}`, data: body });
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  return NextResponse.json({ message: `記事を削除しました: ID = ${id}` });
}
