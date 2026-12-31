/**
 * Company facts used across the site (footer, structured data, llms.txt).
 * Change a fact here and every page that shows it stays in agreement.
 */

export const SITE_URL = "https://bonet.rw";

export const COMPANY = {
  name: "Bonet Elite Services",
  legalName: "Bonet Elite Services Ltd",
  /** The one founding year shown everywhere. Years in business are never written as a number. */
  foundedYear: 2019,
  /** RDB company code and RRA TIN. Leave empty until confirmed; the footer shows them only when set. */
  registrationNumber: "",
  tin: "",
  email: "info@bonet.rw",
  phoneDisplay: "+250 726 300 260",
  phoneE164: "+250726300260",
  whatsappDigits: "250726300260",
  address: {
    street: "Masaka, Dubai Port Road",
    city: "Kigali",
    country: "Rwanda",
    countryCode: "RW",
  },
  /** Matches the Google Business listing */
  hours: {
    weekdays: { opens: "09:00", closes: "17:00" },
    saturday: { opens: "10:00", closes: "15:00" },
  },
  languages: ["English", "French", "Chinese"],
  socials: [
    "https://www.facebook.com/profile.php?id=61579396603309",
    "https://www.instagram.com/bonet_elite_services_ltd/",
    "https://x.com/BonetPJ",
    "https://www.linkedin.com/company/108662677/",
  ],
} as const;

/** Government bodies Bonet files with, with their official sites */
export const AGENCIES = [
  {
    short: "RDB",
    name: "Rwanda Development Board",
    role: "Company registration and investment certificates",
    url: "https://rdb.rw",
  },
  {
    short: "RRA",
    name: "Rwanda Revenue Authority",
    role: "TIN, VAT registration and tax declarations",
    url: "https://www.rra.gov.rw",
  },
  {
    short: "RSSB",
    name: "Rwanda Social Security Board",
    role: "Employer registration and monthly contributions",
    url: "https://www.rssb.rw",
  },
  {
    short: "DGIE",
    name: "Directorate General of Immigration and Emigration",
    role: "Work and residence permits",
    url: "https://migration.gov.rw",
  },
] as const;

/** Date this build was made. Used as the honest "last changed" date in the sitemap. */
export const BUILD_DATE = process.env.BONET_BUILD_DATE || new Date().toISOString();
