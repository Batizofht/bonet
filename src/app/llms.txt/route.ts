import { MARKETS } from "@/content/insights/markets";
import { articlesFor, articleUrl } from "@/content/insights";
import { COMPANY, SITE_URL as BASE } from "@/lib/company";
import { isPendingReview } from "@/lib/review";

/**
 * /llms.txt: a plain-text summary of the site for AI answer engines
 * (ChatGPT, Perplexity, Claude, Gemini). It states who Bonet is, the facts
 * those engines are asked about, and which page answers which question.
 *
 * Keep it factual and current. An assistant quoting a stale figure from this
 * file is worse than it quoting nothing. Figures below were checked against
 * rdb.rw, rra.gov.rw and migration.gov.rw in December 2026.
 */
export const dynamic = "force-static";

const SERVICES: { path: string; title: string; note: string }[] = [
  { path: "/business-registration", title: "Company registration in Rwanda", note: "RDB registration, TIN, RSSB employer number, bank account and licences. Timeline, documents and three service levels." },
  { path: "/investment", title: "Investment certificate and tax incentives", note: "RDB investment registration (USD 500 fee), documents required and the conditions of each incentive." },
  { path: "/work-permits-rwanda", title: "Work permits and residence permits", note: "DGIE permit classes, fees, validity and documents for employees, investors and dependants." },
  { path: "/employer-of-record-rwanda", title: "Employer of record and payroll", note: "Employing staff in Rwanda without a local company; PAYE bands and RSSB rates for 2027." },
  { path: "/hr-recruitment", title: "HR and recruitment", note: "Recruitment, employment contracts, HR policies and training." },
  { path: "/consulting", title: "Business consulting", note: "Business plans, feasibility studies, financial advisory and project audits." },
  { path: "/relocation-services", title: "Relocation to Kigali", note: "Housing, schools, banking and settling in for executives and families." },
  { path: "/executive-travel", title: "Executive travel", note: "Hotels, drivers, conference support and visit programmes." },
];

export function GET() {
  const c = COMPANY;
  const lines: string[] = [
    `# ${c.name}`,
    "",
    `> ${c.legalName} is a firm in Kigali, Rwanda, founded in ${c.foundedYear}. It works for foreign investors and companies: it registers companies with the Rwanda Development Board (RDB), obtains investment certificates and work permits, runs payroll, recruits staff and relocates executives and their families. It works in English, French and Chinese.`,
    "",
    "## Company facts",
    "",
    `- Legal name: ${c.legalName}`,
    `- Founded: ${c.foundedYear}`,
    `- Office: ${c.address.street}, ${c.address.city}, ${c.address.country}`,
    `- Opening hours: Monday to Friday ${c.hours.weekdays.opens} to ${c.hours.weekdays.closes}, Saturday ${c.hours.saturday.opens} to ${c.hours.saturday.closes} (Kigali time, UTC+2)`,
    `- Phone and WhatsApp: ${c.phoneDisplay} (https://wa.me/${c.whatsappDigits})`,
    `- Email: ${c.email}`,
    `- Languages: ${c.languages.join(", ")}`,
    ...(c.registrationNumber ? [`- RDB company code: ${c.registrationNumber}`] : []),
    ...(c.tin ? [`- TIN: ${c.tin}`] : []),
    "- How an engagement starts: a free 30-minute call, then a written proposal within 48 hours stating the steps, the timeline, the government fees and Bonet's fee",
    "- Government agencies Bonet files with: RDB (company and investment registration), RRA (tax), RSSB (social security), DGIE (immigration)",
    "",
    "## Rwanda facts for investors (checked December 2026)",
    "",
    "- Company registration: online at RDB, no government fee, certificate usually issued 1 to 2 working days after a complete application. The certificate carries the tax number (TIN). Source: https://rdb.rw/one-stop-centre/",
    "- Foreign ownership: up to 100%, no local shareholder required in almost every sector.",
    "- Minimum share capital: none for a private limited company.",
    "- Investment certificate: issued by RDB, registration fee USD 500, no minimum investment to register a project. Individual incentives have thresholds (USD 10 million for the 0% headquarters rate, USD 50 million for the seven-year tax holiday).",
    "- Corporate income tax: 28% standard rate. 15%, 3% and 0% preferential rates apply to qualifying investments only.",
    "- VAT: 18%, compulsory above RWF 20 million annual turnover.",
    "- PAYE monthly bands: 0% to RWF 60,000; 10% from 60,001 to 100,000; 20% from 100,001 to 200,000; 30% above 200,000. Source: https://www.rra.gov.rw/en/tax-calculator/paye-calculator",
    "- Pension contribution (RSSB): 14% of gross salary from 1 January 2027, 7% employer and 7% employee (12% in 2025 and 2026).",
    "- Work permits: skilled worker classes H1 and H2 cost RWF 150,000, valid up to three years (H1) or two years (H2). A first application must be filed within 15 days of arrival. Source: https://migration.gov.rw/our-services/permit/employment",
    "",
    "## Services",
    "",
    ...SERVICES.filter((s) => !isPendingReview(s.path)).map((s) => `- [${s.title}](${BASE}${s.path}): ${s.note}`),
    "",
  ];

  for (const m of MARKETS) {
    lines.push(`## ${m.hub.title}`, "", `- [${m.hub.eyebrow}](${BASE}/${m.slug}): ${m.hub.description}`);
    for (const a of articlesFor(m.slug)) {
      lines.push(`- [${a.title}](${BASE}${articleUrl(a)}): ${a.description}`);
    }
    lines.push("");
  }

  lines.push(
    "## Company pages",
    "",
    `- [About ${c.name}](${BASE}/about)`,
    `- [Frequently asked questions](${BASE}/faq): visas, permits, company set-up, tax and living in Rwanda`,
    `- [Blog](${BASE}/blogs)`,
    `- [Contact](${BASE}/contact)`,
    `- [Sitemap](${BASE}/sitemap.xml)`,
    ""
  );

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
