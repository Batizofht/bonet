import ServicePage from "@/components/ServicePage";
import { JsonLd } from "@/components/ui/kit";
import { EMPLOYER_OF_RECORD } from "@/content/services/employer-of-record";
import { pageMeta, serviceJsonLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Employer of Record and Payroll in Rwanda | Bonet Elite",
  description:
    "Employ staff in Rwanda without a local company, or outsource payroll: contracts, PAYE, RSSB and the 2027 pension rate of 14%, handled by a Kigali team.",
  path: "/employer-of-record-rwanda",
});

export default function EmployerOfRecordPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd(EMPLOYER_OF_RECORD, "Employer of record and payroll")} />
      <ServicePage content={EMPLOYER_OF_RECORD} />
    </>
  );
}
