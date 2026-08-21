import { execSync } from "node:child_process";

const url = process.env.DATABASE_URL || "";

if (!url || url.includes("USER:PASSWORD")) {
  console.log("Skipping prisma db push (DATABASE_URL missing or placeholder)");
  process.exit(0);
}

console.log("Applying Prisma schema (db push)...");
execSync("npx prisma db push --skip-generate", { stdio: "inherit" });
