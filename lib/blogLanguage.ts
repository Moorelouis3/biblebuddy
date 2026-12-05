/** Shared by the blog's language switch and its automatic German redirect (Louis, 2026-12-05). */
export const BLOG_STAY_ENGLISH_KEY = "bb:blog-stay-english";

/** The post a blog address belongs to, in either language; null for the front page and category pages. */
export function slugFromPath(pathname: string | null): string | null {
  const match = /^\/(?:de\/)?blog\/([^/?#]+)\/?$/.exec(pathname ?? "");
  if (!match || match[1] === "category") return null;
  return match[1];
}
