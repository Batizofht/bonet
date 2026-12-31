import FirstContact from "../../contact/firstcontact";
import ContactUs from "../../contact/contact";
import { JsonLd } from "@/components/ui/kit";
import { SITE_URL } from "@/lib/company";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Bonet Elite Services in Kigali: Book a 30-Minute Call",
  description:
    "Book a free 30-minute call with Bonet Elite Services in Kigali. Phone and WhatsApp +250 726 300 260. Open Monday to Friday 09:00 to 17:00, Saturday 10:00 to 15:00.",
  path: "/contact",
});

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: `${SITE_URL}/contact`,
  name: "Contact Bonet Elite Services",
  mainEntity: { "@id": `${SITE_URL}/#organization` },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <JsonLd data={contactJsonLd} />
      <FirstContact />
      <ContactUs />
    </div>
  );
}
