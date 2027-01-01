/**
 * Company facts used across the site (footer, structured data, llms.txt).
 * Change a fact here and every page that shows it stays in agreement.
 */

export const SITE_URL = "https://bonet.rw";

export const COMPANY = {
  name: "Bonet Elite Services",
  legalName: "Bonet Elite Services Ltd",
  /** The one founding year shown everywhere. Years in business are never written as a number. */
  foundedYear: 2022,
  /** From the RDB certificate of registration. In Rwanda the company code is also the tax number (TIN). */
  registrationNumber: "120479840",
  tin: "120479840",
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
    role: { en: "Company registration and investment certificates", fr: "Immatriculation des sociétés et certificats d'investissement", ch: "公司注册与投资证书" },
    url: "https://rdb.rw",
  },
  {
    short: "RRA",
    name: "Rwanda Revenue Authority",
    role: { en: "TIN, VAT registration and tax declarations", fr: "NIF, enregistrement à la TVA et déclarations fiscales", ch: "税号、增值税登记与纳税申报" },
    url: "https://www.rra.gov.rw",
  },
  {
    short: "RSSB",
    name: "Rwanda Social Security Board",
    role: { en: "Employer registration and monthly contributions", fr: "Immatriculation de l'employeur et cotisations mensuelles", ch: "雇主登记与每月缴费" },
    url: "https://www.rssb.rw",
  },
  {
    short: "DGIE",
    name: "Directorate General of Immigration and Emigration",
    role: { en: "Work and residence permits", fr: "Permis de travail et de séjour", ch: "工作与居留许可" },
    url: "https://migration.gov.rw",
  },
] as const;

/** Date this build was made. Used as the honest "last changed" date in the sitemap. */
export const BUILD_DATE = process.env.BONET_BUILD_DATE || new Date().toISOString();
