"use client";
import { useSyncExternalStore, type ReactNode } from "react";
import Image, { type ImageProps } from "next/image";
import i18n from "../../i18n";
import { frSpaces, pick, type Lang, type Txt } from "@/lib/txt";

const subscribe = (changed: () => void) => {
  i18n.on("languageChanged", changed);
  return () => i18n.off("languageChanged", changed);
};
const current = (): Lang => (i18n.language === "fr" ? "fr" : i18n.language === "ch" ? "ch" : "en");

/** The visitor's language. English while the page is taking over the server's HTML, which is always English. */
export function useLang(): Lang {
  return useSyncExternalStore(subscribe, current, () => "en");
}

/** Text from a content file, in the visitor's language. Works inside server components. */
export function Tx({ t }: { t: Txt }) {
  return <>{pick(t, useLang())}</>;
}

/** The same with the three versions written in place. Each can be a whole block, such as an article body. */
export default function T({ en, fr, ch }: { en: ReactNode; fr: ReactNode; ch: ReactNode }) {
  const lang = useLang();
  return <>{lang === "fr" ? (typeof fr === "string" ? frSpaces(fr) : fr) : lang === "ch" ? ch : en}</>;
}

/** next/image with a description in the visitor's language */
export function ImageTx({ alt, ...props }: Omit<ImageProps, "alt"> & { alt: Txt }) {
  return <Image {...props} alt={pick(alt, useLang())} />;
}
