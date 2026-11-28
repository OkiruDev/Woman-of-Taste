import { copyFile, writeFile } from "node:fs/promises";

const admin = new URL("../dist/admin/", import.meta.url);
const publicSite = new URL("../dist/public/", import.meta.url);
const noIndex = "/*\n  X-Robots-Tag: noindex, nofollow\n";
await copyFile(new URL("admin.html", admin), new URL("index.html", admin));
await writeFile(new URL("robots.txt", admin), "User-agent: *\nDisallow: /\n");
await writeFile(new URL("_headers", admin), noIndex);
if (process.env.WOT_STATIC_NOINDEX === "1") {
  await writeFile(new URL("_headers", publicSite), noIndex);
}
