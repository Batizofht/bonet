import ServicesClient, { type ServiceSummary } from "./ServicesClient";
import { JsonLd } from "@/components/ui/kit";
import { SERVICES } from "@/content/services";
import { en } from "@/content/services/types";
import { SITE_URL } from "@/lib/company";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Services for Foreign Investors in Rwanda | Bonet Elite",
  description:
    "Company registration, investment certificates, recruitment, payroll, relocation and business travel in Rwanda, handled by one team in Kigali.",
  path: "/services",
});

const listJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: SERVICES.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: en(s.title),
    url: `${SITE_URL}${s.path}`,
  })),
};

// Only what the list shows. Importing SERVICES in the client file sent the full text of
// every service page, in three languages, to each visitor.
const summaries: ServiceSummary[] = SERVICES.map(({ path, image, title, lead }) => ({ path, image, title, lead }));

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={listJsonLd} />
      <ServicesClient services={summaries} />
    </>
  );
}
