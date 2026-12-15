import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const outDir = "out";
const siteUrl = "https://www.guidosantillan.com";

const expectedPages = ["404.html", "blog.html", "contact.html", "index.html", "privacy.html"];
const expectedSitemapUrls = [`${siteUrl}/`, `${siteUrl}/blog`, `${siteUrl}/contact`, `${siteUrl}/privacy`];
// Whole word: Next's own polyfill chunk contains core-js's `useSimple`.
const bannedText = ["\\bSimple\\b", "lorem ipsum", "Sign up", "Sign in", "Pricing", "Create Next App"];
// Case-insensitive only where the text is ours; framework JS is matched as written so common words in it don't trip.
const pageContent = /\.(html|txt|xml)$/;
const requiredText = {
  "index.html": [
    "<title>Guido Santillan · Software Engineer in Berlin, building AI products</title>",
    "Leveraging Technology to Build a",
    "About Me",
    "My Tech Stack",
    "My Goal",
    "Tools I Built for Myself",
    "Wanna talk?",
    "data-aos=",
    'href="/privacy"',
    'href="https://github.com/guidovini/blog-next"',
    `content="${siteUrl}/opengraph-image?`,
    '<link rel="icon" href="/icon.svg?',
  ],
  "contact.html": [
    'href="https://github.com/guidovini"',
    'href="https://www.linkedin.com/in/guidovini/"',
    'href="mailto:info@guidosantillan.com"',
    "Say hello",
  ],
  "privacy.html": ["Netlify", 'href="mailto:info@guidosantillan.com"', "Art. 77 GDPR"],
  "blog.html": ["Writing — coming soon"],
  "404.html": ['href="/"'],
};
const binaryFile = /(\.(png|jpe?g|gif|webp|avif|ico|woff2?|ttf|otf|mp4)|^opengraph-image)$/i;

function listFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? listFiles(path) : [path];
  });
}

// Next always emits _not-found.html next to 404.html; it is only allowed as an exact copy.
function isNextNotFoundCopy(file, files) {
  if (file !== "_not-found.html" || !files.includes("404.html")) return false;
  return readFileSync(join(outDir, file)).equals(readFileSync(join(outDir, "404.html")));
}

const errors = [];
const sameList = (a, b) => a.length === b.length && a.every((item, i) => item === b[i]);

const files = existsSync(outDir) ? listFiles(outDir).map((path) => relative(outDir, path)) : [];
if (!existsSync(outDir)) errors.push(`${outDir}/ is missing; run next build with output: "export"`);
else if (files.length === 0) errors.push(`${outDir}/ is empty`);

function resolvesToFile(href) {
  const path = href.split(/[?#]/)[0].replace(/^\/|\/$/g, "");
  if (path === "") return files.includes("index.html");
  return [path, `${path}.html`, join(path, "index.html")].some((candidate) => files.includes(candidate));
}

if (files.length > 0) {
  const pages = files.filter((file) => file.endsWith(".html") && !isNextNotFoundCopy(file, files)).sort();
  if (!sameList(pages, expectedPages)) {
    errors.push(`HTML pages are [${pages.join(", ")}], expected [${expectedPages.join(", ")}]`);
  }

  for (const file of ["robots.txt", "sitemap.xml", "opengraph-image", "icon.svg", "apple-icon.png", "favicon.ico"]) {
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
    const ids = new Set([...content.matchAll(/\sid="([^"]*)"/g)].map((match) => match[1]));
    for (const [, href] of content.matchAll(/\shref="(\/(?!\/)[^"]*|#[^"]*)"/g)) {
      const broken = href.startsWith("#") ? !ids.has(href.slice(1)) : !resolvesToFile(href);
      if (broken) errors.push(`${file} links to ${href}, which does not exist`);
    }
  }

  for (const file of files.filter((file) => !binaryFile.test(file))) {
    const content = readFileSync(join(outDir, file), "utf8");
    const flags = pageContent.test(file) ? "i" : "";
    for (const word of bannedText) {
      const match = content.match(new RegExp(word, flags));
      if (match) errors.push(`${file} contains template text "${match[0]}"`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Build check failed:\n${errors.map((error) => `  - ${error}`).join("\n")}`);
  process.exit(1);
}
console.log(
  `Build check passed: ${expectedPages.length} pages with their text, images and internal links, robots.txt, sitemap.xml, the social image and icons, no template text.`,
);
