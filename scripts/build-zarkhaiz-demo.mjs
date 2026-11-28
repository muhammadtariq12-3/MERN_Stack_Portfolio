// Zarkhaiz Pakistan ka frontend build karke portfolio ke andar live demo ke liye rakhta hai.
// Chalane ka tareeqa (internet chahiye):  npm run demo:zarkhaiz
// Optional: backend ka deployed link:      ZARKHAIZ_API_URL=https://your-backend.onrender.com npm run demo:zarkhaiz
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const client = join(root, "projects", "zarkhaiz", "client");
const out = join(root, "client", "public", "demos", "zarkhaiz", "app");
const run = (cmd, args, env = {}) => {
  const r = spawnSync(cmd, args, { cwd: client, stdio: "inherit", shell: process.platform === "win32", env: { ...process.env, ...env } });
  if (r.status !== 0) { console.error("\nFailed: " + cmd + " " + args.join(" ")); process.exit(r.status || 1); }
};

if (!existsSync(join(client, "node_modules"))) run("npm", ["install"]);
const env = process.env.ZARKHAIZ_API_URL ? { VITE_API_URL: process.env.ZARKHAIZ_API_URL } : {};
run("npm", ["run", "build", "--", "--base=/demos/zarkhaiz/app/"], env);

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(client, "dist"), out, { recursive: true });
writeFileSync(join(out, "built.json"), JSON.stringify({ ok: true, builtAt: new Date().toISOString() }));
console.log("\nDone. Zarkhaiz demo is ready at /demos/zarkhaiz/app/  (restart the portfolio and open the project page).");
