import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const outDir = "out";
const siteUrl = "https://www.guidosantillan.com";

const expectedPages = ["404.html", "blog.html", "contact.html", "index.html"];
const expectedSitemapUrls = [`${siteUrl}/`, `${siteUrl}/blog`, `${siteUrl}/contact`];
// Whole word: Next's own polyfill chunk contains core-js's `useSimple`.
const bannedText = [/\bSimple\b/, /lorem ipsum/i, /Sign up/, /Sign in/, /Pricing/, /Create Next App/];
const requiredText = {
  "index.html": [
    "<title>Guido Santillan | Software Engineer living in Berlin | ReactJS, TS, GraphQL</title>",
    "Leveraging Technology to Build a",
    "My Tech Stack",
    "My Goal",
    "Wanna talk?",
    "data-aos=",
  ],
  "contact.html": [
    'href="https://github.com/guidovini"',
    'href="https://www.linkedin.com/in/guidovini/"',
    'href="mailto:info@guidosantillan.com"',
  ],
  "blog.html": ["Writing — coming soon"],
  "404.html": ['href="/"'],
};
const binaryFile = /\.(png|jpe?g|gif|webp|avif|ico|woff2?|ttf|otf|mp4)$/i;

function listFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? listFiles(path) : [path];
  });
}

// Next always emits _not-found.html next to 404.html; it is only allowed as an exact copy.
function isNextNotFoundCopy(file) {
  if (file !== "_not-found.html" || !files.includes("404.html")) return false;
  return readFileSync(join(outDir, file)).equals(readFileSync(join(outDir, "404.html")));
}

const errors = [];
const sameList = (a, b) => a.length === b.length && a.every((item, i) => item === b[i]);

let files = [];
try {
  files = listFiles(outDir).map((path) => relative(outDir, path));
} catch {
  errors.push(`${outDir}/ is missing; run next build with output: "export"`);
}

if (files.length > 0) {
  const pages = files.filter((file) => file.endsWith(".html") && !isNextNotFoundCopy(file)).sort();
  if (!sameList(pages, expectedPages)) {
    errors.push(`HTML pages are [${pages.join(", ")}], expected [${expectedPages.join(", ")}]`);
  }

  for (const file of ["robots.txt", "sitemap.xml"]) {
    if (!files.includes(file)) errors.push(`${file} is missing`);
  }

  if (files.includes("sitemap.xml")) {
    const sitemap = readFileSync(join(outDir, "sitemap.xml"), "utf8");
    const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]).sort();
    if (!sameList(urls, expectedSitemapUrls)) {
      errors.push(`sitemap lists [${urls.join(", ")}], expected [${expectedSitemapUrls.join(", ")}]`);
    }
  }

  for (const [file, texts] of Object.entries(requiredText)) {
    if (!files.includes(file)) continue;
    const content = readFileSync(join(outDir, file), "utf8");
    for (const text of texts) {
      if (!content.includes(text)) errors.push(`${file} is missing "${text}"`);
    }
  }

  for (const file of pages) {
    const content = readFileSync(join(outDir, file), "utf8");
    for (const [, src] of content.matchAll(/<img[^>]*\ssrc="(\/[^"]+)"/g)) {
      if (!files.includes(src.slice(1))) errors.push(`${file} shows ${src}, which is not in ${outDir}/`);
    }
  }

  for (const file of files.filter((file) => !binaryFile.test(file))) {
    const content = readFileSync(join(outDir, file), "utf8");
    for (const pattern of bannedText) {
      const match = content.match(pattern);
      if (match) errors.push(`${file} contains template text "${match[0]}"`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Build check failed:\n${errors.map((error) => `  - ${error}`).join("\n")}`);
  process.exit(1);
}
console.log(
  `Build check passed: ${expectedPages.length} pages with their text and images, robots.txt, sitemap.xml, no template text.`,
);
