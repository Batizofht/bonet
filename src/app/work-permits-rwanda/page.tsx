import ServicePage from "@/components/ServicePage";
import { JsonLd } from "@/components/ui/kit";
import { WORK_PERMITS } from "@/content/services/work-permits";
import { pageMeta, serviceJsonLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Rwanda Work Permits: Classes, Fees and Documents | Bonet Elite",
  description:
    "Work and residence permits in Rwanda: H1 and H2 skilled worker classes, investor and dependant permits, DGIE fees from RWF 150,000 and the 15-day filing rule.",
  path: "/work-permits-rwanda",
});

export default function WorkPermitsPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd(WORK_PERMITS, "Work permit and immigration services")} />
      <ServicePage content={WORK_PERMITS} />
    </>
  );
}
