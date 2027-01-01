"use client";
import { pick } from "@/lib/txt";
import type { ReactNode } from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { ArrowUpRight } from "lucide-react";
import { PageHero, ButtonLink, WhatsAppButton, FaqList, CtaBand, CheckItem } from "@/components/ui/kit";
import HowWeWork from "@/components/HowWeWork";
import type { Txt, ServiceContent } from "@/content/services/types";

function H2({ children }: { children: ReactNode }) {
  return <h2 className="h-display text-[1.6rem] sm:text-[1.85rem] md:text-[2.1rem]">{children}</h2>;
}

export default function ServicePage({ content: c, children }: { content: ServiceContent; children?: ReactNode }) {
  const { i18n } = useTranslation();
  const lang = i18n.language === "fr" ? "fr" : i18n.language === "ch" ? "ch" : "en";
  const tr = (t: Txt) => pick(t, lang);
  const L = (e: string, f: string, z: string) => (lang === "fr" ? f : lang === "ch" ? z : e);

  return (
    <div className="defer-sections">
      <PageHero
        image={c.image}
        imageAlt={c.imageAlt}
        title={tr(c.title)}
        lead={tr(c.lead)}
        crumbs={[
          { name: L("Home", "Accueil", "首页"), href: "/" },
          { name: L("Services", "Services", "服务"), href: "/services" },
          { name: tr(c.crumb) },
        ]}
        actions={
          <>
            <ButtonLink href="/contact?service=consultation" size="lg">
              {L("Book a 30-minute call", "Réserver un appel de 30 minutes", "预约30分钟通话")}
            </ButtonLink>
            <WhatsAppButton variant="ghost-light" className="btn-lg">WhatsApp</WhatsAppButton>
          </>
        }
      />

      {/* What it is + key figures */}
      <section className="bg-white py-14 md:py-20">
        <div className={`container-x grid gap-12 ${c.facts ? "lg:grid-cols-[1.05fr_0.95fr] lg:gap-16" : ""}`}>
          <div className="max-w-[680px] space-y-5 text-[1.0625rem] leading-[1.8] text-ink-600">
            {c.intro.map((p, i) => (
              <p key={i} className={i === 0 ? "text-[1.15rem] leading-[1.7] text-ink-900" : ""}>{tr(p)}</p>
            ))}
          </div>
          {c.facts && (
            <div>
              <h2 className="font-display text-[1.05rem] font-semibold text-ink-900">{tr(c.facts.heading)}</h2>
              <dl className="mt-4 border-t border-line">
                {c.facts.rows.map((r, i) => (
                  <div key={i} className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-4 border-b border-line py-3.5 text-[15px]">
                    <dt className="text-ink-500">{tr(r.label)}</dt>
                    <dd className="font-medium text-ink-900">
                      {tr(r.value)}
                      {r.source && (
                        <a href={r.source.url} target="_blank" rel="noopener noreferrer" className="ml-2 whitespace-nowrap text-[13px] font-normal text-ink-500 underline decoration-gold-500 underline-offset-4 hover:text-ink-900">
                          {r.source.name}
                        </a>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              {c.facts.note && <p className="mt-3 text-[13px] leading-relaxed text-ink-400">{tr(c.facts.note)}</p>}
            </div>
          )}
        </div>
      </section>

      {c.includes && (
        <section className="border-t border-line bg-white py-14 md:py-20">
          <div className="container-x">
            <div className="max-w-3xl">
              <H2>{tr(c.includes.heading)}</H2>
              {c.includes.lead && <p className="lead mt-4">{tr(c.includes.lead)}</p>}
            </div>
            <ul className="mt-10 grid gap-x-12 border-t border-line md:grid-cols-2">
              {c.includes.items.map((it, i) => (
                <li key={i} className="border-b border-line py-6">
                  <h3 className="text-[1.05rem] font-semibold text-ink-900">{tr(it.title)}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{tr(it.text)}</p>
                  {it.link && (
                    <a href={it.link.url} target="_blank" rel="noopener" className="mt-2 inline-block text-[15px] font-medium text-ink-900 underline decoration-gold-500 underline-offset-4 hover:text-gold-700">
                      {tr(it.link.label)}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {c.table && (
        <section className="border-t border-line bg-white py-14 md:py-20">
          <div className="container-x">
            <div className="max-w-3xl">
              <H2>{tr(c.table.heading)}</H2>
              {c.table.lead && <p className="lead mt-4">{tr(c.table.lead)}</p>}
            </div>
            <div className="mt-10 overflow-x-auto rounded-[10px] border border-line">
              <table className="w-full min-w-[680px] border-collapse text-left text-[15px]">
                <thead>
                  <tr className="bg-sand text-[13px] text-ink-600">
                    {c.table.columns.map((col, i) => (
                      <th key={i} scope="col" className="px-5 py-3.5 font-display font-semibold">{tr(col)}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.table.rows.map((row, i) => (
                    <tr key={i} className="border-t border-line align-top">
                      {row.map((cell, j) =>
                        j === 0 ? (
                          <th key={j} scope="row" className="px-5 py-4 font-display text-[14.5px] font-semibold text-ink-900">{tr(cell)}</th>
                        ) : (
                          <td key={j} className="px-5 py-4 leading-relaxed text-ink-600">{tr(cell)}</td>
                        )
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {c.table.note && <p className="mt-4 max-w-3xl text-[13.5px] leading-relaxed text-ink-400">{tr(c.table.note)}</p>}
          </div>
        </section>
      )}

      {c.gallery && (
        <section className="border-t border-line bg-white py-14 md:py-20">
          <div className="container-x">
            <div className="max-w-3xl">
              <H2>{tr(c.gallery.heading)}</H2>
              {c.gallery.lead && <p className="lead mt-4">{tr(c.gallery.lead)}</p>}
            </div>
            <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {c.gallery.items.map((g, i) => (
                <li key={i}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-sand">
                    <Image src={g.image} alt={tr(g.alt)} fill sizes="(min-width: 1024px) 290px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <h3 className="mt-4 text-[1.05rem] font-semibold text-ink-900">{tr(g.title)}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-500">{tr(g.text)}</p>
                </li>
              ))}
            </ul>
            {c.gallery.note && <p className="mt-6 max-w-3xl text-[13.5px] leading-relaxed text-ink-400">{tr(c.gallery.note)}</p>}
          </div>
        </section>
      )}

      {c.timeline && (
        <section className="border-t border-line bg-white py-14 md:py-20">
          <div className="container-x">
            <div className="max-w-3xl">
              <H2>{tr(c.timeline.heading)}</H2>
              {c.timeline.lead && <p className="lead mt-4">{tr(c.timeline.lead)}</p>}
            </div>
            <div className="mt-10 overflow-x-auto rounded-[10px] border border-line">
              <table className="w-full min-w-[680px] border-collapse text-left text-[15px]">
                <thead>
                  <tr className="bg-sand text-[13px] text-ink-600">
                    <th scope="col" className="w-[26%] px-5 py-3.5 font-display font-semibold">{L("Step", "Étape", "步骤")}</th>
                    <th scope="col" className="px-5 py-3.5 font-display font-semibold">{L("What happens", "Ce qui se passe", "具体内容")}</th>
                    <th scope="col" className="w-[22%] px-5 py-3.5 font-display font-semibold">{L("Typical time", "Délai habituel", "通常耗时")}</th>
                  </tr>
                </thead>
                <tbody>
                  {c.timeline.steps.map((s, i) => (
                    <tr key={i} className="border-t border-line align-top">
                      <th scope="row" className="px-5 py-4 font-display text-[14.5px] font-semibold text-ink-900">{i + 1}. {tr(s.title)}</th>
                      <td className="px-5 py-4 leading-relaxed text-ink-600">{tr(s.text)}</td>
                      <td className="px-5 py-4 font-medium text-ink-900">{tr(s.time)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {c.timeline.note && <p className="mt-4 max-w-3xl text-[13.5px] leading-relaxed text-ink-400">{tr(c.timeline.note)}</p>}
          </div>
        </section>
      )}

      {c.packages && (
        <section className="border-t border-line bg-white py-14 md:py-20">
          <div className="container-x">
            <div className="max-w-3xl">
              <H2>{tr(c.packages.heading)}</H2>
              {c.packages.lead && <p className="lead mt-4">{tr(c.packages.lead)}</p>}
            </div>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {c.packages.items.map((p, i) => (
                <div key={i} className="card flex flex-col p-7">
                  <h3 className="text-[1.15rem] font-semibold text-ink-900">{tr(p.name)}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-500">{tr(p.forWhom)}</p>
                  <ul className="mt-5 space-y-3 border-t border-line pt-5 text-[15px]">
                    {p.points.map((pt, j) => <CheckItem key={j}>{tr(pt)}</CheckItem>)}
                  </ul>
                </div>
              ))}
            </div>
            {c.packages.note && <p className="mt-5 max-w-3xl text-[14px] leading-relaxed text-ink-500">{tr(c.packages.note)}</p>}
          </div>
        </section>
      )}

      {(c.documents || c.links) && (
        <section className="border-t border-line bg-white py-14 md:py-20">
          <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-16">
            {c.documents && (
              <div>
                <H2>{tr(c.documents.heading)}</H2>
                {c.documents.lead && <p className="mt-4 text-[15.5px] leading-relaxed text-ink-500">{tr(c.documents.lead)}</p>}
                <ul className="mt-6 space-y-3 text-[15.5px]">
                  {c.documents.items.map((d, i) => <CheckItem key={i}>{tr(d)}</CheckItem>)}
                </ul>
              </div>
            )}
            {c.links && (
              <div>
                <H2>{tr(c.links.heading)}</H2>
                <ul className="mt-6 border-t border-line">
                  {c.links.items.map((l, i) => (
                    <li key={i}>
                      <a href={l.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 border-b border-line py-4 text-[15.5px] font-medium text-ink-900 hover:text-gold-700">
                        {tr(l.label)}
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-gold-600" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {children}

      <HowWeWork />

      <section className="border-t border-line bg-white py-14 md:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <H2>{L("Questions and answers", "Questions et réponses", "常见问题")}</H2>
          <FaqList items={c.faqs.map((f) => ({ q: tr(f.q), a: tr(f.a) }))} />
        </div>
      </section>

      <CtaBand
        title={tr(c.closing.title)}
        lead={tr(c.closing.lead)}
        actions={<WhatsAppButton variant="ghost-light" className="btn-lg">WhatsApp</WhatsAppButton>}
      />
    </div>
  );
}
