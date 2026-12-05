"use client";

import Link from "next/link";
import { BLOG_STAY_ENGLISH_KEY, slugFromPath } from "@/lib/blogLanguage";
import { usePathname } from "next/navigation";

/**
 * "English | Deutsch" for the blog (Louis, 2026-12-05). One blog, two
 * languages: the switch keeps the reader on the SAME article. English posts
 * live at /blog/<slug>, their German versions at /de/blog/<slug>. A post with
 * no German version yet sends the reader to the German blog's front page,
 * which says so, rather than to a page that pretends.
 *
 * It only moves between the two pages. It never changes the app's own
 * language setting, so someone reading one German post does not find their
 * whole app switched. A post with no German version still gets its German
 * address, which says so and offers the English post (never English under a
 * German label).
 */
/** Remember the reader's own choice on this device: English stops the automatic move to German, Deutsch starts it again. */
function remember(stayEnglish: boolean) {
  try {
    if (stayEnglish) window.localStorage.setItem(BLOG_STAY_ENGLISH_KEY, "1");
    else window.localStorage.removeItem(BLOG_STAY_ENGLISH_KEY);
  } catch {
    // Blocked storage: the choice still applies to this page.
  }
}

export default function BlogLanguageSwitch({ language }: { language: "en" | "de" }) {
  const pathname = usePathname();
  const slug = slugFromPath(pathname);
  const englishHref = slug ? `/blog/${slug}` : "/blog";
  const germanHref = slug ? `/de/blog/${slug}` : "/de/blog";
  const base = "rounded-full px-2.5 py-1 text-xs font-black transition";
  return (
    <span className="inline-flex items-center gap-0.5 rounded-full border border-[#d6e0f0] bg-white p-0.5" role="group" aria-label="Language">
      <Link
        href={englishHref}
        onClick={() => remember(true)}
        hrefLang="en"
        lang="en"
        aria-current={language === "en" ? "true" : undefined}
        className={`${base} ${language === "en" ? "bg-[#0056fd] text-white" : "text-[#475569] hover:text-[#0056fd]"}`}
      >
        English
      </Link>
      <Link
        href={germanHref}
        onClick={() => remember(false)}
        hrefLang="de"
        lang="de"
        aria-current={language === "de" ? "true" : undefined}
        className={`${base} ${language === "de" ? "bg-[#0056fd] text-white" : "text-[#475569] hover:text-[#0056fd]"}`}
      >
        Deutsch
      </Link>
    </span>
  );
}
