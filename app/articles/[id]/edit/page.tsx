interface ArticlesEditPageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateStaticParams() {
  return [{ id: '1' }];
}

export default async function ArticlesEditPage({ params }: ArticlesEditPageProps) {
  const { id } = await params;
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">記事編集フォーム: ID = {id}</h1>
    </main>
  );
}
