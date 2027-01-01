import Link from "next/link";
import MarketGuides from "@/components/insights/MarketGuides";
import { PageHero, JsonLd } from "@/components/ui/kit";
import { getBlogs, blogUrl, blogImage, blogDateTxt, blogIso, blogTxt } from "@/lib/blog";
import T, { Tx, ImageTx } from "@/components/T";
import { SITE_URL } from "@/lib/company";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = pageMeta({
  title: "Rwanda Business Blog and Investor Guides | Bonet Elite",
  description:
    "Articles and guides from Bonet Elite Services in Kigali on company registration, tax, hiring, work permits and investing in Rwanda.",
  path: "/blogs",
});

export default async function BlogsPage() {
  const posts = await getBlogs();
  const [first, ...rest] = posts;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Bonet Elite Services blog",
          url: `${SITE_URL}/blogs`,
          publisher: { "@id": `${SITE_URL}/#organization` },
          inLanguage: "en",
          blogPost: posts.map((b) => ({
            "@type": "BlogPosting",
            headline: b.title,
            url: `${SITE_URL}${blogUrl(b)}`,
            datePublished: blogIso(b.created_at),
          })),
        }}
      />
      <PageHero
        image="/assets/images/kiga1.jpeg"
        imageAlt={{ en: "Kigali skyline at dusk", fr: "Kigali au crépuscule", ch: "暮色中的基加利天际线" }}
        title={<T en="Blog and guides on doing business in Rwanda" fr="Blog et guides pour faire des affaires au Rwanda" ch="在卢旺达经商：博客与指南" />}
        lead={
          <T
            en="Articles from our Kigali office on company registration, tax, hiring and permits, and guides written for investors in each country."
            fr="Les articles de notre bureau de Kigali sur l'immatriculation, la fiscalité, le recrutement et les permis, et des guides rédigés pour les investisseurs de chaque pays."
            ch="基加利办公室撰写的公司注册、税务、招聘和许可文章，以及面向各国投资者的指南。"
          />
        }
        crumbs={[{ name: { en: "Home", fr: "Accueil", ch: "首页" }, href: "/" }, { name: { en: "Blog", fr: "Blog", ch: "博客" } }]}
      />

      <section className="bg-white py-14 md:py-20">
        <div className="container-x">
          <h2 className="h-display text-[1.75rem] sm:text-[2rem] md:text-[2.35rem]"><T en="Latest articles" fr="Derniers articles" ch="最新文章" /></h2>

          {first ? (
            <>
              <Link href={blogUrl(first)} className="group mt-10 grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-center md:gap-10">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[10px] bg-sand">
                  {blogImage(first) && (
                    <ImageTx src={blogImage(first)!} alt={blogTxt(first, "title")} fill priority sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
                  )}
                </div>
                <div>
                  <p className="text-[13.5px] text-ink-500">
                    <time dateTime={blogIso(first.created_at)}><Tx t={blogDateTxt(first.created_at)} /></time>
                  </p>
                  <h3 className="mt-2 font-display text-[1.45rem] font-semibold leading-snug text-ink-900 group-hover:text-gold-700 md:text-[1.7rem]"><Tx t={blogTxt(first, "title")} /></h3>
                  <p className="mt-3 text-[1rem] leading-relaxed text-ink-500"><Tx t={blogTxt(first, "description")} /></p>
                </div>
              </Link>

              <ul className="mt-12 border-t border-line">
                {rest.map((b) => (
                  <li key={b.id} className="border-b border-line">
                    <Link href={blogUrl(b)} className="group grid gap-5 py-7 sm:grid-cols-[200px_1fr] sm:items-center sm:gap-7">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-sand">
                        {blogImage(b) && <ImageTx src={blogImage(b)!} alt={blogTxt(b, "title")} fill sizes="(min-width: 640px) 200px, 100vw" className="object-cover" />}
                      </div>
                      <div>
                        <p className="text-[13.5px] text-ink-500">
                          <time dateTime={blogIso(b.created_at)}><Tx t={blogDateTxt(b.created_at)} /></time>
                        </p>
                        <h3 className="mt-1.5 font-display text-[1.15rem] font-semibold leading-snug text-ink-900 group-hover:text-gold-700"><Tx t={blogTxt(b, "title")} /></h3>
                        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-500"><Tx t={blogTxt(b, "description")} /></p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="mt-6 text-[15.5px] text-ink-500">
              <T
                en="The articles could not be loaded just now. The guides below are available."
                fr="Les articles n'ont pas pu être chargés pour le moment. Les guides ci-dessous sont disponibles."
                ch="文章暂时无法加载。您可以先阅读下方的指南。"
              />
            </p>
          )}
        </div>
      </section>

      <MarketGuides />
    </>
  );
}
