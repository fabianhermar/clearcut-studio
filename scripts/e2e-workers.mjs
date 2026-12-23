// Runs Playwright against the Cloudflare build (run `pnpm cf:build` first).
import { spawnSync } from "node:child_process";

const { status } = spawnSync("pnpm exec playwright test", {
  stdio: "inherit",
  shell: true,
  env: { ...process.env, E2E_TARGET: "workers" },
});
process.exit(status ?? 1);
