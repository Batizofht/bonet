import type { Txt } from "@/lib/txt";
import type { Article, HubText } from "./types";
import type { Market } from "./markets";
import { RWANDA_ARTICLES } from "./rwanda";
import { RWANDA_FR, GUIDES_HUB_FR } from "./rwanda.fr";
import { RWANDA_CH, GUIDES_HUB_CH } from "./rwanda.ch";
import { US_ARTICLES } from "./us";
import { UK_ARTICLES } from "./uk";
import { FRANCE_ARTICLES } from "./france";
import { EUROPE_ARTICLES } from "./europe";
import { DE_ARTICLES } from "./deutschland";
import { BE_ARTICLES } from "./belgique";

export const ALL_ARTICLES: Article[] = [
  ...RWANDA_ARTICLES.map((a) => ({ ...a, tr: { fr: RWANDA_FR[a.slug], ch: RWANDA_CH[a.slug] } })),
  ...US_ARTICLES,
  ...UK_ARTICLES,
  ...FRANCE_ARTICLES,
  ...EUROPE_ARTICLES,
  ...DE_ARTICLES,
  ...BE_ARTICLES,
];

export const articlesFor = (market: string) => ALL_ARTICLES.filter((a) => a.market === market);

export const getArticle = (market: string, slug: string) =>
  ALL_ARTICLES.find((a) => a.market === market && a.slug === slug);

export const articleUrl = (a: Pick<Article, "market" | "slug">) => `/${a.market}/${a.slug}`;

/** One field of an article in the three site languages, or as written when the article has one language */
export const artTxt = (a: Article, field: "title" | "description" | "category" | "imageAlt"): Txt =>
  a.tr ? { en: a[field], fr: a.tr.fr[field], ch: a.tr.ch[field] } : a[field];

export const serviceTxt = (a: Article): Txt =>
  a.tr ? { en: a.service.label, fr: a.tr.fr.service, ch: a.tr.ch.service } : a.service.label;

export const hubTxt = (m: Market, field: keyof HubText): Txt =>
  m.slug === "guides" ? { en: m.hub[field], fr: GUIDES_HUB_FR[field], ch: GUIDES_HUB_CH[field] } : m.hub[field];

/** One of the page labels below. Translated for the visitor on the general guides, in the page's language elsewhere. */
export const uiTxt = (key: string, lang: string, translated: boolean): Txt =>
  translated ? { en: UI.en[key], fr: UI.fr[key], ch: UI.ch[key] } : uiFor(lang)[key];

export const dateTxt = (iso: string, lang: string, translated: boolean): Txt =>
  translated ? { en: formatDate(iso, "en"), fr: formatDate(iso, "fr-FR"), ch: formatDate(iso, "zh-CN") } : formatDate(iso, lang);

/** UI strings for the article template, by language prefix */
export const UI: Record<string, Record<string, string>> = {
  en: {
    home: "Home",
    insights: "Insights",
    published: "Published",
    updated: "Updated",
    min: "min read",
    onPage: "On this page",
    faq: "Frequently asked questions",
    related: "More guides for you",
    by: "By the Bonet Elite Services team, Kigali",
    ctaTitle: "Turn this guide into a plan",
    ctaLead: "Book a free 30-minute consultation. We reply on WhatsApp the same day.",
    ctaPrimary: "Book a 30-minute call",
    service: "Related service",
    photo: "Photo:",
    colon: ":",
    disclaimer: "This guide is general information, not legal or tax advice. Rules change; we confirm current requirements with RDB, RRA and DGIE for every client.",
  },
  fr: {
    home: "Accueil",
    insights: "Guides",
    published: "Publié le",
    updated: "Mis à jour le",
    min: "min de lecture",
    onPage: "Sommaire",
    faq: "Questions fréquentes",
    related: "À lire aussi",
    by: "Par l’équipe Bonet Elite Services, Kigali",
    ctaTitle: "Passez du guide au plan d’action",
    ctaLead: "Réservez une consultation gratuite de 30 minutes. Réponse sur WhatsApp le jour même.",
    ctaPrimary: "Consultation gratuite",
    service: "Service associé",
    photo: "Photo :",
    colon: " :",
    disclaimer: "Ce guide est une information générale, pas un conseil juridique ou fiscal. Les règles évoluent : nous vérifions les exigences en vigueur auprès du RDB, de la RRA et de la DGIE pour chaque client.",
  },
  ch: {
    home: "首页",
    insights: "指南",
    published: "发布于",
    updated: "更新于",
    min: "分钟阅读",
    onPage: "本页内容",
    faq: "常见问题",
    related: "更多指南",
    by: "作者：基加利 Bonet Elite Services 团队",
    ctaTitle: "把这份指南变成行动计划",
    ctaLead: "预约30分钟免费咨询，我们当天通过WhatsApp回复。",
    ctaPrimary: "预约30分钟通话",
    service: "相关服务",
    photo: "摄影：",
    colon: "：",
    disclaimer: "本指南仅供一般参考，不构成法律或税务意见。规定会有变化，我们会为每位客户向RDB、RRA和DGIE核实现行要求。",
  },
  de: {
    home: "Startseite",
    insights: "Leitfäden",
    published: "Veröffentlicht am",
    updated: "Aktualisiert am",
    min: "Min. Lesezeit",
    onPage: "Inhalt",
    faq: "Häufige Fragen",
    related: "Weitere Leitfäden",
    by: "Vom Team von Bonet Elite Services, Kigali",
    ctaTitle: "Vom Leitfaden zum konkreten Plan",
    ctaLead: "Buchen Sie ein kostenloses 30-minütiges Erstgespräch. Antwort per WhatsApp noch am selben Tag.",
    ctaPrimary: "Kostenloses Erstgespräch",
    service: "Passende Leistung",
    photo: "Foto:",
    colon: ":",
    disclaimer: "Dieser Leitfaden ist eine allgemeine Information und keine Rechts- oder Steuerberatung. Vorschriften ändern sich; wir prüfen die aktuellen Anforderungen bei RDB, RRA und DGIE für jeden Mandanten.",
  },
  nl: {
    home: "Home",
    insights: "Gidsen",
    published: "Gepubliceerd op",
    updated: "Bijgewerkt op",
    min: "min leestijd",
    onPage: "Inhoud",
    faq: "Veelgestelde vragen",
    related: "Lees ook",
    by: "Door het team van Bonet Elite Services, Kigali",
    ctaTitle: "Van gids naar concreet plan",
    ctaLead: "Boek een gratis gesprek van 30 minuten. Antwoord via WhatsApp op dezelfde dag.",
    ctaPrimary: "Gratis gesprek",
    service: "Bijbehorende dienst",
    photo: "Foto:",
    colon: ":",
    disclaimer: "Deze gids is algemene informatie, geen juridisch of fiscaal advies. Regels veranderen; wij controleren de geldende vereisten bij RDB, RRA en DGIE voor elke klant.",
  },
};

export const uiFor = (lang: string) => UI[lang.slice(0, 2)] ?? UI.en;

export function formatDate(iso: string, lang: string) {
  return new Date(iso + "T12:00:00Z").toLocaleDateString(lang, { year: "numeric", month: "long", day: "numeric" });
}
