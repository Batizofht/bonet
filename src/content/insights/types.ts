import type { Market, MarketSlug } from "./markets";

/** An article's text in another site language. Links, dates and images come from the article itself. */
export type ArticleText = {
  title: string;
  description: string;
  category: string;
  imageAlt: string;
  /** Label of the related service page */
  service: string;
  body: string;
  faqs: { q: string; a: string }[];
};

/** A hub page's text in another site language */
export type HubText = Omit<Market["hub"], "metaTitle" | "description" | "keywords">;

export type Article = {
  market: MarketSlug;
  slug: string;
  /** BCP-47, e.g. en-US, fr-FR, de-DE, nl-BE */
  lang: string;
  /** H1 on the page */
  title: string;
  /** <title> — keep under ~60 characters, brand is appended */
  metaTitle: string;
  /** Meta description — 140–160 characters */
  description: string;
  keywords: string[];
  /** Short label shown above the title */
  category: string;
  /** ISO date first published */
  date: string;
  /** ISO date of the last factual review, when later than `date` */
  updated?: string;
  readMinutes: number;
  image: string;
  imageAlt: string;
  /** Lightweight markdown: ## h2, ### h3, paragraphs, - / 1. lists, > quote, | tables |, **bold**, [link](/path) */
  body: string;
  faqs: { q: string; a: string }[];
  /** Service page most relevant to the article */
  service: { href: string; label: string };
  /** Only the general Rwanda guides have this. Country guides stay in their readers' language. */
  tr?: { fr: ArticleText; ch: ArticleText };
};
