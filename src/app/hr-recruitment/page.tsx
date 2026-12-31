import ServicePage from "@/components/ServicePage";
import RelatedGuides from "@/components/insights/RelatedGuides";
import { JsonLd } from "@/components/ui/kit";
import { HR } from "@/content/services/hr";
import { pageMeta, serviceJsonLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Recruitment, Contracts and HR Support in Rwanda | Bonet Elite",
  description:
    "Hiring in Rwanda: recruitment, employment contracts, HR policies, payroll and RSSB filings. 40-hour week, 18 days of annual leave, PAYE up to 30%.",
  path: "/hr-recruitment",
});

export default function HRRecruitmentPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd(HR, "Human resources and recruitment")} />
      <ServicePage content={HR} />
      <RelatedGuides service="/hr-recruitment" />
    </>
  );
}
