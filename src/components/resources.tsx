"use client";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { slugify } from "../../slugify";
import { MARKETS } from "@/content/insights/markets";
import type { HomeBlog } from "@/app/pageClient";

/**
 * Latest blog posts and the guide hubs. The posts arrive from the server
 * page, so the titles and links are in the HTML that search engines read.
 */
export default function Blog({ blogs }: { blogs: HomeBlog[] }) {
  const { i18n } = useTranslation();
  const L = (en: string, fr: string, ch: string) => (i18n.language === "fr" ? fr : i18n.language === "ch" ? ch : en);

  const fmt = (d: string) => {
    const date = new Date(d.replace(" ", "T"));
    return isNaN(date.getTime()) ? "" : date.toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" });
  };

  return (
    <section className="border-t border-line bg-white py-16 md:py-24">
      <div className="container-x">
        <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <h2 className="h-display max-w-2xl text-[1.75rem] sm:text-[2rem] md:text-[2.35rem]">
            {L("From our blog", "Sur notre blog", "博客文章")}
          </h2>
          <Link href="/blogs" className="link-arrow shrink-0">
            {L("All articles", "Tous les articles", "全部文章")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {blogs.length > 0 && (
          <div className="grid gap-8 md:grid-cols-3">
            {blogs.map((post) => (
              <article key={post.title}>
                <Link href={`/blog/${slugify(post.title)}`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] bg-sand">
                    <Image
                      src={`https://api.bonet.rw/bonetBackend/public/${post.image}`}
                      alt={post.title}
                      fill
                      sizes="(min-width: 768px) 380px, 100vw"
                      className="object-cover"
                    />
                  </div>
                  {post.created_at && fmt(post.created_at) && (
                    <p className="mt-5 text-[13px] text-ink-500">
                      <time dateTime={post.created_at.slice(0, 10)}>{fmt(post.created_at)}</time>
                    </p>
                  )}
                  <h3 className="mt-2 text-[1.12rem] font-semibold leading-snug text-ink-900 transition-colors group-hover:text-gold-700">
                    {post.title}
                  </h3>
                  {post.summary && <p className="mt-3 text-[15px] leading-relaxed text-ink-500 line-clamp-3">{post.summary}</p>}
                </Link>
              </article>
            ))}
          </div>
        )}

        <div className={blogs.length > 0 ? "mt-14 border-t border-line pt-10" : ""}>
          <h3 className="text-[1.15rem] font-semibold text-ink-900">
            {L("Guides by topic and by country", "Guides par thème et par pays", "按主题和国家分类的指南")}
          </h3>
          <ul className="mt-5 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {MARKETS.map((m) => (
              <li key={m.slug}>
                <Link href={`/${m.slug}`} className="flex items-center justify-between border-b border-line py-3.5 text-[15px] font-medium text-ink-800 transition-colors hover:text-gold-700">
                  {m.hub.eyebrow}
                  <ArrowRight className="h-4 w-4 text-gold-600" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
