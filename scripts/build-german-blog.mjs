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
import { createHash } from "node:crypto";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const src = path.join(root, "data/de/blog");
const out = path.join(root, "lib/i18n/content");

// German banners, made for these posts (Louis, 2026-11-29): the same pictures with the title in German.
const IMAGES = {
  "who-created-god": "/blog-de/who-created-god.webp",
  "how-to-know-gods-will": "/blog-de/how-to-know-gods-will.webp",
  "are-all-sins-equal": "/blog-de/are-all-sins-equal.webp",
  "what-does-it-mean-to-fear-god": "/blog-de/what-does-it-mean-to-fear-god.webp",
  // These six still show their English banners; German banners replace them when Louis has made them.
  "names-of-god-meanings": "/names-of-god-meanings-banner-v2.jpg",
  "garden-of-eden-four-rivers": "/blog-banners/garden-of-eden-four-rivers.jpg",
  "genesis-1-explained": "/blog-banners/genesis-1-explained.jpg",
  "men-who-walked-with-god": "/blog-banners/men-who-walked-with-god.jpg",
  "genesis-2-explained": "/blog-banners/genesis-2-explained.jpg",
  "what-is-the-fruit-of-the-spirit": "/blog-banners/what-is-the-fruit-of-the-spirit.jpg",
  "moses": "/blog-banners/moses.jpg",
  "is-anxiety-a-sin": "/blog-banners/is-anxiety-a-sin.jpg",
  "who-is-leah": "/blog-banners/who-is-leah.jpg",
  "who-is-jezebel": "/blog-banners/who-is-jezebel.jpg",
  "a-simple-bible-highlighting-system": "/blog-banners/a-simple-bible-highlighting-system.jpg",
  "why-so-many-denominations": "/blog-banners/why-so-many-denominations.jpg",
  "what-does-the-bible-say-about-zodiac-signs": "/blog-banners/what-does-the-bible-say-about-zodiac-signs.jpg",
  "genesis-5-explained": "/blog-banners/genesis-5-explained.jpg",
  "biblical-numbers-meanings": "/blog-banners/biblical-numbers-meanings.jpg",
  "can-you-lose-your-salvation": "/blog-banners/can-you-lose-your-salvation.jpg",
};

// The German category name of each post (the English one is in lib/blogContent.ts).
const CATEGORY = {
  "who-created-god": "Bibel-Einblicke",
  "what-does-it-mean-to-fear-god": "Bibel-Einblicke",
  "how-to-know-gods-will": "Christliche Grundlagen",
  "are-all-sins-equal": "Christliche Grundlagen",
  "names-of-god-meanings": "Bibel-Einblicke",
  "garden-of-eden-four-rivers": "Bibel-Einblicke",
  "men-who-walked-with-god": "Bibel-Einblicke",
  "genesis-1-explained": "Verse erklärt",
  "genesis-2-explained": "Verse erklärt",
  "what-is-the-fruit-of-the-spirit": "Christliche Grundlagen",
  "moses": "Charakterstudien",
  "is-anxiety-a-sin": "Christliche Grundlagen",
  "who-is-leah": "Charakterstudien",
  "who-is-jezebel": "Charakterstudien",
  "a-simple-bible-highlighting-system": "Tipps fürs Bibelstudium",
  "why-so-many-denominations": "Christliche Grundlagen",
  "what-does-the-bible-say-about-zodiac-signs": "Christliche Grundlagen",
  "genesis-5-explained": "Verse erklärt",
  "biblical-numbers-meanings": "Bibel-Einblicke",
  "can-you-lose-your-salvation": "Christliche Grundlagen",
};

// REVIEW WORKFLOW. Each German post is translated once and saved in data/de/blog/<slug>.md.
// data/de/blog/reviewed.json records a fingerprint of the English page the translation was made
// from. When the English page changes, the fingerprint no longer matches and the post is listed as
// "English changed, German needs review":
//   node scripts/build-german-blog.mjs --check     list posts whose English changed
//   node scripts/build-german-blog.mjs --accept    after reviewing, mark all current versions as reviewed
const hashOf = (slug) => {
  const file = path.join(root, "app/blog", slug, "page.tsx");
  return fs.existsSync(file) ? createHash("sha1").update(fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n")).digest("hex").slice(0, 12) : "missing";
};
const reviewedFile = path.join(src, "reviewed.json");
const reviewed = fs.existsSync(reviewedFile) ? JSON.parse(fs.readFileSync(reviewedFile, "utf8")) : {};
const mode = process.argv[2];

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
  index.push({ slug, title: meta.title, description: meta.description || "", readTime: meta.readTime || "", image: IMAGES[slug], category: CATEGORY[slug] || "" });
  if (mode === "--accept") reviewed[slug] = hashOf(slug);
  else if (reviewed[slug] !== hashOf(slug)) console.log(`  REVIEW ${slug}: ${reviewed[slug] ? "the English changed since the German was reviewed" : "the German has not been marked reviewed yet"}`);
  bodies[slug] = body;
  console.log(`${slug}: ${body.split(/\s+/).length} words`);
}
if (mode === "--accept") fs.writeFileSync(reviewedFile, JSON.stringify(reviewed, null, 2));
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "blogIndex.de.json"), JSON.stringify(index));
fs.writeFileSync(path.join(out, "blog.de.json"), JSON.stringify(bodies));
if (problems) process.exitCode = 1;
