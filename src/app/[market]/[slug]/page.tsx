import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Clock, CalendarDays } from "lucide-react";
import { getMarket } from "@/content/insights/markets";
import { ALL_ARTICLES, articlesFor, articleUrl, artTxt, dateTxt, getArticle, hubTxt, serviceTxt, uiFor, uiTxt } from "@/content/insights";
import T, { Tx, ImageTx } from "@/components/T";
import Markdown, { headingsOf } from "@/components/insights/Markdown";
import { creditFor, LICENSE_URL } from "@/content/photo-credits";
import { Breadcrumbs, ButtonLink, WhatsAppButton, FaqList, JsonLd } from "@/components/ui/kit";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_ARTICLES.map((a) => ({ market: a.market, slug: a.slug }));
}

type Props = { params: Promise<{ market: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { market, slug } = await params;
  const a = getArticle(market, slug);
  const m = getMarket(market);
  if (!a || !m) return {};
  const url = `https://bonet.rw${articleUrl(a)}`;
  const image = `https://bonet.rw${a.image}`;
  return {
    title: { absolute: `${a.metaTitle} | Bonet Elite` },
    description: a.description,
    keywords: a.keywords,
    authors: [{ name: "Bonet Elite Services", url: "https://bonet.rw/about" }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: a.metaTitle,
      description: a.description,
      siteName: "Bonet Elite Services",
      locale: a.lang.replace("-", "_"),
      publishedTime: a.date,
      modifiedTime: a.updated ?? a.date,
      section: a.category,
      tags: a.keywords,
      images: [{ url: image, alt: a.imageAlt }],
    },
    twitter: { card: "summary_large_image", title: a.metaTitle, description: a.description, images: [image] },
  };
}

function Toc({ body }: { body: string }) {
  return (
    <ol className="mt-4 space-y-2.5">
      {headingsOf(body).map((h) => (
        <li key={h.id}>
          <a href={`#${h.id}`} className="block text-[14px] leading-snug text-ink-600 transition-colors hover:text-ink-900">{h.text}</a>
        </li>
      ))}
    </ol>
  );
}

export default async function ArticlePage({ params }: Props) {
  const { market, slug } = await params;
  const a = getArticle(market, slug);
  const m = getMarket(market);
  if (!a || !m) notFound();

  // The general guides follow the visitor's language; country guides keep their own
  const tr = a.tr;
  const ui = (key: string) => <Tx t={uiTxt(key, a.lang, !!tr)} />;
  const related = articlesFor(m.slug).filter((x) => x.slug !== a.slug).slice(0, 3);
  const url = `https://bonet.rw${articleUrl(a)}`;
  const words = a.body.split(/\s+/).length;
  const credit = creditFor(a.image);

  return (
    <article lang={tr ? undefined : a.lang} className="bg-white">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: a.title,
            description: a.description,
            image: [`https://bonet.rw${a.image}`],
            datePublished: a.date,
            dateModified: a.updated ?? a.date,
            inLanguage: a.lang,
            wordCount: words,
            articleSection: a.category,
            keywords: a.keywords.join(", "),
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            author: { "@type": "Organization", name: "Bonet Elite Services", url: "https://bonet.rw/about" },
            publisher: {
              "@type": "Organization",
              "@id": "https://bonet.rw/#organization",
              name: "Bonet Elite Services",
              logo: { "@type": "ImageObject", url: "https://bonet.rw/assets/images/bonet-logo.png" },
            },
            about: { "@type": "Country", name: "Rwanda" },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: uiFor(a.lang).home, item: "https://bonet.rw/" },
              { "@type": "ListItem", position: 2, name: m.hub.eyebrow, item: `https://bonet.rw/${m.slug}` },
              { "@type": "ListItem", position: 3, name: a.title, item: url },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: a.lang,
            mainEntity: a.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]}
      />

      {/* Header */}
      <header className="bg-white">
        <div className="container-x pb-10 pt-10 md:pb-12 md:pt-14">
          <Breadcrumbs items={[{ name: uiTxt("home", a.lang, !!tr), href: "/" }, { name: hubTxt(m, "eyebrow"), href: `/${m.slug}` }, { name: artTxt(a, "category") }]} />
          <div className="mt-8 max-w-[860px]">
            <h1 className="h-display text-[1.9rem] sm:text-[2.3rem] md:text-[2.75rem]"><Tx t={artTxt(a, "title")} /></h1>
            <p className="mt-5 max-w-3xl text-[1.08rem] leading-relaxed text-ink-500"><Tx t={artTxt(a, "description")} /></p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-ink-500">
              <span className="font-medium text-ink-700">{ui("by")}</span>
              <span className="flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" />{ui(a.updated ? "updated" : "published")} <time dateTime={a.updated ?? a.date}><Tx t={dateTxt(a.updated ?? a.date, a.lang, !!tr)} /></time></span>
              <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{a.readMinutes} {ui("min")}</span>
            </div>
          </div>
        </div>
        <div className="container-x">
          <figure>
            <div className="relative aspect-[16/8] overflow-hidden rounded-[10px] md:aspect-[16/7]">
              <ImageTx src={a.image} alt={artTxt(a, "imageAlt")} fill priority sizes="(min-width: 1240px) 1160px, 100vw" className="object-cover" />
            </div>
            {credit && (
              <figcaption className="mt-2 text-right text-[12px] text-ink-400">
                {ui("photo")} {credit.author} ·{" "}
                <a href={LICENSE_URL[credit.license]} target="_blank" rel="noopener noreferrer license" className="hover:text-ink-700">{credit.license}</a>
              </figcaption>
            )}
          </figure>
        </div>
        <div className="h-12 md:h-16" />
      </header>

      {/* Body */}
      <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-12 pb-20 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
        <div className="mx-auto w-full max-w-[720px] lg:mx-0">
          {tr ? (
            <T en={<Markdown source={a.body} />} fr={<Markdown source={tr.fr.body} />} ch={<Markdown source={tr.ch.body} />} />
          ) : (
            <Markdown source={a.body} />
          )}

          {/* Link to the matching service page, shown at every screen width */}
          <p className="mt-10 border-y border-line py-5 text-[15.5px] text-ink-600">
            {ui("service")}{ui("colon")}{" "}
            <Link href={a.service.href} className="font-semibold text-ink-900 underline decoration-gold-500 underline-offset-4 hover:text-gold-700">
              <Tx t={serviceTxt(a)} />
            </Link>
          </p>

          <section className="mt-16">
            <h2 className="text-[1.6rem] font-semibold text-ink-900">{ui("faq")}</h2>
            <FaqList className="mt-6" items={tr ? a.faqs.map((f, i) => ({ q: <Tx t={{ en: f.q, fr: tr.fr.faqs[i].q, ch: tr.ch.faqs[i].q }} />, a: <Tx t={{ en: f.a, fr: tr.fr.faqs[i].a, ch: tr.ch.faqs[i].a }} /> })) : a.faqs} />
          </section>

          <div className="mt-14 rounded-[10px] bg-ink-900 p-8 text-white md:p-10">
            <p className="font-display text-[1.4rem] font-semibold leading-snug">{ui("ctaTitle")}</p>
            <p className="mt-3 text-white/70">{ui("ctaLead")}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/contact">{ui("ctaPrimary")}</ButtonLink>
              <WhatsAppButton variant="ghost-light">WhatsApp</WhatsAppButton>
            </div>
          </div>

          <p className="mt-8 text-[13px] leading-relaxed text-ink-400">{ui("disclaimer")}</p>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-6">
            <nav aria-labelledby="on-this-page" className="border-l-2 border-line pl-5">
              <p id="on-this-page" className="font-display text-[14px] font-semibold text-ink-900">{ui("onPage")}</p>
              {tr ? <T en={<Toc body={a.body} />} fr={<Toc body={tr.fr.body} />} ch={<Toc body={tr.ch.body} />} /> : <Toc body={a.body} />}
            </nav>
            <Link href={a.service.href} className="card card-hover group block p-6">
              <p className="text-[13px] text-ink-500">{ui("service")}</p>
              <p className="mt-2 text-[1.05rem] font-semibold leading-snug text-ink-900 group-hover:text-gold-700"><Tx t={serviceTxt(a)} /></p>
              <span className="mt-4 inline-flex items-center gap-1.5 font-display text-[13px] font-semibold text-ink-900">
                {ui("ctaPrimary")} <ArrowRight className="h-3.5 w-3.5 text-gold-600" />
              </span>
            </Link>
          </div>
        </aside>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="border-t border-line bg-ivory py-16 md:py-20">
          <div className="container-x">
            <div className="mb-10 flex items-end justify-between gap-6">
              <h2 className="h-display text-[1.6rem] md:text-[2rem]">{ui("related")}</h2>
              <Link href={`/${m.slug}`} className="link-arrow hidden shrink-0 sm:inline-flex"><Tx t={hubTxt(m, "allLabel")} /><ArrowUpRight className="h-4 w-4" /></Link>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <Link key={r.slug} href={articleUrl(r)} className="group card card-hover overflow-hidden" lang={tr ? undefined : r.lang}>
                  <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                    <ImageTx src={r.image} alt={artTxt(r, "imageAlt")} fill sizes="(min-width: 768px) 380px, 100vw" className="object-cover" />
                  </div>
                  <div className="p-6">
                    <p className="text-[13px] font-medium text-gold-700"><Tx t={artTxt(r, "category")} /></p>
                    <h3 className="mt-2 text-[1.05rem] font-semibold leading-snug text-ink-900 group-hover:text-gold-700"><Tx t={artTxt(r, "title")} /></h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
