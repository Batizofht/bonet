import Image from "next/image";
import Link from "next/link";
import MarketGuides from "@/components/insights/MarketGuides";
import { PageHero, JsonLd } from "@/components/ui/kit";
import { getBlogs, blogUrl, blogImage, blogDate, blogIso, blogDescription } from "@/lib/blog";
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
        imageAlt="Kigali skyline at dusk"
        title="Blog and guides on doing business in Rwanda"
        lead="Articles from our Kigali office on company registration, tax, hiring and permits, and guides written for investors in each country."
        crumbs={[{ name: "Home", href: "/" }, { name: "Blog" }]}
      />

      <section className="bg-white py-14 md:py-20">
        <div className="container-x">
          <h2 className="h-display text-[1.75rem] sm:text-[2rem] md:text-[2.35rem]">Latest articles</h2>

          {first ? (
            <>
              <Link href={blogUrl(first)} className="group mt-10 grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-center md:gap-10">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[10px] bg-sand">
                  {blogImage(first) && (
                    <Image src={blogImage(first)!} alt={first.title} fill priority sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
                  )}
                </div>
                <div>
                  <p className="text-[13.5px] text-ink-500">
                    <time dateTime={blogIso(first.created_at)}>{blogDate(first.created_at)}</time>
                  </p>
                  <h3 className="mt-2 font-display text-[1.45rem] font-semibold leading-snug text-ink-900 group-hover:text-gold-700 md:text-[1.7rem]">{first.title}</h3>
                  <p className="mt-3 text-[1rem] leading-relaxed text-ink-500">{blogDescription(first)}</p>
                </div>
              </Link>

              <ul className="mt-12 border-t border-line">
                {rest.map((b) => (
                  <li key={b.id} className="border-b border-line">
                    <Link href={blogUrl(b)} className="group grid gap-5 py-7 sm:grid-cols-[200px_1fr] sm:items-center sm:gap-7">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-sand">
                        {blogImage(b) && <Image src={blogImage(b)!} alt={b.title} fill sizes="(min-width: 640px) 200px, 100vw" className="object-cover" />}
                      </div>
                      <div>
                        <p className="text-[13.5px] text-ink-500">
                          <time dateTime={blogIso(b.created_at)}>{blogDate(b.created_at)}</time>
                        </p>
                        <h3 className="mt-1.5 font-display text-[1.15rem] font-semibold leading-snug text-ink-900 group-hover:text-gold-700">{b.title}</h3>
                        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-500">{blogDescription(b)}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="mt-6 text-[15.5px] text-ink-500">The articles could not be loaded just now. The guides below are available.</p>
          )}
        </div>
      </section>

      <MarketGuides />
    </>
  );
}
