const { cpSync, existsSync, mkdirSync } = require("node:fs");
const { join } = require("node:path");

const standaloneDir = join(process.cwd(), ".next", "standalone");
const staticDir = join(process.cwd(), ".next", "static");
const standaloneNextDir = join(standaloneDir, ".next");

if (!existsSync(join(standaloneDir, "server.js"))) {
  console.error("Standalone server was not generated. Confirm output: 'standalone' is enabled in next.config.ts.");
  process.exit(1);
}

mkdirSync(standaloneNextDir, { recursive: true });

if (existsSync(staticDir)) {
  cpSync(staticDir, join(standaloneNextDir, "static"), { recursive: true });
}

const publicDir = join(process.cwd(), "public");
if (existsSync(publicDir)) {
  cpSync(publicDir, join(standaloneDir, "public"), { recursive: true });
}

console.log("Prepared .next/standalone with static and public assets.");
