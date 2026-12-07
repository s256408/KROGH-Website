// Builds the site into /dist, ready to upload anywhere.
//
// The site already works without building (just open index.html), but this
// step writes your band name, description and share image into the page's
// <head>. That makes Google results and link previews on Facebook, Messenger,
// Slack etc. show your band instead of a blank card.
//
// Run with:  npm run build      (or: node scripts/build.mjs)
// Needs Node.js 18 or newer. No packages to install.

import { readFile, writeFile, rm, mkdir, cp, readdir } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "dist");
const SKIP = new Set(["dist", "node_modules", "scripts", ".git", ".github", "Dockerfile", ".dockerignore", "netlify.toml", "vercel.json", "LICENSE", "package.json", "package-lock.json", "README.md", ".gitignore"]);

// 1. Read content.js
const source = await readFile(join(root, "content.js"), "utf8");
const sandbox = { window: {} };
try {
  vm.runInNewContext(source, sandbox, { filename: "content.js" });
} catch (err) {
  console.error("\n✖ content.js has an error, so the site can't be built:\n");
  console.error("  " + err.message);
  const line = String(err.stack).match(/content\.js:(\d+)/);
  if (line) console.error("  Look around line " + line[1] + " for a missing comma, quote or bracket.\n");
  process.exit(1);
}
const band = sandbox.window.BAND;
if (!band || !band.name) {
  console.error("✖ content.js must set window.BAND with at least a name.");
  process.exit(1);
}

// 2. Copy the site into dist/
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const entry of await readdir(root)) {
  if (SKIP.has(entry)) continue;
  await cp(join(root, entry), join(out, entry), { recursive: true });
}

// 3. Write the <head> tags
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const site = (band.siteUrl || "").replace(/\/+$/, "");
const abs = (p) => (!p ? "" : /^https?:/.test(p) ? p : site ? `${site}/${p.replace(/^\.?\//, "")}` : p);
const title = band.name + (band.tagline ? " | " + band.tagline : "");
const desc = band.description || band.tagline || "";
const image = abs(band.shareImage || band.hero?.image);

const sameAs = (band.social || []).map((s) => s.url).filter((u) => /^https?:/.test(u));
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  name: band.name,
  description: desc || undefined,
  url: site || undefined,
  image: image || undefined,
  foundingLocation: band.location ? { "@type": "Place", name: band.location } : undefined,
  sameAs: sameAs.length ? sameAs : undefined,
};

const tags = [
  `<title>${esc(title)}</title>`,
  `<meta name="description" content="${esc(desc)}">`,
  `<meta property="og:type" content="website">`,
  `<meta property="og:title" content="${esc(title)}">`,
  `<meta property="og:description" content="${esc(desc)}">`,
  site && `<meta property="og:url" content="${esc(site)}/">`,
  site && `<link rel="canonical" href="${esc(site)}/">`,
  image && `<meta property="og:image" content="${esc(image)}">`,
  `<meta name="twitter:card" content="${image ? "summary_large_image" : "summary"}">`,
  `<meta name="theme-color" content="${esc(band.theme?.colors?.background || { newsprint: "#dde0da", moss: "#13291f" }[band.theme?.preset] || "#1a1c4b")}">`,
  `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>`,
].filter(Boolean).map((t) => "  " + t).join("\n");

const indexPath = join(out, "index.html");
let html = await readFile(indexPath, "utf8");
html = html.replace(/<!-- META:START[\s\S]*?<!-- META:END -->/, `<!-- META:START (generated from content.js) -->\n${tags}\n  <!-- META:END -->`);
html = html.replace(/<html lang="[^"]*">/, `<html lang="${esc((band.locale || "en").split("-")[0])}">`);
await writeFile(indexPath, html);

console.log(`✔ Built "${band.name}" into dist/`);
if (!site || /example\.com/.test(site)) {
  console.log("  Tip: set siteUrl in content.js to your real address so link previews show your share image.");
}
