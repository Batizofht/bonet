import { cache } from "react";
import { API_BASE } from "@/lib/api";
import { cleanText } from "@/lib/text";
import { slugify } from "@/slugify";
import type { Txt } from "@/lib/txt";
import { blogTranslations } from "@/content/blog";

export type BlogPost = {
  id: number;
  title: string;
  quote?: string;
  description?: string;
  image?: string;
  created_at?: string;
  updated_at?: string;
};

/**
 * All published posts, newest first. Fetched on the server and kept for an
 * hour, so blog pages are served as ready HTML and do not wait for the API.
 */
export const getBlogs = cache(async (): Promise<BlogPost[]> => {
  try {
    const res = await fetch(`${API_BASE}/blogs`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return [];
    const data = await res.json();
    const list = data?.data || data?.blogs || data;
    if (!Array.isArray(list)) return [];
    return (list as BlogPost[])
      .filter((b) => b && b.title)
      .sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")));
  } catch {
    return [];
  }
});

export const blogSlug = (b: Pick<BlogPost, "title">) => slugify(b.title);
export const blogUrl = (b: Pick<BlogPost, "title">) => `/blog/${blogSlug(b)}`;
export const blogImage = (b: Pick<BlogPost, "image">) =>
  b.image ? `https://api.bonet.rw/bonetBackend/public/${b.image}` : null;

/** API dates look like "2026-10-15 09:41:08" */
export const blogIso = (d?: string) => (d ? new Date(d.replace(" ", "T") + "Z").toISOString() : undefined);

export function blogDate(d?: string, locale = "en-GB") {
  if (!d) return "";
  const date = new Date(d.replace(" ", "T") + "Z");
  return isNaN(date.getTime()) ? "" : date.toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric", timeZone: "Africa/Kigali" });
}

export const blogDateTxt = (d?: string): Txt => ({ en: blogDate(d), fr: blogDate(d, "fr-FR"), ch: blogDate(d, "zh-CN") });

const decode = (s: string) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&rsquo;|&lsquo;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

/** Plain text of a post body */
export function blogText(b: BlogPost) {
  return decode(String(b.description || "").replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
}

/**
 * Body HTML ready to render. The editor saves every space as &nbsp;, which
 * stops lines from wrapping on a phone, and repeats the title as an <h1> at
 * the top. Both are fixed here; the page has its own single <h1>.
 */
export function blogBody(b: BlogPost) {
  return String(b.description || "")
    .replace(/&nbsp;/g, " ")
    .replace(/<p>\s*<\/p>/g, "")
    .replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>/i, "")
    .replace(/<h1(\s[^>]*)?>/gi, "<h2>")
    .replace(/<\/h1>/gi, "</h2>");
}

/** Meta descriptions written for each post (by post id). New posts fall back to their opening sentences. */
const DESCRIPTIONS: Record<number, string> = {
  105: "The taxes a foreign-owned company files in Rwanda: corporate income tax, VAT, PAYE and RSSB contributions, with the deadlines set by the Rwanda Revenue Authority.",
  104: "What comes after the RDB certificate: tax registration, a bank account, licences, payroll, bookkeeping and the filings that keep a Rwandan company in good standing.",
  103: "How foreign companies hire in Rwanda: employment contracts, working hours and leave, PAYE and RSSB contributions, and work permits for staff brought from abroad.",
  102: "A practical guide for foreign founders in Rwanda: choosing a company type, registering with RDB, getting a TIN, opening a bank account and applying for a permit.",
  99: "Why international companies choose Rwanda as a base: online company registration, full foreign ownership in most sectors and access to East African markets.",
  94: "What makes Rwanda practical for investors: online registration at RDB, one office for licences, clear tax rules and duty-free access to regional markets.",
  92: "Step-by-step company registration in Rwanda for foreign investors: the documents, the RDB online application, TIN and RSSB registration, and what to do next.",
};

export function blogDescription(b: BlogPost) {
  if (DESCRIPTIONS[b.id]) return DESCRIPTIONS[b.id];
  const quote = cleanText(b.quote);
  if (quote.length > 60) return quote.slice(0, 158);
  let text = blogText(b);
  if (text.toLowerCase().startsWith(b.title.toLowerCase())) text = text.slice(b.title.length).trim();
  if (text.length <= 158) return text;
  const cut = text.slice(0, 158);
  const stop = cut.lastIndexOf(". ");
  return stop > 90 ? cut.slice(0, stop + 1) : cut.slice(0, cut.lastIndexOf(" ")) + "…";
}

/** French and Chinese text of a post, or null when there is none for its current wording */
export const blogTr = (b: BlogPost) => blogTranslations(b.id, `${b.title}\n${blogText(b)}`);

/** Title or summary in the three site languages. English only for a post that has no translation. */
export function blogTxt(b: BlogPost, field: "title" | "description"): Txt {
  const en = field === "title" ? b.title : blogDescription(b);
  const tr = blogTr(b);
  return tr ? { en, fr: tr.fr[field], ch: tr.ch[field] } : en;
}

/** The service page a post belongs to, chosen from its title */
export function blogService(b: Pick<BlogPost, "title">): { href: string; label: Txt } {
  const t = b.title.toLowerCase();
  if (/hir|employ|recruit|payroll|staff|hr\b/.test(t)) return { href: "/hr-recruitment", label: { en: "Recruitment, contracts and HR support in Rwanda", fr: "Recrutement, contrats et appui RH au Rwanda", ch: "卢旺达招聘、合同与人力资源支持" } };
  if (/tax|compliance|incentive|investment certificate/.test(t)) return { href: "/investment", label: { en: "Investment certificate and tax incentives in Rwanda", fr: "Certificat d'investissement et incitations fiscales au Rwanda", ch: "卢旺达投资证书与税收优惠" } };
  if (/relocat|living|school|housing|moving/.test(t)) return { href: "/relocation-services", label: { en: "Relocation to Kigali for executives and families", fr: "Installation à Kigali pour cadres et familles", ch: "高管及家庭迁居基加利" } };
  if (/travel|gorilla|hotel|tour|safari|visit/.test(t)) return { href: "/executive-travel", label: { en: "Business travel and visit programmes in Rwanda", fr: "Voyages d'affaires et programmes de visite au Rwanda", ch: "卢旺达商务旅行与考察行程" } };
  if (/business plan|feasibility|sustainable business/.test(t)) return { href: "/consulting", label: { en: "Business plans, feasibility studies and financial advice in Rwanda", fr: "Plans d'affaires, études de faisabilité et conseil financier au Rwanda", ch: "卢旺达商业计划、可行性研究与财务咨询" } };
  return { href: "/business-registration", label: { en: "Company registration in Rwanda", fr: "Immatriculation de société au Rwanda", ch: "卢旺达公司注册" } };
}
