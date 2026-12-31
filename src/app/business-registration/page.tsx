import ServicePage from "@/components/ServicePage";
import RelatedGuides from "@/components/insights/RelatedGuides";
import { JsonLd } from "@/components/ui/kit";
import { BUSINESS_REGISTRATION } from "@/content/services/business-registration";
import { pageMeta, serviceJsonLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Company Registration in Rwanda: Cost and Timeline | Bonet Elite",
  description:
    "Register a company in Rwanda with RDB: no government fee, 100% foreign ownership, certificate in 1 to 2 working days. Tax, RSSB and bank account set-up included.",
  path: "/business-registration",
});

export default function BusinessRegistrationPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd(BUSINESS_REGISTRATION, "Company registration")} />
      <ServicePage content={BUSINESS_REGISTRATION} />
      <RelatedGuides service="/business-registration" />
    </>
  );
}
