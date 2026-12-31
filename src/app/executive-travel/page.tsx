import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServicePage from "@/components/ServicePage";
import RelatedGuides from "@/components/insights/RelatedGuides";
import { JsonLd } from "@/components/ui/kit";
import { EXECUTIVE_TRAVEL } from "@/content/services/executive-travel";
import { pageMeta, serviceJsonLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Business Travel in Rwanda: Hotels, Drivers, Permits | Bonet Elite",
  description:
    "Hotels, drivers, meeting schedules and gorilla permits for business visitors to Rwanda. 30-day visa on arrival; gorilla permit USD 1,500 per person.",
  path: "/executive-travel",
});

export default function ExecutiveTravelPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd(EXECUTIVE_TRAVEL, "Business travel")} />
      <ServicePage content={EXECUTIVE_TRAVEL}>
        <section id="travel-hospitality" className="border-t border-line bg-white py-10">
          <div className="container-x flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[15.5px] text-ink-600">Need only a hotel, a car or a tour? Send the request online.</p>
            <Link href="/Reservations" className="link-arrow shrink-0">
              Reservations
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </ServicePage>
      <RelatedGuides service="/executive-travel" />
    </>
  );
}
