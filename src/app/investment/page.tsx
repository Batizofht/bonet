import ServicePage from "@/components/ServicePage";
import RelatedGuides from "@/components/insights/RelatedGuides";
import { JsonLd } from "@/components/ui/kit";
import { INVESTMENT } from "@/content/services/investment";
import { pageMeta, serviceJsonLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Rwanda Investment Certificate and Tax Incentives | Bonet Elite",
  description:
    "How to get an RDB investment certificate in Rwanda: USD 500 fee, documents, and the 0%, 3% and 15% corporate tax rates for qualifying investments.",
  path: "/investment",
});

export default function InvestmentPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd(INVESTMENT, "Investment registration")} />
      <ServicePage content={INVESTMENT} />
      <RelatedGuides service="/investment" />
    </>
  );
}
