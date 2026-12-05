import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import BlogLanguageSwitch from "@/components/blog/BlogLanguageSwitch";
import { BLOG_ARTICLES } from "@/lib/blogContent";
import index from "@/lib/i18n/content/blogIndex.de.json";
import bodies from "@/lib/i18n/content/blog.de.json";

/**
 * A blog post in German (Louis, 2026-12-05). ONE blog, two languages: the
 * English article keeps its address (/blog/<slug>), its German version lives
 * here (/de/blog/<slug>), and the two point at each other for search engines.
 * German versions are translated once, saved in data/de/blog and built into
 * lib/i18n/content by scripts/build-german-blog.mjs; nothing is translated
 * when a page opens.
 *
 * A post with no German version yet says so, in German, and offers the
 * English one. It never shows English under a German heading.
 */

type Entry = { slug: string; title: string; description: string; readTime: string; image: string; category?: string };
const POSTS = index as Entry[];
const BODIES = bodies as Record<string, string>;

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) {
    // Not translated: do not offer search engines a thin page.
    return { title: "Nur auf Englisch verfügbar – Bible Buddy", robots: { index: false, follow: true } };
  }
  return {
    title: `${post.title} – Bible Buddy`,
    description: post.description,
    alternates: { canonical: `/de/blog/${slug}`, languages: { de: `/de/blog/${slug}`, en: `/blog/${slug}`, "x-default": `/blog/${slug}` } },
    openGraph: { title: post.title, description: post.description, locale: "de_DE", images: [post.image] },
  };
}

export default async function GermanBlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  const body = BODIES[slug];

  if (!post || !body) {
    const english = BLOG_ARTICLES.find((article) => article.slug === slug);
    if (!english) notFound();
    return (
      <main lang="de" className="mx-auto max-w-2xl px-4 pb-16 pt-6 text-[var(--bb-text-primary,#111827)]">
        <div className="flex items-center justify-between gap-3">
          <Link href="/de/blog" className="text-sm font-bold text-[var(--bb-accent,#0056FD)]">
            ← Blog auf Deutsch
          </Link>
          <BlogLanguageSwitch language="de" />
        </div>
        <h1 className="mt-6 text-2xl font-black leading-tight">{english.title}</h1>
        <p className="mt-4 rounded-2xl border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] p-4 font-bold">
          Dieser Artikel ist derzeit nur auf Englisch verfügbar.
        </p>
        <Link
          href={`/blog/${slug}`}
          className="mt-4 inline-block rounded-full bg-[var(--bb-accent,#0056FD)] px-5 py-2.5 text-sm font-black text-white"
        >
          Englische Version lesen
        </Link>
      </main>
    );
  }

  return (
    <main lang="de" className="mx-auto max-w-2xl px-4 pb-16 pt-6 text-[var(--bb-text-primary,#111827)]">
      <div className="flex items-center justify-between gap-3">
        <Link href="/de/blog" className="text-sm font-bold text-[var(--bb-accent,#0056FD)]">
          ← Blog auf Deutsch
        </Link>
        <BlogLanguageSwitch language="de" />
      </div>
      <div className="relative mt-4 aspect-[1728/910] overflow-hidden rounded-2xl bg-[var(--bb-surface-soft,#eef2f7)]">
        <Image src={post.image} alt="" fill priority className="object-cover" sizes="(max-width: 672px) 100vw, 672px" />
      </div>
      {post.category ? <p className="mt-4 text-xs font-black uppercase tracking-wide text-[var(--bb-accent,#0056FD)]">{post.category}</p> : null}
      <h1 className="mt-2 text-3xl font-black leading-tight">{post.title}</h1>
      <p className="mt-2 text-sm font-semibold text-[var(--bb-text-muted,#6b7280)]">{post.readTime}</p>

      <article
        className="mt-6 space-y-4 text-[17px] leading-relaxed [&_blockquote]:rounded-xl [&_blockquote]:border-l-4 [&_blockquote]:border-[var(--bb-accent,#0056FD)] [&_blockquote]:bg-[var(--bb-surface-soft,#f3f6fb)] [&_blockquote]:px-4 [&_blockquote]:py-2 [&_blockquote]:italic [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-black [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-black [&_li]:ml-5 [&_li]:list-disc [&_strong]:font-black"
        style={{ hyphens: "auto" }}
      >
        <ReactMarkdown>{body}</ReactMarkdown>
      </article>

      <div className="mt-10 rounded-2xl border border-[var(--bb-card-border,#dbe7f4)] bg-[var(--bb-card,#ffffff)] p-5 text-center">
        <p className="font-black">Die Bibel verstehen, Tag für Tag.</p>
        <p className="mt-1 text-sm text-[var(--bb-text-secondary,#4b5563)]">Bible Buddy ist kostenlos.</p>
        <Link href="/signup" className="mt-3 inline-block rounded-full bg-[var(--bb-accent,#0056FD)] px-5 py-2.5 text-sm font-black text-white">
          Kostenlos starten
        </Link>
      </div>
    </main>
  );
}
