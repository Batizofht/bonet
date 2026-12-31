/** Text in the three site languages, or English only */
export type Txt = string | { en: string; fr: string; ch: string };

export type ServiceContent = {
  path: string;
  image: string;
  imageAlt: string;
  crumb: Txt;
  title: Txt;
  lead: Txt;
  /** Opening paragraphs: say plainly what the service is and who needs it */
  intro: Txt[];
  /** Key figures with the agency that publishes them */
  facts?: { heading: Txt; rows: { label: Txt; value: Txt; source?: { name: string; url: string } }[]; note?: Txt };
  includes?: { heading: Txt; lead?: Txt; items: { title: Txt; text: Txt }[] };
  /** A plain comparison table, e.g. incentives or permit classes */
  table?: { heading: Txt; lead?: Txt; columns: Txt[]; rows: Txt[][]; note?: Txt };
  /** Photo cards, e.g. neighbourhoods or places. Real photographs only. */
  gallery?: { heading: Txt; lead?: Txt; items: { image: string; alt: string; title: Txt; text: Txt }[]; note?: Txt };
  timeline?: { heading: Txt; lead?: Txt; steps: { title: Txt; text: Txt; time: Txt }[]; note?: Txt };
  packages?: { heading: Txt; lead?: Txt; items: { name: Txt; forWhom: Txt; points: Txt[] }[]; note?: Txt };
  documents?: { heading: Txt; lead?: Txt; items: Txt[] };
  links?: { heading: Txt; items: { label: Txt; url: string }[] };
  faqs: { q: Txt; a: Txt }[];
  closing: { title: Txt; lead: Txt };
};

export const en = (t: Txt) => (typeof t === "string" ? t : t.en);
