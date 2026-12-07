import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@/generated/prisma/client";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});

const basePrisma = new PrismaClient({ adapter });

const prisma = basePrisma.$extends({
  model: {
    article: {
      async published() {
        return basePrisma.article.findMany({
          where: {
            publishedAt: { not: null, lte: new Date() },
          },
          orderBy: { publishedAt: "desc" },
        });
      },
    },
  },
});

export { prisma };
