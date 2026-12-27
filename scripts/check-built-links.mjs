// Looks through the built site for links to pages and headings that are not in it.
// Run it after a build.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const dist = fileURLToPath(new URL("../dist", import.meta.url));
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
const pages = new Map(
  walk(dist)
    .filter((path) => path.endsWith(".html"))
    .map((path) => [path, readFileSync(path, "utf-8")]),
);
const wrong = new Set();
for (const [page, html] of pages) {
  const from = page.slice(dist.length);
  for (const [, href] of html.matchAll(/<a[^>]*\shref="([^"]+)"/g)) {
    if (!href.startsWith("/") && !href.startsWith("#")) continue;
    const [path, anchor] = href.replace(/&amp;/g, "&").split("#");
    const target = path
      ? [join(dist, path, "index.html"), join(dist, path)].find(
          (file) => existsSync(file) && statSync(file).isFile(),
        )
      : page;
    if (!target) wrong.add(`${from}: ${href}`);
    else if (anchor && !pages.get(target)?.includes(`id="${anchor}"`)) {
      wrong.add(`${from}: ${href} (no such heading)`);
    }
  }
}
console.log([...wrong].join("\n") || `No broken links in ${pages.size} pages.`);
process.exit(wrong.size > 0 ? 1 : 0);
