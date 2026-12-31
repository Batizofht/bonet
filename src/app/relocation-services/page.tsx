import ServicePage from "@/components/ServicePage";
import RelatedGuides from "@/components/insights/RelatedGuides";
import { JsonLd } from "@/components/ui/kit";
import { RELOCATION } from "@/content/services/relocation";
import { pageMeta, serviceJsonLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Relocation to Kigali, Rwanda: Housing, Schools, Permits | Bonet Elite",
  description:
    "Moving to Kigali for work: housing, international schools, residence permits within 15 days of arrival, bank account and utilities, arranged by one team.",
  path: "/relocation-services",
});

export default function RelocationServicesPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd(RELOCATION, "Relocation services")} />
      <ServicePage content={RELOCATION} />
      <RelatedGuides service="/relocation-services" />
    </>
  );
}
