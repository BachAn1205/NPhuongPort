import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");

const [major, minor] = process.versions.node.split(".").map(Number);
const needsExperimentalRequireModule =
  (major === 22 && minor < 12) || (major === 20 && minor < 19);

const env = { ...process.env };
if (needsExperimentalRequireModule) {
  const existing = env.NODE_OPTIONS || "";
  if (!existing.includes("--experimental-require-module")) {
    env.NODE_OPTIONS = `${existing} --experimental-require-module`.trim();
  }
}

const child = spawn(process.execPath, [nextBin, ...process.argv.slice(2)], {
  stdio: "inherit",
  env,
});

for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => {
    if (!child.killed) {
      child.kill(sig);
    }
  });
}

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  } else {
    process.exit(code ?? 0);
  }
});
