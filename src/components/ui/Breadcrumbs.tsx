"use client";
import Link from "next/link";
import { useLang } from "@/components/T";
import { pick, type Txt } from "@/lib/txt";

export type Crumb = { name: Txt; href?: string };

const LABEL = { en: "Breadcrumb", fr: "Fil d'Ariane", ch: "页面路径" };

export function Breadcrumbs({ items, light }: { items: Crumb[]; light?: boolean }) {
  const lang = useLang();
  return (
    <nav aria-label={LABEL[lang]} className={`text-[13.5px] ${light ? "text-white/55" : "text-ink-500"}`}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((c, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {c.href ? (
              <Link href={c.href} className={`transition-colors ${light ? "text-white/75 hover:text-white" : "hover:text-ink-900"}`}>
                {pick(c.name, lang)}
              </Link>
            ) : (
              <span className={light ? "text-white" : "text-ink-800"} aria-current="page">{pick(c.name, lang)}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
