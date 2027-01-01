export type Lang = "en" | "fr" | "ch";

/** Text in the three site languages. A plain string is for text that reads the same in all three (names, numbers). */
export type Txt = string | { en: string; fr: string; ch: string };

/** French puts a space before : ; ? ! and inside « ». Made non-breaking, so the sign never starts a line on its own. */
export const frSpaces = (s: string) =>
  s.replace(/ ([:;?!»%])/g, "\u00a0$1").replace(/« /g, "«\u00a0").replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0");

export const pick = (t: Txt, lang: Lang) => (typeof t === "string" ? t : lang === "fr" ? frSpaces(t.fr) : t[lang]);

/** English, for structured data, page titles and llms.txt */
export const en = (t: Txt) => pick(t, "en");
