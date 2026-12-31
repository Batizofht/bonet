import ServicePage from "@/components/ServicePage";
import RelatedGuides from "@/components/insights/RelatedGuides";
import { JsonLd } from "@/components/ui/kit";
import { CONSULTING } from "@/content/services/consulting";
import { pageMeta, serviceJsonLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Business Plans and Feasibility Studies in Rwanda | Bonet Elite",
  description:
    "Business plans, feasibility studies, financial models and project reviews for companies investing in Rwanda, built on Rwandan tax rates and payroll costs.",
  path: "/consulting",
});

export default function ConsultingPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd(CONSULTING, "Business consulting")} />
      <ServicePage content={CONSULTING} />
      <RelatedGuides service="/consulting" />
    </>
  );
}
