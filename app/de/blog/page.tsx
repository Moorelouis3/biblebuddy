import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BlogLanguageSwitch from "@/components/blog/BlogLanguageSwitch";
import index from "@/lib/i18n/content/blogIndex.de.json";

/**
 * The blog in German (Louis, 2026-12-05): the front page of /de/blog. One blog,
 * two languages: the same articles, translated one by one and saved once. Only
 * translated posts are listed; every other post still opens in English with a
 * clear note (see app/de/blog/[slug]).
 */

type Entry = { slug: string; title: string; description: string; readTime: string; image: string; category?: string };
const POSTS = index as Entry[];

export const metadata: Metadata = {
  title: "Bible Buddy Blog auf Deutsch",
  description: "Bibelstudium verständlich erklärt: Artikel von Bible Buddy auf Deutsch.",
  alternates: { canonical: "/de/blog", languages: { de: "/de/blog", en: "/blog", "x-default": "/blog" } },
  openGraph: { locale: "de_DE", title: "Bible Buddy Blog auf Deutsch", url: "/de/blog" },
};

export default function GermanBlogIndex() {
  return (
    <main lang="de" className="mx-auto max-w-3xl px-4 pb-16 pt-6 text-[var(--bb-text-primary,#111827)]">
      <div className="flex items-center justify-between gap-3">
        <Link href="/de" className="text-sm font-bold text-[var(--bb-accent,#0056FD)]">
          ← Bible Buddy
        </Link>
        <BlogLanguageSwitch language="de" />
      </div>
      <h1 className="mt-5 text-3xl font-black">Der Bible Buddy Blog</h1>
      <p className="mt-2 text-[var(--bb-text-secondary,#4b5563)]">
        Die Bibel verstehen, Schritt für Schritt. Diese Artikel gibt es schon auf Deutsch. Weitere folgen; alle anderen Artikel findest du
        <Link href="/blog" className="font-bold text-[var(--bb-accent,#0056FD)]"> auf Englisch</Link>.
      </p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {POSTS.map((post) => (
          <Link key={post.slug} href={`/de/blog/${post.slug}`} className="block overflow-hidden rounded-2xl border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="relative aspect-[1728/910] bg-[var(--bb-surface-soft,#eef2f7)]">
              <Image src={post.image} alt="" fill className="object-cover" sizes="(max-width: 640px) 100vw, 380px" />
            </div>
            <div className="p-4">
              {post.category ? <p className="text-[11px] font-black uppercase tracking-wide text-[var(--bb-accent,#0056FD)]">{post.category}</p> : null}
              <h2 className="mt-1 text-lg font-black leading-snug">{post.title}</h2>
              <p className="mt-1 text-xs font-semibold text-[var(--bb-text-muted,#6b7280)]">{post.readTime}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
