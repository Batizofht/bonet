import type { Metadata } from "next";
import { SITE_URL, COMPANY } from "@/lib/company";
import { isPendingReview } from "@/lib/review";
import { en, type ServiceContent } from "@/content/services/types";

const OG_IMAGE = `${SITE_URL}/assets/images/bonet-og.png`;

/**
 * Metadata for a page: one canonical address on bonet.rw (no www), matching
 * Open Graph and Twitter cards. Pages still waiting for review are marked
 * noindex here, so the rule cannot be forgotten page by page.
 */
export function pageMeta({
  title,
  description,
  path,
  image,
  type = "website",
}: {
  /** Shown as written. Keep under about 60 characters. */
  title: string;
  /** 140 to 160 characters */
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const url = `${SITE_URL}${path === "/" ? "/" : path}`;
  const img = image ? (image.startsWith("http") ? image : `${SITE_URL}${image}`) : OG_IMAGE;
  const hidden = isPendingReview(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    ...(hidden ? { robots: { index: false, follow: false } } : {}),
    openGraph: { type, url, title, description, siteName: COMPANY.name, images: [{ url: img }] },
    twitter: { card: "summary_large_image", site: "@BonetPJ", title, description, images: [img] },
  };
}

/** Service + FAQ + breadcrumb structured data for a service page, built from its content */
export function serviceJsonLd(c: ServiceContent, serviceType: string) {
  const url = `${SITE_URL}${c.path}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: en(c.title),
      serviceType,
      description: en(c.lead),
      url,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: { "@type": "Country", name: "Rwanda" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
        { "@type": "ListItem", position: 3, name: en(c.crumb), item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faqs.map((f) => ({
        "@type": "Question",
        name: en(f.q),
        acceptedAnswer: { "@type": "Answer", text: en(f.a) },
      })),
    },
  ];
}
