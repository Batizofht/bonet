import type { ServiceContent } from "./types";

const DGIE = { name: "DGIE", url: "https://migration.gov.rw/our-services/permit/employment" };
const DGIE_GENERAL = { name: "DGIE", url: "https://migration.gov.rw/our-services/permit/general-information" };

/**
 * Classes, fees, validity and documents are those published on
 * migration.gov.rw (employment, business-investor, dependant and
 * general-information pages), read in December 2026.
 * English only until the text is approved; translations follow.
 */
export const WORK_PERMITS: ServiceContent = {
  path: "/work-permits-rwanda",
  image: "/assets/photos/kigali-cbd-2.jpg",
  imageAlt: "Office towers in central Kigali",
  crumb: "Work permits",
  title: "Work permits and residence permits in Rwanda",
  lead: "We prepare and file work permit applications with Rwanda's immigration directorate for foreign employees, investors and their families.",
  intro: [
    "A foreigner who works in Rwanda needs a temporary residence permit that allows employment. It is issued by the Directorate General of Immigration and Emigration (DGIE), and the class depends on who the person is: an employee sponsored by a company, a skilled worker in a shortage occupation, an investor, or a family member.",
    "Most refusals and delays come from the file, not from the rules: a police clearance that is too old, a diploma that has not been translated, or a contract that does not match the permit class. We check each document before it is submitted and file the application through IremboGov on your behalf.",
  ],
  facts: {
    heading: "Key figures",
    rows: [
      { label: "Issued by", value: "Directorate General of Immigration and Emigration", source: DGIE },
      { label: "Skilled worker permit (H1, H2)", value: "RWF 150,000", source: DGIE },
      { label: "Validity", value: "Up to three years (H1) or two years (H2)", source: DGIE },
      { label: "First application", value: "Within 15 days of arriving in Rwanda", source: DGIE_GENERAL },
      { label: "Dependant permit", value: "Half of the fee paid by the main applicant", source: { name: "DGIE", url: "https://migration.gov.rw/our-services/permit/dependant" } },
      { label: "East African Community citizens", value: "No fee for a resident permit", source: DGIE_GENERAL },
    ],
    note: "Checked in December 2026. DGIE does not refund the fee if an application is refused or withdrawn.",
  },
  table: {
    heading: "Which permit class applies",
    lead: "The classes foreign companies and investors use most, as listed by DGIE.",
    columns: ["Class", "Who it is for", "Fee and validity"],
    rows: [
      ["H1 Skilled worker", "A worker whose occupation is on Rwanda's Occupations in Demand List and who has the qualifications and experience for it.", "RWF 150,000, up to three years"],
      ["H2 Skilled worker, sponsored", "A qualified worker sponsored by an employer in Rwanda. This is the usual class for expatriate staff.", "RWF 150,000, up to two years"],
      ["Q1 Multinational staff", "An employee assigned to the Rwandan office of a multinational or regional company.", "RWF 150,000, one year"],
      ["Investor classes (A1, B1, F1, O1, W1, X1, Z1)", "An investor, by sector: mining, agriculture, manufacturing, hospitality, IT, transport and logistics, or any other sector.", "RWF 150,000, up to two years"],
      ["Investor renewal (classes ending 3-1)", "An investor who has already held a temporary permit twice. A tax clearance certificate from RRA is required.", "RWF 250,000, up to five years"],
      ["M2 Dependant", "The spouse or child of a temporary residence permit holder.", "Half of the main applicant's fee, same validity"],
    ],
    note: "DGIE lists further classes, for example for NGO staff (N2), journalists (H3) and semi-skilled workers from the region (H4).",
  },
  includes: {
    heading: "What we do for you",
    items: [
      { title: "Choosing the class", text: "We match the person's role, employer and qualifications to the right class before anything is filed, because a permit is tied to the class it was issued under." },
      { title: "Document check", text: "We review contracts, diplomas, CVs and police clearances against DGIE's list and arrange certified translations into English or French where needed." },
      { title: "Filing and follow-up", text: "We submit the application on IremboGov, pay the fee, answer DGIE's requests and collect the permit." },
      { title: "Families", text: "Dependant permits for spouses and children are filed together with the main application so that the validity dates match." },
      { title: "Renewals", text: "We track expiry dates and file renewals in time. DGIE allows five days after expiry to renew or leave without a penalty." },
      { title: "Investor permits", text: "For investors we first obtain the company registration and the RDB investment certificate that DGIE asks for." },
    ],
  },
  timeline: {
    heading: "How an application runs",
    steps: [
      { title: "Call and proposal", text: "A 30-minute call, then a written proposal that names the permit class, the documents and the costs.", time: "Within 48 hours" },
      { title: "Documents", text: "You send the documents on the list. Police clearances and translations are usually what takes longest.", time: "1 to 4 weeks, depending on your home country" },
      { title: "Arrival in Rwanda", text: "The person enters Rwanda on a visa. A first permit application must be filed within 15 days of arrival.", time: "15-day deadline" },
      { title: "Filing with DGIE", text: "We submit the complete file on IremboGov and pay the government fee.", time: "1 to 2 working days" },
      { title: "Decision", text: "DGIE reviews the file and issues the permit, or asks for more information.", time: "Set by DGIE" },
    ],
    note: "DGIE does not publish a fixed processing time. We give you the current waiting time when we send the proposal.",
  },
  documents: {
    heading: "Documents for an H2 permit",
    lead: "DGIE's list for a first application. Diplomas, police clearances and civil-status certificates must be officially translated into English or French.",
    items: [
      "Employment contract",
      "Recommendation letter from the employer",
      "Certified copies of academic certificates",
      "Detailed curriculum vitae",
      "Original police clearance from the country where the person lived for the previous six months",
      "For dependants: marriage certificate, birth certificates and a copy of the main applicant's permit",
    ],
  },
  links: {
    heading: "Official sources",
    items: [
      { label: "DGIE: employment permit classes, fees and requirements", url: "https://migration.gov.rw/our-services/permit/employment" },
      { label: "DGIE: investor permits", url: "https://migration.gov.rw/our-services/business-investor" },
      { label: "DGIE: dependant permits", url: "https://migration.gov.rw/our-services/permit/dependant" },
      { label: "DGIE: general information on permits", url: "https://migration.gov.rw/our-services/permit/general-information" },
      { label: "IremboGov: apply for a permit", url: "https://irembo.gov.rw" },
    ],
  },
  faqs: [
    {
      q: "How much does a work permit cost in Rwanda?",
      a: "DGIE charges RWF 150,000 for the skilled worker classes H1 and H2. Dependants pay half of the main applicant's fee, and citizens of East African Community countries do not pay for a resident permit.",
    },
    {
      q: "How long is a Rwandan work permit valid?",
      a: "An H1 permit is valid for up to three years and an H2 permit for up to two years. A Q1 permit for staff of a multinational is valid for one year. All can be renewed.",
    },
    {
      q: "Can I start working before the permit is issued?",
      a: "A first-time applicant has 15 days from arrival in Rwanda to apply for a residence permit. After that, DGIE applies penalties. We file within that period so that the application is on record.",
    },
    {
      q: "What is the difference between H1 and H2?",
      a: "H1 is for a skilled worker whose occupation is on the Occupations in Demand List. H2 is for a qualified worker sponsored by an employer in Rwanda, whatever the occupation. Most expatriate staff apply under H2.",
    },
    {
      q: "Do investors need a work permit?",
      a: "An investor who lives in Rwanda needs an investor residence permit. DGIE asks for the company's registration certificate and its RDB investment certificate, and advises investors to arrange a field visit with its inspection department before applying.",
    },
    {
      q: "Can my family come with me?",
      a: "Yes. A spouse and children apply for an M2 dependant permit, which has the same validity as the main permit and costs half of its fee. Applicants over 18 need their own police clearance.",
    },
  ],
  closing: {
    title: "Need a permit for yourself or your staff?",
    lead: "Tell us the nationality, the role and the planned arrival date. We reply with the permit class and the document list.",
  },
};
