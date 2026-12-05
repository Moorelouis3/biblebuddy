"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { readAppLanguage } from "@/lib/i18n/language";
import germanIndex from "@/lib/i18n/content/blogIndex.de.json";
import { BLOG_STAY_ENGLISH_KEY, slugFromPath } from "@/lib/blogLanguage";

/**
 * German readers get the German blog by themselves (Louis, 2026-12-05).
 *
 * Mounted on every English blog page. When the reader's app language is
 * German (a German account, a German phone, or someone who arrived through
 * biblebuddy.de, which saves German on the way in) and the post has a German
 * version, the page moves to /de/blog/<slug>. The blog front page moves to
 * /de/blog the same way. Posts with no German version stay in English; they
 * are never swapped for a notice the reader did not ask for.
 *
 * The reader's choice wins: pressing "English" in the blog's language switch
 * remembers that on this device (see BlogLanguageSwitch), and from then on
 * this does nothing until they press "Deutsch" again.
 *
 * Done in the browser, not by looking at request headers, so search engines
 * (which send no language) always see the English page at its English address.
 */
const TRANSLATED = new Set((germanIndex as Array<{ slug: string }>).map((post) => post.slug));

export default function BlogAutoLanguage() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    let stay = false;
    try {
      stay = window.localStorage.getItem(BLOG_STAY_ENGLISH_KEY) === "1";
    } catch {
      stay = false;
    }
    if (stay || readAppLanguage() !== "de") return;
    if (pathname === "/blog") {
      router.replace("/de/blog");
      return;
    }
    const slug = slugFromPath(pathname);
    if (slug && TRANSLATED.has(slug)) router.replace(`/de/blog/${slug}`);
  }, [pathname, router]);

  return null;
}
