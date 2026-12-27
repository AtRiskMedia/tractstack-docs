// The product links to a few pages here by address. Its list is read from the package
// beside this repository; the build fails when a page on it is missing or is a draft.
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const here = (path) => fileURLToPath(new URL(path, import.meta.url));
const list = here(
  "../../astro-tractstack/templates/src/constants/pressLinks.ts",
);

if (!existsSync(list)) {
  console.log("Product links not checked: astro-tractstack is not beside this repository.");
  process.exit(0);
}

const links = [
  ...readFileSync(list, "utf-8").matchAll(/'https:\/\/tractstack\.org(\/[^']*)'/g),
].map((match) => match[1]);
const wrong = links.flatMap((link) => {
  const [path, anchor] = link.split("#");
  const slug = path.replace(/^\/|\/$/g, "");
  const file = [`${slug}.md`, `${slug}.mdx`, `${slug}/index.md`]
    .map((name) => here(`../src/content/docs/${name}`))
    .find((name) => existsSync(name));
  if (!file) return [`${link}: there is no such page`];
  const text = readFileSync(file, "utf-8");
  if (/^draft:\s*true\s*$/m.test(text.split("\n---")[0])) {
    return [`${link}: the page is marked as a draft, so it is not on the site`];
  }
  const headings = [...text.matchAll(/^#{2,6}\s+(.+)$/gm)].map((match) =>
    match[1]
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s-]/gu, "")
      .trim()
      .replace(/\s/g, "-"),
  );
  return anchor && !headings.includes(anchor)
    ? [`${link}: the page has no such heading`]
    : [];
});

if (links.length === 0) wrong.push("no links were found in the product's list");
if (wrong.length > 0) {
  console.error(`Links in the product that lead nowhere:\n${wrong.join("\n")}`);
  process.exit(1);
}
console.log(`${links.length} links from the product lead to a page.`);
