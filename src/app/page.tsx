import type { Metadata } from "next";
import HomePageClient, { type HomeBlog } from "./pageClient";
import { HOME_FAQS } from "@/content/home-faq";
import { getBlogs, blogSlug, blogTxt, blogDateTxt } from "@/lib/blog";
import { JsonLd } from "@/components/ui/kit";

const TITLE = "Company Registration and Investor Services in Rwanda | Bonet Elite";
const DESCRIPTION =
  "Kigali firm for foreign investors: company registration with RDB, investment certificates, work permits, payroll, recruitment and relocation. Written proposal in 48 hours.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "https://bonet.rw/" },
  openGraph: {
    type: "website",
    url: "https://bonet.rw/",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "https://bonet.rw/assets/images/bonet-og.png", width: 1200, height: 630, alt: "Bonet Elite Services, Kigali" }],
    siteName: "Bonet Elite Services",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://bonet.rw/assets/images/bonet-og.png"],
  },
};

export const revalidate = 3600;

export default async function HomePage() {
  // Latest posts, fetched on the server so the list is in the page source
  const blogs: HomeBlog[] = (await getBlogs()).slice(0, 3).map((b) => ({
    image: b.image || "",
    slug: blogSlug(b),
    title: blogTxt(b, "title"),
    created_at: b.created_at,
    date: blogDateTxt(b.created_at),
    summary: blogTxt(b, "description"),
  }));

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": "https://bonet.rw/#website",
            name: "Bonet Elite Services",
            url: "https://bonet.rw/",
            inLanguage: "en",
            publisher: { "@id": "https://bonet.rw/#organization" },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: HOME_FAQS.map((f) => ({
              "@type": "Question",
              name: f.q.en,
              acceptedAnswer: { "@type": "Answer", text: f.a.en },
            })),
          },
        ]}
      />
      <HomePageClient blogs={blogs} />
    </>
  );
}
