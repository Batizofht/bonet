import { createHash } from "crypto";
import { BLOG_FR } from "./fr";
import { BLOG_CH } from "./ch";

export type BlogText = { title: string; description: string; /** Same light markdown as the guides */ body: string };

/**
 * The English posts are edited in the admin panel; their translations are in
 * this folder. Each translation is tied to the wording it was made from, so a
 * post that is edited later shows its new English text instead of an outdated
 * translation. To bring the translation back, update fr.ts and ch.ts and put
 * the hash printed by the build here.
 */
const SOURCE: Record<number, string> = {
  105: "4cd1aceecd7c",
  104: "6fdff15bab82",
  103: "bf5adfd6300a",
  102: "a9feb9be70e5",
  99: "d5a9f880d4ac",
  94: "10c453688410",
  92: "4b63fab76c09",
};

const warned = new Set<number>();

export function blogTranslations(id: number, source: string): { fr: BlogText; ch: BlogText } | null {
  const fr = BLOG_FR[id];
  const ch = BLOG_CH[id];
  const hash = createHash("sha1").update(source).digest("hex").slice(0, 12);
  if (fr && ch && SOURCE[id] === hash) return { fr, ch };
  if (!warned.has(id)) {
    warned.add(id);
    console.warn(`Blog post ${id} is shown in English only: ${fr && ch ? "the English text changed after it was translated" : "it has no translation yet"} (hash ${hash}).`);
  }
  return null;
}
