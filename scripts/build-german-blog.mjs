// Builds the German blog from data/de/blog/<slug>.md (Louis's translated posts).
//
//   node scripts/build-german-blog.mjs
//
// Each file: a front-matter block (title, description, readTime) then the article
// as markdown. Writes two files so the home screen never downloads the articles:
//   lib/i18n/content/blogIndex.de.json   [{slug, title, description, readTime, image}]   (small)
//   lib/i18n/content/blog.de.json        { slug: markdown body }                         (read by /blog-de/<slug> only)
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const src = path.join(root, "data/de/blog");
const out = path.join(root, "lib/i18n/content");

// German banners, made for these posts (Louis, 2026-11-29): the same pictures with the title in German.
const IMAGES = {
  "who-created-god": "/blog-de/who-created-god.webp",
  "how-to-know-gods-will": "/blog-de/how-to-know-gods-will.webp",
  "are-all-sins-equal": "/blog-de/are-all-sins-equal.webp",
  "what-does-it-mean-to-fear-god": "/blog-de/what-does-it-mean-to-fear-god.webp",
};

const index = [];
const bodies = {};
let problems = 0;
for (const slug of Object.keys(IMAGES)) {
  const file = path.join(src, `${slug}.md`);
  if (!fs.existsSync(file)) {
    console.log(`  missing ${slug}`);
    problems += 1;
    continue;
  }
  const raw = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n").trim();
  const match = raw.match(/^---\n([\s\S]*?)\n---\n+([\s\S]*)$/);
  if (!match) {
    console.log(`  no front matter in ${slug}`);
    problems += 1;
    continue;
  }
  const meta = Object.fromEntries(
    match[1].split("\n").map((line) => {
      const i = line.indexOf(":");
      return [line.slice(0, i).trim(), line.slice(i + 1).trim().replace(/^["']|["']$/g, "")];
    }),
  );
  // Links to other posts would send a German reader to an English post: keep the words, drop the link.
  const body = match[2].trim().replace(/\[([^\]]+)\]\(\/blog\/[^)]*\)/g, "$1");
  if (!meta.title || !body) {
    console.log(`  empty title or body in ${slug}`);
    problems += 1;
    continue;
  }
  index.push({ slug, title: meta.title, description: meta.description || "", readTime: meta.readTime || "", image: IMAGES[slug] });
  bodies[slug] = body;
  console.log(`${slug}: ${body.split(/\s+/).length} words`);
}
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "blogIndex.de.json"), JSON.stringify(index));
fs.writeFileSync(path.join(out, "blog.de.json"), JSON.stringify(bodies));
if (problems) process.exitCode = 1;
