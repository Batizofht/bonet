import AboutPageClient from "./pageClient";
import { JsonLd } from "@/components/ui/kit";
import { TEAM } from "@/content/team";
import { COMPANY, SITE_URL } from "@/lib/company";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Bonet Elite Services: Investor Services Firm in Kigali",
  description:
    "Bonet Elite Services Ltd was founded in Kigali in 2019. Meet the lawyer, finance and HR team that registers companies and handles permits for foreign investors.",
  path: "/about",
});

const teamJsonLd = TEAM.map((m) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: m.name,
  jobTitle: m.role.en,
  description: m.bio.en,
  image: `${SITE_URL}${m.image}`,
  sameAs: [m.linkedin],
  worksFor: { "@id": `${SITE_URL}/#organization`, name: COMPANY.name },
}));

export default function AboutPage() {
  return (
    <>
      <JsonLd data={teamJsonLd} />
      <AboutPageClient />
    </>
  );
}
