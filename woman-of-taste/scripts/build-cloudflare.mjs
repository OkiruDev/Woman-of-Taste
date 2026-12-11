import { readFile, writeFile } from "node:fs/promises";

const apiBase = new URL(process.env.VITE_BIZBRAIN_API_BASE_URL?.trim() || "https://bizbrain.okiru.app/api");
if (apiBase.protocol !== "https:" || apiBase.username || apiBase.password ||
    !["/api", "/api/"].includes(apiBase.pathname) || apiBase.search || apiBase.hash) {
  throw new Error("VITE_BIZBRAIN_API_BASE_URL must be an HTTPS URL ending in /api");
}

const output = new URL("../dist/public/", import.meta.url);
const worker = await readFile(new URL("../cloudflare/pages-worker.mjs", import.meta.url), "utf8");
await writeFile(new URL("_worker.js", output),
  `${worker}\nexport default createPagesWorker(${JSON.stringify(apiBase.origin)});\n`);
await writeFile(new URL("_routes.json", output), JSON.stringify({
  version: 1,
  include: ["/api", "/api/*", "/admin", "/admin/*"],
  exclude: [],
}, null, 2) + "\n");
// Wrangler loads the Worker as code and should upload only the website as static assets.
await writeFile(new URL(".assetsignore", output), "_worker.js\n_routes.json\n");
