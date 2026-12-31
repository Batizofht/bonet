import type { MetadataRoute } from "next";
import { MARKETS } from "@/content/insights/markets";
import { ALL_ARTICLES, articleUrl } from "@/content/insights";
import { BUILD_DATE, SITE_URL } from "@/lib/company";
import { isPendingReview } from "@/lib/review";
import { API_BASE } from "@/lib/api";
import { slugify } from "@/slugify";

// Rebuilt every hour so a new blog post appears without a redeploy
export const revalidate = 3600;

type Freq = "weekly" | "monthly" | "yearly";

/** Every indexable page that is not a guide or a blog post */
const PAGES: { path: string; priority: number; freq: Freq }[] = [
  { path: "/", priority: 1.0, freq: "weekly" },
  { path: "/services", priority: 0.9, freq: "monthly" },
  { path: "/business-registration", priority: 0.9, freq: "monthly" },
  { path: "/investment", priority: 0.9, freq: "monthly" },
  { path: "/work-permits-rwanda", priority: 0.9, freq: "monthly" },
  { path: "/employer-of-record-rwanda", priority: 0.9, freq: "monthly" },
  { path: "/hr-recruitment", priority: 0.8, freq: "monthly" },
  { path: "/consulting", priority: 0.8, freq: "monthly" },
  { path: "/relocation-services", priority: 0.8, freq: "monthly" },
  { path: "/executive-travel", priority: 0.7, freq: "monthly" },
  { path: "/blogs", priority: 0.8, freq: "weekly" },
  { path: "/faq", priority: 0.7, freq: "monthly" },
  { path: "/about", priority: 0.7, freq: "monthly" },
  { path: "/contact", priority: 0.7, freq: "yearly" },
  { path: "/explore-rwanda", priority: 0.6, freq: "monthly" },
  { path: "/Reservations", priority: 0.4, freq: "monthly" },
  { path: "/gallery", priority: 0.3, freq: "yearly" },
  { path: "/photo-credits", priority: 0.1, freq: "yearly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // The date the site was last built, not "today": a sitemap that says every
  // page changed today, every day, is a signal search engines learn to ignore.
  const built = new Date(BUILD_DATE);

  const entries: MetadataRoute.Sitemap = [
    ...PAGES.filter((p) => !isPendingReview(p.path)).map((p) => ({
      url: `${SITE_URL}${p.path === "/" ? "" : p.path}`,
      lastModified: built,
      changeFrequency: p.freq,
      priority: p.priority,
    })),
    ...MARKETS.map((m) => ({
      url: `${SITE_URL}/${m.slug}`,
      lastModified: built,
      changeFrequency: "weekly" as const,
      priority: m.slug === "guides" ? 0.9 : 0.7,
    })),
    ...ALL_ARTICLES.map((a) => ({
      url: `${SITE_URL}${articleUrl(a)}`,
      lastModified: new Date(a.updated ?? a.date),
      changeFrequency: "monthly" as const,
      priority: a.market === "guides" ? 0.9 : 0.7,
      images: [`${SITE_URL}${a.image}`],
    })),
  ];

  try {
    const res = await fetch(`${API_BASE}/blogsitemap`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(10000),
    });
    if (res.ok) {
      const data = await res.json();
      const blogs = data?.data || data?.blogs || data;
      if (Array.isArray(blogs)) {
        for (const b of blogs) {
          if (!b?.title) continue;
          const changed = b.updated_at || b.created_at;
          entries.push({
            url: `${SITE_URL}/blog/${slugify(b.title)}`,
            lastModified: changed ? new Date(String(changed).replace(" ", "T")) : built,
            changeFrequency: "monthly",
            priority: 0.7,
          });
        }
      }
    }
  } catch {
    // The blog API was unreachable: publish the rest of the sitemap anyway
  }

  return entries;
}
