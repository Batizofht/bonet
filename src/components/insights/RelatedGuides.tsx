import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ALL_ARTICLES, articleUrl, artTxt } from "@/content/insights";
import type { Article } from "@/content/insights/types";
import T, { Tx, ImageTx } from "@/components/T";
import { getMarket } from "@/content/insights/markets";

/**
 * Server-rendered links from a service page to the market guides about
 * that service (matched on the guide's `service.href`). Builds internal
 * links in both directions between service pages and guides.
 *
 * English shows every match. French and Chinese visitors see only the
 * guides they can read: the translated ones, and for French those written
 * for France and Belgium.
 */
export default function RelatedGuides({ service, limit = 6 }: { service: string; limit?: number }) {
  const all = ALL_ARTICLES.filter((a) => a.service.href === service);
  return (
    <T
      en={<GuideCards guides={all.slice(0, limit)} />}
      fr={<GuideCards guides={all.filter((a) => a.tr || a.lang.startsWith("fr")).slice(0, limit)} />}
      ch={<GuideCards guides={all.filter((a) => a.tr).slice(0, limit)} />}
    />
  );
}

function GuideCards({ guides }: { guides: Article[] }) {
  if (!guides.length) return null;

  return (
    <section className="border-t border-line bg-white py-16 md:py-20">
      <div className="container-x">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="h-display text-[1.6rem] md:text-[2rem]"><T en="Guides on this topic" fr="Guides sur ce sujet" ch="相关指南" /></h2>
          </div>
          <Link href="/blogs" className="link-arrow shrink-0"><T en="All guides" fr="Tous les guides" ch="全部指南" /><ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((a) => (
            <Link key={`${a.market}-${a.slug}`} href={articleUrl(a)} className="card card-hover group flex flex-col overflow-hidden">
              <div className="relative aspect-[16/9] bg-sand">
                <ImageTx src={a.image} alt={artTxt(a, "imageAlt")} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[13px] font-medium text-gold-700"><Tx t={getMarket(a.market)!.label} /></p>
                <h3 lang={a.tr ? undefined : a.lang} className="mt-2 text-[1.02rem] font-semibold leading-snug text-ink-900 group-hover:text-gold-700"><Tx t={artTxt(a, "title")} /></h3>
                <p className="mt-auto pt-4 text-[13px] text-ink-500">{a.readMinutes} <T en="min" fr="min" ch="分钟" /></p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
