import { execSync } from "child_process";
import { beforeAll } from "vitest";

// テスト用DBのセットアップ（一度だけ実行）
// NODE_ENV は Vitest が自動で "test" にするので、ここでは設定しない
beforeAll(() => {
  execSync("pnpm exec prisma migrate deploy", {
    env: { ...process.env, DATABASE_URL: "file:./test.db" },
    stdio: "ignore",
  });
});
