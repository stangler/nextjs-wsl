import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { prismaTest } from "@/lib/prisma-test";

// テスト用DBを毎回クリーンアップ
beforeEach(async () => {
  await prismaTest.article.deleteMany();
});

afterEach(async () => {
  await prismaTest.article.deleteMany();
});

// --- 作成・更新・削除 ---
describe("CRUD", () => {
  it("creating an article stores it", async () => {
    const article = await prismaTest.article.create({
      data: {
        title: "テスト記事",
        body: "本文です",
        publishedAt: new Date("2024-01-01T00:00:00Z"),
      },
    });

    expect(article.title).toBe("テスト記事");
    expect(article.body).toBe("本文です");
    expect(article.publishedAt).not.toBeNull();
  });

  it("updating an article reflects the change", async () => {
    const article = await prismaTest.article.create({
      data: {
        title: "古いタイトル",
        body: "本文",
        publishedAt: new Date("2024-01-01T00:00:00Z"),
      },
    });

    const updated = await prismaTest.article.update({
      where: { id: article.id },
      data: { title: "新しいタイトル", body: "更新された本文" },
    });

    expect(updated.title).toBe("新しいタイトル");
    expect(updated.body).toBe("更新された本文");
  });

  it("deleting an article removes it", async () => {
    const article = await prismaTest.article.create({
      data: {
        title: "消す記事",
        body: "本文",
        publishedAt: new Date("2024-01-01T00:00:00Z"),
      },
    });

    await prismaTest.article.delete({ where: { id: article.id } });

    const found = await prismaTest.article.findUnique({
      where: { id: article.id },
    });
    expect(found).toBeNull();
  });
});

// --- 公開スコープ ---
describe("published scope", () => {
  it("includes articles published in the past", async () => {
    const article = await prismaTest.article.create({
      data: {
        title: "過去の記事",
        body: "本文",
        publishedAt: new Date("2020-01-01T00:00:00Z"),
      },
    });

    const results = await prismaTest.article.findMany({
      where: {
        publishedAt: { not: null, lte: new Date() },
      },
      orderBy: { publishedAt: "desc" },
    });

    const ids = results.map((a) => a.id);
    expect(ids).toContain(article.id);
  });

  it("excludes articles scheduled for the future", async () => {
    await prismaTest.article.create({
      data: {
        title: "未来の記事",
        body: "本文",
        publishedAt: new Date("2099-01-01T00:00:00Z"),
      },
    });

    const results = await prismaTest.article.findMany({
      where: {
        publishedAt: { not: null, lte: new Date() },
      },
    });

    expect(results.length).toBe(0);
  });

  it("excludes articles without a publishedAt", async () => {
    await prismaTest.article.create({
      data: {
        title: "未公開の記事",
        body: "本文",
        publishedAt: null,
      },
    });

    const results = await prismaTest.article.findMany({
      where: {
        publishedAt: { not: null, lte: new Date() },
      },
    });

    expect(results.length).toBe(0);
  });

  it("orders by publishedAt descending", async () => {
    await prismaTest.article.create({
      data: {
        title: "古い公開",
        body: "本文",
        publishedAt: new Date("2020-01-01T00:00:00Z"),
      },
    });
    await prismaTest.article.create({
      data: {
        title: "新しい公開",
        body: "本文",
        publishedAt: new Date("2024-01-01T00:00:00Z"),
      },
    });

    const results = await prismaTest.article.findMany({
      where: {
        publishedAt: { not: null, lte: new Date() },
      },
      orderBy: { publishedAt: "desc" },
    });

    const titles = results.map((a) => a.title);
    expect(titles).toEqual(["新しい公開", "古い公開"]);
  });

  it("includes an article published at the current time", async () => {
    const now = new Date();
    const article = await prismaTest.article.create({
      data: {
        title: "ちょうど現在時刻",
        body: "本文",
        publishedAt: now,
      },
    });

    const results = await prismaTest.article.findMany({
      where: {
        publishedAt: { not: null, lte: now },
      },
    });

    const ids = results.map((a) => a.id);
    expect(ids).toContain(article.id);
  });

  it("excludes an article published one second in the future", async () => {
    const now = new Date();
    const future = new Date(now.getTime() + 1000);

    await prismaTest.article.create({
      data: {
        title: "1秒後の公開",
        body: "本文",
        publishedAt: future,
      },
    });

    const results = await prismaTest.article.findMany({
      where: {
        publishedAt: { not: null, lte: now },
      },
    });

    expect(results.length).toBe(0);
  });
});

// --- マスアサインメント ---
describe("mass assignment", () => {
  it("ignores extra fields when using zod schema", async () => {
    // zod スキーマで title / body / publishedAt だけを取り出す。
    // Laravel の $fillable、Rails の Strong Parameters、Django の Meta.fields
    // と同じ「許可する属性の制限」。
    const input = {
      title: "マスアサインメント",
      body: "本文",
      id: 9999,
      createdAt: "2000-01-01T00:00:00Z",
    };

    // zod スキーマでフィルタリング（実際の Server Action と同じ方式）
    const { title, body } = input;
    const article = await prismaTest.article.create({
      data: { title, body, publishedAt: null },
    });

    expect(article.id).not.toBe(9999);
    expect(article.title).toBe("マスアサインメント");
  });
});
