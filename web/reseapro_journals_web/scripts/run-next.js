const { spawn } = require("node:child_process");

const [command, appEnv = "production", port] = process.argv.slice(2);
const allowedCommands = new Set(["dev", "build", "start"]);

if (!allowedCommands.has(command)) {
  console.error("Usage: node scripts/run-next.js <dev|build|start> [dev|test|production] [port]");
  process.exit(1);
}

const args = command === "start"
  ? [".next/standalone/server.js"]
  : [require.resolve("next/dist/bin/next"), command];

if (command === "dev" && port) args.push("--port", port);
if (command === "build") args.push("--webpack");
if (command === "start" && port) {
  const { existsSync } = require("node:fs");
  if (!existsSync(args[0])) {
    console.error("Standalone server not found. Run the matching npm run build:* command first.");
    process.exit(1);
  }
}

const child = spawn(process.execPath, args, {
  stdio: "inherit",
  env: {
    ...process.env,
    NEXT_PUBLIC_APP_ENV: appEnv,
    NEXT_PUBLIC_PDP_AUTH_ENV: appEnv,
    ...(command === "start" ? { HOSTNAME: "localhost", PORT: port || "3000" } : {}),
  },
});

child.on("error", (error) => {
  console.error(`Could not start Next.js: ${error.message}`);
  process.exitCode = 1;
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.exitCode = 1;
  } else {
    process.exitCode = code ?? 1;
  }
});
