import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MARKETS } from "@/content/insights/markets";
import { articlesFor, articleUrl, artTxt } from "@/content/insights";
import T, { Tx } from "@/components/T";

/**
 * Server-rendered list of the market guides, used on /blogs so every
 * guide is linked from the blog index in the initial HTML.
 */
export default function MarketGuides() {
  return (
    <section className="border-t border-line bg-white py-16 md:py-24">
      <div className="container-x">
        <div className="mb-10 max-w-3xl md:mb-12">
          <h2 className="h-display text-[1.75rem] sm:text-[2rem] md:text-[2.35rem]"><T en="Guides by topic and by country" fr="Guides par thème et par pays" ch="按主题和国家分类的指南" /></h2>
          <p className="lead mt-4">
            <T
              en="Guides on Rwandan rules, and guides written for investors in the United States, the United Kingdom, France, Europe, Germany and Belgium."
              fr="Des guides sur les règles rwandaises, et des guides rédigés pour les investisseurs des États-Unis, du Royaume-Uni, de France, d'Europe, d'Allemagne et de Belgique."
              ch="卢旺达法规指南，以及为美国、英国、法国、欧洲、德国和比利时投资者撰写的指南。"
            />
          </p>
        </div>
        <div className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {MARKETS.map((m) => (
            <div key={m.slug}>
              <Link href={`/${m.slug}`} className="group flex items-center justify-between border-b-2 border-ink-900 pb-3">
                <span>
                  <span className="block font-display text-[1.1rem] font-semibold text-ink-900 group-hover:text-gold-700"><Tx t={m.label} /></span>
                </span>
                <ArrowRight className="h-4 w-4 text-gold-600" />
              </Link>
              <ul>
                {articlesFor(m.slug).map((a) => (
                  <li key={a.slug} lang={a.tr ? undefined : a.lang}>
                    <Link href={articleUrl(a)} className="block border-b border-line py-3 text-[14.5px] leading-snug text-ink-600 transition-colors hover:text-ink-900">
                      <Tx t={artTxt(a, "title")} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
